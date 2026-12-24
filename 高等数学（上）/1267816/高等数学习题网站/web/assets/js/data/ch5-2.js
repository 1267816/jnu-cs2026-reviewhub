/* 高等数学第5章 习题5-2 微积分基本公式。（16题）。 */
export default {
  id: 'ch5-2',
  name: '习题5-2 微积分基本公式',
  questions: [
    {
      id: 'ch5-2-q1',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`试求函数 $y=\displaystyle\int_0^x\sin t\mathrm{d}t$ 当 $x=0$ 及 $x=\dfrac{\pi}{4}$ 时的导数.`,
      ans: String.raw`$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\sin x$，因此 $\left.\dfrac{\mathrm{d}y}{\mathrm{d}x}\right|_{x=0}=0$，$\left.\dfrac{\mathrm{d}y}{\mathrm{d}x}\right|_{x=\frac{\pi}{4}}=\dfrac{\sqrt{2}}{2}$.`,
      exp: String.raw`用 $\dfrac{\mathrm{d}}{\mathrm{d}x}\int_a^x f(t)\mathrm{d}t=f(x)$，再代入给定 $x$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-2-q2',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`求由参数表达式 $x=\displaystyle\int_0^t\sin u\mathrm{d}u,\ y=\int_0^t\cos u\mathrm{d}u$ 所确定的函数对 $x$ 的导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$.`,
      ans: String.raw`$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\mathrm{d}y/\mathrm{d}t}{\mathrm{d}x/\mathrm{d}t}=\dfrac{\cos t}{\sin t}=\cot t$.`,
      exp: String.raw`两边对 $x$ 求导：参数式用 $\dfrac{y'_t}{x'_t}$，隐式两边求导解 $y'$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-2-q3',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`求由 $\displaystyle\int_0^y e^t\mathrm{d}t+\int_0^x\cos t\mathrm{d}t=0$ 所确定的隐函数对 $x$ 的导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$.`,
      ans: String.raw`方程两端分别对 $x$ 求导，得 $\mathrm{e}^y\dfrac{\mathrm{d}y}{\mathrm{d}x}+\cos x=0$，故 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=-\mathrm{e}^{-y}\cos x$.`,
      exp: String.raw`两边对 $x$ 求导：参数式用 $\dfrac{y'_t}{x'_t}$，隐式两边求导解 $y'$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-2-q4',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`当 $x$ 为何值时，函数 $I(x)=\displaystyle\int_0^x te^{-t^2}\mathrm{d}t$ 有极值？`,
      ans: String.raw`容易知道 $I(x)$ 可导，而 $I'(x)=x\mathrm{e}^{-x^2}=0$ 只有惟一解 $x=0$. 当 $x<0$ 时 $I'(x)<0$，当 $x>0$ 时 $I'(x)>0$，故 $x=0$ 为函数 $I(x)$ 的惟一的极值点（极小值点）.`,
      exp: String.raw`求导令 $I'(x)=0$，再讨论导数符号确定极值。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-2-q5',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 10,
      q: String.raw`计算下列各导数：
(1)$\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_0^{x^2}\sqrt{1+t^2}\mathrm{d}t$；　　　　（2）$\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_{x^2}^{x^3}\frac{\mathrm{d}t}{\sqrt{1+t^4}}$；
(3)$\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_{\sin x}^{\cos x}\cos(\pi t^2)\mathrm{d}t$.`,
      ans: String.raw`(1) $\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_0^{x^2}\sqrt{1+t^2}\mathrm{d}t=2x\sqrt{1+x^4}$.
(2) $\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_{x^2}^{x^3}\dfrac{\mathrm{d}t}{\sqrt{1+t^4}}=\dfrac{\mathrm{d}}{\mathrm{d}x}\left(\int_0^{x^3}\dfrac{\mathrm{d}t}{\sqrt{1+t^4}}-\int_0^{x^2}\dfrac{\mathrm{d}t}{\sqrt{1+t^4}}\right)$
$$=\frac{3x^2}{\sqrt{1+x^{12}}}-\frac{2x}{\sqrt{1+x^8}}.$$
(3) $\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int_{\sin x}^{\cos x}\cos(\pi t^2)\mathrm{d}t=\dfrac{\mathrm{d}}{\mathrm{d}x}\left[\int_0^{\cos x}\cos(\pi t^2)\mathrm{d}t-\int_0^{\sin x}\cos(\pi t^2)\mathrm{d}t\right]$
$$=-\sin x\cos(\pi\cos^2x)-\cos x\cos(\pi\sin^2x)$$
$$=-\sin x\cos(\pi-\pi\sin^2x)-\cos x\cos(\pi\sin^2x)$$
$$=(\sin x-\cos x)\cos(\pi\sin^2x).$$`,
      exp: String.raw`用 $\dfrac{\mathrm{d}}{\mathrm{d}x}\int_{\alpha(x)}^{\beta(x)}f(t)\mathrm{d}t=f(\beta)\beta'-f(\alpha)\alpha'$。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 4},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 3}
      ]
    },
    {
      id: 'ch5-2-q6',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`证明 $f(x)=\displaystyle\int_1^x\sqrt{1+t^3}\mathrm{d}t$ 在 $[-1,+\infty)$ 上是单调增加函数，并求 $(f^{-1})'(0)$.`,
      ans: String.raw`显然 $f(x)$ 在 $[-1,+\infty)$ 上可导，且当 $x>-1$ 时，$f'(x)=\sqrt{1+x^3}>0$，因此 $f(x)$ 在 $[-1,+\infty)$ 是单调增加函数.
注意到 $f(1)=0$，故 $(f^{-1})'(0)=\dfrac{1}{f'(1)}=\dfrac{\sqrt{2}}{2}$.`,
      exp: String.raw`求导看被积函数符号证单调；反函数导数用 $1/f'(x)$，在 $f(x)=0$ 处取值。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-2-q7',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x)$ 具有三阶连续导数，$y=f(x)$ 的图形如图 5-8 所示. 问下列积分中的哪一个积分值为负？
（A）$\displaystyle\int_{-1}^3 f(x)\mathrm{d}x$
（B）$\displaystyle\int_{-1}^3 f'(x)\mathrm{d}x$
（C）$\displaystyle\int_{-1}^3 f''(x)\mathrm{d}x$
（D）$\displaystyle\int_{-1}^3 f'''(x)\mathrm{d}x$`,
      ans: String.raw`根据 $y=f(x)$ 的图形可知，在区间 $[-1,3]$ 上 $f(x)\ge0$，且 $f(-1)=f(3)=0$，$f'(-1)>0$，$f''(-1)<0$，$f'(3)<0$，$f''(3)>0$. 因此
$$\int_{-1}^{3}f(x)\mathrm{d}x>0,\quad \int_{-1}^{3}f'(x)\mathrm{d}x=f(3)-f(-1)=0,$$
$$\int_{-1}^{3}f''(x)\mathrm{d}x=f'(3)-f'(-1)<0,\quad \int_{-1}^{3}f'''(x)\mathrm{d}x=f''(3)-f''(-1)>0.$$
故选(C).`,
      exp: String.raw`由图判断 $f,f',f''$ 的符号以及积分对应的几何面积符号。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-2-q8',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 10,
      q: String.raw`计算下列各定积分：
(1)$\displaystyle\int_0^a(3x^2-x+1)\mathrm{d}x$；　　　　（2）$\displaystyle\int_1^2\left(x^2+\frac{1}{x^2}\right)\mathrm{d}x$；
(3)$\displaystyle\int_4^9\sqrt{x}(1+\sqrt{x})\mathrm{d}x$；　　　　（4）$\displaystyle\int_{\frac{1}{\sqrt{3}}}^{\sqrt{3}}\frac{\mathrm{d}x}{1+x^2}$；
(5)$\displaystyle\int_{-\frac{1}{2}}^{\frac{1}{2}}\frac{\mathrm{d}x}{\sqrt{1-x^2}}$；　　　　（6）$\displaystyle\int_0^{\sqrt{3}a}\frac{\mathrm{d}x}{a^2+x^2}$；
(7)$\displaystyle\int_0^1\frac{\mathrm{d}x}{\sqrt{4-x^2}}$；　　　　（8）$\displaystyle\int_{-1}^0\frac{3x^4+3x^2+1}{x^2+1}\mathrm{d}x$；
(9)$\displaystyle\int_{-2}^{-1}\frac{\mathrm{d}x}{1+x}$；　　　　（10）$\displaystyle\int_0^{\frac{\pi}{4}}\tan^2\theta\mathrm{d}\theta$；
(11)$\displaystyle\int_0^{2\pi}|\sin x|\mathrm{d}x$；
(12)$\displaystyle\int_0^2 f(x)\mathrm{d}x$，其中 $f(x)=\begin{cases}x+1,&x\leqslant1,\\\dfrac{1}{2}x^2,&x>1.\end{cases}$`,
      ans: String.raw`(1) $\displaystyle\int_0^a(3x^2-x+1)\mathrm{d}x=\left[x^3-\frac{1}{2}x^2+x\right]_0^a$
$$=a^3-\frac{1}{2}a^2+a=a\left(a^2-\frac{1}{2}a+1\right).$$
(2) $\displaystyle\int_1^2\left(x^2+\frac{1}{x^4}\right)\mathrm{d}x=\left[\frac{1}{3}x^3-\frac{1}{3x^3}\right]_1^2=\frac{21}{8}.$
(3) $\displaystyle\int_4^9\sqrt{x}(1+\sqrt{x})\mathrm{d}x=\int_4^9(\sqrt{x}+x)\mathrm{d}x=\left[\frac{2}{3}x^{\frac{3}{2}}+\frac{x^2}{2}\right]_4^9=\frac{271}{6}.$
(4) $\displaystyle\int_{\frac{1}{\sqrt{3}}}^{\sqrt{3}}\frac{\mathrm{d}x}{1+x^2}=\left[\arctan x\right]_{\frac{1}{\sqrt{3}}}^{\sqrt{3}}=\frac{\pi}{6}.$
(5) $\displaystyle\int_{-\frac{1}{2}}^{\frac{1}{2}}\frac{\mathrm{d}x}{\sqrt{1-x^2}}=\left[\arcsin x\right]_{-\frac{1}{2}}^{\frac{1}{2}}=\frac{\pi}{3}.$
(6) $\displaystyle\int_0^{\sqrt{3}a}\frac{\mathrm{d}x}{a^2+x^2}=\left[\frac{1}{a}\arctan\frac{x}{a}\right]_0^{\sqrt{3}a}=\frac{\pi}{3a}.$
(7) $\displaystyle\int_0^1\frac{\mathrm{d}x}{\sqrt{4-x^2}}=\left[\arcsin\frac{x}{2}\right]_0^1=\frac{\pi}{6}.$
(8) $\displaystyle\int_{-1}^0\frac{3x^4+3x^2+1}{x^2+1}\mathrm{d}x=\int_{-1}^0\left(3x^2+\frac{1}{x^2+1}\right)\mathrm{d}x$
$$=\left[x^3+\arctan x\right]_{-1}^0=1+\frac{\pi}{4}.$$
(9) $\displaystyle\int_{-\mathrm{e}-1}^{-2}\frac{\mathrm{d}x}{1+x}=\left[\ln|1+x|\right]_{-\mathrm{e}-1}^{-2}=-1.$
(10) $\displaystyle\int_0^{\frac{\pi}{4}}\tan^2\theta\mathrm{d}\theta=\int_0^{\frac{\pi}{4}}(\sec^2\theta-1)\mathrm{d}\theta=\left[\tan\theta-\theta\right]_0^{\frac{\pi}{4}}=1-\frac{\pi}{4}.$
(11) $\displaystyle\int_0^{2\pi}|\sin x|\mathrm{d}x=\int_0^{\pi}\sin x\mathrm{d}x+\int_{\pi}^{2\pi}(-\sin x)\mathrm{d}x$
$$=[-\cos x]_0^{\pi}+[\cos x]_{\pi}^{2\pi}=4.$$
(12) $\displaystyle\int_0^2 f(x)\mathrm{d}x=\int_0^1(x+1)\mathrm{d}x+\int_1^2\frac{1}{2}x^2\mathrm{d}x$
$$=\left[\frac{x^2}{2}+x\right]_0^1+\left[\frac{x^3}{6}\right]_1^2=\frac{8}{3}.$$`,
      exp: String.raw`求原函数（或利用奇偶性、对称性、三角恒等式化简）后代入上下限；三角积分注意对称区间性质。`,
      rubric: [
        {text: String.raw`第(1)–(3)小题正确`, score: 2},
        {text: String.raw`第(4)–(6)小题正确`, score: 2},
        {text: String.raw`第(7)–(8)小题正确`, score: 2},
        {text: String.raw`第(9)–(10)小题正确`, score: 2},
        {text: String.raw`第(11)–(12)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch5-2-q9',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 10,
      q: String.raw`设 $k\in\mathbf{N}_+$. 试证下列各题：
(1)$\displaystyle\int_{-\pi}^{\pi}\cos kx\mathrm{d}x=0$；　　　　（2）$\displaystyle\int_{-\pi}^{\pi}\sin kx\mathrm{d}x=0$；
(3)$\displaystyle\int_{-\pi}^{\pi}\cos^2kx\mathrm{d}x=\pi$；　　　　（4）$\displaystyle\int_{-\pi}^{\pi}\sin^2kx\mathrm{d}x=\pi$.`,
      ans: String.raw`(1) $\displaystyle\int_{-\pi}^{\pi}\cos kx\mathrm{d}x=\left[\frac{1}{k}\sin kx\right]_{-\pi}^{\pi}=0$.
(2) $\displaystyle\int_{-\pi}^{\pi}\sin kx\mathrm{d}x=\left[-\frac{1}{k}\cos kx\right]_{-\pi}^{\pi}=0$.
(3) $\displaystyle\int_{-\pi}^{\pi}\cos^2kx\mathrm{d}x=\frac{1}{2}\int_{-\pi}^{\pi}(1+\cos 2kx)\mathrm{d}x=\frac{1}{2}\int_{-\pi}^{\pi}\mathrm{d}x=\pi$，其中由(1)得到 $\displaystyle\int_{-\pi}^{\pi}\cos 2kx\mathrm{d}x=0$.
(4) $\displaystyle\int_{-\pi}^{\pi}\sin^2kx\mathrm{d}x=\frac{1}{2}\int_{-\pi}^{\pi}(1-\cos 2kx)\mathrm{d}x=\frac{1}{2}\int_{-\pi}^{\pi}\mathrm{d}x=\pi$，其中由(1)得到 $\displaystyle\int_{-\pi}^{\pi}\cos 2kx\mathrm{d}x=0$.`,
      exp: String.raw`求原函数（或利用奇偶性、对称性、三角恒等式化简）后代入上下限；三角积分注意对称区间性质。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 3},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch5-2-q10',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 10,
      q: String.raw`设 $k,l\in\mathbf{N}_+$，且 $k\neq l$. 证明：
(1)$\displaystyle\int_{-\pi}^{\pi}\cos kx\sin lx\mathrm{d}x=0$；　　　　（2）$\displaystyle\int_{-\pi}^{\pi}\cos kx\cos lx\mathrm{d}x=0$；
(3)$\displaystyle\int_{-\pi}^{\pi}\sin kx\sin lx\mathrm{d}x=0$.`,
      ans: String.raw`(1) $\displaystyle\int_{-\pi}^{\pi}\cos kx\sin lx\mathrm{d}x=\frac{1}{2}\int_{-\pi}^{\pi}[\sin(k+l)x-\sin(k-l)x]\mathrm{d}x$
$$=\frac{1}{2}\int_{-\pi}^{\pi}\sin(k+l)x\mathrm{d}x-\frac{1}{2}\int_{-\pi}^{\pi}\sin(k-l)x\mathrm{d}x$$
$$=0,$$
其中由上一题 $\displaystyle\int_{-\pi}^{\pi}\sin(k+l)x\mathrm{d}x=0$，$\displaystyle\int_{-\pi}^{\pi}\sin(k-l)x\mathrm{d}x=0$.
(2) $\displaystyle\int_{-\pi}^{\pi}\cos kx\cos lx\mathrm{d}x=\frac{1}{2}\int_{-\pi}^{\pi}[\cos(k+l)x+\cos(k-l)x]\mathrm{d}x$
$$=\frac{1}{2}\int_{-\pi}^{\pi}\cos(k+l)x\mathrm{d}x+\frac{1}{2}\int_{-\pi}^{\pi}\cos(k-l)x\mathrm{d}x$$
$$=0,$$
其中由上一题 $\displaystyle\int_{-\pi}^{\pi}\cos(k+l)x\mathrm{d}x=0$，$\displaystyle\int_{-\pi}^{\pi}\cos(k-l)x\mathrm{d}x=0$.
(3) $\displaystyle\int_{-\pi}^{\pi}\sin kx\sin lx\mathrm{d}x=-\frac{1}{2}\int_{-\pi}^{\pi}[\cos(k+l)x-\cos(k-l)x]\mathrm{d}x$
$$=-\frac{1}{2}\int_{-\pi}^{\pi}\cos(k+l)x\mathrm{d}x+\frac{1}{2}\int_{-\pi}^{\pi}\cos(k-l)x\mathrm{d}x$$
$$=0,$$
其中由上一题 $\displaystyle\int_{-\pi}^{\pi}\cos(k+l)x\mathrm{d}x=0$，$\displaystyle\int_{-\pi}^{\pi}\cos(k-l)x\mathrm{d}x=0$.`,
      exp: String.raw`求原函数（或利用奇偶性、对称性、三角恒等式化简）后代入上下限；三角积分注意对称区间性质。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 4},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 3}
      ]
    },
    {
      id: 'ch5-2-q11',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列极限：
(1)$\displaystyle\lim\limits_{x\to 0}\frac{\displaystyle\int_0^x\cos t^2\mathrm{d}t}{x}$；　　　　（2）$\displaystyle\lim\limits_{x\to 0}\frac{\left(\displaystyle\int_0^x e^{t^2}\mathrm{d}t\right)^2}{\displaystyle\int_0^x te^{2t^2}\mathrm{d}t}$.`,
      ans: String.raw`(1) $\displaystyle\lim_{x\to0}\frac{\int_0^x\cos t^2\mathrm{d}t}{x}=\lim_{x\to0}\frac{\cos x^2}{1}=1$.
(2) $\displaystyle\lim_{x\to0}\frac{\left(\int_0^x\mathrm{e}^{t^2}\mathrm{d}t\right)^2}{\int_0^x t\mathrm{e}^{2t^2}\mathrm{d}t}=\lim_{x\to0}\frac{2\mathrm{e}^{x^2}\int_0^x\mathrm{e}^{t^2}\mathrm{d}t}{x\mathrm{e}^{2x^2}}=\lim_{x\to0}\frac{2\int_0^x\mathrm{e}^{t^2}\mathrm{d}t}{x}=\lim_{x\to0}\frac{2\mathrm{e}^{x^2}}{1}=2$.`,
      exp: String.raw`检验 $\dfrac00$ 型后用洛必达法则，对变上限积分求导。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch5-2-q12',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`设
$$f(x)=\begin{cases}x^2,&x\in[0,1),\\x,&x\in[1,2].\end{cases}$$
求 $\Phi(x)=\displaystyle\int_0^x f(t)\mathrm{d}t$ 在 $[0,2]$ 上的表达式，并讨论 $\Phi(x)$ 在 $(0,2)$ 内的连续性.`,
      ans: String.raw`当 $x\in[0,1)$ 时，$\Phi(x)=\displaystyle\int_0^x t^2\mathrm{d}t=\frac{x^3}{3}$；当 $x\in[1,2]$ 时，$\Phi(x)=\displaystyle\int_0^1 t^2\mathrm{d}t+\int_1^x t\mathrm{d}t=\frac{x^2}{2}-\frac{1}{6}$，即
$$\Phi(x)=\begin{cases}\dfrac{x^3}{3}, & x\in[0,1),\\ \dfrac{x^2}{2}-\dfrac{1}{6}, & x\in[1,2].\end{cases}$$
由于 $\displaystyle\lim_{x\to1^-}\Phi(x)=\lim_{x\to1^-}\frac{x^3}{3}=\frac{1}{3}$，$\displaystyle\lim_{x\to1^+}\Phi(x)=\lim_{x\to1^+}\left(\frac{x^2}{2}-\frac{1}{6}\right)=\frac{1}{3}$，且 $\Phi(1)=\frac{1}{3}$，故函数 $\Phi(x)$ 在 $x=1$ 处连续，而在其他点处显然连续，因此函数 $\Phi(x)$ 在区间 $(0,2)$ 内连续.
注　事实上，由于 $f(x)$ 在 $(0,2)$ 内连续，故 $\Phi(x)=\displaystyle\int_0^x f(t)\mathrm{d}t$ 在 $(0,2)$ 内可导，
因此 $\Phi(x)$ 必在 $(0,2)$ 内连续. 我们甚至有以下更强的结论：
若 $f(x)$ 在 $[a,b]$ 上有界并可积，则 $\Phi(x)=\displaystyle\int_0^x f(t)\mathrm{d}t$ 在 $[a,b]$ 上连续. 按照连续函数定义不难证明这一结论. 作为练习，请读者自己证明之.`,
      exp: String.raw`按分段点分区间讨论，用积分可加性写出 $\Phi(x)$ 的分段表达式并判断连续性。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-2-q13',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`设
$$f(x)=\begin{cases}\dfrac{1}{2}\sin x,&0\leqslant x\leqslant\pi,\\0,&x<0\ \vee\ x>\pi.\end{cases}$$
求 $\Phi(x)=\displaystyle\int_0^x f(t)\mathrm{d}t$ 在 $(-\infty,+\infty)$ 内的表达式.`,
      ans: String.raw`当 $x<0$ 时，$\Phi(x)=\displaystyle\int_0^x f(t)\mathrm{d}t=0$；
当 $0\le x\le\pi$ 时，$\Phi(x)=\displaystyle\int_0^x f(t)\mathrm{d}t=\int_0^x\frac{1}{2}\sin t\mathrm{d}t=\frac{1-\cos x}{2}$；
当 $x>\pi$ 时，$\Phi(x)=\displaystyle\int_0^x f(t)\mathrm{d}t=\int_0^\pi f(t)\mathrm{d}t+\int_\pi^x f(t)\mathrm{d}t$
$$=\int_0^\pi\frac{1}{2}\sin t\mathrm{d}t=1.$$
即
$$\Phi(x)=\begin{cases}0, & x<0,\\ \dfrac{1-\cos x}{2}, & 0\le x\le\pi,\\ 1, & x>\pi.\end{cases}$$`,
      exp: String.raw`按分段点分区间讨论，用积分可加性写出 $\Phi(x)$ 的分段表达式并判断连续性。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-2-q14',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导且 $f'(x)\leqslant 0$，
$$F(x)=\frac{1}{x-a}\int_a^x f(t)\mathrm{d}t.$$
证明在 $(a,b)$ 内有 $F'(x)\leqslant 0$.`,
      ans: String.raw`$F'(x)=\dfrac{1}{(x-a)^2}\left[(x-a)f(x)-\displaystyle\int_a^x f(t)\mathrm{d}t\right]$
$$=\frac{1}{(x-a)^2}\left[(x-a)f(x)-(x-a)f(\xi)\right]\quad(\xi\in(a,x)\subset[a,b])$$
$$=\frac{x-\xi}{x-a}f'(\eta)\quad(\eta\in(\xi,x)\subset(a,b)),$$
由条件可知结论成立.`,
      exp: String.raw`求导把积分关系化为微分方程或判断导数符号，结合初始条件求解或证明。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-2-q15',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $F(x)=\displaystyle\int_0^x\frac{\sin t}{t}\mathrm{d}t$，求 $F'(0)$.`,
      ans: String.raw`$F'(0)=\displaystyle\lim_{x\to0}\frac{F(x)-F(0)}{x}=\lim_{x\to0}\frac{\int_0^x\frac{\sin t}{t}\mathrm{d}t}{x}$
$$=\lim_{x\to0}\frac{\frac{\sin x}{x}}{1}=1.$$`,
      exp: String.raw`求导把积分关系化为微分方程或判断导数符号，结合初始条件求解或证明。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-2-q16',
      point: ['第5章 定积分', '微积分基本公式与定积分计算'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x)$ 在 $[0,+\infty)$ 内连续，且 $\displaystyle\lim\limits_{x\to+\infty}f(x)=1$. 证明函数
$$y=e^{-x}\int_0^x e^t f(t)\mathrm{d}t$$
满足方程 $\dfrac{\mathrm{d}y}{\mathrm{d}x}+y=f(x)$，并求 $\displaystyle\lim\limits_{x\to+\infty}y(x)$.`,
      ans: String.raw`$\dfrac{\mathrm{d}y}{\mathrm{d}x}=-\mathrm{e}^{-x}\displaystyle\int_0^x\mathrm{e}^t f(t)\mathrm{d}t+\mathrm{e}^{-x}\cdot\mathrm{e}^x f(x)$
$$=-y+f(x),$$
因此 $y(x)$ 满足微分方程 $\dfrac{\mathrm{d}y}{\mathrm{d}x}+y=f(x)$.
由条件 $\displaystyle\lim_{x\to+\infty}f(x)=1$，从而存在 $X_0>0$，当 $x>X_0$ 时，有
$$f(x)>\frac{1}{2}.$$
因此，
$$\int_0^x\mathrm{e}^t f(t)\mathrm{d}t=\int_0^{X_0}\mathrm{e}^t f(t)\mathrm{d}t+\int_{X_0}^x\mathrm{e}^t f(t)\mathrm{d}t$$
$$\ge\int_0^{X_0}\mathrm{e}^t f(t)\mathrm{d}t+\int_{X_0}^x\frac{1}{2}\mathrm{e}^{X_0}\mathrm{d}t$$
$$=\int_0^{X_0}\mathrm{e}^t f(t)\mathrm{d}t+\frac{1}{2}\mathrm{e}^{X_0}(x-X_0),$$
故，当 $x\to+\infty$ 时，$\displaystyle\int_0^x\mathrm{e}^t f(t)\mathrm{d}t\to+\infty$，从而利用洛必达法则，有
$$\lim_{x\to+\infty}y(x)=\lim_{x\to+\infty}\frac{\int_0^x\mathrm{e}^t f(t)\mathrm{d}t}{\mathrm{e}^x}=\lim_{x\to+\infty}\frac{\mathrm{e}^x f(x)}{\mathrm{e}^x}=1.$$`,
      exp: String.raw`求导把积分关系化为微分方程或判断导数符号，结合初始条件求解或证明。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    }
  ]
};
