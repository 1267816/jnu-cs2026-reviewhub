/* 极简 C 代码高亮：正则分段着色，不引第三方库。 */
import { CIRCLED } from '../config.js';

const C_RE = /(\/\/[^\n]*)|("(?:(?!")[\s\S])*?"|'(?:\\.|[^'])*')|\b(int|char|float|double|void|long|short|unsigned|signed|struct|union|enum|static|const|register|auto|extern|typedef|return|if|else|while|for|switch|case|default|break|continue|goto|sizeof|main|printf|scanf|puts|gets|strlen|strcpy|strcmp|malloc|free)\b|\b(\d+(?:\.\d+)?)\b|(#\s*\w+)/g;
function escCode(s){
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}
function highlight(code){
  let s = escCode(code);
  s = s.replace(C_RE, (m, com, str, kw, num, pre)=>{
    if(com) return '<span class="c-com">'+com+'</span>';
    if(str) return '<span class="c-str">'+str+'</span>';
    if(kw)  return '<span class="c-kw">'+kw+'</span>';
    if(num) return '<span class="c-num">'+num+'</span>';
    if(pre) return '<span class="c-pre">'+pre+'</span>';
    return m;
  });
  return s;
}
function codeBlock(code, showBlankIdx){
  // 空位占位符 {{n}} 先换成不可打印标记，避免高亮规则误伤
  let src = code.replace(/\{\{(\d+)\}\}/g, (m,n)=> showBlankIdx ? ('\u0001'+n+'\u0001') : '＿＿');
  let h = highlight(src);
  if(showBlankIdx){
    h = h.replace(/\u0001(?:<span class="c-num">)?(\d+)(?:<\/span>)?\u0001/g,
      (m,n)=>'<span class="blank-ref">'+(CIRCLED[(+n)-1]||n)+'</span>');
  }
  return '<pre class="code">'+h+'</pre>';
}

export { escCode, highlight, codeBlock };
