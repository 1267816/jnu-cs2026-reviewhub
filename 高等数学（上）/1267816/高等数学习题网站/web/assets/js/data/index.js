/* 题库装配：把data/sets.js里的原始数据规范化成统一题目对象并建立索引。
   每套的name作为显示名，题目不写id时按“套id-题型-序号”自动生成。 */
import RAW_SETS from './sets.js';

const QUESTIONS = [];
const SETS = [];
const QMAP = Object.create(null);

RAW_SETS.forEach((raw, si) => {
  const no = si + 1;
  const name = raw.name || ('第' + no + '套');
  const set = {no, id: raw.id || ('set' + no), name, ids: [], byType: {}, total: 0};
  (raw.questions || []).forEach((item, qi) => {
    const type = item.type || 'choice';
    const id = item.id || (set.id + '-' + type + '-' + (qi + 1));
    const q = {
      id,
      set: no,
      setLabel: name,
      type,
      point: Array.isArray(item.point) ? item.point : [],
      num: qi + 1,
      q: item.q || '',
      opts: item.opts || [],
      ans: item.ans,
      exp: item.exp || '',
      blanks: item.blanks || [],
      code: item.code || '',
      score: Number(item.score) || 0,
      rubric: item.rubric || [],
      auto: item.auto !== false,
      fig: item.fig || '',
      src: item.src || ''
    };
    if (QMAP[q.id]) console.warn('重复题目id：' + q.id);
    QUESTIONS.push(q);
    QMAP[q.id] = q;
    set.ids.push(q.id);
    (set.byType[q.type] = set.byType[q.type] || []).push(q.id);
  });
  set.total = set.ids.length;
  SETS.push(set);
});

export {QUESTIONS, SETS, QMAP};
