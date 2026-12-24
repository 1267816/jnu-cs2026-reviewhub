/* ============================================================
 * 皮肤总配置：主导航「主题」按钮弹出列表的数据来源
 * 顺序即菜单显示顺序；defaultSkin 为未选择时的默认皮肤。
 * 运行时可用 ?skin=<key> 临时预览，或点「主题」按钮切换。
 * ============================================================ */
window.REVIEWHUB_SKINS = {
  defaultSkin: 'ghostfibers',
  storageKey: 'reviewhub.nav.skin',
  buttonLabel: '主题',
  list: {
    ghostfibers: {
      name: '光丝',
      entry: './skins/ghostfibers/index.html'
    },
    classic: {
      name: '原版',
      entry: ''
    }
  }
};
