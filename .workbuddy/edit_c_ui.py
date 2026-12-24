# -*- coding: utf-8 -*-
import io
base = r'D:/Github_Repo/jnu-cs2026-reviewhub/C语言/woteteow/期末刷题网站/quiz/assets'

p = base + '/js/ui/quiz.js'
s = open(p, encoding='utf-8').read()
old = """    <span class="idx">${q.setLabel} · 第 ${q.num} 题</span>
    ${s.mode==='exam' && s.revealed ? '<span class="chip">解析已开放</span>':''}"""
new = """    <span class="idx">${q.setLabel} · 第 ${q.num} 题</span>
    ${(q.point||[]).map((p,i)=>`<span class="point-tag${i===0?' ch':''}">${esc(p)}</span>`).join('')}
    ${s.mode==='exam' && s.revealed ? '<span class="chip">解析已开放</span>':''}"""
assert old in s
s = s.replace(old, new)
old2 = """  return `<div class="fb ${ok?'ok':'no'}">
    <div class="fb-head">${ok?'✓ 回答正确':'✗ 回答错误'}${ans.prev?'<span class="fb-tag">历史上已判过</span>':''}</div>"""
new2 = """  return `<div class="fb ${ok?'ok':'no'}">
    <div class="fb-head">${ok?'✓ 回答正确':'✗ 回答错误'}${ans.prev?'<span class="fb-tag">历史上已判过</span>':''}</div>
    ${pointLine(q)}"""
assert old2 in s
s = s.replace(old2, new2)
helper = """
function pointLine(q){
  const pts = q.point || [];
  if(!pts.length) return '';
  return `<div class="fb-point">考点：${esc(pts.join(' / '))}</div>`;
}

"""
s = s.replace("export { renderQuiz, questionHead, questionBody, feedback, confirmRow };", helper + "export { renderQuiz, questionHead, questionBody, feedback, confirmRow, pointLine };")
open(p, 'w', encoding='utf-8').write(s)

p = base + '/js/ui/result.js'
s = open(p, encoding='utf-8').read()
old = """              <div class="q">${esc(q.q.slice(0,120))}${q.q.length>120?'…':''}</div>"""
new = """              ${(q.point||[]).length?`<div class="point-line">${q.point.map(p=>`<span class="point-tag">${esc(p)}</span>`).join('')}</div>`:''}
              <div class="q">${esc(q.q.slice(0,120))}${q.q.length>120?'…':''}</div>"""
assert old in s
s = s.replace(old, new)
open(p, 'w', encoding='utf-8').write(s)

p = base + '/js/ui/list.js'
s = open(p, encoding='utf-8').read()
old = """      <div class="qstem" style="font-size:15px">${esc(q.q)}</div>"""
new = """      ${(q.point||[]).length?`<div class="point-line">${q.point.map(p=>`<span class="point-tag">${esc(p)}</span>`).join('')}</div>`:''}
      <div class="qstem" style="font-size:15px">${esc(q.q)}</div>"""
assert old in s
s = s.replace(old, new)
open(p, 'w', encoding='utf-8').write(s)

p = base + '/css/views-quiz.css'
s = open(p, encoding='utf-8').read()
s += """
/* 考点标签 */
.point-tag{display:inline-block;font-size:11.5px;line-height:1.7;padding:1px 8px;border-radius:7px;border:1px solid rgba(160,140,255,.28);background:rgba(160,140,255,.09);color:var(--violet);white-space:normal}
.point-tag.ch{border-color:var(--line);background:var(--panel-2);color:var(--dim)}
.qhead .point-tag{margin-top:1px}
.fb-point{font-size:12.5px;color:var(--dim);margin:-2px 0 8px;line-height:1.7}
.point-line{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}
"""
open(p, 'w', encoding='utf-8').write(s)
print('C ui updated')
