/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch1-10',
  name: '习题 1-10 闭区间上连续函数的性质',
  questions: [
    {
      id: 'o-ch1-10-q2',
      src: 'ch1-10-q2',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：方程 $x^5-3x=1$ 至少有一个根介于 $1$ 和 $2$ 之间。`,
      ans: true,
      exp: String.raw`移项构造 $f(x)=x^5-3x-1$，验证 $f(1)$ 与 $f(2)$ 异号。`,
      rubric: []
    }
  ]
};
