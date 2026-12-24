/* 高等数学第2章 习题2-1 导数概念。（20题）。 */
export default {
  id: 'ch2-1',
  name: '习题2-1 导数概念',
  questions: [
    {
      id: 'ch2-1-q1',
      point: ['第2章 导数与微分', '导数的实际意义与变化率'],
      type: 'calc',
      score: 8,
      q: String.raw`设物体绕定轴旋转，在时间区间 $[0,t]$ 上转过角度 $\theta$，从而转角 $\theta$ 是 $t$ 的函数：$\theta=\theta(t)$。如果旋转是匀速的，那么称 $\omega=\dfrac{\theta}{t}$ 为该物体旋转的角速度。如果旋转是非匀速的，应怎样确定该物体在时刻 $t_0$ 的角速度？`,
      ans: String.raw`物体在时间间隔 $[t_0,t_0+\Delta t]$ 上的平均角速度
$$\bar{\omega}=\frac{\Delta\theta}{\Delta t}=\frac{\theta(t_0+\Delta t)-\theta(t_0)}{\Delta t}.$$
在时刻 $t_0$ 的角速度
$$\omega=\lim_{\Delta t\to0}\bar{\omega}=\lim_{\Delta t\to0}\frac{\Delta\theta}{\Delta t}=\theta'(t_0).$$`,
      exp: String.raw`先写增量比的极限，再把结果解释为瞬时速度、冷却速度或边际成本，注意平均量取极限得瞬时量。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-1-q2',
      point: ['第2章 导数与微分', '导数的实际意义与变化率'],
      type: 'calc',
      score: 8,
      q: String.raw`当物体的温度高于周围介质的温度时，物体就不断冷却。若物体的温度 $T$ 与时间 $t$ 的函数关系为 $T=T(t)$，应怎样确定该物体在时刻 $t$ 的冷却速度？`,
      ans: String.raw`物体在时间间隔 $[t,t+\Delta t]$ 上平均冷却速度
$$\bar{v}=\frac{\Delta T}{\Delta t}=\frac{T(t+\Delta t)-T(t)}{\Delta t}.$$
在时刻 $t$ 的冷却速度
$$v=\lim_{\Delta t\to0}\frac{\Delta T}{\Delta t}=\lim_{\Delta t\to0}\frac{T(t+\Delta t)-T(t)}{\Delta t}=T'(t).$$`,
      exp: String.raw`先写增量比的极限，再把结果解释为瞬时速度、冷却速度或边际成本，注意平均量取极限得瞬时量。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-1-q3',
      point: ['第2章 导数与微分', '导数的实际意义与变化率'],
      type: 'calc',
      score: 10,
      q: String.raw`设某工厂生产 $x$ 件产品的成本为
$$C(x)=2000+100x-0.1x^2$$（元），
这函数 $C(x)$ 称为成本函数，成本函数 $C(x)$ 的导数 $C'(x)$ 在经济学中称为边际成本。试求
(1) 当生产 100 件产品时的边际成本；
(2) 生产第 101 件产品的成本，并与(1)中求得的边际成本作比较，说明边际成本的实际意义。`,
      ans: String.raw`(1) $C'(x)=100-0.2x$，
$$C'(100)=100-20=80$$（元/件）.
(2) $C(101)=2\,000+100\times101-0.1\times(101)^2=11\,079.9$（元），
$C(100)=2\,000+100\times100-0.1\times(100)^2=11\,000$（元），
$C(101)-C(100)=11\,079.9-11\,000=79.9$（元）.
即生产第 101 件产品的成本为 79.9 元，与(1)中求得的边际成本比较，可以看出边际成本 $C'(x)$ 的实际意义是近似表达产量达到 $x$ 单位时再增加一个单位产品所需的成本.`,
      exp: String.raw`先写增量比的极限，再把结果解释为瞬时速度、冷却速度或边际成本，注意平均量取极限得瞬时量。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch2-1-q4',
      point: ['第2章 导数与微分', '按导数定义求导数'],
      type: 'calc',
      score: 6,
      q: String.raw`设 $f(x)=10x^2$，试按定义求 $f'(-1)$。`,
      ans: String.raw`$$\begin{aligned}
f'(-1)&=\lim_{\Delta x\to0}\frac{f(-1+\Delta x)-f(-1)}{\Delta x}=\lim_{\Delta x\to0}\frac{10(-1+\Delta x)^2-10(-1)^2}{\Delta x}\\
&=\lim_{\Delta x\to0}\frac{-20\Delta x+10(\Delta x)^2}{\Delta x}=\lim_{\Delta x\to0}(-20+10\Delta x)=-20.
\end{aligned}$$`,
      exp: String.raw`写出 $\dfrac{f(x_0+\Delta x)-f(x_0)}{\Delta x}$，化简后令 $\Delta x\to0$；三角函数用和差化积或重要极限。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q5',
      point: ['第2章 导数与微分', '按导数定义求导数'],
      type: 'calc',
      score: 6,
      q: String.raw`证明 $(\cos x)'=-\sin x$。`,
      ans: String.raw`$$\begin{aligned}
(\cos x)'&=\lim_{\Delta x\to0}\frac{\cos(x+\Delta x)-\cos x}{\Delta x}=\lim_{\Delta x\to0}\frac{-2\sin\left(x+\dfrac{\Delta x}{2}\right)\sin\dfrac{\Delta x}{2}}{\Delta x}\\
&=\lim_{\Delta x\to0}\left[-\sin\left(x+\frac{\Delta x}{2}\right)\right]\frac{\sin\dfrac{\Delta x}{2}}{\dfrac{\Delta x}{2}}=-\sin x.
\end{aligned}$$`,
      exp: String.raw`写出 $\dfrac{f(x_0+\Delta x)-f(x_0)}{\Delta x}$，化简后令 $\Delta x\to0$；三角函数用和差化积或重要极限。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q6',
      point: ['第2章 导数与微分', '导数定义的等价形式'],
      type: 'calc',
      score: 10,
      q: String.raw`下列各题中均假定 $f'(x_0)$ 存在，按照导数定义观察下列极限，指出 $A$ 表示什么：
(1) $\lim\limits_{\Delta x\to0}\dfrac{f(x_0-\Delta x)-f(x_0)}{\Delta x}=A$；
(2) $\lim\limits_{x\to0}\dfrac{f(x)}{x}=A$，其中 $f(0)=0$，且 $f'(0)$ 存在；
(3) $\lim\limits_{h\to0}\dfrac{f(x_0+h)-f(x_0-h)}{h}=A$。`,
      ans: String.raw`(1) $A=\lim\limits_{\Delta x\to0}\dfrac{f(x_0-\Delta x)-f(x_0)}{\Delta x}$
$$=-\lim_{-\Delta x\to0}\frac{f(x_0+(-\Delta x))-f(x_0)}{-\Delta x}=-f'(x_0).$$
(2) 由于 $f(0)=0$，故 $A=\lim\limits_{x\to0}\dfrac{f(x)}{x}=\lim\limits_{x\to0}\dfrac{f(x)-f(0)}{x-0}=f'(0)$.
(3) $A=\lim\limits_{h\to0}\dfrac{f(x_0+h)-f(x_0-h)}{h}$
$$=\lim_{h\to0}\left[\frac{f(x_0+h)-f(x_0)}{h}-\frac{f(x_0-h)-f(x_0)}{h}\right]$$
$$=\lim_{h\to0}\frac{f(x_0+h)-f(x_0)}{h}+\lim_{-h\to0}\frac{f(x_0+(-h))-f(x_0)}{-h}$$
$$=2f'(x_0).$$`,
      exp: String.raw`把极限变形为 $\dfrac{f(x_0+\Delta x)-f(x_0)}{\Delta x}$ 的倍数，注意自变量增量的符号与系数。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 4},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 3}
      ]
    },
    {
      id: 'ch2-1-q7',
      point: ['第2章 导数与微分', '连续与可导的关系（选择）'],
      type: 'calc',
      score: 8,
      q: String.raw`设
$$f(x)=\begin{cases}
\dfrac{2}{3}x^3, & x\le1,\\
x^2, & x>1,
\end{cases}$$
则 $f(x)$ 在 $x=1$ 处的（　）。
(A) 左、右导数都存在　　(B) 左导数存在，右导数不存在
(C) 左导数不存在，右导数存在　　(D) 左、右导数都不存在`,
      ans: String.raw`$f'_-(1)=\lim\limits_{x\to1^-}\dfrac{f(x)-f(1)}{x-1}=\lim\limits_{x\to1^-}\dfrac{\frac{2}{3}x^3-\frac{2}{3}}{x-1}$
$=\lim\limits_{x\to1^-}\dfrac{2}{3}\cdot\dfrac{x^3-1}{x-1}=\lim\limits_{x\to1^-}\dfrac{2}{3}(x^2+x+1)=2;$
$f'_+(1)=\lim\limits_{x\to1^+}\dfrac{f(x)-f(1)}{x-1}=\lim\limits_{x\to1^+}\dfrac{x^2-\frac{2}{3}}{x-1}=\infty,$
故该函数左导数存在，右导数不存在，因此应选(B).`,
      exp: String.raw`分段点分别求左右导数；含绝对值时先分左右两侧讨论，再判断可导的充分必要条件。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-1-q8',
      point: ['第2章 导数与微分', '连续与可导的关系（选择）'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x)$ 可导，$F(x)=f(x)(1+|\sin x|)$，则 $f(0)=0$ 是 $F(x)$ 在 $x=0$ 处可导的（　）。
(A) 充分必要条件　　(B) 充分条件但非必要条件
(C) 必要条件但非充分条件　　(D) 既非充分条件又非必要条件`,
      ans: String.raw`$F'_+(0)=\lim\limits_{x\to0^+}\dfrac{F(x)-F(0)}{x-0}=\lim\limits_{x\to0^+}\dfrac{f(x)(1+\sin x)-f(0)}{x}$
$=\lim\limits_{x\to0^+}\left[\dfrac{f(x)-f(0)}{x}+f(x)\dfrac{\sin x}{x}\right]=f'(0)+f(0),$
$F'_-(0)=\lim\limits_{x\to0^-}\dfrac{F(x)-F(0)}{x-0}=\lim\limits_{x\to0^-}\dfrac{f(x)(1-\sin x)-f(0)}{x}$
$=\lim\limits_{x\to0^-}\left[\dfrac{f(x)-f(0)}{x}-f(x)\dfrac{\sin x}{x}\right]=f'(0)-f(0).$
当 $f(0)=0$ 时，$F'_+(0)=F'_-(0)$，反之当 $F'_+(0)=F'_-(0)$ 时，$f(0)=0$，因此应选(A).`,
      exp: String.raw`分段点分别求左右导数；含绝对值时先分左右两侧讨论，再判断可导的充分必要条件。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-1-q9',
      point: ['第2章 导数与微分', '幂函数求导公式'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数的导数：
(1) $y=x^4$；　(2) $y=\sqrt[3]{x^2}$；　(3) $y=x^{1.6}$；
(4) $y=\dfrac{1}{\sqrt{x}}$；　(5) $y=\dfrac{1}{x^2}$；　(6) $y=x^3\sqrt[5]{x}$；
(7) $y=\dfrac{x^2\sqrt[3]{x^2}}{\sqrt{x^5}}$.`,
      ans: String.raw`(1) $y'=4x^3$.
(2) $y=x^{\frac{2}{3}},y'=\dfrac{2}{3}x^{-\frac{1}{3}}$.
(3) $y'=1.6x^{0.6}$.
(4) $y=x^{-\frac{1}{2}},y'=-\dfrac{1}{2}x^{-\frac{3}{2}}$.
(5) $y=x^{-2},y'=-2x^{-3}$.
(6) $y=x^{\frac{16}{5}},y'=\dfrac{16}{5}x^{\frac{11}{5}}$.
(7) $y=x^{2+\frac{2}{3}-\frac{5}{2}}=x^{\frac{1}{6}},y'=\dfrac{1}{6}x^{-\frac{5}{6}}$.`,
      exp: String.raw`把根式、分式都写成幂函数 $x^\mu$，用 $(x^\mu)'=\mu x^{\mu-1}$。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 2},
        {text: String.raw`第(2)小题正确`, score: 2},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 1},
        {text: String.raw`第(5)小题正确`, score: 1},
        {text: String.raw`第(6)小题正确`, score: 1},
        {text: String.raw`第(7)小题正确`, score: 1}
      ]
    },
    {
      id: 'ch2-1-q10',
      point: ['第2章 导数与微分', '导数的实际意义（速度）'],
      type: 'calc',
      score: 6,
      q: String.raw`已知物体的运动规律为 $s=t^3$ m，求这物体在 $t=2$ s 时的速度.`,
      ans: String.raw`$v=\dfrac{\mathrm{d}s}{\mathrm{d}t}=3t^2,\quad v|_{t=2}=12$ (m/s).`,
      exp: String.raw`路程对时间的导数就是瞬时速度，先求导再代入 $t=2$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q11',
      point: ['第2章 导数与微分', '奇偶函数的导数与定义'],
      type: 'calc',
      score: 6,
      q: String.raw`如果 $f(x)$ 为偶函数，且 $f'(0)$ 存在，证明 $f'(0)=0$.`,
      ans: String.raw`$f(x)$ 为偶函数，故有 $f(-x)=f(x)$. 因为
$$f'(0)=\lim_{x\to0}\frac{f(x)-f(0)}{x-0}=\lim_{x\to0}\frac{f(-x)-f(0)}{x-0}$$
$$=-\lim_{-x\to0}\frac{f(-x)-f(0)}{-x-0}=-f'(0),$$
所以 $f'(0)=0$.`,
      exp: String.raw`由 $f'(0)=\lim\limits_{\Delta x\to0}\dfrac{f(\Delta x)-f(0)}{\Delta x}$，利用偶函数 $f(-\Delta x)=f(\Delta x)$ 与 $f'(0)$ 存在，比较 $\Delta x\to0^+$ 与 $0^-$ 的极限。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q12',
      point: ['第2章 导数与微分', '导数的几何意义（切线斜率）'],
      type: 'calc',
      score: 8,
      q: String.raw`求曲线 $y=\sin x$ 在具有下列横坐标的各点处切线的斜率：
$$x=\frac{2}{3}\pi,\quad x=\pi.$$`,
      ans: String.raw`由导数的几何意义知
$$k_1=y'\big|_{x=\frac{2}{3}\pi}=\cos x\big|_{x=\frac{2}{3}\pi}=-\frac{1}{2},\quad k_2=y'\big|_{x=\pi}=\cos x\big|_{x=\pi}=-1.$$`,
      exp: String.raw`切线斜率就是导数值，先求导再代入给定横坐标。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-1-q13',
      point: ['第2章 导数与微分', '切线与法线方程'],
      type: 'calc',
      score: 8,
      q: String.raw`求曲线 $y=\cos x$ 上点 $\left(\dfrac{\pi}{3},\dfrac{1}{2}\right)$ 处的切线方程和法线方程.`,
      ans: String.raw`$y'|_{x=\frac{\pi}{3}}=(-\sin x)|_{x=\frac{\pi}{3}}=-\dfrac{\sqrt{3}}{2}$，
故曲线在点 $\left(\dfrac{\pi}{3},\dfrac{1}{2}\right)$ 处的切线方程为
$$y-\frac{1}{2}=-\frac{\sqrt{3}}{2}\left(x-\frac{\pi}{3}\right),$$
即 $\dfrac{\sqrt{3}}{2}x+y-\dfrac{1}{2}\left(1+\dfrac{\sqrt{3}}{3}\pi\right)=0$.
曲线在点 $\left(\dfrac{\pi}{3},\dfrac{1}{2}\right)$ 处的法线方程为
$$y-\frac{1}{2}=\frac{2}{\sqrt{3}}\left(x-\frac{\pi}{3}\right),$$
即 $\dfrac{2\sqrt{3}}{3}x-y+\dfrac{1}{2}-\dfrac{2\sqrt{3}}{9}\pi=0$.`,
      exp: String.raw`求导得切线斜率，用点斜式写切线方程，法线斜率取负倒数；平行切线令两处斜率相等。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-1-q14',
      point: ['第2章 导数与微分', '切线与法线方程'],
      type: 'calc',
      score: 6,
      q: String.raw`求曲线 $y=\mathrm{e}^x$ 在点 $(0,1)$ 处的切线方程.`,
      ans: String.raw`$y'|_{x=0}=\mathrm{e}^x|_{x=0}=1$，
故曲线在 $(0,1)$ 处的切线方程为
$$y-1=1\cdot(x-0),$$
即 $x-y+1=0$.`,
      exp: String.raw`求导得切线斜率，用点斜式写切线方程，法线斜率取负倒数；平行切线令两处斜率相等。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q15',
      point: ['第2章 导数与微分', '切线与法线方程'],
      type: 'calc',
      score: 8,
      q: String.raw`在抛物线 $y=x^2$ 上取横坐标为 $x_1=1$ 及 $x_2=3$ 的两点，作过这两点的割线. 问该抛物线上哪一点的切线平行于这条割线？`,
      ans: String.raw`割线的斜率
$$k=\frac{3^2-1^2}{3-1}=\frac{8}{2}=4.$$
假设抛物线上点 $(x_0,x_0^2)$ 处的切线平行于该割线，则有
$(x^2)'|_{x=x_0}=4$，即 $2x_0=4$.
故 $x_0=2$，由此得所求点为 $(2,4)$.`,
      exp: String.raw`求导得切线斜率，用点斜式写切线方程，法线斜率取负倒数；平行切线令两处斜率相等。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-1-q16',
      point: ['第2章 导数与微分', '连续性与可导性讨论'],
      type: 'calc',
      score: 10,
      q: String.raw`讨论下列函数在 $x=0$ 处的连续性与可导性：
(1) $y=|\sin x|$；
(2) $y=\begin{cases}x^2\sin\dfrac{1}{x}, & x\neq0,\\0, & x=0.\end{cases}$`,
      ans: String.raw`(1) $\lim\limits_{x\to0}f(x)=\lim\limits_{x\to0}|\sin x|=0=f(0)$，故 $y=|\sin x|$ 在 $x=0$ 处连续. 又
$$f'_-(0)=\lim_{x\to0^-}\frac{f(x)-f(0)}{x-0}=\lim_{x\to0^-}\frac{-\sin x}{x}=-1,$$
$$f'_+(0)=\lim_{x\to0^+}\frac{f(x)-f(0)}{x-0}=\lim_{x\to0^+}\frac{\sin x}{x}=1,$$
$f'_-(0)\neq f'_+(0)$，故 $y=|\sin x|$ 在 $x=0$ 处不可导.
(2) $\lim\limits_{x\to0}f(x)=\lim\limits_{x\to0}x^2\sin\dfrac{1}{x}=0=f(0)$，故函数在 $x=0$ 处连续. 又
$$f'(0)=\lim_{x\to0}\frac{f(x)-f(0)}{x-0}=\lim_{x\to0}\frac{x^2\sin\frac{1}{x}}{x}=\lim_{x\to0}x\sin\frac{1}{x}=0,$$
故函数在 $x=0$ 处可导.`,
      exp: String.raw`分段点先看左右极限判断连续性，再分别按定义求左右导数；左右导数存在且相等才可导。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch2-1-q17',
      point: ['第2章 导数与微分', '连续性与可导性讨论'],
      type: 'calc',
      score: 8,
      q: String.raw`设函数
$$f(x)=\begin{cases}x^2, & x\leqslant1,\\ax+b, & x>1.\end{cases}$$
为了使函数 $f(x)$ 在 $x=1$ 处连续且可导，$a,b$ 应取什么值？`,
      ans: String.raw`要函数 $f(x)$ 在 $x=1$ 处连续，应有
$$\lim_{x\to1^-}f(x)=\lim_{x\to1^+}f(x)=f(1),$$
即 $1=a+b$.
要函数 $f(x)$ 在 $x=1$ 处可导，应有 $f'_-(1)=f'_+(1)$. 而
$$f'_-(1)=\lim_{x\to1^-}\frac{f(x)-f(1)}{x-1}=\lim_{x\to1^-}\frac{x^2-1}{x-1}=2,$$
$$f'_+(1)=\lim_{x\to1^+}\frac{f(x)-f(1)}{x-1}=\lim_{x\to1^+}\frac{ax+b-1}{x-1}$$
$$=\lim_{x\to1^+}\frac{a(x-1)+a+b-1}{x-1}=\lim_{x\to1^+}\frac{a(x-1)}{x-1}=a.$$
故 $a=2,b=-1$.`,
      exp: String.raw`分段点先看左右极限判断连续性，再分别按定义求左右导数；左右导数存在且相等才可导。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-1-q18',
      point: ['第2章 导数与微分', '连续性与可导性讨论'],
      type: 'calc',
      score: 8,
      q: String.raw`已知 $f(x)=\begin{cases}-x, & x<0,\\x^2, & x\geqslant0,\end{cases}$ 求 $f'_+(0)$ 及 $f'_-(0)$，又 $f'(0)$ 是否存在？`,
      ans: String.raw`$f'_-(0)=\lim\limits_{x\to0^-}\dfrac{f(x)-f(0)}{x-0}=\lim\limits_{x\to0^-}\dfrac{-x-0}{x}=-1$，
$f'_+(0)=\lim\limits_{x\to0^+}\dfrac{f(x)-f(0)}{x-0}=\lim\limits_{x\to0^+}\dfrac{x^2-0}{x}=0$.
由于 $f'_-(0)\neq f'_+(0)$，故 $f'(0)$ 不存在.`,
      exp: String.raw`分段点先看左右极限判断连续性，再分别按定义求左右导数；左右导数存在且相等才可导。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-1-q19',
      point: ['第2章 导数与微分', '连续性与可导性讨论'],
      type: 'calc',
      score: 8,
      q: String.raw`已知 $f(x)=\begin{cases}\sin x, & x<0,\\x, & x\geqslant0,\end{cases}$ 求 $f'(x)$.`,
      ans: String.raw`$f'_-(0)=\lim\limits_{x\to0^-}\dfrac{f(x)-f(0)}{x-0}=\lim\limits_{x\to0^-}\dfrac{\sin x}{x}=1$，
$f'_+(0)=\lim\limits_{x\to0^+}\dfrac{f(x)-f(0)}{x-0}=\lim\limits_{x\to0^+}\dfrac{x}{x}=1$.
由于 $f'_-(0)=f'_+(0)=1$，故 $f'(0)=1$. 因此
$$f'(x)=\begin{cases}\cos x, & x<0,\\1, & x\geqslant0.\end{cases}$$`,
      exp: String.raw`分段点先看左右极限判断连续性，再分别按定义求左右导数；左右导数存在且相等才可导。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-1-q20',
      point: ['第2章 导数与微分', '切线与坐标轴围成面积'],
      type: 'calc',
      score: 6,
      q: String.raw`证明：双曲线 $xy=a^2$ 上任一点处的切线与两坐标轴构成的三角形的面积都等于 $2a^2$.`,
      ans: String.raw`设 $(x_0,y_0)$ 为双曲线 $xy=a^2$ 上任一点，曲线在该点处的切线斜率
$$k=\left(\frac{a^2}{x}\right)'\bigg|_{x=x_0}=-\frac{a^2}{x_0^2},$$
切线方程为
$$y-y_0=-\frac{a^2}{x_0^2}(x-x_0)$$
或
$$\frac{x}{2x_0}+\frac{y}{2y_0}=1,$$
由此可得所构成的三角形的面积为 $S=\dfrac{1}{2}\cdot 2x_0\cdot 2y_0=2a^2$.
$$A=\frac{1}{2}|2x_0||2y_0|=2a^2.$$`,
      exp: String.raw`设切点 $(x_0,\dfrac{a^2}{x_0})$，写切线方程，求与两坐标轴的交点，算直角三角形面积并验证为常数 $2a^2$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    }
  ]
};
