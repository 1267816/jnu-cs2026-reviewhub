# -*- coding: utf-8 -*-
base = r'D:/Github_Repo/jnu-cs2026-reviewhub/高等数学（上）/1267816/高等数学习题网站/web/assets/css'
p = base + '/views-quiz.css'
s = open(p, encoding='utf-8').read()
if '.point-tag{' not in s:
    s += """
/* 考点标签 */
.point-tag{display:inline-block;font-size:11.5px;line-height:1.7;padding:1px 8px;border-radius:7px;border:1px solid rgba(160,140,255,.28);background:rgba(160,140,255,.09);color:var(--violet);white-space:normal}
.point-tag.ch{border-color:var(--line);background:var(--panel-2);color:var(--dim)}
.qhead .point-tag{margin-top:1px}
"""
open(p, 'w', encoding='utf-8').write(s)

p = base + '/views-result.css'
s = open(p, encoding='utf-8').read()
if '.exam-builder{' not in s:
    s += """
/* ============ 考点统计与模拟考试组卷 ============ */
.result-tip{font-size:13px;color:var(--amber);margin-top:12px;line-height:1.8}
.result-note{font-size:12px;color:var(--dim);margin-top:10px}
.rh-idx{font-size:12px;color:var(--dim);font-family:var(--mono)}
.table-card{padding:10px 18px;overflow-x:auto}
.analysis-table{width:100%;border-collapse:collapse;font-size:13px;min-width:680px}
.analysis-table th{text-align:left;color:var(--dim);font-weight:500;padding:12px 10px;border-bottom:1px solid var(--line);white-space:nowrap}
.analysis-table td{padding:12px 10px;border-bottom:1px solid var(--line);font-family:var(--mono)}
.analysis-table tr:last-child td{border-bottom:none}
.analysis-table td:first-child{font-family:var(--sans);min-width:220px}
.point-name{display:block;color:var(--txt)}
.point-ch{display:block;font-size:11.5px;color:var(--dim);margin-top:2px}

.exam-entry{padding:22px 24px;display:flex;align-items:center;gap:20px;flex-wrap:wrap}
.exam-entry > div{flex:1;min-width:260px}
.exam-entry h3{font-size:17px;margin-bottom:6px}
.exam-entry p{font-size:13px;color:var(--dim);line-height:1.8}

.exam-lead{color:var(--dim);font-size:13px;margin-top:12px;line-height:1.8;max-width:820px}
.exam-builder{padding:26px 28px;margin-top:20px}
.exam-step{padding:20px 0;border-bottom:1px dashed var(--line)}
.exam-step:first-child{padding-top:0}
.exam-step h3{font-size:16px;margin-bottom:14px}
.exam-modes{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.exam-mode{display:flex;flex-direction:column;gap:5px;padding:14px 16px;border:1px solid var(--line);border-radius:14px;background:var(--panel-2);cursor:pointer;transition:.18s}
.exam-mode:hover{border-color:var(--line-strong)}
.exam-mode.on{border-color:rgba(62,233,255,.55);background:rgba(62,233,255,.07)}
.exam-mode input{display:none}
.exam-mode span{font-size:14px;font-weight:600}
.exam-mode em{font-style:normal;font-size:12px;color:var(--dim);line-height:1.65}
.exam-sub{font-size:13px;color:var(--txt-2);margin:16px 0 10px}
.exam-sub span{color:var(--dim);margin-left:8px;font-size:12px}
.exam-grid{display:grid;gap:8px}
.exam-grid.chapters{grid-template-columns:repeat(auto-fit,minmax(230px,1fr))}
.exam-check{display:flex;align-items:center;gap:9px;padding:10px 12px;border:1px solid var(--line);border-radius:11px;background:var(--panel);font-size:13px;cursor:pointer}
.exam-check input{accent-color:var(--cyan);width:15px;height:15px;flex:0 0 auto}
.exam-check span{flex:1;min-width:0}
.exam-check em{font-style:normal;font-size:11.5px;color:var(--dim);white-space:nowrap}
.exam-check.disabled{opacity:.45;cursor:not-allowed}
.exam-check.point{padding:8px 10px;font-size:12.5px}
.point-group{border:1px solid var(--line);border-radius:14px;padding:12px 14px;background:var(--panel);margin-top:10px}
.point-group-head{display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:13px;color:var(--txt-2);margin-bottom:10px}
.point-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:8px;max-height:260px;overflow:auto;padding-right:4px}
.point-groups{max-height:440px;overflow:auto;padding-right:4px}
.exam-empty{font-size:13px;color:var(--dim)}
.weak-box{border:1px solid var(--line);border-radius:14px;padding:14px 16px;background:var(--panel);margin-bottom:6px}
.weak-head{font-size:13px;color:var(--txt-2);margin-bottom:10px}
.weak-tags{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}
.weak-tag{font-size:12px;padding:4px 9px;border-radius:8px;border:1px solid rgba(255,196,107,.28);background:rgba(255,196,107,.08);color:var(--amber)}
.weak-tag b{font-family:var(--mono);font-weight:600}
.exam-checks-row{display:grid;gap:8px}
.template-list{display:grid;gap:10px}
.template-card{display:flex;gap:12px;padding:14px 16px;border:1px solid var(--line);border-radius:14px;background:var(--panel);cursor:pointer}
.template-card.on{border-color:rgba(62,233,255,.55);background:rgba(62,233,255,.07)}
.template-card input{accent-color:var(--cyan);margin-top:4px;flex:0 0 auto}
.template-card h4{font-size:14px;margin-bottom:4px}
.template-card h4 span{font-weight:400;font-size:12px;color:var(--dim);margin-left:8px}
.template-card p{font-size:12.5px;color:var(--txt-2);line-height:1.75}
.template-meta{font-size:12px;color:var(--dim);margin-top:4px}
.param-row{display:flex;align-items:center;gap:14px;margin-bottom:14px;flex-wrap:wrap}
.param-label{width:100px;font-size:13px;color:var(--txt-2);flex:0 0 auto}
.param-controls{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.inline-radio{display:inline-flex;align-items:center;gap:6px;font-size:13px;color:var(--txt-2);cursor:pointer}
.inline-radio input{accent-color:var(--cyan)}
.num-input{width:96px;padding:9px 11px;border-radius:10px;border:1px solid var(--line-strong);background:var(--panel-2);color:var(--txt);font-family:var(--mono);font-size:13.5px;outline:none}
.num-input:focus{border-color:var(--cyan)}
.num-input:disabled{opacity:.4}
.param-unit{font-size:12.5px;color:var(--dim)}
.exam-note{font-size:13px;color:var(--dim);margin-bottom:8px}
.exam-summary{font-size:13px;color:var(--cyan);margin-top:4px}
.exam-submit{display:flex;gap:12px;align-items:center;padding-top:22px;flex-wrap:wrap}
@media(max-width:760px){
  .exam-modes{grid-template-columns:1fr}
  .exam-builder{padding:20px 16px}
  .param-label{width:100%}
}
"""
open(p, 'w', encoding='utf-8').write(s)
print('css appended')
