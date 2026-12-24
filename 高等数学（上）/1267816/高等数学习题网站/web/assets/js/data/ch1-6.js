/* 高等数学（上）第1章 习题 1-6 极限存在准则 两个重要极限（4题）。 */
export default {
  id: 'ch1-6',
  name: '习题 1-6 极限存在准则 两个重要极限',
  questions: [
    {
      id: 'ch1-6-q1',
      point: ['第1章 函数与极限', '重要极限：sinx/x'],
      type: 'calc',
      score: 6,
      q: String.raw`1. 计算下列极限：
(1) $\lim\limits_{x\to0}\dfrac{\sin\omega x}{x}$；
(2) $\lim\limits_{x\to0}\dfrac{\tan3x}{x}$；
(3) $\lim\limits_{x\to0}\dfrac{\sin2x}{\sin5x}$；
(4) $\lim\limits_{x\to0}x\cot x$；
(5) $\lim\limits_{x\to0}\dfrac{1-\cos2x}{x\sin x}$；
(6) $\lim\limits_{n\to\infty}2^n\sin\dfrac{x}{2^n}$（$x$ 为不等于零的常数）。`,
      ans: String.raw`(1) 当 $\omega\ne0$ 时，$\lim\limits_{x\to0}\dfrac{\sin\omega x}{x}=\omega\lim\limits_{x\to0}\dfrac{\sin\omega x}{\omega x}=\omega$；当 $\omega=0$ 时，原式为 $0$，也等于 $\omega$。故极限为 $\omega$。
(2) $\lim\limits_{x\to0}\dfrac{\tan3x}{x}=3\lim\limits_{x\to0}\dfrac{\tan3x}{3x}=3$。
(3) $\lim\limits_{x\to0}\dfrac{\sin2x}{\sin5x}=\lim\limits_{x\to0}\left(\dfrac{\sin2x}{2x}\cdot\dfrac{5x}{\sin5x}\cdot\dfrac{2}{5}\right)=\dfrac{2}{5}$。
(4) $\lim\limits_{x\to0}x\cot x=\lim\limits_{x\to0}\left(\dfrac{x}{\sin x}\cdot\cos x\right)=1\cdot1=1$。
(5) 由 $1-\cos2x=2\sin^2x$，原式 $=\lim\limits_{x\to0}\dfrac{2\sin^2x}{x\sin x}=2\lim\limits_{x\to0}\dfrac{\sin x}{x}=2$。
(6) 令 $t=\dfrac{x}{2^n}$，则
$$\lim_{n\to\infty}2^n\sin\frac{x}{2^n}=\lim_{n\to\infty}\left(x\cdot\frac{\sin\frac{x}{2^n}}{\frac{x}{2^n}}\right)=x\cdot1=x.$$`,
      exp: String.raw`凑出 $\dfrac{\sin\Box}{\Box}$ 或 $\dfrac{\tan\Box}{\Box}$ 的形式，使 $\Box\to0$，再用 $\lim\limits_{\Box\to0}\dfrac{\sin\Box}{\Box}=1$。`,
      rubric: [
        {text: String.raw`(1) 极限为 $\omega$（含 $\omega=0$ 的情形），1分`, score: 1},
        {text: String.raw`(2) 极限为 $3$，1分`, score: 1},
        {text: String.raw`(3) 极限为 $\dfrac{2}{5}$，1分`, score: 1},
        {text: String.raw`(4) 极限为 $1$，1分`, score: 1},
        {text: String.raw`(5) 利用倍角公式化为 $\dfrac{2\sin x}{x}$，极限为 $2$，1分`, score: 1},
        {text: String.raw`(6) 凑出 $\dfrac{\sin(x/2^n)}{x/2^n}$，极限为 $x$，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-6-q2',
      point: ['第1章 函数与极限', '重要极限：(1+x)^(1/x)'],
      type: 'calc',
      score: 4,
      q: String.raw`2. 计算下列极限：
(1) $\lim\limits_{x\to0}(1-x)^{\frac{1}{x}}$；
(2) $\lim\limits_{x\to0}(1+2x)^{\frac{1}{x}}$；
(3) $\lim\limits_{x\to\infty}\left(\dfrac{1+x}{x}\right)^{2x}$；
(4) $\lim\limits_{x\to\infty}\left(1-\dfrac{1}{x}\right)^{kx}$（$k$ 为正整数）。`,
      ans: String.raw`(1) $\lim\limits_{x\to0}(1-x)^{\frac{1}{x}}=\lim\limits_{x\to0}\left[(1-x)^{\frac{1}{-x}}\right]^{-1}=e^{-1}$。
(2) $\lim\limits_{x\to0}(1+2x)^{\frac{1}{x}}=\lim\limits_{x\to0}\left[(1+2x)^{\frac{1}{2x}}\right]^{2}=e^{2}$。
(3) $\lim\limits_{x\to\infty}\left(\dfrac{1+x}{x}\right)^{2x}=\lim\limits_{x\to\infty}\left[\left(1+\dfrac{1}{x}\right)^{x}\right]^{2}=e^{2}$。
(4) $\lim\limits_{x\to\infty}\left(1-\dfrac{1}{x}\right)^{kx}=\lim\limits_{x\to\infty}\left[\left(1+\dfrac{1}{-x}\right)^{-x}\right]^{-k}=e^{-k}$。`,
      exp: String.raw`把底数写成 $1+\Box$、指数凑成 $\dfrac{1}{\Box}$，再用 $\lim\limits_{\Box\to0}(1+\Box)^{\frac{1}{\Box}}=e$。`,
      rubric: [
        {text: String.raw`(1) 极限为 $e^{-1}$，1分`, score: 1},
        {text: String.raw`(2) 极限为 $e^2$，1分`, score: 1},
        {text: String.raw`(3) 极限为 $e^2$，1分`, score: 1},
        {text: String.raw`(4) 极限为 $e^{-k}$，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-6-q3',
      point: ['第1章 函数与极限', '夹逼准则的证明'],
      type: 'calc',
      score: 6,
      q: String.raw`*3. 根据函数极限的定义，证明极限存在的准则Ⅰ′。
准则Ⅰ′　如果
(1) $g(x)\le f(x)\le h(x)$，$x\in\mathring{U}(x_0,r)$；
(2) $\lim\limits_{x\to x_0}g(x)=A$，$\lim\limits_{x\to x_0}h(x)=A$，
那么 $\lim\limits_{x\to x_0}f(x)$ 存在，且等于 $A$。`,
      ans: String.raw`对任意 $\varepsilon>0$，由 $\lim\limits_{x\to x_0}g(x)=A$，存在 $\delta_1>0$，当 $0<|x-x_0|<\delta_1$ 时
$$A-\varepsilon<g(x)<A+\varepsilon.$$
由 $\lim\limits_{x\to x_0}h(x)=A$，对上述 $\varepsilon$，存在 $\delta_2>0$，当 $0<|x-x_0|<\delta_2$ 时
$$A-\varepsilon<h(x)<A+\varepsilon.$$
取 $\delta=\min\{\delta_1,\delta_2,r\}$，当 $0<|x-x_0|<\delta$ 时，条件(1)与上面两式同时成立，从而
$$A-\varepsilon<g(x)\le f(x)\le h(x)<A+\varepsilon,$$
即 $|f(x)-A|<\varepsilon$。所以 $\lim\limits_{x\to x_0}f(x)=A$。`,
      exp: String.raw`分别对 $g$、$h$ 取 $\delta_1,\delta_2$，再与邻域半径 $r$ 一起取最小值，保证三个条件同时成立。`,
      rubric: [
        {text: String.raw`对 $g(x)$ 写出 $\delta_1$ 及 $A-\varepsilon<g(x)<A+\varepsilon$，2分`, score: 2},
        {text: String.raw`对 $h(x)$ 写出 $\delta_2$ 及 $A-\varepsilon<h(x)<A+\varepsilon$，2分`, score: 2},
        {text: String.raw`取 $\delta=\min\{\delta_1,\delta_2,r\}$ 并推出 $|f(x)-A|<\varepsilon$，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-6-q4',
      point: ['第1章 函数与极限', '夹逼准则与单调有界准则'],
      type: 'calc',
      score: 10,
      q: String.raw`4. 利用极限存在准则证明：
(1) $\lim\limits_{n\to\infty}\sqrt{1+\dfrac{1}{n}}=1$；
(2) $\lim\limits_{n\to\infty}n\left(\dfrac{1}{n^2+\pi}+\dfrac{1}{n^2+2\pi}+\cdots+\dfrac{1}{n^2+n\pi}\right)=1$；
(3) 数列 $\sqrt2,\sqrt{2+\sqrt2},\sqrt{2+\sqrt{2+\sqrt2}},\cdots$ 的极限存在；
(4) $\lim\limits_{x\to0}\sqrt[n]{1+x}=1$；
(5) $\lim\limits_{x\to0^+}x\left[\dfrac{1}{x}\right]=1$。`,
      ans: String.raw`(1) 因为 $1<\sqrt{1+\dfrac{1}{n}}<1+\dfrac{1}{n}$，而 $\lim\limits_{n\to\infty}1=1$，$\lim\limits_{n\to\infty}\left(1+\dfrac{1}{n}\right)=1$，由夹逼准则得 $\lim\limits_{n\to\infty}\sqrt{1+\dfrac{1}{n}}=1$。
(2) 括号内共有 $n$ 项，最大项为 $\dfrac{1}{n^2+\pi}$，最小项为 $\dfrac{1}{n^2+n\pi}$，所以
$$\frac{n}{n+\pi}\le n\left(\frac{1}{n^2+\pi}+\cdots+\frac{1}{n^2+n\pi}\right)\le\frac{n^2}{n^2+\pi}.$$
而 $\lim\limits_{n\to\infty}\dfrac{n}{n+\pi}=1$，$\lim\limits_{n\to\infty}\dfrac{n^2}{n^2+\pi}=1$，由夹逼准则得极限为 $1$。
(3) 记 $x_1=\sqrt2$，$x_{n+1}=\sqrt{2+x_n}$。先证有界：$x_1<2$；若 $x_k<2$，则 $x_{k+1}=\sqrt{2+x_k}<\sqrt{4}=2$，故对一切 $n$ 有 $0<x_n<2$。
再证单调增加：
$$x_{n+1}^2-x_n^2=2+x_n-x_n^2=-(x_n-2)(x_n+1)>0,$$
所以 $x_{n+1}>x_n$，数列单调增加且有上界。由单调有界准则，极限存在。
设 $\lim\limits_{n\to\infty}x_n=a$，对 $x_{n+1}^2=2+x_n$ 两边取极限得 $a^2=2+a$，解得 $a=2$ 或 $a=-1$（舍去），故极限为 $2$。
(4) 当 $x>0$ 时，$1<\sqrt[n]{1+x}<1+x$；当 $-1<x<0$ 时，$1+x<\sqrt[n]{1+x}<1$。两种情形都有 $\lim\limits_{x\to0}1=1$，$\lim\limits_{x\to0}(1+x)=1$，由夹逼准则得 $\lim\limits_{x\to0}\sqrt[n]{1+x}=1$。
(5) 当 $x>0$ 时，$\dfrac{1}{x}-1<\left[\dfrac{1}{x}\right]\le\dfrac{1}{x}$，两边乘 $x$ 得
$$1-x<x\left[\frac{1}{x}\right]\le1.$$
而 $\lim\limits_{x\to0^+}(1-x)=1$，$\lim\limits_{x\to0^+}1=1$，由夹逼准则得 $\lim\limits_{x\to0^+}x\left[\dfrac{1}{x}\right]=1$。`,
      exp: String.raw`(1)(2)(4)(5) 用夹逼准则：把和式或根式夹在两个趋于同一常数的式子之间；(3) 用单调有界准则：先证有界、再证单调，最后对递推式取极限。`,
      rubric: [
        {text: String.raw`(1) 写出 $1<\sqrt{1+\dfrac{1}{n}}<1+\dfrac{1}{n}$ 并用夹逼准则，2分`, score: 2},
        {text: String.raw`(2) 正确写出上下界 $\dfrac{n}{n+\pi}$ 与 $\dfrac{n^2}{n^2+\pi}$，说明极限均为 $1$，2分`, score: 2},
        {text: String.raw`(3) 证明有界（归纳法）1分，证明单调增加1分，由单调有界准则得存在并解出 $a=2$ 得1分`, score: 3},
        {text: String.raw`(4) 分 $x>0$ 与 $-1<x<0$ 两种情况夹逼，2分`, score: 2},
        {text: String.raw`(5) 写出 $1-x<x\left[\dfrac{1}{x}\right]\le1$ 并用夹逼准则，1分`, score: 1}
      ]
    }
  ]
};
