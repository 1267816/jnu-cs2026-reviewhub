/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch3-4',
  name: '习题3-4 函数的单调性与曲线的凹凸性',
  questions: [
    {
      id: 'o-ch3-4-q1',
      src: 'ch3-4-q1',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 2,
      q: String.raw`函数 $f(x)=\arctan x-x$ 在 $(-\infty,+\infty)$ 内的单调性是（　）。`,
      opts: [String.raw`单调增加`, String.raw`单调减少`, String.raw`先增后减`, String.raw`先减后增`],
      ans: 'B',
      exp: String.raw`求导，解 $f'(x)>0$ 与 $f'(x)<0$ 得单调区间。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q2',
      src: 'ch3-4-q2',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 2,
      q: String.raw`函数 $f(x)=x+\cos x$ 在 $(-\infty,+\infty)$ 内的单调性是（　）。`,
      opts: [String.raw`单调增加`, String.raw`单调减少`, String.raw`先增后减`, String.raw`先减后增`],
      ans: 'A',
      exp: String.raw`求导，解 $f'(x)>0$ 与 $f'(x)<0$ 得单调区间。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q3-s1',
      src: 'ch3-4-q3',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`确定下列函数的单调区间：
$y=2x^3-6x^2-18x-7$
______`,
      ans: String.raw`函数的定义域为 $(-\infty,+\infty)$，在 $(-\infty,+\infty)$ 内可导，且
$$y'=6x^2-12x-18=6(x-3)(x+1).$$
令 $y'=0$，得驻点 $x_1=-1,x_2=3$，这两个驻点把 $(-\infty,+\infty)$ 分成三个部分区间 $(-\infty,-1],[-1,3],[3,+\infty)$.
当 $-\infty<x<-1$ 及 $3<x<+\infty$ 时，$y'>0$，因此函数在 $(-\infty,-1],[3,+\infty)$ 上单调增加；当 $-1<x<3$ 时，$y'<0$，因此函数在 $[-1,3]$ 上单调减少.`,
      exp: String.raw`求导，解 $f'(x)>0$ 与 $f'(x)<0$ 得单调区间。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q3-s2',
      src: 'ch3-4-q3',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 1,
      q: String.raw`确定下列函数的单调区间：
$y=2x+\dfrac{8}{x}\quad(x>0)$
（　）`,
      opts: [String.raw`$[2,+\infty)$`, String.raw`$[n,+\infty)$`, String.raw`$\left[\dfrac{2a}{3},a\right]$`, String.raw`$\left[\dfrac{1}{2},1\right]$`],
      ans: 'A',
      exp: String.raw`求导，解 $f'(x)>0$ 与 $f'(x)<0$ 得单调区间。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q3-s3',
      src: 'ch3-4-q3',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`确定下列函数的单调区间：
$y=\dfrac{10}{4x^3-9x^2+6x}$
______`,
      ans: String.raw`函数除 $x=0$ 外处处可导，且
$$y'=\frac{-10(12x^2-18x+6)}{(4x^3-9x^2+6x)^2}=\frac{-120\left(x-\frac{1}{2}\right)(x-1)}{(4x^3-9x^2+6x)^2}.$$
令 $y'=0$，得驻点 $x_1=\dfrac{1}{2},x_2=1$. 这两个驻点把区间 $(-\infty,0)$ 及 $(0,+\infty)$ 分成四个部分区间 $(-\infty,0),\left(0,\dfrac{1}{2}\right],\left[\dfrac{1}{2},1\right],[1,+\infty)$.
当 $-\infty<x<0,0<x<\dfrac{1}{2},1<x<+\infty$ 时，$y'<0$，因此函数在 $(-\infty,0),\left(0,\dfrac{1}{2}\right],[1,+\infty)$ 内单调减少；当 $\dfrac{1}{2}<x<1$ 时，$y'>0$，因此函数在 $\left[\dfrac{1}{2},1\right]$ 上单调增加.`,
      exp: String.raw`求导，解 $f'(x)>0$ 与 $f'(x)<0$ 得单调区间。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q3-s4',
      src: 'ch3-4-q3',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 1,
      q: String.raw`确定下列函数的单调区间：
$y=\ln(x+\sqrt{1+x^2})$
（　）`,
      opts: [String.raw`$2^x>x^2\ (x>4)$`, String.raw`$\left[\dfrac{1}{2},+\infty\right)$`, String.raw`$(-\infty,+\infty)$`, String.raw`$y|_{x=-1}=-5$`],
      ans: 'C',
      exp: String.raw`求导，解 $f'(x)>0$ 与 $f'(x)<0$ 得单调区间。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q3-s5',
      src: 'ch3-4-q3',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`确定下列函数的单调区间：
$y=(x-1)(x+1)^3$
______`,
      ans: String.raw`函数在 $(-\infty,+\infty)$ 内可导，且
$$y'=(x+1)^3+(x-1)\cdot3(x+1)^2$$
$$=(x+1)^2(4x-2)=4(x+1)^2\left(x-\frac{1}{2}\right).$$
令 $y'=0$，得驻点 $x_1=-1,x_2=\dfrac{1}{2}$，这两个驻点把区间 $(-\infty,+\infty)$ 分成三个部分区间 $(-\infty,-1],\left[-1,\dfrac{1}{2}\right]$ 及 $\left[\dfrac{1}{2},+\infty\right)$.
当 $-\infty<x<-1$ 及 $-1<x<\dfrac{1}{2}$ 时，$y'<0$，因此函数在 $\left(-\infty,\dfrac{1}{2}\right]$ 上单调减少；当 $\dfrac{1}{2}<x<+\infty$ 时，$y'>0$，因此函数在 $\left[\dfrac{1}{2},+\infty\right)$ 上单调增加.`,
      exp: String.raw`求导，解 $f'(x)>0$ 与 $f'(x)<0$ 得单调区间。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q3-s6',
      src: 'ch3-4-q3',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 1,
      q: String.raw`确定下列函数的单调区间：
$y=\sqrt[3]{(2x-a)(a-x)^2}\quad(a>0)$
（　）`,
      opts: [String.raw`$\left[\dfrac{2a}{3},a\right]$`, String.raw`$[2,+\infty)$`, String.raw`$[n,+\infty)$`, String.raw`$\left[\dfrac{1}{2},1\right]$`],
      ans: 'A',
      exp: String.raw`求导，解 $f'(x)>0$ 与 $f'(x)<0$ 得单调区间。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q3-s7',
      src: 'ch3-4-q3',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`确定下列函数的单调区间：
$y=x^n\mathrm{e}^{-x}\quad(n>0,x\geqslant0)$
______`,
      ans: String.raw`函数在 $[0,+\infty)$ 内可导，且
$$y'=nx^{n-1}\mathrm{e}^{-x}-x^n\mathrm{e}^{-x}=x^{n-1}\mathrm{e}^{-x}(n-x).$$
令 $y'=0$，得驻点 $x_1=n$，这个驻点把区间 $[0,+\infty)$ 分成两个部分区间 $[0,n],[n,+\infty)$.
当 $0<x<n$ 时，$y'>0$，因此函数在 $[0,n]$ 上单调增加；当 $n<x<+\infty$ 时，$y'<0$，因此函数在 $[n,+\infty)$ 上单调减少.`,
      exp: String.raw`求导，解 $f'(x)>0$ 与 $f'(x)<0$ 得单调区间。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q3-s8',
      src: 'ch3-4-q3',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 1,
      q: String.raw`确定下列函数的单调区间：
$y=x+|\sin 2x|$
（　）`,
      opts: [String.raw`$1+\dfrac{x}{2}>\sqrt{1+x}\quad(x>0)$`, String.raw`$$\frac{\tan x_2}{\tan x_1}>\frac{x_2}{x_1}.$$`, String.raw`$(k=0,\pm1,\pm2,\cdots)$`, String.raw`$$\ln(1+x)>\frac{\arctan x}{1+x}.$$`],
      ans: 'C',
      exp: String.raw`求导，解 $f'(x)>0$ 与 $f'(x)<0$ 得单调区间。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q5-s1',
      src: 'ch3-4-q5',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`证明下列不等式：
当 $x>0$ 时，$1+\dfrac{1}{2}x>\sqrt{1+x}$
______`,
      ans: String.raw`取 $f(t)=1+\dfrac{1}{2}t-\sqrt{1+t},t\in[0,x]$.
$$f'(t)=\frac{1}{2}-\frac{1}{2\sqrt{1+t}}=\frac{\sqrt{1+t}-1}{2\sqrt{1+t}}>0,\quad t\in(0,x).$$
因此，函数 $f(t)$ 在 $[0,x]$ 上单调增加，故当 $x>0$ 时，$f(x)>f(0)$，即
$$1+\frac{1}{2}x-\sqrt{1+x}>1+\frac{1}{2}\cdot0-\sqrt{1+0}=0,$$
亦即 $1+\dfrac{x}{2}>\sqrt{1+x}\quad(x>0)$.`,
      exp: String.raw`移项构造辅助函数，求导判断单调性，再与端点值比较。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q5-s2',
      src: 'ch3-4-q5',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 2,
      q: String.raw`证明下列不等式：
当 $x>0$ 时，$1+x\ln(x+\sqrt{1+x^2})>\sqrt{1+x^2}$
（　）`,
      opts: [String.raw`$1+x\ln(x+\sqrt{1+x^2})>\sqrt{1+x^2}\quad(x>0)$`, String.raw`$$|\arctan a-\arctan b|=\frac{1}{1+\xi^2}|a-b|\leqslant|a-b|.$$`, String.raw`$\dfrac{1}{2}(x^n+y^n)>\left(\dfrac{x+y}{2}\right)^n\quad(x>0,y>0,x\neq y,n>1)$`, String.raw`$$x\ln x+y\ln y>(x+y)\ln\frac{x+y}{2}\quad(x\neq y).$$`],
      ans: 'A',
      exp: String.raw`移项构造辅助函数，求导判断单调性，再与端点值比较。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q5-s3',
      src: 'ch3-4-q5',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`证明下列不等式：
当 $0<x<\dfrac{\pi}{2}$ 时，$\sin x+\tan x>2x$
______`,
      ans: String.raw`取 $f(x)=\sin x+\tan x-2x,x\in\left(0,\dfrac{\pi}{2}\right)$.
$$f'(x)=\cos x+\sec^2 x-2,$$
$$f''(x)=-\sin x+2\sec^2 x\tan x=\sin x(2\sec^3 x-1)>0,\quad x\in\left(0,\frac{\pi}{2}\right).$$
因此，$f'(x)$ 在 $\left[0,\dfrac{\pi}{2}\right)$ 上单调增加，故当 $x\in\left(0,\dfrac{\pi}{2}\right)$ 时 $f'(x)>f'(0)=0$，从而 $f(x)$ 在 $\left[0,\dfrac{\pi}{2}\right]$ 上单调增加，即 $f(x)>f(0)=0$，亦即
$$\sin x+\tan x-2x>0,x\in\left(0,\frac{\pi}{2}\right),$$
所以，$\sin x+\tan x>2x,x\in\left(0,\dfrac{\pi}{2}\right)$.`,
      exp: String.raw`移项构造辅助函数，求导判断单调性，再与端点值比较。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q5-s4',
      src: 'ch3-4-q5',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 2,
      q: String.raw`证明下列不等式：
当 $0<x<\dfrac{\pi}{2}$ 时，$\tan x>x+\dfrac{1}{3}x^3$
（　）`,
      opts: [String.raw`$\sin x+\tan x>2x,x\in\left(0,\dfrac{\pi}{2}\right)$`, String.raw`$$\frac{\tan x_2}{\tan x_1}>\frac{x_2}{x_1}.$$`, String.raw`$$\tan x>x+\frac{1}{3}x^3\quad\left(0<x<\frac{\pi}{2}\right).$$`, String.raw`$$\ln(1+x)>\frac{\arctan x}{1+x}.$$`],
      ans: 'C',
      exp: String.raw`移项构造辅助函数，求导判断单调性，再与端点值比较。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q5-s5',
      src: 'ch3-4-q5',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`证明下列不等式：
当 $x>4$ 时，$2^x>x^2$
______`,
      ans: String.raw`取 $f(t)=t\ln 2-2\ln t,t\in[4,x]$.
$$f'(t)=\ln 2-\frac{2}{t}=\frac{\ln 4}{2}-\frac{2}{x}>\frac{\ln \mathrm{e}}{2}-\frac{2}{4}=0,$$
故当 $x>4$ 时，$f(x)$ 单调增加，从而 $f(x)>f(4)=0$，即
$$x\ln 2-2\ln x>0,$$
亦即 $2^x>x^2\ (x>4)$.`,
      exp: String.raw`移项构造辅助函数，求导判断单调性，再与端点值比较。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q7',
      src: 'ch3-4-q7',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：单调函数的导函数必为单调函数。`,
      ans: false,
      exp: String.raw`求导说明 $f'(x)=1+\cos x\ge0$ 但 $f'(x)$ 不单调，由此否定。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q9-s1',
      src: 'ch3-4-q9',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'choice',
      score: 3,
      q: String.raw`判定下列曲线的凹凸性：
$y=4x-x^2$
（　）`,
      opts: [String.raw`$(-\infty,+\infty)$`, String.raw`$\left(\dfrac{5}{3},\dfrac{20}{27}\right)$`, String.raw`$2^x>x^2\ (x>4)$`, String.raw`$\left[\dfrac{1}{2},+\infty\right)$`],
      ans: 'A',
      exp: String.raw`求二阶导数，由 $f''$ 的符号判断凹凸区间；$f''=0$ 且两侧变号处为拐点。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q9-s2',
      src: 'ch3-4-q9',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`判定下列曲线的凹凸性：
$y=\mathrm{sh}\,x$
______`,
      ans: String.raw`$y'=\mathrm{ch}\,x,y''=\mathrm{sh}\,x$，令 $y''=0$，得 $x=0$.
当 $-\infty<x<0$ 时，$y''<0$，曲线 $y=\mathrm{sh}\,x$ 在 $(-\infty,0]$ 上是凸的.
当 $0<x<+\infty$ 时，$y''>0$，曲线 $y=\mathrm{sh}\,x$ 在 $[0,+\infty)$ 上是凹的.`,
      exp: String.raw`求二阶导数，由 $f''$ 的符号判断凹凸区间；$f''=0$ 且两侧变号处为拐点。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q9-s3',
      src: 'ch3-4-q9',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'choice',
      score: 3,
      q: String.raw`判定下列曲线的凹凸性：
$y=x+\dfrac{1}{x}\quad(x>0)$
（　）`,
      opts: [String.raw`$[0,+\infty)$`, String.raw`$[2,+\infty)$`, String.raw`$(0,+\infty)$`, String.raw`$[n,+\infty)$`],
      ans: 'C',
      exp: String.raw`求二阶导数，由 $f''$ 的符号判断凹凸区间；$f''=0$ 且两侧变号处为拐点。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q9-s4',
      src: 'ch3-4-q9',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`判定下列曲线的凹凸性：
$y=\arctan x$
______`,
      ans: String.raw`$y'=\arctan x+\dfrac{x}{1+x^2},y''=\dfrac{1}{1+x^2}+\dfrac{1+x^2-x\cdot2x}{(1+x^2)^2}=\dfrac{2}{(1+x^2)^2}>0$，
故曲线 $y=x\arctan x$ 在 $(-\infty,+\infty)$ 内是凹的.`,
      exp: String.raw`求二阶导数，由 $f''$ 的符号判断凹凸区间；$f''=0$ 且两侧变号处为拐点。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q10-s1',
      src: 'ch3-4-q10',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'choice',
      score: 2,
      q: String.raw`求下列函数图形的拐点及凹或凸的区间：
$y=x^3-5x^2+3x+5$
（　）`,
      opts: [String.raw`$\left(\dfrac{5}{3},\dfrac{20}{27}\right)$`, String.raw`$(-\infty,+\infty)$`, String.raw`$2^x>x^2\ (x>4)$`, String.raw`$\left[\dfrac{1}{2},+\infty\right)$`],
      ans: 'A',
      exp: String.raw`求二阶导数，由 $f''$ 的符号判断凹凸区间；$f''=0$ 且两侧变号处为拐点。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q10-s2',
      src: 'ch3-4-q10',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列函数图形的拐点及凹或凸的区间：
$y=x\mathrm{e}^{-x}$
______`,
      ans: String.raw`$y'=\mathrm{e}^{-x}-x\mathrm{e}^{-x}=(1-x)\mathrm{e}^{-x},y''=-\mathrm{e}^{-x}+(1-x)(-\mathrm{e}^{-x})=\mathrm{e}^{-x}(x-2)$.
令 $y''=0$，得 $x=2$.
当 $-\infty<x<2$ 时，$y''<0$，因此曲线在 $(-\infty,2]$ 上是凸的；当 $2<x<+\infty$ 时，$y''>0$，因此曲线在 $(2,+\infty)$ 上是凹的. 故点 $\left(2,\dfrac{2}{\mathrm{e}^2}\right)$ 为拐点.`,
      exp: String.raw`求二阶导数，由 $f''$ 的符号判断凹凸区间；$f''=0$ 且两侧变号处为拐点。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q10-s3',
      src: 'ch3-4-q10',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'choice',
      score: 2,
      q: String.raw`求下列函数图形的拐点及凹或凸的区间：
$y=(x+1)^4+\mathrm{e}^x$
（　）`,
      opts: [String.raw`$\left(\dfrac{5}{3},\dfrac{20}{27}\right)$`, String.raw`$2^x>x^2\ (x>4)$`, String.raw`$(-\infty,+\infty)$`, String.raw`$\left[\dfrac{1}{2},+\infty\right)$`],
      ans: 'C',
      exp: String.raw`求二阶导数，由 $f''$ 的符号判断凹凸区间；$f''=0$ 且两侧变号处为拐点。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q10-s4',
      src: 'ch3-4-q10',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列函数图形的拐点及凹或凸的区间：
$y=\ln(x^2+1)$
______`,
      ans: String.raw`$y'=\dfrac{2x}{x^2+1},y''=\dfrac{2(x^2+1)-2x\cdot2x}{(x^2+1)^2}=\dfrac{-2(x-1)(x+1)}{(x^2+1)^2}$.
令 $y''=0$，得 $x_1=-1,x_2=1$.
当 $-\infty<x<-1$ 时，$y''<0$，因此曲线在 $(-\infty,-1]$ 上是凸的；当 $-1<x<1$ 时，$y''>0$，因此曲线在 $[-1,1]$ 上是凹的；当 $1<x<+\infty$ 时，$y''<0$，因此曲线在 $[1,+\infty)$ 上是凸的. 曲线有两个拐点，分别为 $(-1,\ln 2),(1,\ln 2)$.`,
      exp: String.raw`求二阶导数，由 $f''$ 的符号判断凹凸区间；$f''=0$ 且两侧变号处为拐点。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q10-s5',
      src: 'ch3-4-q10',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'choice',
      score: 2,
      q: String.raw`求下列函数图形的拐点及凹或凸的区间：
$y=\mathrm{e}^{\arctan x}$
（　）`,
      opts: [String.raw`$\left(\dfrac{1}{2},\mathrm{e}^{\arctan \frac{1}{2}}\right)$`, String.raw`$(-1,\ln 2),(1,\ln 2)$`, String.raw`$y|_{x=-5}=\sqrt6-5$`, String.raw`$(k=0,\pm1,\pm2,\cdots)$`],
      ans: 'A',
      exp: String.raw`求二阶导数，由 $f''$ 的符号判断凹凸区间；$f''=0$ 且两侧变号处为拐点。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q10-s6',
      src: 'ch3-4-q10',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列函数图形的拐点及凹或凸的区间：
$y=x^4(12\ln x-7)$
______`,
      ans: String.raw`$y'=4x^3(12\ln x-7)+x^4\cdot12\dfrac{1}{x}=4x^3(12\ln x-4)$，
$$y''=12x^2(12\ln x-4)+4x^3\cdot12\frac{1}{x}=144x^2\ln x(x>0).$$
令 $y''=0$，得 $x=1$.
当 $0<x<1$ 时，$y''<0$，因此曲线在 $(0,1]$ 上是凸的；当 $1<x<+\infty$ 时，$y''>0$，因此曲线在 $[1,+\infty)$ 上是凹的. 故点 $(1,-7)$ 为拐点.`,
      exp: String.raw`求二阶导数，由 $f''$ 的符号判断凹凸区间；$f''=0$ 且两侧变号处为拐点。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q11-s1',
      src: 'ch3-4-q11',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 3,
      q: String.raw`利用函数图形的凹凸性，证明下列不等式：
$\dfrac{1}{2}(x^n+y^n)>\left(\dfrac{x+y}{2}\right)^n\quad(x>0,y>0,x\neq y,n>1)$
（　）`,
      opts: [String.raw`$$|\arctan a-\arctan b|=\frac{1}{1+\xi^2}|a-b|\leqslant|a-b|.$$`, String.raw`$1+x\ln(x+\sqrt{1+x^2})>\sqrt{1+x^2}\quad(x>0)$`, String.raw`$\dfrac{1}{2}(x^n+y^n)>\left(\dfrac{x+y}{2}\right)^n\quad(x>0,y>0,x\neq y,n>1)$`, String.raw`$$x\ln x+y\ln y>(x+y)\ln\frac{x+y}{2}\quad(x\neq y).$$`],
      ans: 'C',
      exp: String.raw`设对应函数并判断凸性，代入凸函数定义或 Jensen 不等式。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q11-s2',
      src: 'ch3-4-q11',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`利用函数图形的凹凸性，证明下列不等式：
$\dfrac{\mathrm{e}^x+\mathrm{e}^y}{2}>\mathrm{e}^{\frac{x+y}{2}}\quad(x\neq y)$
______`,
      ans: String.raw`取函数 $f(t)=\mathrm{e}^t,t\in(-\infty,+\infty)$. $f'(t)=\mathrm{e}^t,f''(t)=\mathrm{e}^t>0,t\in(-\infty,+\infty)$. 因此 $f(t)=\mathrm{e}^t$ 在 $(-\infty,+\infty)$ 内图形是凹的，故对任何 $x,y\in(-\infty,+\infty),x\neq y$, 恒有 $\dfrac{1}{2}[f(x)+f(y)]>f\left(\dfrac{x+y}{2}\right)$, 即
$$\frac{1}{2}(\mathrm{e}^x+\mathrm{e}^y)>\mathrm{e}^{\frac{x+y}{2}}\quad(x\neq y).$$`,
      exp: String.raw`设对应函数并判断凸性，代入凸函数定义或 Jensen 不等式。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q11-s3',
      src: 'ch3-4-q11',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 3,
      q: String.raw`利用函数图形的凹凸性，证明下列不等式：
$x\ln x+y\ln y>(x+y)\ln\dfrac{x+y}{2}\quad(x>0,y>0,x\neq y)$
（　）`,
      opts: [String.raw`$$x\ln x+y\ln y>(x+y)\ln\frac{x+y}{2}\quad(x\neq y).$$`, String.raw`$$\frac{1}{2}(\mathrm{e}^x+\mathrm{e}^y)>\mathrm{e}^{\frac{x+y}{2}}\quad(x\neq y).$$`, String.raw`$1+x\ln(x+\sqrt{1+x^2})>\sqrt{1+x^2}\quad(x>0)$`, String.raw`$\sin x+\tan x>2x,x\in\left(0,\dfrac{\pi}{2}\right)$`],
      ans: 'A',
      exp: String.raw`设对应函数并判断凸性，代入凸函数定义或 Jensen 不等式。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q16',
      src: 'ch3-4-q16',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若 $f(x)$ 在 $x_0$ 某邻域内三阶连续可导，$f''(x_0)=0$ 且 $f'''(x_0)\ne0$，则 $(x_0,f(x_0))$ 是曲线的拐点。`,
      ans: true,
      exp: String.raw`由 $f''(x_0)=0$、$f'''(x_0)\ne0$ 知 $f''$ 在 $x_0$ 两侧变号，故为拐点。`,
      rubric: []
    }
  ]
};
