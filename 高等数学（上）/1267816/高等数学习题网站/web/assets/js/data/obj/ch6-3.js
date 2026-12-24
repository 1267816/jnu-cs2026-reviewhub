/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch6-3',
  name: '总习题六',
  questions: [
    {
      id: 'o-ch6-3-q2',
      src: 'ch6-3-q2',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'choice',
      score: 3,
      q: String.raw`设在 $[a,b]$ 上 $f(x)>0,\ f'(x)>0,\ f''(x)<0$，记 $A_1=\displaystyle\int_a^b f(x)\mathrm{d}x,\ A_2=f(a)(b-a),\ A_3=\dfrac{1}{2}[f(a)+f(b)](b-a)$，则（　）。`,
      opts: [String.raw`$A_1<A_2<A_3$`, String.raw`$A_2<A_1<A_3$`, String.raw`$A_3<A_1<A_2$`, String.raw`$A_2<A_3<A_1$`],
      ans: 'D',
      exp: String.raw`按物理模型写微元积分并比较各选项。`,
      fig: 'assets/img/fig6-34.png',
      rubric: []
    },
    {
      id: 'o-ch6-3-q3',
      src: 'ch6-3-q3',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      score: 2,
      q: String.raw`一金属棒长 $3\ \mathrm{m}$，离左端 $x\ \mathrm{m}$ 处线密度 $\rho(x)=\dfrac{1}{\sqrt{x+1}}\ \mathrm{kg/m}$，$[0,x]$ 一段质量为全棒一半时 $x=$______。`,
      ans: String.raw`$\dfrac{5}{4}$`,
      exp: String.raw`由线密度积分求质量，或由面积关系列方程求未知曲线。`,
      rubric: []
    },
    {
      id: 'o-ch6-3-q8',
      src: 'ch6-3-q8',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      score: 2,
      q: String.raw`由曲线 $y=x^{\frac32}$、直线 $x=4$ 及 $x$ 轴所围图形绕 $y$ 轴旋转而成的旋转体体积为______。`,
      ans: String.raw`$\dfrac{512}{7}\pi$`,
      exp: String.raw`参数方程用 $V=\pi\int y^2x'\mathrm{d}t$；绕非坐标轴旋转用微元法或换元。`,
      rubric: []
    }
  ]
};
