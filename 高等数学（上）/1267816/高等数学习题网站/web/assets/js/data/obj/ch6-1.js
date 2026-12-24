/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch6-1',
  name: '习题6-2 定积分在几何上的应用',
  questions: [
    {
      id: 'o-ch6-1-q18',
      src: 'ch6-1-q18',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'choice',
      score: 2,
      q: String.raw`底面是半径为 $R$ 的圆，垂直于底面上一条固定直径的所有截面都是等边三角形的立体体积为（　）。`,
      opts: [String.raw`$\dfrac{4\sqrt{3}}{3}R^3$`, String.raw`$\dfrac{2\sqrt{3}}{3}R^3$`, String.raw`$\dfrac{4}{3}\pi R^3$`, String.raw`$\sqrt{3}R^3$`],
      ans: 'A',
      exp: String.raw`选择柱壳法、截面法或一般微元法写体积积分，注意旋转轴位置确定半径与限。`,
      fig: 'assets/img/fig6-23.png',
      rubric: []
    },
    {
      id: 'o-ch6-1-q20',
      src: 'ch6-1-q20',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      score: 2,
      q: String.raw`曲线 $y=\sin x\ (0\leqslant x\leqslant\pi)$ 与 $x$ 轴所围图形绕 $y$ 轴旋转所得旋转体的体积为______。`,
      ans: String.raw`$2\pi^2$`,
      exp: String.raw`选择柱壳法、截面法或一般微元法写体积积分，注意旋转轴位置确定半径与限。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q25',
      src: 'ch6-1-q25',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      score: 2,
      q: String.raw`星形线 $x=a\cos^3 t,\ y=a\sin^3 t$ 的全长为______。`,
      ans: String.raw`$6a$`,
      exp: String.raw`直角坐标 $s=\int\sqrt{1+y'^2}\,\mathrm{d}x$，参数方程 $s=\int\sqrt{x'^2+y'^2}\,\mathrm{d}t$，极坐标 $s=\int\sqrt{\rho^2+\rho'^2}\,\mathrm{d}\theta$。`,
      fig: 'assets/img/fig6-25.png',
      rubric: []
    },
    {
      id: 'o-ch6-1-q28',
      src: 'ch6-1-q28',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`对数螺线 $\rho=\mathrm{e}^{a\theta}$ 相应于 $0\leqslant\theta\leqslant\varphi$ 的一段弧长为______。`,
      ans: String.raw`$\dfrac{\sqrt{1+a^2}}{a}\left(\mathrm{e}^{a\varphi}-1\right)$`,
      exp: String.raw`直角坐标 $s=\int\sqrt{1+y'^2}\,\mathrm{d}x$，参数方程 $s=\int\sqrt{x'^2+y'^2}\,\mathrm{d}t$，极坐标 $s=\int\sqrt{\rho^2+\rho'^2}\,\mathrm{d}\theta$。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q30',
      src: 'ch6-1-q30',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      score: 2,
      q: String.raw`心形线 $\rho=a(1+\cos\theta)$ 的全长为______。`,
      ans: String.raw`$8a$`,
      exp: String.raw`直角坐标 $s=\int\sqrt{1+y'^2}\,\mathrm{d}x$，参数方程 $s=\int\sqrt{x'^2+y'^2}\,\mathrm{d}t$，极坐标 $s=\int\sqrt{\rho^2+\rho'^2}\,\mathrm{d}\theta$。`,
      rubric: []
    }
  ]
};
