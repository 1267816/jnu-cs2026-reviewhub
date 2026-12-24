/* 统一入口：依次执行全部静态检查，任一失败即退出非零。 */
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const checks = ['validate.mjs', 'check-shared.mjs', 'check-katex.mjs', 'check-figs.mjs'];
for (const name of checks) {
  console.log('\n=== ' + name + ' ===');
  const r = spawnSync(process.execPath, [path.join(here, name)], { stdio: 'inherit' });
  if (r.status !== 0) process.exit(r.status || 1);
}
console.log('\nALL CHECKS PASSED');
