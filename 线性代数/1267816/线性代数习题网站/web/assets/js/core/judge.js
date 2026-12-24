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

const CMD_MAP = {
  infty: 'inf', inf: 'inf', pi: 'pi', sqrt: 'sqrt',
  arcsin: 'arcsin', arccos: 'arccos', arctan: 'arctan',
  sin: 'sin', cos: 'cos', tan: 'tan', cot: 'cot', sec: 'sec', csc: 'csc',
  ln: 'ln', lg: 'lg', log: 'log', exp: 'exp', lim: 'lim', int: 'int',
  leqslant: '<=', leq: '<=', le: '<=', geqslant: '>=', geq: '>=', ge: '>=',
  ne: '!=', neq: '!=', times: '*', cdot: '*', div: '/', to: '->', rightarrow: '->',
  pm: '+-', approx: '≈', mathrm: '', boldsymbol: '', mathbf: '', mathit: '',
  text: '', textbf: '', mathbb: '', quad: '', qquad: '', left: '', right: '',
  displaystyle: '', textstyle: '', varnothing: '∅', emptyset: '∅'
};

function braceGroup(str, i) {
  if (str[i] !== '{') return null;
  let depth = 0;
  for (let j = i; j < str.length; j++) {
    if (str[j] === '{') depth++;
    else if (str[j] === '}') {
      depth--;
      if (depth === 0) return {end: j, body: str.slice(i + 1, j)};
    }
  }
  return null;
}

/* 把 \frac{a}{b} 转成 a/b，复杂分子分母补括号，便于与纯文本写法一致 */
function fracsToSlash(t) {
  let out = '', i = 0;
  while (i < t.length) {
    const m = t.slice(i).match(/^\\(?:d|t)?frac/);
    if (m) {
      let j = i + m[0].length;
      while (t[j] === ' ') j++;
      const a = braceGroup(t, j);
      if (a) {
        let k = a.end + 1;
        while (t[k] === ' ') k++;
        const b = braceGroup(t, k);
        if (b) {
          const wrap = x => /[+\-*/]/.test(x.replace(/[()]/g, '')) ? '(' + x + ')' : x;
          out += wrap(fracsToSlash(a.body)) + '/' + wrap(fracsToSlash(b.body));
          i = b.end + 1;
          continue;
        }
      }
    }
    out += t[i++];
  }
  return out;
}

/* 纯有理数（分数与小数）化最简整数比，避免 1/2 与 0.5 判成不等价 */
function canonicalRational(s) {
  const m = /^(-?)(\d+)(?:\.(\d+))?(?:\/(-?)(\d+)(?:\.(\d+))?)?$/.exec(s);
  if (!m) return s;
  const pow = n => '1' + '0'.repeat(n);
  let num = BigInt(m[2] + (m[3] || '')) * (m[4] === '-' ? -1n : 1n);
  let den = BigInt(pow((m[3] || '').length));
  if (m[5] != null) {
    num *= BigInt(pow((m[6] || '').length));
    den *= BigInt(m[5] + (m[6] || ''));
  }
  if (m[1] === '-') num = -num;
  if (den === 0n) return s;
  let a = num < 0n ? -num : num, b = den;
  while (b) { const r = a % b; a = b; b = r; }
  num /= a; den /= a;
  return den === 1n ? String(num) : num + '/' + den;
}

/* 填空判分归一化：纯文本（3/4、√2、pi、e^x、3√8、8^(1/3)）、Unicode 与 LaTeX 写法等价 */
function normAns(s) {
  let t = fixSymbols(s)
    .replace(/\$/g, '')
    .replace(/\\sqrt\[([^\]]+)\]\{([^}]*)\}/g, 'root($1,$2)')
    .replace(/\\sqrt\{([^}]*)\}/g, 'sqrt($1)')
    .replace(/\\sqrt\s(\d)/g, 'sqrt($1)');
  t = fracsToSlash(t)
    .replace(/\\begin\{vmatrix\}/g, '|')
    .replace(/\\end\{vmatrix\}/g, '|')
    .replace(/\\begin\{(?:p|b)matrix\}/g, '(')
    .replace(/\\end\{(?:p|b)matrix\}/g, ')')
    .replace(/\\\\/g, ';').replace(/&/g, ',')
    .replace(/\\(?:vert|lvert|rvert|Vert|lVert|rVert)/g, '|')
    .replace(/\\([a-zA-Z]+)/g, (m, cmd) => CMD_MAP[cmd] !== undefined ? CMD_MAP[cmd] : m)
    .replace(/\\[,;!:\s]/g, '')
    .replace(/±/g, '+-')
    .replace(/(\d)\s*√\s*\(([^()]*)\)/g, 'root($1,$2)')
    .replace(/(\d)\s*√\s*([^\s(])/g, 'root($1,$2)')
    .replace(/√\s*\(([^()]*)\)/g, 'sqrt($1)')
    .replace(/√([^(])/g, 'sqrt($1)')
    .replace(/√/g, 'sqrt').replace(/π/g, 'pi').replace(/∞/g, 'inf')
    .replace(/×/g, '*').replace(/÷/g, '/').replace(/·/g, '*')
    .replace(/→/g, '->').replace(/−/g, '-')
    .replace(/([A-Za-z0-9()]+)\^\{?\(?1\/(\d+)\)?\}?/g, (m, base, n) =>
      Number(n) === 2 ? 'sqrt(' + base + ')' : 'root(' + n + ',' + base + ')')
    .replace(/root\((\d+),\(([^()]*)\)\)/g, 'root($1,$2)')
    .replace(/root\(2,([^)]*)\)/g, 'sqrt($1)')
    .replace(/\blog_\{?(\d+)\}?\s*\(?([A-Za-z0-9.]+)\)?/g, 'log_$1($2)')
    .replace(/\blog(\d+)\(/g, 'log_$1(')
    .replace(/([A-Za-z0-9])\^\{([^}]*)\}/g, '$1^$2')
    .replace(/([A-Za-z0-9])_\{([^}]*)\}/g, '$1_$2')
    .replace(/[（]/g, '(').replace(/[）]/g, ')')
    .replace(/[【]/g, '[').replace(/[】]/g, ']')
    .replace(/[“”‘’]/g, '"').replace(/[，]/g, ',').replace(/[；]/g, ';')
    .replace(/[＝]/g, '=').replace(/[！]/g, '!').replace(/[\s\u3000]+/g, '')
    .replace(/[{}]/g, '')
    .replace(/\[([^\[\]]*;[^\]]*)\]/g, '($1)')
    .replace(/[;]+$/, '')
    .toLowerCase();
  return canonicalRational(t);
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

/* 是否走「查看参考答案→自评」通道：解答题与显式标记 auto:false 的填空题。
   填空题是否自动判分与题型本身解耦，统一用数据字段 auto 表示。 */
function isSelfAssess(q) {
  return !!q && (q.type === 'calc' || (q.type === 'fill' && q.auto === false));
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
  if (q.type === 'fill') return q.auto === false ? false : judgeFill(q, val).ok;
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

export {SYMBOL_FIX, fixSymbols, normAns, normText, isSelfAssess, judgeFill, isRight, fmtAns};
