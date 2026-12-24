/* 高等数学第3章 习题3-4 函数的单调性与曲线的凹凸性。（16题）。 */
export default {
  id: 'ch3-4',
  name: '习题3-4 函数的单调性与曲线的凹凸性',
  questions: [
    {
      id: 'ch3-4-q1',
      point: ['第3章 微分中值定理与导数的应用', '函数单调性的判定'],
      type: 'calc',
      score: 6,
      q: String.raw`判定函数 $f(x)=\arctan x-x$ 的单调性。`,
      ans: String.raw`$f'(x)=\dfrac{1}{1+x^2}-1=-\dfrac{x^2}{1+x^2}\leqslant0$ 且 $f'(x)=0$ 仅在 $x=0$ 时成立. 因此函数 $f(x)=\arctan x-x$ 在 $(-\infty,+\infty)$ 内单调减少.`,
      exp: String.raw`求导，解 $f'(x)>0$ 与 $f'(x)<0$ 得单调区间。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-4-q2',
      point: ['第3章 微分中值定理与导数的应用', '函数单调性的判定'],
      type: 'calc',
      score: 6,
      q: String.raw`判定函数 $f(x)=x+\cos x$ 的单调性。`,
      ans: String.raw`$f'(x)=1-\sin x\geqslant0$，且当 $x=2n\pi+\dfrac{\pi}{2}\ (n=0,\pm1,\pm2,\cdots)$ 时 $f'(x)=0$. 可以看出在 $(-\infty,+\infty)$ 的任一有限子区间上，使 $f'(x)=0$ 的点只有有限个. 因此函数 $f(x)=x+\cos x$ 在 $(-\infty,+\infty)$ 内单调增加.`,
      exp: String.raw`求导，解 $f'(x)>0$ 与 $f'(x)<0$ 得单调区间。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-4-q3',
      point: ['第3章 微分中值定理与导数的应用', '函数单调性的判定'],
      type: 'calc',
      score: 10,
      q: String.raw`确定下列函数的单调区间：
(1) $y=2x^3-6x^2-18x-7$；　(2) $y=2x+\dfrac{8}{x}\quad(x>0)$；
(3) $y=\dfrac{10}{4x^3-9x^2+6x}$；
(4) $y=\ln(x+\sqrt{1+x^2})$；
(5) $y=(x-1)(x+1)^3$；
(6) $y=\sqrt[3]{(2x-a)(a-x)^2}\quad(a>0)$；
(7) $y=x^n\mathrm{e}^{-x}\quad(n>0,x\geqslant0)$；
(8) $y=x+|\sin 2x|$。`,
      ans: String.raw`(1) 函数的定义域为 $(-\infty,+\infty)$，在 $(-\infty,+\infty)$ 内可导，且
$$y'=6x^2-12x-18=6(x-3)(x+1).$$
令 $y'=0$，得驻点 $x_1=-1,x_2=3$，这两个驻点把 $(-\infty,+\infty)$ 分成三个部分区间 $(-\infty,-1],[-1,3],[3,+\infty)$.
当 $-\infty<x<-1$ 及 $3<x<+\infty$ 时，$y'>0$，因此函数在 $(-\infty,-1],[3,+\infty)$ 上单调增加；当 $-1<x<3$ 时，$y'<0$，因此函数在 $[-1,3]$ 上单调减少.
(2) 函数的定义域为 $(0,+\infty)$，在 $(0,+\infty)$ 内可导，且
$$y'=2-\frac{8}{x^2}=\frac{2x^2-8}{x^2}=\frac{2(x-2)(x+2)}{x^2}.$$
令 $y'=0$，得驻点 $x_1=-2$（舍去），$x_2=2$. 它把 $(0,+\infty)$ 分成两个部分区间 $(0,2]$，$[2,+\infty)$.
当 $0<x<2$ 时，$y'<0$，因此函数在 $(0,2]$ 上单调减少；当 $2<x<+\infty$ 时，$y'>0$，因此函数在 $[2,+\infty)$ 上单调增加.
(3) 函数除 $x=0$ 外处处可导，且
$$y'=\frac{-10(12x^2-18x+6)}{(4x^3-9x^2+6x)^2}=\frac{-120\left(x-\frac{1}{2}\right)(x-1)}{(4x^3-9x^2+6x)^2}.$$
令 $y'=0$，得驻点 $x_1=\dfrac{1}{2},x_2=1$. 这两个驻点把区间 $(-\infty,0)$ 及 $(0,+\infty)$ 分成四个部分区间 $(-\infty,0),\left(0,\dfrac{1}{2}\right],\left[\dfrac{1}{2},1\right],[1,+\infty)$.
当 $-\infty<x<0,0<x<\dfrac{1}{2},1<x<+\infty$ 时，$y'<0$，因此函数在 $(-\infty,0),\left(0,\dfrac{1}{2}\right],[1,+\infty)$ 内单调减少；当 $\dfrac{1}{2}<x<1$ 时，$y'>0$，因此函数在 $\left[\dfrac{1}{2},1\right]$ 上单调增加.
(4) 函数在 $(-\infty,+\infty)$ 内可导，
$$y'=\frac{1}{x+\sqrt{1+x^2}}\left(1+\frac{2x}{2\sqrt{1+x^2}}\right)=\frac{1}{\sqrt{1+x^2}}>0,$$
因此函数在 $(-\infty,+\infty)$ 内单调增加.
(5) 函数在 $(-\infty,+\infty)$ 内可导，且
$$y'=(x+1)^3+(x-1)\cdot3(x+1)^2$$
$$=(x+1)^2(4x-2)=4(x+1)^2\left(x-\frac{1}{2}\right).$$
令 $y'=0$，得驻点 $x_1=-1,x_2=\dfrac{1}{2}$，这两个驻点把区间 $(-\infty,+\infty)$ 分成三个部分区间 $(-\infty,-1],\left[-1,\dfrac{1}{2}\right]$ 及 $\left[\dfrac{1}{2},+\infty\right)$.
当 $-\infty<x<-1$ 及 $-1<x<\dfrac{1}{2}$ 时，$y'<0$，因此函数在 $\left(-\infty,\dfrac{1}{2}\right]$ 上单调减少；当 $\dfrac{1}{2}<x<+\infty$ 时，$y'>0$，因此函数在 $\left[\dfrac{1}{2},+\infty\right)$ 上单调增加.
(6) 函数在 $x_1=\dfrac{a}{2},x_2=a$ 处不可导且在 $\left(-\infty,\dfrac{a}{2}\right),\left(\dfrac{a}{2},a\right),(a,+\infty)$ 内可导，$y'=\dfrac{-6\left(x-\frac{2a}{3}\right)}{3\sqrt[3]{(2x-a)^2(a-x)}}$.
令 $y'=0$，得驻点 $x_3=\dfrac{2a}{3}$，这个驻点及 $x_1=\dfrac{a}{2},x_2=a$ 把区间 $(-\infty,+\infty)$ 分成四个部分区间 $\left(-\infty,\dfrac{a}{2}\right],\left[\dfrac{a}{2},\dfrac{2a}{3}\right],\left[\dfrac{2a}{3},a\right],[a,+\infty)$.
当 $-\infty<x<\dfrac{a}{2}$ 及 $\dfrac{a}{2}<x<\dfrac{2a}{3},a<x<+\infty$ 时，$y'>0$，因此函数在 $\left(-\infty,\dfrac{2a}{3}\right],[a,+\infty)$ 上单调增加；当 $\dfrac{2a}{3}<x<a$ 时，$y'<0$，因此函数在 $\left[\dfrac{2a}{3},a\right]$ 上单调减少.
(7) 函数在 $[0,+\infty)$ 内可导，且
$$y'=nx^{n-1}\mathrm{e}^{-x}-x^n\mathrm{e}^{-x}=x^{n-1}\mathrm{e}^{-x}(n-x).$$
令 $y'=0$，得驻点 $x_1=n$，这个驻点把区间 $[0,+\infty)$ 分成两个部分区间 $[0,n],[n,+\infty)$.
当 $0<x<n$ 时，$y'>0$，因此函数在 $[0,n]$ 上单调增加；当 $n<x<+\infty$ 时，$y'<0$，因此函数在 $[n,+\infty)$ 上单调减少.
(8) 函数的定义域为 $(-\infty,+\infty)$，且
$$y=\begin{cases}x+\sin 2x, & n\pi\leqslant x\leqslant n\pi+\dfrac{\pi}{2},\\[4pt]x-\sin 2x, & n\pi+\dfrac{\pi}{2}<x\leqslant(n+1)\pi\end{cases}\quad(n=0,\pm1,\pm2,\cdots),$$
$$y'=\begin{cases}1+2\cos 2x, & n\pi<x<n\pi+\dfrac{\pi}{2},\\[4pt]1-2\cos 2x, & n\pi+\dfrac{\pi}{2}<x<(n+1)\pi\end{cases}\quad(n=0,\pm1,\pm2,\cdots),$$
令 $y'=0$，得驻点 $x=n\pi+\dfrac{\pi}{3}$ 及 $x=n\pi+\dfrac{5\pi}{6}$，按照这些驻点将区间 $(-\infty,+\infty)$ 分成下列部分区间
$$\left[n\pi,n\pi+\frac{\pi}{3}\right],\left[n\pi+\frac{\pi}{3},n\pi+\frac{\pi}{2}\right],\left[n\pi+\frac{\pi}{2},n\pi+\frac{5\pi}{6}\right],\left[n\pi+\frac{5\pi}{6},(n+1)\pi\right]$$
$$(n=0,\pm1,\pm2,\cdots).$$
当 $n\pi<x<n\pi+\dfrac{\pi}{3}$ 时，$y'>0$，因此函数在 $\left[n\pi,n\pi+\dfrac{\pi}{3}\right]$ 上单调增加；
当 $n\pi+\dfrac{\pi}{3}<x<n\pi+\dfrac{\pi}{2}$ 时，$y'<0$，因此函数在 $\left[n\pi+\dfrac{\pi}{3},n\pi+\dfrac{\pi}{2}\right]$ 上单调减少；
当 $n\pi+\dfrac{\pi}{2}<x<n\pi+\dfrac{5\pi}{6}$ 时，$y'>0$，因此函数在 $\left[n\pi+\dfrac{\pi}{2},n\pi+\dfrac{5\pi}{6}\right]$ 上单调增加；
当 $n\pi+\dfrac{5\pi}{6}<x<(n+1)\pi$ 时，$y'<0$，因此函数在 $\left[n\pi+\dfrac{5\pi}{6},(n+1)\pi\right]$ 上单调减少.
综上可知，函数在 $\left[\dfrac{k\pi}{2},\dfrac{k\pi}{2}+\dfrac{\pi}{3}\right]$ 上单调增加，在 $\left[\dfrac{k\pi}{2}+\dfrac{\pi}{3},\dfrac{k\pi}{2}+\dfrac{\pi}{2}\right]$ 上单调减少 $(k=0,\pm1,\pm2,\cdots)$.`,
      exp: String.raw`求导，解 $f'(x)>0$ 与 $f'(x)<0$ 得单调区间。`,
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
      id: 'ch3-4-q4',
      point: ['第3章 微分中值定理与导数的应用', '由函数图形判断导函数图形'],
      type: 'calc',
      score: 8,
      q: String.raw`设函数 $f(x)$ 在定义域内可导，$y=f(x)$ 的图形如图 3-9 所示，则导函数 $f'(x)$ 的图形为图 3-10 中所示的四个图形中的哪一个？`,
      ans: String.raw`由所给图形知，当 $x<0$ 时，$y=f(x)$ 单调增加，从而 $f'(x)\geqslant0$，故排除（A），（C）；当 $x>0$ 时，随着 $x$ 增大，$y=f(x)$ 先单调增加，然后单调减少，再单调增加，因此随着 $x$ 增大，先有 $f'(x)\geqslant0$，然后 $f'(x)\leqslant0$，继而又有 $f'(x)\geqslant0$，故应选（D）.`,
      exp: String.raw`由原函数增减定导数符号，由极值点定导数为零，由增减快慢判断导数变化。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch3-4-q5',
      point: ['第3章 微分中值定理与导数的应用', '用单调性证明不等式'],
      type: 'calc',
      score: 10,
      q: String.raw`证明下列不等式：
(1) 当 $x>0$ 时，$1+\dfrac{1}{2}x>\sqrt{1+x}$；
(2) 当 $x>0$ 时，$1+x\ln(x+\sqrt{1+x^2})>\sqrt{1+x^2}$；
(3) 当 $0<x<\dfrac{\pi}{2}$ 时，$\sin x+\tan x>2x$；
(4) 当 $0<x<\dfrac{\pi}{2}$ 时，$\tan x>x+\dfrac{1}{3}x^3$；
(5) 当 $x>4$ 时，$2^x>x^2$。`,
      ans: String.raw`(1) 取 $f(t)=1+\dfrac{1}{2}t-\sqrt{1+t},t\in[0,x]$.
$$f'(t)=\frac{1}{2}-\frac{1}{2\sqrt{1+t}}=\frac{\sqrt{1+t}-1}{2\sqrt{1+t}}>0,\quad t\in(0,x).$$
因此，函数 $f(t)$ 在 $[0,x]$ 上单调增加，故当 $x>0$ 时，$f(x)>f(0)$，即
$$1+\frac{1}{2}x-\sqrt{1+x}>1+\frac{1}{2}\cdot0-\sqrt{1+0}=0,$$
亦即 $1+\dfrac{x}{2}>\sqrt{1+x}\quad(x>0)$.
(2) 取 $f(t)=1+t\ln(t+\sqrt{1+t^2})-\sqrt{1+t^2},t\in[0,x]$.
$$f'(t)=\ln(t+\sqrt{1+t^2})+\frac{t}{\sqrt{1+t^2}}-\frac{t}{\sqrt{1+t^2}}=\ln(t+\sqrt{1+t^2})>0,t\in(0,x).$$
因此，函数 $f(t)$ 在 $[0,x]$ 上单调增加，故当 $x>0$ 时，$f(x)>f(0)$，即
$$1+x\ln(x+\sqrt{1+x^2})-\sqrt{1+x^2}>1+0-1=0,$$
亦即 $1+x\ln(x+\sqrt{1+x^2})>\sqrt{1+x^2}\quad(x>0)$.
(3) 取 $f(x)=\sin x+\tan x-2x,x\in\left(0,\dfrac{\pi}{2}\right)$.
$$f'(x)=\cos x+\sec^2 x-2,$$
$$f''(x)=-\sin x+2\sec^2 x\tan x=\sin x(2\sec^3 x-1)>0,\quad x\in\left(0,\frac{\pi}{2}\right).$$
因此，$f'(x)$ 在 $\left[0,\dfrac{\pi}{2}\right)$ 上单调增加，故当 $x\in\left(0,\dfrac{\pi}{2}\right)$ 时 $f'(x)>f'(0)=0$，从而 $f(x)$ 在 $\left[0,\dfrac{\pi}{2}\right]$ 上单调增加，即 $f(x)>f(0)=0$，亦即
$$\sin x+\tan x-2x>0,x\in\left(0,\frac{\pi}{2}\right),$$
所以，$\sin x+\tan x>2x,x\in\left(0,\dfrac{\pi}{2}\right)$.
(4) 取 $f(x)=\tan x-x-\dfrac{1}{3}x^3,x\in\left[0,\dfrac{\pi}{2}\right)$.
$$f'(x)=\sec^2 x-1-x^2=\tan^2 x-x^2=(\tan x-x)(\tan x+x).$$
由
$$g'(x)=(\tan x-x)'=\sec^2 x-1=\tan^2 x>0$$
知 $g(x)=\tan x-x$ 在 $\left[0,\dfrac{\pi}{2}\right)$ 上单调增加，即
$$g(x)=\tan x-x>g(0)=0.$$
故 $f'(x)>0,x\in\left(0,\dfrac{\pi}{2}\right)$. 从而 $f(x)$ 在 $\left[0,\dfrac{\pi}{2}\right)$ 上单调增加，因此 $f(x)>f(0)$，$x\in\left(0,\dfrac{\pi}{2}\right)$. 即当 $0<x<\dfrac{\pi}{2}$ 时，$\tan x-x-\dfrac{1}{3}x^3>0$. 从而
$$\tan x>x+\frac{1}{3}x^3\quad\left(0<x<\frac{\pi}{2}\right).$$
(5) 取 $f(t)=t\ln 2-2\ln t,t\in[4,x]$.
$$f'(t)=\ln 2-\frac{2}{t}=\frac{\ln 4}{2}-\frac{2}{x}>\frac{\ln \mathrm{e}}{2}-\frac{2}{4}=0,$$
故当 $x>4$ 时，$f(x)$ 单调增加，从而 $f(x)>f(4)=0$，即
$$x\ln 2-2\ln x>0,$$
亦即 $2^x>x^2\ (x>4)$.`,
      exp: String.raw`移项构造辅助函数，求导判断单调性，再与端点值比较。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 2},
        {text: String.raw`第(2)小题正确`, score: 2},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2},
        {text: String.raw`第(5)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch3-4-q6',
      point: ['第3章 微分中值定理与导数的应用', '方程实根个数（单调性讨论）'],
      type: 'calc',
      score: 6,
      q: String.raw`讨论方程 $\ln x=ax$（其中 $a>0$）有几个实根？`,
      ans: String.raw`取函数 $f(x)=\ln x-ax,x\in(0,+\infty)$.
$$f'(x)=\frac{1}{x}-a.$$
令 $f'(x)=0$，得驻点 $x=\dfrac{1}{a}$.
当 $0<x<\dfrac{1}{a}$ 时 $f'(x)>0$，因此函数 $f(x)$ 在 $\left(0,\dfrac{1}{a}\right)$ 内单调增加；当 $\dfrac{1}{a}<x<+\infty$ 时 $f'(x)<0$，因此函数 $f(x)$ 在 $\left(\dfrac{1}{a},+\infty\right)$ 内单调减少. 从而 $f\left(\dfrac{1}{a}\right)$ 为最大值，又 $\lim\limits_{x\to0^+}f(x)=-\infty,\lim\limits_{x\to+\infty}f(x)=-\infty$，故
当 $f\left(\dfrac{1}{a}\right)=\ln\dfrac{1}{a}-1=0$，即 $a=\dfrac{1}{\mathrm{e}}$ 时，曲线 $y=\ln x-ax$ 与 $x$ 轴仅有一个交点，这时，原方程有惟一实根.
当 $f\left(\dfrac{1}{a}\right)=\ln\dfrac{1}{a}-1>0$，即 $0<a<\dfrac{1}{\mathrm{e}}$ 时，曲线 $y=\ln x-ax$ 与 $x$ 轴有两个交点，这
时，原方程有两个实根.
当 $f\left(\dfrac{1}{a}\right)=\ln\dfrac{1}{a}-1<0$，即 $a>\dfrac{1}{\mathrm{e}}$ 时，曲线 $y=\ln x-ax$ 与 $x$ 轴没有交点，这时，原方程没有实根.`,
      exp: String.raw`设 $f(x)=\sin x-ax$，求导并按 $a$ 的范围讨论单调性与极值，结合端点极限判断交点个数。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-4-q7',
      point: ['第3章 微分中值定理与导数的应用', '单调函数的导函数单调性辨析'],
      type: 'calc',
      score: 6,
      q: String.raw`单调函数的导函数是否必为单调函数？研究下面的例子：
$$f(x)=x+\sin x.$$`,
      ans: String.raw`单调函数的导函数不一定是单调函数. 例如函数 $f(x)=x+\sin x$，由于 $f'(x)=1+\cos x\geqslant0$，且 $f'(x)$ 在任何有限区间内只有有限个零点. 因此函数 $f(x)$ 在 $(-\infty,+\infty)$ 内为单调增加函数. 但它的导函数 $f'(x)=1+\cos x$ 在 $(-\infty,+\infty)$ 内却不是单调函数.`,
      exp: String.raw`求导说明 $f'(x)=1+\cos x\ge0$ 但 $f'(x)$ 不单调，由此否定。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-4-q8',
      point: ['第3章 微分中值定理与导数的应用', '导数几乎处处非负推出单调'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $I$ 为任一无穷区间，函数 $f(x)$ 在区间 $I$ 上连续，$I$ 内可导。试证明：如果 $f(x)$ 在 $I$ 的任一有限的子区间上 $f'(x)\geqslant0$（或 $f'(x)\leqslant0$），且等号仅在有限多个点处成立，那么 $f(x)$ 在区间 $I$ 上单调增加（或单调减少）。`,
      ans: String.raw`在 $I$ 内任取两点 $x_1,x_2$，不妨设 $x_1<x_2$. 在 $[x_1,x_2]$ 上应用拉格朗日中值定理，得到
$$f(x_2)-f(x_1)=f'(\xi)(x_2-x_1)\geqslant0$$
（或 $\leqslant0$），其中 $\xi\in(x_1,x_2)$，即 $f(x_2)\geqslant f(x_1)$（或 $f(x_2)\leqslant f(x_1)$），因此，$f(x)$ 在 $I$ 上单调不减（或单调不增），从而对任一 $x\in[x_1,x_2]$，有
$$f(x_2)\geqslant f(x)\geqslant f(x_1)$$
（或 $f(x_2)\leqslant f(x)\leqslant f(x_1)$）.
若 $f(x_1)=f(x_2)$，则有 $f(x)\equiv f(x_1),x\in[x_1,x_2]$，故 $f'(x)\equiv0,x\in[x_1,x_2]$，这与 $f'(x)=0$ 在 $I$ 的任一有限子区间上仅在有限多个点处成立的假定相矛盾，因此 $f(x_2)>f(x_1)$（或 $f(x_2)<f(x_1)$），即 $f(x)$ 在区间 $I$ 上单调增加（或单调减少）.`,
      exp: String.raw`在任意有限子区间上用拉格朗日中值定理，说明 $f(x_2)-f(x_1)\ge0$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch3-4-q9',
      point: ['第3章 微分中值定理与导数的应用', '曲线的凹凸性与拐点'],
      type: 'calc',
      score: 10,
      q: String.raw`判定下列曲线的凹凸性：
(1) $y=4x-x^2$；　(2) $y=\mathrm{sh}\,x$；
(3) $y=x+\dfrac{1}{x}\quad(x>0)$；　(4) $y=\arctan x$。`,
      ans: String.raw`(1) $y'=4-2x,y''=-2<0$. 故曲线 $y=4x-x^2$ 在 $(-\infty,+\infty)$ 内是凸的.
(2) $y'=\mathrm{ch}\,x,y''=\mathrm{sh}\,x$，令 $y''=0$，得 $x=0$.
当 $-\infty<x<0$ 时，$y''<0$，曲线 $y=\mathrm{sh}\,x$ 在 $(-\infty,0]$ 上是凸的.
当 $0<x<+\infty$ 时，$y''>0$，曲线 $y=\mathrm{sh}\,x$ 在 $[0,+\infty)$ 上是凹的.
(3) $y'=1-\dfrac{1}{x^2},y''=\dfrac{2}{x^3}>0(x>0)$，故曲线 $y=x+\dfrac{1}{x}$ 在 $(0,+\infty)$ 内是凹的.
(4) $y'=\arctan x+\dfrac{x}{1+x^2},y''=\dfrac{1}{1+x^2}+\dfrac{1+x^2-x\cdot2x}{(1+x^2)^2}=\dfrac{2}{(1+x^2)^2}>0$，
故曲线 $y=x\arctan x$ 在 $(-\infty,+\infty)$ 内是凹的.`,
      exp: String.raw`求二阶导数，由 $f''$ 的符号判断凹凸区间；$f''=0$ 且两侧变号处为拐点。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 3},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch3-4-q10',
      point: ['第3章 微分中值定理与导数的应用', '曲线的凹凸性与拐点'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数图形的拐点及凹或凸的区间：
(1) $y=x^3-5x^2+3x+5$；　(2) $y=x\mathrm{e}^{-x}$；
(3) $y=(x+1)^4+\mathrm{e}^x$；　(4) $y=\ln(x^2+1)$；
(5) $y=\mathrm{e}^{\arctan x}$；　(6) $y=x^4(12\ln x-7)$。`,
      ans: String.raw`(1) $y'=3x^2-10x+3,y''=6x-10$，令 $y''=0$ 得 $x=\dfrac{5}{3}$.
当 $-\infty<x<\dfrac{5}{3}$ 时，$y''<0$，因此曲线在 $\left(-\infty,\dfrac{5}{3}\right]$ 上是凸的；当 $\dfrac{5}{3}<x<+\infty$ 时，$y''>0$，因此曲线在 $\left[\dfrac{5}{3},+\infty\right)$ 上是凹的. 故点 $\left(\dfrac{5}{3},\dfrac{20}{27}\right)$ 为拐点.
(2) $y'=\mathrm{e}^{-x}-x\mathrm{e}^{-x}=(1-x)\mathrm{e}^{-x},y''=-\mathrm{e}^{-x}+(1-x)(-\mathrm{e}^{-x})=\mathrm{e}^{-x}(x-2)$.
令 $y''=0$，得 $x=2$.
当 $-\infty<x<2$ 时，$y''<0$，因此曲线在 $(-\infty,2]$ 上是凸的；当 $2<x<+\infty$ 时，$y''>0$，因此曲线在 $(2,+\infty)$ 上是凹的. 故点 $\left(2,\dfrac{2}{\mathrm{e}^2}\right)$ 为拐点.
(3) $y'=4(x+1)^3+\mathrm{e}^x,y''=12(x+1)^2+\mathrm{e}^x>0$，因此曲线在 $(-\infty,+\infty)$ 内是凹的，曲线没有拐点.
(4) $y'=\dfrac{2x}{x^2+1},y''=\dfrac{2(x^2+1)-2x\cdot2x}{(x^2+1)^2}=\dfrac{-2(x-1)(x+1)}{(x^2+1)^2}$.
令 $y''=0$，得 $x_1=-1,x_2=1$.
当 $-\infty<x<-1$ 时，$y''<0$，因此曲线在 $(-\infty,-1]$ 上是凸的；当 $-1<x<1$ 时，$y''>0$，因此曲线在 $[-1,1]$ 上是凹的；当 $1<x<+\infty$ 时，$y''<0$，因此曲线在 $[1,+\infty)$ 上是凸的. 曲线有两个拐点，分别为 $(-1,\ln 2),(1,\ln 2)$.
(5) $y'=\mathrm{e}^{\arctan x}\dfrac{1}{1+x^2},y''=\dfrac{-2\mathrm{e}^{\arctan x}\left(x-\dfrac{1}{2}\right)}{(1+x^2)^2}$，令 $y''=0$，得 $x=\dfrac{1}{2}$.
当 $-\infty<x<\dfrac{1}{2}$ 时，$y''>0$，因此曲线在 $\left(-\infty,\dfrac{1}{2}\right]$ 上是凹的；当 $\dfrac{1}{2}<x<+\infty$ 时，$y''<0$，因此曲线在 $\left[\dfrac{1}{2},+\infty\right)$ 上是凸的. 故点 $\left(\dfrac{1}{2},\mathrm{e}^{\arctan \frac{1}{2}}\right)$ 为拐点.
(6) $y'=4x^3(12\ln x-7)+x^4\cdot12\dfrac{1}{x}=4x^3(12\ln x-4)$，
$$y''=12x^2(12\ln x-4)+4x^3\cdot12\frac{1}{x}=144x^2\ln x(x>0).$$
令 $y''=0$，得 $x=1$.
当 $0<x<1$ 时，$y''<0$，因此曲线在 $(0,1]$ 上是凸的；当 $1<x<+\infty$ 时，$y''>0$，因此曲线在 $[1,+\infty)$ 上是凹的. 故点 $(1,-7)$ 为拐点.`,
      exp: String.raw`求二阶导数，由 $f''$ 的符号判断凹凸区间；$f''=0$ 且两侧变号处为拐点。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 2},
        {text: String.raw`第(2)小题正确`, score: 2},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2},
        {text: String.raw`第(5)小题正确`, score: 1},
        {text: String.raw`第(6)小题正确`, score: 1}
      ]
    },
    {
      id: 'ch3-4-q11',
      point: ['第3章 微分中值定理与导数的应用', '用凹凸性证明不等式'],
      type: 'calc',
      score: 10,
      q: String.raw`利用函数图形的凹凸性，证明下列不等式：
(1) $\dfrac{1}{2}(x^n+y^n)>\left(\dfrac{x+y}{2}\right)^n\quad(x>0,y>0,x\neq y,n>1)$；
(2) $\dfrac{\mathrm{e}^x+\mathrm{e}^y}{2}>\mathrm{e}^{\frac{x+y}{2}}\quad(x\neq y)$；
(3) $x\ln x+y\ln y>(x+y)\ln\dfrac{x+y}{2}\quad(x>0,y>0,x\neq y)$。`,
      ans: String.raw`(1) 取函数 $f(t)=t^n,t\in(0,+\infty)$.
$$f'(t)=nt^{n-1},f''(t)=n(n-1)t^{n-2},t\in(0,+\infty).$$
当 $n>1$ 时 $f''(t)>0,t\in(0,+\infty)$. 因此 $f(t)=t^n$ 在 $(0,+\infty)$ 内图形是凹的，故对任何 $x>0,y>0,x\neq y$, 恒有
$$\frac{1}{2}[f(x)+f(y)]>f\left(\frac{x+y}{2}\right),$$
即 $\dfrac{1}{2}(x^n+y^n)>\left(\dfrac{x+y}{2}\right)^n\quad(x>0,y>0,x\neq y,n>1)$.
(2) 取函数 $f(t)=\mathrm{e}^t,t\in(-\infty,+\infty)$. $f'(t)=\mathrm{e}^t,f''(t)=\mathrm{e}^t>0,t\in(-\infty,+\infty)$. 因此 $f(t)=\mathrm{e}^t$ 在 $(-\infty,+\infty)$ 内图形是凹的，故对任何 $x,y\in(-\infty,+\infty),x\neq y$, 恒有 $\dfrac{1}{2}[f(x)+f(y)]>f\left(\dfrac{x+y}{2}\right)$, 即
$$\frac{1}{2}(\mathrm{e}^x+\mathrm{e}^y)>\mathrm{e}^{\frac{x+y}{2}}\quad(x\neq y).$$
(3) 取函数 $f(t)=t\ln t,t\in(0,+\infty),f'(t)=\ln t+1,f''(t)=\dfrac{1}{t}>0$, $t\in(0,+\infty)$, 因此 $f(t)=t\ln t$ 在 $(0,+\infty)$ 内图形是凹的，故对任何 $x,y\in(0,+\infty),x\neq y$, 恒有 $\dfrac{1}{2}[f(x)+f(y)]>f\left(\dfrac{x+y}{2}\right)$, 即
$$\frac{1}{2}(x\ln x+y\ln y)>\frac{x+y}{2}\ln\frac{x+y}{2},$$
亦即
$$x\ln x+y\ln y>(x+y)\ln\frac{x+y}{2}\quad(x\neq y).$$`,
      exp: String.raw`设对应函数并判断凸性，代入凸函数定义或 Jensen 不等式。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 4},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 3}
      ]
    },
    {
      id: 'ch3-4-q12',
      point: ['第3章 微分中值定理与导数的应用', '证明三个拐点共线'],
      type: 'calc',
      score: 6,
      q: String.raw`试证明曲线 $y=\dfrac{x-1}{x^2+1}$ 有三个拐点位于同一直线上。`,
      ans: String.raw`$y'=\dfrac{(x^2+1)-2x(x-1)}{(x^2+1)^2}=\dfrac{-x^2+2x+1}{(x^2+1)^2}$,
$$y''=\frac{(-2x+2)(x^2+1)^2-2(x^2+1)\cdot2x(-x^2+2x+1)}{(x^2+1)^4}$$
$$=\frac{2x^3-6x^2-6x+2}{(x^2+1)^3}$$
$$=\frac{2(x+1)\left[x-(2-\sqrt3)\right]\left[x-(2+\sqrt3)\right]}{(x^2+1)^3}.$$
令 $y''=0$, 得 $x_1=-1,x_2=2-\sqrt3,x_3=2+\sqrt3$.
当 $-\infty<x<-1$ 时，$y''<0$，因此曲线在 $(-\infty,-1]$ 上是凸的；
当 $-1<x<2-\sqrt3$ 时，$y''>0$，因此曲线在 $[-1,2-\sqrt3]$ 上是凹的；
当 $2-\sqrt3<x<2+\sqrt3$ 时，$y''<0$，因此曲线在 $[2-\sqrt3,2+\sqrt3]$ 上是凸的；
当 $2+\sqrt3<x<+\infty$ 时，$y''>0$，因此曲线在 $[2+\sqrt3,+\infty)$ 上是凹的，
故曲线有三个拐点，分别为 $(-1,-1),\left(2-\sqrt3,\dfrac{1-\sqrt3}{4(2-\sqrt3)}\right),\left(2+\sqrt3,\dfrac{1+\sqrt3}{4(2+\sqrt3)}\right)$.
由于
$$\frac{\frac{1-\sqrt3}{4(2-\sqrt3)}-(-1)}{2-\sqrt3-(-1)}=\frac{\frac{1+\sqrt3}{4(2+\sqrt3)}-(-1)}{2+\sqrt3-(-1)}=\frac{1}{4},$$
故这三个拐点在一条直线上.`,
      exp: String.raw`求二阶导数找三个拐点坐标，验证两两斜率相等。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-4-q13',
      point: ['第3章 微分中值定理与导数的应用', '由拐点条件确定参数'],
      type: 'calc',
      score: 6,
      q: String.raw`问 $a,b$ 为何值时，点 $(1,3)$ 为曲线 $y=ax^3+bx^2$ 的拐点？`,
      ans: String.raw`$y'=3ax^2+2bx,y''=6ax+2b=6a\left(x+\dfrac{b}{3a}\right)$.
令 $y''=0$, 得 $x_0=-\dfrac{b}{3a}$.
当 $-\infty<x<-\dfrac{b}{3a}$ 时，$y''<0$，因此曲线在 $\left(-\infty,-\dfrac{b}{3a}\right]$ 上是凸的；
当 $-\dfrac{b}{3a}<x<+\infty$ 时，$y''>0$，因此曲线在 $\left[-\dfrac{b}{3a},+\infty\right)$ 上是凹的；
当 $x_0=-\dfrac{b}{3a}$ 时，$y_0=a\left(-\dfrac{b}{3a}\right)^3+b\left(-\dfrac{b}{3a}\right)^2=\dfrac{2b^3}{27a^2}$. 由于 $y''$ 在 $x_0$ 的两侧变号，故点 $\left(-\dfrac{b}{3a},\dfrac{2b^3}{27a^2}\right)$ 为曲线的惟一拐点.
从而要使点 $(1,3)$ 为拐点，则 $\begin{cases}-\dfrac{b}{3a}=1,\\[4pt]\dfrac{2b^3}{27a^2}=3,\end{cases}$ 解得 $a=-\dfrac{3}{2},b=\dfrac{9}{2}$.`,
      exp: String.raw`拐点处二阶导数为零（或不存在）且两侧变号，列方程解参数并验证。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-4-q14',
      point: ['第3章 微分中值定理与导数的应用', '由拐点条件确定参数'],
      type: 'calc',
      score: 8,
      q: String.raw`试决定曲线 $y=ax^3+bx^2+cx+d$ 中的 $a,b,c,d$，使得 $x=-2$ 处曲线有水平切线，$(1,-10)$ 为拐点，且点 $(-2,44)$ 在曲线上。`,
      ans: String.raw`$y'=3ax^2+2bx+c,y''=6ax+2b$.
根据题意有 $y(-2)=44,y'(-2)=0,y(1)=-10,y''(1)=0$, 即
$$\begin{cases}-8a+4b-2c+d=44,\\12a-4b+c=0,\\a+b+c+d=-10,\\6a+2b=0.\end{cases}$$
解此方程组得 $a=1,b=-3,c=-24,d=16$.`,
      exp: String.raw`拐点处二阶导数为零（或不存在）且两侧变号，列方程解参数并验证。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch3-4-q15',
      point: ['第3章 微分中值定理与导数的应用', '由拐点条件确定参数'],
      type: 'calc',
      score: 6,
      q: String.raw`试决定 $y=k(x^2-3)^2$ 中 $k$ 的值，使曲线的拐点处的法线通过原点。`,
      ans: String.raw`$y'=2k(x^2-3)\cdot2x=4kx(x^2-3),y''=4k(x^2-3)+4kx\cdot2x=12k(x-1)(x+1)$.
令 $y''=0$, 得 $x_1=-1,x_2=1$.
当 $-\infty<x<-1$ 时，$y''>0$，因此曲线在 $(-\infty,-1]$ 上是凹的；当 $-1<x<1$ 时，$y''<0$，因此曲线在 $[-1,1]$ 上是凸的；当 $1<x<+\infty$ 时，$y''>0$，因此曲线在 $[1,+\infty)$ 上是凹的，从而知 $(-1,4k),(1,4k)$ 为曲线的拐点.
由 $y'|_{x=-1}=8k$ 知过点 $(-1,4k)$ 的法线方程为
$$Y-4k=-\frac{1}{8k}(X+1).$$
要使该法线过原点，则 $(0,0)$ 应满足这方程，将 $X=0,Y=0$ 代入上式，得
$$k=\pm\frac{\sqrt2}{8}.$$
由 $y'|_{x=1}=-8k$ 知，过点 $(1,4k)$ 的法线方程为
$$Y-4k=\frac{1}{8k}(X-1).$$
同理，要使该法线过原点，将 $X=0,Y=0$ 代入上式得 $k=\pm\dfrac{\sqrt2}{8}$. 所以，当 $k=\pm\dfrac{\sqrt2}{8}$ 时，该曲线的拐点处的法线通过原点.`,
      exp: String.raw`拐点处二阶导数为零（或不存在）且两侧变号，列方程解参数并验证。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-4-q16',
      point: ['第3章 微分中值定理与导数的应用', '三阶导数与拐点判定'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $y=f(x)$ 在 $x=x_0$ 的某邻域内具有三阶连续导数，如果 $f''(x_0)=0$，而 $f'''(x_0)\neq0$，试问 $(x_0,f(x_0))$ 是否为拐点？为什么？`,
      ans: String.raw`已知 $f'''(x_0)\neq0$, 不妨设 $f'''(x_0)>0$, 由于 $f'''(x)$ 在 $x=x_0$ 的某个邻域内连续，因此必存在 $\delta>0$, 当 $x\in(x_0-\delta,x_0+\delta)$ 时 $f'''(x)>0$, 故在 $(x_0-\delta,x_0+\delta)$ 内 $f''(x)$ 单调增加. 又已知 $f''(x_0)=0$, 从而当 $x\in(x_0-\delta,x_0)$ 时 $f''(x)<f''(x_0)=0$, 即函数 $f(x)$ 在 $(x_0-\delta,x_0)$ 内的图形是凸的，当 $x\in(x_0,x_0+\delta)$ 时 $f''(x)>f''(x_0)=0$, 即函数 $f(x)$ 在 $(x_0,x_0+\delta)$ 内的图形是凹的，所以点 $(x_0,f(x_0))$ 为曲线的拐点.`,
      exp: String.raw`由 $f''(x_0)=0$、$f'''(x_0)\ne0$ 知 $f''$ 在 $x_0$ 两侧变号，故为拐点。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    }
  ]
};
