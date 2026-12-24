/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch1-5',
  name: '习题 1-5 极限运算法则',
  questions: [
    {
      id: 'o-ch1-5-q1-s1',
      src: 'ch1-5-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`*1. 计算下列极限：
$\lim\limits_{x\to2}\dfrac{x^2+5}{x-3}$
______`,
      ans: String.raw`分母极限为 $-1\ne0$，直接代入：$\dfrac{4+5}{2-3}=-9$。`,
      exp: String.raw`先判断是否属于“$\dfrac{0}{0}$”“$\dfrac{\infty}{\infty}$”等未定式：能代入就代入，不能代入就约去零因子、有理化或同除以最高次幂。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q1-s2',
      src: 'ch1-5-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`*1. 计算下列极限：
$\lim\limits_{x\to-\sqrt{3}}\dfrac{x^2-3}{x^2+1}$
（　）`,
      opts: [String.raw`$L=(abc)^{\frac{1}{3}}$`, String.raw`$\dfrac{4+5}{2-3}=-9$`, String.raw`$\dfrac{3-3}{3+1}=0$`, String.raw`$\lim\limits_{x\to0}f(x)$`],
      ans: 'C',
      exp: String.raw`先判断是否属于“$\dfrac{0}{0}$”“$\dfrac{\infty}{\infty}$”等未定式：能代入就代入，不能代入就约去零因子、有理化或同除以最高次幂。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q1-s3',
      src: 'ch1-5-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`*1. 计算下列极限：
$\lim\limits_{x\to1}\dfrac{x^2-2x+1}{x^2-1}$
______`,
      ans: String.raw`约去 $(x-1)$：$\lim\limits_{x\to1}\dfrac{(x-1)^2}{(x-1)(x+1)}=\lim\limits_{x\to1}\dfrac{x-1}{x+1}=0$。`,
      exp: String.raw`先判断是否属于“$\dfrac{0}{0}$”“$\dfrac{\infty}{\infty}$”等未定式：能代入就代入，不能代入就约去零因子、有理化或同除以最高次幂。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q1-s4',
      src: 'ch1-5-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`*1. 计算下列极限：
$\lim\limits_{x\to0}\dfrac{4x^3-2x^2+x}{3x^2+2x}$
（　）`,
      opts: [String.raw`$\lim\limits_{x\to0}\dfrac{4x^2-2x+1}{3x+2}=\dfrac{1}{2}$`, String.raw`$=\lim\limits_{x\to0}\dfrac{-\frac{1}{2}x^3}{\frac{1}{6}x^3}=-3$`, String.raw`$\lim\limits_{x\to\infty}\left(2-\dfrac{1}{x}+\dfrac{1}{x^2}\right)=2-0+0=2$`, String.raw`$=\lim\limits_{n\to\infty}\dfrac{n(n-1)}{2n^2}=\dfrac{1}{2}$`],
      ans: 'A',
      exp: String.raw`先判断是否属于“$\dfrac{0}{0}$”“$\dfrac{\infty}{\infty}$”等未定式：能代入就代入，不能代入就约去零因子、有理化或同除以最高次幂。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q1-s5',
      src: 'ch1-5-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`*1. 计算下列极限：
$\lim\limits_{h\to0}\dfrac{(x+h)^2-x^2}{h}$
______`,
      ans: String.raw`展开约去 $h$：$\lim\limits_{h\to0}\dfrac{2xh+h^2}{h}=\lim\limits_{h\to0}(2x+h)=2x$。`,
      exp: String.raw`先判断是否属于“$\dfrac{0}{0}$”“$\dfrac{\infty}{\infty}$”等未定式：能代入就代入，不能代入就约去零因子、有理化或同除以最高次幂。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q1-s6',
      src: 'ch1-5-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`*1. 计算下列极限：
$\lim\limits_{x\to\infty}\left(2-\dfrac{1}{x}+\dfrac{1}{x^2}\right)$
（　）`,
      opts: [String.raw`$=\lim\limits_{x\to0}\dfrac{-\frac{1}{2}x^3}{\frac{1}{6}x^3}=-3$`, String.raw`$\lim\limits_{x\to0}\dfrac{4x^2-2x+1}{3x+2}=\dfrac{1}{2}$`, String.raw`$\lim\limits_{x\to\infty}\left(2-\dfrac{1}{x}+\dfrac{1}{x^2}\right)=2-0+0=2$`, String.raw`$=\lim\limits_{n\to\infty}\dfrac{n(n-1)}{2n^2}=\dfrac{1}{2}$`],
      ans: 'C',
      exp: String.raw`先判断是否属于“$\dfrac{0}{0}$”“$\dfrac{\infty}{\infty}$”等未定式：能代入就代入，不能代入就约去零因子、有理化或同除以最高次幂。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q1-s7',
      src: 'ch1-5-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`*1. 计算下列极限：
$\lim\limits_{x\to\infty}\dfrac{x^2-1}{2x^2-x-1}$
______`,
      ans: String.raw`分子分母同除以 $x^2$：$\lim\limits_{x\to\infty}\dfrac{1-\frac{1}{x^2}}{2-\frac{1}{x}-\frac{1}{x^2}}=\dfrac{1}{2}$。`,
      exp: String.raw`先判断是否属于“$\dfrac{0}{0}$”“$\dfrac{\infty}{\infty}$”等未定式：能代入就代入，不能代入就约去零因子、有理化或同除以最高次幂。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q1-s8',
      src: 'ch1-5-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`*1. 计算下列极限：
$\lim\limits_{x\to\infty}\dfrac{x^2+x}{x^4-3x^2+1}$
（　）`,
      opts: [String.raw`$\lim\limits_{x\to\infty}\dfrac{\frac{1}{x^2}+\frac{1}{x^3}}{1-\frac{3}{x^2}+\frac{1}{x^4}}=0$`, String.raw`$\lim\limits_{x\to0}\dfrac{\tan3x}{2x}=\lim\limits_{x\to0}\dfrac{3x}{2x}=\dfrac{3}{2}$`, String.raw`$\lim\limits_{x\to0}\dfrac{\tan3x}{x}=3\lim\limits_{x\to0}\dfrac{\tan3x}{3x}=3$`, String.raw`$\lim\limits_{h\to0}\dfrac{2xh+h^2}{h}=\lim\limits_{h\to0}(2x+h)=2x$`],
      ans: 'A',
      exp: String.raw`先判断是否属于“$\dfrac{0}{0}$”“$\dfrac{\infty}{\infty}$”等未定式：能代入就代入，不能代入就约去零因子、有理化或同除以最高次幂。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q1-s9',
      src: 'ch1-5-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`*1. 计算下列极限：
$\lim\limits_{x\to4}\dfrac{x^2-6x+8}{x^2-5x+4}$
______`,
      ans: String.raw`约去 $(x-4)$：$\lim\limits_{x\to4}\dfrac{(x-4)(x-2)}{(x-4)(x-1)}=\lim\limits_{x\to4}\dfrac{x-2}{x-1}=\dfrac{2}{3}$。`,
      exp: String.raw`先判断是否属于“$\dfrac{0}{0}$”“$\dfrac{\infty}{\infty}$”等未定式：能代入就代入，不能代入就约去零因子、有理化或同除以最高次幂。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q1-s10',
      src: 'ch1-5-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`*1. 计算下列极限：
$\lim\limits_{x\to\infty}\left(1+\dfrac{1}{x}\right)\left(2-\dfrac{1}{x^2}\right)$
（　）`,
      opts: [String.raw`$=\dfrac{1}{2}$`, String.raw`$=e^0=1$`, String.raw`$1\times2=2$`, String.raw`$\omega$`],
      ans: 'C',
      exp: String.raw`先判断是否属于“$\dfrac{0}{0}$”“$\dfrac{\infty}{\infty}$”等未定式：能代入就代入，不能代入就约去零因子、有理化或同除以最高次幂。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q1-s11',
      src: 'ch1-5-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`*1. 计算下列极限：
$\lim\limits_{n\to\infty}\left(1+\dfrac{1}{2}+\dfrac{1}{4}+\cdots+\dfrac{1}{2^n}\right)$
______`,
      ans: String.raw`等比数列求和：$1+\dfrac{1}{2}+\cdots+\dfrac{1}{2^n}=\dfrac{1-\frac{1}{2^{n+1}}}{1-\frac{1}{2}}=2\left(1-\dfrac{1}{2^{n+1}}\right)$，极限为 $2$。`,
      exp: String.raw`先判断是否属于“$\dfrac{0}{0}$”“$\dfrac{\infty}{\infty}$”等未定式：能代入就代入，不能代入就约去零因子、有理化或同除以最高次幂。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q1-s12',
      src: 'ch1-5-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`*1. 计算下列极限：
$\lim\limits_{n\to\infty}\dfrac{1+2+3+\cdots+(n-1)}{n^2}$
（　）`,
      opts: [String.raw`$=\lim\limits_{n\to\infty}\dfrac{n(n-1)}{2n^2}=\dfrac{1}{2}$`, String.raw`$\lim\limits_{n\to\infty}\sqrt{1+\dfrac{1}{n}}=1$`, String.raw`$=\lim\limits_{x\to0}\dfrac{-\frac{1}{2}x^3}{\frac{1}{6}x^3}=-3$`, String.raw`$\lim\limits_{x\to0}\dfrac{4x^2-2x+1}{3x+2}=\dfrac{1}{2}$`],
      ans: 'A',
      exp: String.raw`先判断是否属于“$\dfrac{0}{0}$”“$\dfrac{\infty}{\infty}$”等未定式：能代入就代入，不能代入就约去零因子、有理化或同除以最高次幂。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q1-s13',
      src: 'ch1-5-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`*1. 计算下列极限：
$\lim\limits_{n\to\infty}\dfrac{(n+1)(n+2)(n+3)}{5n^3}$
______`,
      ans: String.raw`$\lim\limits_{n\to\infty}\dfrac{1}{5}\left(1+\dfrac{1}{n}\right)\left(1+\dfrac{2}{n}\right)\left(1+\dfrac{3}{n}\right)=\dfrac{1}{5}$。`,
      exp: String.raw`先判断是否属于“$\dfrac{0}{0}$”“$\dfrac{\infty}{\infty}$”等未定式：能代入就代入，不能代入就约去零因子、有理化或同除以最高次幂。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q1-s14',
      src: 'ch1-5-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`*1. 计算下列极限：
$\lim\limits_{x\to1}\left(\dfrac{1}{1-x}-\dfrac{3}{1-x^3}\right)$
（　）`,
      opts: [String.raw`$$\lim_{x\to0}\frac{\sin(x^n)}{(\sin x)^m}=\lim_{x\to0}\frac{x^n}{x^m}=\begin{cases}0, & n>m,\\ 1, & n=m,\\ \infty, & n<m.\end{cases}$$`, String.raw`$\lim\limits_{x\to+\infty}\dfrac{x}{\sqrt{x^2+1}+x}=\lim\limits_{x\to+\infty}\dfrac{1}{\sqrt{1+\frac{1}{x^2}}+1}=\dfrac{1}{2}$`, String.raw`$$\lim_{x\to1}\frac{1+x+x^2-3}{(1-x)(1+x+x^2)}=\lim_{x\to1}\frac{(x-1)(x+2)}{(1-x)(1+x+x^2)}=\lim_{x\to1}\frac{-(x+2)}{1+x+x^2}=-1.$$`, String.raw`$$\lim_{x\to a}\frac{\ln x-\ln a}{x-a}=\lim_{t\to0}\frac{\ln\left(1+\frac{t}{a}\right)}{t}=\frac{1}{a}\lim_{t\to0}\ln\left(1+\frac{t}{a}\right)^{\frac{a}{t}}=\frac{1}{a}.$$`],
      ans: 'C',
      exp: String.raw`先判断是否属于“$\dfrac{0}{0}$”“$\dfrac{\infty}{\infty}$”等未定式：能代入就代入，不能代入就约去零因子、有理化或同除以最高次幂。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q2-s1',
      src: 'ch1-5-q2',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`*2. 计算下列极限：
$\lim\limits_{x\to2}\dfrac{x^3+2x^2}{(x-2)^2}$
______`,
      ans: String.raw`因为 $\lim\limits_{x\to2}\dfrac{(x-2)^2}{x^3+2x^2}=\dfrac{0}{16}=0$，所以 $\lim\limits_{x\to2}\dfrac{x^3+2x^2}{(x-2)^2}=\infty$。`,
      exp: String.raw`“$\dfrac{1}{\infty}=0$”型：先说明倒数的极限为 $0$，再得原式为无穷大。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q2-s2',
      src: 'ch1-5-q2',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'choice',
      score: 1,
      q: String.raw`*2. 计算下列极限：
$\lim\limits_{x\to\infty}\dfrac{x^2}{2x+1}$
（　）`,
      opts: [String.raw`$\lim\limits_{x\to\infty}\dfrac{x^2}{2x+1}=\infty$`, String.raw`$\lim\limits_{x\to\infty}(2x^3-x+1)=\infty$`, String.raw`$\lim\limits_{x\to2}\dfrac{x^3+2x^2}{(x-2)^2}=\infty$`, String.raw`$\sec x-1\sim\dfrac{x^2}{2}\ (x\to0)$`],
      ans: 'A',
      exp: String.raw`“$\dfrac{1}{\infty}=0$”型：先说明倒数的极限为 $0$，再得原式为无穷大。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q2-s3',
      src: 'ch1-5-q2',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`*2. 计算下列极限：
$\lim\limits_{x\to\infty}(2x^3-x+1)$
______`,
      ans: String.raw`因为 $\lim\limits_{x\to\infty}\dfrac{1}{2x^3-x+1}=\lim\limits_{x\to\infty}\dfrac{\frac{1}{x^3}}{2-\frac{1}{x^2}+\frac{1}{x^3}}=0$，所以 $\lim\limits_{x\to\infty}(2x^3-x+1)=\infty$。`,
      exp: String.raw`“$\dfrac{1}{\infty}=0$”型：先说明倒数的极限为 $0$，再得原式为无穷大。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q3',
      src: 'ch1-5-q3',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 2,
      q: String.raw`$\lim\limits_{x\to0}x^2\sin\dfrac{1}{x}=$______。`,
      opts: [String.raw`$0$`, String.raw`$1$`, String.raw`$2$`, String.raw`$-1$`],
      ans: 'A',
      exp: String.raw`无穷小乘有界量仍是无穷小。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q4',
      src: 'ch1-5-q4',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：设 $\{a_n\},\{b_n\},\{c_n\}$ 均为非负数列，且 $a_n\to0,\ b_n\to1,\ c_n\to\infty$，则 $\lim\limits_{n\to\infty}a_nc_n$ 一定不存在。`,
      ans: false,
      exp: String.raw`极限只控制“充分靠后”的项，不能推出对一切 $n$ 成立；无穷大乘趋于 $1$ 的量仍是无穷大，可用反证法。`,
      rubric: []
    },
    {
      id: 'o-ch1-5-q5',
      src: 'ch1-5-q5',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若 $\lim\limits_{x\to x_0}f(x)$ 存在而 $\lim\limits_{x\to x_0}g(x)$ 不存在，则 $\lim\limits_{x\to x_0}[f(x)+g(x)]$ 必不存在。`,
      ans: true,
      exp: String.raw`和的极限法则要求两个极限都存在；乘法中若存在极限的那个因子为 $0$，可能“压住”不存在的因子。`,
      rubric: []
    }
  ]
};
