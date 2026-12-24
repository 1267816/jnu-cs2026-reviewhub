/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch2-2',
  name: '习题2-2 函数的求导法则',
  questions: [
    {
      id: 'o-ch2-2-q4',
      src: 'ch2-2-q4',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 2,
      q: String.raw`以初速 $v_0$ 竖直上抛的物体，上升高度 $s=v_0t-\dfrac{1}{2}gt^2$，则达到最高点的时刻为______。`,
      ans: String.raw`$\dfrac{v_0}{g}$`,
      exp: String.raw`对位移函数求导得速度，令速度为零求到达最高点的时刻。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q5',
      src: 'ch2-2-q5',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 3,
      q: String.raw`曲线 $y=2\sin x+x^2$ 在 $x=0$ 对应点处的切线方程为（　）。`,
      opts: [String.raw`$2x-y=0$`, String.raw`$x+2y=0$`, String.raw`$y-2x=0$`, String.raw`$x-2y=0$`],
      ans: 'A',
      exp: String.raw`求导得斜率，代入横坐标得切点，写点斜式切线，法线斜率取负倒数。`,
      rubric: []
    }
  ]
};
