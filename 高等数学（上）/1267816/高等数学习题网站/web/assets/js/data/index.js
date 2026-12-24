/* 题库装配：章节练习用教材原题（sets.js），模拟考试用改造的客观题版本（obj/sets.js）。
   两套题独立 id，客观题的 src 指向对应原题；QMAP 合并两者供会话按 id 取题。 */
import RAW_SETS from './sets.js';
import RAW_EXAM_SETS from './obj/sets.js';

function build(rawSets) {
  const questions = [];
  const sets = [];
  const map = Object.create(null);
  rawSets.forEach((raw, si) => {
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
      if (map[q.id]) console.warn('重复题目id：' + q.id);
      questions.push(q);
      map[q.id] = q;
      set.ids.push(q.id);
      (set.byType[q.type] = set.byType[q.type] || []).push(q.id);
    });
    set.total = set.ids.length;
    sets.push(set);
  });
  return {questions, sets, map};
}

const practice = build(RAW_SETS);
const exam = build(RAW_EXAM_SETS);

const QUESTIONS = practice.questions;
const SETS = practice.sets;
const EXAM_QUESTIONS = exam.questions;
const EXAM_SETS = exam.sets;
const EXAM_QMAP = exam.map;
const QMAP = Object.assign(Object.create(null), practice.map, exam.map);

export {QUESTIONS, SETS, QMAP, EXAM_QUESTIONS, EXAM_SETS, EXAM_QMAP};
