/* 高等数学第2章 总习题二。（18题）。 */
export default {
  id: 'ch2-6',
  name: '总习题二',
  questions: [
    {
      id: 'ch2-6-q1',
      point: ['第2章 导数与微分', '可导与连续的关系（填空）'],
      type: 'calc',
      score: 10,
      q: String.raw`在“充分”“必要”和“充分必要”三者中选择一个正确的填入下列空格内：
(1) $f(x)$ 在点 $x_0$ 可导是 $f(x)$ 在点 $x_0$ 连续的________条件。$f(x)$ 在点 $x_0$ 连续是 $f(x)$ 在点 $x_0$ 可导的________条件。
(2) $f(x)$ 在点 $x_0$ 的左导数 $f'_-(x_0)$ 及右导数 $f'_+(x_0)$ 都存在且相等是 $f(x)$ 在点 $x_0$ 可导的________条件。
(3) $f(x)$ 在点 $x_0$ 可导是 $f(x)$ 在点 $x_0$ 可微的________条件。`,
      ans: String.raw`(1) 充分，必要.
(2) 充分必要.
(3) 充分必要.`,
      exp: String.raw`可导必连续，连续不一定可导；结合具体条件判断充分、必要或充分必要。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 4},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 3}
      ]
    },
    {
      id: 'ch2-6-q2',
      point: ['第2章 导数与微分', '导数定义与乘积求导'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x)=x(x+1)(x+2)\cdots(x+n)$（$n\geqslant2$），则 $f'(0)=$________。`,
      ans: String.raw`$f'(0)=\lim\limits_{x\to0}\dfrac{f(x)-f(0)}{x-0}=\lim\limits_{x\to0}[(x+1)(x+2)\cdots(x+n)]=n!$.`,
      exp: String.raw`用乘积求导公式或导数定义，注意含因子 $x$ 时在 $x=0$ 处的值。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-6-q3',
      point: ['第2章 导数与微分', '导数的充分条件（选择）'],
      type: 'calc',
      score: 8,
      q: String.raw`下述题中给出了四个结论，从中选出一个正确的结论：
设 $f(x)$ 在 $x=a$ 的某个邻域内有定义，则 $f(x)$ 在 $x=a$ 处可导的一个充分条件是
(　)。
(A) $\lim\limits_{h\to+\infty}h\left[f\left(a+\dfrac{1}{h}\right)-f(a)\right]$ 存在
(B) $\lim\limits_{h\to0}\dfrac{f(a+2h)-f(a+h)}{h}$ 存在
(C) $\lim\limits_{h\to0}\dfrac{f(a+h)-f(a-h)}{2h}$ 存在
(D) $\lim\limits_{h\to0}\dfrac{f(a)-f(a-h)}{h}$ 存在`,
      ans: String.raw`由 $\lim\limits_{h\to+\infty}h\left[f\left(a+\dfrac{1}{h}\right)-f(a)\right]=\lim\limits_{h\to+\infty}\dfrac{f\left(a+\frac{1}{h}\right)-f(a)}{\frac{1}{h}}$ 存在，仅可知 $f'_+(a)$ 存在，故不能选（A）.
取 $f(x)=\begin{cases}1,&x\neq0,\\0,&x=0.\end{cases}$ 显然，$\lim\limits_{h\to0}\dfrac{f(0+2h)-f(0+h)}{h}=0$，但 $f(x)$ 在 $x=0$ 处不可导，故不能选（B）.
取 $f(x)=|x|$，显然，$\lim\limits_{h\to0}\dfrac{f(0+h)-f(0-h)}{2h}=0$. 但 $f(x)$ 在 $x=0$ 处不可导，故不能选（C）.
而 $\lim\limits_{h\to0}\dfrac{f(a)-f(a-h)}{h}=\lim\limits_{h\to0}\dfrac{f(a+(-h))-f(a)}{-h}$ 存在，按导数定义知 $f'(a)$ 存在，故选择（D）.`,
      exp: String.raw`用导数定义判断哪个极限能推出 $\lim\limits_{h\to0}\dfrac{f(a+h)-f(a)}{h}$ 存在。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-6-q4',
      point: ['第2章 导数与微分', '导数的实际意义（线密度）'],
      type: 'calc',
      score: 8,
      q: String.raw`设有一根细棒，取棒的一端作为原点，棒上任意点的坐标为 $x$，于是分布在区间 $[0,x]$ 上细棒的质量 $m$ 与 $x$ 存在函数关系 $m=m(x)$。应怎样确定细棒在点 $x_0$ 处的线密度（对于均匀细棒来说，单位长度细棒的质量叫做这细棒的线密度）？`,
      ans: String.raw`在区间 $[x_0,x_0+\Delta x]$ 上的平均线密度为
$$\bar{\rho}=\dfrac{\Delta m}{\Delta x}=\dfrac{m(x_0+\Delta x)-m(x_0)}{\Delta x}.$$
在点 $x_0$ 处的线密度为
$$\rho(x_0)=\lim_{\Delta x\to0}\dfrac{m(x_0+\Delta x)-m(x_0)}{\Delta x}=\left.\dfrac{\mathrm{d}m}{\mathrm{d}x}\right|_{x=x_0}.$$`,
      exp: String.raw`线密度是质量函数 $m(x)$ 对 $x$ 的导数。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-6-q5',
      point: ['第2章 导数与微分', '按导数定义求导数'],
      type: 'calc',
      score: 6,
      q: String.raw`根据导数的定义，求 $f(x)=\dfrac{1}{x}$ 的导数。`,
      ans: String.raw`由导数的定义知，当 $x\neq0$ 时，
$$\left(\dfrac{1}{x}\right)'=\lim_{\Delta x\to0}\dfrac{\frac{1}{x+\Delta x}-\frac{1}{x}}{\Delta x}=\lim_{\Delta x\to0}\dfrac{-1}{x(x+\Delta x)}=-\dfrac{1}{x^2}.$$`,
      exp: String.raw`写差商求极限。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch2-6-q6',
      point: ['第2章 导数与微分', '分段函数的左右导数'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数 $f(x)$ 的 $f'_+(0)$ 及 $f'_-(0)$，又 $f'(0)$ 是否存在：
(1) $f(x)=\begin{cases}
\sin x, & x<0,\\
\ln(1+x), & x\geqslant0;
\end{cases}$
(2) $f(x)=\begin{cases}
\dfrac{x}{1+\mathrm{e}^{\frac{1}{x}}}, & x\neq0,\\
0, & x=0.
\end{cases}$`,
      ans: String.raw`(1) $f'_-(0)=\lim\limits_{x\to0^-}\dfrac{f(x)-f(0)}{x-0}=\lim\limits_{x\to0^-}\dfrac{\sin x}{x}=1$，
$f'_+(0)=\lim\limits_{x\to0^+}\dfrac{f(x)-f(0)}{x-0}=\lim\limits_{x\to0^+}\dfrac{\ln(1+x)}{x}=1$.
由 $f'_-(0)=f'_+(0)=1$ 知 $f'(0)=f'_-(0)=f'_+(0)=1$.
(2) $f'_-(0)=\lim\limits_{x\to0^-}\dfrac{f(x)-f(0)}{x-0}=\lim\limits_{x\to0^-}\dfrac{\frac{x}{1+\mathrm{e}^{\frac{1}{x}}}-0}{x}=\lim\limits_{x\to0^-}\dfrac{1}{1+\mathrm{e}^{\frac{1}{x}}}=1$，
$f'_+(0)=\lim\limits_{x\to0^+}\dfrac{f(x)-f(0)}{x-0}=\lim\limits_{x\to0^+}\dfrac{\frac{x}{1+\mathrm{e}^{\frac{1}{x}}}-0}{x}=\lim\limits_{x\to0^+}\dfrac{1}{1+\mathrm{e}^{\frac{1}{x}}}=0$.
由 $f'_-(0)\neq f'_+(0)$ 知 $f'(0)$ 不存在.`,
      exp: String.raw`分别按定义求左右导数，再判断是否相等。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch2-6-q7',
      point: ['第2章 导数与微分', '连续性与可导性讨论'],
      type: 'calc',
      score: 8,
      q: String.raw`讨论函数
$$f(x)=\begin{cases}
x\sin\dfrac{1}{x}, & x\neq0,\\
0, & x=0
\end{cases}$$
在 $x=0$ 处的连续性与可导性。`,
      ans: String.raw`$\lim\limits_{x\to0}f(x)=\lim\limits_{x\to0}x\sin\dfrac{1}{x}=0=f(0)$，
故 $f(x)$ 在 $x=0$ 处连续.
$$f'(0)=\lim_{x\to0}\dfrac{f(x)-f(0)}{x-0}=\lim_{x\to0}\dfrac{x\sin\frac{1}{x}}{x}=\lim_{x\to0}\sin\dfrac{1}{x}$$
不存在，故 $f(x)$ 在 $x=0$ 处不可导.`,
      exp: String.raw`先算 $x\to0$ 的极限看连续性，再用定义求差商极限。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-6-q8',
      point: ['第2章 导数与微分', '求导法则综合'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数的导数：
(1) $y=\arcsin(\sin x)$；　(2) $y=\arctan\dfrac{1+x}{1-x}$；
(3) $y=\ln\tan\dfrac{x}{2}-\cos x\cdot\ln\tan x$；　(4) $y=\ln\left(\mathrm{e}^x+\sqrt{1+\mathrm{e}^{2x}}\right)$；
(5) $y=x^{\frac{1}{x}}$（$x>0$）。`,
      ans: String.raw`(1) $y'=\dfrac{1}{\sqrt{1-\sin^2 x}}\cos x=\dfrac{\cos x}{|\cos x|}$.
(2) $y'=\dfrac{1}{1+\left(\dfrac{1+x}{1-x}\right)^2}\cdot\dfrac{(1-x)+(1+x)}{(1-x)^2}=\dfrac{1}{1+x^2}$.
(3) $y'=\dfrac{1}{\tan\frac{x}{2}}\cdot\sec^2\dfrac{x}{2}\cdot\dfrac{1}{2}+\sin x\ln\tan x-\cos x\dfrac{1}{\tan x}\sec^2 x$
$$=\sin x\cdot\ln\tan x.$$
(4) $y'=\dfrac{1}{\mathrm{e}^x+\sqrt{1+\mathrm{e}^{2x}}}\left(\mathrm{e}^x+\dfrac{2\mathrm{e}^{2x}}{2\sqrt{1+\mathrm{e}^{2x}}}\right)=\dfrac{\mathrm{e}^x}{\sqrt{1+\mathrm{e}^{2x}}}$.
(5) 先在等式两端分别取对数，得 $\ln y=\dfrac{\ln x}{x}$，再在所得等式两端分别对 $x$ 求导，得
$$\dfrac{y'}{y}=\dfrac{\frac{1}{x}\cdot x-\ln x}{x^2}=\dfrac{1-\ln x}{x^2},$$
于是
$$y'=x^{\frac{1}{x}-2}(1-\ln x).$$`,
      exp: String.raw`综合使用复合、对数、反三角求导；二阶与高阶导数逐次求或找规律。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 2},
        {text: String.raw`第(2)小题正确`, score: 2},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2},
        {text: String.raw`第(5)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch2-6-q9',
      point: ['第2章 导数与微分', '求导法则综合'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数的二阶导数：
(1) $y=\cos^2 x\cdot\ln x$；　(2) $y=\dfrac{x}{\sqrt{1-x^2}}$。`,
      ans: String.raw`(1) $y'=2\cos x(-\sin x)\ln x+\cos^2 x\cdot\dfrac{1}{x}=-\sin 2x\cdot\ln x+\dfrac{\cos^2 x}{x}$.
$$y''=-2\cos 2x\cdot\ln x-\sin 2x\cdot\frac{1}{x}+\frac{2\cos x(-\sin x)\cdot x-\cos^2 x}{x^2}$$
$$=-2\cos 2x\cdot\ln x-\frac{2\sin 2x}{x}-\frac{\cos^2 x}{x^2}.$$
(2) $y'=\dfrac{\sqrt{1-x^2}-x\dfrac{(-2x)}{2\sqrt{1-x^2}}}{(\sqrt{1-x^2})^2}=\dfrac{1}{(1-x^2)^{3/2}}.$
$$y''=-\frac{3}{2}\cdot(1-x^2)^{-\frac{5}{2}}\cdot(-2x)=\frac{3x}{(1-x^2)^{5/2}}.$$`,
      exp: String.raw`综合使用复合、对数、反三角求导；二阶与高阶导数逐次求或找规律。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch2-6-q10',
      point: ['第2章 导数与微分', '求导法则综合'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数的 $n$ 阶导数：
(1) $y=\sqrt[m]{1+x}$；　(2) $y=\dfrac{1-x}{1+x}$。`,
      ans: String.raw`(1) $y'=\dfrac{1}{m}(1+x)^{\frac{1}{m}-1},y''=\dfrac{1}{m}\left(\dfrac{1}{m}-1\right)(1+x)^{\frac{1}{m}-2},\cdots$，
$$y^{(n)}=\frac{1}{m}\left(\frac{1}{m}-1\right)\cdots\left(\frac{1}{m}-n+1\right)(1+x)^{\frac{1}{m}-n}.$$
(2) 由 $\left(\dfrac{1}{1+x}\right)^{(n)}=\dfrac{(-1)^n n!}{(1+x)^{n+1}}$ 知
$$y^{(n)}=\left(\frac{1-x}{1+x}\right)^{(n)}=\left(-1+\frac{2}{x+1}\right)^{(n)}=2\left(\frac{1}{x+1}\right)^{(n)}$$
$$=\frac{2\cdot(-1)^n n!}{(1+x)^{n+1}}.$$`,
      exp: String.raw`综合使用复合、对数、反三角求导；二阶与高阶导数逐次求或找规律。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch2-6-q11',
      point: ['第2章 导数与微分', '隐函数求导与求值'],
      type: 'calc',
      score: 6,
      q: String.raw`设函数 $y=y(x)$ 由方程 $\mathrm{e}^y+xy=\mathrm{e}$ 所确定，求 $y'(0)$。`,
      ans: String.raw`把方程两边分别对 $x$ 求导，得
$$\mathrm{e}^y y'+y+xy'=0.$$
将 $x=0$ 代入 $\mathrm{e}^y+xy=\mathrm{e}$，得 $y=1$，再将 $x=0,y=1$ 代入(1)式得 $\left.y'\right|_{x=0}=-\dfrac{1}{\mathrm{e}}$，在(1)式两边分别关于 $x$ 再求导，可得
$$\mathrm{e}^y y'^2+\mathrm{e}^y y''+y'+y'+xy''=0.$$
将 $x=0,y=1,\left.y'\right|_{x=0}=-\dfrac{1}{\mathrm{e}}$ 代入(2)式，得 $y''(0)=\dfrac{1}{\mathrm{e}^2}$.`,
      exp: String.raw`两边对 $x$ 求导，先代 $x=0$ 求 $y(0)$，再解 $y'(0)$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch2-6-q12',
      point: ['第2章 导数与微分', '参数方程求导与切线法线'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列由参数方程所确定的函数的一阶导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$ 及二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：
(1) $\begin{cases}x=a\cos^3\theta,\\[2pt]y=a\sin^3\theta;\end{cases}$　(2) $\begin{cases}x=\ln\sqrt{1+t^2},\\[2pt]y=\arctan t.\end{cases}$`,
      ans: String.raw`(1) $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{\mathrm{d}y}{\mathrm{d}\theta}}{\dfrac{\mathrm{d}x}{\mathrm{d}\theta}}=\dfrac{3a\sin^2\theta\cos\theta}{3a\cos^2\theta(-\sin\theta)}=-\tan\theta$，
$$\frac{\mathrm{d}^2y}{\mathrm{d}x^2}=\frac{\dfrac{\mathrm{d}}{\mathrm{d}\theta}\left(\dfrac{\mathrm{d}y}{\mathrm{d}x}\right)}{\dfrac{\mathrm{d}x}{\mathrm{d}\theta}}=\frac{-\sec^2\theta}{-3a\cos^2\theta\sin\theta}=\frac{1}{3a}\sec^4\theta\csc\theta.$$
(2) $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{\mathrm{d}y}{\mathrm{d}t}}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{\dfrac{1}{1+t^2}}{\dfrac{t}{1+t^2}}=\dfrac{1}{t}$，
$$\frac{\mathrm{d}^2y}{\mathrm{d}x^2}=\frac{\dfrac{\mathrm{d}}{\mathrm{d}t}\left(\dfrac{\mathrm{d}y}{\mathrm{d}x}\right)}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\frac{-\dfrac{1}{t^2}}{\dfrac{t}{1+t^2}}=-\frac{1+t^2}{t^3}.$$`,
      exp: String.raw`用参数方程一阶、二阶导数公式；求切线先定切点与斜率。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch2-6-q13',
      point: ['第2章 导数与微分', '参数方程求导与切线法线'],
      type: 'calc',
      score: 8,
      q: String.raw`求曲线 $\begin{cases}x=2\mathrm{e}^t,\\[2pt]y=\mathrm{e}^{-t}\end{cases}$ 在 $t=0$ 相应的点处的切线方程及法线方程。`,
      ans: String.raw`$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{\mathrm{d}y}{\mathrm{d}t}}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{-\mathrm{e}^{-t}}{2\mathrm{e}^t}=-\dfrac{1}{2\mathrm{e}^{2t}}$，$\left.\dfrac{\mathrm{d}y}{\mathrm{d}x}\right|_{t=0}=-\dfrac{1}{2}$.
$t=0$ 对应的点为 $(2,1)$，故曲线在点 $(2,1)$ 处的切线方程为
$$y-1=-\frac{1}{2}(x-2),$$
即 $x+2y-4=0$. 法线方程为 $y-1=2(x-2)$，即 $2x-y-3=0$.`,
      exp: String.raw`用参数方程一阶、二阶导数公式；求切线先定切点与斜率。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-6-q14',
      point: ['第2章 导数与微分', '抽象函数可导性与切线方程'],
      type: 'calc',
      score: 8,
      q: String.raw`已知 $f(x)$ 是周期为 $5$ 的连续函数，它在 $x=0$ 的某个邻域内满足关系式
$$f(1+\sin x)-3f(1-\sin x)=8x+o(x),$$
且 $f(x)$ 在 $x=1$ 处可导，求曲线 $y=f(x)$ 在点 $(6,f(6))$ 处的切线方程。`,
      ans: String.raw`由 $f(x)$ 连续，令关系式两端 $x\to0$，取极限得
$$f(1)-3f(1)=0,\qquad f(1)=0.$$
又
$$\lim_{x\to0}\frac{f(1+\sin x)-3f(1-\sin x)}{x}=8,$$
而
$$\lim_{x\to0}\frac{f(1+\sin x)-3f(1-\sin x)}{x}=\lim_{x\to0}\frac{f(1+\sin x)-3f(1-\sin x)}{\sin x}\cdot\lim_{x\to0}\frac{\sin x}{x}$$
令 $t=\sin x$
$$\lim_{t\to0}\frac{f(1+t)-3f(1-t)}{t}=\lim_{t\to0}\frac{f(1+t)-f(1)}{t}+3\lim_{t\to0}\frac{f(1-t)-f(1)}{-t}$$
$$=4f'(1),$$
故 $f'(1)=2$.
由于 $f(x+5)=f(x)$，于是 $f(6)=f(1)=0$.
$$f'(6)=\lim_{x\to0}\frac{f(6+x)-f(6)}{x}=\lim_{x\to0}\frac{f(1+x)-f(1)}{x}=f'(1)=2,$$
因此，曲线 $y=f(x)$ 在点 $(6,f(6))$，即 $(6,0)$ 处的切线方程为
$$y-0=2(x-6),$$
即 $2x-y-12=0$.`,
      exp: String.raw`由关系式令 $x\to0$ 取极限求 $f(1)$ 与 $f'(1)$，再利用周期为 $5$ 求 $f(6)$ 与 $f'(6)$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-6-q15',
      point: ['第2章 导数与微分', '三次函数拟合下降路径'],
      type: 'calc',
      score: 8,
      q: String.raw`当正在高度 $H$ 水平飞行的飞机开始向机场跑道下降时，如图2-16所示从飞机到机场的水平地面距离为 $L$。假设飞机下降的路径为三次函数 $y=ax^3+bx^2+cx+d$ 的图形，其中 $y|_{x=-L}=H,\ y|_{x=0}=0$。试确定飞机的降落路径。`,
      ans: String.raw`设立坐标系如图2-16所示. 根据题意，可知
$$\left.y\right|_{x=0}=0\Rightarrow d=0,$$
$$\left.y\right|_{x=-L}=H\Rightarrow -aL^3+bL^2-cL=H.$$
为使飞机平稳降落，尚需满足
$$\left.y'\right|_{x=0}=0\Rightarrow c=0,$$
$$\left.y'\right|_{x=-L}=0\Rightarrow 3aL^2-2bL=0.$$
解得 $a=\dfrac{2H}{L^3},b=\dfrac{3H}{L^2}$. 故飞机的降落路径为
$$y=H\left[2\left(\frac{x}{L}\right)^3+3\left(\frac{x}{L}\right)^2\right].$$`,
      exp: String.raw`由 $y(-L)=H$、$y(0)=0$ 及两端切线水平（$y'(-L)=y'(0)=0$）定四个系数。`,
      fig: 'assets/img/fig2-16.png',
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-6-q16',
      point: ['第2章 导数与微分', '相关变化率（两船距离）'],
      type: 'calc',
      score: 8,
      q: String.raw`甲船以 $6\ \mathrm{km/h}$ 的速率向东行驶，乙船以 $8\ \mathrm{km/h}$ 的速率向南行驶。在中午十二点整，乙船位于甲船之北 $16\ \mathrm{km}$ 处。问下午一点整两船相离的速率为多少？`,
      ans: String.raw`设从中午12点整起，经过 $t$ 小时，甲船与乙船的距离为
$$s=\sqrt{(16-8t)^2+(6t)^2},$$
故速率
$$v=\frac{\mathrm{d}s}{\mathrm{d}t}=\frac{2(16-8t)(-8)+72t}{2\sqrt{(16-8t)^2+(6t)^2}}.$$
当 $t=1$ 时（即下午1点整）两船相距的速率为
$$\left.v\right|_{t=1}=\frac{-128+72}{20}=-2.8\ (\mathrm{km/h}).$$`,
      exp: String.raw`设时刻 $t$ 两船位置，写距离平方的函数关系，对 $t$ 求导后代入。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-6-q17',
      point: ['第2章 导数与微分', '微分近似计算'],
      type: 'calc',
      score: 6,
      q: String.raw`利用函数的微分代替函数的增量求 $\sqrt[3]{1.02}$ 的近似值。`,
      ans: String.raw`利用 $\sqrt[3]{1+x}\approx1+\dfrac{1}{3}x$，取 $x=0.02$，得
$$\sqrt[3]{1.02}\approx1+\frac{1}{3}\times(0.02)=1.007.$$`,
      exp: String.raw`用 $\sqrt[3]{1+x}\approx1+\dfrac{x}{3}$，取 $x=0.02$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch2-6-q18',
      point: ['第2章 导数与微分', '微分在物理中的应用（单摆周期）'],
      type: 'calc',
      score: 8,
      q: String.raw`已知单摆的振动周期 $T=2\pi\sqrt{\dfrac{l}{g}}$，其中 $g=980\ \mathrm{cm/s^2}$，$l$ 为摆长（单位为 $\mathrm{cm}$）。设原摆长为 $20\ \mathrm{cm}$，为使周期 $T$ 增大 $0.05\ \mathrm{s}$，摆长约需加长多少？`,
      ans: String.raw`由 $\Delta T\approx\mathrm{d}T=\dfrac{\pi}{\sqrt{gl}}\Delta l$，得
$$\Delta l=\frac{\sqrt{gl}}{\pi}\mathrm{d}T\approx\frac{\sqrt{gl}}{\pi}\Delta T,$$
故
$$\left.\Delta l\right|_{l=20}\approx\frac{\sqrt{980\times20}}{3.14}\times0.05\approx2.23\ (\mathrm{cm}).$$
即摆长约需加长 $2.23\ \mathrm{cm}$.`,
      exp: String.raw`由 $T=2\pi\sqrt{\dfrac{l}{g}}$ 微分，得 $\Delta T\approx\dfrac{\pi}{\sqrt{gl}}\Delta l$，再用 $l=20$ 计算。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    }
  ]
};
