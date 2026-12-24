/* 高等数学第2章 习题2-4 隐函数及由参数方程所确定的函数的导数。（12题）。 */
export default {
  id: 'ch2-4',
  name: '习题2-4 隐函数及由参数方程所确定的函数的导数',
  questions: [
    {
      id: 'ch2-4-q1',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'calc',
      score: 10,
      q: String.raw`求由下列方程所确定的隐函数的导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$：
(1) $y^2-2xy+9=0$；　(2) $x^3+y^3-3axy=0$；
(3) $xy=\mathrm{e}^{x+y}$；　(4) $y=1-x\mathrm{e}^y$.`,
      ans: String.raw`(1) 在方程两端分别对 $x$ 求导，得
$2yy'-2y-2xy'=0$，
从而 $y'=\dfrac{y}{y-x}$，其中 $y=y(x)$ 是由方程 $y^2-2xy+9=0$ 所确定的隐函数.
(2) 在方程两端分别对 $x$ 求导，得
$3x^2+3y^2y'-3ay-3axy'=0$，
从而 $y'=\dfrac{ay-x^2}{y^2-ax}$，其中 $y=y(x)$ 是由方程 $x^3+y^3-3axy=0$ 所确定的隐函数.
(3) 在方程两端分别对 $x$ 求导，得
$y+xy'=\mathrm{e}^{x+y}(1+y')$，
从而 $y'=\dfrac{\mathrm{e}^{x+y}-y}{x-\mathrm{e}^{x+y}}$，其中 $y=y(x)$ 是由方程 $xy=\mathrm{e}^{x+y}$ 所确定的隐函数.
(4) 在方程两端分别对 $x$ 求导，得
$y'=-\mathrm{e}^y-x\mathrm{e}^yy'$，
从而 $y'=-\dfrac{\mathrm{e}^y}{1+x\mathrm{e}^y}$，其中 $y=y(x)$ 是由方程 $y=1-x\mathrm{e}^y$ 所确定的隐函数.`,
      exp: String.raw`方程两边对 $x$ 求导，把 $y$ 看作 $x$ 的函数，含 $y'$ 的项移到一边解出。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 3},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch2-4-q2',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'calc',
      score: 8,
      q: String.raw`求曲线 $x^{\frac{2}{3}}+y^{\frac{2}{3}}=a^{\frac{2}{3}}$ 在点 $\left(\dfrac{\sqrt{2}}{4}a,\dfrac{\sqrt{2}}{4}a\right)$ 处的切线方程和法线方程。`,
      ans: String.raw`由导数的几何意义知，所求切线的斜率为
$k=y'\big|_{\left(\frac{\sqrt2}{4}a,\frac{\sqrt2}{4}a\right)}$，
在曲线方程两端分别对 $x$ 求导，得
$\dfrac{2}{3}x^{-\frac{1}{3}}+\dfrac{2}{3}y^{-\frac{1}{3}}y'=0$，
从而 $y'=-\dfrac{x^{-\frac{1}{3}}}{y^{-\frac{1}{3}}}$，$y'\big|_{\left(\frac{\sqrt2}{4}a,\frac{\sqrt2}{4}a\right)}=-1$.
于是所求的切线方程为
$y-\dfrac{\sqrt2}{4}a=-1\left(x-\dfrac{\sqrt2}{4}a\right)$，
即 $x+y=\dfrac{\sqrt2}{2}a$. 法线方程为
$y-\dfrac{\sqrt2}{4}a=1\cdot\left(x-\dfrac{\sqrt2}{4}a\right)$，
即 $x-y=0$.`,
      exp: String.raw`隐函数求导得斜率，代入切点坐标写切线与法线方程。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-4-q3',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'calc',
      score: 10,
      q: String.raw`求由下列方程所确定的隐函数的二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：
(1) $x^2-y^2=1$；　(2) $b^2x^2+a^2y^2=a^2b^2$；
(3) $y=\tan(x+y)$；　(4) $y=1+x\mathrm{e}^y$.`,
      ans: String.raw`(1) 应用隐函数的求导方法，得
$2x-2yy'=0$，
于是，$y'=\dfrac{x}{y}$.
在上式两端再对 $x$ 求导，得
$y''=\dfrac{y-xy'}{y^2}=\dfrac{y-\dfrac{x^2}{y}}{y^2}=\dfrac{y^2-x^2}{y^3}=-\dfrac{1}{y^3}$.
(2) 应用隐函数的求导方法，得
$2xb^2+2a^2yy'=0$，
于是
$y'=-\dfrac{b^2x}{a^2y}$，
$y''=-\dfrac{b^2}{a^2}\cdot\dfrac{y-xy'}{y^2}=-\dfrac{b^4}{a^2y^3}$.
(3) 应用隐函数的求导方法，得
$y'=\sec^2(x+y)(1+y')=[1+\tan^2(x+y)](1+y')=(1+y^2)(1+y')$，
于是
$y'=\dfrac{1+y^2}{1-(1+y^2)}=-\dfrac{1}{y^2}-1$，
$y''=\dfrac{2y'}{y^3}=-\dfrac{2(1+y^2)}{y^5}=-2\csc^2(x+y)\cot^3(x+y)$.
(4) 应用隐函数的求导方法，得
$y'=\mathrm{e}^y+x\mathrm{e}^yy'$，
于是
$y'=\dfrac{\mathrm{e}^y}{1-x\mathrm{e}^y}$，
$$y''=\frac{\mathrm{e}^y\cdot y'(1-x\mathrm{e}^y)-\mathrm{e}^y(-\mathrm{e}^y-x\mathrm{e}^yy')}{(1-x\mathrm{e}^y)^2}$$
$$=\frac{\mathrm{e}^yy'+\mathrm{e}^{2y}}{(1-x\mathrm{e}^y)^2}=\frac{\mathrm{e}^{2y}(2-x\mathrm{e}^y)}{(1-x\mathrm{e}^y)^3}.$$`,
      exp: String.raw`一阶导数两边再对 $x$ 求导，并把 $y'$ 的表达式代入。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 3},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch2-4-q4',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'calc',
      score: 10,
      q: String.raw`用对数求导法求下列函数的导数：
(1) $y=\left(\dfrac{x}{1+x}\right)^x$；　(2) $y=\sqrt[5]{\dfrac{x-5}{\sqrt[5]{x^2+2}}}$；
(3) $y=\dfrac{\sqrt{x+2}(3-x)^4}{(x+1)^5}$；　(4) $y=\sqrt{x\sin x\sqrt{1-\mathrm{e}^x}}$.`,
      ans: String.raw`(1) 在 $y=\left(\dfrac{x}{1+x}\right)^x$ 两端取对数，得
$\ln y=x[\ln x-\ln(1+x)]$.
在上式两端分别对 $x$ 求导，并注意到 $y=y(x)$，得
$\dfrac{y'}{y}=[\ln x-\ln(1+x)]+x\left(\dfrac{1}{x}-\dfrac{1}{1+x}\right)=\ln\dfrac{x}{1+x}+\dfrac{1}{1+x}$，
于是
$y'=y\left(\ln\dfrac{x}{1+x}+\dfrac{1}{1+x}\right)=\left(\dfrac{x}{1+x}\right)^x\left(\ln\dfrac{x}{1+x}+\dfrac{1}{1+x}\right)$.
(2) 在 $y=\sqrt[5]{\dfrac{x-5}{\sqrt[5]{x^2+2}}}$ 两端取对数，得
$\ln y=\dfrac{1}{5}\left[\ln(x-5)-\dfrac{1}{5}\ln(x^2+2)\right]=\dfrac{1}{5}\ln(x-5)-\dfrac{1}{25}\ln(x^2+2)$.
在上式两端分别对 $x$ 求导，并注意到 $y=y(x)$，得
$\dfrac{y'}{y}=\dfrac{1}{5}\cdot\dfrac{1}{x-5}-\dfrac{1}{25}\cdot\dfrac{2x}{x^2+2}$，
于是
$y'=y\left[\dfrac{1}{5(x-5)}-\dfrac{2x}{25(x^2+2)}\right]=\sqrt[5]{\dfrac{x-5}{\sqrt[5]{x^2+2}}}\left[\dfrac{1}{5(x-5)}-\dfrac{2x}{25(x^2+2)}\right]$.
(3) 在 $y=\dfrac{\sqrt{x+2}(3-x)^4}{(x+1)^5}$ 两端取对数，得
$\ln y=\dfrac{1}{2}\ln(x+2)+4\ln(3-x)-5\ln(1+x)$.
在上式两端分别对 $x$ 求导，并注意到 $y=y(x)$，得
$\dfrac{y'}{y}=\dfrac{1}{2}\cdot\dfrac{1}{x+2}+4\cdot\dfrac{(-1)}{3-x}-5\cdot\dfrac{1}{1+x}$，
于是
$y'=y\left[\dfrac{1}{2(x+2)}-\dfrac{4}{3-x}-\dfrac{5}{1+x}\right]$.
(4) 在 $y=\sqrt{x\sin x\sqrt{1-\mathrm{e}^x}}$ 两端取对数，得
$\ln y=\dfrac{1}{2}\left[\ln x+\ln\sin x+\dfrac{1}{2}\ln(1-\mathrm{e}^x)\right]=\dfrac{1}{2}\ln x+\dfrac{1}{2}\ln\sin x+\dfrac{1}{4}\ln(1-\mathrm{e}^x)$.
在上式两端分别对 $x$ 求导，并注意到 $y=y(x)$，得
$\dfrac{y'}{y}=\dfrac{1}{2}\cdot\dfrac{1}{x}+\dfrac{1}{2}\cdot\dfrac{\cos x}{\sin x}+\dfrac{1}{4}\cdot\dfrac{-\mathrm{e}^x}{1-\mathrm{e}^x}=\dfrac{1}{2x}+\dfrac{1}{2}\cot x-\dfrac{\mathrm{e}^x}{4(1-\mathrm{e}^x)}$，
于是
$y'=\dfrac{1}{2}\sqrt{x\sin x\sqrt{1-\mathrm{e}^x}}\left[\dfrac{1}{x}+\cot x-\dfrac{\mathrm{e}^x}{2(1-\mathrm{e}^x)}\right]$.`,
      exp: String.raw`两边取绝对值再取对数，用对数性质拆开，两边对 $x$ 求导。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 3},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch2-4-q5',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列参数方程所确定的函数的导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$：
(1) $\begin{cases}x=at^2,\\[2pt]y=bt^3;\end{cases}$　(2) $\begin{cases}x=\theta(1-\sin\theta),\\[2pt]y=\theta\cos\theta.\end{cases}$`,
      ans: String.raw`(1) $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{\mathrm{d}y}{\mathrm{d}t}}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{3bt^2}{2at}=\dfrac{3b}{2a}t$.
(2) $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{\mathrm{d}y}{\mathrm{d}\theta}}{\dfrac{\mathrm{d}x}{\mathrm{d}\theta}}=\dfrac{\cos\theta-\theta\sin\theta}{1-\sin\theta+\theta(-\cos\theta)}=\dfrac{\cos\theta-\theta\sin\theta}{1-\sin\theta-\theta\cos\theta}$.`,
      exp: String.raw`用 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{y'(t)}{x'(t)}$。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch2-4-q6',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'calc',
      score: 8,
      q: String.raw`已知 $\begin{cases}x=\mathrm{e}^t\sin t,\\[2pt]y=\mathrm{e}^t\cos t,\end{cases}$ 求当 $t=\dfrac{\pi}{3}$ 时 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$ 的值。`,
      ans: String.raw`$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{\mathrm{d}y}{\mathrm{d}t}}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{\mathrm{e}^t(\cos t-\sin t)}{\mathrm{e}^t(\sin t+\cos t)}=\dfrac{\cos t-\sin t}{\sin t+\cos t}$，
当 $t=\dfrac{\pi}{3}$ 时，$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{1}{2}-\dfrac{\sqrt3}{2}}{\dfrac{\sqrt3}{2}+\dfrac{1}{2}}=\dfrac{1-\sqrt3}{1+\sqrt3}=\sqrt3-2$.`,
      exp: String.raw`先求 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$ 关于 $t$ 的表达式，再代 $t=3$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-4-q7',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'calc',
      score: 10,
      q: String.raw`写出下列曲线在所给参数值相应的点处的切线方程和法线方程：
(1) $\begin{cases}x=\sin t,\\[2pt]y=\cos 2t,\end{cases}$ 在 $t=\dfrac{\pi}{4}$ 处；　(2) $\begin{cases}x=\dfrac{3at}{1+t^2},\\[2pt]y=\dfrac{3at^2}{1+t^2},\end{cases}$ 在 $t=2$ 处。`,
      ans: String.raw`(1) $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{\mathrm{d}y}{\mathrm{d}t}}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{-2\sin 2t}{\cos t}=-4\sin t$，
$\left.\dfrac{\mathrm{d}y}{\mathrm{d}x}\right|_{t=\frac{\pi}{4}}=-4\cdot\dfrac{\sqrt2}{2}=-2\sqrt2$.
$t=\dfrac{\pi}{4}$ 对应点 $\left(\dfrac{\sqrt2}{2},0\right)$，曲线在点 $\left(\dfrac{\sqrt2}{2},0\right)$ 处的切线方程为
$y-0=-2\sqrt2\left(x-\dfrac{\sqrt2}{2}\right)$，
即 $2\sqrt2x+y-2=0$. 法线方程为
$y-0=\dfrac{1}{2\sqrt2}\left(x-\dfrac{\sqrt2}{2}\right)$，
即 $\sqrt2x-4y-1=0$.
(2) $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{\mathrm{d}y}{\mathrm{d}t}}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{\left(\dfrac{3at^2}{1+t^2}\right)'}{\dfrac{3at}{1+t^2}}=\dfrac{\dfrac{3a\left[2t(1+t^2)-t^2\cdot2t\right]}{(1+t^2)^2}}{\dfrac{3a\left[(1+t^2)-t\cdot2t\right]}{(1+t^2)^2}}$
$=\dfrac{2t}{1-t^2}$，
$\left.\dfrac{\mathrm{d}y}{\mathrm{d}x}\right|_{t=2}=-\dfrac{4}{3}$.
$t=2$ 对应点 $\left(\dfrac{6}{5}a,\dfrac{12}{5}a\right)$. 曲线在点 $\left(\dfrac{6}{5}a,\dfrac{12}{5}a\right)$ 处的切线方程为
$y-\dfrac{12}{5}a=-\dfrac{4}{3}\left(x-\dfrac{6}{5}a\right)$，
即 $4x+3y-12a=0$. 法线方程为
$y-\dfrac{12}{5}a=\dfrac{3}{4}\left(x-\dfrac{6}{5}a\right)$，
即 $3x-4y+6a=0$.`,
      exp: String.raw`由参数式求斜率与对应点坐标，再写切线、法线方程。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch2-4-q8',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列参数方程所确定的函数的二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：
(1) $\begin{cases}x=\dfrac{t^2}{2},\\[2pt]y=1-t;\end{cases}$　(2) $\begin{cases}x=a\cos t,\\[2pt]y=b\sin t;\end{cases}$
(3) $\begin{cases}x=3\mathrm{e}^{-t},\\[2pt]y=2\mathrm{e}^{t};\end{cases}$　(4) $\begin{cases}x=f'(t),\\[2pt]y=tf'(t)-f(t),\end{cases}$ 设 $f'(t)$ 存在且不为零。`,
      ans: String.raw`(1) $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{\mathrm{d}y}{\mathrm{d}t}}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{-1}{t}$，$\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{\dfrac{\mathrm{d}}{\mathrm{d}t}\left(\dfrac{\mathrm{d}y}{\mathrm{d}x}\right)}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{\dfrac{1}{t^2}}{t}=\dfrac{1}{t^3}$.
(2) $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{b\cos t}{-a\sin t}=-\dfrac{b}{a}\cot t$，
$\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{\dfrac{\mathrm{d}}{\mathrm{d}t}\left(\dfrac{\mathrm{d}y}{\mathrm{d}x}\right)}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{-\dfrac{b}{a}\left(-\csc^2t\right)}{-a\sin t}=\dfrac{-b}{a^2\sin^3t}$.
(3) $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{2\mathrm{e}^t}{-3\mathrm{e}^{-t}}=-\dfrac{2}{3}\mathrm{e}^{2t}$，$\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{-\dfrac{4}{3}\mathrm{e}^{2t}}{-3\mathrm{e}^{-t}}=\dfrac{4}{9}\mathrm{e}^{3t}$.
(4) $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{f'(t)+tf''(t)-f'(t)}{f''(t)}=t$，$\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{1}{f''(t)}$.`,
      exp: String.raw`用 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{\mathrm{d}}{\mathrm{d}t}\left(\dfrac{y'}{x'}\right)\Big/x'(t)$。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 3},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch2-4-q9',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列参数方程所确定的函数的三阶导数 $\dfrac{\mathrm{d}^3y}{\mathrm{d}x^3}$：
(1) $\begin{cases}x=1-t^2,\\[2pt]y=t-t^3;\end{cases}$　(2) $\begin{cases}x=\ln(1+t^2),\\[2pt]y=t-\arctan t.\end{cases}$`,
      ans: String.raw`(1) $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{1-3t^2}{-2t}=-\dfrac{1}{2t}+\dfrac{3}{2}t$，
$\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{\dfrac{1}{2t^2}+\dfrac{3}{2}}{-2t}=-\dfrac{1}{4}\left(\dfrac{1}{t^3}+\dfrac{3}{t}\right)$，
$\dfrac{\mathrm{d}^3y}{\mathrm{d}x^3}=\dfrac{-\dfrac{1}{4}\left(-\dfrac{3}{t^4}-\dfrac{3}{t^2}\right)}{-2t}=-\dfrac{3}{8t^5}\left(1+t^2\right)$.
(2) $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{1-\dfrac{1}{1+t^2}}{\dfrac{2t}{1+t^2}}=\dfrac{t}{2}$，
$\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{\dfrac{1}{2}}{\dfrac{2t}{1+t^2}}=\dfrac{1+t^2}{4t}=\dfrac{1}{4}\left(\dfrac{1}{t}+t\right)$，
$\dfrac{\mathrm{d}^3y}{\mathrm{d}x^3}=\dfrac{\dfrac{1}{4}\left(-\dfrac{1}{t^2}+1\right)}{\dfrac{2t}{1+t^2}}=\dfrac{t^4-1}{8t^3}$.`,
      exp: String.raw`对二阶导数再对 $t$ 求导并除以 $x'(t)$。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch2-4-q10',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'calc',
      score: 8,
      q: String.raw`落在平静水面上的石头，产生同心波纹。若最外一圈波半径的增大速率总是 $6\ \mathrm{m/s}$，问在 $2\ \mathrm{s}$ 末扰动水面面积增大的速率为多少？`,
      ans: String.raw`设最外一圈波的半径为 $r=r(t)$，圆的面积 $S=S(t)$. 在 $S=\pi r^2$ 两端分别对 $t$ 求导，得
$\dfrac{\mathrm{d}S}{\mathrm{d}t}=2\pi r\dfrac{\mathrm{d}r}{\mathrm{d}t}$.
当 $t=2$ 时，$r=6\times2=12$，$\dfrac{\mathrm{d}r}{\mathrm{d}t}=6$，代入上式得
$\left.\dfrac{\mathrm{d}S}{\mathrm{d}t}\right|_{t=2}=2\pi\cdot12\cdot6=144\pi\ (\mathrm{m}^2/\mathrm{s})$.`,
      exp: String.raw`建立几何量之间的函数关系，两边对 $t$ 求导，代入已知变化率求未知变化率。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-4-q11',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'calc',
      score: 8,
      q: String.raw`注水入深 $8\ \mathrm{m}$、上顶直径 $8\ \mathrm{m}$ 的正圆锥形容器中，其速率为 $4\ \mathrm{m}^3/\mathrm{min}$。当水深为 $5\ \mathrm{m}$
时，其表面上升的速率为多少？`,
      ans: String.raw`如图 2－1 所示，设在 $t$ 时刻容器中的水深为 $h(t)$，水的容积为 $V(t)$，因为 $\dfrac{r}{4}=\dfrac{h}{8}$，即 $r=\dfrac{h}{2}$，所以
$V=\dfrac{1}{3}\pi r^2h=\dfrac{1}{3}\pi\left(\dfrac{h}{2}\right)^2h=\dfrac{\pi}{12}h^3$，
$\dfrac{\mathrm{d}V}{\mathrm{d}t}=\dfrac{\pi}{4}h^2\dfrac{\mathrm{d}h}{\mathrm{d}t}$，$\dfrac{\mathrm{d}h}{\mathrm{d}t}=\dfrac{4}{\pi h^2}\dfrac{\mathrm{d}V}{\mathrm{d}t}$.
故
$\left.\dfrac{\mathrm{d}h}{\mathrm{d}t}\right|_{h=5}=\dfrac{4}{25\pi}\cdot4=\dfrac{16}{25\pi}\approx0.204\ (\mathrm{m/min})$.`,
      exp: String.raw`建立几何量之间的函数关系，两边对 $t$ 求导，代入已知变化率求未知变化率。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-4-q12',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'calc',
      score: 8,
      q: String.raw`溶液自深 $18\ \mathrm{cm}$ 顶直径 $12\ \mathrm{cm}$ 的正圆锥形漏斗中漏入一直径为 $10\ \mathrm{cm}$ 的圆柱形筒中。开始时漏斗中盛满了溶液。已知当溶液在漏斗中深为 $12\ \mathrm{cm}$ 时，其表面下降的速率为 $1\ \mathrm{cm/min}$。问此时圆柱形筒中溶液表面上升的速率为多少？`,
      ans: String.raw`如图 2－2，设在 $t$ 时刻漏斗中的水深为 $H=H(t)$，圆柱形筒中水深为 $h=h(t)$.
建立 $h$ 与 $H$ 之间的关系：
$\dfrac{1}{3}\pi6^2\cdot18-\dfrac{1}{3}\pi\left(\dfrac{H}{3}\right)^2H=\pi5^2h$.
又，$\dfrac{r}{6}=\dfrac{H}{18}$，即 $r=\dfrac{H}{3}$. 故
$\dfrac{1}{3}\pi6^2\cdot18-\dfrac{1}{3}\pi\left(\dfrac{H}{3}\right)^2H=\pi5^2h$，
即 $216\pi-\dfrac{\pi}{27}H^3=25\pi h$.
上式两端分别对 $t$ 求导，得
$-\dfrac{3}{27}\pi H^2\dfrac{\mathrm{d}H}{\mathrm{d}t}=25\pi\dfrac{\mathrm{d}h}{\mathrm{d}t}$.
当 $H=12$ 时，$\dfrac{\mathrm{d}H}{\mathrm{d}t}=-1$，此时
$\left.\dfrac{\mathrm{d}h}{\mathrm{d}t}\right|_{\substack{H=12\\\frac{\mathrm{d}H}{\mathrm{d}t}=-1}}=\dfrac{1}{25\pi}\left(-\dfrac{3}{27}\pi H^2\dfrac{\mathrm{d}H}{\mathrm{d}t}\right)=\dfrac{16}{25}\approx0.64\ (\mathrm{cm/min})$.`,
      exp: String.raw`建立几何量之间的函数关系，两边对 $t$ 求导，代入已知变化率求未知变化率。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    }
  ]
};
