import { connect } from './cdp-client.mjs';
const c = await connect();
const out = {};
await c.goto('http://localhost:8011/web/', 900);
await c.eval('localStorage.clear()');
await c.goto('http://localhost:8011/web/', 900);
await c.eval('document.querySelector(\'[data-act="view:exam"]\').click()');
await new Promise(r => setTimeout(r, 250));
// switch to template mode
await c.eval(`(()=>{const el=document.querySelector('[data-exam-field=mode][value=template]'); el.click();})()`);
await new Promise(r => setTimeout(r, 250));
out.templates = await c.eval('Array.from(document.querySelectorAll(".template-card h4")).map(x=>x.textContent.trim()).join("|")');
out.tplMeta = await c.eval('Array.from(document.querySelectorAll(".template-meta")).map(x=>x.textContent).join("|")');
// choose gn-a
await c.eval(`(()=>{const el=document.querySelector('[data-exam-field=template][value="gn-a"]'); el.click();})()`);
await new Promise(r => setTimeout(r, 250));
out.tplSelected = await c.eval('document.querySelector(".template-card.on h4") && document.querySelector(".template-card.on h4").textContent.trim()');
await c.eval('document.querySelector(\'[data-act="exam:start"]\').click()');
await new Promise(r => setTimeout(r, 700));
out.quizTitle = await c.eval('document.querySelector(".quiz-top .title").textContent');
out.qcount = await c.eval('document.querySelectorAll(".sheet-grid button").length');
out.firstBadge = await c.eval('document.querySelector(".qhead .badge").textContent');
out.firstScore = await c.eval('document.querySelector(".qhead .score-chip") && document.querySelector(".qhead .score-chip").textContent');
out.firstPoints = await c.eval('Array.from(document.querySelectorAll(".qhead .point-tag")).map(x=>x.textContent).join("|")');
// answer first question A
await c.eval('document.querySelector(\'.opt[data-v="A"]\').click()');
await new Promise(r => setTimeout(r, 120));
await c.eval('document.querySelector(\'[data-act="confirm"]\').click()');
await new Promise(r => setTimeout(r, 150));
out.pendingVisible = await c.eval('!!document.querySelector(".pending")');
// finish early
await c.eval('window.confirm=()=>true');
await c.eval('document.querySelector(\'[data-act="finish"]\').click()');
await new Promise(r => setTimeout(r, 500));
out.resultHead = await c.eval('document.querySelector(".result-info h2") && document.querySelector(".result-info h2").textContent');
out.kpis = await c.eval('Array.from(document.querySelectorAll(".result-kpi .kpi, .result-kpis .kpi")).map(x=>x.textContent.replace(/\\s+/g," ").trim()).join(" | ")');
out.pointRows = await c.eval('document.querySelectorAll(".analysis-table tbody tr").length');
out.tip = await c.eval('document.querySelector(".result-tip") && document.querySelector(".result-tip").textContent');
// review
await c.eval('document.querySelector(\'[data-act="result:review"]\').click()');
await new Promise(r => setTimeout(r, 300));
out.reviewBadge = await c.eval('document.querySelector(".qhead .badge") && document.querySelector(".qhead .badge").textContent');
out.choiceFeedbackAfterSubmit = await c.eval('!!document.querySelector(".fb")');
// go until calc feedback
let found = false;
for (let i = 0; i < 30; i++) {
  const isCalcFb = await c.eval('!!document.querySelector(".calc-fb")');
  if (isCalcFb) { found = true; break; }
  const canNext = await c.eval('!!document.querySelector(\'[data-act="next"]\')');
  if (!canNext) break;
  await c.eval('document.querySelector(\'[data-act="next"]\').click()');
  await new Promise(r => setTimeout(r, 150));
}
out.foundCalcFb = found;
if (found) {
  out.rubricExists = await c.eval('!!document.querySelector(".rubric")');
  out.assessBtns = await c.eval('Array.from(document.querySelectorAll(\'.calc-assess [data-act="calc:self"]\')).map(x=>x.textContent).join("|")');
  await c.eval('document.querySelector(\'.calc-assess [data-act="calc:self"][data-v="partial"]\').click()');
  await new Promise(r => setTimeout(r, 250));
  out.calcScore = await c.eval('document.querySelector(".calc-score") && document.querySelector(".calc-score").textContent');
  out.localWrong = await c.eval('Object.keys(JSON.parse(localStorage.getItem("gaoshu.v1")).wrong || {}).length');
  out.localProg = await c.eval('Object.values(JSON.parse(localStorage.getItem("gaoshu.v1")).progress || {}).join(",")');
}
// back to result
await c.eval('document.querySelector(\'[data-act="result:back"]\').click()');
await new Promise(r => setTimeout(r, 300));
out.resultAfter = await c.eval('document.querySelector(".result-kpis .kpi") && document.querySelector(".result-kpis .kpi").textContent');
out.finalErrors = await c.errors();
await c.shot('D:/Github_Repo/jnu-cs2026-reviewhub/.workbuddy/shot-gaoshu-result.png');
console.log(JSON.stringify(out, null, 2));
c.close();
