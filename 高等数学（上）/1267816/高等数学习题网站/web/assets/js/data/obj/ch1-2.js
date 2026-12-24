/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch1-2',
  name: '习题 1-2 数列的极限',
  questions: [
    {
      id: 'o-ch1-2-q1',
      src: 'ch1-2-q1',
      point: ['第1章 函数与极限', '数列极限'],
      type: 'choice',
      score: 2,
      q: String.raw`下列数列中发散的是（　）。`,
      opts: [String.raw`$\left\{\dfrac{1}{2^n}\right\}$`, String.raw`$\left\{(-1)^n\dfrac{1}{n}\right\}$`, String.raw`$\{n(-1)^n\}$`, String.raw`$\left\{2+\dfrac{1}{n^2}\right\}$`],
      ans: 'C',
      exp: String.raw`先看通项随 $n$ 增大的趋势；含 $(-1)^n$ 时分别考察奇、偶子列，两个子列极限不同则发散。`,
      rubric: []
    },
    {
      id: 'o-ch1-2-q2',
      src: 'ch1-2-q2',
      point: ['第1章 函数与极限', '数列极限'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：无界数列一定发散。`,
      ans: true,
      exp: String.raw`收敛 $\Rightarrow$ 有界，反之不成立；举反例用 $(-1)^n$。`,
      rubric: []
    },
    {
      id: 'o-ch1-2-q3',
      src: 'ch1-2-q3',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若对任意给定的 $\varepsilon>0$，存在 $N\in\mathbf{N}_+$，当 $n>N$ 时 $x_n-a<\varepsilon$，则 $\lim\limits_{n\to\infty}x_n=a$。`,
      ans: false,
      exp: String.raw`对照定义：对任意 $\varepsilon>0$，存在 $N$，当 $n>N$ 时所有项都满足 $|x_n-a|<\varepsilon$。逐条检查“绝对值”“所有项”“任意小”三处。`,
      rubric: []
    },
    {
      id: 'o-ch1-2-q5-s1',
      src: 'ch1-2-q5',
      point: ['第1章 函数与极限', '数列极限'],
      type: 'choice',
      score: 2,
      q: String.raw`根据数列极限的定义证明：
$\lim\limits_{n\to\infty}\dfrac{1}{n^2}=0$
（　）`,
      opts: [String.raw`$y=\dfrac{b-dx}{cx-a}\ \left(x\ne\dfrac{a}{c}\right)$`, String.raw`$F=1.8\times(-5)+32=23^\circ\mathrm{F}$`, String.raw`$\lim\limits_{n\to\infty}\dfrac{1}{n^2}=0$`, String.raw`$\lim\limits_{x\to-1}f(x)=-1$`],
      ans: 'C',
      exp: String.raw`先化简并适当放大 $|x_n-a|$，再由放大后的式子小于 $\varepsilon$ 解出 $n$ 的范围，最后取 $N$。`,
      rubric: []
    },
    {
      id: 'o-ch1-2-q5-s2',
      src: 'ch1-2-q5',
      point: ['第1章 函数与极限', '数列极限'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`根据数列极限的定义证明：
$\lim\limits_{n\to\infty}\dfrac{3n+1}{2n+1}=\dfrac{3}{2}$
______`,
      ans: String.raw`因为
$$\left|\frac{3n+1}{2n+1}-\frac{3}{2}\right|=\frac{1}{2(2n+1)}<\frac{1}{4n},$$
对任意 $\varepsilon>0$，只要 $\dfrac{1}{4n}<\varepsilon$，即 $n>\dfrac{1}{4\varepsilon}$。取 $N=\left[\dfrac{1}{4\varepsilon}\right]$，则当 $n>N$ 时 $\left|\dfrac{3n+1}{2n+1}-\dfrac{3}{2}\right|<\varepsilon$，所以极限为 $\dfrac{3}{2}$。`,
      exp: String.raw`先化简并适当放大 $|x_n-a|$，再由放大后的式子小于 $\varepsilon$ 解出 $n$ 的范围，最后取 $N$。`,
      rubric: []
    },
    {
      id: 'o-ch1-2-q5-s3',
      src: 'ch1-2-q5',
      point: ['第1章 函数与极限', '数列极限'],
      type: 'choice',
      score: 2,
      q: String.raw`根据数列极限的定义证明：
$\lim\limits_{n\to\infty}\dfrac{\sqrt{n^2+a^2}}{n}=1$
（　）`,
      opts: [String.raw`$1$`, String.raw`$0$`, String.raw`$2$`, String.raw`$8$`],
      ans: 'A',
      exp: String.raw`先化简并适当放大 $|x_n-a|$，再由放大后的式子小于 $\varepsilon$ 解出 $n$ 的范围，最后取 $N$。`,
      rubric: []
    },
    {
      id: 'o-ch1-2-q5-s4',
      src: 'ch1-2-q5',
      point: ['第1章 函数与极限', '数列极限'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`根据数列极限的定义证明：
$\lim\limits_{n\to\infty}0.\underbrace{999\cdots9}_{n\text{个}}=1$
______`,
      ans: String.raw`因为 $0.\underbrace{999\cdots9}_{n\text{个}}=1-\dfrac{1}{10^n}$，所以
$$\left|0.\underbrace{999\cdots9}_{n\text{个}}-1\right|=\frac{1}{10^n}.$$
对任意 $\varepsilon>0$，要使 $\dfrac{1}{10^n}<\varepsilon$，只要 $n>\lg\dfrac{1}{\varepsilon}$。取 $N=\left[\lg\dfrac{1}{\varepsilon}\right]$，则当 $n>N$ 时不等式成立，所以极限为 $1$。`,
      exp: String.raw`先化简并适当放大 $|x_n-a|$，再由放大后的式子小于 $\varepsilon$ 解出 $n$ 的范围，最后取 $N$。`,
      rubric: []
    }
  ]
};
