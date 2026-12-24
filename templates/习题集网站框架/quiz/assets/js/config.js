/* 站点配置：复制本目录做新科目时，主要改这里和 data/sets.js。 */
export const SITE = {
  id: 'sample-quiz',            // localStorage前缀，每个站点必须唯一
  title: '示例习题集',
  brand: '示例习题集',
  logo: '例',
  heroTitle: '把{total}道题，练成你的肌肉记忆。',
  heroLead: '按章节练习、按题型专项、随机抽题与模拟考试。边练边看解析，错题自动归入错题本。',
  setsTitle: '章节练习',
  setsSub: '含参考答案与解析',
  footerCredit: '示例站点，请替换为实际贡献者说明',
  downloadName: '习题集答题记录.json',
  themeKey: 'reviewhub.nav.theme', // 与导航页共用主题；独立站点可改为null
  placeholders: {
    fill: '输入答案',
    text: '写出你的答案，多行内容请分行输入',
    calc: '可在此写思路或草稿（可选）'
  }
};

/* 内置题型；未用到的题型可以保留，首页会自动隐藏0题的题型。 */
export const TYPES = {
  choice: {name: '单项选择题', short: '单选', color: 'var(--cyan)', bg: 'rgba(62,233,255,.12)', auto: true},
  multi:  {name: '多项选择题', short: '多选', color: 'var(--violet)', bg: 'rgba(160,140,255,.14)', auto: true},
  tf:     {name: '判断对错题', short: '判断', color: 'var(--green)', bg: 'rgba(63,224,160,.12)', auto: true},
  fill:   {name: '填空题', short: '填空', color: 'var(--amber)', bg: 'rgba(255,196,107,.12)', auto: true},
  text:   {name: '简答题', short: '简答', color: 'var(--pink)', bg: 'rgba(255,143,199,.12)', auto: true},
  calc:   {name: '计算与证明题', short: '解答', color: 'var(--red)', bg: 'rgba(255,107,133,.12)', auto: false}
};
export const TYPE_ORDER = ['choice', 'multi', 'tf', 'fill', 'text', 'calc'];

/* 模拟考试参数：只从auto为true的题型抽题；改这里即可调整题量与时长。 */
export const EXAM = {
  minutes: 60,
  counts: {choice: 10, multi: 5, tf: 5, fill: 5, text: 2}
};
export const RANDOM_COUNT = 20;
export const CIRCLED = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩'];
