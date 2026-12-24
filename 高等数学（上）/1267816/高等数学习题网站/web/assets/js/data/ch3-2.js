/* 高等数学第3章 习题3-2 洛必达法则。（4题）。 */
export default {
  id: 'ch3-2',
  name: '习题3-2 洛必达法则',
  questions: [
    {
      id: 'ch3-2-q1',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则求极限（基本型）'],
      type: 'fill',
      score: 2,
      q: String.raw`$\lim\limits_{x\to0}\dfrac{\ln(1+x)}{x}=$______。`,
      ans: String.raw`$1$`,
      exp: String.raw`先判断是否为 $\dfrac00$ 或 $\dfrac\infty\infty$ 型，分子分母分别求导后化简，必要时连续使用。`,
      rubric: []
    },
    {
      id: 'ch3-2-q2',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则失效情形（振荡）'],
      type: 'calc',
      score: 8,
      q: String.raw`验证极限 $\lim\limits_{x\to\infty}\dfrac{x+\sin x}{x}$ 存在，但不能用洛必达法则得出.`,
      ans: String.raw`由于 $\lim\limits_{x\to\infty}\dfrac{(x+\sin x)'}{(x)'}=\lim\limits_{x\to\infty}\dfrac{1+\cos x}{1}$ 不存在，故不能使用洛必达法则来求此极限，但并不表明此极限不存在，此极限可用以下方法求得：
$$\lim_{x\to\infty}\frac{x+\sin x}{x}=\lim_{x\to\infty}\left(1+\frac{\sin x}{x}\right)=1+0=1.$$`,
      exp: String.raw`用有界量与无穷小之积求原极限；再说明求导后极限不存在，故不能用洛必达法则。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch3-2-q3',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则失效情形（振荡）'],
      type: 'calc',
      score: 8,
      q: String.raw`验证极限 $\lim\limits_{x\to0}\dfrac{x^2\sin\frac{1}{x}}{\sin x}$ 存在，但不能用洛必达法则得出.`,
      ans: String.raw`由于 $\lim\limits_{x\to0}\dfrac{\left(x^2\sin\frac{1}{x}\right)'}{(\sin x)'}=\lim\limits_{x\to0}\dfrac{2x\sin\frac{1}{x}-\cos\frac{1}{x}}{\cos x}$ 不存在，故不能使用洛必达法则来求此极限，但可用以下方法求此极限：
$$\lim_{x\to0}\frac{x^2\sin\frac{1}{x}}{\sin x}=\lim_{x\to0}\left(\frac{x}{\sin x}\cdot x\sin\frac{1}{x}\right)=\lim_{x\to0}\frac{x}{\sin x}\cdot\lim_{x\to0}x\sin\frac{1}{x}=1\cdot0=0.$$`,
      exp: String.raw`用夹逼或有界性先求原极限；说明求导后极限不存在。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch3-2-q4',
      point: ['第3章 微分中值定理与导数的应用', '分段函数的极限与可导性'],
      type: 'calc',
      score: 8,
      q: String.raw`讨论函数
$$f(x)=\begin{cases}\left[\dfrac{(1+x)^{\frac{1}{x}}}{\mathrm{e}}\right]^{\frac{1}{x}},&x>0,\\[6pt]\mathrm{e}^{-\frac{1}{2}},&x\leqslant0\end{cases}$$
在点 $x=0$ 处的连续性.`,
      ans: String.raw`$\lim\limits_{x\to0^+}f(x)=\lim\limits_{x\to0^+}\left[\dfrac{(1+x)^{\frac{1}{x}}}{\mathrm{e}}\right]^{\frac{1}{x}}=\mathrm{e}^{\lim\limits_{x\to0^+}\frac{1}{x}\ln\left[\frac{(1+x)^{\frac{1}{x}}}{\mathrm{e}}\right]}$，
而
$$\lim_{x\to0^+}\frac{1}{x}\left[\frac{1}{x}\ln(1+x)-1\right]=\lim_{x\to0^+}\frac{\ln(1+x)-x}{x^2}=\lim_{x\to0^+}\frac{\frac{1}{1+x}-1}{2x}$$
$$=\lim_{x\to0^+}-\frac{1}{2(1+x)}=-\frac{1}{2},$$
故
$$\lim_{x\to0^+}f(x)=\mathrm{e}^{-\frac{1}{2}},$$
又
$$\lim_{x\to0^-}f(x)=\lim_{x\to0^-}\mathrm{e}^{-\frac{1}{2}}=\mathrm{e}^{-\frac{1}{2}}, f(0)=\mathrm{e}^{-\frac{1}{2}}.$$
因为 $\lim\limits_{x\to0^+}f(x)=\lim\limits_{x\to0^-}f(x)=f(0)$，故函数 $f(x)$ 在 $x=0$ 处连续.`,
      exp: String.raw`分左右两侧求极限，用洛必达或泰勒展开求 $x\to0^+$ 的极限，再讨论 $f'(x)$ 与 $f'(0)$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    }
  ]
};
