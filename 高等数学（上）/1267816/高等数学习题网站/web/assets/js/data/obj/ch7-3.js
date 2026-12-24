/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch7-3',
  name: '习题7-3 齐次方程',
  questions: [
    {
      id: 'o-ch7-3-q2-s1',
      src: 'ch7-3-q2',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列齐次方程满足所给初值条件的特解：
$(y^2-3x^2)\mathrm{d}y+2xy\mathrm{d}x=0,y|_{x=0}=1$
______`,
      ans: String.raw`原方程可写成 $1-3\dfrac{x^2}{y^2}+2\dfrac xy\dfrac{\mathrm{d}x}{\mathrm{d}y}=0$. 令 $u=\dfrac xy$，即 $x=yu$，有 $\dfrac{\mathrm{d}x}{\mathrm{d}y}=u+y\dfrac{\mathrm{d}u}{\mathrm{d}y}$，则原方程成为
$$1-3u^2+2u\left(u+y\frac{\mathrm{d}u}{\mathrm{d}y}\right)=0,$$
分离变量，得
$$\frac{2u}{u^2-1}\mathrm{d}u=\frac{\mathrm{d}y}{y},$$
积分得
$$\ln|u^2-1|=\ln|y|+\ln C_1,$$
即
$$u^2-1=Cy.$$
代入 $u=\dfrac xy$ 并整理，得通解 $x^2-y^2=Cy^3$. 由初值条件 $x=0,y=1$，得 $C=-1$. 于是所求特解为
$$y^3=y^2-x^2.$$`,
      exp: String.raw`令 $u=\dfrac yx$（$y=ux$，$y'=u+xu'$）化为可分离变量方程。`,
      rubric: []
    },
    {
      id: 'o-ch7-3-q2-s2',
      src: 'ch7-3-q2',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列齐次方程满足所给初值条件的特解：
$y'=\dfrac{x}{y}+\dfrac{y}{x},y|_{x=1}=2$
______`,
      ans: String.raw`令 $u=\dfrac yx$，有 $y'=u+xu'$，则原方程成为 $u+xu'=\dfrac1u+u$. 分离变量，得
$$u\mathrm{d}u=\frac{\mathrm{d}x}{x}.$$
积分得
$$\frac12u^2=\ln|x|+C,$$
将 $u=\dfrac yx$ 代入上式并整理，得通解
$$y^2=2x^2(\ln|x|+C).$$
代入初值条件 $x=1,y=2$，解得 $C=2$. 于是所求特解为
$$y^2=2x^2(\ln x+2).$$`,
      exp: String.raw`令 $u=\dfrac yx$（$y=ux$，$y'=u+xu'$）化为可分离变量方程。`,
      rubric: []
    },
    {
      id: 'o-ch7-3-q2-s3',
      src: 'ch7-3-q2',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列齐次方程满足所给初值条件的特解：
$(x^2+2xy-y^2)\mathrm{d}x+(y^2+2xy-x^2)\mathrm{d}y=0,y|_{x=1}=1$.
______`,
      ans: String.raw`将原方程写成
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
      rubric: []
    },
    {
      id: 'o-ch7-3-q4-s1',
      src: 'ch7-3-q4',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`化下列方程为齐次方程，并求出通解：
$(2x-5y+3)\mathrm{d}x-(2x+4y-6)\mathrm{d}y=0$
______`,
      ans: String.raw`令 $x=X+h,y=Y+k$，则 $\mathrm{d}x=\mathrm{d}X,\mathrm{d}y=\mathrm{d}Y$，且原方程成为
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
$$(2x+y-3)^2(4y-x-3)=C.$$`,
      exp: String.raw`由面积条件列齐次型方程；对含常数项的方程用平移代换消去常数项后化为齐次。`,
      rubric: []
    },
    {
      id: 'o-ch7-3-q4-s2',
      src: 'ch7-3-q4',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`化下列方程为齐次方程，并求出通解：
$(x-y-1)\mathrm{d}x+(4y+x-1)\mathrm{d}y=0$
______`,
      ans: String.raw`将原方程写成
$$\frac{\mathrm{d}y}{\mathrm{d}x}=\frac{-x+y+1}{4y+x-1}=\frac{y-(x-1)}{4y+(x-1)},$$
令 $X=x-1,Y=y$，则 $\mathrm{d}y=\mathrm{d}Y,\mathrm{d}x=\mathrm{d}X$，且原方程化为
$$\frac{\mathrm{d}Y}{\mathrm{d}X}=\frac{Y-X}{4Y+X}=\frac{Y/X-1}{4Y/X+1}.$$
又令 $u=\dfrac YX$，有 $\dfrac{\mathrm{d}Y}{\mathrm{d}X}=u+X\dfrac{\mathrm{d}u}{\mathrm{d}X}$，则原方程成为
$$\frac{4u+1}{4u^2+1}\mathrm{d}u+\frac1X\mathrm{d}X=0.$$
积分
$$\int\left(\frac{4u}{4u^2+1}+\frac1{4u^2+1}\right)\mathrm{d}u+\int\frac{\mathrm{d}X}{X}$$
$$=\frac12\ln(4u^2+1)+\frac12\arctan(2u)+\ln|X|=C_1,$$
即 $\ln\left[X^2(4u^2+1)\right]+\arctan(2u)=C\ (C=2C_1)$. 将 $u=\dfrac YX=\dfrac y{x-1}$ 代入上式，得原方程的通解
$$\ln\left[4y^2+(x-1)^2\right]+\arctan\frac{2y}{x-1}=C.$$`,
      exp: String.raw`由面积条件列齐次型方程；对含常数项的方程用平移代换消去常数项后化为齐次。`,
      rubric: []
    },
    {
      id: 'o-ch7-3-q4-s3',
      src: 'ch7-3-q4',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`化下列方程为齐次方程，并求出通解：
$(3y-7x+7)\mathrm{d}x+(7y-3x+3)\mathrm{d}y=0$
______`,
      ans: String.raw`令 $x=X+h,y=Y+k$，则 $\mathrm{d}x=\mathrm{d}X,\mathrm{d}y=\mathrm{d}Y$，且原方程成为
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
$$(y-x+1)^2(y+x-1)^5=C.$$`,
      exp: String.raw`由面积条件列齐次型方程；对含常数项的方程用平移代换消去常数项后化为齐次。`,
      rubric: []
    },
    {
      id: 'o-ch7-3-q4-s4',
      src: 'ch7-3-q4',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`化下列方程为齐次方程，并求出通解：
$(x+y)\mathrm{d}x+(3x+3y-4)\mathrm{d}y=0$.
______`,
      ans: String.raw`将原方程写成 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{x+y}{4-3(x+y)}$（该方程属于 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=f(ax+by+c)$ 类型，解此类方程，一般可令 $u=ax+by+c$）. 令 $u=x+y$，则 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\mathrm{d}u}{\mathrm{d}x}-1$，且原方程成为
$$\frac{\mathrm{d}u}{\mathrm{d}x}-1=\frac u{4-3u},$$
即
$$\frac{3u-4}{u-2}\mathrm{d}u=2\mathrm{d}x.$$
积分得 $3u+2\ln|u-2|=2x+C$. 将 $u=x+y$ 代入上式，得原方程的通解
$$x+3y+2\ln|x+y-2|=C.$$`,
      exp: String.raw`由面积条件列齐次型方程；对含常数项的方程用平移代换消去常数项后化为齐次。`,
      rubric: []
    }
  ]
};
