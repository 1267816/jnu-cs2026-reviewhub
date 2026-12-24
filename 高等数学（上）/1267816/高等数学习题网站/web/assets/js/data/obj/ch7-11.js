/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch7-11',
  name: '总习题七',
  questions: [
    {
      id: 'o-ch7-11-q2',
      src: 'ch7-11-q2',
      point: ['第7章 微分方程', '线性微分方程解的结构'],
      type: 'choice',
      score: 3,
      q: String.raw`设非齐次线性微分方程 $y'+P(x)y=Q(x)$ 有两个不同的解 $y_1(x),y_2(x)$，$C$ 为任意常数，则该方程的通解是（　）。`,
      opts: [String.raw`$C[y_1(x)-y_2(x)]$`, String.raw`$y_1(x)+C[y_1(x)-y_2(x)]$`, String.raw`$C[y_1(x)+y_2(x)]$`, String.raw`$y_1(x)+C[y_1(x)+y_2(x)]$`],
      ans: 'B',
      exp: String.raw`利用非齐次解与齐次解的关系：两解之差为齐次解，非齐次通解为特解加齐次通解。`,
      rubric: []
    }
  ]
};
