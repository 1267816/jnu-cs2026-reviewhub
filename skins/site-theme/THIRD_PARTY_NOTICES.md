# Third-party notices（四站主题模块）

## GhostFibers

- Source: Ghost Fibers from [React Bits](https://reactbits.dev/backgrounds/ghost-fibers) by David Haz
- File: `ghost-fibers.js`（由 `src/GhostFibers.jsx` 去掉 React 包装移植成普通脚本的 WebGL2 渲染器，着色器与渲染逻辑同主导航 `skins/ghostfibers/`）
- License: **MIT + Commons Clause License Condition v1.0**, Copyright (c) 2026 David Haz
- License text: https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md

Permission is granted to use, copy, modify, merge, publish and distribute these components
as part of an application, website, or product, provided the copyright notice and this
permission notice are included. Under the Commons Clause restriction, the components may
not be sold, sublicensed, or redistributed on their own, in a bundle, or as a ported version.

`site-theme.js` / `site-theme.css` 中其余主题面板与皮肤切换逻辑为本仓库自写；
`silk-lines-dark.svg` / `silk-lines-light.svg` 为无 WebGL2 或脚本加载期间的自绘静态兜底，不含上述源码。
