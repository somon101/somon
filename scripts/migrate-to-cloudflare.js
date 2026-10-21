'use strict';

// One-time, explicit migration of the local Somon database and uploads to the
// Cloudflare Worker. Run only after the Worker is deployed and SETUP_TOKEN is
// stored as a Worker secret. This intentionally excludes active session tokens.
const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const ROOT = path.resolve(__dirname, '..');
const DB_PATH = path.join(ROOT, 'data', 'app.db');
const UPLOADS_DIR = path.join(ROOT, 'uploads');
const TABLES = [
  'users', 'data', 'share_items', 'share_links', 'share_item_stats',
  'share_unique_visitors', 'share_file_download_stats', 'share_item_reactions',
  'site_content', 'site_versions',
];

function contentType(fileName) {
  const ext = path.extname(fileName).toLowerCase();
  return ({
    '.avif': 'image/avif', '.gif': 'image/gif', '.jpeg': 'image/jpeg', '.jpg': 'image/jpeg',
    '.md': 'text/markdown; charset=utf-8', '.pdf': 'application/pdf', '.png': 'image/png',
    '.svg': 'image/svg+xml', '.txt': 'text/plain; charset=utf-8', '.webp': 'image/webp',
  })[ext] || 'application/octet-stream';
}

function collectFiles() {
  const files = [];
  for (const scope of ['public', 'private', 'share']) {
    const folder = path.join(UPLOADS_DIR, scope);
    if (!fs.existsSync(folder)) continue;
    for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
      if (!entry.isFile()) continue;
      files.push({ scope, name: entry.name, path: path.join(folder, entry.name) });
    }
  }
  return files;
}

async function main() {
  if (!process.argv.includes('--confirm-cloud-migration')) {
    throw new Error('Для отправки личных данных и файлов в Cloudflare требуется --confirm-cloud-migration.');
  }
  if (!fs.existsSync(DB_PATH)) throw new Error('Локальная база не найдена: data/app.db');
  const baseUrl = new URL('https://somon.site');
  const token = process.env.SOMON_SETUP_TOKEN;
  if (!token) throw new Error('Укажите secret SETUP_TOKEN в переменной SOMON_SETUP_TOKEN.');
  const headers = { 'X-Somon-Setup-Token': token };
  const statusResponse = await fetch(new URL('/api/_migration/status', baseUrl), { headers, redirect: 'error' });
  if (!statusResponse.ok) throw new Error(`Cloudflare недоступен: HTTP ${statusResponse.status}`);
  const status = await statusResponse.json();

  if (!status.imported) {
    const db = new DatabaseSync(DB_PATH, { readOnly: true });
    let tables;
    try {
      tables = Object.fromEntries(TABLES.map(table => [table, db.prepare(`SELECT * FROM ${table}`).all()]));
    } finally {
      db.close();
    }
    // Live session tokens are deliberately omitted; the owner will log in again.
    tables.sessions = [];
    const databaseResponse = await fetch(new URL('/api/_migration/database', baseUrl), {
      method: 'POST',
      headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify({ version: 1, tables }),
      redirect: 'error',
    });
    if (!databaseResponse.ok) throw new Error(`Импорт базы не удался: HTTP ${databaseResponse.status}`);
  }

  const files = collectFiles();
  let completed = 0;
  for (const file of files) {
    const response = await fetch(new URL(`/api/_migration/file?scope=${encodeURIComponent(file.scope)}&name=${encodeURIComponent(file.name)}`, baseUrl), {
      method: 'PUT',
      headers: { ...headers, 'Content-Type': contentType(file.name) },
      body: fs.readFileSync(file.path),
      redirect: 'error',
    });
    if (!response.ok) throw new Error(`Не удалось перенести файл ${file.name}: HTTP ${response.status}`);
    completed++;
  }

  console.log(`Перенос завершён: база импортирована, файлов загружено: ${completed}. Активные сессии не переносились.`);
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
