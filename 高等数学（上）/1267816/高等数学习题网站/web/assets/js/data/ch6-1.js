/* 高等数学第6章 习题6-2 定积分在几何上的应用（30题）。 */
export default {
  id: 'ch6-1',
  name: '习题6-2 定积分在几何上的应用',
  questions: [
    {
      id: 'ch6-1-q1',
      point: ['第6章 定积分的应用', '由图形识别积分区域求面积'],
      type: 'calc',
      score: 6,
      q: String.raw`求图6-20中各阴影部分的面积.`,
      ans: String.raw`(1) 解方程组 $\begin{cases}y=\sqrt{x},\\y=x,\end{cases}$ 得到交点坐标为 $(0,0)$ 和 $(1,1)$.
如果取 $x$ 为积分变量，则 $x$ 的变化范围为 $[0,1]$，相应于 $[0,1]$ 上的任一小区间 $[x,x+\mathrm{d}x]$ 的窄条面积近似于高为 $\sqrt{x}-x$、底为 $\mathrm{d}x$ 的窄矩形的面积，因此有
$$A=\int_0^1(\sqrt{x}-x)\mathrm{d}x=\left[\frac23x^{\frac32}-\frac12x^2\right]_0^1=\frac16.$$
如果取 $y$ 为积分变量，则 $y$ 的变化范围为 $[0,1]$，相应于 $[0,1]$ 上的任一小区间 $[y,y+\mathrm{d}y]$ 的窄条面积近似于高为 $\mathrm{d}y$、底为 $y-y^2$ 的窄矩形的面积，因此有
$$A=\int_0^1(y-y^2)\mathrm{d}y=\left[\frac12y^2-\frac13y^3\right]_0^1=\frac16.$$
(2) 取 $x$ 为积分变量，则易知 $x$ 的变化范围为 $[0,1]$，相应于 $[0,1]$ 上的任一小区间 $[x,x+\mathrm{d}x]$ 的窄条面积近似于高为 $\mathrm{e}-\mathrm{e}^x$、底为 $\mathrm{d}x$ 的窄矩形的面积，因此有
$$A=\int_0^1(\mathrm{e}-\mathrm{e}^x)\mathrm{d}x=\left[\mathrm{e}x-\mathrm{e}^x\right]_0^1=1.$$
如果取 $y$ 为积分变量，则易知 $y$ 的变化范围为 $[1,\mathrm{e}]$，相应于 $[1,\mathrm{e}]$ 上的任一小区间 $[y,y+\mathrm{d}y]$ 的窄条面积近似于高为 $\mathrm{d}y$、底为 $\ln y$ 的窄矩形的面积，因此有
$$A=\int_1^{\mathrm{e}}\ln y\mathrm{d}y=\left[y\ln y\right]_1^{\mathrm{e}}-\int_1^{\mathrm{e}}\mathrm{d}y=\mathrm{e}-(\mathrm{e}-1)=1.$$
(3) 解方程组 $\begin{cases}y=2x,\\y=3-x^2,\end{cases}$ 得到交点坐标为 $(-3,-6)$ 和 $(1,2)$.
如果取 $x$ 为积分变量，则 $x$ 的变化范围为 $[-3,1]$，相应于 $[-3,1]$ 上的任一小区间 $[x,x+\mathrm{d}x]$ 的窄条面积近似于高为 $(3-x^2)-2x=-x^2-2x+3$、底为 $\mathrm{d}x$ 的窄矩形的面积，因此有
$$A=\int_{-3}^1(-x^2-2x+3)\mathrm{d}x=\left[-\frac13x^3-x^2+3x\right]_{-3}^1=\frac{32}{3}.$$
如果用 $y$ 为积分变量，则 $y$ 的变化范围为 $[-6,3]$，但是在 $[-6,2]$ 上的任一小区间 $[y,y+\mathrm{d}y]$ 的窄条面积近似于高为 $\mathrm{d}y$、底为 $\dfrac{y}{2}-(-\sqrt{3-y})=\dfrac{y}{2}+\sqrt{3-y}$ 的窄矩形的面积，在 $[2,3]$ 上的任一小区间 $[y,y+\mathrm{d}y]$ 的窄条面积近似于高为 $\mathrm{d}y$、宽为 $\sqrt{3-y}-(-\sqrt{3-y})=2\sqrt{3-y}$ 的窄矩形的面积，因此有
$$A=\int_{-6}^2\left(\frac{y}{2}+\sqrt{3-y}\right)\mathrm{d}y+\int_2^32\sqrt{3-y}\mathrm{d}y$$
$$=\left[\frac{y^2}{4}-\frac23(3-y)^{\frac32}\right]_{-6}^2+\left[-\frac43(3-y)^{\frac32}\right]_2^3=\frac{32}{3},$$
从这里可看到本小题以 $x$ 为积分变量较容易做. 原因是本小题中的图形边界曲线，若分为上下两段的话，则为 $y=2x$ 和 $y=3-x^2$；而分为左右两段的话，则为 $x=-\sqrt{3-y}$ 和
$$x=\begin{cases}\dfrac{y}{2}, & -6\leqslant y<2,\\\sqrt{3-y}, & 2\leqslant y\leqslant3,\end{cases}$$
其中右段曲线的表示相对比较复杂，也就导致计算形式复杂.
(4) 解方程组 $\begin{cases}y=2x+3,\\y=x^2,\end{cases}$ 得到交点坐标为 $(-1,1)$ 和 $(3,9)$，与(3)相同的原因，本小题以 $x$ 为积分变量计算较容易. 取 $x$ 为积分变量，则 $x$ 的变化范围为 $[-1,3]$，相应于 $[-1,3]$ 上的任一小区间 $[x,x+\mathrm{d}x]$ 的窄条面积近似于高为 $2x+3-x^2$、底为 $\mathrm{d}x$ 的窄矩形的面积，因此有
$$A=\int_{-1}^3(2x+3-x^2)\mathrm{d}x=\left[x^2+3x-\frac13x^3\right]_{-1}^3=\frac{32}{3}.$$`,
      exp: String.raw`从图中确定上下边界曲线及交点，分段写面积积分。`,
      fig: 'assets/img/fig6-20.png',
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q2',
      point: ['第6章 定积分的应用', '直角坐标下平面图形面积'],
      type: 'calc',
      score: 10,
      q: String.raw`求由下列各组曲线所围成的图形的面积：
(1)$y=\dfrac{1}{2}x^2$ 与 $x^2+y^2=8$（两部分都要计算）；
(2)$y=\dfrac{1}{x}$ 与直线 $y=x$ 及 $x=2$；
(3)$y=\mathrm{e}^x,y=\mathrm{e}^{-x}$ 与直线 $x=1$；
(4)$y=\ln x,y$ 轴与直线 $y=\ln a,y=\ln b\ (b>a>0)$.`,
      ans: String.raw`(1) 如图 6-2，先计算图形 $D_1$（阴影部分）的面积，容易求得 $y=\dfrac12x^2$ 与 $x^2+y^2=8$ 的交点为 $(-2,2)$ 和 $(2,2)$. 取 $x$ 为积分变量，则 $x$ 的变化范围为 $[-2,2]$，相应于 $[-2,2]$ 上的任一小区间 $[x,x+\mathrm{d}x]$ 的窄条面积近似于高为 $\sqrt{8-x^2}-\dfrac12x^2$、底为 $\mathrm{d}x$ 的窄矩形的面积，因此有
$$A_1=\int_{-2}^2\left(\sqrt{8-x^2}-\frac12x^2\right)\mathrm{d}x=2\int_0^2\left(\sqrt{8-x^2}-\frac12x^2\right)\mathrm{d}x$$
$$=2\left[\frac{x}{2}\sqrt{8-x^2}+4\arcsin\frac{x}{2\sqrt2}-\frac16x^3\right]_0^2=2\pi+\frac43,$$
图形 $D_2$ 的面积为
$$A_2=\pi(2\sqrt2)^2-\left(2\pi+\frac43\right)=6\pi-\frac43.$$
(2) 如图 6-3，取 $x$ 为积分变量，则 $x$ 的变化范围为 $[1,2]$，相应于 $[1,2]$ 上的任一小区间 $[x,x+\mathrm{d}x]$ 的窄条面积近似于高为 $x-\dfrac1x$、底为 $\mathrm{d}x$ 的窄矩形的面积，因此有
$$A=\int_1^2\left(x-\frac1x\right)\mathrm{d}x=\left[\frac12x^2-\ln x\right]_1^2=\frac32-\ln2.$$
(3) 如图 6-4，取 $x$ 为积分变量，则 $x$ 的变化范围为 $[0,1]$，相应于 $[0,1]$ 上的任一小区间 $[x,x+\mathrm{d}x]$ 的窄条面积近似于高为 $\mathrm{e}^x-\mathrm{e}^{-x}$、底为 $\mathrm{d}x$ 的窄矩形的面积，因此有
$$A=\int_0^1(\mathrm{e}^x-\mathrm{e}^{-x})\mathrm{d}x=\mathrm{e}+\frac1{\mathrm{e}}-2.$$
(4) 如图 6-5，取 $y$ 为积分变量，则 $y$ 的变化范围为 $[\ln a,\ln b]$，相应于 $[\ln a,\ln b]$ 上的任一小区间 $[y,y+\mathrm{d}y]$ 的窄条面积近似于高为 $\mathrm{d}y$、底为 $\mathrm{e}^y$ 的窄矩形的面积，因此有
$$A=\int_{\ln a}^{\ln b}\mathrm{e}^y\mathrm{d}y=\left[\mathrm{e}^y\right]_{\ln a}^{\ln b}=b-a.$$`,
      exp: String.raw`求交点，判断上下曲线，取 $x$（或 $y$）为积分变量积分 $\int|y_上-y_下|\,\mathrm{d}x$。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 3},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q3',
      point: ['第6章 定积分的应用', '直角坐标下平面图形面积'],
      type: 'calc',
      score: 6,
      q: String.raw`求抛物线 $y=-x^2+4x-3$ 及其在点 $(0,-3)$ 和 $(3,0)$ 处的切线所围成的图形的面积.`,
      ans: String.raw`首先求得导数 $\left.y'\right|_{x=0}=4,\left.y'\right|_{x=3}=-2$，故抛物线在点 $(0,-3),(3,0)$ 处的切线分别为 $y=4x-3,y=-2x+6$，容易求得这两条切线交点为 $\left(\dfrac32,3\right)$（如图 6-6），因此所求面积为
$$A=\int_0^{\frac32}\left[4x-3-(-x^2+4x-3)\right]\mathrm{d}x+\int_{\frac32}^3\left[-2x+6-(-x^2+4x-3)\right]\mathrm{d}x$$
$$=\frac94.$$`,
      exp: String.raw`求交点，判断上下曲线，取 $x$（或 $y$）为积分变量积分 $\int|y_上-y_下|\,\mathrm{d}x$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q4',
      point: ['第6章 定积分的应用', '直角坐标下平面图形面积'],
      type: 'calc',
      score: 8,
      q: String.raw`求抛物线 $y^2=2px$ 及其在点 $\left(\dfrac{p}{2},p\right)$ 处的法线所围成的图形的面积.`,
      ans: String.raw`利用隐函数求导方法，抛物线方程 $y^2=2px$ 两端分别对 $x$ 求导，得
$$2yy'=2p,$$
即 $\left.y'\right|_{\left(\frac{p}{2},p\right)}=1$，故法线斜率为 $k=-1$，从而得到法线方程为 $y=-x+\dfrac32p$（如图 6-7），因此所求面积为
$$A=\int_{-3p}^p\left(-y+\frac32p-\frac1{2p}y^2\right)\mathrm{d}y=\left[-\frac12y^2+\frac32py-\frac1{6p}y^3\right]_{-3p}^p=\frac{16}{3}p^2.$$`,
      exp: String.raw`求交点，判断上下曲线，取 $x$（或 $y$）为积分变量积分 $\int|y_上-y_下|\,\mathrm{d}x$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch6-1-q5',
      point: ['第6章 定积分的应用', '极坐标与参数方程下平面图形面积'],
      type: 'calc',
      score: 10,
      q: String.raw`求由下列各曲线所围成的图形的面积：
(1)$\rho=2a\cos\theta$；　（2）$x=a\cos^3 t,y=a\sin^3 t$；
(3)$\rho=2a(2+\cos\theta)$.`,
      ans: String.raw`(1) $A=\displaystyle\int_{-\frac\pi2}^{\frac\pi2}\frac12(2a\cos\theta)^2\mathrm{d}\theta=4a^2\int_0^{\frac\pi2}\cos^2\theta\mathrm{d}\theta=\pi a^2$.
(2) 由对称性可知，所求面积为第一象限部分面积的 4 倍，记曲线 $x=a\cos^3t,y=a\sin^3t$ 上的点为 $(x,y)$，因此
$$A=4\int_0^a y\mathrm{d}x=4\int_{\frac\pi2}^0\left[a\sin^3t\cdot3a\cos^2t(-\sin t)\right]\mathrm{d}t$$
$$=12a^2\int_0^{\frac\pi2}(\sin^4t-\sin^6t)\mathrm{d}t=\frac38\pi a^2.$$
注　对于参数方程的处理方式一般可采用本题的方法，首先根据问题化为积分（其中记曲线上的点为 $(x,y)$），再根据参数方程进行换元，即可化为关于参数的积分进行计算.
(3) $A=\displaystyle\int_0^{2\pi}\frac12\left[2a(2+\cos\theta)\right]^2\mathrm{d}\theta=2a^2\int_0^{2\pi}(4+4\cos\theta+\cos^2\theta)\mathrm{d}\theta$
$$=2a^2\int_0^{2\pi}(4+\cos^2\theta)\mathrm{d}\theta=8a^2\int_0^{\frac\pi2}(4+\cos^2\theta)\mathrm{d}\theta=18\pi a^2.$$`,
      exp: String.raw`极坐标用 $A=\dfrac12\int\rho^2\mathrm{d}\theta$；参数方程用 $\int y(t)x'(t)\mathrm{d}t$，注意确定参数范围与上下限。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 4},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 3}
      ]
    },
    {
      id: 'ch6-1-q6',
      point: ['第6章 定积分的应用', '极坐标与参数方程下平面图形面积'],
      type: 'calc',
      score: 8,
      q: String.raw`求由摆线 $x=a(t-\sin t),y=a(1-\cos t)$ 的一拱（$0\leqslant t\leqslant2\pi$）与横轴所围成的图形的面积.`,
      ans: String.raw`本题做法与题 5(2) 类似. 以 $x$ 为积分变量，则 $x$ 的变化范围为 $[0,2\pi a]$，设摆线上的点为 $(x,y)$，则所求面积为
$$A=\int_0^{2\pi a}y\mathrm{d}x,$$
再根据参数方程换元，令 $x=a(t-\sin t)$，则 $y=a(1-\cos t)$，因此有
$$A=\int_0^{2\pi}a^2(1-\cos t)^2\mathrm{d}t$$
$$=4a^2\int_0^{\frac\pi2}(1+\cos^2t)\mathrm{d}t=3\pi a^2.$$`,
      exp: String.raw`极坐标用 $A=\dfrac12\int\rho^2\mathrm{d}\theta$；参数方程用 $\int y(t)x'(t)\mathrm{d}t$，注意确定参数范围与上下限。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch6-1-q7',
      point: ['第6章 定积分的应用', '极坐标与参数方程下平面图形面积'],
      type: 'calc',
      score: 8,
      q: String.raw`求对数螺线 $\rho=\mathrm{e}^{a\theta}$（$-\pi\leqslant\theta\leqslant\pi$）及射线 $\theta=\pi$ 所围成的图形的面积.`,
      ans: String.raw`$A=\displaystyle\int_{-\pi}^{\pi}\frac12(ae^\theta)^2\mathrm{d}\theta=\frac{a^2}{4}\left[\mathrm{e}^{2\theta}\right]_{-\pi}^{\pi}=\frac{a^2}{4}(\mathrm{e}^{2\pi}-\mathrm{e}^{-2\pi})$.`,
      exp: String.raw`极坐标用 $A=\dfrac12\int\rho^2\mathrm{d}\theta$；参数方程用 $\int y(t)x'(t)\mathrm{d}t$，注意确定参数范围与上下限。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch6-1-q8',
      point: ['第6章 定积分的应用', '极坐标与参数方程下平面图形面积'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列各曲线所围成图形的公共部分的面积：
(1)$\rho=3\cos\theta$ 及 $\rho=1+\cos\theta$；　（2）$\rho=\sqrt{2}\sin\theta$ 及 $\rho^2=\cos 2\theta$.`,
      ans: String.raw`(1) 首先求出两曲线交点为 $\left(\dfrac32,\dfrac\pi3\right)$、$\left(\dfrac32,-\dfrac\pi3\right)$，由于图形关于极轴的对称性（如图 6-8），因此所求面积为极轴上面部分面积的 2 倍，即得
$$A=2\left[\int_0^{\frac\pi3}\frac12(1+\cos\theta)^2\mathrm{d}\theta+\int_{\frac\pi3}^{\frac\pi2}\frac12(3\cos\theta)^2\mathrm{d}\theta\right]=\frac{5\pi}{4}.$$
(2) 首先求出两曲线交点为 $\left(\dfrac{\sqrt2}{2},\dfrac\pi6\right)$ 和 $\left(\dfrac{\sqrt2}{2},\dfrac{5\pi}{6}\right)$，由于图形的对称性（如图 6-9），因此有
$$A=2\left[\int_0^{\frac\pi6}\frac12(\sqrt2\sin\theta)^2\mathrm{d}\theta+\int_{\frac\pi6}^{\frac\pi4}\frac12\cos2\theta\mathrm{d}\theta\right]=\frac\pi6+\frac{1-\sqrt3}{2}.$$`,
      exp: String.raw`极坐标用 $A=\dfrac12\int\rho^2\mathrm{d}\theta$；参数方程用 $\int y(t)x'(t)\mathrm{d}t$，注意确定参数范围与上下限。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch6-1-q9',
      point: ['第6章 定积分的应用', '面积综合应用（切线与最值）'],
      type: 'calc',
      score: 6,
      q: String.raw`求位于曲线 $y=\mathrm{e}^x$ 下方、该曲线过原点的切线的左方以及 $x$ 轴上方之间的图形的面积.`,
      ans: String.raw`先求曲线过原点的切线方程，设切点为 $(x_0,y_0)$，其中 $y_0=\mathrm{e}^{x_0}$，则切线的斜率为 $\mathrm{e}^{x_0}$，故切线方程为
$$y-y_0=\mathrm{e}^{x_0}(x-x_0),$$
由于该切线过原点，因此有 $y_0=\mathrm{e}^{x_0}x_0$，解得 $x_0=1,y_0=\mathrm{e}$，即切线方程为
$$y=\mathrm{e}x.$$
如图 6-10 可知所求面积为
$$A=\int_{-\infty}^0\mathrm{e}^x\mathrm{d}x+\int_0^1(\mathrm{e}^x-\mathrm{e}x)\mathrm{d}x$$
$$=\left[\mathrm{e}^x\right]_{-\infty}^0+\left[\mathrm{e}^x-\frac{\mathrm{e}}2x^2\right]_0^1=\frac{\mathrm{e}}2.$$`,
      exp: String.raw`先求切线方程或交点，写出面积表达式，再求导求最值。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q10',
      point: ['第6章 定积分的应用', '面积综合应用（切线与最值）'],
      type: 'calc',
      score: 6,
      q: String.raw`求由抛物线 $y^2=4ax$ 与过焦点的弦所围成的图形面积的最小值.`,
      ans: String.raw`抛物线的焦点为 $(a,0)$，设过焦点的直线为 $y=k(x-a)$，则该直线与抛物线的交点的纵坐标为 $y_1=\dfrac{2a-2a\sqrt{1+k^2}}{k},y_2=\dfrac{2a+2a\sqrt{1+k^2}}{k}$，面积为
$$A=\int_{y_1}^{y_2}\left(a+\frac{y}{k}-\frac{y^2}{4a}\right)\mathrm{d}y=a(y_2-y_1)+\frac{y_2^2-y_1^2}{2k}-\frac{y_2^3-y_1^3}{12a}$$
$$=\frac{8a^2(1+k^2)^{3/2}}{3k^3}=\frac{8a^2}{3}\left(1+\frac1{k^2}\right)^{3/2},$$
故面积是 $k$ 的单调减少函数，因此其最小值在 $k\to\infty$ 即弦为 $x=a$ 时取到，最小值为
$$\frac83a^2.$$`,
      exp: String.raw`先求切线方程或交点，写出面积表达式，再求导求最值。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q11',
      point: ['第6章 定积分的应用', '面积综合应用（切线与最值）'],
      type: 'calc',
      score: 8,
      q: String.raw`已知抛物线 $y=px^2+qx$（其中 $p<0,q>0$）在第一象限内与直线 $x+y=5$ 相切，且此抛物线与 $x$ 轴所围成的图形的面积为 $A$. 问 $p$ 和 $q$ 为何值时，$A$ 达到最大值，并求出此最大值.`,
      ans: String.raw`依题意知，抛物线如图 6-11 所示，求得它与 $x$ 轴交点的横坐标为 $x_1=0$，
$$x_2=-\frac{q}{p}.$$
抛物线与 $x$ 轴所围成的图形面积为
$$A=\int_0^{-\frac{q}{p}}(px^2+qx)\mathrm{d}x=\left[\frac{p}{3}x^3+\frac{q}{2}x^2\right]_0^{-\frac{q}{p}}=\frac{q^3}{6p^2}.$$
因直线 $x+y=5$ 与抛物线 $y=px^2+qx$ 相切，故它们有惟一交点. 由方程组
$$\begin{cases}x+y=5,\\y=px^2+qx,\end{cases}$$
得 $px^2+(q+1)x-5=0$，其判别式 $\Delta=(q+1)^2+20p=0$，解得 $p=-\dfrac1{20}(1+q)^2$，代入面积 $A$，得
$$A(q)=\frac{200q^3}{3(1+q)^4}.$$
令 $A'(q)=\dfrac{200q^2(3-q)}{3(q+1)^5}=0$，得惟一驻点 $q=3$. 当 $0<q<3$ 时，$A'(q)>0$；当 $q>3$ 时，$A'(q)<0$. 于是，当 $q=3$ 时，$A(q)$ 取极大值，也是最大值. 此时 $p=-\dfrac45$，最大值
$$A=\frac{225}{32}.$$`,
      exp: String.raw`先求切线方程或交点，写出面积表达式，再求导求最值。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch6-1-q12',
      point: ['第6章 定积分的应用', '旋转体体积（绕坐标轴）'],
      type: 'calc',
      score: 6,
      q: String.raw`由 $y=x^3,x=2,y=0$ 所围成的图形分别绕 $x$ 轴及 $y$ 轴旋转，计算所得两个旋转体的体积.`,
      ans: String.raw`(1) 图形绕 $x$ 轴旋转，该体积为
$$V=\int_0^2\pi(x^3)^2\mathrm{d}x=\frac{128}{7}\pi.$$
(2) 图形绕 $y$ 轴旋转，则该立体可看作圆柱体（即由 $x=2,y=8,x=0,y=0$ 所围成的图形绕 $y$ 轴所得的立体）减去由曲线 $x=\sqrt[3]{y},y=8,x=0$ 所围成的图形绕 $y$ 轴所得的立体，因此体积为
$$V=\pi\cdot2^2\cdot8-\int_0^8\pi(\sqrt[3]{y})^2\mathrm{d}y=\frac{64}{5}\pi.$$`,
      exp: String.raw`绕 $x$ 轴用 $V=\pi\int y^2\mathrm{d}x$；绕 $y$ 轴可用柱壳法 $V=2\pi\int xy\,\mathrm{d}x$，先画图定积分限。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q13',
      point: ['第6章 定积分的应用', '旋转体体积（绕坐标轴）'],
      type: 'calc',
      score: 8,
      q: String.raw`把星形线 $x^{2/3}+y^{2/3}=a^{2/3}$ 所围成的图形绕 $x$ 轴旋转（图6-21），计算所得旋转体的体积.`,
      ans: String.raw`记 $x$ 轴上方部分星形线的函数为 $y=y(x)$，则所求体积为曲线 $y=y(x)$ 与 $x$ 轴所围成的图形绕 $x$ 轴旋转而成，故有
$$V=\int_{-a}^a\pi y^2\mathrm{d}x.$$
由于星形线的参数方程为 $x=a\cos^3t,y=a\sin^3t$，所以对上述积分作换元 $x=a\cos^3t$，使得
$$V=\int_\pi^0\pi(a\sin^3t)^2(a\cos^3t)'\mathrm{d}t=\frac{32}{105}\pi a^3.$$`,
      exp: String.raw`绕 $x$ 轴用 $V=\pi\int y^2\mathrm{d}x$；绕 $y$ 轴可用柱壳法 $V=2\pi\int xy\,\mathrm{d}x$，先画图定积分限。`,
      fig: 'assets/img/fig6-21.png',
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch6-1-q14',
      point: ['第6章 定积分的应用', '旋转体体积（绕坐标轴）'],
      type: 'calc',
      score: 6,
      q: String.raw`用积分方法证明图6-22中球缺的体积为
$$V=\pi H^2\left(R-\frac{H}{3}\right).$$`,
      ans: String.raw`该立体可看作由曲线 $x=\sqrt{R^2-y^2},y=R-H$ 和 $x=0$ 所围成的图形绕 $y$ 轴旋转所得，因此体积为
$$V=\int_{R-H}^R\pi(\sqrt{R^2-y^2})^2\mathrm{d}y=\pi\left[R^2y-\frac13y^3\right]_{R-H}^R$$
$$=\pi H^2\left(R-\frac{H}{3}\right).$$`,
      exp: String.raw`绕 $x$ 轴用 $V=\pi\int y^2\mathrm{d}x$；绕 $y$ 轴可用柱壳法 $V=2\pi\int xy\,\mathrm{d}x$，先画图定积分限。`,
      fig: 'assets/img/fig6-22.png',
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q15',
      point: ['第6章 定积分的应用', '旋转体体积（绕坐标轴）'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列已知曲线所围成的图形按指定的轴旋转所产生的旋转体的体积：
(1)$y=x^2,x=y^2$，绕 $y$ 轴；
(2)$y=\arcsin x,x=1,y=0$，绕 $x$ 轴；
(3)$x^2+(y-5)^2=16$，绕 $x$ 轴；
(4)摆线 $x=a(t-\sin t),y=a(1-\cos t)$ 的一拱，$y=0$，绕直线 $y=2a$.`,
      ans: String.raw`(1) $V=\displaystyle\int_0^1\left[\pi(\sqrt{y})^2-\pi(y^2)^2\right]\mathrm{d}y=\frac3{10}\pi$.
(2) $V=\displaystyle\int_0^1\pi(\arcsin x)^2\mathrm{d}x=\left[\pi x(\arcsin x)^2\right]_0^1-2\pi\int_0^1\frac{x}{\sqrt{1-x^2}}\arcsin x\mathrm{d}x$
$$=\frac{\pi^3}{4}-2\pi\left\{\left[-\sqrt{1-x^2}\arcsin x\right]_0^1+\int_0^1\mathrm{d}x\right\}=\frac{\pi^3}{4}-2\pi.$$
(3) 该立体为由曲线 $y=5+\sqrt{16-x^2},x=-4,x=4,y=0$ 所围成图形绕 $x$ 轴旋转所得立体减去由曲线 $y=5-\sqrt{16-x^2},x=-4,x=4,y=0$ 所围成图形绕 $x$ 轴旋转所得立体，因此体积为
$$V=\int_{-4}^4\pi(5+\sqrt{16-x^2})^2\mathrm{d}x-\int_{-4}^4\pi(5-\sqrt{16-x^2})^2\mathrm{d}x$$
$$=\int_{-4}^420\pi\sqrt{16-x^2}\mathrm{d}x$$
$$\stackrel{x=4\sin t}{=}\int_{-\frac\pi2}^{\frac\pi2}320\pi\cos^2t\mathrm{d}t=640\pi\int_0^{\frac\pi2}\cos^2t\mathrm{d}t=160\pi^2.$$
(4) 该立体可看作由直线 $y=2a,y=0,x=0,x=2\pi a$ 所围成的图形绕 $y=2a$ 旋转所得的圆柱体减去由摆线以及直线 $y=2a,x=0,x=2\pi a$ 所围成的图形绕 $y=2a$ 旋转所得的立体，记摆线上的点为 $(x,y)$，则体积为
$$V=\pi(2a)^2(2\pi a)-\int_0^{2\pi a}\pi(2a-y)^2\mathrm{d}x=8\pi^2a^3-\int_0^{2\pi a}\pi(2a-y)^2\mathrm{d}x,$$
再根据摆线的参数方程进行换元，即作换元 $x=a(t-\sin t)$，此时 $y=a(1-\cos t)$，因此有
$$V=8\pi^2a^3-\int_0^{2\pi}\pi\left[2a-a(1-\cos t)\right]^2a(1-\cos t)\mathrm{d}t$$
$$=8\pi^2a^3-\pi a^3\int_0^{2\pi}(1+\cos t-\cos^2t-\cos^3t)\mathrm{d}t$$
$$=8\pi^2a^3-4\pi a^3\int_0^{\frac\pi2}\sin^2t\mathrm{d}t=7\pi^2a^3.$$`,
      exp: String.raw`绕 $x$ 轴用 $V=\pi\int y^2\mathrm{d}x$；绕 $y$ 轴可用柱壳法 $V=2\pi\int xy\,\mathrm{d}x$，先画图定积分限。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 3},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q16',
      point: ['第6章 定积分的应用', '旋转体体积（柱壳法、截面法及其他）'],
      type: 'calc',
      score: 6,
      q: String.raw`求圆盘 $x^2+y^2\leqslant a^2$ 绕 $x=-b\ (b>a>0)$ 旋转所成旋转体的体积.`,
      ans: String.raw`记由曲线 $x=\sqrt{a^2-y^2},x=-b,y=-a,y=a$ 围成的图形绕 $x=-b$ 旋转所得旋转体的体积为 $V_1$，由曲线 $x=-\sqrt{a^2-y^2},x=-b,y=-a,y=a$ 围成的图形绕 $x=-b$ 旋转所得旋转体的体积为 $V_2$，则所求体积为
$$V=V_1-V_2=\int_{-a}^a\pi(\sqrt{a^2-y^2}+b)^2\mathrm{d}y-\int_{-a}^a\pi(-\sqrt{a^2-y^2}+b)^2\mathrm{d}y$$
$$=\int_{-a}^a4\pi b\sqrt{a^2-y^2}\mathrm{d}y\stackrel{y=a\sin t}{=}\int_{-\frac\pi2}^{\frac\pi2}4\pi a^2b\cos^2t\mathrm{d}t$$
$$=8\pi a^2b\int_0^{\frac\pi2}\cos^2t\mathrm{d}t=2\pi^2a^2b.$$`,
      exp: String.raw`选择柱壳法、截面法或一般微元法写体积积分，注意旋转轴位置确定半径与限。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q17',
      point: ['第6章 定积分的应用', '旋转体体积（柱壳法、截面法及其他）'],
      type: 'calc',
      score: 6,
      q: String.raw`设有一截锥体，其高为 $h$，上、下底均为椭圆，椭圆的轴长分别为 $2a,2b$ 和 $2A,2B$，求这截锥体的体积.`,
      ans: String.raw`用与下底相距 $x$ 且平行于底面的平面去截该立体得到一个椭圆，记其半轴长分别为 $u,v$，则
$$u=\frac{a-A}{h}x+A,\quad v=\frac{b-B}{h}x+B,$$
该椭圆面积为 $\pi\left(\dfrac{a-A}{h}x+A\right)\left(\dfrac{b-B}{h}x+B\right)$，因此体积为
$$V=\int_0^h\pi\left(\frac{a-A}{h}x+A\right)\left(\frac{b-B}{h}x+B\right)\mathrm{d}x$$
$$=\frac16\pi h\left[2(ab+AB)+aB+bA\right].$$`,
      exp: String.raw`选择柱壳法、截面法或一般微元法写体积积分，注意旋转轴位置确定半径与限。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q18',
      point: ['第6章 定积分的应用', '旋转体体积（柱壳法、截面法及其他）'],
      type: 'calc',
      score: 6,
      q: String.raw`计算底面是半径为 $R$ 的圆，而垂直于底面上一条固定直径的所有截面都是等边三角形的立体体积（图6-23）.`,
      ans: String.raw`以 $x$ 为积分变量，则 $x$ 的变化范围为 $[-R,R]$，相应的截面等边三角形边长为
$2\sqrt{R^2-x^2}$，面积为 $\dfrac{\sqrt3}{4}\left(2\sqrt{R^2-x^2}\right)^2=\sqrt3(R^2-x^2)$，因此体积为
$$V=\int_{-R}^R\sqrt3(R^2-x^2)\mathrm{d}x=\frac{4\sqrt3}{3}R^3.$$`,
      exp: String.raw`选择柱壳法、截面法或一般微元法写体积积分，注意旋转轴位置确定半径与限。`,
      fig: 'assets/img/fig6-23.png',
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q19',
      point: ['第6章 定积分的应用', '旋转体体积（柱壳法、截面法及其他）'],
      type: 'calc',
      score: 8,
      q: String.raw`证明：由平面图形 $0\leqslant a\leqslant x\leqslant b,0\leqslant y\leqslant f(x)$ 绕 $y$ 轴旋转所成的旋转体的体积为
$$V=2\pi\int_a^b xf(x)\mathrm{d}x.$$`,
      ans: String.raw`取横坐标 $x$ 为积分变量，与区间 $[a,b]$ 上任一小区间 $[x,x+\mathrm{d}x]$ 相应的窄条图形绕 $y$ 轴旋转所得的旋转体近似于一圆柱壳，柱壳的高为 $f(x)$，厚为 $\mathrm{d}x$，底面圆周长为 $2\pi x$，故其体积近似等于 $2\pi xf(x)\mathrm{d}x$，从而由元素法即得结论.`,
      exp: String.raw`选择柱壳法、截面法或一般微元法写体积积分，注意旋转轴位置确定半径与限。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch6-1-q20',
      point: ['第6章 定积分的应用', '旋转体体积（柱壳法、截面法及其他）'],
      type: 'calc',
      score: 8,
      q: String.raw`利用题 19 的结论，计算曲线 $y=\sin x\ (0\leqslant x\leqslant\pi)$ 和 $x$ 轴所围成的图形绕 $y$ 轴旋转所得旋转体的体积.`,
      ans: String.raw`$V=2\pi\displaystyle\int_0^\pi x\sin x\mathrm{d}x=\pi^2\int_0^\pi\sin x\mathrm{d}x=2\pi^2$.
注　在计算积分时，这里利用了教材第五章第三节中的例 6 的结论 $\displaystyle\int_0^\pi xf(\sin x)\mathrm{d}x=\frac\pi2\int_0^\pi f(\sin x)\mathrm{d}x$.`,
      exp: String.raw`选择柱壳法、截面法或一般微元法写体积积分，注意旋转轴位置确定半径与限。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch6-1-q21',
      point: ['第6章 定积分的应用', '旋转体体积（柱壳法、截面法及其他）'],
      type: 'calc',
      score: 10,
      q: String.raw`设由抛物线 $y=2x^2$ 和直线 $x=a,x=2$ 及 $y=0$ 所围成的平面图形为 $D_1$，由抛物线 $y=2x^2$ 和直线 $x=a$ 及 $y=0$ 所围成的平面图形为 $D_2$，其中 $0<a<2$（图6-24）.
(1)试求 $D_1$ 绕 $x$ 轴旋转而成的旋转体体积 $V_1$，$D_2$ 绕 $y$ 轴旋转而成的旋转体体积 $V_2$；
(2)问当 $a$ 为何值时，$V_1+V_2$ 取得最大值？试求此最大值.`,
      ans: String.raw`(1) $V_1=\pi\displaystyle\int_a^2(2x^2)^2\mathrm{d}x=\frac{4\pi}{5}(32-a^5)$；
$$V_2=\pi a^2\cdot2a^2-\pi\int_0^{2a^2}\frac{y}{2}\mathrm{d}y=2\pi a^4-\pi a^4=\pi a^4.$$
(2) 设
$$V=V_1+V_2=\frac{4\pi}{5}(32-a^5)+\pi a^4,$$
由 $V'=4\pi a^3(1-a)=0$，解得区间 $(0,2)$ 内惟一驻点 $a=1$.
当 $0<a<1$ 时，$V'>0$；当 $a>1$ 时，$V'<0$. 因此 $a=1$ 是极大值点也是最大值点，此时 $V_1+V_2$ 取得最大值 $\dfrac{129}{5}\pi$.`,
      exp: String.raw`选择柱壳法、截面法或一般微元法写体积积分，注意旋转轴位置确定半径与限。`,
      fig: 'assets/img/fig6-24.png',
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch6-1-q22',
      point: ['第6章 定积分的应用', '平面曲线弧长'],
      type: 'calc',
      score: 8,
      q: String.raw`计算曲线 $y=\ln x$ 上相应于 $\sqrt{3}\leqslant x\leqslant\sqrt{8}$ 的一段弧的长度.`,
      ans: String.raw`$s=\displaystyle\int_{\sqrt3}^{\sqrt8}\sqrt{1+\left(\frac1x\right)^2}\mathrm{d}x\stackrel{x=\sqrt{u^2-1}}{=}\int_2^3\frac{u^2}{u^2-1}\mathrm{d}u$
$$=\left[u+\frac12\ln\left|\frac{u-1}{u+1}\right|\right]_2^3=1+\frac12\ln\frac32.$$`,
      exp: String.raw`直角坐标 $s=\int\sqrt{1+y'^2}\,\mathrm{d}x$，参数方程 $s=\int\sqrt{x'^2+y'^2}\,\mathrm{d}t$，极坐标 $s=\int\sqrt{\rho^2+\rho'^2}\,\mathrm{d}\theta$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch6-1-q23',
      point: ['第6章 定积分的应用', '平面曲线弧长'],
      type: 'calc',
      score: 8,
      q: String.raw`计算半立方抛物线 $y^2=\dfrac{2}{3}(x-1)^3$ 被抛物线 $y^2=\dfrac{x}{3}$ 截得的一段弧的长度.`,
      ans: String.raw`联立两个方程 $\begin{cases}y^2=\dfrac23(x-1)^3,\\y^2=\dfrac{x}{3},\end{cases}$ 得到两条曲线的交点为 $\left(2,\sqrt{\dfrac23}\right)$ 和 $\left(2,-\sqrt{\dfrac23}\right)$，由于曲线关于 $x$ 轴对称，因此所求弧长为第一象限部分的 2 倍，第一象限部分弧段为 $y=\sqrt{\dfrac23(x-1)^3}\ (1\leqslant x\leqslant2)$，$y'=\sqrt{\dfrac32}(x-1)$，故所求弧的长度为
$$s=2\int_1^2\sqrt{1+\frac32(x-1)}\mathrm{d}x=\sqrt6\left[\frac23\left(x-\frac13\right)^{\frac32}\right]_1^2=\frac89\left[\left(\frac52\right)^{\frac32}-1\right].$$`,
      exp: String.raw`直角坐标 $s=\int\sqrt{1+y'^2}\,\mathrm{d}x$，参数方程 $s=\int\sqrt{x'^2+y'^2}\,\mathrm{d}t$，极坐标 $s=\int\sqrt{\rho^2+\rho'^2}\,\mathrm{d}\theta$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch6-1-q24',
      point: ['第6章 定积分的应用', '平面曲线弧长'],
      type: 'calc',
      score: 6,
      q: String.raw`计算抛物线 $y^2=2px$ 从顶点到这曲线上的一点 $M(x,y)$ 的弧长.`,
      ans: String.raw`不妨设 $p>0$，由于顶点到 $(x,y)$ 的弧长与顶点到 $(x,-y)$ 的弧长相等，因此不妨设 $y>0$，故有
$$s=\int_0^y\sqrt{1+\left(\frac{\mathrm{d}x}{\mathrm{d}y}\right)^2}\mathrm{d}y=\int_0^y\sqrt{1+\left(\frac{y}{p}\right)^2}\mathrm{d}y$$
$$=\frac1p\left[\frac12y\sqrt{p^2+y^2}+\frac12p^2\ln\left(y+\sqrt{p^2+y^2}\right)\right]_0^y$$
$$=\frac{1}{2p}y\sqrt{p^2+y^2}+\frac12p\ln\frac{y+\sqrt{p^2+y^2}}{p}.$$`,
      exp: String.raw`直角坐标 $s=\int\sqrt{1+y'^2}\,\mathrm{d}x$，参数方程 $s=\int\sqrt{x'^2+y'^2}\,\mathrm{d}t$，极坐标 $s=\int\sqrt{\rho^2+\rho'^2}\,\mathrm{d}\theta$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q25',
      point: ['第6章 定积分的应用', '平面曲线弧长'],
      type: 'calc',
      score: 6,
      q: String.raw`计算星形线 $x=a\cos^3 t,y=a\sin^3 t$（图6-25）的全长.`,
      ans: String.raw`$s=4\displaystyle\int_0^{\frac\pi2}\sqrt{(-3a\cos^2t\sin t)^2+(3a\sin^2t\cos t)^2}\mathrm{d}t$
$$=12a\int_0^{\frac\pi2}\sin t\cos t\mathrm{d}t=6a.$$`,
      exp: String.raw`直角坐标 $s=\int\sqrt{1+y'^2}\,\mathrm{d}x$，参数方程 $s=\int\sqrt{x'^2+y'^2}\,\mathrm{d}t$，极坐标 $s=\int\sqrt{\rho^2+\rho'^2}\,\mathrm{d}\theta$。`,
      fig: 'assets/img/fig6-25.png',
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q26',
      point: ['第6章 定积分的应用', '平面曲线弧长'],
      type: 'calc',
      score: 8,
      q: String.raw`将绕在圆（半径为 $a$）上的细线放开拉直，使细线与圆周始终相切（图6-26），细线端点画出的轨迹叫做圆的渐伸线，它的方程为
$$\begin{cases}
x=a(\cos t+t\sin t),\\
y=a(\sin t-t\cos t).
\end{cases}$$
算出这曲线上相应于 $0\leqslant t\leqslant\pi$ 的一段弧的长度.`,
      ans: String.raw`$\dfrac{\mathrm{d}x}{\mathrm{d}t}=at\cos t,\dfrac{\mathrm{d}y}{\mathrm{d}t}=at\sin t$，因此有
$$s=\int_0^\pi\sqrt{\left(\frac{\mathrm{d}x}{\mathrm{d}t}\right)^2+\left(\frac{\mathrm{d}y}{\mathrm{d}t}\right)^2}\mathrm{d}t=\int_0^\pi at\mathrm{d}t=\frac a2\pi^2.$$`,
      exp: String.raw`直角坐标 $s=\int\sqrt{1+y'^2}\,\mathrm{d}x$，参数方程 $s=\int\sqrt{x'^2+y'^2}\,\mathrm{d}t$，极坐标 $s=\int\sqrt{\rho^2+\rho'^2}\,\mathrm{d}\theta$。`,
      fig: 'assets/img/fig6-26.png',
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch6-1-q27',
      point: ['第6章 定积分的应用', '平面曲线弧长'],
      type: 'calc',
      score: 6,
      q: String.raw`在摆线 $x=a(t-\sin t),y=a(1-\cos t)$ 上求分摆线第一拱成 $1:3$ 的点的坐标.`,
      ans: String.raw`对应于摆线第一拱的参数 $t$ 的范围为 $[0,2\pi]$，参数 $t$ 在范围 $[0,t_0]$ 时摆线的长度为
$$s_0=\int_0^{t_0}\sqrt{a^2(1-\cos t)^2+a^2\sin^2t}\mathrm{d}t=a\int_0^{t_0}2\sin\frac t2\mathrm{d}t$$
$$=4a\left(1-\cos\frac{t_0}{2}\right),$$
当 $t_0=2\pi$ 时，长度为 $8a$，故所求点对应的参数 $t_0$ 满足 $4a\left(1-\cos\dfrac{t_0}{2}\right)=\dfrac{8a}{4}$，解得
$t_0=\dfrac{2\pi}{3}$，从而得到点的坐标为 $\left(\left(\dfrac{2\pi}{3}-\dfrac{\sqrt3}{2}\right)a,\dfrac{3a}{2}\right)$.`,
      exp: String.raw`直角坐标 $s=\int\sqrt{1+y'^2}\,\mathrm{d}x$，参数方程 $s=\int\sqrt{x'^2+y'^2}\,\mathrm{d}t$，极坐标 $s=\int\sqrt{\rho^2+\rho'^2}\,\mathrm{d}\theta$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch6-1-q28',
      point: ['第6章 定积分的应用', '平面曲线弧长'],
      type: 'calc',
      score: 8,
      q: String.raw`求对数螺线 $\rho=\mathrm{e}^{a\theta}$ 相应于 $0\leqslant\theta\leqslant\varphi$ 的一段弧长.`,
      ans: String.raw`$s=\displaystyle\int_0^\varphi\sqrt{\rho^2+\rho'^2}\mathrm{d}\theta=\int_0^\varphi\sqrt{1+a^2}\mathrm{e}^{a\theta}\mathrm{d}\theta=\frac{\sqrt{1+a^2}}{a}(\mathrm{e}^{a\varphi}-1)$.`,
      exp: String.raw`直角坐标 $s=\int\sqrt{1+y'^2}\,\mathrm{d}x$，参数方程 $s=\int\sqrt{x'^2+y'^2}\,\mathrm{d}t$，极坐标 $s=\int\sqrt{\rho^2+\rho'^2}\,\mathrm{d}\theta$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch6-1-q29',
      point: ['第6章 定积分的应用', '平面曲线弧长'],
      type: 'calc',
      score: 8,
      q: String.raw`求曲线 $\rho\theta=1$ 相应于 $\dfrac{3}{4}\leqslant\theta\leqslant\dfrac{4}{3}$ 的一段弧长.`,
      ans: String.raw`$s=\displaystyle\int_{\frac34}^{\frac43}\sqrt{\rho^2+\rho'^2}\mathrm{d}\theta=\int_{\frac34}^{\frac43}\frac{\sqrt{1+\theta^2}}{\theta^2}\mathrm{d}\theta=-\int_{\frac34}^{\frac43}\sqrt{1+\theta^2}\mathrm{d}\left(\frac1\theta\right)$
$$=-\left[\frac{\sqrt{1+\theta^2}}{\theta}\right]_{\frac34}^{\frac43}+\int_{\frac34}^{\frac43}\frac{1}{\sqrt{1+\theta^2}}\mathrm{d}\theta=\frac5{12}+\left[\ln\left(\theta+\sqrt{1+\theta^2}\right)\right]_{\frac34}^{\frac43}$$
$$=\ln\frac32+\frac5{12}.$$`,
      exp: String.raw`直角坐标 $s=\int\sqrt{1+y'^2}\,\mathrm{d}x$，参数方程 $s=\int\sqrt{x'^2+y'^2}\,\mathrm{d}t$，极坐标 $s=\int\sqrt{\rho^2+\rho'^2}\,\mathrm{d}\theta$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch6-1-q30',
      point: ['第6章 定积分的应用', '平面曲线弧长'],
      type: 'calc',
      score: 6,
      q: String.raw`求心形线 $\rho=a(1+\cos\theta)$ 的全长.`,
      ans: String.raw`$s=\displaystyle\int_0^{2\pi}\sqrt{a^2(1+\cos\theta)^2+a^2\sin^2\theta}\mathrm{d}\theta=\int_0^{2\pi}2a\left|\cos\frac\theta2\right|\mathrm{d}\theta=8a$.`,
      exp: String.raw`直角坐标 $s=\int\sqrt{1+y'^2}\,\mathrm{d}x$，参数方程 $s=\int\sqrt{x'^2+y'^2}\,\mathrm{d}t$，极坐标 $s=\int\sqrt{\rho^2+\rho'^2}\,\mathrm{d}\theta$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    }
  ]
};
