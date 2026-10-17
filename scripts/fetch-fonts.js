'use strict';
// Скачивает нужные начертания Inter и JetBrains Mono (подмножества cyrillic + latin)
// и генерирует public/fonts/fonts.css с локальными @font-face.
// Вариативные шрифты: один файл на (семейство+подмножество), но @font-face на каждый вес.
const fs = require('node:fs');
const path = require('node:path');

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0 Safari/537.36';
const CSS_URL = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600&display=swap';
const OUT_DIR = path.join(__dirname, '..', 'public', 'fonts');
const KEEP_SUBSETS = new Set(['cyrillic', 'latin']);

function slug(family) {
  return family.replace(/\s+/g, '').toLowerCase();
}

async function main() {
  fs.rmSync(OUT_DIR, { recursive: true, force: true });
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const css = await (await fetch(CSS_URL, { headers: { 'User-Agent': UA } })).text();

  // Собираем все блоки @font-face с комментарием подмножества.
  const re = /\/\*\s*([\w-]+)\s*\*\/\s*@font-face\s*\{([^}]+)\}/g;
  const blocks = [];
  let m;
  while ((m = re.exec(css)) !== null) {
    const subset = m[1];
    const body = m[2];
    if (!KEEP_SUBSETS.has(subset)) continue;
    const family = (body.match(/font-family:\s*'([^']+)'/) || [])[1];
    const weight = (body.match(/font-weight:\s*(\d+)/) || [])[1];
    const src = (body.match(/url\(([^)]+)\)/) || [])[1];
    const unicodeRange = (body.match(/unicode-range:\s*([^;]+);/) || [])[1];
    if (!family || !weight || !src || !unicodeRange) continue;
    blocks.push({ subset, family, weight, src, unicodeRange });
  }

  // Один локальный файл на уникальный src (у вариативных шрифтов веса делят файл).
  const srcToFile = new Map();
  for (const b of blocks) {
    if (!srcToFile.has(b.src)) srcToFile.set(b.src, `${slug(b.family)}-${b.subset}.woff2`);
  }

  console.log('Блоков @font-face:', blocks.length, '| Файлов:', srcToFile.size);
  for (const [src, filename] of srcToFile) {
    const buf = Buffer.from(await (await fetch(src, { headers: { 'User-Agent': UA } })).arrayBuffer());
    fs.writeFileSync(path.join(OUT_DIR, filename), buf);
    console.log(`  ${filename} (${buf.length} байт)`);
  }

  const cssLines = [];
  for (const b of blocks) {
    cssLines.push(`/* ${b.subset} */`);
    cssLines.push(`@font-face {`);
    cssLines.push(`  font-family: '${b.family}';`);
    cssLines.push(`  font-style: normal;`);
    cssLines.push(`  font-weight: ${b.weight};`);
    cssLines.push(`  font-display: swap;`);
    cssLines.push(`  src: url('${srcToFile.get(b.src)}') format('woff2');`);
    cssLines.push(`  unicode-range: ${b.unicodeRange};`);
    cssLines.push(`}`);
  }
  fs.writeFileSync(path.join(OUT_DIR, 'fonts.css'), cssLines.join('\n') + '\n');
  console.log('Готово → public/fonts/fonts.css');
}

main().catch(e => { console.error('Ошибка:', e); process.exit(1); });
