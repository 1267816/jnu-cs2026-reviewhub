/* 高等数学第7章 习题7-3 齐次方程。（4题）。 */
export default {
  id: 'ch7-3',
  name: '习题7-3 齐次方程',
  questions: [
    {
      id: 'ch7-3-q1',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列齐次方程的通解：
(1)$xy'-y-\sqrt{y^2-x^2}=0$；　　　　（2）$x\dfrac{\mathrm{d}y}{\mathrm{d}x}=y\ln\dfrac{y}{x}$；
(3)$(x^2+y^2)\mathrm{d}x-xy\mathrm{d}y=0$；　　　　（4）$(x^3+y^3)\mathrm{d}x-3xy^2\mathrm{d}y=0$；
(5)$\left(2x\sin\dfrac{y}{x}+3y\cos\dfrac{y}{x}\right)\mathrm{d}x-3x\cos\dfrac{y}{x}\mathrm{d}y=0$；
(6)$(1+2\mathrm{e}^{x/y})\mathrm{d}x+2\mathrm{e}^{x/y}\left(1-\dfrac{x}{y}\right)\mathrm{d}y=0$.`,
      ans: String.raw`(1) 当 $x>0$ 时，可将原方程写成 $y'=\dfrac yx+\sqrt{\left(\dfrac yx\right)^2-1}$，令 $u=\dfrac yx$，即 $y=xu$，有 $y'=u+xu'$，则原方程成为 $u+xu'=u+\sqrt{u^2-1}$，分离变量，得
$$\frac{\mathrm{d}u}{\sqrt{u^2-1}}=\frac{\mathrm{d}x}{x},$$
积分得
$$\ln|u+\sqrt{u^2-1}|=\ln|x|+\ln C_1,$$
即
$$u+\sqrt{u^2-1}=Cx\ (C=\pm C_1).$$
将 $u=\dfrac yx$ 代入上式并整理，得方程在 $(0,+\infty)$ 内的通解
$$y+\sqrt{y^2-x^2}=Cx^2.$$
当 $x<0$ 时，原方程可写作 $y'=\dfrac yx-\sqrt{\left(\dfrac yx\right)^2-1}$，令 $u=\dfrac yx$，可变形为
$$\frac{\mathrm{d}u}{\sqrt{u^2-1}}=-\frac{\mathrm{d}x}{x},$$
积分得
$$\ln|u+\sqrt{u^2-1}|=\ln C_1-\ln|x|,$$
即 $u+\sqrt{u^2-1}=\dfrac Cx\ (C=\pm C_1)$
将 $u=\dfrac yx$ 代入上式并整理，得方程在 $(-\infty,0)$ 内的通解 $y-\sqrt{y^2-x^2}=C$.
(2) 原方程可表示成 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac yx\ln\dfrac yx$，令 $u=\dfrac yx$，即 $y=xu$，有 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=u+x\dfrac{\mathrm{d}u}{\mathrm{d}x}$，则原方程成为 $u+x\dfrac{\mathrm{d}u}{\mathrm{d}x}=u\ln u$，分离变量，得
$$\frac{\mathrm{d}u}{u(\ln u-1)}=\frac{\mathrm{d}x}{x},$$
积分得
$$\ln|\ln u-1|=\ln|x|+\ln C_1,$$
即
$$\ln u-1=\pm C_1x.$$
将 $u=\dfrac yx$ 代入上式，得
$$\ln\frac yx=\pm C_1x+1.$$
故通解为
$$\ln\frac yx=Cx+1.$$
(3) 原方程可表示为 $\left(\dfrac xy+\dfrac yx\right)\mathrm{d}x-\mathrm{d}y=0$. 令 $u=\dfrac yx$，即 $y=xu$，有 $\mathrm{d}y=u\mathrm{d}x+x\mathrm{d}u$，则原方程成为
$$\left(\frac1u+u\right)\mathrm{d}x-(u\mathrm{d}x+x\mathrm{d}u)=0,$$
即 $u\mathrm{d}u=\dfrac{\mathrm{d}x}{x}$，积分得
$$\frac{u^2}{2}=\ln|x|+C_1.$$
将 $u=\dfrac yx$ 代入上式并整理，得通解
$$y^2=x^2(2\ln|x|+C).$$
(4) 原方程可写成 $\dfrac13\left(\dfrac{x^2}{y^2}+\dfrac yx\right)\mathrm{d}x-\mathrm{d}y=0$. 令 $u=\dfrac yx$，即 $y=xu$，有 $\mathrm{d}y=u\mathrm{d}x+x\mathrm{d}u$，则原方程成为 $\dfrac13\left(\dfrac1{u^2}+u\right)\mathrm{d}x-(u\mathrm{d}x+x\mathrm{d}u)=0$. 分离变量，得
$$\frac{3u^2}{1-2u^3}\mathrm{d}u=\frac1x\mathrm{d}x,$$
积分得
$$-\frac12\ln|1-2u^3|=\ln|x|+\ln C_1,$$
即
$$1-2u^3=\pm\frac1{C_1^2x^2}.$$
将 $u=\dfrac yx$ 代入上式并整理，得通解
$$x^3-2y^3=Cx.$$
(5) 原方程可写成 $\dfrac23\tan\dfrac yx+\dfrac yx-\dfrac{\mathrm{d}y}{\mathrm{d}x}=0$. 令 $u=\dfrac yx$，即 $y=xu$，有 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=u+x\dfrac{\mathrm{d}u}{\mathrm{d}x}$，则原方程成为 $\dfrac23\tan u+u-\left(u+x\dfrac{\mathrm{d}u}{\mathrm{d}x}\right)=0$. 分离变量，得
$$\frac32\frac{\mathrm{d}u}{\tan u}=\frac{\mathrm{d}x}{x},$$
积分得
$$\frac32\ln|\sin u|=\ln|x|+\ln C_1,$$
即
$$\sin^3u=\pm C_1x^2.$$
将 $u=\dfrac yx$ 代入上式，得通解 $\sin^3\dfrac yx=Cx^2$.
(6) 原方程可写成 $\dfrac{\mathrm{d}x}{\mathrm{d}y}(1+2\mathrm{e}^{\frac xy})+2\mathrm{e}^{\frac xy}\left(1-\dfrac xy\right)=0$. 令 $u=\dfrac xy$，即 $x=yu$，有 $\dfrac{\mathrm{d}x}{\mathrm{d}y}=u+y\dfrac{\mathrm{d}u}{\mathrm{d}y}$，则原方程成为
$$\left(u+y\frac{\mathrm{d}u}{\mathrm{d}y}\right)(1+2\mathrm{e}^u)+2\mathrm{e}^u(1-u)=0,$$
整理并分离变量，得
$$\frac{1+2\mathrm{e}^u}{u+2\mathrm{e}^u}\mathrm{d}u+\frac{\mathrm{d}y}{y}=0,$$
即
$$\frac{\mathrm{d}(u+2\mathrm{e}^u)}{u+2\mathrm{e}^u}+\frac{\mathrm{d}y}{y}=0.$$
积分得
$$\ln|u+2\mathrm{e}^u|+\ln|y|=\ln C_1,$$
即
$$y(u+2\mathrm{e}^u)=\pm C_1.$$
将 $u=\dfrac xy$ 代入上式，得通解 $x+2y\mathrm{e}^{\frac xy}=C$.`,
      exp: String.raw`令 $u=\dfrac yx$（$y=ux$，$y'=u+xu'$）化为可分离变量方程。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 2},
        {text: String.raw`第(2)小题正确`, score: 2},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2},
        {text: String.raw`第(5)小题正确`, score: 1},
        {text: String.raw`第(6)小题正确`, score: 1}
      ]
    },
    {
      id: 'ch7-3-q2',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列齐次方程满足所给初值条件的特解：
(1)$(y^2-3x^2)\mathrm{d}y+2xy\mathrm{d}x=0,y|_{x=0}=1$；
(2)$y'=\dfrac{x}{y}+\dfrac{y}{x},y|_{x=1}=2$；
(3)$(x^2+2xy-y^2)\mathrm{d}x+(y^2+2xy-x^2)\mathrm{d}y=0,y|_{x=1}=1$.`,
      ans: String.raw`(1) 原方程可写成 $1-3\dfrac{x^2}{y^2}+2\dfrac xy\dfrac{\mathrm{d}x}{\mathrm{d}y}=0$. 令 $u=\dfrac xy$，即 $x=yu$，有 $\dfrac{\mathrm{d}x}{\mathrm{d}y}=u+y\dfrac{\mathrm{d}u}{\mathrm{d}y}$，则原方程成为
$$1-3u^2+2u\left(u+y\frac{\mathrm{d}u}{\mathrm{d}y}\right)=0,$$
分离变量，得
$$\frac{2u}{u^2-1}\mathrm{d}u=\frac{\mathrm{d}y}{y},$$
积分得
$$\ln|u^2-1|=\ln|y|+\ln C_1,$$
即
$$u^2-1=Cy.$$
代入 $u=\dfrac xy$ 并整理，得通解 $x^2-y^2=Cy^3$. 由初值条件 $x=0,y=1$，得 $C=-1$. 于是所求特解为
$$y^3=y^2-x^2.$$
(2) 令 $u=\dfrac yx$，有 $y'=u+xu'$，则原方程成为 $u+xu'=\dfrac1u+u$. 分离变量，得
$$u\mathrm{d}u=\frac{\mathrm{d}x}{x}.$$
积分得
$$\frac12u^2=\ln|x|+C,$$
将 $u=\dfrac yx$ 代入上式并整理，得通解
$$y^2=2x^2(\ln|x|+C).$$
代入初值条件 $x=1,y=2$，解得 $C=2$. 于是所求特解为
$$y^2=2x^2(\ln x+2).$$
(3) 将原方程写成
$$\frac{\mathrm{d}y}{\mathrm{d}x}+\frac{1+2\frac yx-\left(\frac yx\right)^2}{\left(\frac yx\right)^2+2\frac yx-1}=0,$$
令 $u=\dfrac yx$，有 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=u+x\dfrac{\mathrm{d}u}{\mathrm{d}x}$，则原方程成为
$$u+x\frac{\mathrm{d}u}{\mathrm{d}x}+\frac{1+2u-u^2}{u^2+2u-1}=0,$$
整理并分离变量，得
$$\frac{1-2u-u^2}{u^3+u^2+u+1}\mathrm{d}u=\frac{\mathrm{d}x}{x}.$$
积分得
$$\int\frac{1-2u-u^2}{u^3+u^2+u+1}\mathrm{d}u=\int\frac{1-2u-u^2}{(u+1)(u^2+1)}\mathrm{d}u=\int\left(\frac1{u+1}-\frac{2u}{u^2+1}\right)\mathrm{d}u$$
$$=\ln\frac{|u+1|}{u^2+1}=\ln|x|+\ln C,$$
故
$$\frac{u+1}{u^2+1}=Cx.$$
代入 $u=\dfrac yx$ 并整理，得通解 $\dfrac{y+x}{y^2+x^2}=C$. 以初值条件 $x=1,y=1$ 定出 $C=1$. 故所求特解为
$$\frac{x+y}{x^2+y^2}=1.$$`,
      exp: String.raw`令 $u=\dfrac yx$（$y=ux$，$y'=u+xu'$）化为可分离变量方程。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 4},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 3}
      ]
    },
    {
      id: 'ch7-3-q3',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 8,
      q: String.raw`设有联结 $O(0,0)$ 和 $A(1,1)$ 的一段向上凸的曲线弧 $\overset{\frown}{OA}$，对于 $\overset{\frown}{OA}$ 上任一点 $P(x,y)$，曲线弧 $\overset{\frown}{OP}$ 与直线段 $\overline{OP}$ 所围图形的面积为 $x^2$，求曲线弧 $\overset{\frown}{OA}$ 的方程.`,
      ans: String.raw`设曲线弧的方程为 $y=y(x)$. 依题意，有
$$\int_0^xy(x)\mathrm{d}x-\frac12xy(x)=x^2.$$
上式两端对 $x$ 求导，
$$y(x)-\frac12y(x)-\frac12xy'(x)=2x,$$
即得微分方程
$$y'=\frac yx-4.$$
令 $u=\dfrac yx$，有 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=u+x\dfrac{\mathrm{d}u}{\mathrm{d}x}$，则微分方程成为
$$\frac{\mathrm{d}u}{\mathrm{d}x}=-\frac4x.$$
积分得
$$u=-4\ln x+C.$$
因 $u=\dfrac yx$，故有
$$y=x(-4\ln x+C).$$
又因曲线过点 $A(1,1)$，故 $1=C$. 于是得曲线弧的方程
$$y=x(1-4\ln x).$$`,
      exp: String.raw`由面积条件列齐次型方程；对含常数项的方程用平移代换消去常数项后化为齐次。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch7-3-q4',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 10,
      q: String.raw`化下列方程为齐次方程，并求出通解：
(1)$(2x-5y+3)\mathrm{d}x-(2x+4y-6)\mathrm{d}y=0$；
(2)$(x-y-1)\mathrm{d}x+(4y+x-1)\mathrm{d}y=0$；
(3)$(3y-7x+7)\mathrm{d}x+(7y-3x+3)\mathrm{d}y=0$；
(4)$(x+y)\mathrm{d}x+(3x+3y-4)\mathrm{d}y=0$.`,
      ans: String.raw`(1) 令 $x=X+h,y=Y+k$，则 $\mathrm{d}x=\mathrm{d}X,\mathrm{d}y=\mathrm{d}Y$，且原方程成为
$$(2X-5Y+2h-5k+3)\mathrm{d}X-(2X+4Y+2h+4k-6)\mathrm{d}Y=0.$$
令
$$\begin{cases}2h-5k+3=0,\\2h+4k-6=0,\end{cases}$$
解此方程组得 $h=1,k=1$. 故在变换 $x=X+1,y=Y+1$ 下原方程化为 $(2X-5Y)\mathrm{d}X-(2X+4Y)\mathrm{d}Y=0$，即
$$\frac{\mathrm{d}Y}{\mathrm{d}X}=\frac{2X-5Y}{2X+4Y}=\frac{2-5\frac YX}{2+4\frac YX}.$$
又令 $u=\dfrac YX$，有 $\dfrac{\mathrm{d}Y}{\mathrm{d}X}=u+X\dfrac{\mathrm{d}u}{\mathrm{d}X}$，则原方程成为
$$u+X\frac{\mathrm{d}u}{\mathrm{d}X}=\frac{2-5u}{2+4u},$$
即
$$\frac{4u+2}{4u^2+7u-2}\mathrm{d}u=-\frac1X\mathrm{d}X.$$
积分
$$\int\frac{4u+2}{4u^2+7u-2}\mathrm{d}u=\int\left(\frac23\cdot\frac1{u+2}+\frac43\cdot\frac1{4u-1}\right)\mathrm{d}u$$
$$=\frac23\ln|u+2|+\frac13\ln|4u-1|$$
$$=\frac13\ln|(u+2)^2(4u-1)|$$
$$=-\ln|X|+\ln C_1,$$
得
$$\ln|(u+2)^2(4u-1)|=-\ln|X|+\ln C_2\ (C_2=C_1^3),$$
即
$$(u+2)^2(4u-1)X^3=\pm C_2.$$
因 $u=\dfrac YX$，故上式成为
$$(2X+Y)^2(4Y-X)=\pm C_2.$$
代入 $X=x-1,Y=y-1$，得原方程的通解
$$(2x+y-3)^2(4y-x-3)=C.$$
(2) 将原方程写成
$$\frac{\mathrm{d}y}{\mathrm{d}x}=\frac{-x+y+1}{4y+x-1}=\frac{y-(x-1)}{4y+(x-1)},$$
令 $X=x-1,Y=y$，则 $\mathrm{d}y=\mathrm{d}Y,\mathrm{d}x=\mathrm{d}X$，且原方程化为
$$\frac{\mathrm{d}Y}{\mathrm{d}X}=\frac{Y-X}{4Y+X}=\frac{Y/X-1}{4Y/X+1}.$$
又令 $u=\dfrac YX$，有 $\dfrac{\mathrm{d}Y}{\mathrm{d}X}=u+X\dfrac{\mathrm{d}u}{\mathrm{d}X}$，则原方程成为
$$\frac{4u+1}{4u^2+1}\mathrm{d}u+\frac1X\mathrm{d}X=0.$$
积分
$$\int\left(\frac{4u}{4u^2+1}+\frac1{4u^2+1}\right)\mathrm{d}u+\int\frac{\mathrm{d}X}{X}$$
$$=\frac12\ln(4u^2+1)+\frac12\arctan(2u)+\ln|X|=C_1,$$
即 $\ln\left[X^2(4u^2+1)\right]+\arctan(2u)=C\ (C=2C_1)$. 将 $u=\dfrac YX=\dfrac y{x-1}$ 代入上式，得原方程的通解
$$\ln\left[4y^2+(x-1)^2\right]+\arctan\frac{2y}{x-1}=C.$$
(3) 令 $x=X+h,y=Y+k$，则 $\mathrm{d}x=\mathrm{d}X,\mathrm{d}y=\mathrm{d}Y$，且原方程成为
$$(3Y-7X+3h-7k+7)\mathrm{d}X+(7Y-3X+7h-3k+3)\mathrm{d}Y=0.$$
令
$$\begin{cases}3k-7h+7=0,\\7k-3h+3=0,\end{cases}$$
解此方程组，得 $h=1,k=0$. 故在变换 $x=X+1,y=Y$ 下，原方程化为 $(3Y-7X)\mathrm{d}X+(7Y-3X)\mathrm{d}Y=0$，即
$$\frac{\mathrm{d}Y}{\mathrm{d}X}=\frac{7X-3Y}{7Y-3X}=\frac{7-3Y/X}{7Y/X-3}.$$
又令 $u=\dfrac YX$，有 $\dfrac{\mathrm{d}Y}{\mathrm{d}X}=u+X\dfrac{\mathrm{d}u}{\mathrm{d}X}$，则原方程成为
$$u+X\frac{\mathrm{d}u}{\mathrm{d}X}=\frac{7-3u}{7u-3},$$
即
$$\frac{7u-3}{u^2-1}\mathrm{d}u=-7\frac{\mathrm{d}X}{X},$$
积分
$$\int\left(\frac2{u-1}+\frac5{u+1}\right)\mathrm{d}u=-7\int\frac{\mathrm{d}X}{X}$$
得
$$2\ln|u-1|+5\ln|u+1|=-7\ln|X|+\ln C_1.$$
即 $X^7(u-1)^2(u+1)^5=\pm C_1$. 将 $u=\dfrac YX=\dfrac y{x-1}$ 代入上式，得原方程的通解
$$(y-x+1)^2(y+x-1)^5=C.$$
(4) 将原方程写成 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{x+y}{4-3(x+y)}$（该方程属于 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=f(ax+by+c)$ 类型，解此类方程，一般可令 $u=ax+by+c$）. 令 $u=x+y$，则 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\mathrm{d}u}{\mathrm{d}x}-1$，且原方程成为
$$\frac{\mathrm{d}u}{\mathrm{d}x}-1=\frac u{4-3u},$$
即
$$\frac{3u-4}{u-2}\mathrm{d}u=2\mathrm{d}x.$$
积分得 $3u+2\ln|u-2|=2x+C$. 将 $u=x+y$ 代入上式，得原方程的通解
$$x+3y+2\ln|x+y-2|=C.$$`,
      exp: String.raw`由面积条件列齐次型方程；对含常数项的方程用平移代换消去常数项后化为齐次。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 3},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2}
      ]
    }
  ]
};
