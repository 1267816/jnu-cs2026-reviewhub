/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch5-1',
  name: '习题5-1 定积分的概念与性质',
  questions: [
    {
      id: 'o-ch5-1-q9-s1',
      src: 'ch5-1-q9',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'fill',
      score: 5,
      q: String.raw`证明定积分的性质：
$\displaystyle\int_a^b kf(x)\mathrm{d}x=k\int_a^b f(x)\mathrm{d}x$（$k$ 是常数）
______`,
      ans: String.raw`$\displaystyle\int_a^b kf(x)\mathrm{d}x=\lim_{\lambda\to0}\sum_{i=1}^{n}kf(\xi_i)\Delta x_i=k\lim_{\lambda\to0}\sum_{i=1}^{n}f(\xi_i)\Delta x_i=k\int_a^b f(x)\mathrm{d}x$`,
      exp: String.raw`用定积分定义（黎曼和）或几何意义证明，常数因子可提出。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q9-s2',
      src: 'ch5-1-q9',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'fill',
      score: 5,
      q: String.raw`证明定积分的性质：
$\displaystyle\int_a^b 1\cdot\mathrm{d}x=\int_a^b\mathrm{d}x=b-a$.
______`,
      ans: String.raw`$\displaystyle\int_a^b 1\cdot\mathrm{d}x=\lim_{\lambda\to0}\sum_{i=1}^{n}\Delta x_i=\lim_{\lambda\to0}(b-a)=b-a$`,
      exp: String.raw`用定积分定义（黎曼和）或几何意义证明，常数因子可提出。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q12-s1',
      src: 'ch5-1-q12',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`设 $f(x)$ 及 $g(x)$ 在 $[a,b]$ 上连续，证明：
若在 $[a,b]$ 上 $f(x)\geqslant 0$，且 $f(x)\not\equiv 0$，则 $\displaystyle\int_a^b f(x)\mathrm{d}x>0$
______`,
      ans: String.raw`根据条件必定存在 $x_0\in[a,b]$，使得 $f(x_0)>0$. 由函数 $f(x)$ 在 $x_0$ 连续可知，存在 $a\le\alpha<\beta\le b$，使得当 $x\in[\alpha,\beta]$ 时 $f(x)\ge\dfrac{f(x_0)}{2}$. 因此有
$$\int_a^b f(x)\mathrm{d}x=\int_a^\alpha f(x)\mathrm{d}x+\int_\alpha^\beta f(x)\mathrm{d}x+\int_\beta^b f(x)\mathrm{d}x,$$
由定积分性质得到：
$$\int_a^\alpha f(x)\mathrm{d}x\ge0,\quad \int_\alpha^\beta f(x)\mathrm{d}x\ge\int_\alpha^\beta\frac{f(x_0)}{2}\mathrm{d}x=\frac{\beta-\alpha}{2}f(x_0)>0,\quad \int_\beta^b f(x)\mathrm{d}x\ge0,$$
故得到结论 $\displaystyle\int_a^b f(x)\mathrm{d}x>0$.`,
      exp: String.raw`构造非负函数的积分（如 $(tf(x)-1)^2$ 或差函数）证明不等式。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q12-s2',
      src: 'ch5-1-q12',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`设 $f(x)$ 及 $g(x)$ 在 $[a,b]$ 上连续，证明：
若在 $[a,b]$ 上 $f(x)\geqslant 0$，且 $\displaystyle\int_a^b f(x)\mathrm{d}x=0$，则在 $[a,b]$ 上 $f(x)\equiv 0$
______`,
      ans: String.raw`用反证法. 如果 $f(x)\neq0$，则由 (1) 得到 $\displaystyle\int_a^b f(x)\mathrm{d}x>0$，与假设条件矛盾，因此结论成立.`,
      exp: String.raw`构造非负函数的积分（如 $(tf(x)-1)^2$ 或差函数）证明不等式。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q12-s3',
      src: 'ch5-1-q12',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`设 $f(x)$ 及 $g(x)$ 在 $[a,b]$ 上连续，证明：
若在 $[a,b]$ 上 $f(x)\leqslant g(x)$，且 $\displaystyle\int_a^b f(x)\mathrm{d}x=\int_a^b g(x)\mathrm{d}x$，则在 $[a,b]$ 上 $f(x)=g(x)$.
______`,
      ans: String.raw`因为 $h(x)=g(x)-f(x)\ge0$，且
$$\int_a^b h(x)\mathrm{d}x=\int_a^b g(x)\mathrm{d}x-\int_a^b f(x)\mathrm{d}x=0,$$
由 (2) 可得在 $[a,b]$ 上
$$h(x)=0,$$
从而结论成立.`,
      exp: String.raw`构造非负函数的积分（如 $(tf(x)-1)^2$ 或差函数）证明不等式。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q13',
      src: 'ch5-1-q13',
      point: ['第5章 定积分', '定积分概念与性质'],
      type: 'choice',
      score: 3,
      q: String.raw`下列各对定积分中，前者小于后者的是（　）。`,
      opts: [String.raw`$\displaystyle\int_0^1 x^2\mathrm{d}x$ 与 $\displaystyle\int_0^1 x^3\mathrm{d}x$`, String.raw`$\displaystyle\int_1^2 x^2\mathrm{d}x$ 与 $\displaystyle\int_1^2 x^3\mathrm{d}x$`, String.raw`$\displaystyle\int_1^2\ln x\mathrm{d}x$ 与 $\displaystyle\int_1^2(\ln x)^2\mathrm{d}x$`, String.raw`以上都不对`],
      ans: 'B',
      exp: String.raw`比较区间上被积函数的大小，或利用对称性、奇偶性判断。`,
      rubric: []
    }
  ]
};
