/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch5-6',
  name: '总习题五',
  questions: [
    {
      id: 'o-ch5-6-q2',
      src: 'ch5-6-q2',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'choice',
      score: 3,
      q: String.raw`设 $F(x)$ 是连续函数 $f(x)$ 的一个原函数，则必有（　）。`,
      opts: [String.raw`$F(x)$ 是偶函数 $\Longleftrightarrow$ $f(x)$ 是奇函数`, String.raw`$F(x)$ 是奇函数 $\Longleftrightarrow$ $f(x)$ 是偶函数`, String.raw`$F(x)$ 是周期函数 $\Longleftrightarrow$ $f(x)$ 是周期函数`, String.raw`$F(x)$ 是单调函数 $\Longleftrightarrow$ $f(x)$ 是单调函数`],
      ans: 'A',
      exp: String.raw`回顾可积的充分条件（连续、有界且只有有限个间断点）与定积分的几何意义。`,
      rubric: []
    },
    {
      id: 'o-ch5-6-q6',
      src: 'ch5-6-q6',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：作代换 $u=\dfrac{1}{x}$ 可得 $\displaystyle\int_{-1}^1\frac{\mathrm{d}x}{1+x^2}=-\left[-\arctan\frac{1}{x}\right]_{-1}^1=-\dfrac{\pi}{2}$。`,
      ans: false,
      exp: String.raw`检查换元时是否同时换上下限、被积函数是否连续、是否忽略绝对值。`,
      rubric: []
    }
  ]
};
