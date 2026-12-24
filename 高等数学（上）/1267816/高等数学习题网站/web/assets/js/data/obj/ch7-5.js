/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch7-5',
  name: '习题7-5 可降阶的高阶微分方程',
  questions: [
    {
      id: 'o-ch7-5-q1-s1',
      src: 'ch7-5-q1',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y''=x+\sin x$
______`,
      ans: String.raw`$y'=\displaystyle\int(x+\sin x)\mathrm{d}x=\frac{x^2}2-\cos x+C_1$，
$$y=\int\left(\frac{x^2}2-\cos x+C_1\right)\mathrm{d}x=\frac{x^3}{6}-\sin x+C_1x+C_2.$$`,
      exp: String.raw`$y^{(n)}=f(x)$ 型逐次积分；缺 $y$ 令 $y'=p(x)$，缺 $x$ 令 $y'=p(y)$ 且 $y''=p\dfrac{\mathrm{d}p}{\mathrm{d}y}$。`,
      rubric: []
    },
    {
      id: 'o-ch7-5-q1-s2',
      src: 'ch7-5-q1',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y'''=x\mathrm{e}^x$
______`,
      ans: String.raw`$y''=\displaystyle\int x\mathrm{e}^x\mathrm{d}x=x\mathrm{e}^x-\mathrm{e}^x+C_1=(x-1)\mathrm{e}^x+C_1$,
$$y'=\int[(x-1)\mathrm{e}^x+C_1']\mathrm{d}x=(x-1)\mathrm{e}^x-\int\mathrm{e}^x\mathrm{d}x+C_1'x+C_2$$
$$=(x-2)\mathrm{e}^x+C_1'x+C_2,$$
$$y=\int[(x-2)\mathrm{e}^x+C_1'x+C_2]\mathrm{d}x=(x-2)\mathrm{e}^x-\int\mathrm{e}^x\mathrm{d}x+\frac{C_1'}2x^2+C_2x+C_3$$
$$=(x-3)\mathrm{e}^x+C_1x^2+C_2x+C_3.$$`,
      exp: String.raw`$y^{(n)}=f(x)$ 型逐次积分；缺 $y$ 令 $y'=p(x)$，缺 $x$ 令 $y'=p(y)$ 且 $y''=p\dfrac{\mathrm{d}p}{\mathrm{d}y}$。`,
      rubric: []
    },
    {
      id: 'o-ch7-5-q1-s3',
      src: 'ch7-5-q1',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y''=\dfrac{1}{1+x^2}$
______`,
      ans: String.raw`$y'=\displaystyle\int\frac{\mathrm{d}x}{1+x^2}=\arctan x+C_1$,
$$y=\int(\arctan x+C_1)\mathrm{d}x=x\arctan x-\int\frac{x}{1+x^2}\mathrm{d}x+C_1x$$
$$=x\arctan x-\frac12\ln(1+x^2)+C_1x+C_2.$$`,
      exp: String.raw`$y^{(n)}=f(x)$ 型逐次积分；缺 $y$ 令 $y'=p(x)$，缺 $x$ 令 $y'=p(y)$ 且 $y''=p\dfrac{\mathrm{d}p}{\mathrm{d}y}$。`,
      rubric: []
    },
    {
      id: 'o-ch7-5-q1-s4',
      src: 'ch7-5-q1',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y''=1+y'^2$
______`,
      ans: String.raw`令 $y'=p$，则 $y''=p'$，且原方程化为 $p'=1+p^2$. 分离变量，得
$$\frac{\mathrm{d}p}{1+p^2}=\mathrm{d}x.$$
积分得 $\arctan p=x+C_1$，即 $p=y'=\tan(x+C_1)$，再积分得通解
$$y=\int\tan(x+C_1)\mathrm{d}x=-\ln|\cos(x+C_1)|+C_2.$$`,
      exp: String.raw`$y^{(n)}=f(x)$ 型逐次积分；缺 $y$ 令 $y'=p(x)$，缺 $x$ 令 $y'=p(y)$ 且 $y''=p\dfrac{\mathrm{d}p}{\mathrm{d}y}$。`,
      rubric: []
    },
    {
      id: 'o-ch7-5-q1-s5',
      src: 'ch7-5-q1',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y''=y'+x$
______`,
      ans: String.raw`令 $y'=p$，则 $y''=p'$，且原方程可化为
$$p'-p=x.$$
利用一阶线性方程的求解公式，得
$$p=\mathrm{e}^{\int\mathrm{d}x}\left(\int x\mathrm{e}^{-\int\mathrm{d}x}\mathrm{d}x+C_1\right)=\mathrm{e}^x\left(\int x\mathrm{e}^{-x}\mathrm{d}x+C_1\right)$$
$$=\mathrm{e}^x(-x\mathrm{e}^{-x}-\mathrm{e}^{-x}+C_1)=-x-1+C_1\mathrm{e}^x.$$
积分得通解
$$y=\int(C_1\mathrm{e}^x-x-1)\mathrm{d}x=C_1\mathrm{e}^x-\frac{x^2}2-x+C_2.$$`,
      exp: String.raw`$y^{(n)}=f(x)$ 型逐次积分；缺 $y$ 令 $y'=p(x)$，缺 $x$ 令 $y'=p(y)$ 且 $y''=p\dfrac{\mathrm{d}p}{\mathrm{d}y}$。`,
      rubric: []
    },
    {
      id: 'o-ch7-5-q1-s6',
      src: 'ch7-5-q1',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$xy''+y'=0$
______`,
      ans: String.raw`令 $y'=p$，则 $y''=p'$，且原方程化为 $xp'+p=0$，分离变量，得
$$\frac{\mathrm{d}p}{p}=-\frac{\mathrm{d}x}{x},$$
积分得 $\ln|p|=\ln\left|\dfrac1x\right|+\ln C_1$，即 $p=\dfrac{C_1}x$. 再积分，得通解
$$y=\int\frac{C_1}{x}\mathrm{d}x=C_1\ln|x|+C_2.$$`,
      exp: String.raw`$y^{(n)}=f(x)$ 型逐次积分；缺 $y$ 令 $y'=p(x)$，缺 $x$ 令 $y'=p(y)$ 且 $y''=p\dfrac{\mathrm{d}p}{\mathrm{d}y}$。`,
      rubric: []
    },
    {
      id: 'o-ch7-5-q1-s7',
      src: 'ch7-5-q1',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$yy''+2y'^2=0$
______`,
      ans: String.raw`令 $y'=p$，则 $y''=p'=\dfrac{\mathrm{d}p}{\mathrm{d}y}\cdot\dfrac{\mathrm{d}y}{\mathrm{d}x}=p\dfrac{\mathrm{d}p}{\mathrm{d}y}$，且原方程化为 $yp\dfrac{\mathrm{d}p}{\mathrm{d}y}+2p^2=0$. 分离变量，得
$$\frac{\mathrm{d}p}{p}=-2\frac{\mathrm{d}y}{y},$$
积分得 $\ln|p|=\ln\dfrac1{y^2}+\ln C_0$，即 $y'=p=\dfrac{C_0}{y^2}$，分离变量，得 $y^2\mathrm{d}y=C_0\mathrm{d}x$，积分得 $y^3=3C_0x+C_2$，即通解为 $y^3=C_1x+C_2$.`,
      exp: String.raw`$y^{(n)}=f(x)$ 型逐次积分；缺 $y$ 令 $y'=p(x)$，缺 $x$ 令 $y'=p(y)$ 且 $y''=p\dfrac{\mathrm{d}p}{\mathrm{d}y}$。`,
      rubric: []
    },
    {
      id: 'o-ch7-5-q1-s8',
      src: 'ch7-5-q1',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y^3y''-1=0$
______`,
      ans: String.raw`令 $y'=p$，则 $y''=p\dfrac{\mathrm{d}p}{\mathrm{d}y}$，且原方程化为 $y^3p\dfrac{\mathrm{d}p}{\mathrm{d}y}-1=0$. 分离变量，得
$$p\mathrm{d}p=\frac{1}{y^3}\mathrm{d}y,$$
积分得 $p^2=-\dfrac1{2y^2}+C_1$，故
$$y'=p=\pm\sqrt{C_1-\frac1{y^2}}=\pm\frac1{|y|}\sqrt{C_1y^2-1}.$$
分离变量，得
$$\frac{|y|\mathrm{d}y}{\sqrt{C_1y^2-1}}=\pm\mathrm{d}x.$$
由于 $|y|=y\mathrm{sgn}(y)$，故上式两端积分，
$$\mathrm{sgn}(y)\int\frac{y\mathrm{d}y}{\sqrt{C_1y^2-1}}=\pm\int\mathrm{d}x,$$
$$\mathrm{sgn}(y)\sqrt{C_1y^2-1}=\pm C_1x+C_2.$$
两边平方，得 $C_1y^2-1=(C_1x+C_2)^2$.`,
      exp: String.raw`$y^{(n)}=f(x)$ 型逐次积分；缺 $y$ 令 $y'=p(x)$，缺 $x$ 令 $y'=p(y)$ 且 $y''=p\dfrac{\mathrm{d}p}{\mathrm{d}y}$。`,
      rubric: []
    },
    {
      id: 'o-ch7-5-q1-s9',
      src: 'ch7-5-q1',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y''=\dfrac{1}{\sqrt{y}}$
______`,
      ans: String.raw`方程 $y''=\dfrac1{\sqrt y}$ 属于 $y''=f(y)$ 型方程，除了设 $y'=p,y''=p\dfrac{\mathrm{d}p}{\mathrm{d}y}$ 来降阶求解外，还可以用如下方法求解：
在 $y''=f(y)$ 的两端乘以 $2y'$，得
$$2y'y''=2f(y)y',$$
即 $(y'^2)'=2f(y)y'$. 若 $F(y)$ 是 $f(y)$ 的原函数，则有
$$(y'^2)'=2[F(y)]',$$
积分得到降阶的方程 $y'^2=2F(y)+C_1$.
本小题按上述方法求解：用 $2y'$ 乘方程 $y''=\dfrac1{\sqrt y}$ 的两端，得
$$2y'y''=\frac{2y'}{\sqrt y},$$
即 $(y'^2)'=(4\sqrt y)'$, 故 $y'^2=4\sqrt y+C_1'=4(\sqrt y+C_1)\ \left(C_1=\dfrac{C_1'}4\right)$.
分离变量，得
$$\mathrm{d}x=\pm\frac{\mathrm{d}y}{2\sqrt{\sqrt y+C_1}}.$$
积分，得
$$x=\pm\int\frac{\mathrm{d}(\sqrt y)^2}{2\sqrt{\sqrt y+C_1}}=\pm\int\frac{\sqrt y\mathrm{d}\sqrt y}{\sqrt{\sqrt y+C_1}}=\pm\int\frac{(\sqrt y+C_1)-C_1}{\sqrt{\sqrt y+C_1}}\mathrm{d}(\sqrt y)$$
$$=\pm\left[\int\sqrt{\sqrt y+C_1}\mathrm{d}(\sqrt y+C_1)-C_1\int\frac1{\sqrt{\sqrt y+C_1}}\mathrm{d}(\sqrt y+C_1)\right]$$
$$=\pm\left[\frac23(\sqrt y+C_1)^{\frac32}-2C_1(\sqrt y+C_1)^{\frac12}\right]+C_2.$$`,
      exp: String.raw`$y^{(n)}=f(x)$ 型逐次积分；缺 $y$ 令 $y'=p(x)$，缺 $x$ 令 $y'=p(y)$ 且 $y''=p\dfrac{\mathrm{d}p}{\mathrm{d}y}$。`,
      rubric: []
    },
    {
      id: 'o-ch7-5-q1-s10',
      src: 'ch7-5-q1',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y''=(y')^3+y'$.
______`,
      ans: String.raw`令 $y'=p$，则 $y''=p\dfrac{\mathrm{d}p}{\mathrm{d}y}$，原方程化为 $p\dfrac{\mathrm{d}p}{\mathrm{d}y}=p^3+p$，即
$$p\left[\frac{\mathrm{d}p}{\mathrm{d}y}-(1+p^2)\right]=0.$$
若 $p\equiv0$，则 $y\equiv C$. $y\equiv C$ 是原方程的解，但不是通解.
若 $p\neq0$，由于 $p$ 的连续性，必在 $x$ 的某区间有 $p\neq0$. 于是
$$\frac{\mathrm{d}p}{\mathrm{d}y}-(1+p^2)=0.$$
分离变量，得 $\dfrac{\mathrm{d}p}{1+p^2}=\mathrm{d}y$，积分得 $\arctan p=y-C_1$，即 $p=\tan(y-C_1)$，亦即 $\cot(y-C_1)\mathrm{d}y=\mathrm{d}x$. 积分得 $\ln\sin(y-C_1)=x+\ln C_2$. 即 $\sin(y-C_1)=C_2\mathrm{e}^x$，也可写成 $y=\arcsin(C_2\mathrm{e}^x)+C_1$.
由于当 $C_2=0$ 时，$y=C_1$，故前面所得的解 $y\equiv C$ 也包含在这个通解之内.`,
      exp: String.raw`$y^{(n)}=f(x)$ 型逐次积分；缺 $y$ 令 $y'=p(x)$，缺 $x$ 令 $y'=p(y)$ 且 $y''=p\dfrac{\mathrm{d}p}{\mathrm{d}y}$。`,
      rubric: []
    },
    {
      id: 'o-ch7-5-q2-s1',
      src: 'ch7-5-q2',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列各微分方程满足所给初值条件的特解：
$y^3y''+1=0,y|_{x=1}=1,y'|_{x=1}=0$
______`,
      ans: String.raw`将原方程写成 $y''+\dfrac1{y^3}=0$，两端乘以 $2y'$，得
$$2y'y''+\frac{2y'}{y^3}=0,$$
即 $\left(y'^2-\dfrac1{y^2}\right)'=0$，由此得
$$y'^2-\frac1{y^2}=C_1.$$
代入初值条件：$y=1,y'=0$，得 $C_1=-1$，故有
$$y'^2=\frac1{y^2}-1=\frac{1-y^2}{y^2},$$
$$y'=\pm\frac{\sqrt{1-y^2}}{y},$$
分离变量，得
$$\frac{y\mathrm{d}y}{\sqrt{1-y^2}}=\pm\mathrm{d}x,$$
积分得 $-\sqrt{1-y^2}=\pm x+C_2$. 代入初值条件：$x=1,y=1$，得 $C_2=\mp1$. 于是有
$$-\sqrt{1-y^2}=\pm(x-1).$$
两边平方，得 $x^2+y^2=2x$. 由于在点 $x=1$ 处，$y=1$，故在 $x=1$ 的某邻域内 $y>0$，因而特解可表示为
$$y=\sqrt{2x-x^2}.$$`,
      exp: String.raw`$y^{(n)}=f(x)$ 型逐次积分；缺 $y$ 令 $y'=p(x)$，缺 $x$ 令 $y'=p(y)$ 且 $y''=p\dfrac{\mathrm{d}p}{\mathrm{d}y}$。`,
      rubric: []
    },
    {
      id: 'o-ch7-5-q2-s2',
      src: 'ch7-5-q2',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列各微分方程满足所给初值条件的特解：
$y''-ay'^2=0,y|_{x=0}=0,y'|_{x=0}=-1$
______`,
      ans: String.raw`令 $y'=p$，则 $y''=p'$，原方程化为 $p'-ap^2=0$，分离变量即
$$\frac{\mathrm{d}p}{p^2}=a\mathrm{d}x,$$
积分得 $-\dfrac1p=ax+C_1$. 代入初值条件 $x=0,p=y'=-1$，得 $C_1=1$. 从而有 $-\dfrac1{y'}=ax+1$，即
$$y'=-\frac1{ax+1},$$
又积分得
$$y=-\frac1a\ln(ax+1)+C_2.$$
代入初值条件 $y|_{x=0}=0$，得 $C_2=0$，故所求特解为
$$y=-\frac1a\ln(ax+1).$$`,
      exp: String.raw`$y^{(n)}=f(x)$ 型逐次积分；缺 $y$ 令 $y'=p(x)$，缺 $x$ 令 $y'=p(y)$ 且 $y''=p\dfrac{\mathrm{d}p}{\mathrm{d}y}$。`,
      rubric: []
    },
    {
      id: 'o-ch7-5-q2-s3',
      src: 'ch7-5-q2',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列各微分方程满足所给初值条件的特解：
$y'''=\mathrm{e}^{ax},y|_{x=1}=y'|_{x=1}=y''|_{x=1}=0$
______`,
      ans: String.raw`因 $y'''=\mathrm{e}^{ax}$，并由初值条件 $x=1,y''=0$，故积分得
$$y''=\int_1^xy'''\mathrm{d}x=\int_1^x\mathrm{e}^{ax}\mathrm{d}x=\frac1a(\mathrm{e}^{ax}-\mathrm{e}^a).$$
又因 $x=1$ 时，$y'=0$，故积分得
$$y'=\int_1^xy''\mathrm{d}x=\int_1^x\frac1a(\mathrm{e}^{ax}-\mathrm{e}^a)\mathrm{d}x=\frac1a\left[\frac1a(\mathrm{e}^{ax}-\mathrm{e}^a)-\mathrm{e}^a(x-1)\right]$$
$$=\frac1{a^2}\mathrm{e}^{ax}-\frac{\mathrm{e}^a}a x+\frac{\mathrm{e}^a}a\left(1-\frac1a\right).$$
又因 $x=1$ 时，$y=0$，故再积分得
$$y=\int_1^xy'\mathrm{d}x=\int_1^x\left[\frac1{a^2}\mathrm{e}^{ax}-\frac{\mathrm{e}^a}ax+\frac{\mathrm{e}^a}a\left(1-\frac1a\right)\right]\mathrm{d}x$$
$$=\frac1{a^3}(\mathrm{e}^{ax}-\mathrm{e}^a)-\frac{\mathrm{e}^a}{2a}(x^2-1)+\frac{\mathrm{e}^a}a\left(1-\frac1a\right)(x-1)$$
$$=\frac1{a^3}\mathrm{e}^{ax}-\frac{\mathrm{e}^a}{2a}x^2+\frac{\mathrm{e}^a}{a^2}(a-1)x+\frac{\mathrm{e}^a}{2a^3}(2a-a^2-2).$$`,
      exp: String.raw`$y^{(n)}=f(x)$ 型逐次积分；缺 $y$ 令 $y'=p(x)$，缺 $x$ 令 $y'=p(y)$ 且 $y''=p\dfrac{\mathrm{d}p}{\mathrm{d}y}$。`,
      rubric: []
    },
    {
      id: 'o-ch7-5-q2-s4',
      src: 'ch7-5-q2',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列各微分方程满足所给初值条件的特解：
$y''=\mathrm{e}^{2y},y|_{x=0}=y'|_{x=0}=0$
______`,
      ans: String.raw`在原方程两端同乘以 $2y'$，得 $2y'y''=2y'\mathrm{e}^{2y}$，即 $(y'^2)'=(\mathrm{e}^{2y})'$，积分得
$$y'^2=\mathrm{e}^{2y}+C_1.$$
代入初值条件：$x=0,y=y'=0$，得 $C_1=-1$，从而有
$$y'=\pm\sqrt{\mathrm{e}^{2y}-1}.$$
分离变量后积分
$$\int\frac{\mathrm{d}y}{\sqrt{\mathrm{e}^{2y}-1}}=\pm\int\mathrm{d}x,$$
即
$$\int\frac{\mathrm{d}(\mathrm{e}^{-y})}{\sqrt{1-\mathrm{e}^{-2y}}}=\mp\int\mathrm{d}x,$$
得 $\arcsin(\mathrm{e}^{-y})=\mp x+C_2$. 代入初值条件：$x=0,y=0$，得 $C_2=\dfrac\pi2$. 于是得特解
$$\mathrm{e}^{-y}=\sin\left(\frac\pi2\mp x\right)=\cos x,$$
即 $y=-\ln\cos x=\ln\sec x$.`,
      exp: String.raw`$y^{(n)}=f(x)$ 型逐次积分；缺 $y$ 令 $y'=p(x)$，缺 $x$ 令 $y'=p(y)$ 且 $y''=p\dfrac{\mathrm{d}p}{\mathrm{d}y}$。`,
      rubric: []
    },
    {
      id: 'o-ch7-5-q2-s5',
      src: 'ch7-5-q2',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列各微分方程满足所给初值条件的特解：
$y''=3\sqrt{y},y|_{x=0}=1,y'|_{x=0}=2$
______`,
      ans: String.raw`在原方程两端同乘以 $2y'$，得 $2y'y''=6y'\sqrt y$，即 $(y'^2)'=(4y^{\frac32})'$，积分得 $y'^2=4y^{\frac32}+C_1$. 代入初值条件 $x=0,y=1,y'=2$，得 $C_1=0$，从而有 $y'=\pm2y^{\frac34}$. 并由于 $y'|_{x=0}=2$，故取 $y'=2y^{\frac34}$. 分离变量后积分 $\displaystyle\int\frac{\mathrm{d}y}{y^{\frac34}}=2\int\mathrm{d}x$ 得 $4y^{\frac14}=2x+C_2$. 代入初值条件：$x=0,y=1$，得 $C_2=4$，于是得特解
$$y=\left(\frac x2+1\right)^4.$$`,
      exp: String.raw`$y^{(n)}=f(x)$ 型逐次积分；缺 $y$ 令 $y'=p(x)$，缺 $x$ 令 $y'=p(y)$ 且 $y''=p\dfrac{\mathrm{d}p}{\mathrm{d}y}$。`,
      rubric: []
    },
    {
      id: 'o-ch7-5-q2-s6',
      src: 'ch7-5-q2',
      point: ['第7章 微分方程', '可降阶的高阶微分方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列各微分方程满足所给初值条件的特解：
$y''+(y')^2=1,y|_{x=0}=0,y'|_{x=0}=0$.
______`,
      ans: String.raw`令 $y'=p$，则 $y''=p\dfrac{\mathrm{d}p}{\mathrm{d}y}$，原方程变为 $p\dfrac{\mathrm{d}p}{\mathrm{d}y}+p^2=1$. 分离变量，得
$$\frac{p\mathrm{d}p}{1-p^2}=\mathrm{d}y.$$
由初值条件：$y=0,p=0$，积分
得
$$-\frac12\ln(1-p^2)=y,$$
即 $p=\pm\sqrt{1-\mathrm{e}^{-2y}}$. 又分离变量，得
$$\frac{\mathrm{d}y}{\sqrt{1-\mathrm{e}^{-2y}}}=\pm\mathrm{d}x.$$
由初值条件：$x=0,y=0$，积分
$$\int_0^y\frac{\mathrm{d}y}{\sqrt{1-\mathrm{e}^{-2y}}}=\pm\int_0^x\mathrm{d}x,$$
$$\int_0^y\frac{\mathrm{d}(\mathrm{e}^y)}{\sqrt{\mathrm{e}^{2y}-1}}=\pm\int_0^x\mathrm{d}x,$$
得
$$\ln(\mathrm{e}^y+\sqrt{\mathrm{e}^{2y}-1})=\pm x,$$
即
$$\mathrm{e}^y=\frac{\mathrm{e}^x+\mathrm{e}^{-x}}2,$$
或写成
$$y=\ln\frac{\mathrm{e}^x+\mathrm{e}^{-x}}2.$$`,
      exp: String.raw`$y^{(n)}=f(x)$ 型逐次积分；缺 $y$ 令 $y'=p(x)$，缺 $x$ 令 $y'=p(y)$ 且 $y''=p\dfrac{\mathrm{d}p}{\mathrm{d}y}$。`,
      rubric: []
    }
  ]
};
