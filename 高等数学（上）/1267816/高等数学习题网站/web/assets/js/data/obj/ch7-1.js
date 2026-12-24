/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch7-1',
  name: '习题7-1 微分方程的基本概念',
  questions: [
    {
      id: 'o-ch7-1-q2',
      src: 'ch7-1-q2',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：$y=x^2\mathrm{e}^x$ 是微分方程 $y''-2y'+y=0$ 的解。`,
      ans: false,
      exp: String.raw`求所需阶数的导数代入方程左右两边化简验证。`,
      rubric: []
    },
    {
      id: 'o-ch7-1-q6',
      src: 'ch7-1-q6',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`某种气体的压强 $p$ 对温度 $T$ 的变化率与压强成正比、与温度的平方成反比（比例系数 $k$），用微分方程表示为______。`,
      ans: String.raw`$\dfrac{\mathrm{d}p}{\mathrm{d}T}=k\dfrac{p}{T^2}$`,
      exp: String.raw`把切线斜率、法线条件或变化率翻译成 $y'$ 的等式，注意符号与坐标。`,
      rubric: []
    }
  ]
};
