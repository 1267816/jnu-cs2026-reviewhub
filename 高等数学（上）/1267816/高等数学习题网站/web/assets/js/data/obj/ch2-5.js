/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch2-5',
  name: '习题2-5 函数的微分',
  questions: [
    {
      id: 'o-ch2-5-q4',
      src: 'ch2-5-q4',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'choice',
      score: 3,
      q: String.raw`使 $\mathrm{d}(\quad)=3x\mathrm{d}x$ 成立的是（　）。`,
      opts: [String.raw`$\dfrac{3}{2}x^2+C$`, String.raw`$3x^2+C$`, String.raw`$x^2+C$`, String.raw`$\dfrac{3}{2}x+C$`],
      ans: 'A',
      exp: String.raw`把 $\mathrm{d}(\cdot)$ 内的函数求导与左边比较系数，凑成 $f'(x)\mathrm{d}x=\mathrm{d}f(x)$。`,
      rubric: []
    }
  ]
};
