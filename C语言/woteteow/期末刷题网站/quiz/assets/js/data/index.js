/* 题库装配：把三份原始数据规范化成统一的题目对象，并建立索引。 */
import SET1 from './set1.js';
import SET2 from './set2.js';
import SET3 from './set3.js';
import { SET_NAMES } from '../config.js';

/* ==================== 数据整理 ==================== */
const RAW = {1:SET1, 2:SET2, 3:SET3};
const QUESTIONS = [];
const SETS = [];

Object.keys(RAW).forEach(k=>{
  const setNo = +k;
  const counters = {};
  const set = {no:setNo, name:SET_NAMES[setNo], ids:[], byType:{}};
  RAW[k].forEach(item=>{
    counters[item.type] = (counters[item.type]||0)+1;
    const q = {
      id: item.id || ('s'+setNo+'-'+item.type+'-'+counters[item.type]),
      set: setNo,
      setLabel: SET_NAMES[setNo],
      type: item.type,
      point: Array.isArray(item.point) ? item.point : [],
      num: counters[item.type],
      q: item.q,
      code: item.code || '',
      opts: item.opts || [],
      ans: item.ans,
      exp: item.exp || '',
      blanks: item.blanks || []
    };
    QUESTIONS.push(q);
    set.ids.push(q.id);
    (set.byType[q.type] = set.byType[q.type] || []).push(q.id);
  });
  set.total = set.ids.length;
  SETS.push(set);
});
const QMAP = Object.create(null);
QUESTIONS.forEach(q=>QMAP[q.id]=q);
const OBJ_IDS = QUESTIONS.filter(q=>q.type==='choice'||q.type==='tf'||q.type==='fill').map(q=>q.id);

export { QUESTIONS, SETS, QMAP, OBJ_IDS };
