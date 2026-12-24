/* 显示钩子：题干、选项、解析默认按纯文本转义输出。
   需要公式渲染时只改这里，例如接入本地KaTeX，同时保留对普通文本的转义。 */
import { esc } from './utils.js';

function rich(s) {
  return esc(s);
}

export {rich};
