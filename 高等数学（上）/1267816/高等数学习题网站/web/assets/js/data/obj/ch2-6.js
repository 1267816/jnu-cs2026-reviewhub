/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch2-6',
  name: '总习题二',
  questions: [
    {
      id: 'o-ch2-6-q1',
      src: 'ch2-6-q1',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 2,
      q: String.raw`$f(x)$ 在点 $x_0$ 可导是 $f(x)$ 在点 $x_0$ 连续的（　）。`,
      opts: [String.raw`充分而不必要条件`, String.raw`必要而不充分条件`, String.raw`充分必要条件`, String.raw`既不充分也不必要条件`],
      ans: 'A',
      exp: String.raw`可导必连续，连续不一定可导；结合具体条件判断充分、必要或充分必要。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q2',
      src: 'ch2-6-q2',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'fill',
      score: 2,
      q: String.raw`设 $f(x)=x(x+1)(x+2)\cdots(x+n)$（$n\geqslant2$），则 $f'(0)=$______。`,
      ans: String.raw`$n!$`,
      exp: String.raw`用乘积求导公式或导数定义，注意含因子 $x$ 时在 $x=0$ 处的值。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q3',
      src: 'ch2-6-q3',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 3,
      q: String.raw`设 $f(x)$ 在 $x=a$ 的某邻域内有定义，则 $f(x)$ 在 $x=a$ 处可导的一个充分条件是（　）。`,
      opts: [String.raw`$\lim\limits_{h\to+\infty}h\left[f\left(a+\dfrac{1}{h}\right)-f(a)\right]$ 存在`, String.raw`$\lim\limits_{h\to0}\dfrac{f(a+2h)-f(a+h)}{h}$ 存在`, String.raw`$\lim\limits_{h\to0}\dfrac{f(a+h)-f(a-h)}{2h}$ 存在`, String.raw`$\lim\limits_{h\to0}\dfrac{f(a)-f(a-h)}{h}$ 存在`],
      ans: 'D',
      exp: String.raw`用导数定义判断哪个极限能推出 $\lim\limits_{h\to0}\dfrac{f(a+h)-f(a)}{h}$ 存在。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q17',
      src: 'ch2-6-q17',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'fill',
      score: 2,
      q: String.raw`利用函数的微分代替函数的增量，$\sqrt[3]{1.02}\approx$______。`,
      ans: String.raw`$1.007$`,
      exp: String.raw`用 $\sqrt[3]{1+x}\approx1+\dfrac{x}{3}$，取 $x=0.02$。`,
      rubric: []
    }
  ]
};
