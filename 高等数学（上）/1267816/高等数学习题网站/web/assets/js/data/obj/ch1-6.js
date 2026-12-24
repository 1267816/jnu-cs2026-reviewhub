/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch1-6',
  name: '习题 1-6 极限存在准则 两个重要极限',
  questions: [
    {
      id: 'o-ch1-6-q1-s1',
      src: 'ch1-6-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`1. 计算下列极限：
$\lim\limits_{x\to0}\dfrac{\sin\omega x}{x}$
（　）`,
      opts: [String.raw`$=e^0=1$`, String.raw`$1\times2=2$`, String.raw`$\omega$`, String.raw`$=\dfrac{1}{2}$`],
      ans: 'C',
      exp: String.raw`凑出 $\dfrac{\sin\Box}{\Box}$ 或 $\dfrac{\tan\Box}{\Box}$ 的形式，使 $\Box\to0$，再用 $\lim\limits_{\Box\to0}\dfrac{\sin\Box}{\Box}=1$。`,
      rubric: []
    },
    {
      id: 'o-ch1-6-q1-s2',
      src: 'ch1-6-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`1. 计算下列极限：
$\lim\limits_{x\to0}\dfrac{\tan3x}{x}$
______`,
      ans: String.raw`$\lim\limits_{x\to0}\dfrac{\tan3x}{x}=3\lim\limits_{x\to0}\dfrac{\tan3x}{3x}=3$。`,
      exp: String.raw`凑出 $\dfrac{\sin\Box}{\Box}$ 或 $\dfrac{\tan\Box}{\Box}$ 的形式，使 $\Box\to0$，再用 $\lim\limits_{\Box\to0}\dfrac{\sin\Box}{\Box}=1$。`,
      rubric: []
    },
    {
      id: 'o-ch1-6-q1-s3',
      src: 'ch1-6-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`1. 计算下列极限：
$\lim\limits_{x\to0}\dfrac{\sin2x}{\sin5x}$
（　）`,
      opts: [String.raw`$\lim\limits_{x\to0}\dfrac{\sin2x}{\sin5x}=\lim\limits_{x\to0}\left(\dfrac{\sin2x}{2x}\cdot\dfrac{5x}{\sin5x}\cdot\dfrac{2}{5}\right)=\dfrac{2}{5}$`, String.raw`$\lim\limits_{x\to\infty}\left(1-\dfrac{1}{x}\right)^{kx}=\lim\limits_{x\to\infty}\left[\left(1+\dfrac{1}{-x}\right)^{-x}\right]^{-k}=e^{-k}$`, String.raw`$\lim\limits_{x\to4}\dfrac{(x-4)(x-2)}{(x-4)(x-1)}=\lim\limits_{x\to4}\dfrac{x-2}{x-1}=\dfrac{2}{3}$`, String.raw`$\lim\limits_{x\to1}\dfrac{(x-1)^2}{(x-1)(x+1)}=\lim\limits_{x\to1}\dfrac{x-1}{x+1}=0$`],
      ans: 'A',
      exp: String.raw`凑出 $\dfrac{\sin\Box}{\Box}$ 或 $\dfrac{\tan\Box}{\Box}$ 的形式，使 $\Box\to0$，再用 $\lim\limits_{\Box\to0}\dfrac{\sin\Box}{\Box}=1$。`,
      rubric: []
    },
    {
      id: 'o-ch1-6-q1-s4',
      src: 'ch1-6-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`1. 计算下列极限：
$\lim\limits_{x\to0}x\cot x$
______`,
      ans: String.raw`$\lim\limits_{x\to0}x\cot x=\lim\limits_{x\to0}\left(\dfrac{x}{\sin x}\cdot\cos x\right)=1\cdot1=1$。`,
      exp: String.raw`凑出 $\dfrac{\sin\Box}{\Box}$ 或 $\dfrac{\tan\Box}{\Box}$ 的形式，使 $\Box\to0$，再用 $\lim\limits_{\Box\to0}\dfrac{\sin\Box}{\Box}=1$。`,
      rubric: []
    },
    {
      id: 'o-ch1-6-q1-s5',
      src: 'ch1-6-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`1. 计算下列极限：
$\lim\limits_{x\to0}\dfrac{1-\cos2x}{x\sin x}$
（　）`,
      opts: [String.raw`$\lim\limits_{x\to0}x\cot x=\lim\limits_{x\to0}\left(\dfrac{x}{\sin x}\cdot\cos x\right)=1\cdot1=1$`, String.raw`$\lim\limits_{h\to0}\dfrac{2xh+h^2}{h}=\lim\limits_{h\to0}(2x+h)=2x$`, String.raw`$=\lim\limits_{x\to0}\dfrac{2\sin^2x}{x\sin x}=2\lim\limits_{x\to0}\dfrac{\sin x}{x}=2$`, String.raw`$\lim\limits_{x\to0}\dfrac{\tan3x}{x}=3\lim\limits_{x\to0}\dfrac{\tan3x}{3x}=3$`],
      ans: 'C',
      exp: String.raw`凑出 $\dfrac{\sin\Box}{\Box}$ 或 $\dfrac{\tan\Box}{\Box}$ 的形式，使 $\Box\to0$，再用 $\lim\limits_{\Box\to0}\dfrac{\sin\Box}{\Box}=1$。`,
      rubric: []
    },
    {
      id: 'o-ch1-6-q1-s6',
      src: 'ch1-6-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`1. 计算下列极限：
$\lim\limits_{n\to\infty}2^n\sin\dfrac{x}{2^n}$（$x$ 为不等于零的常数）
______`,
      ans: String.raw`令 $t=\dfrac{x}{2^n}$，则
$$\lim_{n\to\infty}2^n\sin\frac{x}{2^n}=\lim_{n\to\infty}\left(x\cdot\frac{\sin\frac{x}{2^n}}{\frac{x}{2^n}}\right)=x\cdot1=x.$$`,
      exp: String.raw`凑出 $\dfrac{\sin\Box}{\Box}$ 或 $\dfrac{\tan\Box}{\Box}$ 的形式，使 $\Box\to0$，再用 $\lim\limits_{\Box\to0}\dfrac{\sin\Box}{\Box}=1$。`,
      rubric: []
    },
    {
      id: 'o-ch1-6-q2-s1',
      src: 'ch1-6-q2',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`2. 计算下列极限：
$\lim\limits_{x\to0}(1-x)^{\frac{1}{x}}$
（　）`,
      opts: [String.raw`$\lim\limits_{x\to0}(1-x)^{\frac{1}{x}}=\lim\limits_{x\to0}\left[(1-x)^{\frac{1}{-x}}\right]^{-1}=e^{-1}$`, String.raw`$\lim\limits_{x\to0}(1+2x)^{\frac{1}{x}}=\lim\limits_{x\to0}\left[(1+2x)^{\frac{1}{2x}}\right]^{2}=e^{2}$`, String.raw`$$\lim_{n\to\infty}2^n\sin\frac{x}{2^n}=\lim_{n\to\infty}\left(x\cdot\frac{\sin\frac{x}{2^n}}{\frac{x}{2^n}}\right)=x\cdot1=x.$$`, String.raw`$\lim\limits_{x\to\infty}\left(\dfrac{1+x}{x}\right)^{2x}=\lim\limits_{x\to\infty}\left[\left(1+\dfrac{1}{x}\right)^{x}\right]^{2}=e^{2}$`],
      ans: 'A',
      exp: String.raw`把底数写成 $1+\Box$、指数凑成 $\dfrac{1}{\Box}$，再用 $\lim\limits_{\Box\to0}(1+\Box)^{\frac{1}{\Box}}=e$。`,
      rubric: []
    },
    {
      id: 'o-ch1-6-q2-s2',
      src: 'ch1-6-q2',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`2. 计算下列极限：
$\lim\limits_{x\to0}(1+2x)^{\frac{1}{x}}$
______`,
      ans: String.raw`$\lim\limits_{x\to0}(1+2x)^{\frac{1}{x}}=\lim\limits_{x\to0}\left[(1+2x)^{\frac{1}{2x}}\right]^{2}=e^{2}$。`,
      exp: String.raw`把底数写成 $1+\Box$、指数凑成 $\dfrac{1}{\Box}$，再用 $\lim\limits_{\Box\to0}(1+\Box)^{\frac{1}{\Box}}=e$。`,
      rubric: []
    },
    {
      id: 'o-ch1-6-q2-s3',
      src: 'ch1-6-q2',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`2. 计算下列极限：
$\lim\limits_{x\to\infty}\left(\dfrac{1+x}{x}\right)^{2x}$
（　）`,
      opts: [String.raw`$$\lim_{n\to\infty}2^n\sin\frac{x}{2^n}=\lim_{n\to\infty}\left(x\cdot\frac{\sin\frac{x}{2^n}}{\frac{x}{2^n}}\right)=x\cdot1=x.$$`, String.raw`$\lim\limits_{x\to0}(1+2x)^{\frac{1}{x}}=\lim\limits_{x\to0}\left[(1+2x)^{\frac{1}{2x}}\right]^{2}=e^{2}$`, String.raw`$\lim\limits_{x\to\infty}\left(\dfrac{1+x}{x}\right)^{2x}=\lim\limits_{x\to\infty}\left[\left(1+\dfrac{1}{x}\right)^{x}\right]^{2}=e^{2}$`, String.raw`$\lim\limits_{x\to0}(1-x)^{\frac{1}{x}}=\lim\limits_{x\to0}\left[(1-x)^{\frac{1}{-x}}\right]^{-1}=e^{-1}$`],
      ans: 'C',
      exp: String.raw`把底数写成 $1+\Box$、指数凑成 $\dfrac{1}{\Box}$，再用 $\lim\limits_{\Box\to0}(1+\Box)^{\frac{1}{\Box}}=e$。`,
      rubric: []
    },
    {
      id: 'o-ch1-6-q2-s4',
      src: 'ch1-6-q2',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`2. 计算下列极限：
$\lim\limits_{x\to\infty}\left(1-\dfrac{1}{x}\right)^{kx}$（$k$ 为正整数）
______`,
      ans: String.raw`$\lim\limits_{x\to\infty}\left(1-\dfrac{1}{x}\right)^{kx}=\lim\limits_{x\to\infty}\left[\left(1+\dfrac{1}{-x}\right)^{-x}\right]^{-k}=e^{-k}$。`,
      exp: String.raw`把底数写成 $1+\Box$、指数凑成 $\dfrac{1}{\Box}$，再用 $\lim\limits_{\Box\to0}(1+\Box)^{\frac{1}{\Box}}=e$。`,
      rubric: []
    },
    {
      id: 'o-ch1-6-q4-s1',
      src: 'ch1-6-q4',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 2,
      q: String.raw`4. 利用极限存在准则证明：
$\lim\limits_{n\to\infty}\sqrt{1+\dfrac{1}{n}}=1$
（　）`,
      opts: [String.raw`$\lim\limits_{n\to\infty}\sqrt{1+\dfrac{1}{n}}=1$`, String.raw`$=\lim\limits_{n\to\infty}\dfrac{n(n-1)}{2n^2}=\dfrac{1}{2}$`, String.raw`$=\lim\limits_{x\to0}\dfrac{-\frac{1}{2}x^3}{\frac{1}{6}x^3}=-3$`, String.raw`$\lim\limits_{x\to0}\dfrac{4x^2-2x+1}{3x+2}=\dfrac{1}{2}$`],
      ans: 'A',
      exp: String.raw`(1)(2)(4)(5) 用夹逼准则：把和式或根式夹在两个趋于同一常数的式子之间；(3) 用单调有界准则：先证有界、再证单调，最后对递推式取极限。`,
      rubric: []
    },
    {
      id: 'o-ch1-6-q4-s2',
      src: 'ch1-6-q4',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`4. 利用极限存在准则证明：
$\lim\limits_{n\to\infty}n\left(\dfrac{1}{n^2+\pi}+\dfrac{1}{n^2+2\pi}+\cdots+\dfrac{1}{n^2+n\pi}\right)=1$
______`,
      ans: String.raw`括号内共有 $n$ 项，最大项为 $\dfrac{1}{n^2+\pi}$，最小项为 $\dfrac{1}{n^2+n\pi}$，所以
$$\frac{n}{n+\pi}\le n\left(\frac{1}{n^2+\pi}+\cdots+\frac{1}{n^2+n\pi}\right)\le\frac{n^2}{n^2+\pi}.$$
而 $\lim\limits_{n\to\infty}\dfrac{n}{n+\pi}=1$，$\lim\limits_{n\to\infty}\dfrac{n^2}{n^2+\pi}=1$，由夹逼准则得极限为 $1$。`,
      exp: String.raw`(1)(2)(4)(5) 用夹逼准则：把和式或根式夹在两个趋于同一常数的式子之间；(3) 用单调有界准则：先证有界、再证单调，最后对递推式取极限。`,
      rubric: []
    },
    {
      id: 'o-ch1-6-q4-s3',
      src: 'ch1-6-q4',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 2,
      q: String.raw`4. 利用极限存在准则证明：
数列 $\sqrt2,\sqrt{2+\sqrt2},\sqrt{2+\sqrt{2+\sqrt2}},\cdots$ 的极限存在
（　）`,
      opts: [String.raw`$0$`, String.raw`$1$`, String.raw`$2$`, String.raw`$e$`],
      ans: 'C',
      exp: String.raw`(1)(2)(4)(5) 用夹逼准则：把和式或根式夹在两个趋于同一常数的式子之间；(3) 用单调有界准则：先证有界、再证单调，最后对递推式取极限。`,
      rubric: []
    },
    {
      id: 'o-ch1-6-q4-s4',
      src: 'ch1-6-q4',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`4. 利用极限存在准则证明：
$\lim\limits_{x\to0}\sqrt[n]{1+x}=1$
______`,
      ans: String.raw`当 $x>0$ 时，$1<\sqrt[n]{1+x}<1+x$；当 $-1<x<0$ 时，$1+x<\sqrt[n]{1+x}<1$。两种情形都有 $\lim\limits_{x\to0}1=1$，$\lim\limits_{x\to0}(1+x)=1$，由夹逼准则得 $\lim\limits_{x\to0}\sqrt[n]{1+x}=1$。`,
      exp: String.raw`(1)(2)(4)(5) 用夹逼准则：把和式或根式夹在两个趋于同一常数的式子之间；(3) 用单调有界准则：先证有界、再证单调，最后对递推式取极限。`,
      rubric: []
    },
    {
      id: 'o-ch1-6-q4-s5',
      src: 'ch1-6-q4',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 2,
      q: String.raw`4. 利用极限存在准则证明：
$\lim\limits_{x\to0^+}x\left[\dfrac{1}{x}\right]=1$
（　）`,
      opts: [String.raw`$\lim\limits_{x\to0^+}x\left[\dfrac{1}{x}\right]=1$`, String.raw`$\lim\limits_{x\to-1}f(x)=-1$`, String.raw`$\lim\limits_{x\to-2}f(x)=0$`, String.raw`$\lim\limits_{x\to0}\sqrt[n]{1+x}=1$`],
      ans: 'A',
      exp: String.raw`(1)(2)(4)(5) 用夹逼准则：把和式或根式夹在两个趋于同一常数的式子之间；(3) 用单调有界准则：先证有界、再证单调，最后对递推式取极限。`,
      rubric: []
    }
  ]
};
