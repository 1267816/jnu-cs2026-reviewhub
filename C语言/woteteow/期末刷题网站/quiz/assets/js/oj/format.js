/* 题面文本：普通内容转义，公式用本地KaTeX渲染。 */
import { esc } from '../core/utils.js';

function tex(src, display){
  if(!window.katex || !window.katex.renderToString){
    return esc(display ? '$$' + src + '$$' : '$' + src + '$');
  }
  try{
    return window.katex.renderToString(src, {
      displayMode: display,
      throwOnError: false,
      strict: 'ignore',
      trust: false,
      output: 'html'
    });
  }catch(e){
    return esc(src);
  }
}

function rich(s){
  const str = String(s == null ? '' : s);
  const re = /\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)|\$([^$]+?)\$/g;
  let out = '', i = 0, m;
  while((m = re.exec(str))){
    out += esc(str.slice(i, m.index));
    if(m[1] != null) out += tex(m[1], true);
    else if(m[2] != null) out += tex(m[2], true);
    else if(m[3] != null) out += tex(m[3], false);
    else out += tex(m[4], false);
    i = re.lastIndex;
  }
  return out + esc(str.slice(i));
}

export { rich };
