/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch2-4',
  name: '习题2-4 隐函数及由参数方程所确定的函数的导数',
  questions: [
    {
      id: 'o-ch2-4-q1-s1',
      src: 'ch2-4-q1',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求由下列方程所确定的隐函数的导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$：
$y^2-2xy+9=0$
______`,
      ans: String.raw`在方程两端分别对 $x$ 求导，得
$2yy'-2y-2xy'=0$，
从而 $y'=\dfrac{y}{y-x}$，其中 $y=y(x)$ 是由方程 $y^2-2xy+9=0$ 所确定的隐函数.`,
      exp: String.raw`方程两边对 $x$ 求导，把 $y$ 看作 $x$ 的函数，含 $y'$ 的项移到一边解出。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q1-s2',
      src: 'ch2-4-q1',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'choice',
      score: 3,
      q: String.raw`求由下列方程所确定的隐函数的导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$：
$x^3+y^3-3axy=0$
（　）`,
      opts: [String.raw`$x^3+y^3-3axy=0$`, String.raw`$\sqrt2x-4y-1=0$`, String.raw`$y^2-2xy+9=0$`, String.raw`$3x-4y+6a=0$`],
      ans: 'A',
      exp: String.raw`方程两边对 $x$ 求导，把 $y$ 看作 $x$ 的函数，含 $y'$ 的项移到一边解出。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q1-s3',
      src: 'ch2-4-q1',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求由下列方程所确定的隐函数的导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$：
$xy=\mathrm{e}^{x+y}$
______`,
      ans: String.raw`在方程两端分别对 $x$ 求导，得
$y+xy'=\mathrm{e}^{x+y}(1+y')$，
从而 $y'=\dfrac{\mathrm{e}^{x+y}-y}{x-\mathrm{e}^{x+y}}$，其中 $y=y(x)$ 是由方程 $xy=\mathrm{e}^{x+y}$ 所确定的隐函数.`,
      exp: String.raw`方程两边对 $x$ 求导，把 $y$ 看作 $x$ 的函数，含 $y'$ 的项移到一边解出。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q1-s4',
      src: 'ch2-4-q1',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'choice',
      score: 3,
      q: String.raw`求由下列方程所确定的隐函数的导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$：
$y=1-x\mathrm{e}^y$.
（　）`,
      opts: [String.raw`$xy=\mathrm{e}^{x+y}$`, String.raw`$3x-4y+6a=0$`, String.raw`$y=1-x\mathrm{e}^y$`, String.raw`$y^2-2xy+9=0$`],
      ans: 'C',
      exp: String.raw`方程两边对 $x$ 求导，把 $y$ 看作 $x$ 的函数，含 $y'$ 的项移到一边解出。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q3-s1',
      src: 'ch2-4-q3',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求由下列方程所确定的隐函数的二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：
$x^2-y^2=1$
______`,
      ans: String.raw`应用隐函数的求导方法，得
$2x-2yy'=0$，
于是，$y'=\dfrac{x}{y}$.
在上式两端再对 $x$ 求导，得
$y''=\dfrac{y-xy'}{y^2}=\dfrac{y-\dfrac{x^2}{y}}{y^2}=\dfrac{y^2-x^2}{y^3}=-\dfrac{1}{y^3}$.`,
      exp: String.raw`一阶导数两边再对 $x$ 求导，并把 $y'$ 的表达式代入。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q3-s2',
      src: 'ch2-4-q3',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'choice',
      score: 3,
      q: String.raw`求由下列方程所确定的隐函数的二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：
$b^2x^2+a^2y^2=a^2b^2$
（　）`,
      opts: [String.raw`$y''=-\dfrac{b^2}{a^2}\cdot\dfrac{y-xy'}{y^2}=-\dfrac{b^4}{a^2y^3}$`, String.raw`$\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{-\dfrac{4}{3}\mathrm{e}^{2t}}{-3\mathrm{e}^{-t}}=\dfrac{4}{9}\mathrm{e}^{3t}$`, String.raw`$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{\mathrm{d}y}{\mathrm{d}t}}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{3bt^2}{2at}=\dfrac{3b}{2a}t$`, String.raw`$\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{\dfrac{\mathrm{d}}{\mathrm{d}t}\left(\dfrac{\mathrm{d}y}{\mathrm{d}x}\right)}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{\dfrac{1}{t^2}}{t}=\dfrac{1}{t^3}$`],
      ans: 'A',
      exp: String.raw`一阶导数两边再对 $x$ 求导，并把 $y'$ 的表达式代入。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q3-s3',
      src: 'ch2-4-q3',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求由下列方程所确定的隐函数的二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：
$y=\tan(x+y)$
______`,
      ans: String.raw`应用隐函数的求导方法，得
$y'=\sec^2(x+y)(1+y')=[1+\tan^2(x+y)](1+y')=(1+y^2)(1+y')$，
于是
$y'=\dfrac{1+y^2}{1-(1+y^2)}=-\dfrac{1}{y^2}-1$，
$y''=\dfrac{2y'}{y^3}=-\dfrac{2(1+y^2)}{y^5}=-2\csc^2(x+y)\cot^3(x+y)$.`,
      exp: String.raw`一阶导数两边再对 $x$ 求导，并把 $y'$ 的表达式代入。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q3-s4',
      src: 'ch2-4-q3',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'choice',
      score: 3,
      q: String.raw`求由下列方程所确定的隐函数的二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：
$y=1+x\mathrm{e}^y$.
（　）`,
      opts: [String.raw`$\dfrac{\mathrm{d}^3y}{\mathrm{d}x^3}=\dfrac{-\dfrac{1}{4}\left(-\dfrac{3}{t^4}-\dfrac{3}{t^2}\right)}{-2t}=-\dfrac{3}{8t^5}\left(1+t^2\right)$`, String.raw`$\dfrac{\mathrm{d}^3y}{\mathrm{d}x^3}=\dfrac{\dfrac{1}{4}\left(-\dfrac{1}{t^2}+1\right)}{\dfrac{2t}{1+t^2}}=\dfrac{t^4-1}{8t^3}$`, String.raw`$$=\frac{\mathrm{e}^yy'+\mathrm{e}^{2y}}{(1-x\mathrm{e}^y)^2}=\frac{\mathrm{e}^{2y}(2-x\mathrm{e}^y)}{(1-x\mathrm{e}^y)^3}.$$`, String.raw`$y''=\dfrac{2y'}{y^3}=-\dfrac{2(1+y^2)}{y^5}=-2\csc^2(x+y)\cot^3(x+y)$`],
      ans: 'C',
      exp: String.raw`一阶导数两边再对 $x$ 求导，并把 $y'$ 的表达式代入。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q4-s1',
      src: 'ch2-4-q4',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`用对数求导法求下列函数的导数：
$y=\left(\dfrac{x}{1+x}\right)^x$
______`,
      ans: String.raw`在 $y=\left(\dfrac{x}{1+x}\right)^x$ 两端取对数，得
$\ln y=x[\ln x-\ln(1+x)]$.
在上式两端分别对 $x$ 求导，并注意到 $y=y(x)$，得
$\dfrac{y'}{y}=[\ln x-\ln(1+x)]+x\left(\dfrac{1}{x}-\dfrac{1}{1+x}\right)=\ln\dfrac{x}{1+x}+\dfrac{1}{1+x}$，
于是
$y'=y\left(\ln\dfrac{x}{1+x}+\dfrac{1}{1+x}\right)=\left(\dfrac{x}{1+x}\right)^x\left(\ln\dfrac{x}{1+x}+\dfrac{1}{1+x}\right)$.`,
      exp: String.raw`两边取绝对值再取对数，用对数性质拆开，两边对 $x$ 求导。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q4-s2',
      src: 'ch2-4-q4',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 3,
      q: String.raw`用对数求导法求下列函数的导数：
$y=\sqrt[5]{\dfrac{x-5}{\sqrt[5]{x^2+2}}}$
（　）`,
      opts: [String.raw`$y'=y\left[\dfrac{1}{5(x-5)}-\dfrac{2x}{25(x^2+2)}\right]=\sqrt[5]{\dfrac{x-5}{\sqrt[5]{x^2+2}}}\left[\dfrac{1}{5(x-5)}-\dfrac{2x}{25(x^2+2)}\right]$`, String.raw`$y'=\mathrm{e}^{\arctan\sqrt{x}}\cdot\dfrac{1}{1+(\sqrt{x})^2}\cdot\dfrac{1}{2\sqrt{x}}=\dfrac{1}{2\sqrt{x}(1+x)}\mathrm{e}^{\arctan\sqrt{x}}$`, String.raw`$$=\frac{\arccos x+\arcsin x}{\sqrt{1-x^2}(\arccos x)^2}=\frac{\pi}{2\sqrt{1-x^2}(\arccos x)^2}.$$`, String.raw`$s'=\dfrac{\cos t(1+\cos t)-(1+\sin t)(-\sin t)}{(1+\cos t)^2}=\dfrac{1+\sin t+\cos t}{(1+\cos t)^2}$`],
      ans: 'A',
      exp: String.raw`两边取绝对值再取对数，用对数性质拆开，两边对 $x$ 求导。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q4-s3',
      src: 'ch2-4-q4',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`用对数求导法求下列函数的导数：
$y=\dfrac{\sqrt{x+2}(3-x)^4}{(x+1)^5}$
______`,
      ans: String.raw`在 $y=\dfrac{\sqrt{x+2}(3-x)^4}{(x+1)^5}$ 两端取对数，得
$\ln y=\dfrac{1}{2}\ln(x+2)+4\ln(3-x)-5\ln(1+x)$.
在上式两端分别对 $x$ 求导，并注意到 $y=y(x)$，得
$\dfrac{y'}{y}=\dfrac{1}{2}\cdot\dfrac{1}{x+2}+4\cdot\dfrac{(-1)}{3-x}-5\cdot\dfrac{1}{1+x}$，
于是
$y'=y\left[\dfrac{1}{2(x+2)}-\dfrac{4}{3-x}-\dfrac{5}{1+x}\right]$.`,
      exp: String.raw`两边取绝对值再取对数，用对数性质拆开，两边对 $x$ 求导。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q4-s4',
      src: 'ch2-4-q4',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 3,
      q: String.raw`用对数求导法求下列函数的导数：
$y=\sqrt{x\sin x\sqrt{1-\mathrm{e}^x}}$.
（　）`,
      opts: [String.raw`$y'=\dfrac{1}{2\sqrt{1+\ln^2 x}}\cdot2\ln x\cdot\dfrac{1}{x}=\dfrac{\ln x}{x\sqrt{1+\ln^2 x}}$`, String.raw`$y'=\dfrac{1}{\sqrt{(\mathrm{e}^{2x})^2-1}}\cdot\mathrm{e}^{2x}\cdot2=\dfrac{2\mathrm{e}^{2x}}{\sqrt{\mathrm{e}^{4x}-1}}$`, String.raw`$y'=\dfrac{1}{2}\sqrt{x\sin x\sqrt{1-\mathrm{e}^x}}\left[\dfrac{1}{x}+\cot x-\dfrac{\mathrm{e}^x}{2(1-\mathrm{e}^x)}\right]$`, String.raw`$y'=2\arcsin x\cdot\dfrac{1}{\sqrt{1-x^2}}=\dfrac{2}{\sqrt{1-x^2}}\arcsin x$`],
      ans: 'C',
      exp: String.raw`两边取绝对值再取对数，用对数性质拆开，两边对 $x$ 求导。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q5-s1',
      src: 'ch2-4-q5',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'choice',
      score: 5,
      q: String.raw`求下列参数方程所确定的函数的导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$：
$\begin{cases}x=at^2,\\[2pt]y=bt^3;\end{cases}$
（　）`,
      opts: [String.raw`$y'=\dfrac{1}{\sec x+\tan x}(\sec x\tan x+\sec^2 x)=\sec x$`, String.raw`$y'=\dfrac{1}{\csc x-\cot x}(-\csc x\cot x+\csc^2 x)=\csc x$`, String.raw`$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{\mathrm{d}y}{\mathrm{d}t}}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{3bt^2}{2at}=\dfrac{3b}{2a}t$`, String.raw`$y'=\dfrac{1}{\sqrt{1-\sin^2 x}}\cos x=\dfrac{\cos x}{|\cos x|}$`],
      ans: 'C',
      exp: String.raw`用 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{y'(t)}{x'(t)}$。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q5-s2',
      src: 'ch2-4-q5',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'fill',
      score: 5,
      q: String.raw`求下列参数方程所确定的函数的导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$：
$\begin{cases}x=\theta(1-\sin\theta),\\[2pt]y=\theta\cos\theta.\end{cases}$
______`,
      ans: String.raw`$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{\mathrm{d}y}{\mathrm{d}\theta}}{\dfrac{\mathrm{d}x}{\mathrm{d}\theta}}=\dfrac{\cos\theta-\theta\sin\theta}{1-\sin\theta+\theta(-\cos\theta)}=\dfrac{\cos\theta-\theta\sin\theta}{1-\sin\theta-\theta\cos\theta}$`,
      exp: String.raw`用 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{y'(t)}{x'(t)}$。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q7-s1',
      src: 'ch2-4-q7',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'choice',
      score: 5,
      q: String.raw`写出下列曲线在所给参数值相应的点处的切线方程和法线方程：
$\begin{cases}x=\sin t,\\[2pt]y=\cos 2t,\end{cases}$ 在 $t=\dfrac{\pi}{4}$ 处
（　）`,
      opts: [String.raw`$\sqrt2x-4y-1=0$`, String.raw`$x^3+y^3-3axy=0$`, String.raw`$y^2-2xy+9=0$`, String.raw`$3x-4y+6a=0$`],
      ans: 'A',
      exp: String.raw`由参数式求斜率与对应点坐标，再写切线、法线方程。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q7-s2',
      src: 'ch2-4-q7',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`写出下列曲线在所给参数值相应的点处的切线方程和法线方程：
$\begin{cases}x=\dfrac{3at}{1+t^2},\\[2pt]y=\dfrac{3at^2}{1+t^2},\end{cases}$ 在 $t=2$ 处
______`,
      ans: String.raw`$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{\mathrm{d}y}{\mathrm{d}t}}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{\left(\dfrac{3at^2}{1+t^2}\right)'}{\dfrac{3at}{1+t^2}}=\dfrac{\dfrac{3a\left[2t(1+t^2)-t^2\cdot2t\right]}{(1+t^2)^2}}{\dfrac{3a\left[(1+t^2)-t\cdot2t\right]}{(1+t^2)^2}}$
$=\dfrac{2t}{1-t^2}$，
$\left.\dfrac{\mathrm{d}y}{\mathrm{d}x}\right|_{t=2}=-\dfrac{4}{3}$.
$t=2$ 对应点 $\left(\dfrac{6}{5}a,\dfrac{12}{5}a\right)$. 曲线在点 $\left(\dfrac{6}{5}a,\dfrac{12}{5}a\right)$ 处的切线方程为
$y-\dfrac{12}{5}a=-\dfrac{4}{3}\left(x-\dfrac{6}{5}a\right)$，
即 $4x+3y-12a=0$. 法线方程为
$y-\dfrac{12}{5}a=\dfrac{3}{4}\left(x-\dfrac{6}{5}a\right)$，
即 $3x-4y+6a=0$.`,
      exp: String.raw`由参数式求斜率与对应点坐标，再写切线、法线方程。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q8-s1',
      src: 'ch2-4-q8',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'choice',
      score: 3,
      q: String.raw`求下列参数方程所确定的函数的二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：
$\begin{cases}x=\dfrac{t^2}{2},\\[2pt]y=1-t;\end{cases}$
（　）`,
      opts: [String.raw`$y''=\dfrac{2y'}{y^3}=-\dfrac{2(1+y^2)}{y^5}=-2\csc^2(x+y)\cot^3(x+y)$`, String.raw`$y''=\dfrac{y-xy'}{y^2}=\dfrac{y-\dfrac{x^2}{y}}{y^2}=\dfrac{y^2-x^2}{y^3}=-\dfrac{1}{y^3}$`, String.raw`$\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{\dfrac{\mathrm{d}}{\mathrm{d}t}\left(\dfrac{\mathrm{d}y}{\mathrm{d}x}\right)}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{\dfrac{1}{t^2}}{t}=\dfrac{1}{t^3}$`, String.raw`$\dfrac{\mathrm{d}^3y}{\mathrm{d}x^3}=\dfrac{-\dfrac{1}{4}\left(-\dfrac{3}{t^4}-\dfrac{3}{t^2}\right)}{-2t}=-\dfrac{3}{8t^5}\left(1+t^2\right)$`],
      ans: 'C',
      exp: String.raw`用 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{\mathrm{d}}{\mathrm{d}t}\left(\dfrac{y'}{x'}\right)\Big/x'(t)$。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q8-s2',
      src: 'ch2-4-q8',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列参数方程所确定的函数的二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：
$\begin{cases}x=a\cos t,\\[2pt]y=b\sin t;\end{cases}$
______`,
      ans: String.raw`$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{b\cos t}{-a\sin t}=-\dfrac{b}{a}\cot t$，
$\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{\dfrac{\mathrm{d}}{\mathrm{d}t}\left(\dfrac{\mathrm{d}y}{\mathrm{d}x}\right)}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{-\dfrac{b}{a}\left(-\csc^2t\right)}{-a\sin t}=\dfrac{-b}{a^2\sin^3t}$.`,
      exp: String.raw`用 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{\mathrm{d}}{\mathrm{d}t}\left(\dfrac{y'}{x'}\right)\Big/x'(t)$。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q8-s3',
      src: 'ch2-4-q8',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'choice',
      score: 3,
      q: String.raw`求下列参数方程所确定的函数的二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：
$\begin{cases}x=3\mathrm{e}^{-t},\\[2pt]y=2\mathrm{e}^{t};\end{cases}$
（　）`,
      opts: [String.raw`$\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{-\dfrac{4}{3}\mathrm{e}^{2t}}{-3\mathrm{e}^{-t}}=\dfrac{4}{9}\mathrm{e}^{3t}$`, String.raw`$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{\mathrm{d}y}{\mathrm{d}t}}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{3bt^2}{2at}=\dfrac{3b}{2a}t$`, String.raw`$y''=-\dfrac{b^2}{a^2}\cdot\dfrac{y-xy'}{y^2}=-\dfrac{b^4}{a^2y^3}$`, String.raw`$\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{\dfrac{\mathrm{d}}{\mathrm{d}t}\left(\dfrac{\mathrm{d}y}{\mathrm{d}x}\right)}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{\dfrac{1}{t^2}}{t}=\dfrac{1}{t^3}$`],
      ans: 'A',
      exp: String.raw`用 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{\mathrm{d}}{\mathrm{d}t}\left(\dfrac{y'}{x'}\right)\Big/x'(t)$。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q8-s4',
      src: 'ch2-4-q8',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列参数方程所确定的函数的二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：
$\begin{cases}x=f'(t),\\[2pt]y=tf'(t)-f(t),\end{cases}$ 设 $f'(t)$ 存在且不为零
______`,
      ans: String.raw`$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{f'(t)+tf''(t)-f'(t)}{f''(t)}=t$，$\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{1}{f''(t)}$.`,
      exp: String.raw`用 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{\mathrm{d}}{\mathrm{d}t}\left(\dfrac{y'}{x'}\right)\Big/x'(t)$。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q9-s1',
      src: 'ch2-4-q9',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'choice',
      score: 5,
      q: String.raw`求下列参数方程所确定的函数的三阶导数 $\dfrac{\mathrm{d}^3y}{\mathrm{d}x^3}$：
$\begin{cases}x=1-t^2,\\[2pt]y=t-t^3;\end{cases}$
（　）`,
      opts: [String.raw`$\dfrac{\mathrm{d}^3y}{\mathrm{d}x^3}=\dfrac{\dfrac{1}{4}\left(-\dfrac{1}{t^2}+1\right)}{\dfrac{2t}{1+t^2}}=\dfrac{t^4-1}{8t^3}$`, String.raw`$y''=\dfrac{2y'}{y^3}=-\dfrac{2(1+y^2)}{y^5}=-2\csc^2(x+y)\cot^3(x+y)$`, String.raw`$\dfrac{\mathrm{d}^3y}{\mathrm{d}x^3}=\dfrac{-\dfrac{1}{4}\left(-\dfrac{3}{t^4}-\dfrac{3}{t^2}\right)}{-2t}=-\dfrac{3}{8t^5}\left(1+t^2\right)$`, String.raw`$y''=\dfrac{y-xy'}{y^2}=\dfrac{y-\dfrac{x^2}{y}}{y^2}=\dfrac{y^2-x^2}{y^3}=-\dfrac{1}{y^3}$`],
      ans: 'C',
      exp: String.raw`对二阶导数再对 $t$ 求导并除以 $x'(t)$。`,
      rubric: []
    },
    {
      id: 'o-ch2-4-q9-s2',
      src: 'ch2-4-q9',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`求下列参数方程所确定的函数的三阶导数 $\dfrac{\mathrm{d}^3y}{\mathrm{d}x^3}$：
$\begin{cases}x=\ln(1+t^2),\\[2pt]y=t-\arctan t.\end{cases}$
______`,
      ans: String.raw`$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{1-\dfrac{1}{1+t^2}}{\dfrac{2t}{1+t^2}}=\dfrac{t}{2}$，
$\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{\dfrac{1}{2}}{\dfrac{2t}{1+t^2}}=\dfrac{1+t^2}{4t}=\dfrac{1}{4}\left(\dfrac{1}{t}+t\right)$，
$\dfrac{\mathrm{d}^3y}{\mathrm{d}x^3}=\dfrac{\dfrac{1}{4}\left(-\dfrac{1}{t^2}+1\right)}{\dfrac{2t}{1+t^2}}=\dfrac{t^4-1}{8t^3}$.`,
      exp: String.raw`对二阶导数再对 $t$ 求导并除以 $x'(t)$。`,
      rubric: []
    }
  ]
};
