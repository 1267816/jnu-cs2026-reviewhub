/* 高等数学第7章 习题7-2 可分离变量的微分方程。（7题）。 */
export default {
  id: 'ch7-2',
  name: '习题7-2 可分离变量的微分方程',
  questions: [
    {
      id: 'ch7-2-q1',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列微分方程的通解：
(1) $xy'-y\ln y=0$；　　(2) $3x^2+5x-5y'=0$；
(3) $\sqrt{1-x^2}y'=\sqrt{1-y^2}$；　　(4) $y'-xy'=a(y^2+y')$；
(5) $\sec^2 x\tan y\mathrm{d}x+\sec^2 y\tan x\mathrm{d}y=0$；　　(6) $\dfrac{\mathrm{d}y}{\mathrm{d}x}=10^{x+y}$；
(7) $(\mathrm{e}^{x+y}-\mathrm{e}^x)\mathrm{d}x+(\mathrm{e}^{x+y}+\mathrm{e}^y)\mathrm{d}y=0$；　　(8) $\cos x\sin y\mathrm{d}x+\sin x\cos y\mathrm{d}y=0$；
(9) $(y+1)^2\dfrac{\mathrm{d}y}{\mathrm{d}x}+x^3=0$；　　(10) $y\mathrm{d}x+(x^2-4x)\mathrm{d}y=0$.`,
      ans: String.raw`(1) 原方程为 $x\dfrac{\mathrm{d}y}{\mathrm{d}x}-y\ln y=0$，分离变量得
$$\frac{\mathrm{d}y}{y\ln y}=\frac{\mathrm{d}x}{x},$$
两端积分得
$$\ln|\ln y|=\ln|x|+\ln C_1=\ln|C_1x|\ (C_1>0),$$
即 $\ln y=\pm C_1x$，故通解为 $\ln y=Cx$，即 $y=\mathrm{e}^{Cx}$. ①
(2) 原方程可写成 $5y'=3x^2+5x$，积分得 $5y=x^3+\dfrac52x^2+C_1$，即通解为
$$y=\frac15x^3+\frac12x^2+C\left(C=\frac{C_1}{5}\right).$$
(3) 原方程为 $\sqrt{1-x^2}\dfrac{\mathrm{d}y}{\mathrm{d}x}=\sqrt{1-y^2}$，分离变量得
$$\frac{\mathrm{d}y}{\sqrt{1-y^2}}=\frac{\mathrm{d}x}{\sqrt{1-x^2}},$$
两端积分得 $\arcsin y=\arcsin x+C$，即为原方程的通解.
(4) 原方程可写成 $(1-x-a)\dfrac{\mathrm{d}y}{\mathrm{d}x}=ay^2$，分离变量得
①　由于 $y=1$ 也是原方程 $xy'-y\ln y=0$ 的解，因此方程的解 $\ln y=\pm C_1x$ 中，$C_1$ 可以取作0，从而通解为 $\ln y=Cx$ ($C$ 是任意常数)，即 $y=\mathrm{e}^{Cx}$. 以下诸题通解中的常数 $C$ 也有类似情况，但不再一一说明.
$$\frac{\mathrm{d}y}{y^2}=\frac{a}{1-x-a}\mathrm{d}x,$$
两端积分得
$$-\frac1y=-a\ln|1-x-a|-C,$$
即 $y=\dfrac{1}{a\ln|1-x-a|+C}$ 是原方程的通解.
(5) 原方程分离变量，得
$$\frac{\sec^2y}{\tan y}\mathrm{d}y=-\frac{\sec^2x}{\tan x}\mathrm{d}x,$$
两端积分得
$$\ln|\tan y|=-\ln|\tan x|+\ln C_1,$$
可写成 $\ln|\tan y\cdot\tan x|=\ln C_1$，即 $\tan y\cdot\tan x=\pm C_1$，故原方程的通解为
$$\tan y\cdot\tan x=C.$$
(6) 原方程分离变量，得 $10^{-y}\mathrm{d}y=10^x\mathrm{d}x$，两端积分得
$$-\frac{10^{-y}}{\ln10}=\frac{10^x}{\ln10}+C_1,$$
可写成 $10^x+10^{-y}=C(C=-C_1\ln10)$.
(7) 原方程为 $\mathrm{e}^x(\mathrm{e}^y-1)\mathrm{d}x+\mathrm{e}^y(\mathrm{e}^x+1)\mathrm{d}y=0$，分离变量得
$$\frac{\mathrm{e}^y}{\mathrm{e}^y-1}\mathrm{d}y=-\frac{\mathrm{e}^x}{\mathrm{e}^x+1}\mathrm{d}x,$$
两端积分得
$$\ln|\mathrm{e}^y-1|=-\ln(\mathrm{e}^x+1)+\ln C_1,$$
或写成 $\ln|(\mathrm{e}^x+1)(\mathrm{e}^y-1)|=\ln C_1$，即 $(\mathrm{e}^x+1)(\mathrm{e}^y-1)=\pm C_1$，故原方程的通解为
$$(\mathrm{e}^x+1)(\mathrm{e}^y-1)=C.$$
(8) 原方程分离变量，得 $\dfrac{\cos y}{\sin y}\mathrm{d}y=-\dfrac{\cos x}{\sin x}\mathrm{d}x$，两端积分得
$$\ln|\sin y|=-\ln|\sin x|+\ln C_1,$$
即 $\ln|\sin y\sin x|=\ln C_1$，或写成 $\sin y\sin x=\pm C_1$，故原方程的通解为 $\sin y\sin x=C$.
(9) 原方程分离变量，得 $(y+1)^2\mathrm{d}y=-x^3\mathrm{d}x$，两端积分得
$$\frac13(y+1)^3=-\frac14x^4+C_1,$$
故原方程的通解为 $3x^4+4(y+1)^3=C\ (C=12C_1)$.
(10) 原方程分离变量，得 $\dfrac{\mathrm{d}y}{y}=\dfrac{\mathrm{d}x}{4x-x^2}$，两端积分得
$$\ln|y|=\int\frac{\mathrm{d}x}{(4-x)x}=\frac14\int\left(\frac1{4-x}+\frac1x\right)\mathrm{d}x$$
$$=\frac14(\ln|x|-\ln|4-x|)+\ln C_1=\frac14\ln\left|\frac{x}{4-x}\right|+\ln C_1,$$
即 $\ln|y^4(4-x)|=\ln|4C_1x|$，或写成 $y^4(4-x)=\pm4C_1x$，故原方程的通解为
$$y^4(4-x)=Cx.$$`,
      exp: String.raw`分离变量后两边积分，注意除以可能为零的因式并补回解；特解由初值定常数。`,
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
      id: 'ch7-2-q2',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列微分方程满足所给初值条件的特解：
(1) $y'=\mathrm{e}^{2x-y},\left.y\right|_{x=0}=0$；
(2) $\cos x\sin y\mathrm{d}y=\cos y\sin x\mathrm{d}x,\left.y\right|_{x=0}=\dfrac{\pi}{4}$；
(3) $y'\sin x=y\ln y,\left.y\right|_{x=\frac{\pi}{2}}=\mathrm{e}$；
(4) $\cos y\mathrm{d}x+(1+\mathrm{e}^{-x})\sin y\mathrm{d}y=0,\left.y\right|_{x=0}=\dfrac{\pi}{4}$；
(5) $x\mathrm{d}y+2y\mathrm{d}x=0,\left.y\right|_{x=2}=1$.`,
      ans: String.raw`(1) 分离变量，得 $\mathrm{e}^y\mathrm{d}y=\mathrm{e}^{2x}\mathrm{d}x$，两端积分得
$$\mathrm{e}^y=\frac12\mathrm{e}^{2x}+C,$$
由 $y|_{x=0}=0$，得 $1=\mathrm{e}^0=\dfrac12\mathrm{e}^0+C$，故 $C=\dfrac12$，即得 $\mathrm{e}^y=\dfrac12(\mathrm{e}^{2x}+1)$，于是所求特解为 $y=\ln\dfrac{\mathrm{e}^{2x}+1}{2}$.
(2) 分离变量，得 $\tan y\mathrm{d}y=\tan x\mathrm{d}x$，两端积分得
$$-\ln|\cos y|=-\ln|\cos x|-\ln C_1,$$
即 $\cos y=C\cos x$. 代入初值条件：$x=0,y=\dfrac\pi4$，得 $\dfrac{\sqrt2}{2}=C$，于是
$$\sqrt2\cos y=\cos x$$
为所求特解.
(3) 分离变量，得 $\dfrac{\mathrm{d}y}{y\ln y}=\dfrac{\mathrm{d}x}{\sin x}$，两端积分得
$$\ln|\ln y|=\ln\left|\tan\frac x2\right|+\ln C_1,$$
即 $\ln y=C\tan\dfrac x2$. 代入初值条件：$x=\dfrac\pi2,y=\mathrm{e}$，得 $1=C$，于是
$$y=\mathrm{e}^{\tan\frac x2}$$
为所求特解.
(4) 分离变量，得 $\dfrac{\mathrm{e}^x}{\mathrm{e}^x+1}\mathrm{d}x=-\tan y\mathrm{d}y$，两端积分得
$$\ln(\mathrm{e}^x+1)=\ln|\cos y|+\ln C_1,$$
即 $\mathrm{e}^x+1=C\cos y$. 代入初值条件：$x=0,y=\dfrac\pi4$，有 $2=C\cdot\dfrac{\sqrt2}{2}$，得 $C=2\sqrt2$，于是
$$\mathrm{e}^x+1=2\sqrt2\cos y,$$
即 $(\mathrm{e}^x+1)\sec y=2\sqrt2$ 为所求特解.
(5) 分离变量，得 $\dfrac{\mathrm{d}y}{y}=-2\dfrac{\mathrm{d}x}{x}$，两端积分得
$$\ln|y|=-2\ln|x|+\ln C_1=\ln x^{-2}+\ln C_1,$$
即 $x^2y=C$. 代入初值条件：$x=2,y=1$，得 $C=4$，故所求特解为 $x^2y=4$.`,
      exp: String.raw`分离变量后两边积分，注意除以可能为零的因式并补回解；特解由初值定常数。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 2},
        {text: String.raw`第(2)小题正确`, score: 2},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2},
        {text: String.raw`第(5)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch7-2-q3',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 8,
      q: String.raw`有一盛满了水的圆锥形漏斗，高为 $10\ \mathrm{cm}$，顶角为 $60^\circ$，漏斗下面有面积为 $0.5\ \mathrm{cm^2}$ 的孔，求水面高度变化的规律及水流完所需的时间.`,
      ans: String.raw`水从孔口流出的流量 $Q$ 是单位时间内流出孔口的水的体积，即 $Q=\dfrac{\mathrm{d}V}{\mathrm{d}t}$. 又从力学知道，$Q=0.62S\sqrt{2gh}$，其中 $0.62$ 为流量系数，$S$ 为孔口截面积，$g$ 为重力加速度，$h$ 为水面到孔口的高度. 于是有
$$\frac{\mathrm{d}V}{\mathrm{d}t}=0.62S\sqrt{2gh},$$
即
$$\mathrm{d}V=0.62S\sqrt{2gh}\mathrm{d}t.$$
设在时刻 $t$，水面高度为 $h=h(t)$. 从图7－1中可见，$x=h\tan30^\circ=\dfrac{\sqrt3}{3}h$，于是在时间间隔 $[t,t+\mathrm{d}t]$ 内漏斗流出的水的体积，即水体积的改变量
$$\mathrm{d}V=-\pi x^2\mathrm{d}h=-\frac\pi3h^2\mathrm{d}h.$$
由(1)、(2)式得微分方程
$$0.62S\sqrt{2gh}\mathrm{d}t=-\frac\pi3h^2\mathrm{d}h.$$
并有初值条件 $\left.h\right|_{t=0}=10$.
由微分方程分离变量，得
$$\mathrm{d}t=-\frac{\pi}{3\times0.62S\sqrt{2g}}h^{\frac32}\mathrm{d}h,$$
两端积分，得
$$t=-\frac{2\pi}{15\times0.62S\sqrt{2g}}h^{\frac52}+C.$$
代入初值条件：$t=0,h=10$，得 $C=\dfrac{2\pi}{15\times0.62S\sqrt{2g}}10^{\frac52}$. 于是
$$t=\frac{2\pi}{15\times0.62S\sqrt{2g}}\left(10^{\frac52}-h^{\frac52}\right).$$
代入 $S=0.5\ (\mathrm{cm}^2)$，$g=980\ (\mathrm{cm/s}^2)$，即得
$$t=-0.0305h^{\frac52}+9.64,$$
代入 $h=0$ 得，流完所需时间 $t\approx10\ (\mathrm{s})$.`,
      exp: String.raw`根据物理或几何条件建立 $y'$ 与 $y$、$t$ 的关系，分离变量积分并用初值定常数。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch7-2-q4',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 8,
      q: String.raw`质量为 $1\ \mathrm{g}$ 的质点受外力作用做直线运动，这外力和时间成正比，和质点运动的速度成反比. 在 $t=10\ \mathrm{s}$ 时，速度等于 $50\ \mathrm{cm/s}$，外力为 $4\ \mathrm{g\cdot cm/s^2}$，问从运动开始经过了 $1\ \mathrm{min}$ 后的速度是多少？`,
      ans: String.raw`设在时刻 $t$，质点运动速度为 $v=v(t)$. 据题设条件，有
$$f=mv'=k\frac{t}{v},$$
且由 $m=1,t=10,v=50,f=4$，得 $k=\dfrac{f\cdot v}{t}=20$. 故有微分方程
$$v'=20\frac{t}{v}.$$
分离变量得 $v\mathrm{d}v=20t\mathrm{d}t$，积分得 $v^2=20t^2+C$. 代入条件：$t=10,v=50$，得 $C=500$，于是有特解
$$v=\sqrt{20t^2+500}.$$
当 $t=60\ (\mathrm{s})$ 时，$v=\sqrt{20\times60^2+500}=269.3\ (\mathrm{cm/s})$.`,
      exp: String.raw`根据物理或几何条件建立 $y'$ 与 $y$、$t$ 的关系，分离变量积分并用初值定常数。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch7-2-q5',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 8,
      q: String.raw`镭的衰变有如下的规律：镭的衰变速度与它的现存量 $R$ 成正比. 由经验材料得知，镭经过 $1\,600$ 年后，只余原始量 $R_0$ 的一半. 试求镭的现存量 $R$ 与时间 $t$ 的函数关系.`,
      ans: String.raw`设在时刻 $t$，镭的存量为 $R=R(t)$. 由题设条件知，$\dfrac{\mathrm{d}R}{\mathrm{d}t}=-\lambda R$，即 $\dfrac{\mathrm{d}R}{R}=-\lambda\mathrm{d}t$. 积分得 $\ln R=-\lambda t+\ln C$，即 $R=C\mathrm{e}^{-\lambda t}$.
因 $t=0$ 时，$R=R_0$，故 $C=R_0$，$R=R_0\mathrm{e}^{-\lambda t}$. 将 $t=1600,R=\dfrac12R_0$ 代入上式，得
$\dfrac12=\mathrm{e}^{-1600\lambda}$，即 $\lambda=\dfrac{\ln2}{1600}$. 所以 $R=R_0\mathrm{e}^{-\frac{\ln2}{1600}t}=R_0\mathrm{e}^{-0.000433t}$.`,
      exp: String.raw`根据物理或几何条件建立 $y'$ 与 $y$、$t$ 的关系，分离变量积分并用初值定常数。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch7-2-q6',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 6,
      q: String.raw`一曲线通过点 $(2,3)$，它在两坐标轴间的任一切线线段均被切点所平分，求这曲线方程.`,
      ans: String.raw`设曲线方程为 $y=y(x)$，切点为 $(x,y)$. 依条件，切线在 $x$ 轴与 $y$ 轴上的截距分别为 $2x$ 与 $2y$，于是切线的斜率
$$y'=\frac{2y-0}{0-2x}=-\frac yx.$$
分离变量得
$$\frac{\mathrm{d}y}{y}=-\frac{\mathrm{d}x}{x}.$$
积分得 $\ln|y|=-\ln|x|+\ln C_1$，即 $xy=C$. 代入初值条件 $x=2,y=3$，得 $C=6$，故曲线方程为 $xy=6$.`,
      exp: String.raw`根据物理或几何条件建立 $y'$ 与 $y$、$t$ 的关系，分离变量积分并用初值定常数。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch7-2-q7',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 8,
      q: String.raw`小船从河边点 $O$ 处出发驶向对岸（两岸为平行直线）. 设船速为 $a$，船行方向始终与河岸垂直，又设河宽为 $h$，河中任一点处的水流速度与该点到两岸距离的乘积成正比（比例系数为 $k$）. 求小船的航行路线.`,
      ans: String.raw`设小船的航行路线为
$$C:\begin{cases}x=x(t),\\y=y(t),\end{cases}$$
则在时刻 $t$，小船的实际航行速度为 $\boldsymbol{v}(t)=(x'(t),y'(t))$，其中 $x'(t)=ky(h-y)$ 为水的流速，$y'(t)=a$ 为小船的主动速度.
由于小船航行路线的切线方向就是小船的实际速度方向（图7－2），故有
$$\frac{\mathrm{d}y}{\mathrm{d}x}=\frac{y'(t)}{x'(t)}=\frac{a}{ky(h-y)}.$$
分离变量，得 $\mathrm{d}x=\dfrac{k}{a}y(h-y)\mathrm{d}y$，积分得
$$x=\frac ka\int(hy-y^2)\mathrm{d}y$$
$$=\frac ka\left(\frac h2y^2-\frac13y^3\right)+C.$$
由于小船始发于点 $(0,0)$，代入 $x=0,y=0$，得 $C=0$，故小船航行的路线的方程为
$$x=\frac ka\left(\frac h2y^2-\frac13y^3\right).$$`,
      exp: String.raw`根据物理或几何条件建立 $y'$ 与 $y$、$t$ 的关系，分离变量积分并用初值定常数。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    }
  ]
};
