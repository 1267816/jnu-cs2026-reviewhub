import { connect } from './cdp-client.mjs';
const c = await connect();
const sleep = ms => new Promise(r => setTimeout(r, ms));
await c.send('Network.enable');
await c.send('Network.setCacheDisabled', { cacheDisabled: true });
const out = {};

// ---- 高数 ----
await c.goto('http://localhost:8021/web/', 1000);
await c.eval('localStorage.clear()');
await c.goto('http://localhost:8021/web/', 1200);
out.gsHero = await c.eval('(document.querySelector(".hero h1")||{}).textContent');
out.gsSetCount = await c.eval('document.querySelectorAll(\'[data-act="start:set"]\').length');
// ch7-9 为第50套
await c.eval('document.querySelector(\'[data-act="start:set"][data-set="50"]\').click()');
await sleep(500);
out.gsQ1 = await c.eval('(document.querySelector(".q-text")||document.querySelector(".question")||document.body).innerText.slice(0,120)');
out.gsPoints = await c.eval('Array.from(document.querySelectorAll(".point-tag,.chip")).map(x=>x.textContent).slice(0,4).join(" | ")');
await c.eval('document.querySelector(\'[data-act="revealCalc"]\').click()');
await sleep(400);
out.gsRubric = await c.eval('Array.from(document.querySelectorAll(".rubric-row")).map(x=>x.innerText.replace(/\\s+/g," ")).join(" || ")');
await c.eval('document.querySelector(\'[data-act="calc:item"][data-i="0"]\').click()');
await sleep(300);
out.gsScore = await c.eval('(document.querySelector(".calc-score")||{}).innerText');
// 组卷页
await c.eval('document.querySelector(\'[data-act="view:exam"]\').click()');
await sleep(600);
out.gsExamMeta = await c.eval('(document.body.innerText.match(/当前范围[^\\n]*/)||[""])[0]');
out.gsNote = await c.eval('(document.body.innerText.match(/今年考试范围[^\\n]*/)||[""])[0]');
out.gsErrors = await c.errors();

// ---- 线代 ----
await c.goto('http://localhost:8022/web/', 1000);
await c.eval('localStorage.clear()');
await c.goto('http://localhost:8022/web/', 1200);
out.xdHero = await c.eval('(document.querySelector(".hero h1")||{}).textContent');
out.xdSetCount = await c.eval('document.querySelectorAll(\'[data-act="start:set"]\').length');
// ch5-1 为第6套
await c.eval('document.querySelector(\'[data-act="start:set"][data-set="6"]\').click()');
await sleep(500);
out.xdQ1 = await c.eval('(document.querySelector(".q-text")||document.querySelector(".question")||document.body).innerText.slice(0,100)');
await c.eval('document.querySelector(\'[data-act="revealCalc"]\').click()');
await sleep(400);
out.xdRubric = await c.eval('Array.from(document.querySelectorAll(".rubric-row")).map(x=>x.innerText.replace(/\\s+/g," ")).join(" || ")');
await c.eval('document.querySelector(\'[data-act="calc:all"][data-v="ok"]\').click()');
await sleep(300);
out.xdScore = await c.eval('(document.querySelector(".calc-score")||{}).innerText');
out.xdStore = await c.eval('(()=>{const k=Object.keys(localStorage).find(x=>x.includes("xiandai"));return k?localStorage.getItem(k).slice(0,260):"";})()');
await c.eval('document.querySelector(\'[data-act="view:exam"]\').click()');
await sleep(600);
out.xdExamMeta = await c.eval('(document.body.innerText.match(/当前范围[^\\n]*/)||[""])[0]');
out.xdChapters = await c.eval('Array.from(document.querySelectorAll(\'[data-exam-field="chapter"]\')).map(x=>x.value+":"+x.checked).join(" | ")');
out.xdErrors = await c.errors();

console.log(JSON.stringify(out, null, 2));
c.close();
