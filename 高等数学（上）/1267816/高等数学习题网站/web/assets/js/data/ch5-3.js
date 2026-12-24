/* 高等数学第5章 习题5-3 定积分的换元法和分部积分法。（7题）。 */
export default {
  id: 'ch5-3',
  name: '习题5-3 定积分的换元法和分部积分法',
  questions: [
    {
      id: 'ch5-3-q1',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 10,
      q: String.raw`计算下列定积分：
(1)$\displaystyle\int_{\frac{\pi}{3}}^{\pi}\sin\left(x+\frac{\pi}{3}\right)\mathrm{d}x$；　（2）$\displaystyle\int_{-2}^1\frac{\mathrm{d}x}{(11+5x)^3}$；
(3)$\displaystyle\int_0^{\frac{\pi}{2}}\sin\varphi\cos^3\varphi\mathrm{d}\varphi$；　（4）$\displaystyle\int_0^\pi(1-\sin^3\theta)\mathrm{d}\theta$；
(5)$\displaystyle\int_{\frac{\pi}{6}}^{\frac{\pi}{2}}\cos^2 u\mathrm{d}u$；　（6）$\displaystyle\int_0^{\sqrt{2}}\sqrt{2-x^2}\mathrm{d}x$；
(7)$\displaystyle\int_{-\sqrt{2}}^{\sqrt{2}}\sqrt{8-2y^2}\mathrm{d}y$；　（8）$\displaystyle\int_{\frac{1}{\sqrt{2}}}^1\frac{\sqrt{1-x^2}}{x^2}\mathrm{d}x$；
(9)$\displaystyle\int_0^a x^2\sqrt{a^2-x^2}\mathrm{d}x\ (a>0)$；　（10）$\displaystyle\int_1^{\sqrt{3}}\frac{\mathrm{d}x}{x^2\sqrt{1+x^2}}$；
(11)$\displaystyle\int_{-1}^1\frac{x\mathrm{d}x}{\sqrt{5-4x}}$；　（12）$\displaystyle\int_1^4\frac{\mathrm{d}x}{1+\sqrt{x}}$；
(13)$\displaystyle\int_{\frac{3}{4}}^1\frac{\mathrm{d}x}{\sqrt{1-x}-1}$；　（14）$\displaystyle\int_0^{\sqrt{2}a}\frac{x\mathrm{d}x}{\sqrt{3a^2-x^2}}\ (a>0)$；
(15)$\displaystyle\int_0^1 t\mathrm{e}^{-\frac{t^2}{2}}\mathrm{d}t$；　（16）$\displaystyle\int_1^{\mathrm{e}^2}\frac{\mathrm{d}x}{x\sqrt{1+\ln x}}$；
(17)$\displaystyle\int_{-2}^0\frac{(x+2)\mathrm{d}x}{x^2+2x+2}$；　（18）$\displaystyle\int_0^2\frac{x\mathrm{d}x}{(x^2-2x+2)^2}$；
(19)$\displaystyle\int_{-\pi}^{\pi}x^4\sin x\mathrm{d}x$；　（20）$\displaystyle\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}4\cos^4\theta\mathrm{d}\theta$；
(21)$\displaystyle\int_{-\frac{1}{2}}^{\frac{1}{2}}\frac{(\arcsin x)^2}{\sqrt{1-x^2}}\mathrm{d}x$；　（22）$\displaystyle\int_{-5}^5\frac{x^3\sin^2 x}{x^4+2x^2+1}\mathrm{d}x$；
(23)$\displaystyle\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}\cos x\cos 2x\mathrm{d}x$；　（24）$\displaystyle\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}\sqrt{\cos x-\cos^3 x}\mathrm{d}x$；
(25)$\displaystyle\int_0^\pi\sqrt{1+\cos 2x}\mathrm{d}x$；　（26）$\displaystyle\int_0^{2\pi}|\sin(x+1)|\mathrm{d}x$.`,
      ans: String.raw`(1) $\displaystyle\int_{\frac{\pi}{3}}^{\pi}\sin\left(x+\frac{\pi}{3}\right)\mathrm{d}x=\int_{\frac{\pi}{3}}^{\pi}\sin\left(x+\frac{\pi}{3}\right)\mathrm{d}\left(x+\frac{\pi}{3}\right)$
$$=\left[-\cos\left(x+\frac{\pi}{3}\right)\right]_{\frac{\pi}{3}}^{\pi}=0.$$
(2) $\displaystyle\int_{-2}^1\frac{\mathrm{d}x}{(11+5x)^3}=\frac{1}{5}\int_{-2}^1\frac{\mathrm{d}(11+5x)}{(11+5x)^3}=\left[-\frac{1}{10(11+5x)^2}\right]_{-2}^1=\frac{51}{512}.$
(3) $\displaystyle\int_0^{\frac{\pi}{2}}\sin\varphi\cos^3\varphi\mathrm{d}\varphi=-\int_0^{\frac{\pi}{2}}\cos^3\varphi\mathrm{d}(\cos\varphi)=\left[-\frac{1}{4}\cos^4\varphi\right]_0^{\frac{\pi}{2}}=\frac{1}{4}.$
(4) $\displaystyle\int_0^{\pi}(1-\sin^3\theta)\mathrm{d}\theta=\pi+\int_0^{\pi}(1-\cos^2\theta)\mathrm{d}(\cos\theta)$
$$\stackrel{u=\cos\theta}{=}\pi+\int_1^{-1}(1-u^2)\mathrm{d}u=\pi-\frac{4}{3}.$$
(5) $\displaystyle\int_{\frac{\pi}{6}}^{\frac{\pi}{2}}\cos^2u\mathrm{d}u=\frac{1}{2}\int_{\frac{\pi}{6}}^{\frac{\pi}{2}}(1+\cos 2u)\mathrm{d}u$
$$=\frac{1}{2}\left[u+\frac{1}{2}\sin 2u\right]_{\frac{\pi}{6}}^{\frac{\pi}{2}}=\frac{\pi}{6}-\frac{\sqrt{3}}{8}.$$
(6) $\displaystyle\int_0^{\sqrt{2}}\sqrt{2-x^2}\mathrm{d}x\stackrel{x=\sqrt{2}\sin u}{=}\int_0^{\frac{\pi}{2}}2\cos^2u\mathrm{d}u=2\cdot\frac{\pi}{4}=\frac{\pi}{2}.$
(7) $\displaystyle\int_{-\sqrt{2}}^{\sqrt{2}}\sqrt{8-2y^2}\mathrm{d}y\stackrel{y=2\sin u}{=}\int_{-\frac{\pi}{4}}^{\frac{\pi}{4}}4\sqrt{2}\cos^2u\mathrm{d}u$
$$=2\sqrt{2}\int_{-\frac{\pi}{4}}^{\frac{\pi}{4}}(1+\cos 2u)\mathrm{d}u$$
$$=2\sqrt{2}\left[u+\frac{1}{2}\sin 2u\right]_{-\frac{\pi}{4}}^{\frac{\pi}{4}}=\sqrt{2}(\pi+2).$$
(8) $\displaystyle\int_{\frac{1}{\sqrt{2}}}^1\frac{\sqrt{1-x^2}}{x^2}\mathrm{d}x\stackrel{x=\sin u}{=}\int_{\frac{\pi}{4}}^{\frac{\pi}{2}}\frac{\cos^2u}{\sin^2u}\mathrm{d}u=\int_{\frac{\pi}{4}}^{\frac{\pi}{2}}(\csc^2u-1)\mathrm{d}u$
$$=\left[-\cot u-u\right]_{\frac{\pi}{4}}^{\frac{\pi}{2}}=1-\frac{\pi}{4}.$$
(9) $\displaystyle\int_0^a x^2\sqrt{a^2-x^2}\mathrm{d}x\stackrel{x=a\sin u}{=}\int_0^{\frac{\pi}{2}}a^4\sin^2u\cos^2u\mathrm{d}u=\frac{a^4}{8}\int_0^{\frac{\pi}{2}}(\sin 2u)^2\mathrm{d}(2u)$
$$\stackrel{t=2u}{=}\frac{a^4}{8}\int_0^{\pi}\sin^2t\mathrm{d}t=\frac{a^4}{4}\int_0^{\frac{\pi}{2}}\sin^2t\mathrm{d}t$$
$$=\frac{a^4}{4}\cdot\frac{\pi}{4}=\frac{\pi}{16}a^4.$$
(10) $\displaystyle\int_1^{\sqrt{3}}\frac{\mathrm{d}x}{x^2\sqrt{1+x^2}}\stackrel{x=\frac{1}{u}}{=}\int_1^{\frac{1}{\sqrt{3}}}\frac{-u}{\sqrt{1+u^2}}\mathrm{d}u=\left[-\sqrt{1+u^2}\right]_1^{\frac{1}{\sqrt{3}}}$
$$=\sqrt{2}-\frac{2\sqrt{3}}{3}.$$
(11) 令 $u=\sqrt{5-4x}$，即 $x=\dfrac{5-u^2}{4}$，得
$$\int_{-1}^1\frac{x\mathrm{d}x}{\sqrt{5-4x}}=\int_3^1\frac{u^2-5}{8}\mathrm{d}u=\left[\frac{u^3}{24}-\frac{5}{8}u\right]_3^1=\frac{1}{6}.$$
(12) 令 $u=\sqrt{x}$，即 $x=u^2$，得
$$\int_1^4\frac{\mathrm{d}x}{1+\sqrt{x}}=\int_1^2\frac{2u\mathrm{d}u}{1+u}=\left[2u-2\ln(1+u)\right]_1^2=2+2\ln\frac{2}{3}.$$
(13) 令 $u=\sqrt{1-x}$，即 $x=1-u^2$，得
$$\int_{\frac{3}{4}}^1\frac{\mathrm{d}x}{\sqrt{1-x}-1}=\int_{\frac{1}{2}}^0\frac{-2u\mathrm{d}u}{u-1}=-2\left[u+\ln(1-u)\right]_{\frac{1}{2}}^0=1-2\ln 2.$$
(14) $\displaystyle\int_0^{\sqrt{2}a}\frac{x\mathrm{d}x}{\sqrt{3a^2-x^2}}=-\frac{1}{2}\int_0^{\sqrt{2}a}\frac{\mathrm{d}(3a^2-x^2)}{\sqrt{3a^2-x^2}}$
$$=-\left[\sqrt{3a^2-x^2}\right]_0^{\sqrt{2}a}=(\sqrt{3}-1)a.$$
(15) $\displaystyle\int_0^1 t\mathrm{e}^{-\frac{t^2}{2}}\mathrm{d}t=-\int_0^1\mathrm{e}^{-\frac{t^2}{2}}\mathrm{d}\left(-\frac{t^2}{2}\right)=\left[-\mathrm{e}^{-\frac{t^2}{2}}\right]_0^1=1-\mathrm{e}^{-\frac{1}{2}}.$
(16) $\displaystyle\int_1^{\mathrm{e}^2}\frac{\mathrm{d}x}{x\sqrt{1+\ln x}}\stackrel{x=\mathrm{e}^u}{=}\int_0^2\frac{\mathrm{d}u}{\sqrt{1+u}}=\left[2\sqrt{1+u}\right]_0^2=2\sqrt{3}-2.$
(17) $\displaystyle\int_{-2}^0\frac{(x+2)\mathrm{d}x}{x^2+2x+2}=\int_{-2}^0\frac{(x+1)+1}{(x+1)^2+1}\mathrm{d}x$
$$=\left[\frac{1}{2}\ln(x^2+2x+2)+\arctan(x+1)\right]_{-2}^0$$
$$=\frac{\pi}{2}.$$
(18) 令 $x=1+\tan u$，则 $\mathrm{d}x=\sec^2u\mathrm{d}u$，因此
$$\int_0^2\frac{x\mathrm{d}x}{(x^2-2x+2)^2}=\int_0^2\frac{x\mathrm{d}x}{[(x-1)^2+1]^2}=\int_{-\frac{\pi}{4}}^{\frac{\pi}{4}}\frac{(1+\tan u)\mathrm{d}u}{\sec^2u}$$
$$=2\int_0^{\frac{\pi}{4}}\cos^2u\mathrm{d}u=\int_0^{\frac{\pi}{4}}(1+\cos 2u)\mathrm{d}u$$
$$=\frac{\pi}{4}+\frac{1}{2}.$$
(19) 由于被积函数为奇函数，因此 $\displaystyle\int_{-\pi}^{\pi}x^4\sin x\mathrm{d}x=0$.
(20) 由于被积函数为偶函数，因此
$$\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}4\cos^4\theta\mathrm{d}\theta=2\int_0^{\frac{\pi}{2}}4\cos^4\theta\mathrm{d}\theta=8\cdot\frac{3}{4}\cdot\frac{\pi}{4}=\frac{3}{2}\pi.$$
(21) 由于被积函数为偶函数，因此有
$$\int_{-\frac{1}{2}}^{\frac{1}{2}}\frac{(\arcsin x)^2}{\sqrt{1-x^2}}\mathrm{d}x=2\int_0^{\frac{1}{2}}\frac{(\arcsin x)^2}{\sqrt{1-x^2}}\mathrm{d}x$$
$$=2\int_0^{\frac{1}{2}}(\arcsin x)^2\mathrm{d}(\arcsin x)$$
$$=\frac{2}{3}\left[(\arcsin x)^3\right]_0^{\frac{1}{2}}=\frac{\pi^3}{324}.$$
(22) 由于被积函数为奇函数，因此
$$\int_{-5}^5\frac{x^3\sin^2x}{x^4+2x^2+1}\mathrm{d}x=0.$$
(23) $\displaystyle\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}\cos x\cos 2x\mathrm{d}x=\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}\cos x(1-2\sin^2x)\mathrm{d}x$
$$=\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}(1-2\sin^2x)\mathrm{d}(\sin x)$$
$$=\left[\sin x-\frac{2}{3}\sin^3x\right]_{-\frac{\pi}{2}}^{\frac{\pi}{2}}=\frac{2}{3}.$$
或者
$$\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}\cos x\cos 2x\mathrm{d}x=\frac{1}{2}\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}(\cos 3x+\cos x)\mathrm{d}x$$
$$=\frac{1}{2}\left[\frac{1}{3}\sin 3x+\sin x\right]_{-\frac{\pi}{2}}^{\frac{\pi}{2}}=\frac{2}{3}.$$
(24) $\displaystyle\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}\sqrt{\cos x-\cos^3x}\mathrm{d}x=2\int_0^{\frac{\pi}{2}}\sqrt{\cos x}\sin x\mathrm{d}x$
$$\stackrel{u=\cos x}{=}-2\int_1^0\sqrt{u}\mathrm{d}u=\frac{4}{3}.$$
(25) $\displaystyle\int_0^{\pi}\sqrt{1+\cos 2x}\mathrm{d}x=\int_0^{\pi}\sqrt{2}\sin x\mathrm{d}x=\sqrt{2}\left[-\cos x\right]_0^{\pi}=2\sqrt{2}.$
(26) $\displaystyle\int_0^{2\pi}|\sin(x+1)|\mathrm{d}x\stackrel{x=u-1}{=}\int_1^{2\pi+1}|\sin u|\mathrm{d}u$,
由于 $|\sin x|$ 是以 $\pi$ 为周期的周期函数，因此
上式 $=2\displaystyle\int_0^{\pi}|\sin u|\mathrm{d}u=4$.`,
      exp: String.raw`换元时同时换上下限；三角代换注意角范围，求出原函数后直接用牛顿-莱布尼茨公式。`,
      rubric: [
        {text: String.raw`第(1)–(6)小题正确`, score: 2},
        {text: String.raw`第(7)–(11)小题正确`, score: 2},
        {text: String.raw`第(12)–(16)小题正确`, score: 2},
        {text: String.raw`第(17)–(21)小题正确`, score: 2},
        {text: String.raw`第(22)–(26)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch5-3-q2',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x)$ 在 $[a,b]$ 上连续，证明：
$$\int_a^b f(x)\mathrm{d}x=\int_a^b f(a+b-x)\mathrm{d}x.$$`,
      ans: String.raw`令 $x=a+b-u$，则
$$\int_a^b f(x)\mathrm{d}x=-\int_b^a f(a+b-u)\mathrm{d}u=\int_a^b f(a+b-u)\mathrm{d}u$$
$$=\int_a^b f(a+b-x)\mathrm{d}x.$$`,
      exp: String.raw`令 $t=a+b-x$，则 $\mathrm{d}t=-\mathrm{d}x$，换限后整理。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-3-q3',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`证明：$\displaystyle\int_x^1\frac{\mathrm{d}t}{1+t^2}=\int_1^{\frac{1}{x}}\frac{\mathrm{d}t}{1+t^2}\ (x>0)$.`,
      ans: String.raw`$\displaystyle\int_x^1\frac{\mathrm{d}t}{1+t^2}\stackrel{t=\frac{1}{u}}{=}-\int_{\frac{1}{x}}^1\frac{\mathrm{d}u}{1+u^2}=\int_1^{\frac{1}{x}}\frac{\mathrm{d}u}{1+u^2}=\int_1^{\frac{1}{x}}\frac{\mathrm{d}t}{1+t^2}.$`,
      exp: String.raw`作代换 $t=\dfrac1x$ 或 $t=1-x$ 后合并或比较两边。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-3-q4',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`证明：$\displaystyle\int_0^1 x^m(1-x)^n\mathrm{d}x=\int_0^1 x^n(1-x)^m\mathrm{d}x\ (m,n\in\mathbf{N})$.`,
      ans: String.raw`令 $x=1-u$，则
$$\int_0^1 x^m(1-x)^n\mathrm{d}x=\int_1^0-(1-u)^m u^n\mathrm{d}u=\int_0^1 x^n(1-x)^m\mathrm{d}x.$$`,
      exp: String.raw`作代换 $t=\dfrac1x$ 或 $t=1-x$ 后合并或比较两边。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-3-q5',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x)$ 在 $[0,1]$ 上连续，$n\in\mathbf{Z}$，证明：
$$\int_{\frac{n}{2}\pi}^{\frac{n+1}{2}\pi}f(|\sin x|)\mathrm{d}x=\int_{\frac{n}{2}\pi}^{\frac{n+1}{2}\pi}f(|\cos x|)\mathrm{d}x=\int_0^{\frac{\pi}{2}}f(\sin x)\mathrm{d}x.$$`,
      ans: String.raw`令 $x=u+\dfrac{n}{2}\pi$，则 $\mathrm{d}x=\mathrm{d}u$，因此
$$\int_{\frac{n}{2}\pi}^{\frac{n+1}{2}\pi}f(|\sin x|)\mathrm{d}x=\int_0^{\frac{\pi}{2}}f\left(\left|\sin\left(u+\frac{n}{2}\pi\right)\right|\right)\mathrm{d}u$$
$$=\begin{cases}\displaystyle\int_0^{\frac{\pi}{2}}f(\sin u)\mathrm{d}u, & 当 n 为偶数时,\\[4pt] \displaystyle\int_0^{\frac{\pi}{2}}f(\cos u)\mathrm{d}u, & 当 n 为奇数时.\end{cases}$$
$$\int_{\frac{n}{2}\pi}^{\frac{n+1}{2}\pi}f(|\cos x|)\mathrm{d}x=\int_0^{\frac{\pi}{2}}f\left(\left|\cos\left(u+\frac{n}{2}\pi\right)\right|\right)\mathrm{d}u$$
$$=\begin{cases}\displaystyle\int_0^{\frac{\pi}{2}}f(\cos u)\mathrm{d}u, & 当 n 为偶数时,\\[4pt] \displaystyle\int_0^{\frac{\pi}{2}}f(\sin u)\mathrm{d}u, & 当 n 为奇数时.\end{cases}$$
由于 $\displaystyle\int_0^{\frac{\pi}{2}}f(\sin x)\mathrm{d}x=\int_0^{\frac{\pi}{2}}f(\cos x)\mathrm{d}x$，因此结论成立.`,
      exp: String.raw`利用 $|\sin x|$ 的周期性，作代换 $u=x-\dfrac{n\pi}{2}$ 化归到同一区间。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-3-q6',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`若 $f(t)$ 是连续的奇函数，证明 $\displaystyle\int_0^x f(t)\mathrm{d}t$ 是偶函数；若 $f(t)$ 是连续的偶函数，证明 $\displaystyle\int_0^x f(t)\mathrm{d}t$ 是奇函数.`,
      ans: String.raw`记 $F(x)=\displaystyle\int_0^x f(t)\mathrm{d}t$，则有
$$F(-x)=\int_0^{-x}f(t)\mathrm{d}t\stackrel{t=-u}{=}-\int_0^xf(-u)\mathrm{d}u,$$
当 $f(x)$ 为奇函数时，$F(-x)=\displaystyle\int_0^xf(u)\mathrm{d}u=F(x)$，故 $\displaystyle\int_0^xf(t)\mathrm{d}t$ 是偶函数.
当 $f(x)$ 为偶函数时，$F(-x)=\displaystyle-\int_0^xf(u)\mathrm{d}u=-F(x)$，故 $\displaystyle\int_0^xf(t)\mathrm{d}t$ 是奇函数.`,
      exp: String.raw`设 $F(x)=\int_0^x f(t)\mathrm{d}t$，求导或作代换 $u=-t$ 判断奇偶。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-3-q7',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 10,
      q: String.raw`计算下列定积分：
(1)$\displaystyle\int_0^1 x\mathrm{e}^{-x}\mathrm{d}x$；　（2）$\displaystyle\int_1^{\mathrm{e}}x\ln x\mathrm{d}x$；
(3)$\displaystyle\int_0^{\frac{2\pi}{\omega}}t\sin\omega t\mathrm{d}t$（$\omega$ 为常数）；　（4）$\displaystyle\int_{\frac{\pi}{4}}^{\frac{\pi}{3}}\frac{x}{\sin^2 x}\mathrm{d}x$；
(5)$\displaystyle\int_1^4\frac{\ln x}{\sqrt{x}}\mathrm{d}x$；　（6）$\displaystyle\int_0^1\arctan x\mathrm{d}x$；
(7)$\displaystyle\int_0^{\frac{\pi}{2}}\mathrm{e}^{2x}\cos x\mathrm{d}x$；　（8）$\displaystyle\int_1^2 x\log_2 x\mathrm{d}x$；
(9)$\displaystyle\int_0^\pi(x\sin x)^2\mathrm{d}x$；　（10）$\displaystyle\int_1^{\mathrm{e}}\sin(\ln x)\mathrm{d}x$；
(11)$\displaystyle\int_{\frac{1}{\mathrm{e}}}^{\mathrm{e}}|\ln x|\mathrm{d}x$；　（12）$\displaystyle\int_0^1(1-x^2)^{\frac{m}{2}}\mathrm{d}x\ (m\in\mathbf{N}_+)$；
(13)$I_m=\displaystyle\int_0^\pi x\sin^m x\mathrm{d}x\ (m\in\mathbf{N}_+)$.`,
      ans: String.raw`(1) $\displaystyle\int_0^1xe^{-x}\mathrm{d}x=-\int_0^1x\mathrm{d}(e^{-x})=-[xe^{-x}]_0^1+\int_0^1e^{-x}\mathrm{d}x$
$$=-e^{-1}+[-e^{-x}]_0^1=1-\frac{2}{e}.$$
(2) $\displaystyle\int_1^{\mathrm{e}}x\ln x\mathrm{d}x=\int_1^{\mathrm{e}}\frac{\ln x}{2}\mathrm{d}(x^2)=\left[\frac{1}{2}x^2\ln x\right]_1^{\mathrm{e}}-\int_1^{\mathrm{e}}\frac{x}{2}\mathrm{d}x=\frac{e^2+1}{4}$.
(3) $\displaystyle\int_0^{\frac{2\pi}{\omega}}t\sin\omega t\mathrm{d}t=-\frac{1}{\omega}\int_0^{\frac{2\pi}{\omega}}t\mathrm{d}(\cos\omega t)=-\frac{1}{\omega}[t\cos\omega t]_0^{\frac{2\pi}{\omega}}+\frac{1}{\omega}\int_0^{\frac{2\pi}{\omega}}\cos\omega t\mathrm{d}t$
$$=-\frac{2\pi}{\omega^2}+\frac{1}{\omega^2}[\sin\omega t]_0^{\frac{2\pi}{\omega}}=-\frac{2\pi}{\omega^2}.$$
(4) $\displaystyle\int_{\frac{\pi}{4}}^{\frac{\pi}{3}}\frac{x}{\sin^2x}\mathrm{d}x=-\int_{\frac{\pi}{4}}^{\frac{\pi}{3}}x\mathrm{d}(\cot x)=[-x\cot x]_{\frac{\pi}{4}}^{\frac{\pi}{3}}+\int_{\frac{\pi}{4}}^{\frac{\pi}{3}}\cot x\mathrm{d}x$
$$=-\frac{\pi}{3\sqrt3}+\frac{\pi}{4}+[\ln\sin x]_{\frac{\pi}{4}}^{\frac{\pi}{3}}$$
$$=\left(\frac{1}{4}-\frac{\sqrt3}{9}\right)\pi+\frac{1}{2}\ln\frac{3}{2}.$$
(5) $\displaystyle\int_1^4\frac{\ln x}{\sqrt{x}}\mathrm{d}x=\int_1^42\ln x\mathrm{d}\sqrt{x}=[2\sqrt{x}\ln x]_1^4-\int_1^4\frac{2}{\sqrt{x}}\mathrm{d}x$
$$=8\ln2-[4\sqrt{x}]_1^4=4(2\ln2-1).$$
(6) $\displaystyle\int_0^1x\arctan x\mathrm{d}x=\frac{1}{2}\int_0^1\arctan x\mathrm{d}(x^2)$
$$=\left[\frac{1}{2}x^2\arctan x\right]_0^1-\frac{1}{2}\int_0^1\frac{x^2}{1+x^2}\mathrm{d}x$$
$$=\frac{\pi}{8}-\frac{1}{2}[x-\arctan x]_0^1=\frac{\pi}{4}-\frac{1}{2}.$$
(7) $\displaystyle\int_0^{\frac{\pi}{2}}\mathrm{e}^{2x}\cos x\mathrm{d}x=\frac{1}{2}\int_0^{\frac{\pi}{2}}\cos x\mathrm{d}(\mathrm{e}^{2x})$
$$=\frac{1}{2}\left[\mathrm{e}^{2x}\cos x\right]_0^{\frac{\pi}{2}}+\frac{1}{2}\int_0^{\frac{\pi}{2}}\mathrm{e}^{2x}\sin x\mathrm{d}x$$
$$=-\frac{1}{2}+\frac{1}{4}\int_0^{\frac{\pi}{2}}\sin x\mathrm{d}(\mathrm{e}^{2x})$$
$$=-\frac{1}{2}+\frac{1}{4}\left[\mathrm{e}^{2x}\sin x\right]_0^{\frac{\pi}{2}}-\frac{1}{4}\int_0^{\frac{\pi}{2}}\mathrm{e}^{2x}\cos x\mathrm{d}x,$$
因此有
$$\int_0^{\frac{\pi}{2}}\mathrm{e}^{2x}\cos x\mathrm{d}x=\frac{1}{5}(\mathrm{e}^{\pi}-2).$$
(8) $\displaystyle\int_1^2x\log_2x\mathrm{d}x=\frac{1}{2}\int_1^2\log_2x\mathrm{d}(x^2)$
$$=\frac{1}{2}\left[x^2\log_2x\right]_1^2-\frac{1}{2}\int_1^2\frac{x}{\ln 2}\mathrm{d}x$$
$$=2-\frac{1}{4\ln 2}\left[x^2\right]_1^2=2-\frac{3}{4\ln 2}.$$
(9) $\displaystyle\int_0^\pi(x\sin x)^2\mathrm{d}x=\frac{1}{2}\int_0^\pi x^2(1-\cos 2x)\mathrm{d}x$
$$=\frac{\pi^3}{6}-\frac{1}{4}\int_0^\pi x^2\mathrm{d}(\sin 2x)$$
$$=\frac{\pi^3}{6}-\frac{1}{4}\left[x^2\sin 2x\right]_0^\pi+\frac{1}{2}\int_0^\pi x\sin 2x\mathrm{d}x$$
$$=\frac{\pi^3}{6}-\frac{1}{4}\int_0^\pi x\mathrm{d}(\cos 2x)$$
$$=\frac{\pi^3}{6}-\frac{1}{4}\left[x\cos 2x\right]_0^\pi+\frac{1}{4}\int_0^\pi\cos 2x\mathrm{d}x$$
$$=\frac{\pi^3}{6}-\frac{\pi}{4}.$$
(10) $\displaystyle\int_1^{\mathrm{e}}\sin(\ln x)\mathrm{d}x\stackrel{x=\mathrm{e}^u}{=}\int_0^1\mathrm{e}^u\sin u\mathrm{d}u=\left[\mathrm{e}^u\sin u\right]_0^1-\int_0^1\mathrm{e}^u\cos u\mathrm{d}u$
$$=\mathrm{e}\sin 1-\left[\mathrm{e}^u\cos u\right]_0^1-\int_0^1\mathrm{e}^u\sin u\mathrm{d}u$$
$$=\mathrm{e}(\sin 1-\cos 1)+1-\int_0^1\mathrm{e}^u\sin u\mathrm{d}u,$$
所以，$\displaystyle\int_1^{\mathrm{e}}\sin(\ln x)\mathrm{d}x=\frac{\mathrm{e}}{2}(\sin 1-\cos 1)+\frac{1}{2}$.
(11) $\displaystyle\int_{\frac{1}{\mathrm{e}}}^{\mathrm{e}}|\ln x|\mathrm{d}x=-\int_{\frac{1}{\mathrm{e}}}^1\ln x\mathrm{d}x+\int_1^{\mathrm{e}}\ln x\mathrm{d}x$
$$=-\left[x\ln x\right]_{\frac{1}{\mathrm{e}}}^1+\int_{\frac{1}{\mathrm{e}}}^1\mathrm{d}x+\left[x\ln x\right]_1^{\mathrm{e}}-\int_1^{\mathrm{e}}\mathrm{d}x$$
$$=2-\frac{2}{\mathrm{e}}.$$
(12) $\displaystyle\int_0^1(1-x^2)^{\frac{m}{2}}\mathrm{d}x\stackrel{x=\sin u}{=}\int_0^{\frac{\pi}{2}}\cos^{m+1}u\mathrm{d}u$
$$=\begin{cases}\dfrac{m}{m+1}\cdot\dfrac{m-2}{m-1}\cdot\ldots\cdot\dfrac{1}{2}\cdot\dfrac{\pi}{2}, & 当 m 为奇数,\\[6pt] \dfrac{m}{m+1}\cdot\dfrac{m-2}{m-1}\cdot\ldots\cdot\dfrac{2}{3}, & 当 m 为偶数,\end{cases}$$
$$=\begin{cases}\dfrac{1\cdot3\cdot5\cdot\ldots\cdot m}{2\cdot4\cdot6\cdot\ldots\cdot(m+1)}\cdot\dfrac{\pi}{2}, & 当 m 为奇数,\\[8pt] \dfrac{2\cdot4\cdot6\cdot\ldots\cdot m}{1\cdot3\cdot5\cdot\ldots\cdot(m+1)}, & 当 m 为偶数.\end{cases}$$
(13) 由教材本节的例 6，可得
$$J_m=\int_0^\pi x\sin^m x\mathrm{d}x=\frac{\pi}{2}\int_0^\pi\sin^m x\mathrm{d}x.$$
而
$$\int_0^\pi\sin^m x\mathrm{d}x\stackrel{x=\frac{\pi}{2}+t}{=}\int_{-\frac{\pi}{2}}^{\frac{\pi}{2}}\cos^m t\mathrm{d}t$$
$$=2\int_0^{\frac{\pi}{2}}\cos^m t\mathrm{d}t=2\int_0^{\frac{\pi}{2}}\sin^m x\mathrm{d}x,$$
故
$$J_m=\pi\int_0^{\frac{\pi}{2}}\sin^m x\mathrm{d}x.$$
从而有
$$J_m=\begin{cases}\dfrac{2\cdot4\cdot6\cdot\ldots\cdot(m-1)}{1\cdot3\cdot5\cdot\ldots\cdot m}\cdot\pi, & 当 m 为大于 1 的奇数,\\[8pt] \dfrac{1\cdot3\cdot5\cdot\ldots\cdot(m-1)}{2\cdot4\cdot6\cdot\ldots\cdot m}\cdot\dfrac{\pi^2}{2}, & 当 m 为偶数.\end{cases}$$
$$J_1=\pi.$$`,
      exp: String.raw`选 $u$ 与 $\mathrm{d}v$，用 $\int_a^b u\,\mathrm{d}v=[uv]_a^b-\int_a^b v\,\mathrm{d}u$。`,
      rubric: [
        {text: String.raw`第(1)–(3)小题正确`, score: 2},
        {text: String.raw`第(4)–(6)小题正确`, score: 2},
        {text: String.raw`第(7)–(9)小题正确`, score: 2},
        {text: String.raw`第(10)–(11)小题正确`, score: 2},
        {text: String.raw`第(12)–(13)小题正确`, score: 2}
      ]
    }
  ]
};
