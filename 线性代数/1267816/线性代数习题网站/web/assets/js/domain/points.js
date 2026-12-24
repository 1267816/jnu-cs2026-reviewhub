/* 考点域：从题目标注的 point 数组读取章节（第0项）与具体考点（其余项），
   提供按章节/考点筛选、薄弱点画像和试卷考点统计。 */
import { QUESTIONS, QMAP } from '../data/index.js';
import { store } from '../core/store.js';

function chapterOf(q) {
  return (q && q.point && q.point[0]) || '未分章';
}

function pointsOf(q) {
  const p = (q && q.point) || [];
  if (p.length > 1) return p.slice(1);
  return p.length ? [p[0]] : ['未标注'];
}

function pointLabel(q) {
  return pointsOf(q).join('、');
}

/* 题型归类：不改动判分类型，只用于模板抽题时优先匹配。 */
function kindOf(q) {
  if (['choice', 'fill', 'tf', 'multi', 'text'].includes(q.type)) return q.type;
  const txt = String(q.q || '');
  if (/证明|试证|求证/.test(txt)) return 'proof';
  if (/_{3,}|＿{2,}|填空/.test(txt)) return 'fill';
  if (/应用题|最大(值|利润|面积|体积)|最小(值|利润|面积|体积)|曲率|变化率|近似计算|经济应用|成本|收益|利润|围成|体积|面积/.test(txt)) return 'app';
  return 'calc';
}

/* 指定题库里实际出现的章节与考点（保持出现顺序）。 */
function catalog(list = QUESTIONS) {
  const map = new Map();
  list.forEach(q => {
    const ch = chapterOf(q);
    if (!map.has(ch)) map.set(ch, {chapter: ch, total: 0, points: new Map()});
    const entry = map.get(ch);
    entry.total++;
    pointsOf(q).forEach(p => {
      entry.points.set(p, (entry.points.get(p) || 0) + 1);
    });
  });
  return Array.from(map.values()).map(e => ({
    chapter: e.chapter,
    total: e.total,
    points: Array.from(e.points.keys())
  }));
}

function chapterNames(list = QUESTIONS) {
  return catalog(list).map(c => c.chapter);
}

/* 学习记录按考点汇总：用于薄弱点组卷与首页/结果页统计。 */
function storePointStats() {
  const map = new Map();
  QUESTIONS.forEach(q => {
    const ch = chapterOf(q);
    pointsOf(q).forEach(name => {
      if (!map.has(name)) {
        map.set(name, {name, chapter: ch, total: 0, done: 0, ok: 0, partial: 0, no: 0,
          score: 0, maxScore: 0, wrong: 0});
      }
      const e = map.get(name);
      e.total++;
      const st = store.progress[q.id];
      if (st) {
        e.done++;
        if (st === 'ok') e.ok++;
        else if (st === 'partial') e.partial++;
        else e.no++;
        e.score += Number(store.scores[q.id]) || 0;
        e.maxScore += Number(q.score) || 0;
      }
      e.wrong += Number(store.wrong[q.id]) || 0;
    });
  });
  map.forEach(e => {
    e.rate = e.maxScore ? e.score / e.maxScore : null;
    e.acc = e.done ? e.ok / e.done : null;
    let w = 0;
    if (e.done) {
      w += e.partial * 0.8 + e.no * 1.2;
      if (e.rate != null) w += Math.max(0, 0.85 - e.rate) * 3;
    }
    w += Math.min(3, e.wrong * 0.5);
    e.weak = w;
  });
  return map;
}

/* 试卷内考点统计：正确率按已评题数，得分率按该考点在卷总分。 */
function pointStatsFor(s, scoreMap) {
  const out = new Map();
  const scores = (s && s.meta && s.meta.scores) || scoreMap || null;
  (s ? s.ids : []).forEach(id => {
    const q = QMAP[id];
    if (!q) return;
    const full = scores && scores[id] != null ? Number(scores[id]) : (Number(q.score) || 0);
    const a = (s.answers || {})[id];
    const assessed = !!(a && a.submitted);
    const st = assessed ? (a.status || (a.ok ? 'ok' : 'no')) : '';
    const got = assessed ? (a.score != null ? Number(a.score) : (st === 'ok' ? full : 0)) : 0;
    pointsOf(q).forEach(name => {
      if (!out.has(name)) {
        out.set(name, {name, chapter: chapterOf(q), total: 0, attempted: 0, ok: 0, partial: 0, no: 0,
          score: 0, maxScore: 0});
      }
      const e = out.get(name);
      e.total++;
      e.maxScore += full;
      if (assessed) {
        e.attempted++;
        if (st === 'ok') e.ok++;
        else if (st === 'partial') e.partial++;
        else e.no++;
        e.score += got;
      }
    });
  });
  return Array.from(out.values()).map(e => ({
    ...e,
    acc: e.attempted ? e.ok / e.attempted : null,
    rate: e.maxScore ? e.score / e.maxScore : null
  })).sort((a, b) => (a.chapter + a.name).localeCompare(b.chapter + b.name, 'zh-Hans-CN'));
}

export { chapterOf, pointsOf, pointLabel, kindOf, catalog, chapterNames, storePointStats, pointStatsFor };
