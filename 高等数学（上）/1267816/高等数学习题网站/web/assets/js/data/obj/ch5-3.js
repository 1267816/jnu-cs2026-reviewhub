/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch5-3',
  name: '习题5-3 定积分的换元法和分部积分法',
  questions: [
    {
      id: 'o-ch5-3-q2',
      src: 'ch5-3-q2',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：设 $f(x)$ 在 $[a,b]$ 上连续，则 $\displaystyle\int_a^b f(x)\mathrm{d}x=\int_a^b f(a+b-x)\mathrm{d}x$。`,
      ans: true,
      exp: String.raw`令 $t=a+b-x$，则 $\mathrm{d}t=-\mathrm{d}x$，换限后整理。`,
      rubric: []
    }
  ]
};
