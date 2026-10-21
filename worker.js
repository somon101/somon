import { createServer } from 'node:http';
import { AsyncLocalStorage } from 'node:async_hooks';
import { handleAsNodeRequest } from 'cloudflare:node';

// Let the Workers HTTP bridge allocate a port so it cannot collide with
// Wrangler's local server or another Node HTTP server in the same isolate.
const PORT = 0;
const FILE_CHUNK_BYTES = 1024 * 1024;
const runtimeContext = new AsyncLocalStorage();
globalThis.__SOMON_CLOUDFLARE_CONTEXT = runtimeContext;

function createFileStore(getSql) {
  const sql = getSql();
  sql.exec(`CREATE TABLE IF NOT EXISTS uploaded_file_chunks (
    file_key TEXT NOT NULL,
    part_number INTEGER NOT NULL,
    content_type TEXT NOT NULL,
    data BLOB NOT NULL,
    PRIMARY KEY (file_key, part_number)
  )`);
  sql.exec('CREATE TABLE IF NOT EXISTS migration_state (id INTEGER PRIMARY KEY CHECK (id = 1), imported_at TEXT NOT NULL)');

  return {
    async put(key, value, options = {}) {
      const sql = getSql();
      const bytes = value instanceof Uint8Array ? value : new Uint8Array(value);
      const contentType = options.httpMetadata?.contentType || 'application/octet-stream';
      sql.exec('DELETE FROM uploaded_file_chunks WHERE file_key = ?', key);
      if (!bytes.length) {
        sql.exec(
          'INSERT INTO uploaded_file_chunks (file_key, part_number, content_type, data) VALUES (?, 0, ?, ?)',
          key, contentType, new ArrayBuffer(0),
        );
      }
      for (let offset = 0, part = 0; offset < bytes.length; offset += FILE_CHUNK_BYTES, part++) {
        const chunk = bytes.slice(offset, offset + FILE_CHUNK_BYTES);
        sql.exec(
          'INSERT INTO uploaded_file_chunks (file_key, part_number, content_type, data) VALUES (?, ?, ?, ?)',
          key, part, contentType, chunk.buffer,
        );
      }
    },
    async get(key) {
      const sql = getSql();
      const chunks = sql.exec(
        'SELECT content_type, data FROM uploaded_file_chunks WHERE file_key = ? ORDER BY part_number', key,
      ).toArray();
      if (!chunks.length) return null;
      const body = Buffer.concat(chunks.map(chunk => Buffer.from(chunk.data)));
      return {
        httpMetadata: { contentType: chunks[0].content_type },
        arrayBuffer: async () => body,
      };
    },
    async delete(key) {
      const sql = getSql();
      sql.exec('DELETE FROM uploaded_file_chunks WHERE file_key = ?', key);
    },
  };
}

export class SomonApp {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
    this.serverPromise = null;
    this.fileStore = null;
  }

  getRuntime() {
    const runtime = {
      sql: this.ctx.storage.sql,
      files: null,
      setupToken: this.env.SETUP_TOKEN || '',
    };
    if (!this.fileStore) {
      this.fileStore = runtimeContext.run(runtime, () => createFileStore(() => this.ctx.storage.sql));
    }
    runtime.files = this.fileStore;
    return runtime;
  }

  async getServer(runtime) {
    if (!this.serverPromise) {
      this.serverPromise = runtimeContext.run(runtime, async () => {
        const { app } = await import('./server.js');
        const server = createServer(app);
        server.listen(PORT);
        return server;
      });
    }
    try { return await this.serverPromise; }
    catch (error) { this.serverPromise = null; throw error; }
  }

  async fetch(request) {
    const runtime = this.getRuntime();
    return runtimeContext.run(runtime, async () => {
      const server = await this.getServer(runtime);
      const url = new URL(request.url);
      if (url.pathname.startsWith('/api/_migration/')) return this.handleMigration(request, url);
      return handleAsNodeRequest(server.address().port, request);
    });
  }

  checkMigrationToken(request) {
    const expected = this.env.SETUP_TOKEN || '';
    return Boolean(expected) && request.headers.get('x-somon-setup-token') === expected;
  }

  async handleMigration(request, url) {
    if (!this.checkMigrationToken(request)) return Response.json({ ok: false, error: 'Доступ запрещён' }, { status: 403 });
    const sql = this.ctx.storage.sql;

    if (url.pathname === '/api/_migration/reset-admin-password' && request.method === 'POST') {
      const imported = sql.exec('SELECT id FROM migration_state WHERE id = 1').toArray().length > 0;
      if (!imported) return Response.json({ ok: false, error: 'База не импортирована' }, { status: 409 });
      let payload;
      try { payload = await request.json(); }
      catch { return Response.json({ ok: false, error: 'Некорректный JSON' }, { status: 400 }); }
      const passwordHash = payload?.passwordHash;
      if (typeof passwordHash !== 'string' || !/^[a-f0-9]{32}:[a-f0-9]{128}$/.test(passwordHash)) {
        return Response.json({ ok: false, error: 'Некорректный хеш пароля' }, { status: 400 });
      }
      const admins = sql.exec("SELECT id FROM users WHERE login = 'somon' AND role = 'admin'").toArray();
      if (admins.length !== 1) return Response.json({ ok: false, error: 'Учётная запись администратора не найдена' }, { status: 404 });
      sql.exec('UPDATE users SET password_hash = ? WHERE id = ?', passwordHash, admins[0].id);
      sql.exec('DELETE FROM sessions WHERE user_id = ?', admins[0].id);
      return Response.json({ ok: true });
    }

    if (url.pathname === '/api/_migration/status' && request.method === 'GET') {
      const imported = sql.exec('SELECT imported_at FROM migration_state WHERE id = 1').toArray()[0];
      return Response.json({ ok: true, imported: Boolean(imported) });
    }

    if (url.pathname === '/api/_migration/database' && request.method === 'POST') {
      const imported = sql.exec('SELECT id FROM migration_state WHERE id = 1').toArray().length > 0;
      const userCount = Number(sql.exec('SELECT COUNT(*) AS count FROM users').toArray()[0].count);
      if (imported || userCount > 0) return Response.json({ ok: false, error: 'База уже настроена или импортирована' }, { status: 409 });

      let payload;
      try { payload = await request.json(); }
      catch { return Response.json({ ok: false, error: 'Некорректный JSON' }, { status: 400 }); }
      if (payload?.version !== 1 || !payload.tables || typeof payload.tables !== 'object') {
        return Response.json({ ok: false, error: 'Неподдерживаемый формат импорта' }, { status: 400 });
      }

      const tableNames = [
        'users', 'sessions', 'data', 'share_items', 'share_links', 'share_item_stats',
        'share_unique_visitors', 'share_file_download_stats', 'share_item_reactions',
        'site_content', 'site_versions',
      ];
      try {
        this.ctx.storage.transactionSync(() => {
          for (const table of [...tableNames].reverse()) sql.exec(`DELETE FROM ${table}`);
          for (const table of tableNames) {
            const rows = payload.tables[table] || [];
            if (!Array.isArray(rows)) throw new Error(`Некорректная таблица ${table}`);
            for (const row of rows) {
              if (!row || typeof row !== 'object' || Array.isArray(row)) throw new Error(`Некорректная строка ${table}`);
              const columns = Object.keys(row);
              if (!columns.length || columns.some(column => !/^[A-Za-z_][A-Za-z0-9_]*$/.test(column))) throw new Error(`Некорректные поля ${table}`);
              sql.exec(
                `INSERT INTO ${table} (${columns.join(', ')}) VALUES (${columns.map(() => '?').join(', ')})`,
                ...columns.map(column => row[column]),
              );
            }
          }
          sql.exec('INSERT INTO migration_state (id, imported_at) VALUES (1, ?)', new Date().toISOString());
        });
      } catch (error) {
        console.error('Somon database migration failed:', error);
        return Response.json({ ok: false, error: 'Не удалось импортировать базу' }, { status: 400 });
      }
      return Response.json({ ok: true });
    }

    if (url.pathname === '/api/_migration/file' && request.method === 'PUT') {
      const scope = url.searchParams.get('scope');
      const name = url.searchParams.get('name') || '';
      if (!['public', 'private', 'share'].includes(scope) || !name || name !== name.split(/[\\/]/).pop()) {
        return Response.json({ ok: false, error: 'Некорректное имя файла' }, { status: 400 });
      }
      const bytes = new Uint8Array(await request.arrayBuffer());
      if (bytes.length > 25 * 1024 * 1024) return Response.json({ ok: false, error: 'Недопустимый размер файла' }, { status: 413 });
      await this.getRuntime().files.put(`${scope}/${name}`, bytes, {
        httpMetadata: { contentType: request.headers.get('content-type') || 'application/octet-stream' },
      });
      return Response.json({ ok: true });
    }

    return Response.json({ ok: false, error: 'Маршрут импорта не найден' }, { status: 404 });
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith('/api/') && !url.pathname.startsWith('/uploads/')) {
      return env.ASSETS.fetch(request);
    }

    const id = env.APP.idFromName('somon-production');
    const forwardedHeaders = new Headers(request.headers);
    forwardedHeaders.set('x-forwarded-proto', url.protocol.slice(0, -1));
    const clientIp = request.headers.get('CF-Connecting-IP');
    if (clientIp) forwardedHeaders.set('x-forwarded-for', clientIp);
    return env.APP.get(id).fetch(new Request(request, { headers: forwardedHeaders }));
  },
};
