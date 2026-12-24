/* 高等数学第3章 习题3-2 洛必达法则。（4题）。 */
export default {
  id: 'ch3-2',
  name: '习题3-2 洛必达法则',
  questions: [
    {
      id: 'ch3-2-q1',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则求极限（基本型）'],
      type: 'calc',
      score: 10,
      q: String.raw`用洛必达法则求下列极限：
(1) $\lim\limits_{x\to0}\dfrac{\ln(1+x)}{x}$；
(2) $\lim\limits_{x\to0}\dfrac{\mathrm{e}^x-\mathrm{e}^{-x}}{\sin x}$；
(3) $\lim\limits_{x\to0}\dfrac{\tan x-x}{x-\sin x}$；
(4) $\lim\limits_{x\to\pi}\dfrac{\sin 3x}{\tan 5x}$；
(5) $\lim\limits_{x\to\frac{\pi}{2}}\dfrac{\ln\sin x}{(\pi-2x)^2}$；
(6) $\lim\limits_{x\to a}\dfrac{x^m-a^m}{x^n-a^n}$（$a\neq0$）；
(7) $\lim\limits_{x\to0^+}\dfrac{\ln\tan 7x}{\ln\tan 2x}$；
(8) $\lim\limits_{x\to\frac{\pi}{2}}\dfrac{\tan x}{\tan 3x}$；
(9) $\lim\limits_{x\to+\infty}\dfrac{\ln\left(1+\frac{1}{x}\right)}{\operatorname{arccot} x}$；
(10) $\lim\limits_{x\to0}\dfrac{\ln(1+x^2)}{\sec x-\cos x}$；
(11) $\lim\limits_{x\to0}x\cot 2x$；
(12) $\lim\limits_{x\to0}x^2\mathrm{e}^{1/x^2}$；
(13) $\lim\limits_{x\to1}\left(\dfrac{2}{x^2-1}-\dfrac{1}{x-1}\right)$；
(14) $\lim\limits_{x\to\infty}\left(1+\dfrac{a}{x}\right)^x$；
(15) $\lim\limits_{x\to0^+}x^{\sin x}$；
(16) $\lim\limits_{x\to0^+}\left(\dfrac{1}{x}\right)^{\tan x}$.`,
      ans: String.raw`(1) $\lim\limits_{x\to0}\dfrac{\ln(1+x)}{x}=\lim\limits_{x\to0}\dfrac{\frac{1}{1+x}}{1}=1$.
(2) $\lim\limits_{x\to0}\dfrac{\mathrm{e}^x-\mathrm{e}^{-x}}{\sin x}=\lim\limits_{x\to0}\dfrac{\mathrm{e}^x+\mathrm{e}^{-x}}{\cos x}=\dfrac{2}{1}=2$.
(3) $\lim\limits_{x\to0}\dfrac{\tan x-x}{x-\sin x}=\lim\limits_{x\to0}\dfrac{\sec^2 x-1}{1-\cos x}=\lim\limits_{x\to0}\dfrac{\tan^2 x}{1-\cos x}=\lim\limits_{x\to0}\dfrac{x^2}{\frac{1}{2}x^2}=2$.
(4) $\lim\limits_{x\to\pi}\dfrac{\sin 3x}{\tan 5x}=\lim\limits_{x\to\pi}\dfrac{3\cos 3x}{5\sec^2 5x}=-\dfrac{3}{5}$.
(5) $\lim\limits_{x\to\frac{\pi}{2}}\dfrac{\ln\sin x}{(\pi-2x)^2}=\lim\limits_{x\to\frac{\pi}{2}}\dfrac{\frac{1}{\sin x}\cos x}{2(\pi-2x)\cdot(-2)}=-\lim\limits_{x\to\frac{\pi}{2}}\dfrac{\cot x}{4(\pi-2x)}$
$$=-\lim_{x\to\frac{\pi}{2}}\frac{-\csc^2 x}{-8}=-\frac{1}{8}.$$
(6) $\lim\limits_{x\to a}\dfrac{x^m-a^m}{x^n-a^n}=\lim\limits_{x\to a}\dfrac{mx^{m-1}}{nx^{n-1}}=\dfrac{m}{n}a^{m-n}\ (a\neq0)$.
(7) $\lim\limits_{x\to0^+}\dfrac{\ln\tan 7x}{\ln\tan 2x}=\lim\limits_{x\to0^+}\dfrac{\frac{1}{\tan 7x}\cdot\sec^2 7x\cdot 7}{\frac{1}{\tan 2x}\sec^2 2x\cdot 2}=\lim\limits_{x\to0^+}\dfrac{\tan 2x}{\tan 7x}\cdot\dfrac{\sec^2 7x}{\sec^2 2x}\cdot\dfrac{7}{2}$
$$=\lim_{x\to0^+}\frac{2x}{7x}\cdot\frac{\sec^2 7x}{\sec^2 2x}\cdot\frac{7}{2}=1.$$
(8) $\lim\limits_{x\to\frac{\pi}{2}}\dfrac{\tan x}{\tan 3x}=\lim\limits_{x\to\frac{\pi}{2}}\dfrac{\sec^2 x}{3\sec^2 3x}=\lim\limits_{x\to\frac{\pi}{2}}\dfrac{\cos^2 3x}{3\cos^2 x}=\lim\limits_{x\to\frac{\pi}{2}}\dfrac{-6\cos 3x\sin 3x}{-6\cos x\sin x}$
$$=-\lim_{x\to\frac{\pi}{2}}\frac{\cos 3x}{\cos x}=\lim_{x\to\frac{\pi}{2}}\frac{-3\sin 3x}{\sin x}=3.$$
(9) $\lim\limits_{x\to+\infty}\dfrac{\ln\left(1+\frac{1}{x}\right)}{\operatorname{arccot} x}=\lim\limits_{x\to+\infty}\dfrac{\frac{1}{1+\frac{1}{x}}\left(-\frac{1}{x^2}\right)}{-\frac{1}{1+x^2}}=\lim\limits_{x\to+\infty}\dfrac{1+x^2}{x+x^2}=\lim\limits_{x\to+\infty}\dfrac{\frac{1}{x^2}+1}{\frac{1}{x}+1}=1$.
(10) $\lim\limits_{x\to0}\dfrac{\ln(1+x^2)}{\sec x-\cos x}=\lim\limits_{x\to0}\dfrac{\frac{2x}{1+x^2}}{\sec x\tan x+\sin x}$
$$=\lim_{x\to0}\frac{x}{\sin x}\cdot\frac{\cos^2 x}{1+\cos^2 x}\cdot\frac{2}{1+x^2}=1.$$
(11) $\lim\limits_{x\to0}x\cot 2x=\lim\limits_{x\to0}\dfrac{x}{\tan 2x}=\lim\limits_{x\to0}\dfrac{1}{2\sec^2 2x}=\dfrac{1}{2}$.
(12) $\lim\limits_{x\to0}x^2\mathrm{e}^{1/x^2}=\lim\limits_{x\to0}\dfrac{\mathrm{e}^{1/x^2}}{\frac{1}{x^2}}=\lim\limits_{x\to0}\dfrac{\mathrm{e}^{1/x^2}\left(\frac{1}{x^2}\right)'}{\left(\frac{1}{x^2}\right)'}=\lim\limits_{x\to0}\mathrm{e}^{1/x^2}=+\infty$.
(13) $\lim\limits_{x\to1}\left(\dfrac{2}{x^2-1}-\dfrac{1}{x-1}\right)=\lim\limits_{x\to1}\dfrac{-x+1}{x^2-1}=\lim\limits_{x\to1}\dfrac{-1}{2x}=-\dfrac{1}{2}$.
(14) $\lim\limits_{x\to\infty}\left(1+\dfrac{a}{x}\right)^x=\mathrm{e}^{\lim\limits_{x\to\infty}x\ln\left(1+\frac{a}{x}\right)}$，而
$$\lim_{x\to\infty}x\ln\left(1+\frac{a}{x}\right)=\lim_{x\to\infty}\frac{\ln\left(1+\frac{a}{x}\right)}{\frac{1}{x}}=\lim_{x\to\infty}\frac{\frac{1}{1+\frac{a}{x}}\cdot\left(-\frac{a}{x^2}\right)}{-\frac{1}{x^2}}=\lim_{x\to\infty}\frac{a}{1+\frac{a}{x}}=a,$$
故 $\lim\limits_{x\to\infty}\left(1+\dfrac{a}{x}\right)^x=\mathrm{e}^a$.
(15) $\lim\limits_{x\to0^+}x^{\sin x}=\mathrm{e}^{\lim\limits_{x\to0^+}\sin x\ln x}$，而
$$\lim_{x\to0^+}\sin x\ln x=\lim_{x\to0^+}\frac{\sin x}{x}\cdot\frac{\ln x}{\frac{1}{x}}=\lim_{x\to0^+}\frac{\frac{1}{x}}{-\frac{1}{x^2}}=\lim_{x\to0^+}(-x)=0,$$
故 $\lim\limits_{x\to0^+}x^{\sin x}=\mathrm{e}^0=1$.
(16) $\lim\limits_{x\to0^+}\left(\dfrac{1}{x}\right)^{\tan x}=\mathrm{e}^{\lim\limits_{x\to0^+}\tan x\ln\frac{1}{x}}=\mathrm{e}^{\lim\limits_{x\to0^+}\frac{\tan x}{x}\cdot(-\ln x)}=\mathrm{e}^{\lim\limits_{x\to0^+}\frac{-\frac{1}{x}}{-\frac{1}{x^2}}}=\mathrm{e}^{\lim\limits_{x\to0^+}x}=\mathrm{e}^0=1$.
注　在用洛必达法则求极限时，除了注意用洛必达法则对极限类型等的要求以外，还要注意求极限的过程中合理地应用重要极限、等价无穷小、初等变换等方法，以使运算过程更快捷、简洁.`,
      exp: String.raw`先判断是否为 $\dfrac00$ 或 $\dfrac\infty\infty$ 型，分子分母分别求导后化简，必要时连续使用。`,
      rubric: [
        {text: String.raw`第(1)–(4)小题正确`, score: 2},
        {text: String.raw`第(5)–(7)小题正确`, score: 2},
        {text: String.raw`第(8)–(10)小题正确`, score: 2},
        {text: String.raw`第(11)–(13)小题正确`, score: 2},
        {text: String.raw`第(14)–(16)小题正确`, score: 2}
      ]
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
