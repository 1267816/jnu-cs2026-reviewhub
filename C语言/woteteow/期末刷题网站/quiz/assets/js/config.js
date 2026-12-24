/* 全局配置。题型元信息、套卷名称、考试参数都集中在这里。 */
const TYPES = {
  choice:   {name:'单项选择题', short:'单选', color:'var(--cyan)',  bg:'rgba(62,233,255,.12)'},
  tf:       {name:'判断对错题', short:'判断', color:'var(--violet)',bg:'rgba(160,140,255,.14)'},
  fill:     {name:'填空题',     short:'填空', color:'var(--amber)', bg:'rgba(255,196,107,.12)'},
  output:   {name:'程序结果题', short:'结果', color:'var(--green)', bg:'rgba(63,224,160,.12)'},
  codefill: {name:'程序填空题', short:'填程', color:'var(--pink)',  bg:'rgba(255,143,199,.12)'}
};
const TYPE_ORDER = ['choice','tf','fill','output','codefill'];
const SET_NAMES = {1:'练习一',2:'练习二',3:'练习三'};
const CIRCLED = ['①','②','③','④','⑤','⑥','⑦','⑧','⑨','⑩'];

/* 考试模式参数：改这里即可调整题量与时长。默认按50题整卷：15单选+10判断+10填空+8程序结果+7程序填空=50题，110分钟 */
export const EXAM = {
  minutes: 110,
  counts: { choice: 15, tf: 10, fill: 10, output: 8, codefill: 7 }
};
/* 随机快刷题量 */
export const RANDOM_COUNT = 20;

export { TYPES, TYPE_ORDER, SET_NAMES, CIRCLED };
