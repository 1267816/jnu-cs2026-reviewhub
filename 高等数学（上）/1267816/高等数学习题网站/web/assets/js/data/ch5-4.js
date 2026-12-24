/* 高等数学第5章 习题5-4 反常积分。（4题）。 */
export default {
  id: 'ch5-4',
  name: '习题5-4 反常积分',
  questions: [
    {
      id: 'ch5-4-q1',
      point: ['第5章 定积分', '反常积分收敛性判断与计算'],
      type: 'calc',
      score: 10,
      q: String.raw`判定下列各反常积分的收敛性，如果收敛，计算反常积分的值：
(1)$\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{x^4}$；　（2）$\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{\sqrt{x}}$；
(3)$\displaystyle\int_0^{+\infty}\mathrm{e}^{-ax}\mathrm{d}x\ (a>0)$；　（4）$\displaystyle\int_0^{+\infty}\frac{\mathrm{d}x}{(1+x)(1+x^2)}$；
(5)$\displaystyle\int_0^{+\infty}\mathrm{e}^{-pt}\sin\omega t\mathrm{d}t\ (p>0,\omega>0)$；　（6）$\displaystyle\int_{-\infty}^{+\infty}\frac{\mathrm{d}x}{x^2+2x+2}$；
(7)$\displaystyle\int_0^1\frac{x\mathrm{d}x}{\sqrt{1-x^2}}$；　（8）$\displaystyle\int_0^2\frac{\mathrm{d}x}{(1-x)^2}$；
(9)$\displaystyle\int_1^2\frac{x\mathrm{d}x}{\sqrt{x-1}}$；　（10）$\displaystyle\int_1^{\mathrm{e}}\frac{\mathrm{d}x}{x\sqrt{1-(\ln x)^2}}$.`,
      ans: String.raw`(1) $\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{x^4}=\left[-\frac{1}{3x^3}\right]_1^{+\infty}=\frac{1}{3}$.
(2) $\displaystyle\int_1^t\frac{\mathrm{d}x}{\sqrt{x}}=\left[2\sqrt{x}\right]_1^t=2\sqrt{t}-2$，当 $t\to+\infty$ 时，该极限不存在，故该反常积分发散.
(3) $\displaystyle\int_0^{+\infty}\mathrm{e}^{-ax}\mathrm{d}x=\left[-\frac{1}{a}\mathrm{e}^{-ax}\right]_0^{+\infty}=\frac{1}{a}$.
(4) $\displaystyle\int_0^{+\infty}\frac{\mathrm{d}x}{(1+x)(1+x^2)}=\int_0^{+\infty}\frac{1}{2}\left(\frac{1}{1+x}+\frac{1-x}{1+x^2}\right)\mathrm{d}x$
$$=\left[\frac{1}{4}\ln\frac{(1+x)^2}{1+x^2}+\frac{1}{2}\arctan x\right]_0^{+\infty}$$
$$=\frac{\pi}{4}.$$
(5) $\displaystyle\int\mathrm{e}^{-pt}\sin\omega t\mathrm{d}t=-\frac{1}{p}\int\sin\omega t\mathrm{d}(\mathrm{e}^{-pt})$
$$=-\frac{1}{p}\mathrm{e}^{-pt}\sin\omega t+\frac{\omega}{p}\int\mathrm{e}^{-pt}\cos\omega t\mathrm{d}t$$
$$=-\frac{1}{p}\mathrm{e}^{-pt}\sin\omega t-\frac{\omega}{p^2}\int\cos\omega t\mathrm{d}(\mathrm{e}^{-pt})$$
$$=-\frac{1}{p}\mathrm{e}^{-pt}\sin\omega t-\frac{\omega}{p^2}\mathrm{e}^{-pt}\cos\omega t-\frac{\omega^2}{p^2}\int\mathrm{e}^{-pt}\sin\omega t\mathrm{d}t,$$
因此，
$$\int\mathrm{e}^{-pt}\sin\omega t\mathrm{d}t=\frac{-p\mathrm{e}^{-pt}\sin\omega t-\omega\mathrm{e}^{-pt}\cos\omega t}{p^2+\omega^2}+C,$$
故
$$\int_0^{+\infty}\mathrm{e}^{-pt}\sin\omega t\mathrm{d}t=\left[\frac{-p\mathrm{e}^{-pt}\sin\omega t-\omega\mathrm{e}^{-pt}\cos\omega t}{p^2+\omega^2}\right]_0^{+\infty}$$
$$=\frac{\omega}{p^2+\omega^2}.$$
(6) $\displaystyle\int_{-\infty}^{+\infty}\frac{\mathrm{d}x}{x^2+2x+2}=\int_{-\infty}^0\frac{\mathrm{d}(x+1)}{(x+1)^2+1}+\int_0^{+\infty}\frac{\mathrm{d}(x+1)}{(x+1)^2+1}$
$$=[\arctan(x+1)]_{-\infty}^0+[\arctan(x+1)]_0^{+\infty}=\pi.$$
(7) $\displaystyle\int_0^1\frac{x\mathrm{d}x}{\sqrt{1-x^2}}=\left[-\sqrt{1-x^2}\right]_0^1=1$.
(8) $\displaystyle\int_0^t\frac{\mathrm{d}x}{(1-x)^2}=\left[\frac{1}{1-x}\right]_0^t=\frac{1}{1-t}-1$，当 $t\to1$ 时极限不存在，故原反常积分发散.
(9) $\displaystyle\int_1^2\frac{x\mathrm{d}x}{\sqrt{x-1}}\stackrel{x=u^2+1}{=}2\int_0^1(u^2+1)\mathrm{d}u=\frac{8}{3}$.
(10) $\displaystyle\int_1^{\mathrm{e}}\frac{\mathrm{d}x}{x\sqrt{1-(\ln x)^2}}=\int_1^{\mathrm{e}}\frac{\mathrm{d}(\ln x)}{\sqrt{1-(\ln x)^2}}=[\arcsin\ln x]_1^{\mathrm{e}}=\frac{\pi}{2}$.`,
      exp: String.raw`按定义求 $\lim\limits_{t\to+\infty}\int_a^t f$ 或 $\lim\limits_{t\to b^-}\int_a^t f$，分别判断无穷限与瑕积分收敛性。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 1},
        {text: String.raw`第(2)小题正确`, score: 1},
        {text: String.raw`第(3)小题正确`, score: 1},
        {text: String.raw`第(4)小题正确`, score: 1},
        {text: String.raw`第(5)小题正确`, score: 1},
        {text: String.raw`第(6)小题正确`, score: 1},
        {text: String.raw`第(7)小题正确`, score: 1},
        {text: String.raw`第(8)小题正确`, score: 1},
        {text: String.raw`第(9)小题正确`, score: 1},
        {text: String.raw`第(10)小题正确`, score: 1}
      ]
    },
    {
      id: 'ch5-4-q2',
      point: ['第5章 定积分', '含参数的反常积分敛散性'],
      type: 'calc',
      score: 8,
      q: String.raw`当 $k$ 为何值时，反常积分 $\displaystyle\int_2^{+\infty}\frac{\mathrm{d}x}{x(\ln x)^k}$ 收敛？当 $k$ 为何值时，这反常积分发散？又当 $k$ 为何值时，这反常积分取得最小值？`,
      ans: String.raw`$\displaystyle\int\frac{\mathrm{d}x}{x(\ln x)^k}=\int\frac{\mathrm{d}(\ln x)}{(\ln x)^k}=\begin{cases}\ln\ln x+C, & k=1,\\[4pt] -\dfrac{1}{(k-1)\ln^{k-1}x}+C, & k\neq1,\end{cases}$
因此当 $k\leqslant1$ 时，反常积分发散；当 $k>1$ 时，该反常积分收敛，此时
$$\int_2^{+\infty}\frac{\mathrm{d}x}{x(\ln x)^k}=\left[-\frac{1}{(k-1)\ln^{k-1}x}\right]_2^{+\infty}=\frac{1}{(k-1)(\ln 2)^{k-1}}.$$
记 $f(k)=\dfrac{1}{(k-1)(\ln 2)^{k-1}}$，则
$$f'(k)=-\frac{1}{(k-1)^2(\ln 2)^{2k-2}}\left[(\ln 2)^{k-1}+(k-1)(\ln 2)^{k-1}\ln\ln 2\right]$$
$$=-\frac{1+(k-1)\ln\ln 2}{(k-1)^2(\ln 2)^{k-1}},$$
令 $f'(k)=0$，得 $k=1-\dfrac{1}{\ln\ln 2}$. 当 $1<k<1-\dfrac{1}{\ln\ln 2}$ 时 $f'(k)<0$，当 $k>1-\dfrac{1}{\ln\ln 2}$ 时 $f'(k)>0$，故 $k=1-\dfrac{1}{\ln\ln 2}$ 为函数 $f(k)$ 的最小值点，即当 $k=1-\dfrac{1}{\ln\ln 2}$ 时所给反常积分取得最小值.`,
      exp: String.raw`写原函数，按 $k$ 讨论无穷远处极限，再求积分值的最小值。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-4-q3',
      point: ['第5章 定积分', '反常积分的递推公式'],
      type: 'calc',
      score: 8,
      q: String.raw`利用递推公式计算反常积分 $I_n=\displaystyle\int_0^{+\infty}x^n\mathrm{e}^{-x}\mathrm{d}x\ (n\in\mathbf{N})$.`,
      ans: String.raw`$I_0=\displaystyle\int_0^{+\infty}\mathrm{e}^{-x}\mathrm{d}x=\left[-\mathrm{e}^{-x}\right]_0^{+\infty}=1$.
当 $n\geqslant1$ 时，
$$I_n=-\int_0^{+\infty}x^n\mathrm{d}(\mathrm{e}^{-x})=-\left[x^n\mathrm{e}^{-x}\right]_0^{+\infty}+n\int_0^{+\infty}x^{n-1}\mathrm{e}^{-x}\mathrm{d}x=nI_{n-1},$$
故有 $I_n=n!$.`,
      exp: String.raw`分部积分建立 $I_n$ 与 $I_{n-1}$ 的递推关系，结合 $I_0$ 求通项。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-4-q4',
      point: ['第5章 定积分', '反常积分计算'],
      type: 'calc',
      score: 6,
      q: String.raw`计算反常积分 $\displaystyle\int_0^1\ln x\mathrm{d}x$.`,
      ans: String.raw`$\displaystyle\int\ln x\mathrm{d}x=x\ln x-\int x\cdot\frac{1}{x}\mathrm{d}x=x\ln x-x+C,$
因此
$$\int_0^1\ln x\mathrm{d}x=[x\ln x-x]_0^1=-1-\lim_{x\to0^+}(x\ln x-x)=-1.$$`,
      exp: String.raw`找出瑕点，写成极限形式，用换元或分部积分后求极限。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    }
  ]
};
