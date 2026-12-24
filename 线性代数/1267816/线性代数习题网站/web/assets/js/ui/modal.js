/* 迁移相关的弹窗：导出、导入、复制记录。 */
import { SITE } from '../config.js';
import { store, persist } from '../core/store.js';
import { esc } from '../core/utils.js';
import { openModal, closeModal, toast, copyText } from '../core/dom.js';
import { exportCode, decodeSyncCode, mergeProgress, syncSignature } from '../domain/sync.js';
import { emit } from '../core/bus.js';

function showExport() {
  const code = exportCode();
  const cnt = Object.keys(store.progress).length;
  openModal(`
    <h3>导出答题记录</h3>
    <p>已练${cnt}题 · 错题${Object.keys(store.wrong).length}题 · 收藏${Object.keys(store.fav).length}题。<br>
    复制下面这段文本，在另一台设备点「导入记录」粘贴即可迁移。</p>
    <textarea id="exportBox" readonly>${esc(code)}</textarea>
    <div class="modal-actions">
      <button class="btn ghost" data-act="closeModal">关闭</button>
      <button class="btn" data-act="downloadCode">下载文件</button>
      <button class="btn" data-act="copyCode">复制记录码</button>
      <button class="btn primary" data-act="copySyncLink">复制同步链接</button>
    </div>`);
  const box = document.getElementById('exportBox');
  if (box) setTimeout(() => {
    box.focus();
    box.select();
  }, 50);
}

function showImport() {
  openModal(`
    <h3>导入答题记录</h3>
    <p>把在另一台设备「导出」得到的文本粘贴到下面，点击导入即可合并进度。导入不会删除本机已有的记录。</p>
    <textarea id="importBox" placeholder="在这里粘贴记录文本…"></textarea>
    <div class="modal-actions">
      <button class="btn ghost" data-act="closeModal">关闭</button>
      <button class="btn primary" data-act="doImport">导入并合并</button>
    </div>`);
  const box = document.getElementById('importBox');
  if (box) setTimeout(() => box.focus(), 80);
}

function doImport() {
  const box = document.getElementById('importBox');
  const txt = ((box && box.value) || '').trim();
  if (!txt) {
    toast('先粘贴记录或同步链接');
    return;
  }
  let data;
  try {
    if (txt.charAt(0) === '{') data = JSON.parse(txt);
    else {
      const m = txt.match(/#sync=([^&\s]+)/);
      data = decodeSyncCode(m ? m[1] : txt);
    }
  } catch (e) {
    toast(e && e.message ? e.message : '格式不对，请确认粘贴完整');
    return;
  }
  if (!data || typeof data !== 'object') {
    toast('这段内容里没有可用的记录');
    return;
  }
  const n = mergeProgress(data);
  store.lastSyncSig = syncSignature();
  persist();
  closeModal();
  emit('render');
  toast('已导入' + n + '题练习记录');
}

function copyCode() {
  const box = document.getElementById('exportBox');
  if (!box) return;
  box.focus();
  box.select();
  copyText(box.value, '已复制，去另一台设备粘贴');
}

function downloadCode() {
  const blob = new Blob([exportCode()], {type: 'application/json'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = SITE.downloadName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  toast('已下载记录文件');
}

export {showExport, showImport, doImport, copyCode, downloadCode};
