/* 高等数学第2章 习题2-3 高阶导数。（12题）。 */
export default {
  id: 'ch2-3',
  name: '习题2-3 高阶导数',
  questions: [
    {
      id: 'ch2-3-q1',
      point: ['第2章 导数与微分', '二阶导数计算'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数的二阶导数：
(1) $y=2x^2+\ln x$；　(2) $y=\mathrm{e}^{2x-1}$；
(3) $y=x\cos x$；　(4) $y=\mathrm{e}^{-t}\sin t$；
(5) $y=\sqrt{a^2-x^2}$；　(6) $y=\ln(1-x^2)$；
(7) $y=\tan x$；　(8) $y=\dfrac{1}{x^3+1}$；
(9) $y=(1+x^2)\arctan x$；　(10) $y=\dfrac{\mathrm{e}^x}{x}$；
(11) $y=x\mathrm{e}^{x^2}$；　(12) $y=\ln(x+\sqrt{1+x^2})$.`,
      ans: String.raw`(1) $y'=4x+\dfrac{1}{x}, y''=4-\dfrac{1}{x^2}$.
(2) $y'=\mathrm{e}^{2x-1}\cdot2=2\mathrm{e}^{2x-1}, y''=2\mathrm{e}^{2x-1}\cdot2=4\mathrm{e}^{2x-1}$.
(3) $y'=\cos x+x(-\sin x)=\cos x-x\sin x$,
$$y''=-\sin x-\sin x-x\cos x=-2\sin x-x\cos x.$$
(4) $y'=\mathrm{e}^{-t}(-1)\sin t+\mathrm{e}^{-t}\cos t=\mathrm{e}^{-t}(\cos t-\sin t)$,
$$y''=\mathrm{e}^{-t}(-1)(\cos t-\sin t)+\mathrm{e}^{-t}(-\sin t-\cos t)$$
$$=\mathrm{e}^{-t}(-2\cos t)=-2\mathrm{e}^{-t}\cos t.$$
(5) $y'=\dfrac{-2x}{2\sqrt{a^2-x^2}}=-\dfrac{x}{\sqrt{a^2-x^2}}$,
$$y''=-\frac{\sqrt{a^2-x^2}-x\cdot\dfrac{(-2x)}{2\sqrt{a^2-x^2}}}{\left(\sqrt{a^2-x^2}\right)^2}=-\frac{a^2}{(a^2-x^2)^{3/2}}.$$
(6) $y'=\dfrac{1}{1-x^2}\cdot(-2x)=\dfrac{2x}{x^2-1}$,
$$y''=\frac{2(x^2-1)-2x\cdot(2x)}{(x^2-1)^2}=-\frac{2(1+x^2)}{(1-x^2)^2}.$$
(7) $y'=\sec^2 x, y''=2\sec^2 x\tan x$.
(8) $y'=\dfrac{-3x^2}{(x^3+1)^2}$,
$$y''=-\frac{3\left[2x(x^3+1)^2-x^2\cdot2(x^3+1)\cdot3x^2\right]}{(x^3+1)^4}=\frac{6x(2x^3-1)}{(x^3+1)^3}.$$
(9) $y'=2x\arctan x+(1+x^2)\cdot\dfrac{1}{1+x^2}=2x\arctan x+1$,
$$y''=2\arctan x+2x\frac{1}{1+x^2}=2\arctan x+\frac{2x}{1+x^2}.$$
(10) $y'=\dfrac{x\mathrm{e}^x-\mathrm{e}^x}{x^2}=\dfrac{(x-1)\mathrm{e}^x}{x^2}$,
$$y''=\frac{\left[\mathrm{e}^x+(x-1)\mathrm{e}^x\right]x^2-2x(x-1)\mathrm{e}^x}{x^4}=\frac{\mathrm{e}^x(x^2-2x+2)}{x^3}.$$
(11) $y'=\mathrm{e}^{x^2}+x\mathrm{e}^{x^2}\cdot2x=(1+2x^2)\mathrm{e}^{x^2}$,
$$y''=4x\mathrm{e}^{x^2}+(1+2x^2)\mathrm{e}^{x^2}\cdot2x=2x(3+2x^2)\mathrm{e}^{x^2}.$$
(12) $y'=\dfrac{1}{x+\sqrt{1+x^2}}\left(1+\dfrac{2x}{2\sqrt{1+x^2}}\right)=\dfrac{1}{\sqrt{1+x^2}}$,
$$y''=-\frac{\dfrac{2x}{2\sqrt{1+x^2}}}{\left(\sqrt{1+x^2}\right)^2}=-\frac{x}{\sqrt{(1+x^2)^3}}.$$`,
      exp: String.raw`先求一阶导数，再对结果求导，注意乘积、指数、三角函数的导数符号。`,
      rubric: [
        {text: String.raw`第(1)–(3)小题正确`, score: 2},
        {text: String.raw`第(4)–(6)小题正确`, score: 2},
        {text: String.raw`第(7)–(8)小题正确`, score: 2},
        {text: String.raw`第(9)–(10)小题正确`, score: 2},
        {text: String.raw`第(11)–(12)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch2-3-q2',
      point: ['第2章 导数与微分', '高阶导数在一点的值'],
      type: 'calc',
      score: 6,
      q: String.raw`设 $f(x)=(x+10)^6$，求 $f'''(2)$.`,
      ans: String.raw`$f'(x)=6(x+10)^5, f''(x)=30(x+10)^4, f'''(x)=120(x+10)^3$,
$$f'''(2)=120\times12^3=207\ 360.$$`,
      exp: String.raw`逐次求导到三阶，再代入 $x=2$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch2-3-q3',
      point: ['第2章 导数与微分', '抽象函数的二阶导数'],
      type: 'calc',
      score: 10,
      q: String.raw`设 $f''(x)$ 存在，求下列函数的二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：
(1) $y=f(x^2)$；　(2) $y=\ln[f(x)]$.`,
      ans: String.raw`(1) $y'=f'(x^2)\cdot2x=2xf'(x^2)$,
$$y''=2f'(x^2)+2xf''(x^2)\cdot2x$$
$$=2f'(x^2)+4x^2f''(x^2).$$
(2) $y'=\dfrac{f'(x)}{f(x)}, y''=\dfrac{f''(x)f(x)-f'^2(x)}{f^2(x)}$.`,
      exp: String.raw`一阶用复合求导，二阶再对一阶结果求导，注意乘积法则。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch2-3-q4',
      point: ['第2章 导数与微分', '反函数的高阶导数'],
      type: 'calc',
      score: 10,
      q: String.raw`试从 $\dfrac{\mathrm{d}x}{\mathrm{d}y}=\dfrac{1}{y'}$ 导出：
(1) $\dfrac{\mathrm{d}^2x}{\mathrm{d}y^2}=\dfrac{-y''}{(y')^3}$；　(2) $\dfrac{\mathrm{d}^3x}{\mathrm{d}y^3}=\dfrac{3(y'')^2-y'y'''}{(y')^5}$.`,
      ans: String.raw`(1) $\dfrac{\mathrm{d}^2x}{\mathrm{d}y^2}=\dfrac{\mathrm{d}}{\mathrm{d}y}\left(\dfrac{\mathrm{d}x}{\mathrm{d}y}\right)=\dfrac{\mathrm{d}}{\mathrm{d}x}\left(\dfrac{1}{y'}\right)\dfrac{\mathrm{d}x}{\mathrm{d}y}=-\dfrac{y''}{(y')^2}\cdot\dfrac{1}{y'}=-\dfrac{y''}{(y')^3}$.
(2) $\dfrac{\mathrm{d}^3x}{\mathrm{d}y^3}=\dfrac{\mathrm{d}}{\mathrm{d}y}\left(\dfrac{\mathrm{d}^2x}{\mathrm{d}y^2}\right)=\dfrac{\mathrm{d}}{\mathrm{d}x}\left(\dfrac{-y''}{(y')^3}\right)\dfrac{\mathrm{d}x}{\mathrm{d}y}=-\dfrac{y'''(y')^3-y''\cdot3(y')^2y''}{(y')^6}\cdot\dfrac{1}{y'}$
$$=\frac{3(y'')^2-y'y'''}{(y')^5}.$$`,
      exp: String.raw`由 $\dfrac{\mathrm{d}x}{\mathrm{d}y}=\dfrac1{y'}$，再对 $y$ 求导时用 $\dfrac{\mathrm{d}}{\mathrm{d}y}=\dfrac1{y'}\dfrac{\mathrm{d}}{\mathrm{d}x}$。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch2-3-q5',
      point: ['第2章 导数与微分', '运动学的加速度与二阶导数'],
      type: 'calc',
      score: 8,
      q: String.raw`已知物体的运动规律为 $s=A\sin\omega t$（$A,\omega$ 是常数），求物体运动的加速度，并验证：
$$\frac{\mathrm{d}^2s}{\mathrm{d}t^2}+\omega^2 s=0.$$`,
      ans: String.raw`$\dfrac{\mathrm{d}s}{\mathrm{d}t}=A\cos\omega t\cdot\omega=A\omega\cos\omega t,\quad\dfrac{\mathrm{d}^2s}{\mathrm{d}t^2}=-A\omega^2\sin\omega t$,
故
$$\frac{\mathrm{d}^2s}{\mathrm{d}t^2}+\omega^2s=-A\omega^2\sin\omega t+\omega^2A\sin\omega t=0.$$`,
      exp: String.raw`对位移求两次导数得加速度，再验证所给关系式。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-3-q6',
      point: ['第2章 导数与微分', '相关变化率与加速度（陨星）'],
      type: 'calc',
      score: 8,
      q: String.raw`密度大的陨星进入大气层时，当它离地心为 $s\ \mathrm{km}$ 时的速度与 $\sqrt{s}$ 成反比。试证陨星的加速度与 $s^2$ 成反比。`,
      ans: String.raw`由题意知 $v=\dfrac{\mathrm{d}s}{\mathrm{d}t}=\dfrac{k}{\sqrt{s}}$，其中 $k$ 为比例系数，则
$$a=\frac{\mathrm{d}^2s}{\mathrm{d}t^2}=\frac{\mathrm{d}}{\mathrm{d}s}\left(\frac{k}{\sqrt{s}}\right)\cdot\frac{\mathrm{d}s}{\mathrm{d}t}=-\frac{1}{2}\cdot\frac{k}{s^{3/2}}\cdot\frac{k}{\sqrt{s}}=-\frac{k^2}{2s^2},$$
即陨星的加速度与 $s^2$ 成反比.`,
      exp: String.raw`由 $v=\dfrac{k}{s}$ 对 $t$ 求导，利用 $v=\dfrac{\mathrm{d}s}{\mathrm{d}t}$ 表示加速度。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-3-q7',
      point: ['第2章 导数与微分', '由速度函数求加速度'],
      type: 'calc',
      score: 8,
      q: String.raw`假设质点沿 $x$ 轴运动的速度为 $\dfrac{\mathrm{d}x}{\mathrm{d}t}=f(x)$，试求质点运动的加速度。`,
      ans: String.raw`质点运动的加速度为
$$a=\frac{\mathrm{d}^2x}{\mathrm{d}t^2}=\frac{\mathrm{d}}{\mathrm{d}x}(f(x))\frac{\mathrm{d}x}{\mathrm{d}t}=f'(x)f(x).$$`,
      exp: String.raw`由 $v=\dfrac{\mathrm{d}x}{\mathrm{d}t}=f(x)$，用链式法则 $a=\dfrac{\mathrm{d}v}{\mathrm{d}x}\cdot\dfrac{\mathrm{d}x}{\mathrm{d}t}$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-3-q8',
      point: ['第2章 导数与微分', '验证函数满足微分关系'],
      type: 'calc',
      score: 8,
      q: String.raw`验证函数 $y=C_1\mathrm{e}^{\lambda x}+C_2\mathrm{e}^{-\lambda x}$（$\lambda,C_1,C_2$ 是常数）满足关系式
$$y''-\lambda^2 y=0.$$`,
      ans: String.raw`$y'=C_1\lambda\mathrm{e}^{\lambda x}-C_2\lambda\mathrm{e}^{-\lambda x}, y''=C_1\lambda^2\mathrm{e}^{\lambda x}+C_2\lambda^2\mathrm{e}^{-\lambda x}$,
故
$$y''-\lambda^2y=C_1\lambda^2\mathrm{e}^{\lambda x}+C_2\lambda^2\mathrm{e}^{-\lambda x}-\lambda^2\left(C_1\mathrm{e}^{\lambda x}+C_2\mathrm{e}^{-\lambda x}\right)=0.$$`,
      exp: String.raw`逐次求导，代入方程左边化简验证恒等。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-3-q9',
      point: ['第2章 导数与微分', '验证函数满足微分关系'],
      type: 'calc',
      score: 6,
      q: String.raw`验证函数 $y=\mathrm{e}^x\sin x$ 满足关系式
$$y''-2y'+2y=0.$$`,
      ans: String.raw`$y'=\mathrm{e}^x\sin x+\mathrm{e}^x\cos x=\mathrm{e}^x(\sin x+\cos x)$,
$$y''=\mathrm{e}^x(\sin x+\cos x)+\mathrm{e}^x(\cos x-\sin x)=2\mathrm{e}^x\cos x,$$
故
$$y''-2y'+2y=2\mathrm{e}^x\cos x-2\mathrm{e}^x(\sin x+\cos x)+2\mathrm{e}^x\sin x=0.$$`,
      exp: String.raw`逐次求导，代入方程左边化简验证恒等。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch2-3-q10',
      point: ['第2章 导数与微分', '指定阶导数（高阶求导公式）'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数所指定的阶的导数：
(1) $y=\mathrm{e}^x\cos x$，求 $y^{(4)}$；　(2) $y=x^2\sin 2x$，求 $y^{(50)}$.`,
      ans: String.raw`(1) 利用莱布尼茨公式 $(uv)^{(n)}=\sum\limits_{k=0}^{n}C_n^k u^{(n-k)}v^{(k)}$，其中，$C_n^k=\dfrac{n(n-1)(n-2)\cdots(n-k+1)}{k!}$.
$$\left(\mathrm{e}^x\cos x\right)^{(4)}=\left(\mathrm{e}^x\right)^{(4)}\cos x+4\left(\mathrm{e}^x\right)'''(\cos x)'+\frac{4\cdot3}{2!}\left(\mathrm{e}^x\right)''(\cos x)''+$$
$$\frac{4\cdot3\cdot2}{3!}\left(\mathrm{e}^x\right)'(\cos x)'''+\mathrm{e}^x(\cos x)^{(4)}$$
$$=\mathrm{e}^x\cos x-4\mathrm{e}^x\sin x+6\mathrm{e}^x(-\cos x)+4\mathrm{e}^x\sin x+\mathrm{e}^x\cos x$$
$$=-4\mathrm{e}^x\cos x.$$
(2) 由 $(\sin 2x)^{(n)}=2^n\sin\left(2x+\dfrac{n\pi}{2}\right)$ 及莱布尼茨公式得
$$\left(x^2\sin 2x\right)^{(50)}=x^2(\sin 2x)^{(50)}+50\cdot2x(\sin 2x)^{(49)}+\frac{50\cdot49}{2!}(x^2)''(\sin 2x)^{(48)}$$
$$=2^{50}x^2\sin\left(2x+\frac{50\pi}{2}\right)+100\cdot2^{49}x\sin\left(2x+\frac{49\pi}{2}\right)+$$
$$\frac{50\cdot49}{2}\cdot2\cdot2^{48}\sin\left(2x+\frac{48\pi}{2}\right)$$
$$=2^{50}\left(-x^2\sin 2x+50x\cos 2x+\frac{1\ 225}{2}\sin 2x\right).$$`,
      exp: String.raw`用莱布尼茨公式或先求几阶找规律；$x^2\cdot 2^x$ 对 $x^2$ 用莱布尼茨公式。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch2-3-q11',
      point: ['第2章 导数与微分', '$n$ 阶导数的一般表达式'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数的 $n$ 阶导数的一般表达式：
(1) $y=x^n+a_1x^{n-1}+a_2x^{n-2}+\cdots+a_{n-1}x+a_n$（$a_1,a_2,\cdots,a_n$ 都是常数）；
(2) $y=\sin^2 x$；　(3) $y=x\ln x$；　(4) $y=x\mathrm{e}^x$.`,
      ans: String.raw`(1) $y'=nx^{n-1}+a_1(n-1)x^{n-2}+a_2(n-2)x^{n-3}+\cdots+a_{n-1}$,
$$y''=n(n-1)x^{n-2}+a_1(n-1)(n-2)x^{n-3}+\cdots+a_{n-2},$$
$$\cdots\cdots$$
$$y^{(n)}=n(n-1)(n-2)\cdots3\cdot2\cdot1=n!.$$
(2) $y=\sin^2x=\dfrac{1}{2}(1-\cos 2x)$,
$$y^{(n)}=\frac{-1}{2}\cos\left(2x+\frac{n\pi}{2}\right)\cdot2^n$$
$$=-2^{n-1}\cos\left(2x+\frac{n\pi}{2}\right).$$
(3) $y'=\ln x+x\cdot\dfrac{1}{x}=\ln x+1, y''=\dfrac{1}{x}$,
$$y^{(n)}=\frac{(-1)^{n-2}(n-2)!}{x^{n-1}}\quad(n\geqslant2).$$
(4) $y'=\mathrm{e}^x+x\mathrm{e}^x=(1+x)\mathrm{e}^x, y''=\mathrm{e}^x+(1+x)\mathrm{e}^x=(2+x)\mathrm{e}^x$.
设 $y^{(k)}=(k+x)\mathrm{e}^x$，则 $y^{(k+1)}=\mathrm{e}^x+(k+x)\mathrm{e}^x=(1+k+x)\mathrm{e}^x$，故 $y^{(n)}=(n+x)\mathrm{e}^x$.`,
      exp: String.raw`逐阶求导找规律，归纳写出 $y^{(n)}$；多项式、指数、三角乘幂分别处理。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 3},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch2-3-q12',
      point: ['第2章 导数与微分', '高阶导数在零点的值'],
      type: 'calc',
      score: 8,
      q: String.raw`求函数 $f(x)=x^2\ln(1+x)$ 在 $x=0$ 处的 $n$ 阶导数 $f^{(n)}(0)$（$n\geqslant3$）.`,
      ans: String.raw`本题可用莱布尼茨公式求解.
设 $u=\ln(1+x), v=x^2$，则 $u^{(n)}=\dfrac{(-1)^{n-1}(n-1)!}{(1+x)^n}\ (n=1,2,\cdots)$，$v'=2x, v''=2, v^{(k)}=0\ (k\geqslant3)$. 故由莱布尼茨公式，得
$$f^{(n)}(x)=\frac{(-1)^{n-1}(n-1)!}{(1+x)^n}\cdot x^2+n\frac{(-1)^{n-2}(n-2)!}{(1+x)^{n-1}}\cdot2x+$$
$$\frac{n(n-1)}{2}\cdot\frac{(-1)^{n-3}(n-3)!}{(1+x)^{n-2}}\cdot2\quad(n\geqslant3)$$
$$f^{(n)}(0)=\frac{(-1)^{n-1}n!}{n-2}\quad(n\geqslant3).$$`,
      exp: String.raw`用莱布尼茨公式展开或逐次求导找规律，再代入 $x=0$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    }
  ]
};
