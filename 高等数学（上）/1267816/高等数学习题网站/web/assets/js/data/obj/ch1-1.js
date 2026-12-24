/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch1-1',
  name: '习题 1-1 映射与函数',
  questions: [
    {
      id: 'o-ch1-1-q2',
      src: 'ch1-1-q2',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 3,
      q: String.raw`下列各组函数中，$f(x)$ 与 $g(x)$ 相同的是（　）。`,
      opts: [String.raw`$f(x)=\lg x^2,\ g(x)=2\lg x$`, String.raw`$f(x)=x,\ g(x)=\sqrt{x^2}$`, String.raw`$f(x)=\sqrt[3]{x^4-x^3},\ g(x)=x\sqrt[3]{x-1}$`, String.raw`$f(x)=1,\ g(x)=\sec^2x-\tan^2x$`],
      ans: 'C',
      exp: String.raw`两个函数相同，当且仅当定义域相同且对应法则相同；定义域优先判断。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q7',
      src: 'ch1-1-q7',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 3,
      q: String.raw`下列函数中为奇函数的是（　）。`,
      opts: [String.raw`$y=x^2(1-x^2)$`, String.raw`$y=3x^2-x^3$`, String.raw`$y=\dfrac{1-x^2}{1+x^2}$`, String.raw`$y=x(x-1)(x+1)$`],
      ans: 'D',
      exp: String.raw`定义域都是关于原点对称的区间，直接计算 $f(-x)$ 并与 $f(x)$、$-f(x)$ 比较。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q8',
      src: 'ch1-1-q8',
      point: ['第1章 函数与极限', '函数'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：函数 $y=x\cos x$ 是周期函数。`,
      ans: false,
      exp: String.raw`$\cos(\omega x+\varphi)$、$\sin(\omega x+\varphi)$ 的周期为 $\dfrac{2\pi}{|\omega|}$；$x\cos x$ 的振幅随 $x$ 变化，不可能周期重复。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q11',
      src: 'ch1-1-q11',
      point: ['第1章 函数与极限', '函数'],
      type: 'fill',
      score: 2,
      q: String.raw`由 $y=u^2,\ u=\sin x$ 构成复合函数，则当 $x=\dfrac{\pi}{3}$ 时函数值为______。`,
      ans: String.raw`$\dfrac{3}{4}$`,
      exp: String.raw`把中间变量代入外层函数得到复合函数，再代入 $x_1,x_2$。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q12',
      src: 'ch1-1-q12',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 3,
      q: String.raw`设 $f(x)$ 的定义域为 $[0,1]$，则 $f(x^2)$ 的定义域是（　）。`,
      opts: [String.raw`$[-1,1]$`, String.raw`$[0,1]$`, String.raw`$[0,+\infty)$`, String.raw`$[-1,0]$`],
      ans: 'A',
      exp: String.raw`把内层函数整体看成 $f$ 的自变量，令其落在 $[0,1]$ 内解不等式；第(4)题取两个区间的交集，需按 $a$ 与 $\dfrac{1}{2}$ 的大小分类。`,
      rubric: []
    }
  ]
};
