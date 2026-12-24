/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch3-2',
  name: '习题3-2 洛必达法则',
  questions: [
    {
      id: 'o-ch3-2-q1',
      src: 'ch3-2-q1',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'fill',
      score: 2,
      q: String.raw`$\lim\limits_{x\to0}\dfrac{\ln(1+x)}{x}=$______。`,
      ans: String.raw`$1$`,
      exp: String.raw`先判断是否为 $\dfrac00$ 或 $\dfrac\infty\infty$ 型，分子分母分别求导后化简，必要时连续使用。`,
      rubric: []
    }
  ]
};
