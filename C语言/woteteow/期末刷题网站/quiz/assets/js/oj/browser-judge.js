/* 浏览器端评测调度：探测同源 gcc 服务，不可用时回退到 Web Worker 内的 TCC WASM。
 * 静态站点（GitHub Pages）打开即可评测，无需在本机启动任何服务。
 */

export async function apiAvailable() {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 700);
  try {
    const r = await fetch('/api/status', { cache: 'no-store', signal: ctrl.signal });
    if (!r.ok) return false;
    const j = await r.json();
    return !!(j && j.ok && j.gcc);
  } catch (e) {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

export function browserJudge({ problemId, code, mode, tests }) {
  return new Promise(resolve => {
    let worker;
    let done = false;
    const timeout = setTimeout(() => {
      if (done) return;
      done = true;
      if (worker) worker.terminate();
      resolve({
        ok: true, mode, status: 'TLE', engine: 'browser',
        tests: tests.map((t, i) => ({
          index: i + 1, name: t.name || ('测试点' + (i + 1)),
          status: 'TLE', timeMs: 0, memoryKb: 0, message: '评测超时',
        })),
        passed: 0, total: tests.length, score: 0, timeMs: 0, maxMemoryKb: 0,
      });
    }, 12000 + tests.length * 2000);

    try {
      worker = new Worker(new URL('./judge-worker.mjs', import.meta.url), { type: 'module' });
    } catch (e) {
      clearTimeout(timeout);
      resolve({ ok: false, error: '当前浏览器不支持模块 Worker：' + (e && e.message ? e.message : e) });
      return;
    }
    worker.onmessage = (e) => {
      if (done || !e.data || e.data.type !== 'done') return;
      done = true;
      clearTimeout(timeout);
      worker.terminate();
      resolve(e.data.result);
    };
    worker.onerror = (e) => {
      if (done) return;
      done = true;
      clearTimeout(timeout);
      worker.terminate();
      resolve({ ok: false, error: '浏览器评测引擎加载失败：' + (e && e.message ? e.message : '未知错误') });
    };
    worker.postMessage({ type: 'judge', problemId, code, mode, tests });
  });
}
