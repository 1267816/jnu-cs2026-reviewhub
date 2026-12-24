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
    }
  ]
};
