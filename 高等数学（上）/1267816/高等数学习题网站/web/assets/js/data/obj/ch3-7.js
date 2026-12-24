/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch3-7',
  name: '习题3-7 曲率',
  questions: [
    {
      id: 'o-ch3-7-q1',
      src: 'ch3-7-q1',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'choice',
      score: 2,
      q: String.raw`椭圆 $4x^2+y^2=4$ 在点 $(0,2)$ 处的曲率为（　）。`,
      opts: [String.raw`$2$`, String.raw`$1$`, String.raw`$\dfrac{1}{2}$`, String.raw`$4$`],
      ans: 'A',
      exp: String.raw`用 $K=\dfrac{|y''|}{(1+y'^2)^{3/2}}$ 或参数式公式，再取倒数得曲率半径。`,
      rubric: []
    },
    {
      id: 'o-ch3-7-q3',
      src: 'ch3-7-q3',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'choice',
      score: 2,
      q: String.raw`抛物线 $y=x^2-4x+3$ 在其顶点处的曲率为______。`,
      opts: [String.raw`$2$`, String.raw`$0$`, String.raw`$1$`, String.raw`$-1$`],
      ans: 'A',
      exp: String.raw`用 $K=\dfrac{|y''|}{(1+y'^2)^{3/2}}$ 或参数式公式，再取倒数得曲率半径。`,
      rubric: []
    }
  ]
};
