/* 站点配置：线性代数习题集。 */
export const SITE = {
  id: 'xiandai',
  title: '线性代数习题集',
  brand: '线性代数',
  logo: '线',
  heroTitle: '{total}道课后题，按步骤自评。',
  heroLead: '按节练习，先自己写，再看参考答案与评分标准，对照评分标准逐项勾选得分；也可以按范围、薄弱点或真题题型模板组一份模拟卷。',
  setsTitle: '章节练习',
  setsSub: '含参考答案与评分标准',
  footerCredit: '题目来自同济《线性代数》第六版课后习题；参考答案整理自教材习题答案与《学习辅导与习题全解》，评分标准由AI整理，仅供学习交流。',
  downloadName: '线性代数答题记录.json',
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

/* 教材章节：第6章带星号，已上线供练习，不纳入考试范围。 */
export const CHAPTERS = [
  {no: 1, name: '第1章 行列式'},
  {no: 2, name: '第2章 矩阵及其运算'},
  {no: 3, name: '第3章 矩阵的初等变换与线性方程组'},
  {no: 4, name: '第4章 向量组的线性相关性'},
  {no: 5, name: '第5章 相似矩阵及二次型'},
  {no: 6, name: '第6章 线性空间与线性变换'}
];

export const EXAM = {
  minutes: 120,
  note: '考试范围：第1–5章；第6章带*，仅作练习不纳入组卷',
  defaultChapters: [1, 2, 3, 4, 5],
  cutoff: {}
};

/* 按 README 中的内招/外招真题题型与分值整理。真题原文不上线，这里只保留结构。 */
export const EXAM_TEMPLATES = [
  {
    id: 'gn-a', name: '内招模板A', source: '对齐2017-2018内招',
    sections: [
      {name: '填空', kind: 'fill', count: 10, score: 2},
      {name: '选择', kind: 'choice', count: 10, score: 2},
      {name: '计算', kind: 'calc', count: 5, score: 10},
      {name: '证明', kind: 'proof', count: 2, score: 5}
    ]
  },
  {
    id: 'gn-b', name: '内招模板B', source: '对齐2016-2017内招',
    sections: [
      {name: '填空', kind: 'fill', count: 10, score: 2},
      {name: '选择', kind: 'choice', count: 10, score: 2},
      {name: '判断', kind: 'judge', count: 10, score: 1},
      {name: '计算', kind: 'calc', count: 4, scores: [10, 10, 11, 11]},
      {name: '证明', kind: 'proof', count: 2, score: 4}
    ]
  },
  {
    id: 'gn-c', name: '内招模板C', source: '对齐2022-2023内招',
    sections: [
      {name: '填空', kind: 'fill', count: 10, score: 1},
      {name: '选择', kind: 'choice', count: 5, score: 2},
      {name: '计算', kind: 'calc', count: 7, score: 10},
      {name: '证明', kind: 'proof', count: 2, score: 5}
    ]
  },
  {
    id: 'wz-a', name: '外招模板A', source: '对齐2021-2022外招',
    sections: [
      {name: '填空', kind: 'fill', count: 5, scores: [3, 3, 3, 3, 2]},
      {name: '计算', kind: 'calc', count: 12, scores: [8, 8, 8, 8, 8, 8, 8, 8, 3, 3, 2, 2]},
      {name: '分析证明', kind: 'proof', count: 3, score: 4}
    ]
  },
  {
    id: 'wz-b', name: '外招模板B', source: '对齐2020-2021外招',
    sections: [
      {name: '选择', kind: 'choice', count: 5, score: 4},
      {name: '填空', kind: 'fill', count: 5, score: 4},
      {name: '计算', kind: 'calc', count: 5, score: 8},
      {name: '综合', kind: 'app', count: 1, score: 14},
      {name: '证明', kind: 'proof', count: 1, score: 6}
    ]
  }
];

export const RANDOM_COUNT = 10;
export const CIRCLED = ['①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩'];
