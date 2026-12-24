/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch5-6',
  name: '总习题五',
  questions: [
    {
      id: 'o-ch5-6-q2',
      src: 'ch5-6-q2',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'choice',
      score: 3,
      q: String.raw`设 $F(x)$ 是连续函数 $f(x)$ 的一个原函数，则必有（　）。`,
      opts: [String.raw`$F(x)$ 是偶函数 $\Longleftrightarrow$ $f(x)$ 是奇函数`, String.raw`$F(x)$ 是奇函数 $\Longleftrightarrow$ $f(x)$ 是偶函数`, String.raw`$F(x)$ 是周期函数 $\Longleftrightarrow$ $f(x)$ 是周期函数`, String.raw`$F(x)$ 是单调函数 $\Longleftrightarrow$ $f(x)$ 是单调函数`],
      ans: 'A',
      exp: String.raw`回顾可积的充分条件（连续、有界且只有有限个间断点）与定积分的几何意义。`,
      rubric: []
    },
    {
      id: 'o-ch5-6-q3-s1',
      src: 'ch5-6-q3',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`回答下列问题：
设函数 $f(x)$ 及 $g(x)$ 在区间 $[a,b]$ 上连续，且 $f(x)\geqslant g(x)$，则 $\displaystyle\int_a^b[f(x)-g(x)]\mathrm{d}x$ 在几何上表示什么？
______`,
      ans: String.raw`$\displaystyle\int_a^b[f(x)-g(x)]\mathrm{d}x$ 表示由曲线 $y=f(x),y=g(x)$ 以及直线 $x=a$，$x=b$ 所围成的图形的面积.`,
      exp: String.raw`回顾可积的充分条件（连续、有界且只有有限个间断点）与定积分的几何意义。`,
      rubric: []
    },
    {
      id: 'o-ch5-6-q3-s2',
      src: 'ch5-6-q3',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`回答下列问题：
设函数 $f(x)$ 在区间 $[a,b]$ 上连续，且 $f(x)\geqslant0$，则 $\displaystyle\int_a^b\pi f^2(x)\mathrm{d}x$ 在几何上表示什么？
______`,
      ans: String.raw`$\displaystyle\int_a^b\pi f^2(x)\mathrm{d}x$ 表示 $xOy$ 面上，由曲线 $y=f(x),x=a,x=b$ 以及 $x$ 轴所围成的图形绕 $x$ 轴旋转一周而得到的旋转体的体积.`,
      exp: String.raw`回顾可积的充分条件（连续、有界且只有有限个间断点）与定积分的几何意义。`,
      rubric: []
    },
    {
      id: 'o-ch5-6-q3-s3',
      src: 'ch5-6-q3',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`回答下列问题：
如果在时刻 $t$ 以 $\varphi(t)$ 的流量（单位时间内流过的流体的体积或质量）向一水池注水，那么 $\displaystyle\int_{t_1}^{t_2}\varphi(t)\mathrm{d}t$ 表示什么？
______`,
      ans: String.raw`$\displaystyle\int_{t_1}^{t_2}\varphi(t)\mathrm{d}t$ 表示在时间段 $[t_1,t_2]$ 内向水池注入的水的总量.`,
      exp: String.raw`回顾可积的充分条件（连续、有界且只有有限个间断点）与定积分的几何意义。`,
      rubric: []
    },
    {
      id: 'o-ch5-6-q3-s4',
      src: 'ch5-6-q3',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`回答下列问题：
如果某国人口增长的速率为 $u(t)$，那么 $\displaystyle\int_{T_1}^{T_2}u(t)\mathrm{d}t$ 表示什么？
______`,
      ans: String.raw`$\displaystyle\int_{T_1}^{T_2}u(t)\mathrm{d}t$ 表示该国在 $[T_1,T_2]$ 时间段内增加的人口总量.`,
      exp: String.raw`回顾可积的充分条件（连续、有界且只有有限个间断点）与定积分的几何意义。`,
      rubric: []
    },
    {
      id: 'o-ch5-6-q3-s5',
      src: 'ch5-6-q3',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`回答下列问题：
如果一公司经营某种产品的边际利润函数为 $P'(x)$，那么 $\displaystyle\int_{1000}^{2000}P'(x)\mathrm{d}x$ 表示什么？
______`,
      ans: String.raw`$\displaystyle\int_{1000}^{2000}P'(x)\mathrm{d}x$ 表示从经营第 1 000 个产品起一直到第 2 000 个产品的利润总量.`,
      exp: String.raw`回顾可积的充分条件（连续、有界且只有有限个间断点）与定积分的几何意义。`,
      rubric: []
    },
    {
      id: 'o-ch5-6-q6',
      src: 'ch5-6-q6',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：作代换 $u=\dfrac{1}{x}$ 可得 $\displaystyle\int_{-1}^1\frac{\mathrm{d}x}{1+x^2}=-\left[-\arctan\frac{1}{x}\right]_{-1}^1=-\dfrac{\pi}{2}$。`,
      ans: false,
      exp: String.raw`检查换元时是否同时换上下限、被积函数是否连续、是否忽略绝对值。`,
      rubric: []
    },
    {
      id: 'o-ch5-6-q9-s1',
      src: 'ch5-6-q9',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`设 $f(x),g(x)$ 在区间 $[a,b]$ 上均连续，证明：
$\left(\displaystyle\int_a^bf(x)g(x)\mathrm{d}x\right)^2\leqslant\displaystyle\int_a^bf^2(x)\mathrm{d}x\cdot\int_a^bg^2(x)\mathrm{d}x$（柯西—施瓦茨不等式）
______`,
      ans: String.raw`对任意实数 $\lambda$，有 $\displaystyle\int_a^b[f(x)+\lambda g(x)]^2\mathrm{d}x\geqslant0$，即
$$\int_a^b f^2(x)\mathrm{d}x+2\lambda\int_a^b f(x)g(x)\mathrm{d}x+\lambda^2\int_a^b g^2(x)\mathrm{d}x\geqslant0,$$
上式左边是一个关于 $\lambda$ 的二次三项式，它非负的条件是其系数判别式非正，即有
$$4\left(\int_a^b f(x)g(x)\mathrm{d}x\right)^2-4\int_a^b f^2(x)\mathrm{d}x\cdot\int_a^b g^2(x)\mathrm{d}x\leqslant0,$$
从而本题得证.`,
      exp: String.raw`利用 $\int_a^b(f-tg)^2\mathrm{d}x\ge0$ 或对 $f\cdot\dfrac1f$ 用柯西不等式。`,
      rubric: []
    },
    {
      id: 'o-ch5-6-q9-s2',
      src: 'ch5-6-q9',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`设 $f(x),g(x)$ 在区间 $[a,b]$ 上均连续，证明：
$\left(\displaystyle\int_a^b[f(x)+g(x)]^2\mathrm{d}x\right)^{\frac{1}{2}}\leqslant\left(\displaystyle\int_a^bf^2(x)\mathrm{d}x\right)^{\frac{1}{2}}+\left(\displaystyle\int_a^bg^2(x)\mathrm{d}x\right)^{\frac{1}{2}}$（闵可夫斯基不等式）.
______`,
      ans: String.raw`$\displaystyle\int_a^b[f(x)+g(x)]^2\mathrm{d}x=\int_a^b[f^2(x)+2f(x)g(x)+g^2(x)]\mathrm{d}x$
$$=\int_a^b f^2(x)\mathrm{d}x+2\int_a^b f(x)g(x)\mathrm{d}x+\int_a^b g^2(x)\mathrm{d}x$$
$$\leqslant\int_a^b f^2(x)\mathrm{d}x+2\left(\int_a^b f^2(x)\mathrm{d}x\int_a^b g^2(x)\mathrm{d}x\right)^{\frac12}+\int_a^b g^2(x)\mathrm{d}x$$
$$=\left[\left(\int_a^b f^2(x)\mathrm{d}x\right)^{\frac12}+\left(\int_a^b g^2(x)\mathrm{d}x\right)^{\frac12}\right]^2,$$
从而本题得证.`,
      exp: String.raw`利用 $\int_a^b(f-tg)^2\mathrm{d}x\ge0$ 或对 $f\cdot\dfrac1f$ 用柯西不等式。`,
      rubric: []
    },
    {
      id: 'o-ch5-6-q13-s1',
      src: 'ch5-6-q13',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`设 $f(x)$ 在区间 $[a,b]$ 上连续，且 $f(x)>0$，
$$F(x)=\int_a^xf(t)\mathrm{d}t+\int_b^x\frac{\mathrm{d}t}{f(t)},\ x\in[a,b].$$
证明：
$F'(x)\geqslant2$
______`,
      ans: String.raw`$F'(x)\geqslant2$；(2) 方程 $F(x)=0$ 在区间 $(a,b)$ 内有且仅有一个根.
证　(1) $F'(x)=f(x)+\dfrac{1}{f(x)}\geqslant2\sqrt{f(x)\cdot\dfrac{1}{f(x)}}=2$.`,
      exp: String.raw`求导判断 $F'(x)$ 符号与单调性，结合端点值判断根的个数。`,
      rubric: []
    },
    {
      id: 'o-ch5-6-q13-s2',
      src: 'ch5-6-q13',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`设 $f(x)$ 在区间 $[a,b]$ 上连续，且 $f(x)>0$，
$$F(x)=\int_a^xf(t)\mathrm{d}t+\int_b^x\frac{\mathrm{d}t}{f(t)},\ x\in[a,b].$$
证明：
方程 $F(x)=0$ 在区间 $(a,b)$ 内有且仅有一个根.
______`,
      ans: String.raw`$F(a)=\displaystyle\int_b^a\frac{\mathrm{d}t}{f(t)}=-\int_a^b\frac{\mathrm{d}t}{f(t)}<0,F(b)=\int_a^bf(t)\mathrm{d}t>0$，由闭区间上连续函数性质可知 $F(x)$ 在区间 $(a,b)$ 内必有零点，根据(1)可知函数 $F(x)$ 在区间 $[a,b]$ 上单调增加，从而零点唯一，即方程 $F(x)=0$ 在区间 $(a,b)$ 内有且仅有一个根.`,
      exp: String.raw`求导判断 $F'(x)$ 符号与单调性，结合端点值判断根的个数。`,
      rubric: []
    }
  ]
};
