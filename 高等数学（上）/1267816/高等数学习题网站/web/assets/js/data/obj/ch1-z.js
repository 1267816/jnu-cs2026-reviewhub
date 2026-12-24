/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch1-z',
  name: '总习题一',
  questions: [
    {
      id: 'o-ch1-z-q1',
      src: 'ch1-z-q1',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'choice',
      score: 2,
      q: String.raw`数列 $\{x_n\}$ 有界是数列 $\{x_n\}$ 收敛的（　）。`,
      opts: [String.raw`充分而不必要条件`, String.raw`必要而不充分条件`, String.raw`充分必要条件`, String.raw`既不充分也不必要条件`],
      ans: 'B',
      exp: String.raw`判断“$A$ 是 $B$ 的什么条件”：$B\Rightarrow A$ 则 $A$ 必要，$A\Rightarrow B$ 则 $A$ 充分。收敛 $\Rightarrow$ 有界，反之不成立；极限存在 $\Rightarrow$ 局部有界，反之不成立；无穷大 $\Rightarrow$ 局部无界，反之不成立。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q3a',
      src: 'ch1-z-q3a',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'choice',
      score: 4,
      q: String.raw`设 $f(x)=2^x+3^x-2$，则当 $x\to0$ 时，有（　）。`,
      opts: [String.raw`$f(x)$ 与 $x$ 是等价无穷小`, String.raw`$f(x)$ 与 $x$ 同阶但非等价无穷小`, String.raw`$f(x)$ 是比 $x$ 高阶的无穷小`, String.raw`$f(x)$ 是比 $x$ 低阶的无穷小`],
      ans: 'B',
      exp: String.raw`$\lim\limits_{x\to0}\dfrac{2^x+3^x-2}{x}=\lim\limits_{x\to0}\dfrac{2^x-1}{x}+\lim\limits_{x\to0}\dfrac{3^x-1}{x}=\ln2+\ln3=\ln6\ne1$，是非零常数，所以同阶但非等价。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q3b',
      src: 'ch1-z-q3b',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'choice',
      score: 4,
      q: String.raw`设 $f(x)=\dfrac{e^{\frac{1}{x}}-1}{e^{\frac{1}{x}}+1}$，则 $x=0$ 是 $f(x)$ 的（　）。`,
      opts: [String.raw`可去间断点`, String.raw`跳跃间断点`, String.raw`第二类间断点`, String.raw`连续点`],
      ans: 'B',
      exp: String.raw`$x\to0^+$ 时 $e^{\frac{1}{x}}\to+\infty$，$f(x)\to1$；$x\to0^-$ 时 $e^{\frac{1}{x}}\to0$，$f(x)\to-1$。左右极限存在但不相等，是跳跃间断点。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q4-s1',
      src: 'ch1-z-q4',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 2,
      q: String.raw`*4. 设 $f(x)$ 的定义域是 $[0,1]$，求下列函数的定义域：
$f(e^x)$
（　）`,
      opts: [String.raw`$(-\infty,1)$`, String.raw`$(0,+\infty)$`, String.raw`$(-\infty,0]$`, String.raw`$[0,+\infty)$`],
      ans: 'C',
      exp: String.raw`令内层函数的值落在 $[0,1]$ 内解不等式；注意 $\arctan x$ 的单调区间与 $\cos x$ 的周期性。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q4-s2',
      src: 'ch1-z-q4',
      point: ['第1章 函数与极限', '函数'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`*4. 设 $f(x)$ 的定义域是 $[0,1]$，求下列函数的定义域：
$f(\ln x)$
______`,
      ans: String.raw`由 $0\le\ln x\le1$ 得 $1\le x\le e$，定义域为 $[1,e]$。`,
      exp: String.raw`令内层函数的值落在 $[0,1]$ 内解不等式；注意 $\arctan x$ 的单调区间与 $\cos x$ 的周期性。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q4-s3',
      src: 'ch1-z-q4',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 2,
      q: String.raw`*4. 设 $f(x)$ 的定义域是 $[0,1]$，求下列函数的定义域：
$f(\arctan x)$
（　）`,
      opts: [String.raw`$[0,\tan1]$`, String.raw`$(-\infty,0]$`, String.raw`$(-\infty,1)$`, String.raw`$(0,+\infty)$`],
      ans: 'A',
      exp: String.raw`令内层函数的值落在 $[0,1]$ 内解不等式；注意 $\arctan x$ 的单调区间与 $\cos x$ 的周期性。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q4-s4',
      src: 'ch1-z-q4',
      point: ['第1章 函数与极限', '函数'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`*4. 设 $f(x)$ 的定义域是 $[0,1]$，求下列函数的定义域：
$f(\cos x)$
______`,
      ans: String.raw`由 $0\le\cos x\le1$ 得 $2n\pi-\dfrac{\pi}{2}\le x\le2n\pi+\dfrac{\pi}{2}\ (n\in\mathbf{Z})$，定义域为 $\bigcup_{n\in\mathbf{Z}}\left[2n\pi-\dfrac{\pi}{2},2n\pi+\dfrac{\pi}{2}\right]$。`,
      exp: String.raw`令内层函数的值落在 $[0,1]$ 内解不等式；注意 $\arctan x$ 的单调区间与 $\cos x$ 的周期性。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q6-s1',
      src: 'ch1-z-q6',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 2,
      q: String.raw`*6. 利用 $y=\sin x$ 的图形作出下列函数的图形：
$y=|\sin x|$
（　）`,
      opts: [String.raw`$[1,e]$`, String.raw`$[2,4]$`, String.raw`$[0,1]$`, String.raw`$(-2,2)$`],
      ans: 'C',
      exp: String.raw`(1) 绝对值把负值翻正；(2) 自变量取绝对值得到偶函数，保留右侧再对称；(3) $y=A\sin\omega x$ 的振幅为 $|A|$、周期为 $\dfrac{2\pi}{|\omega|}$。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q6-s2',
      src: 'ch1-z-q6',
      point: ['第1章 函数与极限', '函数'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`*6. 利用 $y=\sin x$ 的图形作出下列函数的图形：
$y=\sin|x|$
______`,
      ans: String.raw`因为 $\sin|-x|=\sin|x|$ 是偶函数，先画出 $y=\sin x$ 在 $x\ge0$ 的部分，再关于 $y$ 轴对称地翻到 $x<0$ 一侧，得到关于 $y$ 轴对称的波浪形。`,
      exp: String.raw`(1) 绝对值把负值翻正；(2) 自变量取绝对值得到偶函数，保留右侧再对称；(3) $y=A\sin\omega x$ 的振幅为 $|A|$、周期为 $\dfrac{2\pi}{|\omega|}$。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q6-s3',
      src: 'ch1-z-q6',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 2,
      q: String.raw`*6. 利用 $y=\sin x$ 的图形作出下列函数的图形：
$y=2\sin\dfrac{x}{2}$
（　）`,
      opts: [String.raw`$2$`, String.raw`$G$`, String.raw`$H$`, String.raw`$y$`],
      ans: 'A',
      exp: String.raw`(1) 绝对值把负值翻正；(2) 自变量取绝对值得到偶函数，保留右侧再对称；(3) $y=A\sin\omega x$ 的振幅为 $|A|$、周期为 $\dfrac{2\pi}{|\omega|}$。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q9-s1',
      src: 'ch1-z-q9',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`9. 求下列极限：
$\lim\limits_{x\to1}\dfrac{x^2-x+1}{(x-1)^2}$
______`,
      ans: String.raw`分子趋于 $1$，分母趋于 $0^+$，所以极限为 $\infty$。`,
      exp: String.raw`(1) 先判断类型；(2) 根式有理化；(3)(5)(6) 幂指函数取对数或凑第二个重要极限；(4)(8) 等价无穷小；(7) 换元后凑 $\ln(1+\Box)/\Box$。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q9-s2',
      src: 'ch1-z-q9',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`9. 求下列极限：
$\lim\limits_{x\to+\infty}x(\sqrt{x^2+1}-x)$
（　）`,
      opts: [String.raw`$$\lim_{x\to a}\frac{\ln x-\ln a}{x-a}=\lim_{t\to0}\frac{\ln\left(1+\frac{t}{a}\right)}{t}=\frac{1}{a}\lim_{t\to0}\ln\left(1+\frac{t}{a}\right)^{\frac{a}{t}}=\frac{1}{a}.$$`, String.raw`$$\lim_{x\to0}\frac{\sin(x^n)}{(\sin x)^m}=\lim_{x\to0}\frac{x^n}{x^m}=\begin{cases}0, & n>m,\\ 1, & n=m,\\ \infty, & n<m.\end{cases}$$`, String.raw`$\lim\limits_{x\to+\infty}\dfrac{x}{\sqrt{x^2+1}+x}=\lim\limits_{x\to+\infty}\dfrac{1}{\sqrt{1+\frac{1}{x^2}}+1}=\dfrac{1}{2}$`, String.raw`$\lim\limits_{x\to4}\dfrac{(x-4)(x-2)}{(x-4)(x-1)}=\lim\limits_{x\to4}\dfrac{x-2}{x-1}=\dfrac{2}{3}$`],
      ans: 'C',
      exp: String.raw`(1) 先判断类型；(2) 根式有理化；(3)(5)(6) 幂指函数取对数或凑第二个重要极限；(4)(8) 等价无穷小；(7) 换元后凑 $\ln(1+\Box)/\Box$。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q9-s3',
      src: 'ch1-z-q9',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`9. 求下列极限：
$\lim\limits_{x\to\infty}\left(\dfrac{2x+3}{2x+1}\right)^{x+1}$
______`,
      ans: String.raw`$\left(\dfrac{2x+3}{2x+1}\right)^{x+1}=\left(1+\dfrac{1}{x+\frac{1}{2}}\right)^{x+1}=\left[\left(1+\dfrac{1}{x+\frac{1}{2}}\right)^{x+\frac{1}{2}}\right]^{\frac{x+1}{x+\frac{1}{2}}}$，底数部分趋于 $e$，指数趋于 $1$，所以极限为 $e$。`,
      exp: String.raw`(1) 先判断类型；(2) 根式有理化；(3)(5)(6) 幂指函数取对数或凑第二个重要极限；(4)(8) 等价无穷小；(7) 换元后凑 $\ln(1+\Box)/\Box$。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q9-s4',
      src: 'ch1-z-q9',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`9. 求下列极限：
$\lim\limits_{x\to0}\dfrac{\tan x-\sin x}{x^3}$
（　）`,
      opts: [String.raw`$=\dfrac{1}{2}$`, String.raw`$1\times2=2$`, String.raw`$\infty$`, String.raw`$=e^0=1$`],
      ans: 'A',
      exp: String.raw`(1) 先判断类型；(2) 根式有理化；(3)(5)(6) 幂指函数取对数或凑第二个重要极限；(4)(8) 等价无穷小；(7) 换元后凑 $\ln(1+\Box)/\Box$。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q9-s5',
      src: 'ch1-z-q9',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`9. 求下列极限：
$\lim\limits_{x\to0}\left(\dfrac{a^x+b^x+c^x}{3}\right)^{\frac{1}{x}}\ (a>0,b>0,c>0)$
______`,
      ans: String.raw`记 $L=\lim\limits_{x\to0}\left(\dfrac{a^x+b^x+c^x}{3}\right)^{\frac{1}{x}}$，取对数：
$$\ln L=\lim_{x\to0}\frac{1}{x}\ln\left(1+\frac{a^x+b^x+c^x-3}{3}\right)=\lim_{x\to0}\frac{1}{3}\left(\frac{a^x-1}{x}+\frac{b^x-1}{x}+\frac{c^x-1}{x}\right)=\frac{\ln a+\ln b+\ln c}{3},$$
所以 $L=(abc)^{\frac{1}{3}}$。`,
      exp: String.raw`(1) 先判断类型；(2) 根式有理化；(3)(5)(6) 幂指函数取对数或凑第二个重要极限；(4)(8) 等价无穷小；(7) 换元后凑 $\ln(1+\Box)/\Box$。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q9-s6',
      src: 'ch1-z-q9',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`9. 求下列极限：
$\lim\limits_{x\to\frac{\pi}{2}}(\sin x)^{\tan x}$
（　）`,
      opts: [String.raw`$\omega$`, String.raw`$1\times2=2$`, String.raw`$=e^0=1$`, String.raw`$=\dfrac{1}{2}$`],
      ans: 'C',
      exp: String.raw`(1) 先判断类型；(2) 根式有理化；(3)(5)(6) 幂指函数取对数或凑第二个重要极限；(4)(8) 等价无穷小；(7) 换元后凑 $\ln(1+\Box)/\Box$。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q9-s7',
      src: 'ch1-z-q9',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`9. 求下列极限：
$\lim\limits_{x\to a}\dfrac{\ln x-\ln a}{x-a}\ (a>0)$
______`,
      ans: String.raw`令 $x=a+t$，则
$$\lim_{x\to a}\frac{\ln x-\ln a}{x-a}=\lim_{t\to0}\frac{\ln\left(1+\frac{t}{a}\right)}{t}=\frac{1}{a}\lim_{t\to0}\ln\left(1+\frac{t}{a}\right)^{\frac{a}{t}}=\frac{1}{a}.$$`,
      exp: String.raw`(1) 先判断类型；(2) 根式有理化；(3)(5)(6) 幂指函数取对数或凑第二个重要极限；(4)(8) 等价无穷小；(7) 换元后凑 $\ln(1+\Box)/\Box$。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q9-s8',
      src: 'ch1-z-q9',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 1,
      q: String.raw`9. 求下列极限：
$\lim\limits_{x\to0}\dfrac{x\tan x}{\sqrt{1-x^2}-1}$
（　）`,
      opts: [String.raw`$=\lim\limits_{x\to0}\dfrac{x^2}{-\frac{1}{2}x^2}=-2$`, String.raw`$=\lim\limits_{x\to0}\dfrac{\frac{1}{2}x^3}{x^3}=\dfrac{1}{2}$`, String.raw`$=\lim\limits_{n\to\infty}\dfrac{n(n-1)}{2n^2}=\dfrac{1}{2}$`, String.raw`$\lim\limits_{n\to\infty}\sqrt{1+\dfrac{1}{n}}=1$`],
      ans: 'A',
      exp: String.raw`(1) 先判断类型；(2) 根式有理化；(3)(5)(6) 幂指函数取对数或凑第二个重要极限；(4)(8) 等价无穷小；(7) 换元后凑 $\ln(1+\Box)/\Box$。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q14-s1',
      src: 'ch1-z-q14',
      point: ['第1章 函数与极限', '函数'],
      type: 'fill',
      auto: false,
      score: 4,
      q: String.raw`14. 如果存在直线 $L:y=kx+b$，使得当 $x\to\infty$（或 $x\to+\infty$，$x\to-\infty$）时，曲线 $y=f(x)$ 上的动点 $M(x,y)$ 到直线 $L$ 的距离 $d(M,L)\to0$，则称 $L$ 为曲线 $y=f(x)$ 的渐近线。当直线 $L$ 的斜率 $k\ne0$ 时，称 $L$ 为斜渐近线。
证明：直线 $L:y=kx+b$ 为曲线 $y=f(x)$ 的渐近线的充分必要条件是
$$k=\lim_{x\to\infty}\frac{f(x)}{x},\quad b=\lim_{x\to\infty}[f(x)-kx]$$
（极限过程也可换为 $x\to+\infty$ 或 $x\to-\infty$）
______`,
      ans: String.raw`只证 $x\to+\infty$ 的情形，其余类似。
必要性：设 $L:y=kx+b$ 是曲线 $y=f(x)$ 当 $x\to+\infty$ 时的渐近线，则 $d(M,L)\to0$。点 $M(x,f(x))$ 到直线 $kx-y+b=0$ 的距离为
$$d=\frac{|f(x)-(kx+b)|}{\sqrt{1+k^2}},$$
所以 $d\to0$ 等价于 $\lim\limits_{x\to+\infty}[f(x)-kx-b]=0$。于是
$$\lim_{x\to+\infty}[f(x)-kx]=\lim_{x\to+\infty}\{[f(x)-kx-b]+b\}=b,$$
$$\lim_{x\to+\infty}\frac{f(x)}{x}=\lim_{x\to+\infty}\left\{\frac{1}{x}[f(x)-kx]+k\right\}=k.$$
充分性：若上述两式成立，则 $b=\lim\limits_{x\to+\infty}[f(x)-kx]$，即 $\lim\limits_{x\to+\infty}[f(x)-kx-b]=0$，从而 $d=\dfrac{|f(x)-kx-b|}{\sqrt{1+k^2}}\to0$，所以 $L$ 是渐近线。$k=0$ 时上述推导同样适用，得到水平渐近线。`,
      exp: String.raw`距离趋于 $0$ 等价于 $|f(x)-(kx+b)|\to0$；必要性通过“减 $b$ 再除以 $x$”分别求出 $k,b$，充分性反过来。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q14-s2',
      src: 'ch1-z-q14',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 4,
      q: String.raw`14. 如果存在直线 $L:y=kx+b$，使得当 $x\to\infty$（或 $x\to+\infty$，$x\to-\infty$）时，曲线 $y=f(x)$ 上的动点 $M(x,y)$ 到直线 $L$ 的距离 $d(M,L)\to0$，则称 $L$ 为曲线 $y=f(x)$ 的渐近线。当直线 $L$ 的斜率 $k\ne0$ 时，称 $L$ 为斜渐近线。
求曲线 $y=(2x-1)e^{\frac{1}{x}}$ 的斜渐近线
（　）`,
      opts: [String.raw`$(-2,2)$`, String.raw`$[0,1]$`, String.raw`$y=2x+1$`, String.raw`$[1,e]$`],
      ans: 'C',
      exp: String.raw`距离趋于 $0$ 等价于 $|f(x)-(kx+b)|\to0$；必要性通过“减 $b$ 再除以 $x$”分别求出 $k,b$，充分性反过来。`,
      rubric: []
    }
  ]
};
