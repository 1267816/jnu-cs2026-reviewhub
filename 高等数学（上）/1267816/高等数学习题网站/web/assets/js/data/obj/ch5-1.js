/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch5-1',
  name: '习题5-1 定积分的概念与性质',
  questions: [
    {
      id: 'o-ch5-1-q13',
      src: 'ch5-1-q13',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'choice',
      score: 3,
      q: String.raw`下列各对定积分中，前者小于后者的是（　）。`,
      opts: [String.raw`$\displaystyle\int_0^1 x^2\mathrm{d}x$ 与 $\displaystyle\int_0^1 x^3\mathrm{d}x$`, String.raw`$\displaystyle\int_1^2 x^2\mathrm{d}x$ 与 $\displaystyle\int_1^2 x^3\mathrm{d}x$`, String.raw`$\displaystyle\int_1^2\ln x\mathrm{d}x$ 与 $\displaystyle\int_1^2(\ln x)^2\mathrm{d}x$`, String.raw`以上都不对`],
      ans: 'B',
      exp: String.raw`比较区间上被积函数的大小，或利用对称性、奇偶性判断。`,
      rubric: []
    }
  ]
};
