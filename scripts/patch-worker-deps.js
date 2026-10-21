'use strict';

// iconv-lite's browser aliases replace its Node stream extensions with false.
// Wrangler exposes process.versions.node, so those aliases make iconv-lite
// attempt to call false as a function when Express loads body-parser.
const fs = require('node:fs');
const path = require('node:path');

const entry = require.resolve('iconv-lite');
const packagePath = path.resolve(path.dirname(entry), '..', 'package.json');
const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));

if (packageJson.browser) {
  delete packageJson.browser['./lib/extend-node'];
  delete packageJson.browser['./lib/streams'];
  if (!Object.keys(packageJson.browser).length) delete packageJson.browser;
  fs.writeFileSync(packagePath, `${JSON.stringify(packageJson, null, 4)}\n`);
}
