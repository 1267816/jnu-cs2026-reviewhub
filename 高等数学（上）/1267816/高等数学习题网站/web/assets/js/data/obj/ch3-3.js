/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch3-3',
  name: '习题3-3 泰勒公式',
  questions: [
    {
      id: 'o-ch3-3-q6',
      src: 'ch3-3-q6',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'choice',
      score: 3,
      q: String.raw`$f(x)=\tan x$ 带佩亚诺余项的 3 阶麦克劳林公式为（　）。`,
      opts: [String.raw`$x+\dfrac{x^3}{3}+o(x^3)$`, String.raw`$x-\dfrac{x^3}{3}+o(x^3)$`, String.raw`$x+\dfrac{x^3}{6}+o(x^3)$`, String.raw`$x+x^3+o(x^3)$`],
      ans: 'A',
      exp: String.raw`用已知展开式运算到 $x^n$ 项，余项写 $o(x^n)$。`,
      rubric: []
    }
  ]
};
