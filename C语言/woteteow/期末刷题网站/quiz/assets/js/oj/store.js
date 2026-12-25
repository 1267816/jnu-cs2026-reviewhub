/* 上机OJ本地状态：草稿、提交记录、通过统计、收藏与标记，与题库进度分开存储。 */
const KEY = 'cquiz.oj.v1';
let data = {drafts:{}, submissions:[], solved:{}, best:{}, fav:{}, marks:{}};
try{
  const raw = localStorage.getItem(KEY);
  if(raw) data = Object.assign(data, JSON.parse(raw));
}catch(e){}
for(const k of ['drafts','solved','best','fav','marks']){
  if(!data[k] || typeof data[k] !== 'object') data[k] = {};
}
if(!Array.isArray(data.submissions)) data.submissions = [];

function save(){
  try{ localStorage.setItem(KEY, JSON.stringify(data)); }catch(e){}
}

const TEMPLATE = '#include <stdio.h>\n\nint main(void) {\n    \n    return 0;\n}\n';

function draft(pid){ return data.drafts[pid] != null ? data.drafts[pid] : TEMPLATE; }
function setDraft(pid, code){ data.drafts[pid] = code; save(); }
function resetDraft(pid){ delete data.drafts[pid]; save(); return TEMPLATE; }

function addSubmission(rec){
  data.submissions.push(rec);
  if(data.submissions.length > 40) data.submissions = data.submissions.slice(-40);
  if(rec.status === 'AC') data.solved[rec.pid] = true;
  if(!data.best[rec.pid] || rec.score > data.best[rec.pid]) data.best[rec.pid] = rec.score;
  save();
}
function submissionsOf(pid){
  return data.submissions.filter(x=>x.pid === pid).slice(-20).reverse();
}
function submissionById(id){
  return data.submissions.find(x=>x.id === id) || null;
}
function stats(total){
  const solved = Object.keys(data.solved).length;
  const subs = data.submissions.length;
  const ac = data.submissions.filter(x=>x.status === 'AC').length;
  return {solved, total, subs, rate: subs ? Math.round(ac*100/subs) : 0};
}

function toggleFav(pid){
  if(data.fav[pid]){ delete data.fav[pid]; return false; }
  data.fav[pid] = 1; save(); return true;
}
function toggleMark(pid){
  if(data.marks[pid]){ delete data.marks[pid]; return false; }
  data.marks[pid] = 1; save(); return true;
}

export { data, TEMPLATE, draft, setDraft, resetDraft, addSubmission, submissionsOf,
         submissionById, stats, toggleFav, toggleMark };
