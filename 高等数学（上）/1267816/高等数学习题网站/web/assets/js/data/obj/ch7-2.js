/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch7-2',
  name: '习题7-2 可分离变量的微分方程',
  questions: [
    {
      id: 'o-ch7-2-q1-s1',
      src: 'ch7-2-q1',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列微分方程的通解：
$xy'-y\ln y=0$
______`,
      ans: String.raw`原方程为 $x\dfrac{\mathrm{d}y}{\mathrm{d}x}-y\ln y=0$，分离变量得
$$\frac{\mathrm{d}y}{y\ln y}=\frac{\mathrm{d}x}{x},$$
两端积分得
$$\ln|\ln y|=\ln|x|+\ln C_1=\ln|C_1x|\ (C_1>0),$$
即 $\ln y=\pm C_1x$，故通解为 $\ln y=Cx$，即 $y=\mathrm{e}^{Cx}$. ①`,
      exp: String.raw`分离变量后两边积分，注意除以可能为零的因式并补回解；特解由初值定常数。`,
      rubric: []
    },
    {
      id: 'o-ch7-2-q1-s2',
      src: 'ch7-2-q1',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列微分方程的通解：
$3x^2+5x-5y'=0$
______`,
      ans: String.raw`原方程可写成 $5y'=3x^2+5x$，积分得 $5y=x^3+\dfrac52x^2+C_1$，即通解为
$$y=\frac15x^3+\frac12x^2+C\left(C=\frac{C_1}{5}\right).$$`,
      exp: String.raw`分离变量后两边积分，注意除以可能为零的因式并补回解；特解由初值定常数。`,
      rubric: []
    },
    {
      id: 'o-ch7-2-q1-s3',
      src: 'ch7-2-q1',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列微分方程的通解：
$\sqrt{1-x^2}y'=\sqrt{1-y^2}$
______`,
      ans: String.raw`原方程为 $\sqrt{1-x^2}\dfrac{\mathrm{d}y}{\mathrm{d}x}=\sqrt{1-y^2}$，分离变量得
$$\frac{\mathrm{d}y}{\sqrt{1-y^2}}=\frac{\mathrm{d}x}{\sqrt{1-x^2}},$$
两端积分得 $\arcsin y=\arcsin x+C$，即为原方程的通解.`,
      exp: String.raw`分离变量后两边积分，注意除以可能为零的因式并补回解；特解由初值定常数。`,
      rubric: []
    },
    {
      id: 'o-ch7-2-q1-s4',
      src: 'ch7-2-q1',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列微分方程的通解：
$y'-xy'=a(y^2+y')$
______`,
      ans: String.raw`原方程可写成 $(1-x-a)\dfrac{\mathrm{d}y}{\mathrm{d}x}=ay^2$，分离变量得
①　由于 $y=1$ 也是原方程 $xy'-y\ln y=0$ 的解，因此方程的解 $\ln y=\pm C_1x$ 中，$C_1$ 可以取作0，从而通解为 $\ln y=Cx$ ($C$ 是任意常数)，即 $y=\mathrm{e}^{Cx}$. 以下诸题通解中的常数 $C$ 也有类似情况，但不再一一说明.
$$\frac{\mathrm{d}y}{y^2}=\frac{a}{1-x-a}\mathrm{d}x,$$
两端积分得
$$-\frac1y=-a\ln|1-x-a|-C,$$
即 $y=\dfrac{1}{a\ln|1-x-a|+C}$ 是原方程的通解.`,
      exp: String.raw`分离变量后两边积分，注意除以可能为零的因式并补回解；特解由初值定常数。`,
      rubric: []
    },
    {
      id: 'o-ch7-2-q1-s5',
      src: 'ch7-2-q1',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列微分方程的通解：
$\sec^2 x\tan y\mathrm{d}x+\sec^2 y\tan x\mathrm{d}y=0$
______`,
      ans: String.raw`原方程分离变量，得
$$\frac{\sec^2y}{\tan y}\mathrm{d}y=-\frac{\sec^2x}{\tan x}\mathrm{d}x,$$
两端积分得
$$\ln|\tan y|=-\ln|\tan x|+\ln C_1,$$
可写成 $\ln|\tan y\cdot\tan x|=\ln C_1$，即 $\tan y\cdot\tan x=\pm C_1$，故原方程的通解为
$$\tan y\cdot\tan x=C.$$`,
      exp: String.raw`分离变量后两边积分，注意除以可能为零的因式并补回解；特解由初值定常数。`,
      rubric: []
    },
    {
      id: 'o-ch7-2-q1-s6',
      src: 'ch7-2-q1',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列微分方程的通解：
$\dfrac{\mathrm{d}y}{\mathrm{d}x}=10^{x+y}$
______`,
      ans: String.raw`原方程分离变量，得 $10^{-y}\mathrm{d}y=10^x\mathrm{d}x$，两端积分得
$$-\frac{10^{-y}}{\ln10}=\frac{10^x}{\ln10}+C_1,$$
可写成 $10^x+10^{-y}=C(C=-C_1\ln10)$.`,
      exp: String.raw`分离变量后两边积分，注意除以可能为零的因式并补回解；特解由初值定常数。`,
      rubric: []
    },
    {
      id: 'o-ch7-2-q1-s7',
      src: 'ch7-2-q1',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列微分方程的通解：
$(\mathrm{e}^{x+y}-\mathrm{e}^x)\mathrm{d}x+(\mathrm{e}^{x+y}+\mathrm{e}^y)\mathrm{d}y=0$
______`,
      ans: String.raw`原方程为 $\mathrm{e}^x(\mathrm{e}^y-1)\mathrm{d}x+\mathrm{e}^y(\mathrm{e}^x+1)\mathrm{d}y=0$，分离变量得
$$\frac{\mathrm{e}^y}{\mathrm{e}^y-1}\mathrm{d}y=-\frac{\mathrm{e}^x}{\mathrm{e}^x+1}\mathrm{d}x,$$
两端积分得
$$\ln|\mathrm{e}^y-1|=-\ln(\mathrm{e}^x+1)+\ln C_1,$$
或写成 $\ln|(\mathrm{e}^x+1)(\mathrm{e}^y-1)|=\ln C_1$，即 $(\mathrm{e}^x+1)(\mathrm{e}^y-1)=\pm C_1$，故原方程的通解为
$$(\mathrm{e}^x+1)(\mathrm{e}^y-1)=C.$$`,
      exp: String.raw`分离变量后两边积分，注意除以可能为零的因式并补回解；特解由初值定常数。`,
      rubric: []
    },
    {
      id: 'o-ch7-2-q1-s8',
      src: 'ch7-2-q1',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列微分方程的通解：
$\cos x\sin y\mathrm{d}x+\sin x\cos y\mathrm{d}y=0$
______`,
      ans: String.raw`原方程分离变量，得 $\dfrac{\cos y}{\sin y}\mathrm{d}y=-\dfrac{\cos x}{\sin x}\mathrm{d}x$，两端积分得
$$\ln|\sin y|=-\ln|\sin x|+\ln C_1,$$
即 $\ln|\sin y\sin x|=\ln C_1$，或写成 $\sin y\sin x=\pm C_1$，故原方程的通解为 $\sin y\sin x=C$.`,
      exp: String.raw`分离变量后两边积分，注意除以可能为零的因式并补回解；特解由初值定常数。`,
      rubric: []
    },
    {
      id: 'o-ch7-2-q1-s9',
      src: 'ch7-2-q1',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列微分方程的通解：
$(y+1)^2\dfrac{\mathrm{d}y}{\mathrm{d}x}+x^3=0$
______`,
      ans: String.raw`原方程分离变量，得 $(y+1)^2\mathrm{d}y=-x^3\mathrm{d}x$，两端积分得
$$\frac13(y+1)^3=-\frac14x^4+C_1,$$
故原方程的通解为 $3x^4+4(y+1)^3=C\ (C=12C_1)$.`,
      exp: String.raw`分离变量后两边积分，注意除以可能为零的因式并补回解；特解由初值定常数。`,
      rubric: []
    },
    {
      id: 'o-ch7-2-q1-s10',
      src: 'ch7-2-q1',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列微分方程的通解：
$y\mathrm{d}x+(x^2-4x)\mathrm{d}y=0$.
______`,
      ans: String.raw`原方程分离变量，得 $\dfrac{\mathrm{d}y}{y}=\dfrac{\mathrm{d}x}{4x-x^2}$，两端积分得
$$\ln|y|=\int\frac{\mathrm{d}x}{(4-x)x}=\frac14\int\left(\frac1{4-x}+\frac1x\right)\mathrm{d}x$$
$$=\frac14(\ln|x|-\ln|4-x|)+\ln C_1=\frac14\ln\left|\frac{x}{4-x}\right|+\ln C_1,$$
即 $\ln|y^4(4-x)|=\ln|4C_1x|$，或写成 $y^4(4-x)=\pm4C_1x$，故原方程的通解为
$$y^4(4-x)=Cx.$$`,
      exp: String.raw`分离变量后两边积分，注意除以可能为零的因式并补回解；特解由初值定常数。`,
      rubric: []
    },
    {
      id: 'o-ch7-2-q2-s1',
      src: 'ch7-2-q2',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程满足所给初值条件的特解：
$y'=\mathrm{e}^{2x-y},\left.y\right|_{x=0}=0$
______`,
      ans: String.raw`分离变量，得 $\mathrm{e}^y\mathrm{d}y=\mathrm{e}^{2x}\mathrm{d}x$，两端积分得
$$\mathrm{e}^y=\frac12\mathrm{e}^{2x}+C,$$
由 $y|_{x=0}=0$，得 $1=\mathrm{e}^0=\dfrac12\mathrm{e}^0+C$，故 $C=\dfrac12$，即得 $\mathrm{e}^y=\dfrac12(\mathrm{e}^{2x}+1)$，于是所求特解为 $y=\ln\dfrac{\mathrm{e}^{2x}+1}{2}$.`,
      exp: String.raw`分离变量后两边积分，注意除以可能为零的因式并补回解；特解由初值定常数。`,
      rubric: []
    },
    {
      id: 'o-ch7-2-q2-s2',
      src: 'ch7-2-q2',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程满足所给初值条件的特解：
$\cos x\sin y\mathrm{d}y=\cos y\sin x\mathrm{d}x,\left.y\right|_{x=0}=\dfrac{\pi}{4}$
______`,
      ans: String.raw`分离变量，得 $\tan y\mathrm{d}y=\tan x\mathrm{d}x$，两端积分得
$$-\ln|\cos y|=-\ln|\cos x|-\ln C_1,$$
即 $\cos y=C\cos x$. 代入初值条件：$x=0,y=\dfrac\pi4$，得 $\dfrac{\sqrt2}{2}=C$，于是
$$\sqrt2\cos y=\cos x$$
为所求特解.`,
      exp: String.raw`分离变量后两边积分，注意除以可能为零的因式并补回解；特解由初值定常数。`,
      rubric: []
    },
    {
      id: 'o-ch7-2-q2-s3',
      src: 'ch7-2-q2',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程满足所给初值条件的特解：
$y'\sin x=y\ln y,\left.y\right|_{x=\frac{\pi}{2}}=\mathrm{e}$
______`,
      ans: String.raw`分离变量，得 $\dfrac{\mathrm{d}y}{y\ln y}=\dfrac{\mathrm{d}x}{\sin x}$，两端积分得
$$\ln|\ln y|=\ln\left|\tan\frac x2\right|+\ln C_1,$$
即 $\ln y=C\tan\dfrac x2$. 代入初值条件：$x=\dfrac\pi2,y=\mathrm{e}$，得 $1=C$，于是
$$y=\mathrm{e}^{\tan\frac x2}$$
为所求特解.`,
      exp: String.raw`分离变量后两边积分，注意除以可能为零的因式并补回解；特解由初值定常数。`,
      rubric: []
    },
    {
      id: 'o-ch7-2-q2-s4',
      src: 'ch7-2-q2',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程满足所给初值条件的特解：
$\cos y\mathrm{d}x+(1+\mathrm{e}^{-x})\sin y\mathrm{d}y=0,\left.y\right|_{x=0}=\dfrac{\pi}{4}$
______`,
      ans: String.raw`分离变量，得 $\dfrac{\mathrm{e}^x}{\mathrm{e}^x+1}\mathrm{d}x=-\tan y\mathrm{d}y$，两端积分得
$$\ln(\mathrm{e}^x+1)=\ln|\cos y|+\ln C_1,$$
即 $\mathrm{e}^x+1=C\cos y$. 代入初值条件：$x=0,y=\dfrac\pi4$，有 $2=C\cdot\dfrac{\sqrt2}{2}$，得 $C=2\sqrt2$，于是
$$\mathrm{e}^x+1=2\sqrt2\cos y,$$
即 $(\mathrm{e}^x+1)\sec y=2\sqrt2$ 为所求特解.`,
      exp: String.raw`分离变量后两边积分，注意除以可能为零的因式并补回解；特解由初值定常数。`,
      rubric: []
    },
    {
      id: 'o-ch7-2-q2-s5',
      src: 'ch7-2-q2',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程满足所给初值条件的特解：
$x\mathrm{d}y+2y\mathrm{d}x=0,\left.y\right|_{x=2}=1$.
______`,
      ans: String.raw`分离变量，得 $\dfrac{\mathrm{d}y}{y}=-2\dfrac{\mathrm{d}x}{x}$，两端积分得
$$\ln|y|=-2\ln|x|+\ln C_1=\ln x^{-2}+\ln C_1,$$
即 $x^2y=C$. 代入初值条件：$x=2,y=1$，得 $C=4$，故所求特解为 $x^2y=4$.`,
      exp: String.raw`分离变量后两边积分，注意除以可能为零的因式并补回解；特解由初值定常数。`,
      rubric: []
    }
  ]
};
