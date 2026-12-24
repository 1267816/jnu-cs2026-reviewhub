/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch5-2',
  name: '习题5-2 微积分基本公式',
  questions: [
    {
      id: 'o-ch5-2-q2',
      src: 'ch5-2-q2',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'choice',
      score: 2,
      q: String.raw`由 $x=\displaystyle\int_0^t\sin u\mathrm{d}u,\ y=\int_0^t\cos u\mathrm{d}u$ 所确定的函数对 $x$ 的导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=$______。`,
      opts: [String.raw`$\cot t$`, String.raw`$\dfrac{\pi}{2}$`, String.raw`$(2,4)$`, String.raw`$-29$`],
      ans: 'A',
      exp: String.raw`两边对 $x$ 求导：参数式用 $\dfrac{y'_t}{x'_t}$，隐式两边求导解 $y'$。`,
      rubric: []
    },
    {
      id: 'o-ch5-2-q3',
      src: 'ch5-2-q3',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'choice',
      score: 2,
      q: String.raw`由 $\displaystyle\int_0^y \mathrm{e}^t\mathrm{d}t+\int_0^x\cos t\mathrm{d}t=0$ 所确定的隐函数对 $x$ 的导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=$______。`,
      opts: [String.raw`$1.007$`, String.raw`$-\mathrm{e}^{-y}\cos x$`, String.raw`$x(\ln x-1)+C$`, String.raw`$4-\dfrac{1}{x^2}$`],
      ans: 'B',
      exp: String.raw`两边对 $x$ 求导：参数式用 $\dfrac{y'_t}{x'_t}$，隐式两边求导解 $y'$。`,
      rubric: []
    },
    {
      id: 'o-ch5-2-q4',
      src: 'ch5-2-q4',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'choice',
      score: 2,
      q: String.raw`函数 $I(x)=\displaystyle\int_0^x t\mathrm{e}^{-t^2}\mathrm{d}t$ 的极值点 $x=$______。`,
      opts: [String.raw`$1$`, String.raw`$2$`, String.raw`$0$`, String.raw`$-1$`],
      ans: 'C',
      exp: String.raw`求导令 $I'(x)=0$，再讨论导数符号确定极值。`,
      rubric: []
    },
    {
      id: 'o-ch5-2-q15',
      src: 'ch5-2-q15',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'choice',
      score: 2,
      q: String.raw`设 $F(x)=\displaystyle\int_0^x\dfrac{\sin t}{t}\mathrm{d}t$，则 $F'(0)=$______。`,
      opts: [String.raw`$0$`, String.raw`$2$`, String.raw`$-1$`, String.raw`$1$`],
      ans: 'D',
      exp: String.raw`求导把积分关系化为微分方程或判断导数符号，结合初始条件求解或证明。`,
      rubric: []
    }
  ]
};
