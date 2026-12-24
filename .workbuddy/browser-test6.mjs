import { connect } from './cdp-client.mjs';
const c = await connect();
const out = {};
await c.send('Network.enable');
await c.send('Network.setCacheDisabled', { cacheDisabled: true });
const url = 'http://localhost:8021/web/';
await c.goto(url, 900);
await c.eval('localStorage.clear()');
await c.goto(url, 900);
out.hero = await c.eval('(document.querySelector(".hero h1")||{}).textContent');
out.clicked = await c.eval('(()=>{const el=Array.from(document.querySelectorAll(\'[data-act="start:set"]\')).find(x=>x.dataset.set==="1");if(!el)return "none";el.click();return el.dataset.act+":"+el.dataset.set;})()');
await new Promise(r => setTimeout(r, 500));
await c.eval('document.querySelector(\'[data-act="revealCalc"]\').click()');
await new Promise(r => setTimeout(r, 400));
out.rubricRows = await c.eval('document.querySelectorAll(".rubric-row").length');
out.itemScores = await c.eval('Array.from(document.querySelectorAll(".rubric-row .rubric-score")).map(x=>x.textContent).join("|")');
out.scoreBefore = await c.eval('(document.querySelector(".calc-score")||{}).textContent');
const store = () => c.eval('(()=>{const k=Object.keys(localStorage).find(x=>x.includes("gaoshu"));return k?localStorage.getItem(k):"";})()');
// 勾第一项
await c.eval('document.querySelector(\'[data-act="calc:item"][data-i="0"]\').click()');
await new Promise(r => setTimeout(r, 300));
out.after1 = { score: await c.eval('(document.querySelector(".calc-score")||{}).textContent'), head: await c.eval('(document.querySelector(".calc-fb .fb-head")||{}).textContent'), store: await store() };
// 勾第二项
await c.eval('document.querySelector(\'[data-act="calc:item"][data-i="1"]\').click()');
await new Promise(r => setTimeout(r, 300));
out.after2 = { score: await c.eval('(document.querySelector(".calc-score")||{}).textContent'), store: await store() };
// 取消第一项
await c.eval('document.querySelector(\'[data-act="calc:item"][data-i="0"]\').click()');
await new Promise(r => setTimeout(r, 300));
out.after3 = { score: await c.eval('(document.querySelector(".calc-score")||{}).textContent'), store: await store() };
// 全部得分
await c.eval('document.querySelector(\'[data-act="calc:all"][data-v="ok"]\').click()');
await new Promise(r => setTimeout(r, 300));
out.afterAll = { score: await c.eval('(document.querySelector(".calc-score")||{}).textContent'), head: await c.eval('(document.querySelector(".calc-fb .fb-head")||{}).textContent'), store: await store() };
out.errors = await c.errors();
await c.shot('D:/Github_Repo/jnu-cs2026-reviewhub/.workbuddy/shot-calc-rubric.png');
console.log(JSON.stringify(out, null, 2));
c.close();
