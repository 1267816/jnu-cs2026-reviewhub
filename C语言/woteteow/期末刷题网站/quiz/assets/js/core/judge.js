/* 判题层：答案归一化与判对错。所有题型口径都在这里，改判分规则只改这个文件。 */
const SYMBOL_FIX = {
  '≠':'!=', '≥':'>=', '≤':'<=', '＝':'=', '＊':'*', '＋':'+', '－':'-', '—':'-', '–':'-',
  '％':'%', '＆':'&', '｜':'|', '！':'!', '／':'/', '＼':'\\', '＜':'<', '＞':'>', '～':'~',
  '“':'\"', '”':'\"', '‘':"'", '’':"'"
};
function fixSymbols(str){
  return String(str==null?'':str).replace(/[≠≥≤＝＊＋－—–％＆｜！／＼＜＞～“”‘’]/g, c=>SYMBOL_FIX[c]||c);
}
function normAns(s){
  return fixSymbols(s)
    .replace(/[（]/g,'(').replace(/[）]/g,')')
    .replace(/[“”‘’]/g,'"').replace(/[，]/g,',').replace(/[；]/g,';')
    .replace(/[＝]/g,'=').replace(/[！]/g,'!').replace(/[\s\u3000]+/g,'')
    .replace(/[;]+$/,'')
    .toLowerCase();
}
/* 程序结果题：保留换行，行内连续空白压成一个空格，忽略每行首尾空白与空行 */
function normOutput(s){
  return fixSymbols(s)
    .replace(/\r\n?/g,'\n')
    .split('\n')
    .map(line=>line.replace(/[ \t\u3000]+/g,' ').trim())
    .filter((line,i,arr)=>line || (i>0 && i<arr.length-1))
    .join('\n')
    .toLowerCase();
}
function judgeCodefill(q, vals){
  const arr = Array.isArray(vals) ? vals : [];
  const parts = (q.blanks || []).map((b,i)=> b.a.some(a=>normAns(a)===normAns(arr[i]||'')));
  return {ok: parts.length > 0 && parts.every(Boolean), parts};
}
function isRight(q, val){
  if(q.type==='choice') return val === q.ans;
  if(q.type==='tf') return (val==='1' || val===true || val===1) === (q.ans===true);
  if(q.type==='fill') return q.ans.some(a=>normAns(a)===normAns(val));
  if(q.type==='output') return q.ans.some(a=>normOutput(a)===normOutput(val));
  if(q.type==='codefill') return judgeCodefill(q, val).ok;
  return false;
}
function fmtAns(q){
  if(q.type==='choice') return q.ans;
  if(q.type==='tf') return q.ans ? '正确（对）' : '错误（错）';
  if(q.type==='fill') return q.ans[0];
  if(q.type==='output') return q.ans[0];
  if(q.type==='codefill') return null;
  return '';
}

export { SYMBOL_FIX, fixSymbols, normAns, normOutput, judgeCodefill, isRight, fmtAns };
