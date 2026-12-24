/* 为长答案填空题显式标记 auto:false，走「查看参考答案→自评对/错」通道。
   题型仍是 fill，不回落为 calc；短答案保持自动判分。 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const sites = {
  gs: path.join(root, '高等数学（上）/1267816/高等数学习题网站/web/assets/js/data/obj'),
  xd: path.join(root, '线性代数/1267816/线性代数习题网站/web/assets/js/data/obj')
};
const LIMIT = 25;

function cleanLen(s) {
  return String(s || '').replace(/\$|\\(?:left|right|displaystyle|mathrm|boldsymbol|quad|qquad)/g, '').length;
}

let marked = 0;
let cleared = 0;
for (const [site, dir] of Object.entries(sites)) {
  for (const f of fs.readdirSync(dir)) {
    if (!/^ch\d.*\.js$/.test(f)) continue;
    const p = path.join(dir, f);
    let text = fs.readFileSync(p, 'utf8');
    const crlf = text.includes('\r\n');
    if (crlf) text = text.replace(/\r\n/g, '\n');
    const before = text;
    text = text.replace(/\n    \{\n      id: '([^']+)',[\s\S]*?\n    \}/g, (block, id) => {
      if (!/type: 'fill'/.test(block)) return block;
      const am = block.match(/ans: (?:String\.raw`([\s\S]*?)`|'([^']*)')/);
      if (!am) return block;
      const ans = am[1] != null ? am[1] : am[2];
      /* 单个公式答案不因长度转自评：判分器按 LaTeX 归一化等价比较 */
      const singleFormula = /^\$[^$]+\$\.?$/.test(String(ans).trim());
      const selfAssess = !singleFormula && cleanLen(ans) > LIMIT;
      const has = /auto: false,?\s*\n/.test(block);
      if (selfAssess === has) return block;
      if (selfAssess) {
        marked++;
        return block.replace(/(type: 'fill',)/, '$1\n      auto: false,');
      }
      cleared++;
      return block.replace(/\n\s*auto: false,/, '');
    });
    if (text !== before) fs.writeFileSync(p, crlf ? text.replace(/\n/g, '\r\n') : text, 'utf8');
  }
}
console.log('self-assess fills marked', marked, 'cleared', cleared);
await import('./bundle-data.mjs');
