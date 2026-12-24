/* 高等数学第5章 总习题五。（18题）。 */
export default {
  id: 'ch5-6',
  name: '总习题五',
  questions: [
    {
      id: 'ch5-6-q1',
      point: ['第5章 定积分', '定积分概念与可积性'],
      type: 'calc',
      score: 10,
      q: String.raw`填空：
(1)函数 $f(x)$ 在 $[a,b]$ 上有界是 $f(x)$ 在 $[a,b]$ 上可积的______条件，而 $f(x)$ 在 $[a,b]$ 上连续是 $f(x)$ 在 $[a,b]$ 上可积的______条件；
(2)对 $[a,+\infty)$ 上非负、连续的函数 $f(x)$，它的变上限积分 $\displaystyle\int_a^xf(t)\mathrm{d}t$ 在 $[a,+\infty)$ 上有界是反常积分 $\displaystyle\int_a^{+\infty}f(x)\mathrm{d}x$ 收敛的______条件；
*（3）绝对收敛的反常积分 $\displaystyle\int_a^{+\infty}f(x)\mathrm{d}x$ 一定______；
(4)函数 $f(x)$ 在 $[a,b]$ 上有定义且 $|f(x)|$ 在 $[a,b]$ 上可积，此时积分 $\displaystyle\int_a^bf(x)\mathrm{d}x$ ______存在.
(5)设函数 $f(x)$ 连续，则 $\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_0^xtf(t^2-x^2)\mathrm{d}t=$______.`,
      ans: String.raw`(1) 必要，充分.　(2) 充分必要.　(3) 收敛.
(4) 不一定. 例如 $f(x)=\begin{cases}1, & x 为有理数,\\-1, & x 为无理数,\end{cases}$ 则 $|f(x)|=1$ 在 $[a,b]$ 上可积，而 $\displaystyle\int_a^bf(x)\mathrm{d}x$ 不存在.
(5) $xf(-x^2)$. 作换元 $u=t^2-x^2$，则
$$\int_0^xtf(t^2-x^2)\mathrm{d}t=\frac12\int_0^xf(t^2-x^2)\mathrm{d}(t^2-x^2)=\frac12\int_{-x^2}^0f(u)\mathrm{d}u$$
$$=-\frac12\int_0^{-x^2}f(u)\mathrm{d}u,$$
因此
$$\frac{\mathrm{d}}{\mathrm{d}x}\int_0^xtf(t^2-x^2)\mathrm{d}t=-\frac12f(-x^2)(-2x)=xf(-x^2).$$`,
      exp: String.raw`回顾可积的充分条件（连续、有界且只有有限个间断点）与定积分的几何意义。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 2},
        {text: String.raw`第(2)小题正确`, score: 2},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2},
        {text: String.raw`第(5)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch5-6-q2',
      point: ['第5章 定积分', '定积分概念与可积性'],
      type: 'calc',
      score: 10,
      q: String.raw`以下两题中给出了四个结论，从中选出一个正确的结论：
(1)设 $I=\displaystyle\int_0^1\frac{x^4}{\sqrt{1+x}}\mathrm{d}x$，则估计 $I$ 值的大致范围为（　　）；
(A) $0\leqslant I\leqslant\dfrac{\sqrt{2}}{10}$　　　(B) $\dfrac{\sqrt{2}}{10}\leqslant I\leqslant\dfrac{1}{5}$
(C) $\dfrac{1}{5}<I<1$　　　(D) $I\geqslant1$
(2)设 $F(x)$ 是连续函数 $f(x)$ 的一个原函数，则必有（　　）.
(A) $F(x)$ 是偶函数 $\Longleftrightarrow$ $f(x)$ 是奇函数
(B) $F(x)$ 是奇函数 $\Longleftrightarrow$ $f(x)$ 是偶函数
(C) $F(x)$ 是周期函数 $\Longleftrightarrow$ $f(x)$ 是周期函数
(D) $F(x)$ 是单调函数 $\Longleftrightarrow$ $f(x)$ 是单调函数`,
      ans: String.raw`(1) 当 $0\leqslant x\leqslant1$ 时，$\dfrac{1}{\sqrt2}x^4\leqslant\dfrac{x^4}{\sqrt{1+x}}\leqslant x^4$，因此
$$\frac{\sqrt2}{10}=\int_0^1\frac{1}{\sqrt2}x^4\mathrm{d}x\leqslant\int_0^1\frac{x^4}{\sqrt{1+x}}\mathrm{d}x\leqslant\int_0^1x^4\mathrm{d}x=\frac15,$$
故选(B).
(2) 记 $G(x)=\displaystyle\int_0^xf(t)\mathrm{d}t$，则 $G(x)$ 是 $f(x)$ 的一个原函数，且
$G(x)$ 是奇（偶）函数 $\Leftrightarrow f(x)$ 是偶（奇）函数，
又 $F(x)=G(x)+C$，其中 $C$ 是一常数，而常数是偶函数，故由奇、偶函数的性质知应选(A).
取周期函数 $f(x)=\cos x+1$，则 $F(x)=\sin x+x+C$ 不是周期函数，故(C)不成立；取单调增加函数 $f(x)=2x,x\in\mathbf{R}$，则 $F(x)=x^2+C$ 在 $\mathbf{R}$ 上不是单调函数，故(D)不成立.`,
      exp: String.raw`回顾可积的充分条件（连续、有界且只有有限个间断点）与定积分的几何意义。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch5-6-q3',
      point: ['第5章 定积分', '定积分概念与可积性'],
      type: 'calc',
      score: 10,
      q: String.raw`回答下列问题：
(1)设函数 $f(x)$ 及 $g(x)$ 在区间 $[a,b]$ 上连续，且 $f(x)\geqslant g(x)$，则 $\displaystyle\int_a^b[f(x)-g(x)]\mathrm{d}x$ 在几何上表示什么？
(2)设函数 $f(x)$ 在区间 $[a,b]$ 上连续，且 $f(x)\geqslant0$，则 $\displaystyle\int_a^b\pi f^2(x)\mathrm{d}x$ 在几何上表示什么？
(3)如果在时刻 $t$ 以 $\varphi(t)$ 的流量（单位时间内流过的流体的体积或质量）向一水池注水，那么 $\displaystyle\int_{t_1}^{t_2}\varphi(t)\mathrm{d}t$ 表示什么？
(4)如果某国人口增长的速率为 $u(t)$，那么 $\displaystyle\int_{T_1}^{T_2}u(t)\mathrm{d}t$ 表示什么？
(5)如果一公司经营某种产品的边际利润函数为 $P'(x)$，那么 $\displaystyle\int_{1000}^{2000}P'(x)\mathrm{d}x$ 表示什么？`,
      ans: String.raw`(1) $\displaystyle\int_a^b[f(x)-g(x)]\mathrm{d}x$ 表示由曲线 $y=f(x),y=g(x)$ 以及直线 $x=a$，$x=b$ 所围成的图形的面积.
(2) $\displaystyle\int_a^b\pi f^2(x)\mathrm{d}x$ 表示 $xOy$ 面上，由曲线 $y=f(x),x=a,x=b$ 以及 $x$ 轴所围成的图形绕 $x$ 轴旋转一周而得到的旋转体的体积.
(3) $\displaystyle\int_{t_1}^{t_2}\varphi(t)\mathrm{d}t$ 表示在时间段 $[t_1,t_2]$ 内向水池注入的水的总量.
(4) $\displaystyle\int_{T_1}^{T_2}u(t)\mathrm{d}t$ 表示该国在 $[T_1,T_2]$ 时间段内增加的人口总量.
(5) $\displaystyle\int_{1000}^{2000}P'(x)\mathrm{d}x$ 表示从经营第 1 000 个产品起一直到第 2 000 个产品的利润总量.`,
      exp: String.raw`回顾可积的充分条件（连续、有界且只有有限个间断点）与定积分的几何意义。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 2},
        {text: String.raw`第(2)小题正确`, score: 2},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2},
        {text: String.raw`第(5)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch5-6-q4',
      point: ['第5章 定积分', '定积分定义求和式极限'],
      type: 'calc',
      score: 10,
      q: String.raw`利用定积分的定义计算下列极限：
(1)$\lim\limits_{n\to\infty}\dfrac{1}{n}\displaystyle\sum\limits_{i=1}^n\sqrt{1+\dfrac{i}{n}}$；　（2）$\lim\limits_{n\to\infty}\dfrac{1^p+2^p+\cdots+n^p}{n^{p+1}}\ (p>0)$.`,
      ans: String.raw`(1) $\displaystyle\lim_{n\to\infty}\frac1n\sum_{i=1}^n\sqrt{1+\frac{i}{n}}=\int_0^1\sqrt{1+x}\mathrm{d}x=\left[\frac23(1+x)^{\frac32}\right]_0^1=\frac23(2\sqrt2-1).$
(2) $\displaystyle\lim_{n\to\infty}\frac{1^p+2^p+\ldots+n^p}{n^{p+1}}=\lim_{n\to\infty}\frac1n\sum_{i=1}^n\left(\frac{i}{n}\right)^p=\int_0^1x^p\mathrm{d}x=\frac{1}{p+1}.$`,
      exp: String.raw`把和式写成 $\dfrac1n\sum f\!\left(\dfrac in\right)$ 的黎曼和，转化为定积分。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch5-6-q5',
      point: ['第5章 定积分', '变上限积分求极限'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列极限：
(1)$\lim\limits_{x\to a}\dfrac{x}{x-a}\displaystyle\int_a^xf(t)\mathrm{d}t$，其中 $f(x)$ 连续；　（2）$\lim\limits_{x\to+\infty}\dfrac{\displaystyle\int_0^x(\arctan t)^2\mathrm{d}t}{\sqrt{x^2+1}}$.`,
      ans: String.raw`(1) 记 $F(x)=x\displaystyle\int_a^xf(t)\mathrm{d}t$，
$$\lim_{x\to a}\frac{x}{x-a}\int_a^xf(t)\mathrm{d}t=\lim_{x\to a}\frac{F(x)-F(a)}{x-a}=F'(a)=af(a).$$
(2) 先证明所求极限为未定式 $\dfrac{\infty}{\infty}$. 由于当 $x>\tan 1$ 时，$\arctan x>1$，记
$c=\displaystyle\int_0^{\tan 1}(\arctan t)^2\mathrm{d}t$，则当 $x>\tan 1$ 时，有
$$\int_0^x(\arctan t)^2\mathrm{d}t=c+\int_{\tan 1}^x(\arctan t)^2\mathrm{d}t>c+\int_{\tan 1}^x\mathrm{d}t=c+x-\tan 1;$$
故有 $\displaystyle\lim_{x\to+\infty}\int_0^x(\arctan t)^2\mathrm{d}t=+\infty$，从而利用洛必达法则有
$$\lim_{x\to+\infty}\frac{\int_0^x(\arctan t)^2\mathrm{d}t}{\sqrt{x^2+1}}=\lim_{x\to+\infty}\frac{(\arctan x)^2}{\frac{x}{\sqrt{x^2+1}}}=\frac{\pi^2}{4}.$$`,
      exp: String.raw`对 $\dfrac00$ 或 $\dfrac\infty\infty$ 型用洛必达法则，结合变上限求导与积分中值定理。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch5-6-q6',
      point: ['第5章 定积分', '定积分计算中的错误辨析'],
      type: 'calc',
      score: 10,
      q: String.raw`下列计算是否正确，试说明理由：
(1)$\displaystyle\int_{-1}^1\frac{\mathrm{d}x}{1+x^2}=-\int_{-1}^1\frac{\mathrm{d}\left(\frac{1}{x}\right)}{1+\left(\frac{1}{x}\right)^2}=\left[-\arctan\frac{1}{x}\right]_{-1}^1=-\frac{\pi}{2}$；
(2)因为 $\displaystyle\int_{-1}^1\frac{\mathrm{d}x}{x^2+x+1}\xlongequal{x=\frac{1}{t}}-\int_{-1}^1\frac{\mathrm{d}t}{t^2+t+1}$，所以
$$\int_{-1}^1\frac{\mathrm{d}x}{x^2+x+1}=0;$$
(3)$\displaystyle\int_{-\infty}^{+\infty}\frac{x}{1+x^2}\mathrm{d}x=\lim\limits_{A\to+\infty}\int_{-A}^A\frac{x}{1+x^2}\mathrm{d}x=0$.`,
      ans: String.raw`(1) 不对. 因为 $u=\dfrac1x$ 在 $[-1,1]$ 上有间断点 $x=0$，不符合换元法的要求. 而由习题 5-1 的第 12 题可知该积分一定为正，因此该积分计算不对. 事实上，
$$\int_{-1}^1\frac{\mathrm{d}x}{1+x^2}=\left[\arctan x\right]_{-1}^1=\frac{\pi}{2}.$$
(2) 不对. 原因与(1)相同. 事实上，
$$\int_{-1}^1\frac{\mathrm{d}x}{x^2+x+1}=\int_{-1}^1\frac{1}{\left(x+\frac12\right)^2+\left(\frac{\sqrt3}{2}\right)^2}\mathrm{d}\left(x+\frac12\right)$$
$$=\left[\frac{2}{\sqrt3}\arctan\frac{2x+1}{\sqrt3}\right]_{-1}^1=\frac{\pi}{\sqrt3}.$$
(3) 不对. 因为 $\displaystyle\int_0^A\frac{x}{1+x^2}\mathrm{d}x=\frac12\ln(1+A^2)$，当 $A\to+\infty$ 时极限不存在，故 $\displaystyle\int_0^{+\infty}\frac{x}{1+x^2}\mathrm{d}x$ 发散，也就得到 $\displaystyle\int_{-\infty}^{+\infty}\frac{x}{1+x^2}\mathrm{d}x$ 发散.`,
      exp: String.raw`检查换元时是否同时换上下限、被积函数是否连续、是否忽略绝对值。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 4},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 3}
      ]
    },
    {
      id: 'ch5-6-q7',
      point: ['第5章 定积分', '定积分恒等式证明（倒数代换）'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $x>0$，证明：
$$\int_0^x\frac{1}{1+t^2}\mathrm{d}t+\int_0^{\frac{1}{x}}\frac{1}{1+t^2}\mathrm{d}t=\frac{\pi}{2}.$$`,
      ans: String.raw`记 $f(x)=\displaystyle\int_0^x\frac{1}{1+t^2}\mathrm{d}t+\int_0^{\frac1x}\frac{1}{1+t^2}\mathrm{d}t$，则当 $x>0$ 时，有
$$f'(x)=\frac{1}{1+x^2}+\frac{1}{1+\frac{1}{x^2}}\cdot\left(-\frac{1}{x^2}\right)=0,$$
由拉格朗日中值定理的推论，得
$$f(x)\equiv C\quad(x>0).$$
而 $f(1)=\displaystyle\int_0^1\frac{1}{1+t^2}\mathrm{d}t+\int_0^1\frac{1}{1+t^2}\mathrm{d}t=\frac{\pi}{2}$，故 $C=\dfrac{\pi}{2}$，从而结论成立.`,
      exp: String.raw`对第二个积分令 $t=\dfrac1x$，化回 $\int_0^x\dfrac{\mathrm{d}t}{1+t^2}$ 后相加。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-6-q8',
      point: ['第5章 定积分', '定积分估值证明'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $p>0$，证明：
$$\frac{p}{p+1}<\int_0^1\frac{\mathrm{d}x}{1+x^p}<1.$$`,
      ans: String.raw`由于当 $p>0,0<x<1$ 时，$0<\dfrac{1}{1+x^p}<1$，因此有 $\displaystyle\int_0^1\frac{\mathrm{d}x}{1+x^p}<1$. 又
$$1-\int_0^1\frac{\mathrm{d}x}{1+x^p}=\int_0^1\frac{x^p\mathrm{d}x}{1+x^p}<\int_0^1x^p\mathrm{d}x=\frac{1}{1+p},$$
故有 $\displaystyle\int_0^1\frac{\mathrm{d}x}{1+x^p}>\frac{p}{1+p}$，原题得证.`,
      exp: String.raw`用被积函数在 $[0,1]$ 上的界或比较法估计积分范围。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-6-q9',
      point: ['第5章 定积分', '定积分不等式（柯西-施瓦茨等）'],
      type: 'calc',
      score: 10,
      q: String.raw`设 $f(x),g(x)$ 在区间 $[a,b]$ 上均连续，证明：
(1)$\left(\displaystyle\int_a^bf(x)g(x)\mathrm{d}x\right)^2\leqslant\displaystyle\int_a^bf^2(x)\mathrm{d}x\cdot\int_a^bg^2(x)\mathrm{d}x$（柯西—施瓦茨不等式）；
(2)$\left(\displaystyle\int_a^b[f(x)+g(x)]^2\mathrm{d}x\right)^{\frac{1}{2}}\leqslant\left(\displaystyle\int_a^bf^2(x)\mathrm{d}x\right)^{\frac{1}{2}}+\left(\displaystyle\int_a^bg^2(x)\mathrm{d}x\right)^{\frac{1}{2}}$（闵可夫斯基不等式）.`,
      ans: String.raw`(1) 对任意实数 $\lambda$，有 $\displaystyle\int_a^b[f(x)+\lambda g(x)]^2\mathrm{d}x\geqslant0$，即
$$\int_a^b f^2(x)\mathrm{d}x+2\lambda\int_a^b f(x)g(x)\mathrm{d}x+\lambda^2\int_a^b g^2(x)\mathrm{d}x\geqslant0,$$
上式左边是一个关于 $\lambda$ 的二次三项式，它非负的条件是其系数判别式非正，即有
$$4\left(\int_a^b f(x)g(x)\mathrm{d}x\right)^2-4\int_a^b f^2(x)\mathrm{d}x\cdot\int_a^b g^2(x)\mathrm{d}x\leqslant0,$$
从而本题得证.
(2) $\displaystyle\int_a^b[f(x)+g(x)]^2\mathrm{d}x=\int_a^b[f^2(x)+2f(x)g(x)+g^2(x)]\mathrm{d}x$
$$=\int_a^b f^2(x)\mathrm{d}x+2\int_a^b f(x)g(x)\mathrm{d}x+\int_a^b g^2(x)\mathrm{d}x$$
$$\leqslant\int_a^b f^2(x)\mathrm{d}x+2\left(\int_a^b f^2(x)\mathrm{d}x\int_a^b g^2(x)\mathrm{d}x\right)^{\frac12}+\int_a^b g^2(x)\mathrm{d}x$$
$$=\left[\left(\int_a^b f^2(x)\mathrm{d}x\right)^{\frac12}+\left(\int_a^b g^2(x)\mathrm{d}x\right)^{\frac12}\right]^2,$$
从而本题得证.`,
      exp: String.raw`利用 $\int_a^b(f-tg)^2\mathrm{d}x\ge0$ 或对 $f\cdot\dfrac1f$ 用柯西不等式。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch5-6-q10',
      point: ['第5章 定积分', '定积分不等式（柯西-施瓦茨等）'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x)$ 在区间 $[a,b]$ 上连续，且 $f(x)>0$. 证明：
$$\int_a^bf(x)\mathrm{d}x\cdot\int_a^b\frac{\mathrm{d}x}{f(x)}\geqslant(b-a)^2.$$`,
      ans: String.raw`根据上一题所证的柯西－施瓦茨不等式，有
$$\left(\int_a^b\sqrt{f(x)}\cdot\frac{1}{\sqrt{f(x)}}\mathrm{d}x\right)^2\leqslant\int_a^b(\sqrt{f(x)})^2\mathrm{d}x\cdot\int_a^b\left(\frac{1}{\sqrt{f(x)}}\right)^2\mathrm{d}x,$$
即得
$$\int_a^b f(x)\mathrm{d}x\cdot\int_a^b\frac{1}{f(x)}\mathrm{d}x\geqslant(b-a)^2.$$`,
      exp: String.raw`利用 $\int_a^b(f-tg)^2\mathrm{d}x\ge0$ 或对 $f\cdot\dfrac1f$ 用柯西不等式。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-6-q11',
      point: ['第5章 定积分', '定积分计算（换元化简）'],
      type: 'calc',
      score: 10,
      q: String.raw`计算下列积分：
(1)$\displaystyle\int_0^{\frac{\pi}{2}}\frac{x+\sin x}{1+\cos x}\mathrm{d}x$；　（2）$\displaystyle\int_0^{\frac{\pi}{4}}\ln(1+\tan x)\mathrm{d}x$；
(3)$\displaystyle\int_0^a\frac{\mathrm{d}x}{x+\sqrt{a^2-x^2}}\ (a>0)$；　（4）$\displaystyle\int_0^{\frac{\pi}{2}}\sqrt{1-\sin 2x}\mathrm{d}x$；
(5)$\displaystyle\int_0^{\frac{\pi}{2}}\frac{\mathrm{d}x}{1+\cos^2x}$；　（6）$\displaystyle\int_0^\pi x\sqrt{\cos^2x-\cos^4x}\mathrm{d}x$；
(7)$\displaystyle\int_0^\pi x^2|\cos x|\mathrm{d}x$；　（8）$\displaystyle\int_0^{+\infty}\frac{\mathrm{d}x}{\mathrm{e}^{x+1}+\mathrm{e}^{3-x}}$；
(9)$\displaystyle\int_{\frac{1}{2}}^{\frac{3}{2}}\frac{\mathrm{d}x}{\sqrt{|x^2-x|}}$；　（10）$\displaystyle\int_0^{\mathrm{e}}\max\{t^3,t^2,1\}\mathrm{d}t$.`,
      ans: String.raw`(1) $\displaystyle\int_0^{\frac{\pi}{2}}\frac{x+\sin x}{1+\cos x}\mathrm{d}x=\int_0^{\frac{\pi}{2}}\frac{x}{1+\cos x}\mathrm{d}x+\int_0^{\frac{\pi}{2}}\frac{\sin x}{1+\cos x}\mathrm{d}x$
$$=\int_0^{\frac{\pi}{2}}\frac{x}{2}\sec^2\frac{x}{2}\mathrm{d}x-\int_0^{\frac{\pi}{2}}\frac{1}{1+\cos x}\mathrm{d}(1+\cos x)$$
$$=\left[x\tan\frac{x}{2}\right]_0^{\frac{\pi}{2}}-\int_0^{\frac{\pi}{2}}\tan\frac{x}{2}\mathrm{d}x-\left[\ln(1+\cos x)\right]_0^{\frac{\pi}{2}}$$
$$=\frac{\pi}{2}+\left[2\ln\cos\frac{x}{2}\right]_0^{\frac{\pi}{2}}+\ln 2=\frac{\pi}{2}.$$
(2) $\displaystyle\int_0^{\frac{\pi}{4}}\ln(1+\tan x)\mathrm{d}x=\int_0^{\frac{\pi}{4}}\ln\frac{\cos x+\sin x}{\cos x}\mathrm{d}x$
$$=\int_0^{\frac{\pi}{4}}\ln(\cos x+\sin x)\mathrm{d}x-\int_0^{\frac{\pi}{4}}\ln\cos x\mathrm{d}x,$$
而
$$\int_0^{\frac{\pi}{4}}\ln(\cos x+\sin x)\mathrm{d}x=\int_0^{\frac{\pi}{4}}\ln\left[\sqrt2\cos\left(\frac{\pi}{4}-x\right)\right]\mathrm{d}x$$
$$\xlongequal{x=\frac{\pi}{4}-u}-\int_{\frac{\pi}{4}}^0(\ln\sqrt2+\ln\cos u)\mathrm{d}u$$
$$=\frac{\pi\ln 2}{8}+\int_0^{\frac{\pi}{4}}\ln\cos x\mathrm{d}x,$$
故
$$\int_0^{\frac{\pi}{4}}\ln(1+\tan x)\mathrm{d}x=\frac{\pi\ln 2}{8}.$$
(3) $\displaystyle\int_0^a\frac{\mathrm{d}x}{x+\sqrt{a^2-x^2}}\xlongequal{x=a\sin u}\int_0^{\frac{\pi}{2}}\frac{\cos u\mathrm{d}u}{\sin u+\cos u}=\int_0^{\frac{\pi}{2}}\frac{\sin u\mathrm{d}u}{\cos u+\sin u}$
$$=\frac12\left(\int_0^{\frac{\pi}{2}}\frac{\cos u\mathrm{d}u}{\sin u+\cos u}+\int_0^{\frac{\pi}{2}}\frac{\sin u\mathrm{d}u}{\cos u+\sin u}\right)$$
$$=\frac12\int_0^{\frac{\pi}{2}}\mathrm{d}u=\frac{\pi}{4}.$$
(4) $\displaystyle\int_0^{\frac{\pi}{2}}\sqrt{1-\sin 2x}\mathrm{d}x=\int_0^{\frac{\pi}{2}}\sqrt{\sin^2x+\cos^2x-2\sin x\cos x}\mathrm{d}x$
$$=\int_0^{\frac{\pi}{2}}|\sin x-\cos x|\mathrm{d}x$$
$$=\int_0^{\frac{\pi}{4}}(\cos x-\sin x)\mathrm{d}x+\int_{\frac{\pi}{4}}^{\frac{\pi}{2}}(\sin x-\cos x)\mathrm{d}x$$
$$=\left[\sin x+\cos x\right]_0^{\frac{\pi}{4}}+\left[-\cos x-\sin x\right]_{\frac{\pi}{4}}^{\frac{\pi}{2}}$$
$$=2(\sqrt2-1).$$
(5) 注意到 $\displaystyle\lim_{x\to\frac{\pi}{2}^-}\arctan\frac{\tan x}{\sqrt2}=\frac{\pi}{2}$，因此有
$$\int_0^{\frac{\pi}{2}}\frac{\mathrm{d}x}{1+\cos^2x}=\int_0^{\frac{\pi}{2}}\frac{\sec^2x\mathrm{d}x}{\sec^2x+1}=\int_0^{\frac{\pi}{2}}\frac{\mathrm{d}(\tan x)}{\tan^2x+2}$$
$$=\left[\frac{1}{\sqrt2}\arctan\frac{\tan x}{\sqrt2}\right]_0^{\frac{\pi}{2}}=\frac{\pi}{2\sqrt2}.$$
(6) $\displaystyle\int_0^\pi x\sqrt{\cos^2x-\cos^4x}\mathrm{d}x=\int_0^\pi x|\cos x|\sin x\mathrm{d}x$
$$=\frac{\pi}{2}\int_0^\pi|\cos x|\sin x\mathrm{d}x$$
$$=\frac{\pi}{2}\left[\int_0^{\frac{\pi}{2}}\cos x\sin x\mathrm{d}x-\int_{\frac{\pi}{2}}^\pi\cos x\sin x\mathrm{d}x\right]$$
$$=\frac{\pi}{2}\left[\frac12\sin^2x\right]_0^{\frac{\pi}{2}}-\frac{\pi}{2}\left[\frac12\sin^2x\right]_{\frac{\pi}{2}}^\pi=\frac{\pi}{2}.$$
(7) $\displaystyle\int_0^\pi x^2|\cos x|\mathrm{d}x=\int_0^{\frac{\pi}{2}}x^2\cos x\mathrm{d}x-\int_{\frac{\pi}{2}}^\pi x^2\cos x\mathrm{d}x$
$$=\left[x^2\sin x+2x\cos x-2\sin x\right]_0^{\frac{\pi}{2}}-\left[x^2\sin x+2x\cos x-2\sin x\right]_{\frac{\pi}{2}}^\pi$$
$$=\frac{\pi^2}{2}+2\pi-4.$$
(8) $\displaystyle\int_0^{+\infty}\frac{\mathrm{d}x}{\mathrm{e}^{x+1}+\mathrm{e}^{3-x}}=\frac{1}{\mathrm{e}^2}\int_0^{+\infty}\frac{\mathrm{d}(\mathrm{e}^{x-1})}{\mathrm{e}^{2x-2}+1}=\frac{1}{\mathrm{e}^2}\left[\arctan(\mathrm{e}^{x-1})\right]_0^{+\infty}$
$$=\frac{1}{\mathrm{e}^2}\left(\frac{\pi}{2}-\arctan\frac{1}{\mathrm{e}}\right).$$
(9) $\displaystyle\int_{\frac12}^1\frac{\mathrm{d}x}{\sqrt{|x^2-x|}}=\int_{\frac12}^1\frac{\mathrm{d}x}{\sqrt{x-x^2}}=\int_{\frac12}^1\frac{\mathrm{d}(2x-1)}{\sqrt{1-(2x-1)^2}}$；
$$=\left[\arcsin(2x-1)\right]_{\frac12}^1=\frac{\pi}{2}；$$
$$\int_1^{\frac32}\frac{\mathrm{d}x}{\sqrt{|x^2-x|}}=\int_1^{\frac32}\frac{\mathrm{d}x}{\sqrt{x^2-x}}=\int_1^{\frac32}\frac{\mathrm{d}(2x-1)}{\sqrt{(2x-1)^2-1}}$$
$$=\left[\ln(2x-1+\sqrt{(2x-1)^2-1})\right]_1^{\frac32}=\ln(2+\sqrt3),$$
因此
$$\int_{\frac12}^{\frac32}\frac{\mathrm{d}x}{\sqrt{|x^2-x|}}=\int_{\frac12}^1\frac{\mathrm{d}x}{\sqrt{|x^2-x|}}+\int_1^{\frac32}\frac{\mathrm{d}x}{\sqrt{|x^2-x|}}$$
$$=\frac{\pi}{2}+\ln(2+\sqrt3).$$
(10) 当 $x<-1$ 时，
$$\int_0^x\max\{t^3,t^2,1\}\mathrm{d}t=\int_0^{-1}\mathrm{d}t+\int_{-1}^x t^2\mathrm{d}t=\frac13x^3-\frac23;$$
当 $-1\leqslant x\leqslant1$ 时，
$$\int_0^x\max\{t^3,t^2,1\}\mathrm{d}t=\int_0^x\mathrm{d}t=x;$$
当 $x>1$ 时，
$$\int_0^x\max\{t^3,t^2,1\}\mathrm{d}t=\int_0^1\mathrm{d}t+\int_1^x t^3\mathrm{d}t=\frac14x^4+\frac34.$$
因此
$$\int_0^x\max\{|t^3|,t^2,1\}\mathrm{d}t=\begin{cases}\dfrac13x^3-\dfrac23, & x<-1,\\x, & -1\leqslant x\leqslant1,\\\dfrac14x^4+\dfrac34, & x>1.\end{cases}$$`,
      exp: String.raw`三角换元或半角公式化简，再逐项积分。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 1},
        {text: String.raw`第(2)小题正确`, score: 1},
        {text: String.raw`第(3)小题正确`, score: 1},
        {text: String.raw`第(4)小题正确`, score: 1},
        {text: String.raw`第(5)小题正确`, score: 1},
        {text: String.raw`第(6)小题正确`, score: 1},
        {text: String.raw`第(7)小题正确`, score: 1},
        {text: String.raw`第(8)小题正确`, score: 1},
        {text: String.raw`第(9)小题正确`, score: 1},
        {text: String.raw`第(10)小题正确`, score: 1}
      ]
    },
    {
      id: 'ch5-6-q12',
      point: ['第5章 定积分', '变上限积分等式证明'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x)$ 为连续函数，证明：
$$\int_0^xf(t)(x-t)\mathrm{d}t=\int_0^x\left(\int_0^tf(u)\mathrm{d}u\right)\mathrm{d}t.$$`,
      ans: String.raw`$\displaystyle\int_0^x\left(\int_0^tf(u)\mathrm{d}u\right)\mathrm{d}t=\left[t\int_0^tf(u)\mathrm{d}u\right]_0^x-\int_0^xtf(t)\mathrm{d}t$
$$=x\int_0^xf(u)\mathrm{d}u-\int_0^xtf(t)\mathrm{d}t$$
$$=x\int_0^xf(t)\mathrm{d}t-\int_0^xtf(t)\mathrm{d}t=\int_0^x(x-t)f(t)\mathrm{d}t.$$
本题也可利用原函数性质来证明，记等式左端的函数为 $F(x)$、右端的函数为 $G(x)$，则
$$F'(x)=\left(x\int_0^xf(t)\mathrm{d}t-\int_0^xtf(t)\mathrm{d}t\right)'=\int_0^xf(t)\mathrm{d}t,$$
$$G'(x)=\int_0^xf(u)\mathrm{d}u=\int_0^xf(t)\mathrm{d}t,$$
即 $F(x)$、$G(x)$ 都为函数 $\displaystyle\int_0^xf(t)\mathrm{d}t$ 的原函数，因此它们至多只差一个常数，但由于 $F(0)=G(0)=0$，因此必有 $F(x)=G(x)$.`,
      exp: String.raw`交换积分次序或两边对 $x$ 求导验证导数相等，再比较 $x=0$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-6-q13',
      point: ['第5章 定积分', '变上限积分函数的单调性与根'],
      type: 'calc',
      score: 10,
      q: String.raw`设 $f(x)$ 在区间 $[a,b]$ 上连续，且 $f(x)>0$，
$$F(x)=\int_a^xf(t)\mathrm{d}t+\int_b^x\frac{\mathrm{d}t}{f(t)},\ x\in[a,b].$$
证明：
(1)$F'(x)\geqslant2$；
(2)方程 $F(x)=0$ 在区间 $(a,b)$ 内有且仅有一个根.`,
      ans: String.raw`(1) $F'(x)\geqslant2$；(2) 方程 $F(x)=0$ 在区间 $(a,b)$ 内有且仅有一个根.
证　(1) $F'(x)=f(x)+\dfrac{1}{f(x)}\geqslant2\sqrt{f(x)\cdot\dfrac{1}{f(x)}}=2$.
(2) $F(a)=\displaystyle\int_b^a\frac{\mathrm{d}t}{f(t)}=-\int_a^b\frac{\mathrm{d}t}{f(t)}<0,F(b)=\int_a^bf(t)\mathrm{d}t>0$，由闭区间上连续函数性质可知 $F(x)$ 在区间 $(a,b)$ 内必有零点，根据(1)可知函数 $F(x)$ 在区间 $[a,b]$ 上单调增加，从而零点唯一，即方程 $F(x)=0$ 在区间 $(a,b)$ 内有且仅有一个根.`,
      exp: String.raw`求导判断 $F'(x)$ 符号与单调性，结合端点值判断根的个数。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch5-6-q14',
      point: ['第5章 定积分', '分段函数与定积分换元'],
      type: 'calc',
      score: 8,
      q: String.raw`求 $\displaystyle\int_0^1f(x-1)\mathrm{d}x$，其中
$$f(x)=\begin{cases}
\dfrac{1}{1+\mathrm{e}^x},&x<0,\\[4pt]
\dfrac{1}{1+x},&x\geqslant0.
\end{cases}$$`,
      ans: String.raw`$\displaystyle\int_0^2f(x-1)\mathrm{d}x\stackrel{x=u+1}{=}\int_{-1}^1f(u)\mathrm{d}u=\int_{-1}^0\frac{\mathrm{d}u}{1+\mathrm{e}^u}+\int_0^1\frac{\mathrm{d}u}{1+u}$
$$=\int_{-1}^0\frac{\mathrm{e}^{-u}\mathrm{d}u}{1+\mathrm{e}^{-u}}+\left[\ln(1+u)\right]_0^1$$
$$=\left[-\ln(1+\mathrm{e}^{-u})\right]_{-1}^0+\ln2=\ln(1+\mathrm{e}).$$`,
      exp: String.raw`令 $t=x-1$，按分段点把积分区间分开计算。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-6-q15',
      point: ['第5章 定积分', '积分中值定理'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x)$ 在区间 $[a,b]$ 上连续，$g(x)$ 在区间 $[a,b]$ 上连续且不变号. 证明至少存在一点 $\xi\in[a,b]$，使下式成立
$$\int_a^bf(x)g(x)\mathrm{d}x=f(\xi)\int_a^bg(x)\mathrm{d}x$$（积分第一中值定理）.`,
      ans: String.raw`不妨设 $g(x)\geqslant0$，由定积分性质可知 $\displaystyle\int_a^bg(x)\mathrm{d}x\geqslant0$. 记 $f(x)$ 在 $[a,b]$ 上的最大值为 $M$、最小值为 $m$，则有
$$mg(x)\leqslant f(x)g(x)\leqslant Mg(x),$$
故有
$$m\int_a^bg(x)\mathrm{d}x=\int_a^bmg(x)\mathrm{d}x\leqslant\int_a^bf(x)g(x)\mathrm{d}x$$
$$\leqslant\int_a^bMg(x)\mathrm{d}x=M\int_a^bg(x)\mathrm{d}x.$$
当 $\displaystyle\int_a^bg(x)\mathrm{d}x=0$ 时，由上述不等式可知 $\displaystyle\int_a^bf(x)g(x)\mathrm{d}x=0$，故结论成立.
当 $\displaystyle\int_a^bg(x)\mathrm{d}x>0$ 时，有
$$m\leqslant\frac{\displaystyle\int_a^bf(x)g(x)\mathrm{d}x}{\displaystyle\int_a^bg(x)\mathrm{d}x}\leqslant M,$$
由闭区间上连续函数性质，知存在 $\xi\in[a,b]$，使得
$$f(\xi)=\frac{\displaystyle\int_a^bf(x)g(x)\mathrm{d}x}{\displaystyle\int_a^bg(x)\mathrm{d}x},$$
从而结论成立.`,
      exp: String.raw`把 $f(\xi)$ 提到积分外，把不变号的 $g$ 作为权重，用连续函数介值定理。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-6-q16',
      point: ['第5章 定积分', '含参递推反常积分与伽马函数'],
      type: 'calc',
      score: 8,
      q: String.raw`证明：$\displaystyle\int_0^{+\infty}x^n\mathrm{e}^{-x^2}\mathrm{d}x=\frac{n-1}{2}\int_0^{+\infty}x^{n-2}\mathrm{e}^{-x^2}\mathrm{d}x\ (n>1)$，并用它证明：
$$\int_0^{+\infty}x^{2n+1}\mathrm{e}^{-x^2}\mathrm{d}x=\frac{1}{2}\Gamma(n+1)\quad(n\in\mathbf{N}).$$`,
      ans: String.raw`当 $n>1$ 时，
$$\int_0^{+\infty}x^n\mathrm{e}^{-x^2}\mathrm{d}x=-\frac12\int_0^{+\infty}x^{n-1}\mathrm{d}(\mathrm{e}^{-x^2})$$
$$=-\frac12\left[x^{n-1}\mathrm{e}^{-x^2}\right]_0^{+\infty}+\frac{n-1}{2}\int_0^{+\infty}x^{n-2}\mathrm{e}^{-x^2}\mathrm{d}x$$
$$=\frac{n-1}{2}\int_0^{+\infty}x^{n-2}\mathrm{e}^{-x^2}\mathrm{d}x.$$
记 $\displaystyle I_n=\int_0^{+\infty}x^{2n+1}\mathrm{e}^{-x^2}\mathrm{d}x$，则
$$I_n=\int_0^{+\infty}x^{2n+1}\mathrm{e}^{-x^2}\mathrm{d}x=\frac{2n+1-1}{2}\int_0^{+\infty}x^{2n-1}\mathrm{e}^{-x^2}\mathrm{d}x$$
$$=n\int_0^{+\infty}x^{2n-1}\mathrm{e}^{-x^2}\mathrm{d}x=nI_{n-1},$$
因此有
$$I_n=n!I_0=n!\int_0^{+\infty}x\mathrm{e}^{-x^2}\mathrm{d}x=n!\left[-\frac12\mathrm{e}^{-x^2}\right]_0^{+\infty}$$
$$=\frac12n!=\frac12\Gamma(n+1).$$`,
      exp: String.raw`分部积分建立 $I_n=\dfrac{n-1}{2}I_{n-2}$，反复递推到 $I_0$ 或 $I_1$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-6-q17',
      point: ['第5章 定积分', '反常积分审敛'],
      type: 'calc',
      score: 10,
      q: String.raw`判定下列反常积分的收敛性：
(1)$\displaystyle\int_0^{+\infty}\frac{\sin x}{\sqrt{x^3}}\mathrm{d}x$；　（2）$\displaystyle\int_2^{+\infty}\frac{\mathrm{d}x}{x\cdot\sqrt[3]{x^2-3x+2}}$；
(3)$\displaystyle\int_2^{+\infty}\frac{\cos x}{\ln x}\mathrm{d}x$；　（4）$\displaystyle\int_0^{+\infty}\frac{\mathrm{d}x}{\sqrt[3]{x^2(x-1)(x-2)}}$.`,
      ans: String.raw`(1) $x=0$ 为被积函数 $f(x)=\dfrac{\sin x}{\sqrt{x^3}}$ 的瑕点，而 $\displaystyle\lim_{x\to0^+}x^{\frac12}\cdot f(x)=1$，因此 $\displaystyle\int_0^1f(x)\mathrm{d}x$ 收敛；又由于 $|f(x)|\leqslant\dfrac{1}{\sqrt{x^3}}$，而 $\displaystyle\int_1^{+\infty}\frac{1}{\sqrt{x^3}}\mathrm{d}x$ 收敛，故 $\displaystyle\int_1^{+\infty}f(x)\mathrm{d}x$ 收敛，因此 $\displaystyle\int_0^{+\infty}\frac{\sin x}{\sqrt{x^3}}\mathrm{d}x$ 收敛.
(2) $x=2$ 为被积函数 $f(x)=\dfrac{1}{x\cdot\sqrt[3]{x^2-3x+2}}$ 的瑕点，而
$$\lim_{x\to2^+}(x-2)^{\frac13}\cdot f(x)=\frac12,$$
因此 $\displaystyle\int_2^3f(x)\mathrm{d}x$ 收敛；又由于 $\displaystyle\lim_{x\to+\infty}x^{\frac53}\cdot f(x)=1$，因此 $\displaystyle\int_3^{+\infty}\frac{\mathrm{d}x}{x\cdot\sqrt[3]{x^2-3x+2}}$ 收敛，故 $\displaystyle\int_2^{+\infty}\frac{\mathrm{d}x}{x\cdot\sqrt[3]{x^2-3x+2}}$ 收敛.
(3) $\displaystyle\int_2^{+\infty}\frac{\cos x}{\ln x}\mathrm{d}x=\int_2^{+\infty}\frac{1}{\ln x}\mathrm{d}(\sin x)=\left[\frac{\sin x}{\ln x}\right]_2^{+\infty}+\int_2^{+\infty}\frac{\sin x}{x\ln^2x}\mathrm{d}x$
$$=\int_2^{+\infty}\frac{\sin x}{x\ln^2x}\mathrm{d}x-\frac{\sin2}{\ln2}.$$
又由于 $\left|\dfrac{\sin x}{x\ln^2x}\right|\leqslant\dfrac{1}{x\ln^2x}$，而 $\displaystyle\int_2^{+\infty}\frac{1}{x\ln^2x}\mathrm{d}x$ 收敛，故 $\displaystyle\int_2^{+\infty}\left|\frac{\sin x}{x\ln^2x}\right|\mathrm{d}x$ 收敛，即 $\displaystyle\int_2^{+\infty}\frac{\sin x}{x\ln^2x}\mathrm{d}x$ 绝对收敛，因此 $\displaystyle\int_2^{+\infty}\frac{\cos x}{\ln x}\mathrm{d}x$ 收敛.
(4) $x=0,x=1,x=2$ 为被积函数 $f(x)=\dfrac{1}{\sqrt[3]{x^2(x-1)(x-2)}}$ 的瑕点，
$$\lim_{x\to0^+}x^{\frac23}f(x)=\frac{1}{\sqrt[3]{2}},\lim_{x\to1}(x-1)^{\frac13}f(x)=-1,\lim_{x\to2}(x-2)^{\frac13}f(x)=\frac{\sqrt[3]{2}}{2},$$
故 $\displaystyle\int_0^3f(x)\mathrm{d}x$ 收敛；又由于 $\displaystyle\lim_{x\to+\infty}x^{\frac43}\cdot f(x)=1$，因此 $\displaystyle\int_3^{+\infty}\frac{\mathrm{d}x}{\sqrt[3]{x^2(x-1)(x-2)}}$ 收敛，故 $\displaystyle\int_0^{+\infty}\frac{\mathrm{d}x}{\sqrt[3]{x^2(x-1)(x-2)}}$ 收敛.`,
      exp: String.raw`判断瑕点与无穷限，与 $p$ 积分比较或用极限比较判别法。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 3},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch5-6-q18',
      point: ['第5章 定积分', '反常积分计算'],
      type: 'calc',
      score: 10,
      q: String.raw`计算下列反常积分：
(1)$\displaystyle\int_0^{\frac{\pi}{2}}\ln\sin x\mathrm{d}x$；　（2）$\displaystyle\int_0^{+\infty}\frac{\mathrm{d}x}{(1+x^2)(1+x^\alpha)}\ (\alpha\geqslant0)$.`,
      ans: String.raw`(1) $x=0$ 为被积函数 $f(x)=\ln\sin x$ 的瑕点，而
$$\lim_{x\to0^+}\sqrt{x}\cdot f(x)=\lim_{x\to0^+}\frac{\ln\sin x}{x^{-\frac12}}=\lim_{x\to0^+}\frac{\cot x}{-\frac12x^{-\frac32}}$$
$$=\lim_{x\to0^+}\frac{-2x^{\frac32}}{\tan x}=0,$$
故 $\displaystyle\int_0^{\frac{\pi}{2}}\ln\sin x\mathrm{d}x$ 收敛.
又 $\displaystyle\int_0^{\frac{\pi}{2}}\ln\sin x\mathrm{d}x=\int_0^{\frac{\pi}{4}}\ln\sin x\mathrm{d}x+\int_{\frac{\pi}{4}}^{\frac{\pi}{2}}\ln\sin x\mathrm{d}x$，而
$$\int_{\frac{\pi}{4}}^{\frac{\pi}{2}}\ln\sin x\mathrm{d}x\stackrel{x=\frac{\pi}{2}-u}{=}\int_{\frac{\pi}{4}}^0-\ln\cos u\mathrm{d}u=\int_0^{\frac{\pi}{4}}\ln\cos u\mathrm{d}u,$$
因此
$$\int_0^{\frac{\pi}{2}}\ln\sin x\mathrm{d}x=\int_0^{\frac{\pi}{4}}\ln\sin x\mathrm{d}x+\int_0^{\frac{\pi}{4}}\ln\cos x\mathrm{d}x$$
$$=\int_0^{\frac{\pi}{4}}\ln(\sin x\cos x)\mathrm{d}x=\int_0^{\frac{\pi}{4}}(\ln\sin2x-\ln2)\mathrm{d}x$$
$$=\int_0^{\frac{\pi}{4}}\ln\sin2x\mathrm{d}x-\int_0^{\frac{\pi}{4}}\ln2\mathrm{d}x$$
$$\stackrel{u=2x}{=}\frac12\int_0^{\frac{\pi}{2}}\ln\sin u\mathrm{d}u-\frac{\pi}{4}\ln2,$$
故
$$\int_0^{\frac{\pi}{2}}\ln\sin x\mathrm{d}x=-\frac{\pi}{2}\ln2.$$
(2) 记被积函数为 $f(x)=\dfrac{1}{(1+x^2)(1+x^\alpha)}$，则当 $\alpha=0$ 时，$\displaystyle\lim_{x\to+\infty}x^2\cdot f(x)=\dfrac12$，当 $\alpha>0$ 时，$\displaystyle\lim_{x\to+\infty}x^2\cdot f(x)=0$，因此当 $\alpha\geqslant0$ 时，$\displaystyle\int_0^{+\infty}\frac{\mathrm{d}x}{(1+x^2)(1+x^\alpha)}$ 收敛.
令 $x=\dfrac1t$，得到 $\displaystyle\int_0^{+\infty}\frac{\mathrm{d}x}{(1+x^2)(1+x^\alpha)}=\int_{+\infty}^0\frac{-t^\alpha\mathrm{d}t}{(1+t^2)(1+t^\alpha)}$，又
$$\int_{+\infty}^0\frac{-t^\alpha\mathrm{d}t}{(1+t^2)(1+t^\alpha)}=\int_0^{+\infty}\frac{x^\alpha\mathrm{d}x}{(1+x^2)(1+x^\alpha)},$$
故
$$\int_0^{+\infty}\frac{\mathrm{d}x}{(1+x^2)(1+x^\alpha)}=\int_0^{+\infty}\frac{x^\alpha\mathrm{d}x}{(1+x^2)(1+x^\alpha)}$$
$$=\frac12\left[\int_0^{+\infty}\frac{\mathrm{d}x}{(1+x^2)(1+x^\alpha)}+\int_0^{+\infty}\frac{x^\alpha\mathrm{d}x}{(1+x^2)(1+x^\alpha)}\right]$$
$$=\frac12\int_0^{+\infty}\frac{\mathrm{d}x}{1+x^2}=\frac12\left[\arctan x\right]_0^{+\infty}=\frac{\pi}{4}.$$`,
      exp: String.raw`找出瑕点，用换元或分部积分后取极限。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    }
  ]
};
