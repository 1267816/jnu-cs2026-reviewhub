/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch3-1',
  name: '习题3-1 微分中值定理',
  questions: [
    {
      id: 'o-ch3-1-q1',
      src: 'ch3-1-q1',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'choice',
      score: 2,
      q: String.raw`对 $f(x)=\ln\sin x$ 在 $\left[\dfrac{\pi}{6},\dfrac{5\pi}{6}\right]$ 上应用罗尔定理，满足 $f'(\xi)=0$ 的 $\xi=$______。`,
      opts: [String.raw`$\cot t$`, String.raw`$(2,4)$`, String.raw`$-29$`, String.raw`$\dfrac{\pi}{2}$`],
      ans: 'D',
      exp: String.raw`分别验证连续、可导与端点值条件，再按定理结论求出对应的点。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q11-s1',
      src: 'ch3-1-q11',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`证明下列不等式：
$|\arctan a-\arctan b|\leqslant|a-b|$
______`,
      ans: String.raw`当 $a=b$ 时，显然成立. 当 $a\neq b$ 时，取函数 $f(x)=\arctan x,f(x)$ 在 $[a,b]$ 或 $[b,a]$ 上连续，在 $(a,b)$ 或 $(b,a)$ 内可导，由拉格朗日中值定理知，至少存在一点 $\xi\in(a,b)$ 或 $(b,a)$，使
$$f(a)-f(b)=f'(\xi)(a-b),$$
即 $\arctan a-\arctan b=\dfrac{1}{1+\xi^2}(a-b)$，故
$$|\arctan a-\arctan b|=\frac{1}{1+\xi^2}|a-b|\leqslant|a-b|.$$`,
      exp: String.raw`分别对 $\sin x$、$e^x$ 用拉格朗日中值定理并放缩。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q11-s2',
      src: 'ch3-1-q11',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 5,
      q: String.raw`证明下列不等式：
当 $x>1$ 时，$\mathrm{e}^x>\mathrm{e}x$
（　）`,
      opts: [String.raw`$\mathrm{e}^x>x\cdot\mathrm{e}$`, String.raw`$\left[\dfrac{1}{2},1\right]$`, String.raw`$[-1,3]$`, String.raw`$[2,+\infty)$`],
      ans: 'A',
      exp: String.raw`分别对 $\sin x$、$e^x$ 用拉格朗日中值定理并放缩。`,
      rubric: []
    }
  ]
};
