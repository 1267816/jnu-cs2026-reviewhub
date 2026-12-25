/* 浏览器端 C 语言评测 Worker（TCC WebAssembly，本地 vendor，无外部 CDN）。
 * 仅在主页面未检测到同源 gcc 评测服务时启用，结果与 server.py 的 /api/judge 同构。
 * 引擎：tinyc-web (LGPL-2.1-or-later)，见 oj/vendor/tinyc/THIRD_PARTY_NOTICES.md。
 */
import { loadTinyc } from '../../../oj/vendor/tinyc/index.mjs';

const VENDOR = new URL('../../../oj/vendor/tinyc/', import.meta.url);
const OUT_LIMIT = 1024 * 1024;
let tinyc = null;

function norm(text) {
  return String(text == null ? '' : text).replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
}

async function getEngine() {
  if (tinyc) return tinyc;
  const [bundle, engine] = await Promise.all([
    fetch(new URL('include-bundle.json', VENDOR)).then(r => {
      if (!r.ok) throw new Error('头文件包加载失败');
      return r.json();
    }),
    loadTinyc({
      target: 'wasm32-wasi',
      sysroot: false,
      loadModule: async () => {
        const r = await fetch(new URL('tcc-wasm32-wasi.tinyc.js', VENDOR));
        if (!r.ok) throw new Error('编译器加载失败');
        return r.text();
      },
    }),
  ]);
  tinyc = engine;
  for (const [name, content] of Object.entries(bundle)) {
    tinyc.fs.addFileSync('/sysroot/include/' + name, content);
  }
  tinyc.registerIncludeDir('/sysroot/include');
  return tinyc;
}

async function runPoint(engine, code, test, index, reveal) {
  const hasFiles = !!(test.setupFiles || test.expectedFiles);
  const base = {
    index,
    name: test.name || ('测试点' + index),
    status: 'AC',
    timeMs: 0,
    memoryKb: 0,
    message: '',
  };
  const t0 = performance.now();
  let out = '', err = '';
  engine.setIO({
    out: s => { out += s; },
    err: s => { err += s; },
    in: () => null,
  });
  try {
    if (hasFiles) {
      for (const k of [...Object.keys(test.setupFiles || {}), ...Object.keys(test.expectedFiles || {})]) {
        if (engine.fs.hasFile('/' + k)) engine.fs.removeFile('/' + k);
      }
      for (const [k, v] of Object.entries(test.setupFiles || {})) {
        engine.fs.addFileSync('/' + k, String(v));
      }
      engine.fs.addFileSync('/main.c', code);
      await engine.callMain(['-run', '/main.c'], { stdin: test.input || '' });
    } else {
      await engine.runWasmFile('/a.out', { stdin: test.input || '' });
    }
  } catch (e) {
    base.status = 'RE';
    base.message = '运行错误：' + String((e && e.message) || e).slice(0, 400);
  }
  base.timeMs = Math.max(1, Math.round(performance.now() - t0));
  if (base.status !== 'AC') {
    if (reveal) {
      base.input = test.input || '';
      base.stderr = err.slice(0, 2000);
    }
    return base;
  }
  if (out.length > OUT_LIMIT) {
    base.status = 'OLE';
    base.message = '输出超过 1 MB';
    return base;
  }
  const got = norm(out);
  if (got !== norm(test.output)) {
    base.status = 'WA';
    base.message = '输出与预期不一致';
    if (reveal) {
      base.input = test.input || '';
      base.expected = norm(test.output);
      base.actual = got;
      base.setupFiles = test.setupFiles || {};
    }
    return base;
  }
  for (const [fn, want] of Object.entries(test.expectedFiles || {})) {
    if (!engine.fs.hasFile('/' + fn)) {
      base.status = 'WA';
      base.message = '未生成文件' + fn;
      if (reveal) base.expected = norm(want);
      return base;
    }
    const fileOut = norm(engine.fs.readTextFile('/' + fn));
    if (fileOut !== norm(want)) {
      base.status = 'WA';
      base.message = '文件' + fn + '内容与预期不一致';
      if (reveal) {
        base.expected = norm(want);
        base.actual = fileOut;
        base.setupFiles = test.setupFiles || {};
      }
      return base;
    }
  }
  return base;
}

self.onmessage = async (event) => {
  const data = event.data || {};
  if (data.type !== 'judge') return;
  const { problemId, code, mode, tests } = data;
  try {
    const engine = await getEngine();
    let cerr = '';
    const origErr = console.error, origWarn = console.warn;
    console.error = (...a) => { cerr += a.join(' ') + '\n'; };
    console.warn = (...a) => { cerr += a.join(' ') + '\n'; };
    engine.setIO({ out: () => {}, err: s => { cerr += s; }, in: () => null });
    engine.fs.addFileSync('/main.c', String(code || ''));
    let rc;
    try {
      rc = engine.callMain(['-o', '/a.out', '/main.c']);
    } finally {
      console.error = origErr;
      console.warn = origWarn;
    }
    const errors = String(cerr || '').split('\n').filter(l => /\berror:/i.test(l)).join('\n').trim();
    const compileError = errors || (rc !== 0 ? String(cerr || '').trim() : '');
    if (rc !== 0 || errors) {
      const line = (/main\.c:(\d+)(?::\d+)?: error:/.exec(cerr) || [])[1] || '';
      self.postMessage({
        type: 'done',
        result: {
          ok: true, mode, status: 'CE', engine: 'browser',
          compileError: (compileError || '编译失败').slice(0, 4000),
          compileLine: line ? Number(line) : 0,
          tests: [], passed: 0, total: tests.length, score: 0, timeMs: 0,
        },
      });
      return;
    }
    const details = [];
    let firstBad = false;
    for (let i = 0; i < tests.length; i++) {
      const reveal = mode === 'sample' || !firstBad;
      const d = await runPoint(engine, String(code || ''), tests[i], i + 1, reveal);
      if (d.status !== 'AC' && mode !== 'sample' && !firstBad) firstBad = true;
      details.push(d);
    }
    const order = { WA: 0, TLE: 1, MLE: 2, RE: 3, OLE: 4, CE: 5, AC: 6 };
    const bad = details.filter(d => d.status !== 'AC');
    const status = bad.length ? bad.slice().sort((a, b) => order[a.status] - order[b.status])[0].status : 'AC';
    const passed = details.length - bad.length;
    self.postMessage({
      type: 'done',
      result: {
        ok: true, mode, status, engine: 'browser', tests: details,
        passed, total: details.length,
        score: details.length ? Math.round(passed * 100 / details.length) : 0,
        timeMs: details.reduce((a, d) => a + d.timeMs, 0),
        maxMemoryKb: 0,
      },
    });
  } catch (e) {
    self.postMessage({
      type: 'done',
      result: { ok: false, error: String((e && e.message) || e) },
    });
  }
};
