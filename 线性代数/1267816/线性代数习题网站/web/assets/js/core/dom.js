/* DOM通用件：toast、弹窗容器、复制。只做界面，不含业务。 */
export const app = document.getElementById('app');

function toast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._tid);
  t._tid = setTimeout(() => t.classList.remove('show'), 1900);
}

function openModal(html) {
  document.getElementById('modal').innerHTML =
    '<div class="modal-mask" data-act="closeModal"><div class="modal" role="dialog" aria-modal="true" data-stop="1">' + html + '</div></div>';
}

function closeModal() {
  document.getElementById('modal').innerHTML = '';
}

function copyText(text, okMsg) {
  const done = () => toast(okMsg || '已复制');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, okMsg));
  } else {
    fallbackCopy(text, okMsg);
  }
}

function fallbackCopy(text, okMsg) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.top = '-1000px';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch (e) {}
  ta.remove();
  toast(ok ? (okMsg || '已复制') : '复制失败，请长按手动复制');
}

function inputValue(id) {
  const el = document.getElementById(id);
  return el ? el.value : '';
}

function blankValues() {
  return Array.from(document.querySelectorAll('[data-blank]')).map(i => i.value);
}

function scrollToFeedback() {
  const fb = document.querySelector('.fb');
  if (fb) fb.scrollIntoView({block: 'nearest', behavior: 'smooth'});
}

function setTimerText(text, warn) {
  const el = document.getElementById('timer');
  if (!el) return;
  el.textContent = text;
  el.classList.toggle('warn', !!warn);
}

function syncThemeBtn() {
  const btn = document.querySelector('[data-act="theme"]');
  if (!btn) return;
  const next = document.documentElement.dataset.theme === 'dark' ? '浅色' : '深色';
  btn.setAttribute('aria-label', '切换到' + next + '模式');
  btn.title = '切换到' + next + '模式';
}

export {toast, openModal, closeModal, copyText, fallbackCopy,
        inputValue, blankValues, scrollToFeedback, setTimerText, syncThemeBtn};
