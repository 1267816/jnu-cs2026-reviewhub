/* 高等数学第7章 习题7-4 一阶线性微分方程。（8题）。 */
export default {
  id: 'ch7-4',
  name: '习题7-4 一阶线性微分方程',
  questions: [
    {
      id: 'ch7-4-q1',
      point: ['第7章 微分方程', '一阶线性微分方程通解与特解'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列微分方程的通解：
(1)$\dfrac{\mathrm{d}y}{\mathrm{d}x}+y=\mathrm{e}^{-x}$；　　　　（2）$xy'+y=x^2+3x+2$；
(3)$y'+y\cos x=\mathrm{e}^{-\sin x}$；　　　　（4）$y'+y\tan x=\sin 2x$；
(5)$(x^2-1)y'+2xy-\cos x=0$；　　　　（6）$\dfrac{\mathrm{d}\rho}{\mathrm{d}\theta}+3\rho=2$；
(7)$\dfrac{\mathrm{d}y}{\mathrm{d}x}+2xy=4x$；　　　　（8）$y\ln y\mathrm{d}x+(x-\ln y)\mathrm{d}y=0$；
(9)$(x-2)\dfrac{\mathrm{d}y}{\mathrm{d}x}=y+2(x-2)^3$；　　　　（10）$(y^2-6x)\dfrac{\mathrm{d}y}{\mathrm{d}x}+2y=0$.`,
      ans: String.raw`(1) $y=\mathrm{e}^{-\int\mathrm{d}x}\left[\int\mathrm{e}^{-x}\cdot\mathrm{e}^{\int\mathrm{d}x}\mathrm{d}x+C\right]=\mathrm{e}^{-x}\left(\int\mathrm{e}^{-x}\cdot\mathrm{e}^x\mathrm{d}x+C\right)$
$$=\mathrm{e}^{-x}(x+C).$$
(2) 将方程改写成 $y'+\dfrac1xy=x+3+\dfrac2x$，则
$$y=\mathrm{e}^{-\int\frac1x\mathrm{d}x}\left[\int\left(x+3+\frac2x\right)\mathrm{e}^{\int\frac1x\mathrm{d}x}\mathrm{d}x+C\right]=\frac1x\left[\int\left(x+3+\frac2x\right)x\mathrm{d}x+C\right]$$
$$=\frac1x\left[\int(x^2+3x+2)\mathrm{d}x+C\right]=\frac1x\left(\frac{x^3}{3}+\frac32x^2+2x+C\right)$$
$$=\frac{x^2}{3}+\frac{3x}{2}+2+\frac{C}{x}.$$
(3) $y=\mathrm{e}^{-\int\cos x\mathrm{d}x}\left(\int\mathrm{e}^{-\sin x}\cdot\mathrm{e}^{\int\cos x\mathrm{d}x}\mathrm{d}x+C\right)=\mathrm{e}^{-\sin x}\left(\int\mathrm{e}^{-\sin x}\cdot\mathrm{e}^{\sin x}\mathrm{d}x+C\right)$
$$=\mathrm{e}^{-\sin x}(x+C).$$
(4) $y=\mathrm{e}^{-\int\tan x\mathrm{d}x}\left(\int\sin2x\mathrm{e}^{\int\tan x\mathrm{d}x}\mathrm{d}x+C\right)$
$$=\cos x\left(\int\frac{\sin2x}{\cos x}\mathrm{d}x+C\right)=\cos x\left(\int2\sin x\mathrm{d}x+C\right)$$
$$=C\cos x-2\cos^2x.$$
(5) 将原方程写成 $y'+\dfrac{2x}{x^2-1}y=\dfrac{\cos x}{x^2-1}$，则
$$y=\mathrm{e}^{-\int\frac{2x}{x^2-1}\mathrm{d}x}\left(\int\frac{\cos x}{x^2-1}\mathrm{e}^{\int\frac{2x}{x^2-1}\mathrm{d}x}\mathrm{d}x+C\right)$$
$$=\frac1{x^2-1}\left[\int\frac{\cos x}{x^2-1}(x^2-1)\mathrm{d}x+C\right]=\frac1{x^2-1}\left(\int\cos x\mathrm{d}x+C\right)$$
$$=\frac{\sin x+C}{x^2-1}.$$
(6) $\rho=\mathrm{e}^{-\int3\mathrm{d}\theta}\left(\int2\mathrm{e}^{\int3\mathrm{d}\theta}\mathrm{d}\theta+C\right)=\mathrm{e}^{-3\theta}\left(\int2\mathrm{e}^{3\theta}\mathrm{d}\theta+C\right)$
$$=\mathrm{e}^{-3\theta}\left(\frac23\mathrm{e}^{3\theta}+C\right)=\frac23+C\mathrm{e}^{-3\theta}.$$
(7) $y=\mathrm{e}^{-\int2x\mathrm{d}x}\left(\int4x\mathrm{e}^{\int2x\mathrm{d}x}\mathrm{d}x+C\right)=\mathrm{e}^{-x^2}\left(\int4x\mathrm{e}^{x^2}\mathrm{d}x+C\right)$
$$=\mathrm{e}^{-x^2}\left(2\mathrm{e}^{x^2}+C\right)=2+C\mathrm{e}^{-x^2}.$$
(8) 将原方程写成 $\dfrac{\mathrm{d}x}{\mathrm{d}y}+\dfrac1{y\ln y}x=\dfrac1y$，则
$$x=\mathrm{e}^{-\int\frac{\mathrm{d}y}{y\ln y}}\left(\int\frac1y\mathrm{e}^{\int\frac{\mathrm{d}y}{y\ln y}}\mathrm{d}y+C_1\right)=\mathrm{e}^{-\ln|\ln y|}\left[\int\frac1y\mathrm{e}^{\ln|\ln y|}\mathrm{d}y+C_1\right]$$
$$=\frac1{\ln y}\left(\int\frac{\ln y}{y}\mathrm{d}y+C_1\right)=\frac1{\ln y}\left(\frac12\ln^2y+C_1\right),$$
即 $2x\ln y=\ln^2y+C\ (C=2C_1)$.
(9) 将原方程写成 $\dfrac{\mathrm{d}y}{\mathrm{d}x}-\dfrac1{x-2}y=2(x-2)^2$，则
$$y=\mathrm{e}^{\int\frac1{x-2}\mathrm{d}x}\left[\int2(x-2)^2\cdot\mathrm{e}^{-\int\frac1{x-2}\mathrm{d}x}\mathrm{d}x+C\right]$$
$$=(x-2)\left[\int2(x-2)^2\cdot\frac1{x-2}\mathrm{d}x+C\right]$$
$$=(x-2)\left[\int2(x-2)\mathrm{d}x+C\right]$$
$$=(x-2)[(x-2)^2+C]=(x-2)^3+C(x-2).$$
(10) 将原方程改写成 $\dfrac{\mathrm{d}x}{\mathrm{d}y}-\dfrac3yx=-\dfrac y2$，则
$$x=\mathrm{e}^{\int\frac3y\mathrm{d}y}\left(\int-\frac y2\mathrm{e}^{-\int\frac3y\mathrm{d}y}\mathrm{d}y+C\right)$$
$$=y^3\left(\int-\frac y2\cdot\frac1{y^3}\mathrm{d}y+C\right)=y^3\left(\int-\frac1{2y^2}\mathrm{d}y+C\right)$$
$$=y^3\left(\frac1{2y}+C\right)=\frac{y^2}{2}+Cy^3.$$`,
      exp: String.raw`用通解公式 $y=e^{-\int P\mathrm{d}x}\left(\int Qe^{\int P\mathrm{d}x}\mathrm{d}x+C\right)$ 或常数变易法。`,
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
      id: 'ch7-4-q2',
      point: ['第7章 微分方程', '一阶线性微分方程通解与特解'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列微分方程满足所给初值条件的特解：
(1)$\dfrac{\mathrm{d}y}{\mathrm{d}x}-y\tan x=\sec x,y|_{x=0}=0$；　　　　（2）$\dfrac{\mathrm{d}y}{\mathrm{d}x}+\dfrac{y}{x}=\dfrac{\sin x}{x},y|_{x=\pi}=1$；
(3)$\dfrac{\mathrm{d}y}{\mathrm{d}x}+y\cot x=5\mathrm{e}^{\cos x},y|_{x=\frac{\pi}{2}}=-4$；　　　　（4）$\dfrac{\mathrm{d}y}{\mathrm{d}x}+3y=8,y|_{x=0}=2$；
(5)$\dfrac{\mathrm{d}y}{\mathrm{d}x}+\dfrac{2-3x^2}{x^3}y=1,y|_{x=1}=0$.`,
      ans: String.raw`(1) $y=\mathrm{e}^{\int\tan x\mathrm{d}x}\left(\int\sec x\mathrm{e}^{-\int\tan x\mathrm{d}x}\mathrm{d}x+C\right)$
$$=\mathrm{e}^{-\ln|\cos x|}\left(\int\sec x\mathrm{e}^{\ln|\cos x|}\mathrm{d}x+C\right)=\frac1{\cos x}\left(\int\sec x\cdot\cos x\mathrm{d}x+C\right)$$
$$=\frac{x+C}{\cos x},$$
代入初值条件 $x=0,y=0$，得 $C=0$. 故所求特解为
$$y=\frac{x}{\cos x}.$$
(2) $y=\mathrm{e}^{-\int\frac1x\mathrm{d}x}\left(\int\dfrac{\sin x}{x}\mathrm{e}^{\int\frac1x\mathrm{d}x}\mathrm{d}x+C\right)=\dfrac1x\left(\int\dfrac{\sin x}{x}\cdot x\mathrm{d}x+C\right)$
$$=\frac1x(-\cos x+C),$$
代入初值条件 $x=\pi,y=1$，得 $C=\pi-1$，故所求特解为
$$y=\frac1x(\pi-1-\cos x).$$
(3) $y=\mathrm{e}^{-\int\cot x\mathrm{d}x}\left(\int5\mathrm{e}^{\cos x}\mathrm{e}^{\int\cot x\mathrm{d}x}\mathrm{d}x+C\right)$
$$=\frac1{\sin x}\left(\int5\mathrm{e}^{\cos x}\cdot\sin x\mathrm{d}x+C\right)=\frac1{\sin x}\left(-5\mathrm{e}^{\cos x}+C\right),$$
代入初值条件 $x=\dfrac\pi2,y=-4$，得 $C=1$，故所求特解为 $y=\dfrac{1-5\mathrm{e}^{\cos x}}{\sin x}$，即
$$y\sin x+5\mathrm{e}^{\cos x}=1.$$
(4) $y=\mathrm{e}^{-\int3\mathrm{d}x}\left(\int8\mathrm{e}^{\int3\mathrm{d}x}\mathrm{d}x+C\right)=\mathrm{e}^{-3x}\left(\int8\mathrm{e}^{3x}\mathrm{d}x+C\right)$
$$=\mathrm{e}^{-3x}\left(\frac83\mathrm{e}^{3x}+C\right)=\frac83+C\mathrm{e}^{-3x},$$
代入初值条件 $x=0,y=2$，得 $C=-\dfrac23$，故所求特解为
$$y=\frac23(4-\mathrm{e}^{-3x}).$$
(5) $y=\mathrm{e}^{-\int\left(\frac2{x^3}-\frac3x\right)\mathrm{d}x}\left[\int\mathrm{e}^{\int\left(\frac2{x^3}-\frac3x\right)\mathrm{d}x}\mathrm{d}x+C\right]$
$$=\mathrm{e}^{\frac1{x^2}+3\ln x}\left(\int\mathrm{e}^{-\left(\frac1{x^2}+3\ln x\right)}\mathrm{d}x+C\right)$$
$$=x^3\mathrm{e}^{\frac1{x^2}}\left(\int\frac{\mathrm{e}^{-\frac1{x^2}}}{x^3}\mathrm{d}x+C\right)=x^3\mathrm{e}^{\frac1{x^2}}\left[\frac12\int\mathrm{e}^{-\frac1{x^2}}\mathrm{d}\left(-\frac1{x^2}\right)+C\right]$$
$$=x^3\mathrm{e}^{\frac1{x^2}}\left(\frac12\mathrm{e}^{-\frac1{x^2}}+C\right)=\frac{x^3}{2}+Cx^3\mathrm{e}^{\frac1{x^2}},$$
代入初值条件 $x=1,y=0$，得 $C=-\dfrac1{2\mathrm{e}}$，故所求特解为
$$y=\frac{x^3}{2}\left(1-\mathrm{e}^{\frac1{x^2}-1}\right).$$`,
      exp: String.raw`用通解公式 $y=e^{-\int P\mathrm{d}x}\left(\int Qe^{\int P\mathrm{d}x}\mathrm{d}x+C\right)$ 或常数变易法。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 2},
        {text: String.raw`第(2)小题正确`, score: 2},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2},
        {text: String.raw`第(5)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch7-4-q3',
      point: ['第7章 微分方程', '一阶线性方程的应用'],
      type: 'calc',
      score: 6,
      q: String.raw`求一曲线的方程，这曲线通过原点，并且它在点 $(x,y)$ 处的切线斜率等于 $2x+y$.`,
      ans: String.raw`设曲线方程为 $y=y(x)$，依题意有 $y'=2x+y$，即
$$y'-y=2x,\left.y\right|_{x=0}=0.$$
$$y=\mathrm{e}^{\int\mathrm{d}x}\left(\int2x\mathrm{e}^{-\int\mathrm{d}x}\mathrm{d}x+C\right)=\mathrm{e}^x\left(\int2x\mathrm{e}^{-x}\mathrm{d}x+C\right)$$
$$=\mathrm{e}^x\left(-2x\mathrm{e}^{-x}-2\mathrm{e}^{-x}+C\right)=-2x-2+C\mathrm{e}^x.$$
由 $x=0,y=0$，得 $C=2$. 故所求曲线的方程为
$$y=2(\mathrm{e}^x-x-1).$$`,
      exp: String.raw`由几何、运动学或电路条件建立 $y'+P(x)y=Q(x)$ 形式，套通解公式并用初值定常数。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch7-4-q4',
      point: ['第7章 微分方程', '一阶线性方程的应用'],
      type: 'calc',
      score: 8,
      q: String.raw`设有一质量为 $m$ 的质点做直线运动. 从速度等于零的时刻起，有一个与运动方向一致、大小与时间成正比（比例系数为 $k_1$）的力作用于它，此外还受一与速度成正比（比例系数为 $k_2$）的阻力作用. 求质点运动的速度与时间的函数关系.`,
      ans: String.raw`依题意，有 $ma=k_1t-k_2v,a=\dfrac{\mathrm{d}v}{\mathrm{d}t}$，即
$$m\frac{\mathrm{d}v}{\mathrm{d}t}=k_1t-k_2v,\left.v\right|_{t=0}=0.$$
将方程改写成 $\dfrac{\mathrm{d}v}{\mathrm{d}t}+\dfrac{k_2}{m}v=\dfrac{k_1}{m}t$，则
$$v=\mathrm{e}^{-\int\frac{k_2}{m}\mathrm{d}t}\left(\int\frac{k_1}{m}t\cdot\mathrm{e}^{\int\frac{k_2}{m}\mathrm{d}t}\mathrm{d}t+C\right)$$
$$=\mathrm{e}^{-\frac{k_2}{m}t}\left(\frac{k_1}{m}\int t\mathrm{e}^{\frac{k_2}{m}t}\mathrm{d}t+C\right)=\mathrm{e}^{-\frac{k_2}{m}t}\left(\frac{k_1}{k_2}t\mathrm{e}^{\frac{k_2}{m}t}-\frac{k_1}{k_2}\int\mathrm{e}^{\frac{k_2}{m}t}\mathrm{d}t+C\right)$$
$$=\mathrm{e}^{-\frac{k_2}{m}t}\left(\frac{k_1}{k_2}t\mathrm{e}^{\frac{k_2}{m}t}-\frac{k_1m}{k_2^2}\mathrm{e}^{\frac{k_2}{m}t}+C\right)$$
$$=\frac{k_1}{k_2}t-\frac{k_1m}{k_2^2}+C\mathrm{e}^{-\frac{k_2}{m}t}.$$
由 $t=0,v=0$，得 $C=\dfrac{k_1m}{k_2^2}$，故速度与时间的关系为
$$v=\frac{k_1}{k_2}t-\frac{k_1m}{k_2^2}\left(1-\mathrm{e}^{-\frac{k_2}{m}t}\right).$$`,
      exp: String.raw`由几何、运动学或电路条件建立 $y'+P(x)y=Q(x)$ 形式，套通解公式并用初值定常数。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch7-4-q5',
      point: ['第7章 微分方程', '一阶线性方程的应用'],
      type: 'calc',
      score: 8,
      q: String.raw`设有一个由电阻 $R=10\ \Omega$、电感 $L=2\ \mathrm{H}$ 和电源电压 $E=20\sin 5t\ \mathrm{V}$ 串联组成的电路. 开
关 S 合上后，电路中有电流通过. 求电流 $i$ 与时间 $t$ 的函数关系.`,
      ans: String.raw`依题意，有 $20\sin5t=10i+2\dfrac{\mathrm{d}i}{\mathrm{d}t}$，即
$$\frac{\mathrm{d}i}{\mathrm{d}t}+5i=10\sin5t,\left.i\right|_{t=0}=0.$$
$$i=\mathrm{e}^{-\int5\mathrm{d}t}\left(\int10\sin5t\mathrm{e}^{\int5\mathrm{d}t}\mathrm{d}t+C_1\right)=\mathrm{e}^{-5t}\left(\int10\sin5t\mathrm{e}^{5t}\mathrm{d}t+C_1\right),$$
其中，记 $I=\int10\sin5t\mathrm{e}^{5t}\mathrm{d}t$，则
$$I=2\int\sin5t\mathrm{d}(\mathrm{e}^{5t})=2\sin5t\mathrm{e}^{5t}-2\int\mathrm{e}^{5t}\cos5t\cdot5\mathrm{d}t$$
$$=2\sin5t\mathrm{e}^{5t}-2\int\cos5t\mathrm{d}(\mathrm{e}^{5t})$$
$$=2\sin5t\mathrm{e}^{5t}-2\cos5t\mathrm{e}^{5t}-10\int\sin5t\mathrm{e}^{5t}\mathrm{d}t$$
$$=2\mathrm{e}^{5t}(\sin5t-\cos5t)-I,$$
故 $I=\mathrm{e}^{5t}(\sin5t-\cos5t)+C_2$，于是
$$i=\mathrm{e}^{-5t}\left[\mathrm{e}^{5t}(\sin5t-\cos5t)+C\right]\quad(C=C_1+C_2)$$
$= \sin 5t-\cos 5t+C\mathrm{e}^{-5t}$.
代入初值条件 $t=0,i=0$，得 $C=1$，故电流 $i$ 与时间 $t$ 的函数关系为
$$i=\mathrm{e}^{-5t}+\sin 5t-\cos 5t,$$
按电学的习惯，可写成
$$i=\mathrm{e}^{-5t}+\sqrt2\sin\left(5t-\frac\pi4\right).$$`,
      exp: String.raw`由几何、运动学或电路条件建立 $y'+P(x)y=Q(x)$ 形式，套通解公式并用初值定常数。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch7-4-q6',
      point: ['第7章 微分方程', '变量代换化为一阶线性或可分离方程'],
      type: 'calc',
      score: 8,
      q: String.raw`验证形如 $yf(xy)\mathrm{d}x+xg(xy)\mathrm{d}y=0$ 的微分方程可经变量代换 $v=xy$ 化为可分离变量的方程，并求其通解.`,
      ans: String.raw`由 $v=xy$，即 $y=\dfrac v x$，得 $\mathrm{d}y=\dfrac{x\mathrm{d}v-v\mathrm{d}x}{x^2}$. 又原方程改写成 $xyf(xy)\mathrm{d}x+x^2g(xy)\mathrm{d}y=0$，并将 $v=xy$，$\mathrm{d}y=\dfrac{x\mathrm{d}v-v\mathrm{d}x}{x^2}$ 代入上式，得
$$vf(v)\mathrm{d}x+g(v)(x\mathrm{d}v-v\mathrm{d}x)=0,$$
可分离变量，得
$$\frac{g(v)\mathrm{d}v}{v[f(v)-g(v)]}+\frac{\mathrm{d}x}{x}=0.$$
积分得
$$\int\frac{g(v)\mathrm{d}v}{v[f(v)-g(v)]}+\ln|x|=C,$$
代入 $v=xy$ 后，便是原方程的通解.`,
      exp: String.raw`令 $v=xy$ 或作适当代换（如 $u=x+y$、$u=x-y$ 等），求导后化为可分离或线性方程。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch7-4-q7',
      point: ['第7章 微分方程', '变量代换化为一阶线性或可分离方程'],
      type: 'calc',
      score: 10,
      q: String.raw`用适当的变量代换将下列方程化为可分离变量的方程，然后求出通解：
(1)$\dfrac{\mathrm{d}y}{\mathrm{d}x}=(x+y)^2$；　　　　（2）$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{1}{x-y}+1$；
(3)$xy'+y=y(\ln x+\ln y)$；
(4)$y'=y^2+2(\sin x-1)y+\sin^2x-2\sin x-\cos x+1$；
(5)$y(xy+1)\mathrm{d}x+x(1+xy+x^2y^2)\mathrm{d}y=0$.`,
      ans: String.raw`(1) 令 $u=x+y$，则 $\dfrac{\mathrm{d}u}{\mathrm{d}x}=1+\dfrac{\mathrm{d}y}{\mathrm{d}x}$，且原方程变为 $\dfrac{\mathrm{d}u}{\mathrm{d}x}=u^2+1$，分离变量，得
$$\frac{\mathrm{d}u}{1+u^2}=\mathrm{d}x.$$
积分得 $\arctan u=x+C$，即 $u=\tan(x+C)$，代入 $u=x+y$，得原方程的通解
$$y=-x+\tan(x+C).$$
(2) 令 $u=x-y$，则 $\dfrac{\mathrm{d}u}{\mathrm{d}x}=1-\dfrac{\mathrm{d}y}{\mathrm{d}x}$，且原方程变为 $\dfrac{\mathrm{d}u}{\mathrm{d}x}=-\dfrac1u$，即
$$u\mathrm{d}u+\mathrm{d}x=0.$$
积分得 $\dfrac{u^2}{2}+x=C_1$，
代入 $u=x-y$，得原方程的通解 $(x-y)^2+2x=C\ (C=2C_1)$.
(3) 令 $u=xy$，则 $u'=y+xy'$，且原方程变为 $u'=\dfrac u x\ln u$，即
$$\frac{\mathrm{d}u}{u\ln u}=\frac{\mathrm{d}x}{x}.$$
积分得 $\ln|\ln u|=\ln|x|+\ln C_1$，即 $u=\mathrm{e}^{Cx}$. 代入 $u=xy$，得原方程的通解 $xy=\mathrm{e}^{Cx}$，即 $y=\dfrac{\mathrm{e}^{Cx}}x$.
(4) 将原方程写成 $y'=(y+\sin x-1)^2-\cos x$，令 $u=y+\sin x-1$，则 $u'=y'+\cos x$，且原方程变为 $u'=u^2$，即 $\dfrac{\mathrm{d}u}{u^2}=\mathrm{d}x$.
积分得 $-\dfrac1u=x+C$，即 $u=-\dfrac1{x+C}$. 代入 $u=y+\sin x-1$，得原方程的通解
$$y=1-\sin x-\frac1{x+C}.$$
(5) 原方程改写成 $xy(xy+1)+x^2(1+xy+x^2y^2)\dfrac{\mathrm{d}y}{\mathrm{d}x}=0$. 令 $u=xy$，即 $y=\dfrac ux$，则
$$\frac{\mathrm{d}y}{\mathrm{d}x}=\frac{x\dfrac{\mathrm{d}u}{\mathrm{d}x}-u}{x^2},$$
且原方程变为
$$u(u+1)+(1+u+u^2)\left(x\frac{\mathrm{d}u}{\mathrm{d}x}-u\right)=0,$$
整理并分离变量，得 $\dfrac{1+u+u^2}{u^3}\mathrm{d}u=\dfrac{\mathrm{d}x}{x}$. 积分得 $-\dfrac1{2u^2}-\dfrac1u+\ln|u|=\ln|x|+C_1$，代入 $u=xy$，并整理，得原方程的通解为
$$2x^2y^2\ln|y|-2xy-1=Cx^2y^2\ (C=2C_1).$$`,
      exp: String.raw`令 $v=xy$ 或作适当代换（如 $u=x+y$、$u=x-y$ 等），求导后化为可分离或线性方程。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 2},
        {text: String.raw`第(2)小题正确`, score: 2},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2},
        {text: String.raw`第(5)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch7-4-q8',
      point: ['第7章 微分方程', '伯努利方程'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列伯努利方程的通解：
(1)$\dfrac{\mathrm{d}y}{\mathrm{d}x}+y=y^2(\cos x-\sin x)$；　　　　（2）$\dfrac{\mathrm{d}y}{\mathrm{d}x}-3xy=xy^2$；
(3)$\dfrac{\mathrm{d}y}{\mathrm{d}x}+\dfrac{1}{3}y=\dfrac{1}{3}(1-2x)y^4$；　　　　（4）$\dfrac{\mathrm{d}y}{\mathrm{d}x}-y=xy^5$；
(5)$x\mathrm{d}y-[y+xy^3(1+\ln x)]\mathrm{d}x=0$.`,
      ans: String.raw`(1) 将原方程改写成 $\dfrac1{y^2}y'+\dfrac1y=\cos x-\sin x$，并令 $z=\dfrac1y$，则 $z'=-\dfrac1{y^2}y'$，且原方程化为
$$z'-z=\sin x-\cos x.$$
$$z=\mathrm{e}^{\int\mathrm{d}x}\left[\int(\sin x-\cos x)\mathrm{e}^{-\int\mathrm{d}x}\mathrm{d}x+C\right]$$
$$=\mathrm{e}^x\left[\int(\sin x-\cos x)\mathrm{e}^{-x}\mathrm{d}x+C\right]$$
$$=\mathrm{e}^x\left(\int\sin x\mathrm{e}^{-x}\mathrm{d}x-\int\cos x\mathrm{e}^{-x}\mathrm{d}x+C\right),$$
其中 $\displaystyle\int\sin x\mathrm{e}^{-x}\mathrm{d}x=-\int\sin x\mathrm{d}(\mathrm{e}^{-x})=-\sin x\mathrm{e}^{-x}+\int\mathrm{e}^{-x}\cos x\mathrm{d}x$，故
$$z=\mathrm{e}^x(-\sin x\mathrm{e}^{-x}+C)=C\mathrm{e}^x-\sin x,$$
即 $\dfrac1y=C\mathrm{e}^x-\sin x$ 为所求通解.
(2) 将原方程改写成 $y^{-2}y'-3xy^{-1}=x$，并令 $z=y^{-1}$，则 $z'=-y^{-2}y'$，且原方程化为
$$z'+3xz=-x,$$
$$z=\mathrm{e}^{-\int 3x\mathrm{d}x}\left(\int -x\mathrm{e}^{\int 3x\mathrm{d}x}\mathrm{d}x+C\right)=\mathrm{e}^{-\frac32x^2}\left(\int -x\mathrm{e}^{\frac32x^2}\mathrm{d}x+C\right)$$
$$=\mathrm{e}^{-\frac32x^2}\left(-\frac13\mathrm{e}^{\frac32x^2}+C\right)=-\frac13+C\mathrm{e}^{-\frac32x^2},$$
故原方程的通解为
$$y^{-1}=-\frac13+C\mathrm{e}^{-\frac32x^2},$$
或写成
$$\frac32x^2+\ln\left(1+\frac3y\right)=C_1\quad (C_1=\ln 3C).$$
(3) 将原方程改写成 $y^{-4}y'+\dfrac13y^{-3}=\dfrac13(1-2x)$，并令 $z=y^{-3}$，则 $z'=-3y^{-4}y'$，于是原方程化为
$$z'-z=1-2x.$$
$$z=\mathrm{e}^{\int\mathrm{d}x}\left[\int(1-2x)\mathrm{e}^{-\int\mathrm{d}x}\mathrm{d}x+C\right]=\mathrm{e}^x\left[\int(1-2x)\mathrm{e}^{-x}\mathrm{d}x+C\right]$$
$$=\mathrm{e}^x[(-2x-1)\mathrm{e}^{-x}+C]=-2x-1+C\mathrm{e}^x,$$
即 $y^{-3}=-2x-1+C\mathrm{e}^x$ 为所求通解.
(4) 将原方程改写成 $y^{-5}y'-y^{-4}=x$，并令 $z=y^{-4}$，则 $z'=-4y^{-5}y'$，且原方程化为
$$z'+4z=-4x.$$
$$z=\mathrm{e}^{-\int 4\mathrm{d}x}\left(\int -4x\mathrm{e}^{\int 4\mathrm{d}x}\mathrm{d}x+C\right)=\mathrm{e}^{-4x}\left(\int -4x\mathrm{e}^{4x}\mathrm{d}x+C\right)$$
$$=\mathrm{e}^{-4x}\left(-x\mathrm{e}^{4x}+\frac14\mathrm{e}^{4x}+C\right)=-x+\frac14+C\mathrm{e}^{-4x}.$$
故原方程的通解为
$$y^{-4}=-x+\frac14+C\mathrm{e}^{-4x}.$$
(5) 原方程可写成 $y'-\dfrac1x y=(1+\ln x)y^3$，即 $y^{-3}y'-\dfrac1x y^{-2}=1+\ln x$，令 $z=y^{-2}$，则 $z'=-2y^{-3}y'$，且原方程化为
$$z'+\frac2x z=-2(1+\ln x).$$
$$z=\mathrm{e}^{-\int\frac2x\mathrm{d}x}\left[\int-2(1+\ln x)\mathrm{e}^{\int\frac2x\mathrm{d}x}\mathrm{d}x+C\right]$$
$$=x^{-2}\left[\int-2(1+\ln x)x^2\mathrm{d}x+C\right]$$
$$=x^{-2}\left[-\frac23x^3(1+\ln x)+\frac23\int x^3\cdot\frac1x\mathrm{d}x+C\right]$$
$$=x^{-2}\left[-\frac23x^3(1+\ln x)+\frac29x^3+C\right]$$
$$=-\frac23x(1+\ln x)+\frac29x+Cx^{-2}.$$
故原方程通解为
$$y^{-2}=-\frac23x(1+\ln x)+\frac29x+Cx^{-2},$$
或写成
$$\frac{x^2}{y^2}=-\frac49x^3-\frac23x^3\ln x+C.$$`,
      exp: String.raw`两边除以 $y^n$，令 $z=y^{1-n}$ 化为一阶线性方程。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 2},
        {text: String.raw`第(2)小题正确`, score: 2},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2},
        {text: String.raw`第(5)小题正确`, score: 2}
      ]
    }
  ]
};
