import { connect } from './cdp-client.mjs';
const c = await connect();
const sleep = ms => new Promise(r => setTimeout(r, ms));
await c.send('Network.enable');
await c.send('Network.setCacheDisabled', { cacheDisabled: true });
await c.send('Network.clearBrowserCache');
const out = {};
async function run(base, key) {
  await c.goto(base + '/web/', 1000);
  await c.eval('localStorage.clear()');
  await c.goto(base + '/web/', 1200);
  await c.eval('document.querySelector(\'[data-act="view:exam"]\').click()');
  await sleep(700);
  await c.eval('document.querySelector(\'[data-exam-field="mode"][value="template"]\').click()');
  await sleep(500);
  await c.eval('document.querySelector(\'[data-act="exam:start"]\').click()');
  await sleep(900);
  await c.eval('window.confirm=()=>true; document.querySelector(\'[data-act="finish"]\').click()');
  await sleep(800);
  await c.eval('document.querySelector(\'[data-act="result:review"]\').click()');
  await sleep(700);
  let found = false;
  for (let i = 0; i < 8; i++) {
    if (await c.eval('!!document.querySelector(".rubric-row")')) { found = true; break; }
    await c.eval('document.querySelector(\'[data-act="next"]\').click()');
    await sleep(450);
  }
  if (!found) { out[key] = {error: 'no rubric rows'}; return; }
  const title = await c.eval('(document.querySelector(".rubric-title")||{}).innerText');
  const rows = await c.eval('Array.from(document.querySelectorAll(".rubric-row")).map(x=>x.innerText.replace(/\\s+/g," ").trim())');
  const pts = rows.map(r => Number((r.match(/(\d+)分/) || [])[1] || 0));
  const full = Number((String(title).match(/满分(\d+)分/) || [])[1] || 0);
  await c.eval('document.querySelector(\'[data-act="calc:item"][data-i="0"]\').click()');
  await sleep(400);
  const s1 = await c.eval('(document.querySelector(".calc-score")||{}).innerText');
  const on1 = await c.eval('document.querySelectorAll(".rubric-row.on").length');
  await c.eval('document.querySelector(\'[data-act="calc:all"][data-v="ok"]\').click()');
  await sleep(400);
  const s2 = await c.eval('(document.querySelector(".calc-score")||{}).innerText');
  out[key] = {title, full, sumRows: pts.reduce((a, b) => a + b, 0), rows: pts.join(','), first: pts[0], s1, on1, s2, errors: await c.errors()};
}
await run('http://localhost:8021', 'gs');
await run('http://localhost:8022', 'xd');
console.log(JSON.stringify(out, null, 2));
c.close();
