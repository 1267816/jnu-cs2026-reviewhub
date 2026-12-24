/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch3-5',
  name: '习题3-5 函数的极值与最大值最小值',
  questions: [
    {
      id: 'o-ch3-5-q1',
      src: 'ch3-5-q1',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'fill',
      score: 2,
      q: String.raw`函数 $y=2x^3-6x^2-18x+7$ 的极大值为______。`,
      ans: String.raw`$17$`,
      exp: String.raw`求导找驻点与不可导点，用一阶导数变号或二阶导数符号判断极值。`,
      rubric: []
    },
    {
      id: 'o-ch3-5-q7',
      src: 'ch3-5-q7',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'fill',
      score: 2,
      q: String.raw`函数 $y=2x^3-6x^2-18x-7\ (1\leqslant x\leqslant4)$ 在 $[1,4]$ 上的最大值为______。`,
      ans: String.raw`$-29$`,
      exp: String.raw`求导找驻点及不可导点，算各点函数值与端点值并比较。`,
      rubric: []
    },
    {
      id: 'o-ch3-5-q18',
      src: 'ch3-5-q18',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'fill',
      score: 2,
      q: String.raw`制作一个背包的成本为 $40$ 元，售出价为 $x$ 元时售出数 $n=\dfrac{a}{x-40}+b(80-x)$（$a,b>0$），带来最大利润的售出价为______元。`,
      ans: String.raw`$60$`,
      exp: String.raw`写出收入或利润函数，求导找驻点并判断最值。`,
      rubric: []
    }
  ]
};
