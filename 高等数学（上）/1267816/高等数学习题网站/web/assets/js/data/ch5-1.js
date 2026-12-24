/* 高等数学第5章 习题5-1 定积分的概念与性质（13题）。 */
export default {
  id: 'ch5-1',
  name: '习题5-1 定积分的概念与性质',
  questions: [
    {
      id: 'ch5-1-q1',
      point: ['第5章 定积分', '定积分的定义与和式极限'],
      type: 'calc',
      score: 8,
      q: String.raw`利用定积分的定义计算由抛物线 $y=x^2+1$、两直线 $x=a$、$x=b\ (b>a)$ 及 $x$ 轴所围成的图形的面积.`,
      ans: String.raw`由于函数 $f(x)=x^2+1$ 在区间 $[a,b]$ 上连续，因此可积，为计算方便，不妨把 $[a,b]$ 分成 $n$ 等份，则分点为 $x_i=a+\dfrac{i(b-a)}{n}(i=0,1,2,\cdots,n)$，每个小区间长度为 $\Delta x_i=\dfrac{b-a}{n}$，取 $\xi_i$ 为小区间的右端点 $x_i$，则
$$\sum_{i=1}^{n}f(\xi_i)\Delta x_i$$
$$=\sum_{i=1}^{n}\left[\left(a+\frac{i(b-a)}{n}\right)^2+1\right]\frac{b-a}{n}$$
$$=\frac{b-a}{n}\sum_{i=1}^{n}(a^2+1)+2\frac{a(b-a)^2}{n^2}\sum_{i=1}^{n}i+\frac{(b-a)^3}{n^3}\sum_{i=1}^{n}i^2$$
$$=(b-a)(a^2+1)+a(b-a)^2\frac{n+1}{n}+(b-a)^3\frac{(n+1)(2n+1)}{6n^2}.$$
当 $n\to\infty$ 时，上式极限为
$$(b-a)(a^2+1)+a(b-a)^2+\frac{1}{3}(b-a)^3=\frac{b^3-a^3}{3}+b-a,$$
即为所求图形的面积。`,
      exp: String.raw`按“分割、近似、求和、取极限”写黎曼和并化简求极限。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q2',
      point: ['第5章 定积分', '定积分的定义与和式极限'],
      type: 'calc',
      score: 10,
      q: String.raw`利用定积分的定义计算下列积分：
(1)$\displaystyle\int_a^b x\mathrm{d}x\ (a<b)$；　　　　（2）$\displaystyle\int_0^1 e^x\mathrm{d}x$.`,
      ans: String.raw`由于被积函数在积分区间上连续，因此把积分区间分成 $n$ 等份，并取 $\xi_i$ 为小区间的右端点，得到
(1) $\int_a^b x\mathrm{d}x=\lim\limits_{n\to\infty}\sum\limits_{i=1}^{n}\left[a+\frac{i(b-a)}{n}\right]\frac{b-a}{n}$
$$=\lim_{n\to\infty}\left[a(b-a)+\frac{(b-a)^2}{n^2}\frac{n(n+1)}{2}\right]$$
$$=a(b-a)+\frac{(b-a)^2}{2}=\frac{b^2-a^2}{2}.$$
(2) $\displaystyle\int_0^1\mathrm{e}^x\mathrm{d}x=\lim_{n\to\infty}\sum_{i=1}^{n}\frac{1}{n}\mathrm{e}^{\frac{i}{n}}=\lim_{n\to\infty}\frac{\left(\mathrm{e}^{\frac{1}{n}}\right)^{n+1}-1}{n\left(\mathrm{e}^{\frac{1}{n}}-1\right)}$
$$=\frac{\lim\limits_{n\to\infty}\left(\mathrm{e}^{\frac{n+1}{n}}-1\right)}{\lim\limits_{n\to\infty}n\left(\mathrm{e}^{\frac{1}{n}}-1\right)}=\mathrm{e}-1.$$`,
      exp: String.raw`按“分割、近似、求和、取极限”写黎曼和并化简求极限。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch5-1-q3',
      point: ['第5章 定积分', '定积分的几何意义'],
      type: 'calc',
      score: 10,
      q: String.raw`利用定积分的几何意义，证明下列等式：
(1)$\displaystyle\int_0^1 2x\mathrm{d}x=1$；　　　　（2）$\displaystyle\int_0^1\sqrt{1-x^2}\ \mathrm{d}x=\frac{\pi}{4}$；
(3)$\displaystyle\int_{-\pi}^{\pi}\sin x\mathrm{d}x=0$；　　　　（4）$\displaystyle\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}\cos x\mathrm{d}x=2\int_0^{\frac{\pi}{2}}\cos x\mathrm{d}x$.`,
      ans: String.raw`(1) 根据定积分的几何意义，定积分 $\displaystyle\int_0^1 2x\mathrm{d}x$ 表示由直线 $y=2x,x=1$ 及 $x$ 轴围成的图形的面积，该图形是三角形，底边长为 $1$，高为 $2$，因此面积为 $1$，即 $\displaystyle\int_0^1 2x\mathrm{d}x=1$.
(2) 根据定积分的几何意义，定积分 $\displaystyle\int_0^1\sqrt{1-x^2}\mathrm{d}x$ 表示的是由曲线 $y=\sqrt{1-x^2}$ 以及 $x$ 轴、$y$ 轴围成的在第Ⅰ象限内的图形面积，即单位圆的四分之一的图形，因此有 $\displaystyle\int_0^1\sqrt{1-x^2}\mathrm{d}x=\frac{\pi}{4}$.
(3) 由于函数 $y=\sin x$ 在区间 $[0,\pi]$ 上非负，在区间 $[-\pi,0]$ 上非正. 根据定积分的几何意义，定积分 $\displaystyle\int_{-\pi}^{\pi}\sin x\mathrm{d}x$ 表示曲线 $y=\sin x\ (x\in[0,\pi])$ 与 $x$ 轴所围成的图形 $D_1$ 的面积减去曲线 $y=\sin x\ (x\in[-\pi,0])$ 与 $x$ 轴所围成的图形 $D_2$ 的面积，显然图形 $D_1$ 与 $D_2$ 的面积是相等的，因此有 $\displaystyle\int_{-\pi}^{\pi}\sin x\mathrm{d}x=0$.
(4) 由于函数 $y=\cos x$ 在区间 $\left[-\dfrac{\pi}{2},\dfrac{\pi}{2}\right]$ 上非负. 根据定积分的几何意义，定积分 $\displaystyle\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}\cos x\mathrm{d}x$ 表示曲线 $y=\cos x\left(x\in\left[0,\dfrac{\pi}{2}\right]\right)$ 与 $x$ 轴和 $y$ 轴所围成的图形 $D_1$ 的面积加上曲线 $y=\cos x\left(x\in\left[-\dfrac{\pi}{2},0\right]\right)$ 与 $x$ 轴和 $y$ 轴所围成的图形 $D_2$ 的面积，而图形 $D_1$ 的面积和图形 $D_2$ 的面积显然相等，因此有 $\displaystyle\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}\cos x\mathrm{d}x=2\int_0^{\frac{\pi}{2}}\cos x\mathrm{d}x$.`,
      exp: String.raw`把积分看成曲边梯形或圆（曲边）面积，利用对称性计算。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 3},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch5-1-q4',
      point: ['第5章 定积分', '定积分的几何意义'],
      type: 'calc',
      score: 10,
      q: String.raw`利用定积分的几何意义，求下列积分：
(1)$\displaystyle\int_0^t x\mathrm{d}x\ (t>0)$；　　　　（2）$\displaystyle\int_{-2}^4\left(\frac{x}{2}+3\right)\mathrm{d}x$；
(3)$\displaystyle\int_{-1}^2|x|\mathrm{d}x$；　　　　（4）$\displaystyle\int_{-3}^3\sqrt{9-x^2}\mathrm{d}x$.`,
      ans: String.raw`(1) 根据定积分的几何意义，$\displaystyle\int_0^t x\mathrm{d}x$ 表示的是由直线 $y=x,x=t$ 以及 $x$ 轴所
围成的直角三角形面积，该直角三角形的两条直角边的长均为 $t$，因此面积为 $\dfrac{t^2}{2}$，故有 $\displaystyle\int_0^t x\mathrm{d}x=\frac{t^2}{2}$.
(2) 根据定积分的几何意义，$\displaystyle\int_{-2}^{4}\left(\frac{x}{2}+3\right)\mathrm{d}x$ 表示的是由直线 $y=\dfrac{x}{2}+3,x=-2,x=4$ 以及 $x$ 轴所围成的梯形的面积，该梯形的两底长分别为 $\dfrac{-2}{2}+3=2$ 和 $\dfrac{4}{2}+3=5$，梯形的高为 $4-(-2)=6$，因此面积为 $21$. 故有 $\displaystyle\int_{-2}^{4}\left(\frac{x}{2}+3\right)\mathrm{d}x=21$.
(3) 根据定积分的几何意义，$\displaystyle\int_{-1}^{2}|x|\mathrm{d}x$ 表示的是由折线 $y=|x|$ 和直线 $x=-1,x=2$ 以及 $x$ 轴所围成的图形的面积. 该图形由两个等腰直角三角形组成，一个由直线 $y=-x,x=-1$ 和 $x$ 轴所围成，其直角边长为 $1$，面积为 $\dfrac{1}{2}$；另一个由直线 $y=x,x=2$ 和 $x$ 轴所围成，其直角边长为 $2$，面积为 $2$. 因此 $\displaystyle\int_{-1}^{2}|x|\mathrm{d}x=\frac{5}{2}$.
(4) 根据定积分的几何意义，$\displaystyle\int_{-3}^{3}\sqrt{9-x^2}\mathrm{d}x$ 表示的是由上半圆周 $y=\sqrt{9-x^2}$ 以及 $x$ 轴所围成的半圆的面积，因此有 $\displaystyle\int_{-3}^{3}\sqrt{9-x^2}\mathrm{d}x=\frac{9}{2}\pi$.`,
      exp: String.raw`把积分看成曲边梯形或圆（曲边）面积，利用对称性计算。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 3},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch5-1-q5',
      point: ['第5章 定积分', '定积分的最值（积分区间选择）'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $a<b$，问 $a,b$ 取什么值时，积分 $\displaystyle\int_a^b(x-x^2)\mathrm{d}x$ 取得最大值？`,
      ans: String.raw`根据定积分几何意义，$\displaystyle\int_a^b(x-x^2)\mathrm{d}x$ 表示的是由 $y=x-x^2,x=a,x=b$，以及 $x$ 轴所围成的图形在 $x$ 轴上方部分的面积减去 $x$ 轴下方部分面积. 因此如果下方部分面积为 $0$，上方部分面积为最大时，$\displaystyle\int_a^b(x-x^2)\mathrm{d}x$ 的值最大，即当 $a=0,b=1$ 时，积分 $\displaystyle\int_a^b(x-x^2)\mathrm{d}x$ 取得最大值.`,
      exp: String.raw`被积函数 $g(x)=x-x^2$，积分最大值在积分区间取为 $g(x)\ge0$ 的部分时取得。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q6',
      point: ['第5章 定积分', '抛物线法（辛普森公式）近似积分'],
      type: 'calc',
      score: 8,
      q: String.raw`已知 $\ln 2=\displaystyle\int_0^1\frac{1}{1+x}\mathrm{d}x$，试用抛物线法公式(1-6)，求出 $\ln 2$ 的近似值（取 $n=10$，计算时取 4 位小数）.`,
      ans: String.raw`计算 $y_i$ 并列表
| $i$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $x_i$ | $0.0000$ | $0.1000$ | $0.2000$ | $0.3000$ | $0.4000$ | $0.5000$ | $0.6000$ | $0.7000$ | $0.8000$ | $0.9000$ | $1.0000$ |
| $y_i$ | $1.0000$ | $0.9091$ | $0.8333$ | $0.7692$ | $0.7143$ | $0.6667$ | $0.6250$ | $0.5882$ | $0.5556$ | $0.5263$ | $0.5000$ |
按抛物线法公式 $(1-6)$，求得
$$s=\frac{1}{30}\left[(y_0+y_{10})+2(y_2+y_4+y_6+y_8)+4(y_1+y_3+y_5+y_7+y_9)\right]$$
$$\approx 0.6931.$$`,
      exp: String.raw`用 $S_n=\dfrac{b-a}{6n}[f(x_0)+4f(x_1)+2f(x_2)+\cdots+4f(x_{2n-1})+f(x_{2n})]$，取 $n=10$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q7',
      point: ['第5章 定积分', '定积分的线性运算性质'],
      type: 'calc',
      score: 10,
      q: String.raw`设 $\displaystyle\int_{-1}^1 3f(x)\mathrm{d}x=18$，$\displaystyle\int_{-1}^3 f(x)\mathrm{d}x=4$，$\displaystyle\int_{-1}^3 g(x)\mathrm{d}x=3$. 求
(1)$\displaystyle\int_{-1}^1 f(x)\mathrm{d}x$；　　　　（2）$\displaystyle\int_1^3 f(x)\mathrm{d}x$；
(3)$\displaystyle\int_3^{-1} g(x)\mathrm{d}x$；　　　　（4）$\displaystyle\int_{-1}^3\frac{1}{5}[4f(x)+3g(x)]\mathrm{d}x$.`,
      ans: String.raw`(1) $\displaystyle\int_{-1}^{1}f(x)\mathrm{d}x=\frac{1}{3}\int_{-1}^{1}3f(x)\mathrm{d}x=6$.
(2) $\displaystyle\int_{1}^{3}f(x)\mathrm{d}x=\int_{-1}^{3}f(x)\mathrm{d}x-\int_{-1}^{1}f(x)\mathrm{d}x=-2$.
(3) $\displaystyle\int_{3}^{-1}g(x)\mathrm{d}x=-\int_{-1}^{3}g(x)\mathrm{d}x=-3$.
(4) $\displaystyle\int_{-1}^{3}\frac{1}{5}\left[4f(x)+3g(x)\right]\mathrm{d}x=\frac{4}{5}\int_{-1}^{3}f(x)\mathrm{d}x+\frac{3}{5}\int_{-1}^{3}g(x)\mathrm{d}x=5$.`,
      exp: String.raw`用区间可加性与线性性质把所求积分拆成已知积分的线性组合。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 3},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch5-1-q8',
      point: ['第5章 定积分', '定积分的物理应用（水压力）'],
      type: 'calc',
      score: 8,
      q: String.raw`水利工程中要计算拦水闸门所受的水压力. 已知闸门上水的压强 $p$ 与水深 $h$ 存在函数关系，且有 $p=9.8h\ \mathrm{kN/m^2}$. 若闸门高 $H=3\ \mathrm{m}$，宽 $L=2\ \mathrm{m}$，求水面与闸门顶相齐时闸门所受的水压力 $P$.`,
      ans: String.raw`在区间 $[0,3]$ 上插入 $n-1$ 个分点 $0=h_0<h_1<\cdots<h_n=3$，取 $\xi_i\in[h_{i-1},h_i]$，并记 $\Delta h_i=h_i-h_{i-1}$，得到闸门所受水压力的近似值为 $\displaystyle\sum_{i=1}^{n}p(\xi_i)2\Delta h_i$，根据定积分的定义可知闸门所受的水压力为
$$P=\int_0^3 2p(h)\mathrm{d}h=19.6\int_0^3 h\mathrm{d}h,$$
由于被积函数连续，而连续函数是可积的，因此积分值与积分区间的分法和 $\xi_i$ 的取法无关. 为方便计算，对区间 $[0,3]$ 进行 $n$ 等分，并取 $\xi_i$ 为小区间的端点 $h_i=\dfrac{3i}{n}$，于是
$$\int_0^3 h\mathrm{d}h=\lim_{n\to\infty}\sum_{i=1}^{n}\frac{9i}{n^2}=\lim_{n\to\infty}\frac{9(n+1)}{2n}=\frac{9}{2},$$
故
$$P=19.6\int_0^3 h\mathrm{d}h=88.2\ (\mathrm{kN}).$$`,
      exp: String.raw`在深度 $h$ 处取微元 $\mathrm{d}P=9.8h\cdot L\,\mathrm{d}h$，对 $h$ 从 $0$ 到 $H$ 积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q9',
      point: ['第5章 定积分', '定积分性质的证明'],
      type: 'calc',
      score: 10,
      q: String.raw`证明定积分的性质：
(1)$\displaystyle\int_a^b kf(x)\mathrm{d}x=k\int_a^b f(x)\mathrm{d}x$（$k$ 是常数）；
(2)$\displaystyle\int_a^b 1\cdot\mathrm{d}x=\int_a^b\mathrm{d}x=b-a$.`,
      ans: String.raw`根据定积分的定义，在区间 $[a,b]$ 中插入 $n-1$ 个点 $a=x_0<x_1<x_2<\cdots<x_n=b$，记 $\Delta x_i=x_i-x_{i-1}$，任取 $\xi_i\in[x_{i-1},x_i]$，则
(1) $\displaystyle\int_a^b kf(x)\mathrm{d}x=\lim_{\lambda\to0}\sum_{i=1}^{n}kf(\xi_i)\Delta x_i=k\lim_{\lambda\to0}\sum_{i=1}^{n}f(\xi_i)\Delta x_i=k\int_a^b f(x)\mathrm{d}x$.
(2) $\displaystyle\int_a^b 1\cdot\mathrm{d}x=\lim_{\lambda\to0}\sum_{i=1}^{n}\Delta x_i=\lim_{\lambda\to0}(b-a)=b-a$.`,
      exp: String.raw`用定积分定义（黎曼和）或几何意义证明，常数因子可提出。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch5-1-q10',
      point: ['第5章 定积分', '定积分估值'],
      type: 'calc',
      score: 10,
      q: String.raw`估计下列各积分的值：
(1)$\displaystyle\int_1^4(x^2+1)\mathrm{d}x$；　　　　（2）$\displaystyle\int_{\frac{\pi}{4}}^{\frac{5\pi}{4}}(1+\sin^2x)\mathrm{d}x$；
(3)$\displaystyle\int_{\frac{1}{\sqrt{3}}}^{\sqrt{3}}x\arctan x\mathrm{d}x$；　　　　（4）$\displaystyle\int_2^0 e^{2-x}\mathrm{d}x$.`,
      ans: String.raw`(1) 在区间 $[1,4]$ 上，$2\le x^2+1\le17$，因此有
$$6=\int_1^4 2\mathrm{d}x\le\int_1^4(x^2+1)\mathrm{d}x\le\int_1^4 17\mathrm{d}x=51.$$
(2) 在区间 $\left[\dfrac{1}{4}\pi,\dfrac{5}{4}\pi\right]$ 上，$1=1+0\le1+\sin^2x\le1+1=2$，因此有
$$\pi=\int_{\frac{\pi}{4}}^{\frac{5}{4}\pi}\mathrm{d}x\le\int_{\frac{\pi}{4}}^{\frac{5}{4}\pi}(1+\sin^2x)\mathrm{d}x\le\int_{\frac{\pi}{4}}^{\frac{5}{4}\pi}2\mathrm{d}x=2\pi.$$
(3) 在区间 $\left[\dfrac{1}{\sqrt{3}},\sqrt{3}\right]$ 上，函数 $f(x)=\arctan x$ 是单调增加的，因此 $f\left(\dfrac{1}{\sqrt{3}}\right)\le f(x)\le f(\sqrt{3})$，即 $\dfrac{\pi}{6\sqrt{3}}\le\arctan x\le\dfrac{\pi}{\sqrt{3}}$，故有
$$\frac{\pi}{9}=\frac{\pi}{6\sqrt{3}}\int_{\frac{1}{\sqrt{3}}}^{\sqrt{3}}\mathrm{d}x\le\int_{\frac{1}{\sqrt{3}}}^{\sqrt{3}}\arctan x\mathrm{d}x\le\frac{\pi}{\sqrt{3}}\int_{\frac{1}{\sqrt{3}}}^{\sqrt{3}}\mathrm{d}x=\frac{2}{3}\pi.$$
(4) 设 $f(x)=x^2-x,x\in[0,2]$，则 $f'(x)=2x-1$，$f(x)$ 在 $[0,2]$ 上的最大值、最小值必为 $f(0),f\left(\dfrac{1}{2}\right),f(2)$ 中的最大值和最小值，即最大值和最小值分别为 $f(2)=2$ 和 $f\left(\dfrac{1}{2}\right)=-\dfrac{1}{4}$，因此有
$$2\mathrm{e}^{-\frac{1}{4}}=\int_0^2\mathrm{e}^{-\frac{1}{4}}\mathrm{d}x\le\int_0^2\mathrm{e}^{x^2-x}\mathrm{d}x\le\int_0^2\mathrm{e}^2\mathrm{d}x=2\mathrm{e}^2,$$
而 $\displaystyle\int_2^0\mathrm{e}^{x^2-x}\mathrm{d}x=-\int_0^2\mathrm{e}^{x^2-x}\mathrm{d}x$，故 $-2\mathrm{e}^2\le\displaystyle\int_2^0\mathrm{e}^{x^2-x}\mathrm{d}x\le-2\mathrm{e}^{-\frac{1}{4}}$.`,
      exp: String.raw`求被积函数在区间上的最大值与最小值，用估值定理 $m(b-a)\le I\le M(b-a)$。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 3},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch5-1-q11',
      point: ['第5章 定积分', '定积分不等式证明'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x)$ 在 $[0,1]$ 上连续，证明 $\displaystyle\int_0^1 f^2(x)\mathrm{d}x\geqslant\left(\int_0^1 f(x)\mathrm{d}x\right)^2$.`,
      ans: String.raw`记 $a=\displaystyle\int_0^1 f(x)\mathrm{d}x$，则由定积分性质 $5$，得
$$\int_0^1[f(x)-a]^2\mathrm{d}x\ge0,$$
即
$$\int_0^1[f(x)-a]^2\mathrm{d}x=\int_0^1 f^2(x)\mathrm{d}x-2a\int_0^1 f(x)\mathrm{d}x+a^2$$
$$=\int_0^1 f^2(x)\mathrm{d}x-2a^2+a^2=\int_0^1 f^2(x)\mathrm{d}x-\left[\int_0^1 f(x)\mathrm{d}x\right]^2\ge0,$$
由此结论成立。`,
      exp: String.raw`构造非负函数的积分（如 $(tf(x)-1)^2$ 或差函数）证明不等式。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q12',
      point: ['第5章 定积分', '定积分不等式证明'],
      type: 'calc',
      score: 10,
      q: String.raw`设 $f(x)$ 及 $g(x)$ 在 $[a,b]$ 上连续，证明：
(1)若在 $[a,b]$ 上 $f(x)\geqslant 0$，且 $f(x)\not\equiv 0$，则 $\displaystyle\int_a^b f(x)\mathrm{d}x>0$；
(2)若在 $[a,b]$ 上 $f(x)\geqslant 0$，且 $\displaystyle\int_a^b f(x)\mathrm{d}x=0$，则在 $[a,b]$ 上 $f(x)\equiv 0$；
(3)若在 $[a,b]$ 上 $f(x)\leqslant g(x)$，且 $\displaystyle\int_a^b f(x)\mathrm{d}x=\int_a^b g(x)\mathrm{d}x$，则在 $[a,b]$ 上 $f(x)=g(x)$.`,
      ans: String.raw`(1) 根据条件必定存在 $x_0\in[a,b]$，使得 $f(x_0)>0$. 由函数 $f(x)$ 在 $x_0$ 连续可知，存在 $a\le\alpha<\beta\le b$，使得当 $x\in[\alpha,\beta]$ 时 $f(x)\ge\dfrac{f(x_0)}{2}$. 因此有
$$\int_a^b f(x)\mathrm{d}x=\int_a^\alpha f(x)\mathrm{d}x+\int_\alpha^\beta f(x)\mathrm{d}x+\int_\beta^b f(x)\mathrm{d}x,$$
由定积分性质得到：
$$\int_a^\alpha f(x)\mathrm{d}x\ge0,\quad \int_\alpha^\beta f(x)\mathrm{d}x\ge\int_\alpha^\beta\frac{f(x_0)}{2}\mathrm{d}x=\frac{\beta-\alpha}{2}f(x_0)>0,\quad \int_\beta^b f(x)\mathrm{d}x\ge0,$$
故得到结论 $\displaystyle\int_a^b f(x)\mathrm{d}x>0$.
(2) 用反证法. 如果 $f(x)\neq0$，则由 (1) 得到 $\displaystyle\int_a^b f(x)\mathrm{d}x>0$，与假设条件矛盾，因此结论成立.
(3) 因为 $h(x)=g(x)-f(x)\ge0$，且
$$\int_a^b h(x)\mathrm{d}x=\int_a^b g(x)\mathrm{d}x-\int_a^b f(x)\mathrm{d}x=0,$$
由 (2) 可得在 $[a,b]$ 上
$$h(x)=0,$$
从而结论成立.`,
      exp: String.raw`构造非负函数的积分（如 $(tf(x)-1)^2$ 或差函数）证明不等式。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 4},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q13',
      point: ['第5章 定积分', '比较定积分大小'],
      type: 'calc',
      score: 10,
      q: String.raw`根据定积分的性质及第 12 题的结论，说明下列各对积分中哪一个的值较大：
(1)$\displaystyle\int_0^1 x^2\mathrm{d}x$ 还是 $\displaystyle\int_0^1 x^3\mathrm{d}x$？
(2)$\displaystyle\int_1^2 x^2\mathrm{d}x$ 还是 $\displaystyle\int_1^2 x^3\mathrm{d}x$？
(3)$\displaystyle\int_1^2\ln x\mathrm{d}x$ 还是 $\displaystyle\int_1^2(\ln x)^2\mathrm{d}x$？
(4)$\displaystyle\int_0^1 x\mathrm{d}x$ 还是 $\displaystyle\int_0^1\ln(1+x)\mathrm{d}x$？
(5)$\displaystyle\int_0^1 e^x\mathrm{d}x$ 还是 $\displaystyle\int_0^1(1+x)\mathrm{d}x$？`,
      ans: String.raw`(1) 在区间 $[0,1]$ 上 $x^2\ge x^3$，因此 $\displaystyle\int_0^1 x^2\mathrm{d}x$ 比 $\displaystyle\int_0^1 x^3\mathrm{d}x$ 大.
(2) 在区间 $[1,2]$ 上 $x^2\le x^3$，因此 $\displaystyle\int_1^2 x^3\mathrm{d}x$ 比 $\displaystyle\int_1^2 x^2\mathrm{d}x$ 大.
(3) 在区间 $[1,2]$ 上由于 $0\le\ln x\le1$，得 $\ln x\ge(\ln x)^2$，因此 $\displaystyle\int_1^2\ln x\mathrm{d}x$ 比 $\displaystyle\int_1^2(\ln x)^2\mathrm{d}x$ 大.
(4) 由教材第三章第一节例 1 可知，当 $x>0$ 时，$\ln(1+x)<x$，因此 $\displaystyle\int_0^1 x\mathrm{d}x$ 比 $\displaystyle\int_0^1\ln(1+x)\mathrm{d}x$ 大.
(5) 由于当 $x>0$ 时 $\ln(1+x)<x$，故此时有 $1+x<\mathrm{e}^x$，因此 $\displaystyle\int_0^1\mathrm{e}^x\mathrm{d}x$ 比 $\displaystyle\int_0^1(1+x)\mathrm{d}x$ 大.`,
      exp: String.raw`比较区间上被积函数的大小，或利用对称性、奇偶性判断。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 2},
        {text: String.raw`第(2)小题正确`, score: 2},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2},
        {text: String.raw`第(5)小题正确`, score: 2}
      ]
    }
  ]
};
