/* 站点配置：高等数学（上）习题集。 */
export const SITE = {
  id: 'gaoshu',
  title: '高等数学（上）习题集',
  brand: '高等数学（上）',
  logo: '高',
  heroTitle: '第1章{total}道课后题，按步骤自评。',
  heroLead: '按节练习，先自己写，再看参考答案与评分标准，选完全正确、部分正确或没答对。',
  setsTitle: '章节练习',
  setsSub: '含参考答案与评分标准',
  footerCredit: '题目来自同济《高等数学》第七版上册课后习题；解答与评分标准由AI重写，仅供学习交流。',
  downloadName: '高等数学（上）答题记录.json',
  themeKey: 'reviewhub.nav.theme',
  placeholders: {
    fill: '输入答案',
    text: '写出你的答案，多行内容请分行输入',
    calc: '可在此写思路、步骤或草稿（可选）'
  }
};

/* 第一版只开放选择题自动判分与解答题自评。 */
export const TYPES = {
  choice: {name: '单项选择题', short: '单选', color: 'var(--cyan)', bg: 'rgba(62,233,255,.12)', auto: true},
  calc:   {name: '解答题（自评）', short: '解答', color: 'var(--red)', bg: 'rgba(255,107,133,.12)', auto: false}
};
export const TYPE_ORDER = ['choice', 'calc'];

/* 首版不做模拟考试，保留空配置以兼容旧代码路径。 */
export const EXAM = {minutes: 0, counts: {}};
export const RANDOM_COUNT = 10;
export const CIRCLED = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩'];
