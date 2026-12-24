/* 模拟考试组卷页：按范围、薄弱点或真题题型模板组卷。 */
import { state } from '../core/state.js';
import { store } from '../core/store.js';
import { QUESTIONS } from '../data/index.js';
import { CHAPTERS, EXAM, EXAM_TEMPLATES } from '../config.js';
import { esc } from '../core/utils.js';
import { catalog, chapterOf, pointsOf, storePointStats } from '../domain/points.js';
import { inScope, isWeakQuestion, templateNeed } from '../domain/exam.js';
import { markNav } from './nav.js';
import { app } from '../core/dom.js';

const draft = {
  mode: 'scope',
  chapters: null,
  points: null,
  templateId: EXAM_TEMPLATES[0].id,
  countMode: 'count',
  count: 20,
  totalScore: 100,
  onlyWeak: false,
  weightByWeak: true,
  minutes: EXAM.minutes || 120
};

function catalogMap() {
  const m = new Map();
  catalog().forEach(c => m.set(c.chapter, c));
  return m;
}

function defaultChapters() {
  const avail = new Set(catalog().map(c => c.chapter));
  return CHAPTERS.filter(c => EXAM.defaultChapters.includes(c.no) && avail.has(c.name)).map(c => c.name);
}

function pointsOfChapters(chs) {
  const cat = catalog();
  const out = [];
  cat.forEach(c => {
    if (!chs.includes(c.chapter)) return;
    const meta = CHAPTERS.find(x => x.name === c.chapter);
    const cut = meta && EXAM.cutoff ? EXAM.cutoff[meta.no] : null;
    c.points.forEach(p => { if (!cut || p === cut) out.push(p); });
  });
  return out;
}

function ensureDraft() {
  if (!Array.isArray(draft.chapters)) draft.chapters = defaultChapters();
  if (!Array.isArray(draft.points)) draft.points = pointsOfChapters(draft.chapters);
}

function selectedPool() {
  return QUESTIONS.filter(q => inScope(q, draft.chapters, draft.points));
}

function viewExam() {
  ensureDraft();
  state.view = 'exam';
  const cat = catalogMap();
  const pool = selectedPool();
  const poolScore = pool.reduce((a, q) => a + (Number(q.score) || 0), 0);
  const profile = storePointStats();
  const weakPool = pool.filter(q => isWeakQuestion(q, profile));
  const weakPoints = Array.from(profile.values()).filter(e => e.weak > 0 && draft.chapters.includes(e.chapter));

  const chapterRows = CHAPTERS.map(c => {
    const info = cat.get(c.name);
    const n = info ? info.total : 0;
    const checked = draft.chapters.includes(c.name);
    const isScope = EXAM.defaultChapters.includes(c.no);
    return `<label class="exam-check${n ? '' : ' disabled'}">
      <input type="checkbox" data-exam-field="chapter" value="${esc(c.name)}" ${checked ? 'checked' : ''} ${n ? '' : 'disabled'}>
      <span>${esc(c.name)}</span>
      <em>${n ? n + '题' : '暂未上线'}${isScope && n ? ' · 考试范围' : ''}</em>
    </label>`;
  }).join('');

  const pointRows = draft.chapters.length ? draft.chapters.map(ch => {
    const info = cat.get(ch);
    if (!info) return '';
    const pts = info.points.map(p => `<label class="exam-check point">
        <input type="checkbox" data-exam-field="point" value="${esc(p)}" ${draft.points.includes(p) ? 'checked' : ''}>
        <span>${esc(p)}</span>
        <em>${(profile.get(p) || {}).done ? '已练' + profile.get(p).done : '未练'}</em>
      </label>`).join('');
    const allOn = info.points.every(p => draft.points.includes(p));
    return `<div class="point-group">
      <div class="point-group-head"><span>${esc(ch)}</span><button type="button" class="btn sm ghost" data-act="exam:allpoints" data-ch="${esc(ch)}" data-on="${allOn ? '0' : '1'}">${allOn ? '取消本章' : '全选本章'}</button></div>
      <div class="point-grid">${pts}</div>
    </div>`;
  }).join('') : '<p class="exam-empty">先勾选章节，再筛选考点。</p>';

  const weakList = weakPoints.length ? weakPoints.sort((a, b) => b.weak - a.weak).map(e =>
    `<span class="weak-tag">${esc(e.name)} <b>${e.acc == null ? '—' : Math.round(e.acc * 100) + '%'}</b></span>`).join('')
    : '<span class="exam-empty">当前范围内还没有错题或部分正确记录。</span>';

  const templateRows = EXAM_TEMPLATES.map(t => {
    const need = templateNeed(t);
    const detail = t.sections.map(s => {
      const sc = Array.isArray(s.scores) ? s.scores.join('/') : s.count + '×' + s.score;
      return `${s.name}${Array.isArray(s.scores) ? s.scores.length + '题' : sc}`;
    }).join('；');
    const total = t.sections.reduce((a, s) => a + (Array.isArray(s.scores) ? s.scores.reduce((x, y) => x + y, 0) : s.count * s.score), 0);
    return `<label class="template-card${draft.templateId === t.id ? ' on' : ''}">
      <input type="radio" name="exam-template" data-exam-field="template" value="${t.id}" ${draft.templateId === t.id ? 'checked' : ''}>
      <div><h4>${esc(t.name)} <span>${esc(t.source)}</span></h4>
      <p>${esc(detail)}</p>
      <div class="template-meta">${need}题，满分${total}分 · 当前范围${pool.length}题${pool.length < need ? '（题量不足）' : ''}</div></div>
    </label>`;
  }).join('');

  const countModeDisabled = draft.mode === 'template';
  const summary = draft.mode === 'template'
    ? '按模板结构抽题，单题分值以模板为准'
    : draft.mode === 'weak'
      ? `当前范围${pool.length}题，其中薄弱题${weakPool.length}题，可抽${draft.onlyWeak ? weakPool.length : pool.length}题`
      : `当前范围共${pool.length}题，总分${poolScore}分`;

  app.innerHTML = `
  <div class="view">
    <div class="wrap">
      <div class="list-head">
        <h1>模拟考试</h1>
        <span class="chip">${esc(EXAM.note || '按范围组卷')}</span>
        <div class="spacer"></div>
        <button class="btn ghost" data-act="home">返回题库</button>
      </div>
      <p class="exam-lead">组卷后可中途退出，进度保存在本机；交卷后选择题自动判分，解答题逐题看参考答案并按评分标准逐项自评，未满分的题进入错题本。</p>

      <div class="card exam-builder">
        <section class="exam-step">
          <h3>组卷方式</h3>
          <div class="exam-modes">
            <label class="exam-mode${draft.mode === 'scope' ? ' on' : ''}"><input type="radio" name="exam-mode" data-exam-field="mode" value="scope" ${draft.mode === 'scope' ? 'checked' : ''}><span>按范围组卷</span><em>勾选章节或具体考点，默认选中今年考试范围</em></label>
            <label class="exam-mode${draft.mode === 'weak' ? ' on' : ''}"><input type="radio" name="exam-mode" data-exam-field="mode" value="weak" ${draft.mode === 'weak' ? 'checked' : ''}><span>按薄弱点组卷</span><em>依据错题本、部分正确与考点得分率加权抽题</em></label>
            <label class="exam-mode${draft.mode === 'template' ? ' on' : ''}"><input type="radio" name="exam-mode" data-exam-field="mode" value="template" ${draft.mode === 'template' ? 'checked' : ''}><span>按真题题型模板</span><em>按内招/外招题型与分值结构抽题，真题原文不上线</em></label>
          </div>
        </section>

        <section class="exam-step">
          <h3>${draft.mode === 'template' ? '题型模板' : draft.mode === 'weak' ? '薄弱点设置' : '章节与考点范围'}</h3>
          ${draft.mode === 'scope' ? `
            <div class="exam-sub">章节</div>
            <div class="exam-grid chapters">${chapterRows}</div>
            <div class="exam-sub">具体考点 <span>已选${draft.points.length}个</span></div>
            <div class="point-groups">${pointRows}</div>` : ''}
          ${draft.mode === 'weak' ? `
            <div class="weak-box">
              <div class="weak-head">薄弱考点与当前正确率</div>
              <div class="weak-tags">${weakList}</div>
              <div class="exam-checks-row">
                <label class="exam-check"><input type="checkbox" data-exam-field="onlyWeak" ${draft.onlyWeak ? 'checked' : ''}><span>只抽薄弱点题目</span><em>取消则从全部范围按薄弱程度加权</em></label>
                <label class="exam-check"><input type="checkbox" data-exam-field="weightByWeak" ${draft.weightByWeak ? 'checked' : ''}><span>按薄弱程度加权</span><em>越弱且错得越多，被抽中的概率越高</em></label>
              </div>
            </div>
            <div class="exam-sub">章节范围</div>
            <div class="exam-grid chapters">${chapterRows}</div>` : ''}
          ${draft.mode === 'template' ? `<div class="exam-sub">章节范围</div><div class="exam-grid chapters">${chapterRows}</div><div class="exam-sub">模板</div><div class="template-list">${templateRows}</div>` : ''}
        </section>

        <section class="exam-step">
          <h3>组卷参数</h3>
          ${countModeDisabled ? '<p class="exam-note">模板模式下题量与各题分值由模板固定。</p>' : `
          <div class="param-row">
            <div class="param-label">题量 / 总分</div>
            <div class="param-controls">
              <label class="inline-radio"><input type="radio" name="exam-count-mode" data-exam-field="countMode" value="count" ${draft.countMode === 'count' ? 'checked' : ''}> 按题量</label>
              <input class="num-input" type="number" min="1" max="99" step="1" data-exam-field="count" value="${esc(String(draft.count))}" ${draft.countMode === 'count' ? '' : 'disabled'}>
              <label class="inline-radio"><input type="radio" name="exam-count-mode" data-exam-field="countMode" value="score" ${draft.countMode === 'score' ? 'checked' : ''}> 按总分</label>
              <input class="num-input" type="number" min="5" max="150" step="5" data-exam-field="totalScore" value="${esc(String(draft.totalScore))}" ${draft.countMode === 'score' ? '' : 'disabled'}>
            </div>
          </div>`}
          <div class="param-row">
            <div class="param-label">考试时长</div>
            <div class="param-controls">
              <input class="num-input" type="number" min="5" max="240" step="5" data-exam-field="minutes" value="${esc(String(draft.minutes))}">
              <span class="param-unit">分钟</span>
            </div>
          </div>
          <div class="exam-summary">${esc(summary)}</div>
        </section>

        <div class="exam-submit">
          <button class="btn primary" data-act="exam:start">开始考试 →</button>
          <button class="btn ghost" data-act="home">取消</button>
        </div>
      </div>
    </div>
  </div>`;
  markNav('exam');
}

export { viewExam, draft as examDraft, ensureDraft, pointsOfChapters, defaultChapters, selectedPool };
