import { connect } from './cdp-client.mjs';
const c = await connect();
const sleep = ms => new Promise(r => setTimeout(r, ms));
await c.send('Network.enable');
await c.send('Network.setCacheDisabled', { cacheDisabled: true });
const out = {};
const store = (key) => `(()=>{try{const o=JSON.parse(localStorage.getItem(${JSON.stringify(key)})||'{}');return JSON.stringify({p:o.progress||{},s:o.scores||{},w:o.wrong||{}}).slice(0,300)}catch(e){return 'ERR '+e.message}})()`;

// ---- 高数 ----
await c.goto('http://localhost:8021/web/', 1000);
await c.eval('localStorage.clear()');
await c.goto('http://localhost:8021/web/', 1200);
out.gsHero = await c.eval('(document.querySelector(".hero h1")||{}).textContent');
out.gsSets = await c.eval('document.querySelectorAll(\'[data-act="start:set"]\').length');
// 第13套 ch2-3（1-based data-set 索引与顺序有关，直接从列表按标题找）
out.gsPick = await c.eval(`(()=>{const els=[...document.querySelectorAll('[data-act="start:set"]')];const el=els.find(e=>e.innerText.includes('2-3'));if(!el)return 'not found';el.click();return el.innerText.replace(/\\s+/g,' ').slice(0,60);})()`);
await sleep(600);
out.gsQ1 = await c.eval('(document.querySelector(".q-text")||document.body).innerText.slice(0,60).replace(/\\n/g," ")');
await c.eval('document.querySelector(\'[data-act="revealCalc"]\').click()');
await sleep(500);
out.gsRubric = await c.eval('Array.from(document.querySelectorAll(".rubric-row")).map(x=>x.innerText.replace(/\\s+/g," ").trim()).join(" || ")');
out.gsScore0 = await c.eval('(document.querySelector(".calc-score")||{}).innerText');
await c.eval('document.querySelector(\'[data-act="calc:item"][data-i="0"]\').click()');
await sleep(300);
out.gsScore1 = await c.eval('(document.querySelector(".calc-score")||{}).innerText');
out.gsStore1 = await c.eval(store('gaoshu.v1'));
await c.eval('document.querySelector(\'[data-act="calc:item"][data-i="1"]\').click()');
await sleep(300);
out.gsScore2 = await c.eval('(document.querySelector(".calc-score")||{}).innerText');
await c.eval('document.querySelector(\'[data-act="calc:all"][data-v="ok"]\').click()');
await sleep(300);
out.gsScore3 = await c.eval('(document.querySelector(".calc-score")||{}).innerText');
out.gsStore3 = await c.eval(store('gaoshu.v1'));

// 高数组卷页
await c.goto('http://localhost:8021/web/', 900);
await c.eval('document.querySelector(\'[data-act="view:exam"]\').click()');
await sleep(700);
out.gsExamMeta = await c.eval('(document.body.innerText.match(/当前范围[^\\n]*/)||[""])[0]');
out.gsChapterChecks = await c.eval('Array.from(document.querySelectorAll(\'[data-exam-field="chapter"]\')).map(x=>x.value+":"+x.checked).join(" | ")');
out.gsErrors = await c.errors();

// ---- 线代 ----
await c.goto('http://localhost:8022/web/', 1000);
await c.eval('localStorage.clear()');
await c.goto('http://localhost:8022/web/', 1200);
out.xdHero = await c.eval('(document.querySelector(".hero h1")||{}).textContent');
out.xdSets = await c.eval('document.querySelectorAll(\'[data-act="start:set"]\').length');
out.xdPick = await c.eval(`(()=>{const els=[...document.querySelectorAll('[data-act="start:set"]')];const el=els.find(e=>e.innerText.includes('习题三'));if(!el)return 'not found';el.click();return el.innerText.replace(/\\s+/g,' ').slice(0,60);})()`);
await sleep(600);
out.xdQ1 = await c.eval('(document.querySelector(".q-text")||document.body).innerText.slice(0,80).replace(/\\n/g," ")');
await c.eval('document.querySelector(\'[data-act="revealCalc"]\').click()');
await sleep(500);
out.xdRubric = await c.eval('Array.from(document.querySelectorAll(".rubric-row")).map(x=>x.innerText.replace(/\\s+/g," ").trim()).join(" || ")');
await c.eval('document.querySelector(\'[data-act="calc:item"][data-i="0"]\').click()');
await sleep(300);
out.xdScore1 = await c.eval('(document.querySelector(".calc-score")||{}).innerText');
out.xdStore1 = await c.eval(store('xiandai.v1'));
await c.eval('document.querySelector(\'[data-act="view:exam"]\').click()');
await sleep(700);
out.xdExamMeta = await c.eval('(document.body.innerText.match(/考试范围[^\\n]*|当前范围[^\\n]*/)||[""])[0]');
out.xdChapterChecks = await c.eval('Array.from(document.querySelectorAll(\'[data-exam-field="chapter"]\')).map(x=>x.value+":"+x.checked).join(" | ")');
out.xdErrors = await c.errors();

console.log(JSON.stringify(out, null, 2));
c.close();
