/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch1-8',
  name: '习题 1-8 函数的连续性与间断点',
  questions: [
    {
      id: 'o-ch1-8-q3',
      src: 'ch1-8-q3',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'choice',
      score: 3,
      q: String.raw`函数 $y=\dfrac{x^2-1}{x^2-3x+2}$ 在 $x=1$ 与 $x=2$ 处的间断点类型分别是（　）。`,
      opts: [String.raw`可去间断点、可去间断点`, String.raw`可去间断点、无穷间断点（第二类）`, String.raw`跳跃间断点、可去间断点`, String.raw`无穷间断点（第二类）、无穷间断点（第二类）`],
      ans: 'B',
      exp: String.raw`先求该点处的左右极限：极限存在但函数无定义或值不等则为可去；左右极限存在不等为跳跃；极限为无穷或振荡为第二类。`,
      rubric: []
    },
    {
      id: 'o-ch1-8-q4',
      src: 'ch1-8-q4',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'choice',
      score: 3,
      q: String.raw`设 $f(x)=\lim\limits_{n\to\infty}\dfrac{1-x^{2n}}{1+x^{2n}}x$，则 $f(x)$ 的间断点是（　）。`,
      opts: [String.raw`$x=\pm1$，均为可去间断点`, String.raw`$x=\pm1$，均为跳跃间断点`, String.raw`$x=1$ 为跳跃间断点，$x=-1$ 为可去间断点`, String.raw`无间断点，在 $(-\infty,+\infty)$ 内连续`],
      ans: 'B',
      exp: String.raw`先对 $x^{2n}$ 的极限按 $|x|<1$、$|x|=1$、$|x|>1$ 分类求出 $f(x)$ 的分段表达式，再检查分段点。`,
      rubric: []
    },
    {
      id: 'o-ch1-8-q5',
      src: 'ch1-8-q5',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若 $|f(x)|$ 在点 $a$ 连续，则 $f(x)$ 也在点 $a$ 连续。`,
      ans: false,
      exp: String.raw`(1) 用不等式 $\big||u|-|v|\big|\le|u-v|$；(2) 取符号函数型的反例。`,
      rubric: []
    }
  ]
};
