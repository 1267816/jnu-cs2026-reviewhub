/* 高等数学第2章 习题2-5 函数的微分。（12题）。 */
export default {
  id: 'ch2-5',
  name: '习题2-5 函数的微分',
  questions: [
    {
      id: 'ch2-5-q1',
      point: ['第2章 导数与微分', '增量与微分的计算'],
      type: 'calc',
      score: 8,
      q: String.raw`已知 $y=x^3-x$，计算在 $x=2$ 处当 $\Delta x$ 分别等于 $1,0.1,0.01$ 时的 $\Delta y$ 及 $\mathrm{d}y$。`,
      ans: String.raw`$\Delta y=(x+\Delta x)^3-(x+\Delta x)-x^3+x$
$=3x(\Delta x)^2+3x^2\Delta x+(\Delta x)^3-\Delta x$，
$\mathrm{d}y=(3x^2-1)\Delta x$.
于是
$\left.\Delta y\right|_{\substack{x=2\\\Delta x=1}}=6\cdot1+3\cdot4+1^3-1=18$，$\left.\mathrm{d}y\right|_{\substack{x=2\\\Delta x=1}}=11\cdot1=11$；
$\left.\Delta y\right|_{\substack{x=2\\\Delta x=0.1}}=6\cdot(0.1)^2+12\cdot(0.1)+(0.1)^3-0.1=1.161$，
$\left.\mathrm{d}y\right|_{\substack{x=2\\\Delta x=0.1}}=11\cdot(0.1)=1.1$；
$\left.\Delta y\right|_{\substack{x=2\\\Delta x=0.01}}=6\cdot(0.01)^2+12\cdot(0.01)+(0.01)^3-0.01=0.110601$，
$\left.\mathrm{d}y\right|_{\substack{x=2\\\Delta x=0.01}}=11\cdot(0.01)=0.11$.`,
      exp: String.raw`分别算 $\Delta y=f(x_0+\Delta x)-f(x_0)$ 和 $\mathrm{d}y=f'(x_0)\Delta x$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-5-q2',
      point: ['第2章 导数与微分', '微分的几何意义（图）'],
      type: 'calc',
      score: 8,
      q: String.raw`设函数 $y=f(x)$ 的图形如图 2-12，试在图 2-12(a)、(b)、(c)、(d) 中分别标出在点 $x_0$ 的 $\mathrm{d}y$、$\Delta y$ 及 $\Delta y-\mathrm{d}y$，并说明其正负。`,
      ans: String.raw`(a) $\Delta y>0,\mathrm{d}y>0,\Delta y-\mathrm{d}y>0$.
(b) $\Delta y>0,\mathrm{d}y>0,\Delta y-\mathrm{d}y<0$.
(c) $\Delta y<0,\mathrm{d}y<0,\Delta y-\mathrm{d}y<0$.
(d) $\Delta y<0,\mathrm{d}y<0,\Delta y-\mathrm{d}y>0$.`,
      exp: String.raw`在图上比较 $\Delta y$、$\mathrm{d}y$ 与 $\Delta y-\mathrm{d}y$ 的几何位置，结合凹凸性判断正负。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-5-q3',
      point: ['第2章 导数与微分', '求函数的微分'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数的微分：
(1) $y=\dfrac{1}{x}+2\sqrt{x}$；　(2) $y=x\sin 2x$；
(3) $y=\dfrac{x}{\sqrt{x^2+1}}$；　(4) $y=\ln^2(1-x)$。
(5) $y=x^2\mathrm{e}^{2x}$；　(6) $y=\mathrm{e}^{-x}\cos(3-x)$；
(7) $y=\arcsin\sqrt{1-x^2}$；　(8) $y=\tan^2(1+2x^2)$；
(9) $y=\arctan\dfrac{1-x^2}{1+x^2}$；　(10) $s=A\sin(\omega t+\varphi)$（$A,\omega,\varphi$ 是常数）。`,
      ans: String.raw`(1) $\mathrm{d}y=y'\mathrm{d}x=\left(-\dfrac{1}{x^2}+\dfrac{1}{\sqrt{x}}\right)\mathrm{d}x$.
(2) $\mathrm{d}y=y'\mathrm{d}x=(\sin 2x+x\cos 2x\cdot2)\mathrm{d}x=(\sin 2x+2x\cos 2x)\mathrm{d}x$.
(3) $\mathrm{d}y=y'\mathrm{d}x=\dfrac{\sqrt{x^2+1}-x\dfrac{x}{\sqrt{1+x^2}}}{(\sqrt{x^2+1})^2}\mathrm{d}x=\dfrac{\mathrm{d}x}{(x^2+1)^{3/2}}$.
(4) $\mathrm{d}y=y'\mathrm{d}x=2\ln(1-x)\cdot\dfrac{(-1)}{1-x}\mathrm{d}x=\dfrac{2}{x-1}\ln(1-x)\mathrm{d}x$.
(5) $\mathrm{d}y=y'\mathrm{d}x=(2x\mathrm{e}^{2x}+x^2\mathrm{e}^{2x}\cdot2)\mathrm{d}x=2x(1+x)\mathrm{e}^{2x}\mathrm{d}x$.
(6) $\mathrm{d}y=y'\mathrm{d}x=\left[-\mathrm{e}^{-x}\cos(3-x)+\mathrm{e}^{-x}\sin(3-x)\right]\mathrm{d}x=\mathrm{e}^{-x}[\sin(3-x)-\cos(3-x)]\mathrm{d}x$.
(7) $\mathrm{d}y=y'\mathrm{d}x=\left[\dfrac{1}{\sqrt{1-\left(\sqrt{1-x^2}\right)^2}}\cdot\dfrac{-2x}{2\sqrt{1-x^2}}\right]\mathrm{d}x=-\dfrac{x}{|x|\sqrt{1-x^2}}\mathrm{d}x$
$$=\begin{cases}\dfrac{\mathrm{d}x}{\sqrt{1-x^2}},-1<x<0,\\[4pt]-\dfrac{\mathrm{d}x}{\sqrt{1-x^2}},0<x<1.\end{cases}$$
(8) $\mathrm{d}y=y'\mathrm{d}x=\left[2\tan(1+2x^2)\cdot\sec^2(1+2x^2)\cdot4x\right]\mathrm{d}x=8x\tan(1+2x^2)\sec^2(1+2x^2)\mathrm{d}x$.
(9) $\mathrm{d}y=y'\mathrm{d}x=\dfrac{1}{1+\left(\dfrac{1-x^2}{1+x^2}\right)^2}\cdot\dfrac{(-2x)(1+x^2)-(1-x^2)\cdot2x}{(1+x^2)^2}\mathrm{d}x=-\dfrac{2x}{1+x^4}\mathrm{d}x$.
(10) $\mathrm{d}s=s'\mathrm{d}t=\left[A\cos(\omega t+\varphi)\cdot\omega\right]\mathrm{d}t=A\omega\cos(\omega t+\varphi)\mathrm{d}t$.`,
      exp: String.raw`先求导再乘 $\mathrm{d}x$；也可直接使用微分运算法则。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 1},
        {text: String.raw`第(2)小题正确`, score: 1},
        {text: String.raw`第(3)小题正确`, score: 1},
        {text: String.raw`第(4)小题正确`, score: 1},
        {text: String.raw`第(5)小题正确`, score: 1},
        {text: String.raw`第(6)小题正确`, score: 1},
        {text: String.raw`第(7)小题正确`, score: 1},
        {text: String.raw`第(8)小题正确`, score: 1},
        {text: String.raw`第(9)小题正确`, score: 1},
        {text: String.raw`第(10)小题正确`, score: 1}
      ]
    },
    {
      id: 'ch2-5-q4',
      point: ['第2章 导数与微分', '凑微分'],
      type: 'calc',
      score: 10,
      q: String.raw`将适当的函数填入下列括号内，使等式成立：
(1) $\mathrm{d}(\quad)=2\mathrm{d}x$；　(2) $\mathrm{d}(\quad)=3x\mathrm{d}x$；
(3) $\mathrm{d}(\quad)=\cos t\mathrm{d}t$；　(4) $\mathrm{d}(\quad)=\sin\omega x\mathrm{d}x$（$\omega\neq0$）；
(5) $\mathrm{d}(\quad)=\dfrac{1}{1+x}\mathrm{d}x$；　(6) $\mathrm{d}(\quad)=\mathrm{e}^{-2x}\mathrm{d}x$；
(7) $\mathrm{d}(\quad)=\dfrac{1}{\sqrt{x}}\mathrm{d}x$；　(8) $\mathrm{d}(\quad)=\sec^2 3x\mathrm{d}x$。`,
      ans: String.raw`(1) $\mathrm{d}(2x+C)=2\mathrm{d}x$.
(2) $\mathrm{d}\left(\dfrac{3}{2}x^2+C\right)=3x\mathrm{d}x$.
(3) $\mathrm{d}(\sin t+C)=\cos t\mathrm{d}t$.
(4) $\mathrm{d}\left(-\dfrac{1}{\omega}\cos\omega x+C\right)=\sin\omega x\mathrm{d}x$.
(5) $\mathrm{d}(\ln(1+x)+C)=\dfrac{1}{1+x}\mathrm{d}x$.
(6) $\mathrm{d}\left(-\dfrac{1}{2}\mathrm{e}^{-2x}+C\right)=\mathrm{e}^{-2x}\mathrm{d}x$.
(7) $\mathrm{d}(2\sqrt{x}+C)=\dfrac{1}{\sqrt{x}}\mathrm{d}x$.
(8) $\mathrm{d}\left(\dfrac{1}{3}\tan 3x+C\right)=\sec^2 3x\mathrm{d}x$.
上述 $C$ 均为任意常数.`,
      exp: String.raw`把 $\mathrm{d}(\cdot)$ 内的函数求导与左边比较系数，凑成 $f'(x)\mathrm{d}x=\mathrm{d}f(x)$。`,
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
      id: 'ch2-5-q5',
      point: ['第2章 导数与微分', '微分在近似计算中的应用'],
      type: 'calc',
      score: 8,
      q: String.raw`如图 2-13 所示的电缆 $\widehat{AOB}$ 的长为 $s$，跨度为 $2l$，电缆的最低点 $O$ 与杆顶连线 $AB$ 的距离为 $f$，则电缆长可按下面公式计算
$$s=2l\left(1+\frac{2f^2}{3l^2}\right),$$
当 $f$ 变化了 $\Delta f$ 时，电缆长的变化约为多少？`,
      ans: String.raw`$s=2l\left(1+\dfrac{2f^2}{3l^2}\right),\Delta s\approx\mathrm{d}s=2l\cdot\dfrac{4f}{3l^2}\Delta f=\dfrac{8f}{3l}\Delta f$.`,
      exp: String.raw`选好 $x_0$ 与 $\Delta x$，用 $\Delta y\approx f'(x_0)\Delta x$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-5-q6',
      point: ['第2章 导数与微分', '微分在近似计算中的应用'],
      type: 'calc',
      score: 8,
      q: String.raw`设扇形的圆心角 $\alpha=60^\circ$，半径 $R=100\ \mathrm{cm}$（图 2-14）。如果 $R$ 不变，$\alpha$ 减少 $30'$，问扇形面积大约改变了多少？又如果 $\alpha$ 不变，$R$ 增加 $1\ \mathrm{cm}$，问扇形面积大约改变了多少？`,
      ans: String.raw`扇形面积公式为 $S=\dfrac{R^2}{2}\alpha$. 于是
$$\Delta S\approx\mathrm{d}S=\dfrac{R^2}{2}\Delta\alpha.$$
将 $R=100,\Delta\alpha=-30'=-\dfrac{\pi}{360},\alpha=\dfrac{\pi}{3}$ 代入上式得
$$\Delta S\approx\dfrac{1}{2}\cdot100^2\cdot\left(-\dfrac{\pi}{360}\right)\approx-43.63\ \mathrm{cm}^2.$$
又
$$\Delta S\approx\mathrm{d}S\approx\alpha R\Delta R,$$
将 $\alpha=\dfrac{\pi}{3},R=100,\Delta R=1$ 代入上式得
$$\Delta S\approx\dfrac{\pi}{3}\cdot100\cdot1\approx104.72\ \mathrm{cm}^2.$$`,
      exp: String.raw`选好 $x_0$ 与 $\Delta x$，用 $\Delta y\approx f'(x_0)\Delta x$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-5-q7',
      point: ['第2章 导数与微分', '三角函数与反三角函数近似值'],
      type: 'calc',
      score: 10,
      q: String.raw`计算下列三角函数值的近似值：
(1) $\cos 29^\circ$；　(2) $\tan 136^\circ$。`,
      ans: String.raw`(1) 由 $\cos x\approx\cos x_0+(\cos x)'\big|_{x=x_0}\cdot(x-x_0)$，取 $x_0=30^\circ=\dfrac{\pi}{6}$ 得
$$\cos 29^\circ=\cos\left(\dfrac{\pi}{6}-\dfrac{\pi}{180}\right)\approx\cos\dfrac{\pi}{6}+(-\sin x)\big|_{x=\frac{\pi}{6}}\cdot\left(-\dfrac{\pi}{180}\right)$$
$$\approx\dfrac{\sqrt3}{2}+\dfrac{\pi}{360}\approx0.87475.$$
(2) 由 $\tan x\approx\tan x_0+(\tan x)'\big|_{x=x_0}\cdot(x-x_0)$，取 $x_0=\dfrac{3}{4}\pi$ 得
$$\tan 136^\circ\approx\tan\dfrac{3}{4}\pi+\sec^2 x\big|_{x=\frac{3}{4}\pi}\cdot\dfrac{\pi}{180}\approx-0.96509.$$`,
      exp: String.raw`选接近的特殊角作 $x_0$，$\Delta x$ 用弧度，$f(x_0+\Delta x)\approx f(x_0)+f'(x_0)\Delta x$。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch2-5-q8',
      point: ['第2章 导数与微分', '三角函数与反三角函数近似值'],
      type: 'calc',
      score: 10,
      q: String.raw`计算下列反三角函数值的近似值：
(1) $\arcsin 0.500\ 2$；　(2) $\arccos 0.499\ 5$。`,
      ans: String.raw`(1) 由 $\arcsin x\approx\arcsin x_0+(\arcsin x)'\big|_{x=x_0}\cdot(x-x_0)$，取 $x_0=0.5$ 得
$$\arcsin 0.5002\approx\arcsin 0.5+\left.\dfrac{1}{\sqrt{1-x^2}}\right|_{x=0.5}\cdot0.0002$$
$$\approx30^\circ47''.$$
(2) 由 $\arccos x\approx\arccos x_0+(\arccos x)'\big|_{x=x_0}\cdot(x-x_0)$，取 $x_0=0.5$ 得
$$\arccos 0.4995\approx\arccos 0.5-\left.\dfrac{1}{\sqrt{1-x^2}}\right|_{x=0.5}\cdot(-0.0005)$$
$$\approx60^\circ2'.$$`,
      exp: String.raw`选接近的特殊角作 $x_0$，$\Delta x$ 用弧度，$f(x_0+\Delta x)\approx f(x_0)+f'(x_0)\Delta x$。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch2-5-q9',
      point: ['第2章 导数与微分', '近似公式的证明与应用'],
      type: 'calc',
      score: 10,
      q: String.raw`当 $|x|$ 较小时，证明下列近似公式：
(1) $\tan x\approx x$（$x$ 是角的弧度值）；　(2) $\ln(1+x)\approx x$；
(3) $\sqrt[n]{1+x}\approx1+\dfrac{1}{n}x$；　(4) $\mathrm{e}^x\approx1+x$。
并计算 $\tan 45'$ 和 $\ln 1.002$ 的近似值。`,
      ans: String.raw`(1) $\tan x\approx\tan 0+(\tan x)'\big|_{x=0}\cdot x=0+\sec^2 0\cdot x=x$.
(2) $\ln(1+x)\approx\ln(1+0)+[\ln(1+x)]'\big|_{x=0}\cdot x=0+\dfrac{1}{1+0}x=x$.
(3) $\sqrt[n]{1+x}\approx\sqrt[n]{1+0}+(\sqrt[n]{1+x})'\big|_{x=0}\cdot x=1+\dfrac{1}{n}(1+0)^{\frac{1}{n}-1}\cdot x=1+\dfrac{1}{n}x$.
(4) $\mathrm{e}^x\approx\mathrm{e}^0+(\mathrm{e}^x)'\big|_{x=0}\cdot x=1+\mathrm{e}^0x=1+x$.
$\tan 45'=\tan 0.01309\approx0.01309,\ln(1.002)\approx0.002$.`,
      exp: String.raw`令 $f(x)$ 为对应函数，在 $x=0$ 处用一阶微分近似，再代值计算。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 3},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch2-5-q10',
      point: ['第2章 导数与微分', '根式近似值'],
      type: 'calc',
      score: 10,
      q: String.raw`计算下列各根式的近似值：
(1) $\sqrt[3]{996}$；　(2) $\sqrt[6]{65}$。`,
      ans: String.raw`由 $\sqrt[n]{1+x}\approx1+\dfrac{x}{n}$ 知
(1) $\sqrt[3]{996}=\sqrt[3]{1000-4}=10\sqrt[3]{1-\dfrac{4}{1000}}\approx10\left[1+\dfrac{1}{3}\left(-\dfrac{4}{1000}\right)\right]\approx9.987$.
(2) $\sqrt[6]{65}=\sqrt[6]{64+1}=2\sqrt[6]{1+\dfrac{1}{64}}\approx2\left(1+\dfrac{1}{6}\cdot\dfrac{1}{64}\right)\approx2.0052$.`,
      exp: String.raw`选邻近的完全 $n$ 次方数作 $x_0$，用一阶微分近似 $\sqrt[n]{x_0+\Delta x}\approx\sqrt[n]{x_0}+\dfrac{\Delta x}{n\sqrt[n]{x_0^{n-1}}}$。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch2-5-q11',
      point: ['第2章 导数与微分', '误差估计与相对误差'],
      type: 'calc',
      score: 6,
      q: String.raw`计算球体体积时，要求精确度在 $2\%$ 以内。问这时测量直径 $D$ 的相对误差不能超过多少？`,
      ans: String.raw`由 $V=\dfrac{1}{6}\pi D^3$ 知
$\mathrm{d}V=\dfrac{\pi}{2}D^2\Delta D$，
于是由 $\left|\dfrac{\mathrm{d}V}{V}\right|=\left|\dfrac{\frac{\pi}{2}D^2\Delta D}{\frac{1}{6}\pi D^3}\right|=3\left|\dfrac{\Delta D}{D}\right|\leqslant2\%$，知
$$\left|\dfrac{\Delta D}{D}\right|\leqslant\dfrac{0.02}{3}\approx0.667\%.$$`,
      exp: String.raw`对 $V=\dfrac{\pi}{6}D^3$ 取微分，用 $\dfrac{\Delta V}{V}\approx3\dfrac{\Delta D}{D}$ 估计。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch2-5-q12',
      point: ['第2章 导数与微分', '测量误差引起的角度误差'],
      type: 'calc',
      score: 8,
      q: String.raw`某厂生产如图 2-15 所示的扇形板，半径 $R=200\ \mathrm{mm}$，要求中心角 $\alpha$ 为 $55^\circ$。产品检验时，一般用测量弦长 $l$ 的办法来间接测量中心角 $\alpha$。如果测量弦长 $l$ 时的误差 $\delta_l=0.1\ \mathrm{mm}$，问由此而引起的中心角测量误差 $\delta_\alpha$ 是多少？`,
      ans: String.raw`如图2-15，由 $\dfrac{l}{2}=R\sin\dfrac{\alpha}{2}$ 得
$$\alpha=2\arcsin\dfrac{l}{2R}=2\arcsin\dfrac{l}{400},$$
故
$$\delta_\alpha=|\alpha'_l|\delta_l=\dfrac{2}{\sqrt{1-\left(\dfrac{l}{400}\right)^2}}\cdot\dfrac{1}{400}\cdot\delta_l.$$
当 $\alpha=55^\circ$ 时，$l=2R\sin\dfrac{\alpha}{2}=400\sin(27.5^\circ)\approx184.7$. 将 $l\approx184.7,\delta_l=0.1$ 代入上式得
$$\delta_\alpha\approx\dfrac{2}{\sqrt{1-\left(\dfrac{184.7}{400}\right)^2}}\cdot\dfrac{1}{400}\cdot0.1\approx0.00056$$
（弧度）$=1'55''$.`,
      exp: String.raw`由 $l=2R\sin\dfrac{\alpha}{2}$ 两边微分，得 $\Delta\alpha$ 与 $\Delta l$ 的关系并注意角度单位。`,
      fig: 'assets/img/fig2-15.png',
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    }
  ]
};
