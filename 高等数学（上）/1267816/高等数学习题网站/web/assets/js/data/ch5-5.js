/* 高等数学第5章 习题5-5 反常积分的审敛法。（5题）。 */
export default {
  id: 'ch5-5',
  name: '习题5-5 反常积分的审敛法',
  questions: [
    {
      id: 'ch5-5-q1',
      point: ['第5章 定积分', '反常积分审敛法（比较判别）'],
      type: 'calc',
      score: 10,
      q: String.raw`判定下列反常积分的收敛性：
(1)$\displaystyle\int_0^{+\infty}\frac{x^2}{x^4+x^2+1}\mathrm{d}x$；　（2）$\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{x\sqrt[3]{x^2+1}}$；
(3)$\displaystyle\int_1^{+\infty}\sin\frac{1}{x^2}\mathrm{d}x$；　（4）$\displaystyle\int_0^{+\infty}\frac{\mathrm{d}x}{1+x|\sin x|}$；
(5)$\displaystyle\int_1^{+\infty}\frac{x\arctan x}{1+x^3}\mathrm{d}x$；　（6）$\displaystyle\int_1^2\frac{\mathrm{d}x}{(\ln x)^3}$；
(7)$\displaystyle\int_0^1\frac{x^4}{\sqrt{1-x^4}}\mathrm{d}x$；　（8）$\displaystyle\int_1^2\frac{\mathrm{d}x}{\sqrt[3]{x^2-3x+2}}$.`,
      ans: String.raw`(1) 由于 $\displaystyle\lim_{x\to+\infty}x^2\cdot\frac{x^2}{x^4+x^2+1}=1$，因此 $\displaystyle\int_0^{+\infty}\frac{x^2}{x^4+x^2+1}\mathrm{d}x$ 收敛.
(2) 由于 $\displaystyle\lim_{x\to+\infty}x^{\frac{5}{3}}\cdot\frac{1}{x\sqrt[3]{x^2+1}}=1$，因此 $\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{x\sqrt[3]{x^2+1}}$ 收敛.
(3) 由于 $\displaystyle\lim_{x\to+\infty}x^2\cdot\sin\frac{1}{x^2}=1$，因此 $\displaystyle\int_1^{+\infty}\sin\frac{1}{x^2}\mathrm{d}x$ 收敛.
(4) 由于当 $x\geqslant0$ 时，$\dfrac{1}{1+x|\sin x|}\geqslant\dfrac{1}{1+x}$，且 $\displaystyle\int_0^{+\infty}\frac{\mathrm{d}x}{1+x}$ 发散，因此 $\displaystyle\int_0^{+\infty}\frac{\mathrm{d}x}{1+x|\sin x|}$ 发散.
(5) 由于 $\displaystyle\lim_{x\to+\infty}x^2\cdot\frac{x\arctan x}{1+x^3}=\frac{\pi}{2}$，因此 $\displaystyle\int_1^{+\infty}\frac{\arctan x}{1+x^3}\mathrm{d}x$ 收敛.
(6) $x=1$ 是被积函数的瑕点. 由于 $\displaystyle\lim_{x\to1^+}(x-1)\cdot\frac{1}{(\ln x)^3}=+\infty$，因此 $\displaystyle\int_1^2\frac{\mathrm{d}x}{(\ln x)^3}$ 发散.
(7) $x=1$ 是被积函数的瑕点. 由于 $\displaystyle\lim_{x\to1^-}(1-x)^{\frac12}\cdot\frac{x^4}{\sqrt{1-x^4}}=\frac{1}{2}$，因此 $\displaystyle\int_0^1\frac{x^4\mathrm{d}x}{\sqrt{1-x^4}}$ 收敛.
(8) 被积函数有两个瑕点：$x=1$，$x=2$. 由于 $\displaystyle\lim_{x\to1^+}(x-1)^{\frac13}\frac{1}{\sqrt[3]{x^2-3x+2}}=-1$，因此 $\displaystyle\int_1^{1.5}\frac{\mathrm{d}x}{\sqrt[3]{x^2-3x+2}}$ 收敛；又因为 $\displaystyle\lim_{x\to2^-}(x-2)^{\frac13}\frac{1}{\sqrt[3]{x^2-3x+2}}=1$，因此 $\displaystyle\int_{1.5}^2\frac{\mathrm{d}x}{\sqrt[3]{x^2-3x+2}}$ 收敛，故 $\displaystyle\int_1^2\frac{\mathrm{d}x}{\sqrt[3]{x^2-3x+2}}$ 收敛.`,
      exp: String.raw`与 $p$ 积分比较，用比较判别法或极限形式判断收敛性。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 2},
        {text: String.raw`第(2)小题正确`, score: 2},
        {text: String.raw`第(3)小题正确`, score: 1},
        {text: String.raw`第(4)小题正确`, score: 1},
        {text: String.raw`第(5)小题正确`, score: 1},
        {text: String.raw`第(6)小题正确`, score: 1},
        {text: String.raw`第(7)小题正确`, score: 1},
        {text: String.raw`第(8)小题正确`, score: 1}
      ]
    },
    {
      id: 'ch5-5-q2',
      point: ['第5章 定积分', '绝对收敛与不等式'],
      type: 'calc',
      score: 8,
      q: String.raw`设反常积分 $\displaystyle\int_1^{+\infty}f^2(x)\mathrm{d}x$ 收敛，证明反常积分 $\displaystyle\int_1^{+\infty}\frac{f(x)}{x}\mathrm{d}x$ 绝对收敛.`,
      ans: String.raw`因为 $\left|\dfrac{f(x)}{x}\right|\leqslant\dfrac{f^2(x)+\frac{1}{x^2}}{2}$，由于 $\displaystyle\int_1^{+\infty}f^2(x)\mathrm{d}x$ 收敛，$\displaystyle\int_1^{+\infty}\frac{1}{x^2}\mathrm{d}x$ 也收敛，因此
$\displaystyle\int_1^{+\infty}\left|\frac{f(x)}{x}\right|\mathrm{d}x$ 收敛，即 $\displaystyle\int_1^{+\infty}\frac{f(x)}{x}\mathrm{d}x$ 绝对收敛.`,
      exp: String.raw`由 $|f|\cdot\dfrac1x\le\dfrac12\left(f^2+\dfrac1{x^2}\right)$，用比较判别法证明绝对收敛。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-5-q3',
      point: ['第5章 定积分', '用伽马函数表示积分'],
      type: 'calc',
      score: 10,
      q: String.raw`用 $\Gamma$ 函数表示下列积分，并指出这些积分的收敛范围：
(1)$\displaystyle\int_0^{+\infty}\mathrm{e}^{-x^n}\mathrm{d}x\ (n>0)$；　（2）$\displaystyle\int_0^1\left(\ln\frac{1}{x}\right)^p\mathrm{d}x$；
(3)$\displaystyle\int_0^{+\infty}x^m\mathrm{e}^{-x^n}\mathrm{d}x\ (n\ne0)$.`,
      ans: String.raw`(1) 令 $u=x^n$，即 $x=u^{\frac{1}{n}}$，
$$\int_0^{+\infty}\mathrm{e}^{-x^n}\mathrm{d}x=\frac{1}{n}\int_0^{+\infty}\mathrm{e}^{-u}u^{\frac{1}{n}-1}\mathrm{d}u=\frac{1}{n}\Gamma\left(\frac{1}{n}\right),$$
在 $n>0$ 时都收敛.
(2) 令 $u=\ln\dfrac{1}{x}$，即 $x=\mathrm{e}^{-u}$，
$$\int_0^1\left(\ln\frac{1}{x}\right)^p\mathrm{d}x=\int_{+\infty}^0-u^p\mathrm{e}^{-u}\mathrm{d}u=\int_0^{+\infty}u^p\mathrm{e}^{-u}\mathrm{d}u=\Gamma(p+1),$$
当 $p>-1$ 时收敛.
(3) 令 $u=x^n$，即 $x=u^{\frac{1}{n}}$.
当 $n>0$ 时，$\displaystyle\int_0^{+\infty}x^m\mathrm{e}^{-x^n}\mathrm{d}x=\int_0^{+\infty}\frac{1}{n}u^{\frac{m+1}{n}-1}\mathrm{e}^{-u}\mathrm{d}u=\frac{1}{n}\Gamma\left(\frac{m+1}{n}\right)$，
当 $n<0$ 时，$\displaystyle\int_0^{+\infty}x^m\mathrm{e}^{-x^n}\mathrm{d}x=\int_{+\infty}^0\frac{1}{n}u^{\frac{m+1}{n}-1}\mathrm{e}^{-u}\mathrm{d}u=-\frac{1}{n}\Gamma\left(\frac{m+1}{n}\right)$，
故 $\displaystyle\int_0^{+\infty}x^m\mathrm{e}^{-x^n}\mathrm{d}x=\frac{1}{|n|}\Gamma\left(\frac{m+1}{n}\right)$，当 $\dfrac{m+1}{n}>0$ 时收敛.`,
      exp: String.raw`换元化为 $\Gamma(s)=\int_0^{+\infty}x^{s-1}e^{-x}\mathrm{d}x$ 的形式，并写出收敛范围。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 4},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 3}
      ]
    },
    {
      id: 'ch5-5-q4',
      point: ['第5章 定积分', '伽马函数的递推公式与倍量公式'],
      type: 'calc',
      score: 8,
      q: String.raw`证明 $\Gamma\left(\dfrac{2k+1}{2}\right)=\dfrac{1\cdot3\cdot5\cdot\cdots\cdot(2k-1)\sqrt{\pi}}{2^k}$，其中 $k\in\mathbf{N}_+$.`,
      ans: String.raw`$\displaystyle\Gamma\left(\frac{2k+1}{2}\right)=\frac{2k-1}{2}\Gamma\left(\frac{2k-1}{2}\right)=\frac{2k-1}{2}\cdot\frac{2k-3}{2}\Gamma\left(\frac{2k-3}{2}\right)$
$$=\frac{2k-1}{2}\cdot\frac{2k-3}{2}\cdot\cdots\cdot\frac{1}{2}\Gamma\left(\frac{1}{2}\right)=\frac{1\cdot3\cdot5\cdot\cdots\cdot(2k-1)}{2^k}\sqrt{\pi}.$$`,
      exp: String.raw`用 $\Gamma(s+1)=s\Gamma(s)$ 逐次化简；倍量公式用换元与对称性证明。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-5-q5',
      point: ['第5章 定积分', '伽马函数的递推公式与倍量公式'],
      type: 'calc',
      score: 10,
      q: String.raw`证明以下各式（其中 $n\in\mathbf{N}_+$）：
(1)$2\cdot4\cdot6\cdot\cdots\cdot2n=2^n\Gamma(n+1)$；　（2）$1\cdot3\cdot5\cdot\cdots\cdot(2n-1)=\dfrac{\Gamma(2n)}{2^{n-1}\Gamma(n)}$；
(3)$\sqrt{\pi}\Gamma(2n)=2^{2n-1}\Gamma(n)\Gamma\left(n+\dfrac{1}{2}\right)$（勒让德(Legendre)倍量公式）.`,
      ans: String.raw`(1) $2\cdot4\cdot6\cdot\cdots\cdot(2n)=2^nn!=2^n\Gamma(n+1)$.
(2) $1\cdot3\cdot5\cdot\cdots\cdot(2n-1)=\dfrac{(2n-1)!}{2\cdot4\cdot6\cdot\cdots\cdot(2n-2)}=\dfrac{\Gamma(2n)}{2^{n-1}(n-1)!}=\dfrac{\Gamma(2n)}{2^{n-1}\Gamma(n)}$.
(3) 因为 $\sqrt{\pi}\Gamma(2n)=(2n-1)!\sqrt{\pi}$，
$$\Gamma(n)\Gamma\left(n+\frac12\right)=(n-1)!\frac{1\cdot3\cdot5\cdot\ldots\cdot(2n-1)\sqrt{\pi}}{2^n}$$
$$=\frac{2\cdot4\cdot6\cdot\ldots\cdot(2n-2)}{2^{n-1}}\cdot\frac{1\cdot3\cdot5\cdot\ldots\cdot(2n-1)\sqrt{\pi}}{2^n}$$
$$=\frac{(2n-1)!}{2^{2n-1}}\sqrt{\pi},$$
因此结论成立.`,
      exp: String.raw`用 $\Gamma(s+1)=s\Gamma(s)$ 逐次化简；倍量公式用换元与对称性证明。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 4},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 3}
      ]
    }
  ]
};
