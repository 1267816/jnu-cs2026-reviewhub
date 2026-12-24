/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch1-5',
  name: '习题 1-5 极限运算法则',
  questions: [
    {
      id: 'o-ch1-5-q3',
      src: 'ch1-5-q3',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      score: 2,
      q: String.raw`$\lim\limits_{x\to0}x^2\sin\dfrac{1}{x}=$______。`,
      ans: String.raw`$0$`,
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
