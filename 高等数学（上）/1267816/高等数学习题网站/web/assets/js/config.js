/* 站点配置：高等数学（上）习题集。 */
export const SITE = {
  id: 'gaoshu',
  title: '高等数学（上）习题集',
  brand: '高等数学（上）',
  logo: '高',
  heroTitle: '{total}道课后题，按步骤自评。',
  heroLead: '按节练习，先自己写，再看参考答案与评分标准，对照评分标准逐项勾选得分；也可以按范围、薄弱点或真题题型模板组一份模拟卷。',
  setsTitle: '章节练习',
  setsSub: '含参考答案与评分标准',
  footerCredit: '题目来自同济《高等数学》第七版上册课后习题；参考答案整理自教材习题答案与《习题全解指南》，评分标准由AI整理，仅供学习交流。',
  downloadName: '高等数学（上）答题记录.json',
  themeKey: 'reviewhub.nav.theme',
  placeholders: {
    fill: '输入答案',
    text: '写出你的答案，多行内容请分行输入',
    calc: '可在此写思路、步骤或草稿（可选）'
  }
};

export const TYPES = {
  choice: {name: '单项选择题', short: '单选', color: 'var(--cyan)', bg: 'rgba(62,233,255,.12)', auto: true},
  calc:   {name: '解答题（自评）', short: '解答', color: 'var(--red)', bg: 'rgba(255,107,133,.12)', auto: false}
};
export const TYPE_ORDER = ['choice', 'calc'];

/* 教材章节与今年考试范围：第1章至第6章“定积分在几何上的应用”。 */
export const CHAPTERS = [
  {no: 1, name: '第1章 函数与极限'},
  {no: 2, name: '第2章 导数与微分'},
  {no: 3, name: '第3章 微分中值定理与导数的应用'},
  {no: 4, name: '第4章 不定积分'},
  {no: 5, name: '第5章 定积分'},
  {no: 6, name: '第6章 定积分的应用'},
  {no: 7, name: '第7章 微分方程'}
];

export const EXAM = {
  minutes: 120,
  note: '今年考试范围：第1章至第6章“定积分在几何上的应用”（第6章只到习题6-2，6-3与总习题六仅作练习）',
  /* 默认选中今年考试范围；第6章按 cutoff 只取考点为“定积分在几何上的应用”的题。 */
  defaultChapters: [1, 2, 3, 4, 5, 6],
  cutoff: {6: '定积分在几何上的应用'}
};

/* 按 README 中的内招/外招真题题型与分值整理。真题原文不上线，这里只保留结构。 */
export const EXAM_TEMPLATES = [
  {
    id: 'gn-a', name: '内招模板A', source: '对齐2022-2023内招',
    sections: [
      {name: '单选', kind: 'choice', count: 10, score: 4},
      {name: '填空', kind: 'fill', count: 10, score: 4},
      {name: '计算', kind: 'calc', count: 1, score: 14},
      {name: '证明', kind: 'proof', count: 1, score: 6}
    ]
  },
  {
    id: 'gn-b', name: '内招模板B', source: '对齐2023-2024内招',
    sections: [
      {name: '填空', kind: 'fill', count: 5, score: 3},
      {name: '单选', kind: 'choice', count: 6, score: 3},
      {name: '计算', kind: 'calc', count: 7, scores: [8, 7, 8, 7, 7, 9, 8]},
      {name: '应用', kind: 'app', count: 1, score: 8},
      {name: '证明', kind: 'proof', count: 1, score: 5}
    ]
  },
  {
    id: 'wz', name: '外招模板', source: '对齐2023/2025外招常见结构',
    sections: [
      {name: '填空', kind: 'fill', count: 9, score: 2},
      {name: '单选', kind: 'choice', count: 5, score: 2},
      {name: '计算一', kind: 'calc', count: 4, score: 6},
      {name: '计算二', kind: 'calc', count: 3, score: 8},
      {name: '应用', kind: 'app', count: 2, score: 9},
      {name: '证明', kind: 'proof', count: 1, score: 6}
    ]
  }
];

export const RANDOM_COUNT = 10;
export const CIRCLED = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩'];
