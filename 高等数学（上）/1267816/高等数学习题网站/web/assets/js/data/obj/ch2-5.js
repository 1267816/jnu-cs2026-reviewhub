/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch2-5',
  name: '习题2-5 函数的微分',
  questions: [
    {
      id: 'o-ch2-5-q3-s1',
      src: 'ch2-5-q3',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的微分：
$y=\dfrac{1}{x}+2\sqrt{x}$
（　）`,
      opts: [String.raw`$y'=\dfrac{1}{\ln\ln x}\cdot\dfrac{1}{\ln x}\cdot\dfrac{1}{x}=\dfrac{1}{x\ln x\ln\ln x}$`, String.raw`$y'=\dfrac{2x\cos 2x-\sin 2x}{x^2}$`, String.raw`$y'=f'(x^2)2x=2xf'(x^2)$`, String.raw`$\mathrm{d}y=y'\mathrm{d}x=\left(-\dfrac{1}{x^2}+\dfrac{1}{\sqrt{x}}\right)\mathrm{d}x$`],
      ans: 'D',
      exp: String.raw`先求导再乘 $\mathrm{d}x$；也可直接使用微分运算法则。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q3-s2',
      src: 'ch2-5-q3',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的微分：
$y=x\sin 2x$
（　）`,
      opts: [String.raw`$\mathrm{d}y=y'\mathrm{d}x=(\sin 2x+x\cos 2x\cdot2)\mathrm{d}x=(\sin 2x+2x\cos 2x)\mathrm{d}x$`, String.raw`$\mathrm{d}y=y'\mathrm{d}x=(2x\mathrm{e}^{2x}+x^2\mathrm{e}^{2x}\cdot2)\mathrm{d}x=2x(1+x)\mathrm{e}^{2x}\mathrm{d}x$`, String.raw`$\tan 45'=\tan 0.01309\approx0.01309,\ln(1.002)\approx0.002$`, String.raw`$\tan x\approx\tan 0+(\tan x)'\big|_{x=0}\cdot x=0+\sec^2 0\cdot x=x$`],
      ans: 'A',
      exp: String.raw`先求导再乘 $\mathrm{d}x$；也可直接使用微分运算法则。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q3-s3',
      src: 'ch2-5-q3',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列函数的微分：
$y=\dfrac{x}{\sqrt{x^2+1}}$
______`,
      ans: String.raw`$\mathrm{d}y=y'\mathrm{d}x=\dfrac{\sqrt{x^2+1}-x\dfrac{x}{\sqrt{1+x^2}}}{(\sqrt{x^2+1})^2}\mathrm{d}x=\dfrac{\mathrm{d}x}{(x^2+1)^{3/2}}$`,
      exp: String.raw`先求导再乘 $\mathrm{d}x$；也可直接使用微分运算法则。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q3-s4',
      src: 'ch2-5-q3',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的微分：
$y=\ln^2(1-x)$
（　）`,
      opts: [String.raw`$\ln(1+x)\approx\ln(1+0)+[\ln(1+x)]'\big|_{x=0}\cdot x=0+\dfrac{1}{1+0}x=x$`, String.raw`$\mathrm{d}y=y'\mathrm{d}x=(\sin 2x+x\cos 2x\cdot2)\mathrm{d}x=(\sin 2x+2x\cos 2x)\mathrm{d}x$`, String.raw`$\mathrm{d}y=y'\mathrm{d}x=2\ln(1-x)\cdot\dfrac{(-1)}{1-x}\mathrm{d}x=\dfrac{2}{x-1}\ln(1-x)\mathrm{d}x$`, String.raw`$\mathrm{d}y=y'\mathrm{d}x=(2x\mathrm{e}^{2x}+x^2\mathrm{e}^{2x}\cdot2)\mathrm{d}x=2x(1+x)\mathrm{e}^{2x}\mathrm{d}x$`],
      ans: 'C',
      exp: String.raw`先求导再乘 $\mathrm{d}x$；也可直接使用微分运算法则。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q3-s5',
      src: 'ch2-5-q3',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列函数的微分：
$y=x^2\mathrm{e}^{2x}$
______`,
      ans: String.raw`$\mathrm{d}y=y'\mathrm{d}x=(2x\mathrm{e}^{2x}+x^2\mathrm{e}^{2x}\cdot2)\mathrm{d}x=2x(1+x)\mathrm{e}^{2x}\mathrm{d}x$`,
      exp: String.raw`先求导再乘 $\mathrm{d}x$；也可直接使用微分运算法则。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q3-s6',
      src: 'ch2-5-q3',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的微分：
$y=\mathrm{e}^{-x}\cos(3-x)$
（　）`,
      opts: [String.raw`$\mathrm{d}y=y'\mathrm{d}x=\left[-\mathrm{e}^{-x}\cos(3-x)+\mathrm{e}^{-x}\sin(3-x)\right]\mathrm{d}x=\mathrm{e}^{-x}[\sin(3-x)-\cos(3-x)]\mathrm{d}x$`, String.raw`$\sqrt[6]{65}=\sqrt[6]{64+1}=2\sqrt[6]{1+\dfrac{1}{64}}\approx2\left(1+\dfrac{1}{6}\cdot\dfrac{1}{64}\right)\approx2.0052$`, String.raw`$$\tan 136^\circ\approx\tan\dfrac{3}{4}\pi+\sec^2 x\big|_{x=\frac{3}{4}\pi}\cdot\dfrac{\pi}{180}\approx-0.96509.$$`, String.raw`$\mathrm{d}s=s'\mathrm{d}t=\left[A\cos(\omega t+\varphi)\cdot\omega\right]\mathrm{d}t=A\omega\cos(\omega t+\varphi)\mathrm{d}t$`],
      ans: 'A',
      exp: String.raw`先求导再乘 $\mathrm{d}x$；也可直接使用微分运算法则。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q3-s7',
      src: 'ch2-5-q3',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列函数的微分：
$y=\arcsin\sqrt{1-x^2}$
______`,
      ans: String.raw`$\mathrm{d}y=y'\mathrm{d}x=\left[\dfrac{1}{\sqrt{1-\left(\sqrt{1-x^2}\right)^2}}\cdot\dfrac{-2x}{2\sqrt{1-x^2}}\right]\mathrm{d}x=-\dfrac{x}{|x|\sqrt{1-x^2}}\mathrm{d}x$
$$=\begin{cases}\dfrac{\mathrm{d}x}{\sqrt{1-x^2}},-1<x<0,\\[4pt]-\dfrac{\mathrm{d}x}{\sqrt{1-x^2}},0<x<1.\end{cases}$$`,
      exp: String.raw`先求导再乘 $\mathrm{d}x$；也可直接使用微分运算法则。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q3-s8',
      src: 'ch2-5-q3',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的微分：
$y=\tan^2(1+2x^2)$
（　）`,
      opts: [String.raw`$\mathrm{d}s=s'\mathrm{d}t=\left[A\cos(\omega t+\varphi)\cdot\omega\right]\mathrm{d}t=A\omega\cos(\omega t+\varphi)\mathrm{d}t$`, String.raw`$$=\begin{cases}\dfrac{\mathrm{d}x}{\sqrt{1-x^2}},-1<x<0,\\[4pt]-\dfrac{\mathrm{d}x}{\sqrt{1-x^2}},0<x<1.\end{cases}$$`, String.raw`$\mathrm{d}y=y'\mathrm{d}x=\left[2\tan(1+2x^2)\cdot\sec^2(1+2x^2)\cdot4x\right]\mathrm{d}x=8x\tan(1+2x^2)\sec^2(1+2x^2)\mathrm{d}x$`, String.raw`$\mathrm{d}y=y'\mathrm{d}x=\dfrac{\sqrt{x^2+1}-x\dfrac{x}{\sqrt{1+x^2}}}{(\sqrt{x^2+1})^2}\mathrm{d}x=\dfrac{\mathrm{d}x}{(x^2+1)^{3/2}}$`],
      ans: 'C',
      exp: String.raw`先求导再乘 $\mathrm{d}x$；也可直接使用微分运算法则。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q3-s9',
      src: 'ch2-5-q3',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列函数的微分：
$y=\arctan\dfrac{1-x^2}{1+x^2}$
______`,
      ans: String.raw`$\mathrm{d}y=y'\mathrm{d}x=\dfrac{1}{1+\left(\dfrac{1-x^2}{1+x^2}\right)^2}\cdot\dfrac{(-2x)(1+x^2)-(1-x^2)\cdot2x}{(1+x^2)^2}\mathrm{d}x=-\dfrac{2x}{1+x^4}\mathrm{d}x$`,
      exp: String.raw`先求导再乘 $\mathrm{d}x$；也可直接使用微分运算法则。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q3-s10',
      src: 'ch2-5-q3',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的微分：
$s=A\sin(\omega t+\varphi)$（$A,\omega,\varphi$ 是常数）
（　）`,
      opts: [String.raw`$\mathrm{d}s=s'\mathrm{d}t=\left[A\cos(\omega t+\varphi)\cdot\omega\right]\mathrm{d}t=A\omega\cos(\omega t+\varphi)\mathrm{d}t$`, String.raw`$\mathrm{d}y=y'\mathrm{d}x=\left[2\tan(1+2x^2)\cdot\sec^2(1+2x^2)\cdot4x\right]\mathrm{d}x=8x\tan(1+2x^2)\sec^2(1+2x^2)\mathrm{d}x$`, String.raw`$$=\begin{cases}\dfrac{\mathrm{d}x}{\sqrt{1-x^2}},-1<x<0,\\[4pt]-\dfrac{\mathrm{d}x}{\sqrt{1-x^2}},0<x<1.\end{cases}$$`, String.raw`$\mathrm{d}y=y'\mathrm{d}x=\dfrac{\sqrt{x^2+1}-x\dfrac{x}{\sqrt{1+x^2}}}{(\sqrt{x^2+1})^2}\mathrm{d}x=\dfrac{\mathrm{d}x}{(x^2+1)^{3/2}}$`],
      ans: 'A',
      exp: String.raw`先求导再乘 $\mathrm{d}x$；也可直接使用微分运算法则。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q4',
      src: 'ch2-5-q4',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'choice',
      score: 3,
      q: String.raw`使 $\mathrm{d}(\quad)=3x\mathrm{d}x$ 成立的是（　）。`,
      opts: [String.raw`$\dfrac{3}{2}x^2+C$`, String.raw`$3x^2+C$`, String.raw`$x^2+C$`, String.raw`$\dfrac{3}{2}x+C$`],
      ans: 'A',
      exp: String.raw`把 $\mathrm{d}(\cdot)$ 内的函数求导与左边比较系数，凑成 $f'(x)\mathrm{d}x=\mathrm{d}f(x)$。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q7-s1',
      src: 'ch2-5-q7',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`计算下列三角函数值的近似值：
$\cos 29^\circ$
______`,
      ans: String.raw`由 $\cos x\approx\cos x_0+(\cos x)'\big|_{x=x_0}\cdot(x-x_0)$，取 $x_0=30^\circ=\dfrac{\pi}{6}$ 得
$$\cos 29^\circ=\cos\left(\dfrac{\pi}{6}-\dfrac{\pi}{180}\right)\approx\cos\dfrac{\pi}{6}+(-\sin x)\big|_{x=\frac{\pi}{6}}\cdot\left(-\dfrac{\pi}{180}\right)$$
$$\approx\dfrac{\sqrt3}{2}+\dfrac{\pi}{360}\approx0.87475.$$`,
      exp: String.raw`选接近的特殊角作 $x_0$，$\Delta x$ 用弧度，$f(x_0+\Delta x)\approx f(x_0)+f'(x_0)\Delta x$。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q7-s2',
      src: 'ch2-5-q7',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'choice',
      score: 5,
      q: String.raw`计算下列三角函数值的近似值：
$\tan 136^\circ$
（　）`,
      opts: [String.raw`$\mathrm{d}y=y'\mathrm{d}x=\left[-\mathrm{e}^{-x}\cos(3-x)+\mathrm{e}^{-x}\sin(3-x)\right]\mathrm{d}x=\mathrm{e}^{-x}[\sin(3-x)-\cos(3-x)]\mathrm{d}x$`, String.raw`$\sqrt[6]{65}=\sqrt[6]{64+1}=2\sqrt[6]{1+\dfrac{1}{64}}\approx2\left(1+\dfrac{1}{6}\cdot\dfrac{1}{64}\right)\approx2.0052$`, String.raw`$$\tan 136^\circ\approx\tan\dfrac{3}{4}\pi+\sec^2 x\big|_{x=\frac{3}{4}\pi}\cdot\dfrac{\pi}{180}\approx-0.96509.$$`, String.raw`$\ln(1+x)\approx\ln(1+0)+[\ln(1+x)]'\big|_{x=0}\cdot x=0+\dfrac{1}{1+0}x=x$`],
      ans: 'C',
      exp: String.raw`选接近的特殊角作 $x_0$，$\Delta x$ 用弧度，$f(x_0+\Delta x)\approx f(x_0)+f'(x_0)\Delta x$。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q8-s1',
      src: 'ch2-5-q8',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`计算下列反三角函数值的近似值：
$\arcsin 0.500\ 2$
______`,
      ans: String.raw`由 $\arcsin x\approx\arcsin x_0+(\arcsin x)'\big|_{x=x_0}\cdot(x-x_0)$，取 $x_0=0.5$ 得
$$\arcsin 0.5002\approx\arcsin 0.5+\left.\dfrac{1}{\sqrt{1-x^2}}\right|_{x=0.5}\cdot0.0002$$
$$\approx30^\circ47''.$$`,
      exp: String.raw`选接近的特殊角作 $x_0$，$\Delta x$ 用弧度，$f(x_0+\Delta x)\approx f(x_0)+f'(x_0)\Delta x$。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q8-s2',
      src: 'ch2-5-q8',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'choice',
      score: 5,
      q: String.raw`计算下列反三角函数值的近似值：
$\arccos 0.499\ 5$
（　）`,
      opts: [String.raw`$$\approx60^\circ2'.$$`, String.raw`$$\approx30^\circ47''.$$`, String.raw`$1.007$`, String.raw`$$\approx\dfrac{\sqrt3}{2}+\dfrac{\pi}{360}\approx0.87475.$$`],
      ans: 'A',
      exp: String.raw`选接近的特殊角作 $x_0$，$\Delta x$ 用弧度，$f(x_0+\Delta x)\approx f(x_0)+f'(x_0)\Delta x$。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q9-s1',
      src: 'ch2-5-q9',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'fill',
      score: 3,
      q: String.raw`当 $|x|$ 较小时，证明下列近似公式：
$\tan x\approx x$（$x$ 是角的弧度值）
______`,
      ans: String.raw`$\tan x\approx\tan 0+(\tan x)'\big|_{x=0}\cdot x=0+\sec^2 0\cdot x=x$`,
      exp: String.raw`令 $f(x)$ 为对应函数，在 $x=0$ 处用一阶微分近似，再代值计算。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q9-s2',
      src: 'ch2-5-q9',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'choice',
      score: 3,
      q: String.raw`当 $|x|$ 较小时，证明下列近似公式：
$\ln(1+x)\approx x$
（　）`,
      opts: [String.raw`$\mathrm{d}y=y'\mathrm{d}x=2\ln(1-x)\cdot\dfrac{(-1)}{1-x}\mathrm{d}x=\dfrac{2}{x-1}\ln(1-x)\mathrm{d}x$`, String.raw`$\mathrm{d}y=y'\mathrm{d}x=(\sin 2x+x\cos 2x\cdot2)\mathrm{d}x=(\sin 2x+2x\cos 2x)\mathrm{d}x$`, String.raw`$\ln(1+x)\approx\ln(1+0)+[\ln(1+x)]'\big|_{x=0}\cdot x=0+\dfrac{1}{1+0}x=x$`, String.raw`$$\tan 136^\circ\approx\tan\dfrac{3}{4}\pi+\sec^2 x\big|_{x=\frac{3}{4}\pi}\cdot\dfrac{\pi}{180}\approx-0.96509.$$`],
      ans: 'C',
      exp: String.raw`令 $f(x)$ 为对应函数，在 $x=0$ 处用一阶微分近似，再代值计算。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q9-s3',
      src: 'ch2-5-q9',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'fill',
      score: 3,
      q: String.raw`当 $|x|$ 较小时，证明下列近似公式：
$\sqrt[n]{1+x}\approx1+\dfrac{1}{n}x$
______`,
      ans: String.raw`$\sqrt[n]{1+x}\approx\sqrt[n]{1+0}+(\sqrt[n]{1+x})'\big|_{x=0}\cdot x=1+\dfrac{1}{n}(1+0)^{\frac{1}{n}-1}\cdot x=1+\dfrac{1}{n}x$`,
      exp: String.raw`令 $f(x)$ 为对应函数，在 $x=0$ 处用一阶微分近似，再代值计算。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q9-s4',
      src: 'ch2-5-q9',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'choice',
      score: 3,
      q: String.raw`当 $|x|$ 较小时，证明下列近似公式：
$\mathrm{e}^x\approx1+x$。
并计算 $\tan 45'$ 和 $\ln 1.002$ 的近似值
（　）`,
      opts: [String.raw`$\tan 45'=\tan 0.01309\approx0.01309,\ln(1.002)\approx0.002$`, String.raw`$\tan x\approx\tan 0+(\tan x)'\big|_{x=0}\cdot x=0+\sec^2 0\cdot x=x$`, String.raw`$\mathrm{d}y=y'\mathrm{d}x=(2x\mathrm{e}^{2x}+x^2\mathrm{e}^{2x}\cdot2)\mathrm{d}x=2x(1+x)\mathrm{e}^{2x}\mathrm{d}x$`, String.raw`$\mathrm{d}y=y'\mathrm{d}x=(\sin 2x+x\cos 2x\cdot2)\mathrm{d}x=(\sin 2x+2x\cos 2x)\mathrm{d}x$`],
      ans: 'A',
      exp: String.raw`令 $f(x)$ 为对应函数，在 $x=0$ 处用一阶微分近似，再代值计算。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q10-s1',
      src: 'ch2-5-q10',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'fill',
      score: 5,
      q: String.raw`计算下列各根式的近似值：
$\sqrt[3]{996}$
______`,
      ans: String.raw`$\sqrt[3]{996}=\sqrt[3]{1000-4}=10\sqrt[3]{1-\dfrac{4}{1000}}\approx10\left[1+\dfrac{1}{3}\left(-\dfrac{4}{1000}\right)\right]\approx9.987$`,
      exp: String.raw`选邻近的完全 $n$ 次方数作 $x_0$，用一阶微分近似 $\sqrt[n]{x_0+\Delta x}\approx\sqrt[n]{x_0}+\dfrac{\Delta x}{n\sqrt[n]{x_0^{n-1}}}$。`,
      rubric: []
    },
    {
      id: 'o-ch2-5-q10-s2',
      src: 'ch2-5-q10',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'choice',
      score: 5,
      q: String.raw`计算下列各根式的近似值：
$\sqrt[6]{65}$
（　）`,
      opts: [String.raw`$\mathrm{d}y=y'\mathrm{d}x=\left[-\mathrm{e}^{-x}\cos(3-x)+\mathrm{e}^{-x}\sin(3-x)\right]\mathrm{d}x=\mathrm{e}^{-x}[\sin(3-x)-\cos(3-x)]\mathrm{d}x$`, String.raw`$\mathrm{d}s=s'\mathrm{d}t=\left[A\cos(\omega t+\varphi)\cdot\omega\right]\mathrm{d}t=A\omega\cos(\omega t+\varphi)\mathrm{d}t$`, String.raw`$\sqrt[6]{65}=\sqrt[6]{64+1}=2\sqrt[6]{1+\dfrac{1}{64}}\approx2\left(1+\dfrac{1}{6}\cdot\dfrac{1}{64}\right)\approx2.0052$`, String.raw`$\mathrm{d}y=y'\mathrm{d}x=\left[2\tan(1+2x^2)\cdot\sec^2(1+2x^2)\cdot4x\right]\mathrm{d}x=8x\tan(1+2x^2)\sec^2(1+2x^2)\mathrm{d}x$`],
      ans: 'C',
      exp: String.raw`选邻近的完全 $n$ 次方数作 $x_0$，用一阶微分近似 $\sqrt[n]{x_0+\Delta x}\approx\sqrt[n]{x_0}+\dfrac{\Delta x}{n\sqrt[n]{x_0^{n-1}}}$。`,
      rubric: []
    }
  ]
};
