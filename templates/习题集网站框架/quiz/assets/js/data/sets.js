/* 示例题库：复制框架后替换成自己的题目。
   每套结构：{id, name, questions:[...]}。
   题目字段：
     id    可选，建议固定且不重复；不写时按“套id-题型-序号”生成
     type  choice | multi | tf | fill | text | calc
     q     题干
     opts  选项数组，choice/multi使用
     ans   答案：choice为字母，multi为字母数组，tf为true/false，
           fill为可接受答案数组（多空时改用blanks），text为可接受答案数组，calc为参考答案
     blanks 多空填空题：[{a:['可接受答案1','可接受答案2']}, ...]
     exp   解析或参考步骤，可留空
     code  可选，按等宽代码块展示
*/
export default [
  {
    id: 'demo1',
    name: '示例一：题型演示',
    questions: [
      {
        id: 'demo1-choice-1',
        type: 'choice',
        q: '示例单选题：本框架内置的自动判分题型不包括哪一项？',
        opts: ['单项选择题', '多项选择题', '计算与证明题', '填空题'],
        ans: 'C',
        exp: '计算与证明题解法不唯一，框架采用查看参考答案后自评的方式。'
      },
      {
        id: 'demo1-multi-1',
        type: 'multi',
        q: '示例多选题：下列哪些属于本框架内置题型？',
        opts: ['填空题', '简答题', '数据库表', '判断对错题'],
        ans: ['A', 'B', 'D'],
        exp: '数据库表不是题型；其余三项均在config.js的TYPES中。'
      },
      {
        id: 'demo1-tf-1',
        type: 'tf',
        q: '示例判断题：计算与证明题会在提交后自动判分。',
        ans: false,
        exp: '主观题需要先查看参考答案，再自行判断是否掌握。'
      },
      {
        id: 'demo1-fill-1',
        type: 'fill',
        q: '示例填空题：复制框架后，站点标题和题型配置主要写在哪个文件？',
        ans: ['config.js', 'config'],
        exp: 'config.js导出SITE、TYPES、TYPE_ORDER、EXAM等配置。'
      },
      {
        id: 'demo1-text-1',
        type: 'text',
        q: '示例简答题：写出框架用来保存答题记录的浏览器API名称。',
        ans: ['localStorage'],
        exp: 'core/store.js把进度、错题、收藏和会话写入localStorage。'
      },
      {
        id: 'demo1-calc-1',
        type: 'calc',
        q: '示例解答题：说明为什么主观题需要自评。',
        ans: '主观题的解法和表述不唯一，只靠字符串比较无法可靠判分，因此先展示参考答案，再由用户自行判断是否答对。',
        exp: '自评结果会写入进度与错题本，和自动判分题型共用统计。'
      }
    ]
  },
  {
    id: 'demo2',
    name: '示例二：多空与混合',
    questions: [
      {
        id: 'demo2-fill-1',
        type: 'fill',
        q: '示例多空填空题：第一空填“甲”，第二空填“乙”。',
        blanks: [{a: ['甲']}, {a: ['乙']}],
        exp: '多空题在blanks里按空顺序给出答案，每空可配置多个可接受写法。'
      },
      {
        id: 'demo2-choice-1',
        type: 'choice',
        q: '示例单选题：每个站点必须使用唯一的什么，避免同域名下记录串用？',
        opts: ['SITE.id', 'SITE.brand', 'SITE.title', 'SITE.footerCredit'],
        ans: 'A',
        exp: 'localStorage按域名共享，不同站点的SITE.id必须不同。'
      },
      {
        id: 'demo2-tf-1',
        type: 'tf',
        q: '示例判断题：模拟考试只会从支持自动判分的题型中抽题。',
        ans: true,
        exp: 'TYPES里auto为false的题型不会进入模拟考试。'
      },
      {
        id: 'demo2-calc-1',
        type: 'calc',
        q: '示例解答题：写出把本框架改成新科目习题集的两个主要文件。',
        ans: 'config.js和data/sets.js。',
        exp: '前者改站点信息和题型配置，后者换题库。'
      }
    ]
  }
];
