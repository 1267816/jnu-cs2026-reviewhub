/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch7-6',
  name: '习题7-6 高阶线性微分方程',
  questions: [
    {
      id: 'o-ch7-6-q1',
      src: 'ch7-6-q1',
      point: ['第7章 微分方程', '线性微分方程解的结构'],
      type: 'choice',
      score: 3,
      q: String.raw`下列函数组在其定义区间内线性相关的是（　）。`,
      opts: [String.raw`$x,\ x^2$`, String.raw`$x,\ 2x$`, String.raw`$\mathrm{e}^{-x},\ \mathrm{e}^{x}$`, String.raw`$\cos 2x,\ \sin 2x$`],
      ans: 'B',
      exp: String.raw`计算朗斯基行列式 $W$，恒不为零则线性无关；恒为零时需进一步讨论。`,
      rubric: []
    }
  ]
};
