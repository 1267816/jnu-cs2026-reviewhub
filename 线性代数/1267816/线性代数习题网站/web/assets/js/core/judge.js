/* 判题层：答案归一化与判对错。所有题型的自动判分口径都在这里。
   计算与证明题（calc）不自动判分，由用户查看参考答案后自评。 */
import { CIRCLED } from '../config.js';

const SYMBOL_FIX = {
  '≠': '!=', '≥': '>=', '≤': '<=', '＝': '=', '＊': '*', '＋': '+', '－': '-', '—': '-', '–': '-',
  '％': '%', '＆': '&', '｜': '|', '！': '!', '／': '/', '＼': '\\', '＜': '<', '＞': '>', '～': '~',
  '“': '"', '”': '"', '‘': "'", '’': "'"
};

function fixSymbols(str) {
  return String(str == null ? '' : str).replace(/[≠≥≤＝＊＋－—–％＆｜！／＼＜＞～“”‘’]/g, c => SYMBOL_FIX[c] || c);
}

function normAns(s) {
  return fixSymbols(s)
    .replace(/[（]/g, '(').replace(/[）]/g, ')')
    .replace(/[“”‘’]/g, '"').replace(/[，]/g, ',').replace(/[；]/g, ';')
    .replace(/[＝]/g, '=').replace(/[！]/g, '!').replace(/[\s\u3000]+/g, '')
    .replace(/[;]+$/, '')
    .toLowerCase();
}

/* 多行文本：保留换行，行内连续空白压成一个空格，忽略每行首尾空白与首尾空行 */
function normText(s) {
  return fixSymbols(s)
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map(line => line.replace(/[ \t\u3000]+/g, ' ').trim())
    .filter((line, i, arr) => line || (i > 0 && i < arr.length - 1))
    .join('\n')
    .toLowerCase();
}

function judgeFill(q, val) {
  if (q.blanks && q.blanks.length) {
    const arr = Array.isArray(val) ? val : [];
    const parts = q.blanks.map((b, i) => (b.a || []).some(a => normAns(a) === normAns(arr[i] || '')));
    return {ok: parts.length > 0 && parts.every(Boolean), parts};
  }
  const ans = Array.isArray(q.ans) ? q.ans : [q.ans];
  return {ok: ans.some(a => normAns(a) === normAns(val)), parts: []};
}

function multiSet(v) {
  const arr = Array.isArray(v) ? v : String(v == null ? '' : v).split('');
  return arr.slice().sort().join('');
}

function isRight(q, val) {
  if (q.type === 'choice') return val === q.ans;
  if (q.type === 'multi') {
    const a = multiSet(Array.isArray(q.ans) ? q.ans : [q.ans]);
    return !!a && a === multiSet(val);
  }
  if (q.type === 'tf') return (val === '1' || val === true || val === 1) === (q.ans === true);
  if (q.type === 'fill') return judgeFill(q, val).ok;
  if (q.type === 'text') {
    const ans = Array.isArray(q.ans) ? q.ans : [q.ans];
    return ans.some(a => normText(a) === normText(val));
  }
  if (q.type === 'calc') return false;
  return false;
}

function fmtAns(q) {
  if (q.type === 'choice') return q.ans;
  if (q.type === 'multi') return (Array.isArray(q.ans) ? q.ans : [q.ans]).slice().sort().join('');
  if (q.type === 'tf') return q.ans ? '正确（对）' : '错误（错）';
  if (q.type === 'fill') {
    if (q.blanks && q.blanks.length) {
      return q.blanks.map((b, i) => '空' + (CIRCLED[i] || (i + 1)) + ' ' + ((b.a || [])[0] || '')).join(' / ');
    }
    return (Array.isArray(q.ans) ? q.ans : [q.ans])[0];
  }
  if (q.type === 'text' || q.type === 'calc') {
    return Array.isArray(q.ans) ? q.ans[0] : (q.ans == null ? '' : q.ans);
  }
  return '';
}

export {SYMBOL_FIX, fixSymbols, normAns, normText, judgeFill, isRight, fmtAns};
