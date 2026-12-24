/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch2-3',
  name: '习题2-3 高阶导数',
  questions: [
    {
      id: 'o-ch2-3-q1',
      src: 'ch2-3-q1',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 2,
      q: String.raw`设 $y=2x^2+\ln x$，则 $y''=$______。`,
      ans: String.raw`$4-\dfrac{1}{x^2}$`,
      exp: String.raw`先求一阶导数，再对结果求导，注意乘积、指数、三角函数的导数符号。`,
      rubric: []
    },
    {
      id: 'o-ch2-3-q2',
      src: 'ch2-3-q2',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 2,
      q: String.raw`设 $f(x)=(x+10)^6$，则 $f'''(2)=$______。`,
      ans: String.raw`$207360$`,
      exp: String.raw`逐次求导到三阶，再代入 $x=2$。`,
      rubric: []
    },
    {
      id: 'o-ch2-3-q7',
      src: 'ch2-3-q7',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 3,
      q: String.raw`质点沿 $x$ 轴运动的速度为 $\dfrac{\mathrm{d}x}{\mathrm{d}t}=f(x)$，则其加速度为（　）。`,
      opts: [String.raw`$f'(x)f(x)$`, String.raw`$f'(x)$`, String.raw`$f(x)$`, String.raw`$f''(x)f(x)$`],
      ans: 'A',
      exp: String.raw`由 $v=\dfrac{\mathrm{d}x}{\mathrm{d}t}=f(x)$，用链式法则 $a=\dfrac{\mathrm{d}v}{\mathrm{d}x}\cdot\dfrac{\mathrm{d}x}{\mathrm{d}t}$。`,
      rubric: []
    }
  ]
};
