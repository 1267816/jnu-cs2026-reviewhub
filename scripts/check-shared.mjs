/* 核对高数/线代两站共享代码与样式逐字节一致。
   考试模板与站点配置按设计不同，排除 config.js、domain/exam.js、ui/exam.js 与题库数据文件。 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const A = path.join(repoRoot, '高等数学（上）/1267816/高等数学习题网站/web');
const B = path.join(repoRoot, '线性代数/1267816/线性代数习题网站/web');

const JS_EXCLUDE = new Set([
  'assets/js/config.js',
  'assets/js/domain/exam.js',
  'assets/js/ui/exam.js'
]);
const isBankFile = rel => /^assets\/js\/data\/(ch|sets|all|search-index|obj\/)/.test(rel);

function listFiles(base, dir) {
  const out = [];
  for (const name of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, name.name);
    const rel = path.relative(base, abs).replace(/\\/g, '/');
    if (name.isDirectory()) out.push(...listFiles(base, abs));
    else if (name.name.endsWith('.js') || name.name.endsWith('.css')) out.push(rel);
  }
  return out.sort();
}

function sharedFiles(base) {
  return listFiles(base, base).filter(rel => {
    if (rel.startsWith('assets/css/')) return true;
    if (!rel.startsWith('assets/js/')) return false;
    if (JS_EXCLUDE.has(rel) || isBankFile(rel)) return false;
    return true;
  });
}

const listA = sharedFiles(A);
const listB = sharedFiles(B);
assert.deepEqual(listA, listB, '共享文件清单不一致');

let checked = 0;
for (const rel of listA) {
  const a = fs.readFileSync(path.join(A, rel));
  const b = fs.readFileSync(path.join(B, rel));
  assert.ok(a.equals(b), '共享文件不一致: ' + rel);
  checked++;
}
console.log('shared files identical:', checked, 'OK');
