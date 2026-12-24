import { connect } from './cdp-client.mjs';
const c = await connect();
const out = {};
await c.goto('http://localhost:8013/quiz/', 900);
await c.eval('localStorage.clear()');
await c.goto('http://localhost:8013/quiz/', 900);
out.h1 = await c.eval('document.querySelector(".hero h1") && document.querySelector(".hero h1").textContent');
out.nav = await c.eval('Array.from(document.querySelectorAll("#nav button")).map(b=>b.textContent).join("|")');
// click first start set
out.acts = await c.eval('Array.from(document.querySelectorAll("[data-act]")).slice(0,12).map(x=>x.dataset.act+":"+(x.dataset.set||"")).join("|")');
await c.eval('document.querySelector(\'[data-act="start:set"]\').click()');
await new Promise(r => setTimeout(r, 500));
out.quizTitle = await c.eval('document.querySelector(".quiz-top .title") && document.querySelector(".quiz-top .title").textContent');
out.points = await c.eval('Array.from(document.querySelectorAll(".qhead .point-tag")).map(x=>x.textContent).join("|")');
// if choice: select A and confirm
out.badge = await c.eval('document.querySelector(".qhead .badge") && document.querySelector(".qhead .badge").textContent');
if (await c.eval('!!document.querySelector(".opt[data-v=A]")')) {
  await c.eval('document.querySelector(".opt[data-v=A]").click()');
  await new Promise(r => setTimeout(r, 100));
  await c.eval('document.querySelector(\'[data-act="confirm"]\').click()');
  await new Promise(r => setTimeout(r, 250));
  out.fbPoint = await c.eval('document.querySelector(".fb-point") && document.querySelector(".fb-point").textContent');
}
// go wrong list / result? finish practice via last question? simpler check wrong list by clicking wrong nav if wrong
if (await c.eval('!!document.querySelector(\'.fb.no\')')) {
  await c.eval('document.querySelector(\'[data-act="view:wrong"]\').click()');
  await new Promise(r => setTimeout(r, 250));
  out.wrongPoints = await c.eval('Array.from(document.querySelectorAll(".book-item .point-tag")).length');
}
out.errors = await c.errors();
await c.shot('D:/Github_Repo/jnu-cs2026-reviewhub/.workbuddy/shot-c-quiz.png');
console.log(JSON.stringify(out, null, 2));
c.close();
