/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch3-9',
  name: '总习题三',
  questions: [
    {
      id: 'o-ch3-9-q2',
      src: 'ch3-9-q2',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'choice',
      score: 3,
      q: String.raw`设在 $[0,1]$ 上 $f''(x)>0$，则（　）。`,
      opts: [String.raw`$f'(1)>f'(0)>f(1)-f(0)$`, String.raw`$f'(1)>f(1)-f(0)>f'(0)$`, String.raw`$f(1)-f(0)>f'(1)>f'(0)$`, String.raw`$f'(1)>f(0)-f(1)>f'(0)$`],
      ans: 'B',
      exp: String.raw`由 $f''>0$ 知 $f'$ 单调增，再用拉格朗日中值定理比较 $f(1)-f(0)$ 与 $f'(0),f'(1)$。`,
      rubric: []
    },
    {
      id: 'o-ch3-9-q3',
      src: 'ch3-9-q3',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：$f(x)=|x|$ 在 $[-1,1]$ 上连续、在 $(-1,1)$ 内除 $x=0$ 外处处可导，且存在 $\xi\in(-1,1)$ 使 $f(1)-f(-1)=f'(\xi)\cdot2$。`,
      ans: false,
      exp: String.raw`取在分段点不可导的分段函数（如折线），说明不存在满足结论的 $\xi$。`,
      rubric: []
    },
    {
      id: 'o-ch3-9-q4',
      src: 'ch3-9-q4',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'fill',
      score: 2,
      q: String.raw`设 $\lim\limits_{x\to\infty}f'(x)=k$，则 $\lim\limits_{x\to\infty}[f(x+a)-f(x)]=$______。`,
      ans: String.raw`$ka$`,
      exp: String.raw`由 $f'(x)\to k$ 用拉格朗日中值定理或洛必达法则求差商极限 $\lim[f(x+a)-f(x)]$。`,
      rubric: []
    }
  ]
};
