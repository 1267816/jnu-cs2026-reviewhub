/* 按审核过的映射表就地改造课后习题为客观题（保留id、point、exp、fig）。
   用法：node scripts/objectify/objectify.mjs && node scripts/objectify/mark-self-fill.mjs
   然后运行 node scripts/build-search-index.mjs 与 node scripts/check-all.mjs。 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const sites = {
  gs: path.join(root, '高等数学（上）/1267816/高等数学习题网站/web/assets/js/data'),
  xd: path.join(root, '线性代数/1267816/线性代数习题网站/web/assets/js/data')
};
const base = (await import('./objectify-map.mjs')).default;
const more = (await import('./objectify-more.mjs')).default;
const angles = (await import('./objectify-angles.mjs')).default;
const map = Object.fromEntries(['gs', 'xd'].map(k => [k, Object.assign({}, base[k], more[k], angles[k])]));

const raw = s => 'String.raw`' + s + '`';
const ansCode = (v, type) => typeof v === 'boolean' ? String(v) : type === 'choice' ? "'" + v + "'" : raw(v);
let total = 0;
for (const [site, items] of Object.entries(map)) {
  const dir = sites[site];
  for (const f of fs.readdirSync(dir)) {
    if (!/^ch\d.*\.js$/.test(f)) continue;
    const p = path.join(dir, f);
    let text = fs.readFileSync(p, 'utf8');
    const crlf = text.includes('\r\n');
    if (crlf) text = text.replace(/\r\n/g, '\n');
    let changed = 0;
    text = text.replace(/\n    \{\n      id: '([^']+)',[\s\S]*?\n    \}/g, (block, id) => {
      const item = items[id];
      if (!item) return block;
      let out = block
        .replace(/type: '\w+'/, () => "type: '" + item.type + "'")
        .replace(/score: [\d.]+/, () => 'score: ' + item.score)
        .replace(/q: String\.raw`[\s\S]*?`/, () => 'q: ' + raw(item.q))
        .replace(/ans: (?:String\.raw`[\s\S]*?`|'[^']*'|true|false)/, () => 'ans: ' + ansCode(item.ans, item.type))
        .replace(/,\s*\n\s*rubric: \[[\s\S]*?\n      \]/, () => ',\n      rubric: []');
      if (item.exp) out = out.replace(/exp: String\.raw`[\s\S]*?`/, () => 'exp: ' + raw(item.exp));
      if (item.opts) {
        const opts = 'opts: [' + item.opts.map(o => raw(o)).join(', ') + ']';
        if (/opts: \[[\s\S]*?\],/.test(out)) out = out.replace(/opts: \[[\s\S]*?\],/, () => opts + ',');
        else out = out.replace(/(\n      q: String\.raw`[\s\S]*?`,)/, m => m + '\n      ' + opts + ',');
      } else {
        out = out.replace(/,\s*\n\s*opts: \[[\s\S]*?\],/, () => '');
      }
      changed++;
      return out;
    });
    if (changed) {
      if (crlf) text = text.replace(/\n/g, '\r\n');
      fs.writeFileSync(p, text, 'utf8');
      total += changed;
    }
  }
}
/* 第4章不定积分计算题就地转为填空：题干即积分式，答案为原参考答案。 */
const gsDir = sites.gs;
const gsSkip = new Set(['ch4-4-q23']);
const gsFixAns = {'ch4-3-q19': String.raw`$2\mathrm{e}^{\sqrt{x}}\left(\sqrt{x}-1\right)+C$`};
let gs4 = 0;
for (const f of ['ch4-3.js', 'ch4-4.js', 'ch4-5.js']) {
  const p = path.join(gsDir, f);
  let text = fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n');
  text = text.replace(/\{\s*\n\s*id: '([^']+)',[\s\S]*?\n\s*\}/g, (block, id) => {
    if (gsSkip.has(id) || !/^ch4-/.test(id)) return block;
    const qm = block.match(/q: String\.raw`([\s\S]*?)`/);
    const am = block.match(/ans: String\.raw`([\s\S]*?)`/);
    if (!qm || !am) return block;
    const q = qm[1], a = am[1];
    if (!/^求下列不定积分：\s*\n(\$\\displaystyle\\int[\s\S]+?)\.$/.test(q)) return block;
    if (!/^\$[\s\S]+\$\.$/.test(a) && !gsFixAns[id]) return block;
    const expr = q.replace(/^求下列不定积分：\s*\n/, '').replace(/\.$/, '');
    const ans = gsFixAns[id] || a.replace(/\.$/, '');
    gs4++;
    return block
      .replace(/type: 'calc'/, () => "type: 'fill'")
      .replace(/score: \d+/, () => 'score: 2')
      .replace(/q: String\.raw`[\s\S]*?`/, () => 'q: String.raw`填空：' + expr + '=______`')
      .replace(/ans: String\.raw`[\s\S]*?`/, () => 'ans: String.raw`' + ans + '`')
      .replace(/,\s*\n\s*rubric: \[[\s\S]*?\]\s*\n\s*\}/, () => ',\n      rubric: []\n    }');
  });
  fs.writeFileSync(p, text, 'utf8');
}
/* 第4章查积分表单题就地转为填空（保留原答案表达式）。 */
let gs45 = 0;
{
  const p = path.join(gsDir, 'ch4-5.js');
  let text = fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n');
  text = text.replace(/\{\s*\n\s*id: '([^']+)',[\s\S]*?\n\s*\}/g, (block, id) => {
    if (!/^ch4-5-q\d+$/.test(id)) return block;
    const qm = block.match(/q: String\.raw`([\s\S]*?)`/);
    const am = block.match(/ans: String\.raw`([\s\S]*?)`/);
    if (!qm || !am) return block;
    const m = qm[1].match(/^利用积分表计算下列不定积分：\s*(\$[\s\S]+\$)\.?\s*$/);
    if (!m || !/^\$[\s\S]+\$\.?\s*$/.test(am[1])) return block;
    gs45++;
    return block
      .replace(/type: 'calc'/, () => "type: 'fill'")
      .replace(/score: \d+/, () => 'score: 2')
      .replace(/q: String\.raw`[\s\S]*?`/, () => 'q: String.raw`填空：' + m[1] + '=______`')
      .replace(/ans: String\.raw`[\s\S]*?`/, () => 'ans: String.raw`' + am[1].replace(/\.$/, '') + '`')
      .replace(/,\s*\n\s*rubric: \[[\s\S]*?\]\s*\n\s*\}/, () => ',\n      rubric: []\n    }');
  });
  fs.writeFileSync(p, text, 'utf8');
}
console.log('objectified', total, 'ch4 fill', gs4, 'ch4-5 fill', gs45);
