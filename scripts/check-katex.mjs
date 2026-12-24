/* 用站点自带 KaTeX 渲染高数/线代题库全部公式，要求 0 错误。 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);

const sites = [
  { label: 'gaoshu', dir: '高等数学（上）/1267816/高等数学习题网站/web' },
  { label: 'xiandai', dir: '线性代数/1267816/线性代数习题网站/web' }
];

let total = 0, errors = 0;
for (const site of sites) {
  const base = path.join(repoRoot, site.dir);
  const katex = require(path.join(base, 'assets/vendor/katex/katex.min.js'));
  for (const rel of ['sets.js', 'obj/sets.js']) {
    const sets = (await import(pathToFileURL(path.join(base, 'assets/js/data', rel)).href)).default;
    for (const s of sets) {
      for (const q of s.questions) {
        const fields = [q.q, q.ans, q.exp, ...(q.rubric || []).map(r => r.text), ...(q.opts || [])];
        for (const raw of fields) {
          const text = String(raw || '').replace(/\\\$/g, '');
          const re = /\$\$?([\s\S]*?)\$\$?/g;
          let m;
          while ((m = re.exec(text))) {
            const expr = /\$\$/.test(m[0]) ? m[0].slice(2, -2) : m[0].slice(1, -1);
            total++;
            try {
              katex.renderToString(expr, {
                throwOnError: true,
                strict: 'ignore',
                displayMode: /\$\$/.test(m[0])
              });
            } catch (e) {
              errors++;
              console.error('KaTeX error', site.label, rel, q.id, JSON.stringify(expr), e.message);
            }
          }
        }
      }
    }
  }
}
console.log('KaTeX formulas:', total, 'errors:', errors);
assert.equal(errors, 0, 'KaTeX render errors');
