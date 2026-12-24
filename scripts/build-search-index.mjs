/* 构建三站题目检索索引（纯静态ES模块，无需fetch或外部依赖）。
   题库变更后运行：node scripts/build-search-index.mjs */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function plain(s) {
  return String(s || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\*\*/g, '')
    .replace(/\$\$?/g, ' ')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/[\\{}_^]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const mathSites = [
  '高等数学（上）/1267816/高等数学习题网站/web',
  '线性代数/1267816/线性代数习题网站/web'
];
const cSite = 'C语言/woteteow/期末刷题网站/quiz';

for (const dir of [...mathSites, cSite]) {
  const base = path.join(repoRoot, dir);
  const dataDir = path.join(base, 'assets/js/data');
  let questions;
  if (dir === cSite) {
    questions = (await import(pathToFileURL(path.join(dataDir, 'index.js')).href)).QUESTIONS;
  } else {
    const sets = (await import(pathToFileURL(path.join(dataDir, 'sets.js')).href)).default;
    questions = sets.flatMap(s => s.questions);
  }
  const ansOf = q => {
    if (q.ans != null) return Array.isArray(q.ans) ? q.ans.join(' ') : String(q.ans);
    if (Array.isArray(q.blanks)) return q.blanks.map(b => (b && b.a ? b.a.join(' ') : '')).join(' ');
    return '';
  };
  const index = questions.map(q => ({
    id: q.id,
    t: plain(q.q),
    p: (q.point || []).join(' '),
    y: q.type,
    e: plain(q.exp || ''),
    ...(dir === cSite ? {} : { o: plain((q.opts || []).join(' ')), a: plain(ansOf(q)) })
  }));
  const out = '/* 由 scripts/build-search-index.mjs 生成，请勿手改；题库变更后重新生成。 */\n'
    + 'export default ' + JSON.stringify(index) + ';\n';
  fs.writeFileSync(path.join(dataDir, 'search-index.js'), out, 'utf8');
  console.log(dir, 'index', index.length);
}
