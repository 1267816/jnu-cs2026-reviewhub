/* 高等数学第3章 习题3-3 泰勒公式。（10题）。 */
export default {
  id: 'ch3-3',
  name: '习题3-3 泰勒公式',
  questions: [
    {
      id: 'ch3-3-q1',
      point: ['第3章 微分中值定理与导数的应用', '泰勒公式展开（多项式）'],
      type: 'calc',
      score: 6,
      q: String.raw`按 $(x-4)$ 的幂展开多项式 $f(x)=x^4-5x^3+x^2-3x+4$。`,
      ans: String.raw`因为
$$\begin{aligned}
f'(x)&=4x^3-15x^2+2x-3,\quad f''(x)=12x^2-30x+2,\\
f'''(x)&=24x-30,\quad f^{(4)}(x)=24,\quad f^{(n)}(x)=0\ (n\geqslant5),\\
f(4)&=-56,\quad f'(4)=21,\quad f''(4)=74,\quad f'''(4)=66,\quad f^{(4)}(4)=24,
\end{aligned}$$
故
$$\begin{aligned}
x^4-5x^3+x^2-3x+4
&=f(4)+f'(4)(x-4)+\frac{f''(4)}{2!}(x-4)^2+\frac{f'''(4)}{3!}(x-4)^3+\frac{f^{(4)}(4)}{4!}(x-4)^4\\
&=-56+21(x-4)+37(x-4)^2+11(x-4)^3+(x-4)^4.
\end{aligned}$$`,
      exp: String.raw`用泰勒公式 $f(x)=\sum\limits_{k=0}^n\dfrac{f^{(k)}(x_0)}{k!}(x-x_0)^k$，或令 $t=x-x_0$ 展开多项式。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-3-q2',
      point: ['第3章 微分中值定理与导数的应用', '泰勒公式展开（多项式）'],
      type: 'calc',
      score: 6,
      q: String.raw`应用麦克劳林公式，按 $x$ 的幂展开函数 $f(x)=(x^2-3x+1)^3$。`,
      ans: String.raw`$$\begin{aligned}
f(x)&=x^6-9x^5+30x^4-45x^3+30x^2-9x+1,\quad f(0)=1,\\
f'(x)&=6x^5-45x^4+120x^3-135x^2+60x-9,\quad f'(0)=-9,\\
f''(x)&=30x^4-180x^3+360x^2-270x+60,\quad f''(0)=60,\\
f'''(x)&=120x^3-540x^2+720x-270,\quad f'''(0)=-270,\\
f^{(4)}(x)&=360x^2-1080x+720,\quad f^{(4)}(0)=720,\\
f^{(5)}(x)&=720x-1080,\quad f^{(5)}(0)=-1080,\\
f^{(6)}(x)&=720,\quad f^{(6)}(0)=720,\\
f^{(n)}(x)&=0\quad(n\geqslant7),
\end{aligned}$$
故
$$\begin{aligned}
(x^2-3x+1)^3
&=f(0)+f'(0)x+\frac{f''(0)}{2!}x^2+\frac{f'''(0)}{3!}x^3+\frac{f^{(4)}(0)}{4!}x^4+\frac{f^{(5)}(0)}{5!}x^5+\frac{f^{(6)}(0)}{6!}x^6\\
&=1-9x+30x^2-45x^3+30x^4-9x^5+x^6.
\end{aligned}$$`,
      exp: String.raw`用泰勒公式 $f(x)=\sum\limits_{k=0}^n\dfrac{f^{(k)}(x_0)}{k!}(x-x_0)^k$，或令 $t=x-x_0$ 展开多项式。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-3-q3',
      point: ['第3章 微分中值定理与导数的应用', '带拉格朗日余项的泰勒公式'],
      type: 'calc',
      score: 6,
      q: String.raw`求函数 $f(x)=\sqrt{x}$ 按 $(x-4)$ 的幂展开的带有拉格朗日余项的 3 阶泰勒公式。`,
      ans: String.raw`因为 $f(x)=\sqrt{x}$, $f'(x)=\dfrac{1}{2}x^{-\frac{1}{2}}$, $f''(x)=-\dfrac{1}{4}x^{-\frac{3}{2}}$, $f'''(x)=\dfrac{3}{8}x^{-\frac{5}{2}}$，
$$f^{(4)}(x)=-\frac{15}{16}x^{-\frac{7}{2}}, f(4)=2, f'(4)=\frac{1}{4}, f''(4)=-\frac{1}{32}, f'''(4)=\frac{3}{256}.$$
故
$$\begin{aligned}
\sqrt{x}&=f(4)+f'(4)(x-4)+\frac{f''(4)}{2!}(x-4)^2+\frac{f'''(4)}{3!}(x-4)^3+\frac{f^{(4)}(\xi)}{4!}(x-4)^4\\
&=2+\frac{1}{4}(x-4)-\frac{1}{64}(x-4)^2+\frac{1}{512}(x-4)^3-\frac{15}{384\xi^{7/2}}(x-4)^4,
\end{aligned}$$
其中 $\xi$ 介于 $x$ 与 $4$ 之间.`,
      exp: String.raw`计算各阶导数在 $x_0$ 处的值，写出 $n$ 阶公式及余项 $R_n=\dfrac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1}$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-3-q4',
      point: ['第3章 微分中值定理与导数的应用', '带拉格朗日余项的泰勒公式'],
      type: 'calc',
      score: 6,
      q: String.raw`求函数 $f(x)=\ln x$ 按 $(x-2)$ 的幂展开的带有佩亚诺余项的 $n$ 阶泰勒公式。`,
      ans: String.raw`因为
$$f^{(n)}(x)=\frac{(-1)^{n-1}(n-1)!}{x^n},\quad f^{(n)}(2)=\frac{(-1)^{n-1}(n-1)!}{2^n},$$
故
$$\begin{aligned}
\ln x&=f(2)+f'(2)(x-2)+\frac{f''(2)}{2!}(x-2)^2+\frac{f'''(2)}{3!}(x-2)^3+\cdots+\frac{f^{(n)}(2)}{n!}(x-2)^n+o[(x-2)^n]\\
&=\ln 2+\frac{1}{2}(x-2)-\frac{1}{2^3}(x-2)^2+\frac{1}{3\cdot2^3}(x-2)^3+\cdots+(-1)^{n-1}\frac{1}{n\cdot2^n}(x-2)^n+o[(x-2)^n].
\end{aligned}$$`,
      exp: String.raw`计算各阶导数在 $x_0$ 处的值，写出 $n$ 阶公式及余项 $R_n=\dfrac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1}$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-3-q5',
      point: ['第3章 微分中值定理与导数的应用', '带拉格朗日余项的泰勒公式'],
      type: 'calc',
      score: 6,
      q: String.raw`求函数 $f(x)=\dfrac{1}{x}$ 按 $(x+1)$ 的幂展开的带有拉格朗日余项的 $n$ 阶泰勒公式。`,
      ans: String.raw`因为
$$f^{(n)}(x)=\frac{(-1)^n n!}{x^{n+1}},\quad f^{(n)}(-1)=-n!,$$
故
$$\begin{aligned}
\frac{1}{x}&=f(-1)+f'(-1)(x+1)+\frac{f''(-1)}{2!}(x+1)^2+\frac{f'''(-1)}{3!}(x+1)^3+\cdots+\frac{f^{(n)}(-1)}{n!}(x+1)^n+\frac{f^{(n+1)}(\xi)}{(n+1)!}(x+1)^{n+1}\\
&=-\left[1+(x+1)+(x+1)^2+\cdots+(x+1)^n\right]+(-1)^{n+1}\xi^{-(n+2)}(x+1)^{n+1},
\end{aligned}$$
其中 $\xi$ 介于 $x$ 与 $-1$ 之间.`,
      exp: String.raw`计算各阶导数在 $x_0$ 处的值，写出 $n$ 阶公式及余项 $R_n=\dfrac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1}$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-3-q6',
      point: ['第3章 微分中值定理与导数的应用', '带佩亚诺余项的麦克劳林公式'],
      type: 'calc',
      score: 6,
      q: String.raw`求函数 $f(x)=\tan x$ 的带有佩亚诺余项的 3 阶麦克劳林公式。`,
      ans: String.raw`因为
$$f(x)=\tan x,\quad f'(x)=\sec^2 x,\quad f''(x)=2\sec^2 x\tan x,$$
$$\begin{aligned}
f'''(x)&=4\sec^2 x\tan^2 x+2\sec^4 x,\\
f^{(4)}(x)&=8\sec^2 x\tan^3 x+8\sec^4 x\tan x+8\sec^4 x\tan x\\
&=8\sec^2 x\tan^3 x+16\sec^4 x\tan x\\
&=\frac{8(\sin^2 x+2)\sin x}{\cos^5 x},\\
f(0)&=0,\quad f'(0)=1,\quad f''(0)=0,\quad f'''(0)=2,
\end{aligned}$$
故 $f(x)=x+\dfrac{x^3}{3}+o(x^3)$.`,
      exp: String.raw`用已知展开式运算到 $x^n$ 项，余项写 $o(x^n)$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-3-q7',
      point: ['第3章 微分中值定理与导数的应用', '带佩亚诺余项的麦克劳林公式'],
      type: 'calc',
      score: 6,
      q: String.raw`求函数 $f(x)=x\mathrm{e}^x$ 的带有佩亚诺余项的 $n$ 阶麦克劳林公式。`,
      ans: String.raw`因为 $f(x)=x\mathrm{e}^x$, $f^{(n)}(x)=(n+x)\mathrm{e}^x$（见习题 2-3, 11(4)），$f^{(n)}(0)=n$，故
$$\begin{aligned}
x\mathrm{e}^x&=f(0)+f'(0)x+\frac{1}{2!}f''(0)x^2+\cdots+\frac{1}{n!}f^{(n)}(0)x^n+o(x^n)\\
&=x+x^2+\frac{x^3}{2!}+\cdots+\frac{x^n}{(n-1)!}+o(x^n).
\end{aligned}$$`,
      exp: String.raw`用已知展开式运算到 $x^n$ 项，余项写 $o(x^n)$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-3-q8',
      point: ['第3章 微分中值定理与导数的应用', '泰勒公式近似与误差估计'],
      type: 'calc',
      score: 8,
      q: String.raw`验证当 $0<x\leqslant\dfrac{1}{2}$ 时，按公式 $\mathrm{e}^x\approx1+x+\dfrac{x^2}{2}+\dfrac{x^3}{6}$ 计算 $\mathrm{e}^x$ 的近似值时，所产生的误差小于 $0.01$，并求 $\sqrt{\mathrm{e}}$ 的近似值，使误差小于 $0.01$。`,
      ans: String.raw`设 $f(x)=\mathrm{e}^x$，则 $f^{(n)}(0)=1$，故 $f(x)=\mathrm{e}^x$ 的三阶麦克劳林公式为
$$\mathrm{e}^x=1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\frac{\mathrm{e}^{\xi}}{4!}x^4,$$
其中 $\xi$ 介于 $0$ 与 $x$ 之间. 按 $\mathrm{e}^x\approx1+x+\dfrac{x^2}{2}+\dfrac{x^3}{6}$ 计算 $\mathrm{e}^x$ 的近似值时，其误差为
$$|R_3(x)|=\frac{\mathrm{e}^{\xi}}{4!}x^4.$$
当 $0<x\leqslant\dfrac{1}{2}$ 时，$0<\xi<\dfrac{1}{2}$，$|R_3(x)|\leqslant\dfrac{3^{\frac{1}{2}}}{4!}\left(\dfrac{1}{2}\right)^4\approx0.0045<0.01$，
$$\sqrt{\mathrm{e}}\approx1+\frac{1}{2}+\frac{1}{2}\left(\frac{1}{2}\right)^2+\frac{1}{6}\left(\frac{1}{2}\right)^3\approx1.645.$$`,
      exp: String.raw`用拉格朗日余项估计截断误差，取合适阶数使误差小于要求。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch3-3-q9',
      point: ['第3章 微分中值定理与导数的应用', '三阶泰勒公式求近似值'],
      type: 'calc',
      score: 10,
      q: String.raw`应用 3 阶泰勒公式求下列各数的近似值，并估计误差：
(1) $\sqrt[3]{30}$；
(2) $\sin18^\circ$。`,
      ans: String.raw`(1) 因为
$$\begin{aligned}
f(x)&=\sqrt[3]{1+x}=(1+x)^{\frac{1}{3}}\\
&\approx1+\frac{1}{3}x+\frac{\frac{1}{3}\left(\frac{1}{3}-1\right)}{2!}x^2+\frac{\frac{1}{3}\left(\frac{1}{3}-1\right)\left(\frac{1}{3}-2\right)}{3!}x^3\\
&=1+\frac{1}{3}x-\frac{1}{9}x^2+\frac{5}{81}x^3,\\
R_3(x)&=\frac{\frac{1}{3}\left(\frac{1}{3}-1\right)\left(\frac{1}{3}-2\right)\left(\frac{1}{3}-3\right)}{4!}(1+\xi)^{\frac{1}{3}-4}x^4,
\end{aligned}$$
其中 $\xi$ 介于 $0$ 与 $x$ 之间. 故
$$\sqrt[3]{30}=\sqrt[3]{27+3}=3\sqrt[3]{1+\frac{1}{9}}\approx3\left[1+\frac{1}{3}\cdot\frac{1}{9}-\frac{1}{9}\left(\frac{1}{9}\right)^2+\frac{5}{81}\left(\frac{1}{9}\right)^3\right]\approx3.10724.$$
误差
$$|R_3|=3\cdot\left|\frac{\frac{1}{3}\left(\frac{1}{3}-1\right)\left(\frac{1}{3}-2\right)\left(\frac{1}{3}-3\right)}{4!}(1+\xi)^{\frac{1}{3}-4}\left(\frac{1}{9}\right)^4\right|,$$
$\xi$ 介于 $0$ 与 $\dfrac{1}{9}$ 之间，即 $0<\xi<\dfrac{1}{9}$，因此
$$|R_3|=\left|\frac{80}{4!\cdot3^{11}}\right|\approx1.88\times10^{-5}.$$
(2) 已知 $\sin x\approx x-\dfrac{x^3}{3!}$，$R_4(x)=\dfrac{\sin\left(\xi+\dfrac{5}{2}\pi\right)}{5!}x^5$，$\xi$ 介于 $0$ 与 $\dfrac{\pi}{10}$ 之间，故
$$\sin18^\circ=\sin\frac{\pi}{10}\approx\frac{\pi}{10}-\frac{1}{3!}\left(\frac{\pi}{10}\right)^3\approx0.3090,$$
$$|R_4|\leqslant\frac{1}{5!}\left(\frac{\pi}{10}\right)^5\approx2.55\times10^{-5}.$$
注　利用 $R_3(x)=\dfrac{\sin\left(\xi+\dfrac{4}{2}\pi\right)}{4!}x^4$，$\xi\in\left(0,\dfrac{\pi}{10}\right)$，可得误差 $|R_3|\leqslant\dfrac{1}{4!}\left(\dfrac{\pi}{10}\right)^4\approx1.3\times10^{-4}$.`,
      exp: String.raw`选展开点并确定 $\Delta x$，用三阶泰勒多项式计算，再用余项估计误差。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch3-3-q10',
      point: ['第3章 微分中值定理与导数的应用', '泰勒公式求极限'],
      type: 'calc',
      score: 10,
      q: String.raw`利用泰勒公式求下列极限：
(1) $\lim\limits_{x\to+\infty}\left(\sqrt[3]{x^3+3x^2}-\sqrt[4]{x^4-2x^3}\right)$；
(2) $\lim\limits_{x\to0}\dfrac{\cos x-\mathrm{e}^{-\frac{x^2}{2}}}{x^2[x+\ln(1-x)]}$。
(3) $\lim\limits_{x\to0}\dfrac{1+\frac{1}{2}x^2-\sqrt{1+x^2}}{(\cos x-\mathrm{e}^{x^2})\sin x^2}$；
(4) $\lim\limits_{x\to\infty}\left[x-x^2\ln\left(1+\dfrac{1}{x}\right)\right]$。`,
      ans: String.raw`(1)
$$\lim_{x\to+\infty}\left(\sqrt[3]{x^3+3x^2}-\sqrt[4]{x^4-2x^3}\right)$$
$$=\lim_{x\to+\infty}x\left[\left(1+\frac{3}{x}\right)^{\frac{1}{3}}-\left(1-\frac{2}{x}\right)^{\frac{1}{4}}\right]$$
$$=\lim_{x\to+\infty}x\left[1+\frac{1}{3}\cdot\frac{3}{x}+o\left(\frac{1}{x}\right)-1+\frac{1}{4}\cdot\frac{2}{x}+o\left(\frac{1}{x}\right)\right]$$
$$=\lim_{x\to+\infty}\left[\frac{3}{2}+\frac{o\left(\frac{1}{x}\right)}{\frac{1}{x}}\right]=\frac{3}{2}.$$
(2) $\lim\limits_{x\to0}\dfrac{\cos x-\mathrm{e}^{-\frac{x^2}{2}}}{x^2[x+\ln(1-x)]}$
$$=\lim_{x\to0}\frac{1-\frac{x^2}{2}+\frac{x^4}{4!}+o(x^4)-1-\left(-\frac{x^2}{2}\right)-\frac{1}{2}\left(-\frac{x^2}{2}\right)^2+o(x^4)}{x^2\left[x+\left(-x-\frac{1}{2}x^2+o(x^2)\right)\right]}$$
$$=\lim_{x\to0}\frac{\left(\frac{1}{4!}-\frac{1}{8}\right)x^4+o(x^4)}{-\frac{1}{2}x^4+o(x^4)}=\lim_{x\to0}\frac{-\frac{1}{12}+\frac{o(x^4)}{x^4}}{-\frac{1}{2}+\frac{o(x^4)}{x^4}}=\frac{-\frac{1}{12}}{-\frac{1}{2}}=\frac{1}{6}.$$
(3) $\lim\limits_{x\to0}\dfrac{1+\frac{1}{2}x^2-\sqrt{1+x^2}}{(\cos x-\mathrm{e}^{x^2})\sin x^2}$
$$=\lim_{x\to0}\frac{1+\frac{1}{2}x^2-\left(1+\frac{1}{2}x^2-\frac{1}{8}x^4+o(x^4)\right)}{\left[1-\frac{1}{2}x^2+o(x^2)-1-x^2+o(x^2)\right]\left[x^2+o(x^2)\right]}$$
$$=\lim_{x\to0}\frac{\frac{1}{8}x^4+o(x^4)}{-\frac{3}{2}x^4+o(x^4)}=\lim_{x\to0}\frac{\frac{1}{8}+\frac{o(x^4)}{x^4}}{-\frac{3}{2}+\frac{o(x^4)}{x^4}}=\frac{\frac{1}{8}}{-\frac{3}{2}}=-\frac{1}{12}.$$
(4) $\lim\limits_{x\to\infty}\left[x-x^2\ln\left(1+\dfrac{1}{x}\right)\right]$
$$=\lim_{x\to\infty}\left[x-x^2\left(\frac{1}{x}-\frac{1}{2}\cdot\frac{1}{x^2}+o\left(\frac{1}{x^2}\right)\right)\right]$$
$$=\lim_{x\to\infty}\left[x-x+\frac{1}{2}+\frac{o\left(\frac{1}{x^2}\right)}{\frac{1}{x^2}}\right]=\frac{1}{2}.$$`,
      exp: String.raw`将各函数展开到足够阶数使分子分母同阶，再取极限。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 3},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2}
      ]
    }
  ]
};
