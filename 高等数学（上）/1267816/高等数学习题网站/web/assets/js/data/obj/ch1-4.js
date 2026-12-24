/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch1-4',
  name: '习题 1-4 无穷小与无穷大',
  questions: [
    {
      id: 'o-ch1-4-q1',
      src: 'ch1-4-q1',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：两个无穷小的商一定是无穷小。`,
      ans: false,
      exp: String.raw`无穷小是极限为 $0$ 的变量，两个无穷小的商可以是常数、无穷小，也可以是无界量，取决于它们的阶。`,
      rubric: []
    },
    {
      id: 'o-ch1-4-q4',
      src: 'ch1-4-q4',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      score: 2,
      q: String.raw`$\lim\limits_{x\to\infty}\dfrac{2x+1}{x}=$______。`,
      ans: String.raw`$2$`,
      exp: String.raw`(1) 拆成常数与无穷小之和；(2) 先约去公因式 $1-x$，再代入。`,
      rubric: []
    },
    {
      id: 'o-ch1-4-q6',
      src: 'ch1-4-q6',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：函数 $y=x\cos x$ 在 $(-\infty,+\infty)$ 内是无界函数。`,
      ans: true,
      exp: String.raw`无界只需找到一列点使函数值超过任意 $M$；无穷大要求 $x$ 充分大后所有点的函数值都超过 $M$，这里余弦会取零，故不是。`,
      rubric: []
    },
    {
      id: 'o-ch1-4-q8',
      src: 'ch1-4-q8',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'choice',
      score: 2,
      q: String.raw`函数 $f(x)=\dfrac{4}{2-x^2}$ 的图形的铅直渐近线是（　）。`,
      opts: [String.raw`$x=\pm\sqrt{2}$`, String.raw`$x=\sqrt{2}$`, String.raw`$x=0$`, String.raw`无铅直渐近线`],
      ans: 'A',
      exp: String.raw`水平渐近线看 $x\to\infty$ 时函数是否趋于常数；铅直渐近线看使分母为零且分子非零的点。`,
      rubric: []
    }
  ]
};
