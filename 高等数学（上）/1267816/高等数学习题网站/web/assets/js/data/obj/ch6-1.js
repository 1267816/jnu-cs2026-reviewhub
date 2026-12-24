/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch6-1',
  name: '习题6-2 定积分在几何上的应用',
  questions: [
    {
      id: 'o-ch6-1-q2-s1',
      src: 'ch6-1-q2',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求由下列各组曲线所围成的图形的面积：
$y=\dfrac{1}{2}x^2$ 与 $x^2+y^2=8$（两部分都要计算）
______`,
      ans: String.raw`如图 6-2，先计算图形 $D_1$（阴影部分）的面积，容易求得 $y=\dfrac12x^2$ 与 $x^2+y^2=8$ 的交点为 $(-2,2)$ 和 $(2,2)$. 取 $x$ 为积分变量，则 $x$ 的变化范围为 $[-2,2]$，相应于 $[-2,2]$ 上的任一小区间 $[x,x+\mathrm{d}x]$ 的窄条面积近似于高为 $\sqrt{8-x^2}-\dfrac12x^2$、底为 $\mathrm{d}x$ 的窄矩形的面积，因此有
$$A_1=\int_{-2}^2\left(\sqrt{8-x^2}-\frac12x^2\right)\mathrm{d}x=2\int_0^2\left(\sqrt{8-x^2}-\frac12x^2\right)\mathrm{d}x$$
$$=2\left[\frac{x}{2}\sqrt{8-x^2}+4\arcsin\frac{x}{2\sqrt2}-\frac16x^3\right]_0^2=2\pi+\frac43,$$
图形 $D_2$ 的面积为
$$A_2=\pi(2\sqrt2)^2-\left(2\pi+\frac43\right)=6\pi-\frac43.$$`,
      exp: String.raw`求交点，判断上下曲线，取 $x$（或 $y$）为积分变量积分 $\int|y_上-y_下|\,\mathrm{d}x$。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q2-s2',
      src: 'ch6-1-q2',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求由下列各组曲线所围成的图形的面积：
$y=\dfrac{1}{x}$ 与直线 $y=x$ 及 $x=2$
______`,
      ans: String.raw`如图 6-3，取 $x$ 为积分变量，则 $x$ 的变化范围为 $[1,2]$，相应于 $[1,2]$ 上的任一小区间 $[x,x+\mathrm{d}x]$ 的窄条面积近似于高为 $x-\dfrac1x$、底为 $\mathrm{d}x$ 的窄矩形的面积，因此有
$$A=\int_1^2\left(x-\frac1x\right)\mathrm{d}x=\left[\frac12x^2-\ln x\right]_1^2=\frac32-\ln2.$$`,
      exp: String.raw`求交点，判断上下曲线，取 $x$（或 $y$）为积分变量积分 $\int|y_上-y_下|\,\mathrm{d}x$。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q2-s3',
      src: 'ch6-1-q2',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求由下列各组曲线所围成的图形的面积：
$y=\mathrm{e}^x,y=\mathrm{e}^{-x}$ 与直线 $x=1$
______`,
      ans: String.raw`如图 6-4，取 $x$ 为积分变量，则 $x$ 的变化范围为 $[0,1]$，相应于 $[0,1]$ 上的任一小区间 $[x,x+\mathrm{d}x]$ 的窄条面积近似于高为 $\mathrm{e}^x-\mathrm{e}^{-x}$、底为 $\mathrm{d}x$ 的窄矩形的面积，因此有
$$A=\int_0^1(\mathrm{e}^x-\mathrm{e}^{-x})\mathrm{d}x=\mathrm{e}+\frac1{\mathrm{e}}-2.$$`,
      exp: String.raw`求交点，判断上下曲线，取 $x$（或 $y$）为积分变量积分 $\int|y_上-y_下|\,\mathrm{d}x$。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q2-s4',
      src: 'ch6-1-q2',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求由下列各组曲线所围成的图形的面积：
$y=\ln x,y$ 轴与直线 $y=\ln a,y=\ln b\ (b>a>0)$.
______`,
      ans: String.raw`如图 6-5，取 $y$ 为积分变量，则 $y$ 的变化范围为 $[\ln a,\ln b]$，相应于 $[\ln a,\ln b]$ 上的任一小区间 $[y,y+\mathrm{d}y]$ 的窄条面积近似于高为 $\mathrm{d}y$、底为 $\mathrm{e}^y$ 的窄矩形的面积，因此有
$$A=\int_{\ln a}^{\ln b}\mathrm{e}^y\mathrm{d}y=\left[\mathrm{e}^y\right]_{\ln a}^{\ln b}=b-a.$$`,
      exp: String.raw`求交点，判断上下曲线，取 $x$（或 $y$）为积分变量积分 $\int|y_上-y_下|\,\mathrm{d}x$。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q15-s1',
      src: 'ch6-1-q15',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      score: 3,
      q: String.raw`求下列已知曲线所围成的图形按指定的轴旋转所产生的旋转体的体积：
$y=x^2,x=y^2$，绕 $y$ 轴
______`,
      ans: String.raw`$V=\displaystyle\int_0^1\left[\pi(\sqrt{y})^2-\pi(y^2)^2\right]\mathrm{d}y=\frac3{10}\pi$`,
      exp: String.raw`绕 $x$ 轴用 $V=\pi\int y^2\mathrm{d}x$；绕 $y$ 轴可用柱壳法 $V=2\pi\int xy\,\mathrm{d}x$，先画图定积分限。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q15-s2',
      src: 'ch6-1-q15',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列已知曲线所围成的图形按指定的轴旋转所产生的旋转体的体积：
$y=\arcsin x,x=1,y=0$，绕 $x$ 轴
______`,
      ans: String.raw`$V=\displaystyle\int_0^1\pi(\arcsin x)^2\mathrm{d}x=\left[\pi x(\arcsin x)^2\right]_0^1-2\pi\int_0^1\frac{x}{\sqrt{1-x^2}}\arcsin x\mathrm{d}x$
$$=\frac{\pi^3}{4}-2\pi\left\{\left[-\sqrt{1-x^2}\arcsin x\right]_0^1+\int_0^1\mathrm{d}x\right\}=\frac{\pi^3}{4}-2\pi.$$`,
      exp: String.raw`绕 $x$ 轴用 $V=\pi\int y^2\mathrm{d}x$；绕 $y$ 轴可用柱壳法 $V=2\pi\int xy\,\mathrm{d}x$，先画图定积分限。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q15-s3',
      src: 'ch6-1-q15',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列已知曲线所围成的图形按指定的轴旋转所产生的旋转体的体积：
$x^2+(y-5)^2=16$，绕 $x$ 轴
______`,
      ans: String.raw`该立体为由曲线 $y=5+\sqrt{16-x^2},x=-4,x=4,y=0$ 所围成图形绕 $x$ 轴旋转所得立体减去由曲线 $y=5-\sqrt{16-x^2},x=-4,x=4,y=0$ 所围成图形绕 $x$ 轴旋转所得立体，因此体积为
$$V=\int_{-4}^4\pi(5+\sqrt{16-x^2})^2\mathrm{d}x-\int_{-4}^4\pi(5-\sqrt{16-x^2})^2\mathrm{d}x$$
$$=\int_{-4}^420\pi\sqrt{16-x^2}\mathrm{d}x$$
$$\stackrel{x=4\sin t}{=}\int_{-\frac\pi2}^{\frac\pi2}320\pi\cos^2t\mathrm{d}t=640\pi\int_0^{\frac\pi2}\cos^2t\mathrm{d}t=160\pi^2.$$`,
      exp: String.raw`绕 $x$ 轴用 $V=\pi\int y^2\mathrm{d}x$；绕 $y$ 轴可用柱壳法 $V=2\pi\int xy\,\mathrm{d}x$，先画图定积分限。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q15-s4',
      src: 'ch6-1-q15',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列已知曲线所围成的图形按指定的轴旋转所产生的旋转体的体积：
摆线 $x=a(t-\sin t),y=a(1-\cos t)$ 的一拱，$y=0$，绕直线 $y=2a$.
______`,
      ans: String.raw`该立体可看作由直线 $y=2a,y=0,x=0,x=2\pi a$ 所围成的图形绕 $y=2a$ 旋转所得的圆柱体减去由摆线以及直线 $y=2a,x=0,x=2\pi a$ 所围成的图形绕 $y=2a$ 旋转所得的立体，记摆线上的点为 $(x,y)$，则体积为
$$V=\pi(2a)^2(2\pi a)-\int_0^{2\pi a}\pi(2a-y)^2\mathrm{d}x=8\pi^2a^3-\int_0^{2\pi a}\pi(2a-y)^2\mathrm{d}x,$$
再根据摆线的参数方程进行换元，即作换元 $x=a(t-\sin t)$，此时 $y=a(1-\cos t)$，因此有
$$V=8\pi^2a^3-\int_0^{2\pi}\pi\left[2a-a(1-\cos t)\right]^2a(1-\cos t)\mathrm{d}t$$
$$=8\pi^2a^3-\pi a^3\int_0^{2\pi}(1+\cos t-\cos^2t-\cos^3t)\mathrm{d}t$$
$$=8\pi^2a^3-4\pi a^3\int_0^{\frac\pi2}\sin^2t\mathrm{d}t=7\pi^2a^3.$$`,
      exp: String.raw`绕 $x$ 轴用 $V=\pi\int y^2\mathrm{d}x$；绕 $y$ 轴可用柱壳法 $V=2\pi\int xy\,\mathrm{d}x$，先画图定积分限。`,
      rubric: []
    },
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
      rubric: [],
      fig: 'assets/img/fig6-23.png'
    },
    {
      id: 'o-ch6-1-q20',
      src: 'ch6-1-q20',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'choice',
      score: 2,
      q: String.raw`曲线 $y=\sin x\ (0\leqslant x\leqslant\pi)$ 与 $x$ 轴所围图形绕 $y$ 轴旋转所得旋转体的体积为______。`,
      opts: [String.raw`$(2,4)$`, String.raw`$0.18k$`, String.raw`$2\pi^2$`, String.raw`$\dfrac{v_0}{g}$`],
      ans: 'C',
      exp: String.raw`选择柱壳法、截面法或一般微元法写体积积分，注意旋转轴位置确定半径与限。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q21-s1',
      src: 'ch6-1-q21',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`设由抛物线 $y=2x^2$ 和直线 $x=a,x=2$ 及 $y=0$ 所围成的平面图形为 $D_1$，由抛物线 $y=2x^2$ 和直线 $x=a$ 及 $y=0$ 所围成的平面图形为 $D_2$，其中 $0<a<2$（图6-24）.
试求 $D_1$ 绕 $x$ 轴旋转而成的旋转体体积 $V_1$，$D_2$ 绕 $y$ 轴旋转而成的旋转体体积 $V_2$
______`,
      ans: String.raw`$V_1=\pi\displaystyle\int_a^2(2x^2)^2\mathrm{d}x=\frac{4\pi}{5}(32-a^5)$；
$$V_2=\pi a^2\cdot2a^2-\pi\int_0^{2a^2}\frac{y}{2}\mathrm{d}y=2\pi a^4-\pi a^4=\pi a^4.$$`,
      exp: String.raw`选择柱壳法、截面法或一般微元法写体积积分，注意旋转轴位置确定半径与限。`,
      rubric: [],
      fig: 'assets/img/fig6-24.png'
    },
    {
      id: 'o-ch6-1-q21-s2',
      src: 'ch6-1-q21',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`设由抛物线 $y=2x^2$ 和直线 $x=a,x=2$ 及 $y=0$ 所围成的平面图形为 $D_1$，由抛物线 $y=2x^2$ 和直线 $x=a$ 及 $y=0$ 所围成的平面图形为 $D_2$，其中 $0<a<2$（图6-24）.
问当 $a$ 为何值时，$V_1+V_2$ 取得最大值？试求此最大值.
______`,
      ans: String.raw`设
$$V=V_1+V_2=\frac{4\pi}{5}(32-a^5)+\pi a^4,$$
由 $V'=4\pi a^3(1-a)=0$，解得区间 $(0,2)$ 内惟一驻点 $a=1$.
当 $0<a<1$ 时，$V'>0$；当 $a>1$ 时，$V'<0$. 因此 $a=1$ 是极大值点也是最大值点，此时 $V_1+V_2$ 取得最大值 $\dfrac{129}{5}\pi$.`,
      exp: String.raw`选择柱壳法、截面法或一般微元法写体积积分，注意旋转轴位置确定半径与限。`,
      rubric: [],
      fig: 'assets/img/fig6-24.png'
    },
    {
      id: 'o-ch6-1-q25',
      src: 'ch6-1-q25',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'choice',
      score: 2,
      q: String.raw`星形线 $x=a\cos^3 t,\ y=a\sin^3 t$ 的全长为______。`,
      opts: [String.raw`$-1$`, String.raw`$12$`, String.raw`$17$`, String.raw`$6a$`],
      ans: 'D',
      exp: String.raw`直角坐标 $s=\int\sqrt{1+y'^2}\,\mathrm{d}x$，参数方程 $s=\int\sqrt{x'^2+y'^2}\,\mathrm{d}t$，极坐标 $s=\int\sqrt{\rho^2+\rho'^2}\,\mathrm{d}\theta$。`,
      rubric: [],
      fig: 'assets/img/fig6-25.png'
    },
    {
      id: 'o-ch6-1-q28',
      src: 'ch6-1-q28',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'choice',
      score: 2,
      q: String.raw`对数螺线 $\rho=\mathrm{e}^{a\theta}$ 相应于 $0\leqslant\theta\leqslant\varphi$ 的一段弧长为______。`,
      opts: [String.raw`$\dfrac{\sqrt{1+a^2}}{a}\left(\mathrm{e}^{a\varphi}-1\right)$`, String.raw`$-\dfrac{1}{2}\left(x^2-\dfrac{3}{2}\right)\cos2x+\dfrac{x}{2}\sin2x+C$`, String.raw`$\dfrac{x^3}{6}+\dfrac{1}{2}x^2\sin x+x\cos x-\sin x+C$`, String.raw`$-\dfrac{2}{17}\mathrm{e}^{-2x}\left(\cos\dfrac{x}{2}+4\sin\dfrac{x}{2}\right)+C$`],
      ans: 'A',
      exp: String.raw`直角坐标 $s=\int\sqrt{1+y'^2}\,\mathrm{d}x$，参数方程 $s=\int\sqrt{x'^2+y'^2}\,\mathrm{d}t$，极坐标 $s=\int\sqrt{\rho^2+\rho'^2}\,\mathrm{d}\theta$。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q30',
      src: 'ch6-1-q30',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'choice',
      score: 2,
      q: String.raw`心形线 $\rho=a(1+\cos\theta)$ 的全长为______。`,
      opts: [String.raw`$-1$`, String.raw`$8a$`, String.raw`$12$`, String.raw`$17$`],
      ans: 'B',
      exp: String.raw`直角坐标 $s=\int\sqrt{1+y'^2}\,\mathrm{d}x$，参数方程 $s=\int\sqrt{x'^2+y'^2}\,\mathrm{d}t$，极坐标 $s=\int\sqrt{\rho^2+\rho'^2}\,\mathrm{d}\theta$。`,
      rubric: []
    }
  ]
};
