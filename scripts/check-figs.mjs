/* 检查题目配图：路径存在、PNG完整、尺寸合理（通过尺寸比例拦截含顶/底水印条带的整页截图）。 */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sites = [
  { label: 'gaoshu', dir: '高等数学（上）/1267816/高等数学习题网站/web' },
  { label: 'xiandai', dir: '线性代数/1267816/线性代数习题网站/web' }
];
const PNG_SIG = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

function pngSize(buf) {
  assert.ok(buf.length >= 24 && buf.subarray(0, 8).equals(PNG_SIG), '无效PNG');
  return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
}

let refs = 0, missing = 0, bad = 0;
for (const site of sites) {
  const base = path.join(repoRoot, site.dir);
  for (const rel of ['sets.js', 'obj/sets.js']) {
    const sets = (await import(pathToFileURL(path.join(base, 'assets/js/data', rel)).href)).default;
    for (const s of sets) {
      for (const q of s.questions) {
        if (!q.fig) continue;
        refs++;
        const abs = path.join(base, q.fig);
        if (!fs.existsSync(abs)) {
          missing++;
          console.error('配图缺失', site.label, q.id, q.fig);
          continue;
        }
        try {
          const { w, h } = pngSize(fs.readFileSync(abs));
          const ratio = w / h;
          /* 整页截图通常高度>1200；水印条带仍需在人工审核中抽检。 */
          if (w < 100 || h < 80 || w > 2000 || h > 1200 || ratio > 8 || ratio < 0.1) {
            bad++;
            console.error('配图尺寸异常，可能含整页截图或水印条带', site.label, q.id, q.fig, w + 'x' + h);
          }
        } catch (e) {
          bad++;
          console.error('配图损坏', site.label, q.id, q.fig, e.message);
        }
      }
    }
  }
}
console.log('fig refs:', refs, 'missing:', missing, 'bad:', bad);
assert.equal(missing, 0, '配图缺失');
assert.equal(bad, 0, '配图异常');
