/* 高等数学第7章 总习题七。（12题）。 */
export default {
  id: 'ch7-11',
  name: '总习题七',
  questions: [
    {
      id: 'ch7-11-q1',
      point: ['第7章 微分方程', '微分方程的基本概念（填空）'],
      type: 'calc',
      score: 10,
      q: String.raw`填空：
(1) $xy'''+2x^2y'^2+x^3y=x^4+1$ 是____阶微分方程；
(2) 一阶线性微分方程 $y'+P(x)y=Q(x)$ 的通解为________.
(3) 与积分方程 $y=\displaystyle\int_{x_0}^{x}f(x,y)\mathrm{d}x$ 等价的微分方程初值问题是________________.
(4) 已知 $y=1,y=x,y=x^2$ 是某二阶非齐次线性微分方程的三个解，则该方程的通解为________________.`,
      ans: String.raw`(1) 3.
(2) $y=\mathrm{e}^{-\int P(x)\mathrm{d}x}\left(\int Q(x)\mathrm{e}^{\int P(x)\mathrm{d}x}\mathrm{d}x+C\right)$.
(3) $y'=f(x,y),y|_{x=x_0}=0$.
注　1° 方程 $y=\displaystyle\int_{x_0}^x f(x,y)\mathrm{d}x$ 的积分上限 $x$ 是积分方程的变量，它是与 $y$ 相对应的；而积分表达式中 $f(x,y)\mathrm{d}x$ 中的 $x$ 是积分变量，不能将它与积分上限相混淆，故积分方程应理解为 $y=\displaystyle\int_{x_0}^x f(t,y)\mathrm{d}t$.
2° 由于积分方程 $y=\displaystyle\int_{x_0}^x f(t,y)\mathrm{d}t$ 确定了隐函数 $y=y(x)$，因此积分方程中的 $y$ 取 $y=y(x)$ 后，有恒等式
$$y(x)=\int_{x_0}^x f[t,y(t)]\mathrm{d}t.$$
于是上式两端对 $x$ 求导，就得 $y'(x)=f[x,y(x)]$，即 $y'=f(x,y)$. 显然，当 $x=x_0$ 时，$y=\displaystyle\int_{x_0}^{x_0} f(x,y)\mathrm{d}x=0$，即 $y|_{x=x_0}=0$.
(4) $y=C_1(x-1)+C_2(x^2-1)+1$.
因为由叠加原理知 $x-1$ 与 $x^2-1$ 是非齐次方程对应的齐次方程的解，且它们是线性无关的，于是根据线性方程通解结构得出以上结论.`,
      exp: String.raw`阶为最高阶导数的阶数；通解中独立任意常数的个数等于阶数；初值问题与积分方程可求导转化。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 3},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch7-11-q2',
      point: ['第7章 微分方程', '线性方程解的结构（选择）'],
      type: 'calc',
      score: 10,
      q: String.raw`以下两题中给出了四个结论，从中选出一个正确的结论：
(1) 设非齐次线性微分方程 $y'+P(x)y=Q(x)$ 有两个不同的解：$y_1(x)$ 与 $y_2(x)$，$C$ 为任意
常数，则该方程的通解是（　　）；
(A) $C[y_1(x)-y_2(x)]$　　　　(B) $y_1(x)+C[y_1(x)-y_2(x)]$
(C) $C[y_1(x)+y_2(x)]$　　　　(D) $y_1(x)+C[y_1(x)+y_2(x)]$
(2) 具有特解 $y_1=\mathrm{e}^{-x},y_2=2x\mathrm{e}^{-x},y_3=3\mathrm{e}^x$ 的三阶常系数齐次线性微分方程是（　　）.
(A) $y'''-y''-y'+y=0$　　　　(B) $y'''+y''-y'-y=0$
(C) $y'''-6y''+11y'-6y=0$　　　　(D) $y'''-2y''-y'+2y=0$`,
      ans: String.raw`(1) $y_1(x)-y_2(x)$ 是对应的齐次方程 $y'+P(x)y=0$ 的非零解，所以 $C[y_1(x)-y_2(x)]$ 是齐次方程的通解；由非齐次线性方程解的结构知 $y_1(x)+C[y_1(x)-y_2(x)]$ 是原方程的通解. 故选(B).
(2) 由题设知 $r=-1$（二重）与 $r=1$ 是所求方程特征方程的根，故特征方程为
$$(r+1)^2(r-1)=r^3+r^2-r-1=0,$$
对应的三阶常系数齐次线性微分方程为 $y'''+y''-y'-y=0$. 故选(B).`,
      exp: String.raw`利用非齐次解与齐次解的关系：两解之差为齐次解，非齐次通解为特解加齐次通解。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch7-11-q3',
      point: ['第7章 微分方程', '由通解求微分方程'],
      type: 'calc',
      score: 10,
      q: String.raw`求以下各式所表示的函数为通解的微分方程：
(1) $(x+C)^2+y^2=1$（其中 $C$ 为任意常数）；
(2) $y=C_1\mathrm{e}^x+C_2\mathrm{e}^{2x}$（其中 $C_1,C_2$ 为任意常数）.`,
      ans: String.raw`(1) 将 $(x+C)^2+y^2=1$ 两端关于 $x$ 求导，得
$$x+C+yy'=0,$$
即有
$$C=-x-yy',$$
将其代入 $(x+C)^2+y^2=1$ 中，得
$$y^2(1+y'^2)=1.$$
(2) 将 $y=C_1\mathrm{e}^x+C_2\mathrm{e}^{2x}$ 关于 $x$ 求二次导数，得
$$\begin{cases}y'=C_1\mathrm{e}^x+2C_2\mathrm{e}^{2x},\\ y''=C_1\mathrm{e}^x+4C_2\mathrm{e}^{2x}.\end{cases}$$
把以上两式看成是以 $C_1$ 与 $C_2$ 为未知量的线性方程组，解得
$$C_1=(2y'-y'')\mathrm{e}^{-x},\quad C_2=\frac12(y''-y')\mathrm{e}^{-2x},$$
代入 $y=C_1\mathrm{e}^x+C_2\mathrm{e}^{2x}$ 中，得
$$y=(2y'-y'')+\frac12(y''-y'),$$
即 $y''-3y'+2y=0$.`,
      exp: String.raw`对通解求导消去任意常数，得到相应阶数的微分方程。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch7-11-q4',
      point: ['第7章 微分方程', '一阶微分方程综合'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列微分方程的通解：
(1) $xy'+y=2\sqrt{xy}$；　　　　(2) $xy'\ln x+y=ax(\ln x+1)$；
(3) $\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{y}{2(\ln y-x)}$；　　　　*(4) $\dfrac{\mathrm{d}y}{\mathrm{d}x}+xy-x^3y^3=0$；
(5) $y''+y'^2+1=0$；　　　　(6) $yy''-y'^2-1=0$；
(7) $y''+2y'+5y=\sin 2x$；　　　　(8) $y'''+y''-2y'=x(\mathrm{e}^x+4)$；
*(9) $(y^4-3x^2)\mathrm{d}y+xy\mathrm{d}x=0$；　　　　(10) $y'+x=\sqrt{x^2+y}$.`,
      ans: String.raw`(1) 将方程化为 $y'+\dfrac yx=2\sqrt{\dfrac yx}$，并令 $\dfrac yx=u$，则方程成为
$$xu'=2\sqrt u-2u.$$
分离变量后有
$$\frac{\mathrm{d}u}{2\sqrt u(1-\sqrt u)}=\frac{\mathrm{d}x}{x},$$
积分得
$$\ln|1-\sqrt u|=-\ln|x|+\ln C_1,$$
即 $x(1-\sqrt u)=C$，代入 $u=\dfrac yx$，得原方程的通解 $x-\sqrt{xy}=C$.
(2) 原方程可化为 $y'+\dfrac1{x\ln x}y=a\left(1+\dfrac1{\ln x}\right)$，由一阶线性方程的通解公式，得
$$y=\mathrm{e}^{-\int\frac{\mathrm{d}x}{x\ln x}}\left[\int a\left(1+\frac1{\ln x}\right)\mathrm{e}^{\int\frac{\mathrm{d}x}{x\ln x}}\mathrm{d}x+C\right]$$
$$=\frac1{\ln x}\left[\int a(\ln x+1)\mathrm{d}x+C\right]=\frac1{\ln x}(ax\ln x+C)$$
$$=ax+\frac C{\ln x}.$$
故方程的通解为 $y=ax+\dfrac C{\ln x}$.
(3) 原方程可表示成 $\dfrac{\mathrm{d}x}{\mathrm{d}y}+\dfrac2y x=\dfrac{2\ln y}{y}$，由一阶线性方程的通解公式，得
$$x=\mathrm{e}^{-\int\frac2y\mathrm{d}y}\left(\int\frac{2\ln y}{y}\mathrm{e}^{\int\frac2y\mathrm{d}y}\mathrm{d}y+C\right)$$
$$=\frac1{y^2}\left(\int2y\ln y\mathrm{d}y+C\right)=\frac1{y^2}\left(y^2\ln y-\frac12y^2+C\right)$$
$$=\ln y-\frac12+\frac C{y^2}.$$
故方程的通解为 $x=\dfrac C{y^2}+\ln y-\dfrac12$.
*(4) 原方程为伯努利方程 $y'+xy=x^3y^3$. 该方程两端同除以 $y^3$ 后成为
$$\frac{y'}{y^3}+x\frac1{y^2}=x^3.$$
令 $\dfrac1{y^2}=z$，则 $-2\dfrac{y'}{y^3}=z'$，且原方程化为
$$z'-2xz=-2x^3.$$
得
$$z=\mathrm{e}^{\int2x\mathrm{d}x}\left(\int-2x^3\mathrm{e}^{-\int2x\mathrm{d}x}\mathrm{d}x+C\right)=\mathrm{e}^{x^2}\left(-2\int x^3\mathrm{e}^{-x^2}\mathrm{d}x+C\right)$$
$$=\mathrm{e}^{x^2}\left(x^2\mathrm{e}^{-x^2}+\mathrm{e}^{-x^2}+C\right)=x^2+1+C\mathrm{e}^{x^2}.$$
代入 $z=\dfrac1{y^2}$，即得原方程的通解
$$\frac1{y^2}=C\mathrm{e}^{x^2}+x^2+1.$$
(5) 令 $y'=p$，则 $y''=p'$ 且方程成为
$$p'+p^2+1=0.$$
分离变量并积分
$$\int\frac{\mathrm{d}p}{1+p^2}=-\int\mathrm{d}x,$$
得 $\arctan p=-x+C_1$，即
$$y'=p=\tan(-x+C_1),$$
于是得通解
$$y=\int-\tan(x-C_1)\mathrm{d}x$$
$$=\ln|\cos(x-C_1)|+C_2,$$
或写成 $y=\ln|\cos(x+C_1)|+C_2$.
(6) 此方程不显含 $x$，令 $y'=p$，则 $y''=p\dfrac{\mathrm{d}p}{\mathrm{d}y}$，且原方程化为
$$yp\frac{\mathrm{d}p}{\mathrm{d}y}-p^2-1=0.$$
分离变量
$$\frac{p\mathrm{d}p}{p^2+1}=\frac{\mathrm{d}y}{y},$$
积分得
$$\frac12\ln(p^2+1)=\ln y+\ln C_1,$$
即 $p^2+1=(C_1y)^2$，故 $p=\pm\sqrt{(C_1y)^2-1}$. 取 $y'=\sqrt{(C_1y)^2-1}$，分离变量并积分
$$x=\int\mathrm{d}x=\int\frac{\mathrm{d}y}{\sqrt{(C_1y)^2-1}}=\frac1{C_1}\int\frac{\mathrm{d}(C_1y)}{\sqrt{(C_1y)^2-1}}$$
$$=\frac1{C_1}\{\ln[C_1y+\sqrt{(C_1y)^2-1}]-C_2\},$$
即 $C_1y=\dfrac{\mathrm{e}^{C_1x+C_2}+\mathrm{e}^{-(C_1x+C_2)}}2$.
对于 $y'=-\sqrt{(C_1y)^2-1}$，可得相同的结果，故原方程的通解为
$$y=\frac1{2C_1}(\mathrm{e}^{C_1x+C_2}+\mathrm{e}^{-C_1x-C_2}).$$
(7) 原方程对应的齐次方程的特征方程为 $r^2+2r+5=0$，有根 $r_{1,2}=-1\pm2\mathrm{i}$，故对应齐次方程的通解为 $Y=\mathrm{e}^{-x}(C_1\cos 2x+C_2\sin 2x)$.
因 $f(x)=\sin 2x,\lambda+\mathrm{i}\omega=2\mathrm{i}$ 不是特征方程的根，故令 $y^*=A\cos 2x+B\sin 2x$ 是原方程的特解. 将 $y^*$ 代入原方程，可得
$$(A+4B)\cos 2x+(B-4A)\sin 2x=\sin 2x.$$
比较系数，得 $\begin{cases}A+4B=0,\\ B-4A=1,\end{cases}$ 即 $A=-\dfrac4{17},B=\dfrac1{17}$，故原方程的通解
$y^*=-\dfrac4{17}\cos 2x+\dfrac1{17}\sin 2x$.
故原方程的通解为
$$y=\mathrm{e}^{-x}(C_1\cos 2x+C_2\sin 2x)-\frac4{17}\cos 2x+\frac1{17}\sin 2x.$$
(8) 原方程对应的齐次方程的特征方程为 $r^3+r^2-2r=0$，有根 $r_1=0,r_2=1,r_3=-2$，故对应齐次方程的通解为 $Y=C_1+C_2\mathrm{e}^x+C_3\mathrm{e}^{-2x}$.
对于方程
$$y'''+y''-2y'=x\mathrm{e}^x,$$
因 $f_1(x)=x\mathrm{e}^x$，其中 $\lambda=1$ 是特征方程的(单)根，故令 $y_1^*=x(A_1x+B_1)\mathrm{e}^x$，代入①中并消去 $\mathrm{e}^x$，得 $6A_1x+8A_1+3B_1=x$，比较系数得
$$\begin{cases}6A_1=1,\\ 8A_1+3B_1=0,\end{cases}$$
即 $A_1=\dfrac16,B_1=-\dfrac49$. 于是 $y_1^*=\left(\dfrac16x^2-\dfrac49x\right)\mathrm{e}^x$.
对于方程
$$y'''+y''-2y'=4x,$$
因 $f_2(x)=4x$，其中 $\lambda=0$ 是特征方程的(单)根，故令 $y_2^*=x(A_2x+B_2)$，代入②中，得 $-4A_2x+2A_2-2B_2=4x$. 比较系数得 $A_2=-1,B_2=-1$. 于是 $y_2^*=-x^2-x$.
根据线性方程解的叠加原理知 $y^*=y_1^*+y_2^*$ 是原方程的特解，故原方程的通解为
$$y=Y+y^*=C_1+C_2\mathrm{e}^x+C_3\mathrm{e}^{-2x}+\left(\frac16x^2-\frac49x\right)\mathrm{e}^x-x^2-x.$$
*(9) 原方程可改写成 $\dfrac{\mathrm{d}x}{\mathrm{d}y}-\dfrac3y x=-y^3x^{-1}$，这是伯努利方程. 在此方程两端同乘以 $x$，得 $x\dfrac{\mathrm{d}x}{\mathrm{d}y}-\dfrac3y x^2=-y^3$.
令 $x^2=z$，则 $\dfrac{\mathrm{d}z}{\mathrm{d}y}=2x\dfrac{\mathrm{d}x}{\mathrm{d}y}$，且原方程化为
$$\frac{\mathrm{d}z}{\mathrm{d}y}-\frac6y z=-2y^3,$$
解得
$$z=\mathrm{e}^{\int\frac6y\mathrm{d}y}\left(\int-2y^3\mathrm{e}^{-\int\frac6y\mathrm{d}y}\mathrm{d}y+C\right)=y^6\left(\int-\frac2{y^3}\mathrm{d}y+C\right)$$
$$=y^6\left(\frac1{y^2}+C\right)=y^4+Cy^6.$$
代入 $z=x^2$，得原方程的通解 $x^2=y^4+Cy^6$.
(10) 令 $u=\sqrt{x^2+y}$，即 $y=u^2-x^2$，则 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=2u\dfrac{\mathrm{d}u}{\mathrm{d}x}-2x$. 且原方程化为 $2u\dfrac{\mathrm{d}u}{\mathrm{d}x}-x=u$，即 $\dfrac{\mathrm{d}u}{\mathrm{d}x}-\dfrac12\left(\dfrac xu\right)=\dfrac12$.
又令 $\dfrac ux=v$，即 $u=xv$，则 $\dfrac{\mathrm{d}u}{\mathrm{d}x}=v+x\dfrac{\mathrm{d}v}{\mathrm{d}x}$，且原方程化为
$$v+x\frac{\mathrm{d}v}{\mathrm{d}x}-\frac1{2v}=\frac12.$$
分离变量得 $\dfrac{v\mathrm{d}v}{2v^2-v-1}=-\dfrac12\dfrac{\mathrm{d}x}{x}$. 积分
$$-\frac12\ln|x|=\int\frac{v\mathrm{d}v}{2v^2-v-1}=\frac13\left(\int\frac1{v-1}\mathrm{d}v+\int\frac1{2v+1}\mathrm{d}v\right)$$
$$=-\frac13\left[\ln|v-1|+\frac12\ln|2v+1|\right]+C_1,$$
即 $(v-1)^2(2v-1)x^3=C_2(C_2=\mathrm{e}^{-6C_1})$. 代入 $v=\dfrac ux$，得
$$2u^3-3xu^2+x^3=C_2.$$
再代入 $u=\sqrt{x^2+y}$，得原方程的通解
$$2(x^2+y)^{\frac32}-3x(x^2+y)+x^3=C_2,$$
即 $(x^2+y)^{\frac32}=x^3+\dfrac32xy+C\left(C=\dfrac{C_2}{2}\right)$.`,
      exp: String.raw`判断类型（可分离、齐次、线性、伯努利），选择相应解法，必要时换元。`,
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
      id: 'ch7-11-q5',
      point: ['第7章 微分方程', '一阶微分方程综合'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列微分方程满足所给初值条件的特解：
*(1) $y^3\mathrm{d}x+2(x^2-xy^2)\mathrm{d}y=0,x=1$ 时 $y=1$；
(2) $y''-ay'^2=0,x=0$ 时 $y=0,y'=-1$；
(3) $2y''-\sin 2y=0,x=0$ 时 $y=\dfrac{\pi}{2},y'=1$；
(4) $y''+2y'+y=\cos x,x=0$ 时 $y=0,y'=\dfrac{3}{2}$.`,
      ans: String.raw`*(1) 原方程可以表示成伯努利方程
$$\frac{\mathrm{d}x}{\mathrm{d}y}-\frac2y x=-\frac2{y^3}x^2,$$
即
$$x^{-2}\frac{\mathrm{d}x}{\mathrm{d}y}-\frac2y x^{-1}=-\frac2{y^3}.$$
令 $z=x^{-1}$，则 $\dfrac{\mathrm{d}z}{\mathrm{d}y}=-x^{-2}\dfrac{\mathrm{d}x}{\mathrm{d}y}$，且原方程化为一阶线性方程
$$\frac{\mathrm{d}z}{\mathrm{d}y}+\frac2y z=\frac2{y^3}.$$
解得
$$z=\mathrm{e}^{-\int\frac2y\mathrm{d}y}\left(\int\frac2{y^3}\mathrm{e}^{\int\frac2y\mathrm{d}y}\mathrm{d}y+C\right)=\frac1{y^2}\left(\int\frac2y\mathrm{d}y+C\right)$$
$$=\frac1{y^2}(2\ln|y|+C).$$
将 $z=x^{-1}$ 代入上式，得 $x^{-1}=\dfrac1{y^2}(2\ln|y|+C)$，即原方程的通解
$$y^2=x(2\ln|y|+C).$$
由初值条件 $x=1,y=1$，得 $C=1$，故所求特解为
$$y^2=x(2\ln|y|+1).$$
(2) 令 $y'=p$，则原方程化为 $p'-ap^2=0$. 分离变量并积分
$$\int\frac{\mathrm{d}p}{p^2}=\int a\mathrm{d}x$$
得
$$-\frac1p=ax+C_1,$$
即 $p=-\dfrac1{ax+C_1}$. 代入初值条件 $x=0,p=-1$，得 $C_1=1$，从而有
$$y'=-\frac1{ax+1},$$
于是
$$y=-\int\frac1{ax+1}\mathrm{d}x=-\frac1a\ln(ax+1)+C_2.$$
代入初值条件 $x=0,y=0$，得 $C_2=0$. 故所求特解为
$$y=-\frac1a\ln(ax+1).$$
(3) 在方程 $2y''-\sin 2y=0$ 两端同乘以 $y'$，则有
$$2y'y''-\sin 2y y'=0,$$
即
$$\left(y'^2+\frac12\cos 2y\right)'=0,$$
于是
$$y'^2+\frac12\cos 2y=C_1.$$
代入初值条件 $y=\dfrac\pi2,y'=1$，得 $C_1=\dfrac12$. 故有 $y'^2+\dfrac12\cos 2y=\dfrac12$，即
$$y'^2=\frac12-\frac12\cos 2y=\sin^2 y,$$
并因 $y=\dfrac\pi2$ 时，$y'=1$，故上式开方后取
$$y'=\sin y.$$
分离变量并积分
$$\int\frac{\mathrm{d}y}{\sin y}=\int\mathrm{d}x,$$
得
$$\ln\tan\frac y2=x+C_2.$$
代入初值条件 $x=0,y=\dfrac\pi2$，得 $C_2=0$，故所求特解为 $\ln\tan\dfrac y2=x$，即
$$y=2\arctan \mathrm{e}^x.$$
(4) 由原方程对应齐次方程的特征方程 $r^2+2r+1=0$，解得 $r_{1,2}=-1$，故对应齐次方程的通解为 $Y=(C_1+C_2x)\mathrm{e}^{-x}$.
因 $f(x)=\cos x,\lambda+\mathrm{i}\omega=0+\mathrm{i}$ 不是特征方程的根，故令 $y^*=A\cos x+B\sin x$ 是原方程的特解，并代入原方程，得
$$-2A\sin x+2B\cos x=\cos x.$$
比较系数得 $A=0,B=\dfrac12$，故 $y^*=\dfrac12\sin x$，且原方程的通解为
$$y=(C_1+C_2x)\mathrm{e}^{-x}+\frac12\sin x,$$
并有
$$y'=(C_2-C_1-C_2x)\mathrm{e}^{-x}+\frac12\cos x.$$
代入初值条件 $x=0,y=0,y'=\dfrac32$，有
$$\begin{cases}C_1=0,\\ C_2-C_1+\dfrac12=\dfrac32,\end{cases}$$
即 $C_1=0,C_2=1$. 故所求特解为
$$y=x\mathrm{e}^{-x}+\frac12\sin x.$$`,
      exp: String.raw`判断类型（可分离、齐次、线性、伯努利），选择相应解法，必要时换元。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 3},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch7-11-q6',
      point: ['第7章 微分方程', '微分方程应用（几何、混合、积分方程、弧长）'],
      type: 'calc',
      score: 6,
      q: String.raw`已知某曲线经过点 $(1,1)$，它的切线在纵轴上的截距等于切点的横坐标，求它的方程.`,
      ans: String.raw`设 $(x,y)$ 为曲线上的点，则曲线在该点处的切线方程为
$$Y-y=y'(X-x).$$
切线在纵轴上的截距为 $y-xy'$. 并依题意，有
$y-xy'=x$，$y|_{x=1}=1$.
将上述方程写成 $y'-\dfrac1x y=-1$，可解得
$$y=\mathrm{e}^{\int\frac1x\mathrm{d}x}\left(-\int\mathrm{e}^{-\int\frac1x\mathrm{d}x}\mathrm{d}x+C\right)=x\left(-\int\frac1x\mathrm{d}x+C\right)$$
$$=x(C-\ln|x|).$$
代入初值条件 $x=1,y=1$，得 $C=1$. 故所求曲线的方程为
$$y=x(1-\ln|x|).$$`,
      exp: String.raw`根据题意列 $y'$ 的关系式或积分方程，求导化为微分方程并确定初值。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch7-11-q7',
      point: ['第7章 微分方程', '微分方程应用（几何、混合、积分方程、弧长）'],
      type: 'calc',
      score: 8,
      q: String.raw`已知某车间的容积为 $30\times30\times6\ \mathrm{m}^3$，其中的空气含 $0.12\%$ 的 $\mathrm{CO}_2$（以容积计算）. 现以含 $\mathrm{CO}_2$ $0.04\%$ 的新鲜空气输入，问每分钟应输入多少，才能在 $30\ \mathrm{min}$ 后使车间空气中 $\mathrm{CO}_2$ 的含量不超过 $0.06\%$？（假定输入的新鲜空气与原有空气很快混合均匀后，以相同的流量排出.）`,
      ans: String.raw`设每分钟输入 $v(\mathrm{m}^3)$ 的空气，又设在时刻 $t$ 车间中 $\mathrm{CO}_2$ 的浓度为 $x=x(t)(\%)$，则在时间间隔 $[t,t+\mathrm{d}t]$ 内，车间内 $\mathrm{CO}_2$ 的含量的改变量为
$$30\times30\times6\mathrm{d}x=0.04\times10^{-2}v\mathrm{d}t-vx\mathrm{d}t$$
即
$$\frac{\mathrm{d}x}{x-0.0004}=-\frac{v}{5400}\mathrm{d}t,$$
且 $x|_{t=0}=0.0012$.
将上述微分方程两端积分，得
$$\ln(x-0.0004)=-\frac{v}{5400}t+\ln C,$$
即 $x=0.0004+C\mathrm{e}^{-\frac{v}{5400}t}$. 代入初值条件 $t=0,x=0.0012$，可得 $C=0.0008$. 于是有
$$x=0.0004+0.0008\mathrm{e}^{-\frac{v}{5400}t}.$$
依题意，当 $t=30$ 时，$x\le0.0006$，将 $t=30,x=0.0006$ 代入上式，解得
$$v=180\ln4\approx250(\mathrm{m}^3).$$
故每分钟至少输入新鲜空气 $250\ \mathrm{m}^3$.`,
      exp: String.raw`根据题意列 $y'$ 的关系式或积分方程，求导化为微分方程并确定初值。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch7-11-q8',
      point: ['第7章 微分方程', '微分方程应用（几何、混合、积分方程、弧长）'],
      type: 'calc',
      score: 8,
      q: String.raw`设可导函数 $\varphi(x)$ 满足
$$\varphi(x)\cos x+2\int_0^x\varphi(t)\sin t\mathrm{d}t=x+1,$$
求 $\varphi(x)$.`,
      ans: String.raw`在方程 $\varphi(x)\cos x+2\int_0^x\varphi(t)\sin t\mathrm{d}t=x+1$ 两端关于 $x$ 求导，得
$$\varphi'(x)\cos x-\varphi(x)\sin x+2\varphi(x)\sin x=1,$$
即 $\varphi'+\tan x\cdot\varphi=\sec x$，且在原方程中取 $x=0$ 得 $\varphi(0)=1$.
由一阶线性方程的通解公式，得
$$\varphi=\mathrm{e}^{-\int\tan x\mathrm{d}x}\left(\int\sec x\mathrm{e}^{\int\tan x\mathrm{d}x}\mathrm{d}x+C\right)$$
$$=\cos x\left(\int\sec^2x\mathrm{d}x+C\right)=\cos x(\tan x+C)$$
$$=\sin x+C\cos x.$$
代入初值条件 $x=0,\varphi=1$，可得 $C=1$，故
$$\varphi(x)=\sin x+\cos x.$$`,
      exp: String.raw`根据题意列 $y'$ 的关系式或积分方程，求导化为微分方程并确定初值。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch7-11-q9',
      point: ['第7章 微分方程', '微分方程应用（几何、混合、积分方程、弧长）'],
      type: 'calc',
      score: 8,
      q: String.raw`设光滑曲线 $y=\varphi(x)$ 过原点，且当 $x>0$ 时 $\varphi(x)>0$. 对应于 $[0,x]$ 一段曲线的弧长为 $\mathrm{e}^x-1$，求 $\varphi(x)$.`,
      ans: String.raw`根据题设条件得
$$\int_0^x\sqrt{1+y'^2}\mathrm{d}x=\mathrm{e}^x-1,\quad y|_{x=0}=0.$$
在积分方程两端对 $x$ 求导，得
$$\sqrt{1+y'^2}=\mathrm{e}^x,$$
即 $y'=\pm\sqrt{\mathrm{e}^{2x}-1}$. 取 $y'=\sqrt{\mathrm{e}^{2x}-1}$，积分得
$$y=\sqrt{\mathrm{e}^{2x}-1}-\arctan\sqrt{\mathrm{e}^{2x}-1}+C,$$
由初值条件 $y|_{x=0}=0$ 知 $C=0$，故
$$y=\sqrt{\mathrm{e}^{2x}-1}-\arctan\sqrt{\mathrm{e}^{2x}-1}.$$
注：此函数满足题设条件：$x>0$ 时，$y=\varphi(x)>0$. 若取 $y'=-\sqrt{\mathrm{e}^{2x}-1}$，则积分所得的函数不满足这个题设条件.`,
      exp: String.raw`根据题意列 $y'$ 的关系式或积分方程，求导化为微分方程并确定初值。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch7-11-q10',
      point: ['第7章 微分方程', '朗斯基行列式与线性无关性'],
      type: 'calc',
      score: 10,
      q: String.raw`设 $y_1(x),y_2(x)$ 是二阶齐次线性方程 $y''+p(x)y'+q(x)y=0$ 的两个解，令
$$W(x)=\begin{vmatrix}y_1(x)&y_2(x)\\ y_1'(x)&y_2'(x)\end{vmatrix}=y_1(x)y_2'(x)-y_1'(x)y_2(x),$$
证明：(1) $W(x)$ 满足方程 $W'+p(x)W=0$；
(2) $W(x)=W(x_0)\mathrm{e}^{-\int_{x_0}^{x}p(t)\mathrm{d}t}$.`,
      ans: String.raw`(1) $W(x)$ 满足方程 $W'+p(x)W=0$；
(2) $W(x)=W(x_0)\mathrm{e}^{-\int_{x_0}^x p(t)\mathrm{d}t}$.
证　(1) 依题意，对 $i=1,2$，有
$$y_i''+p(x)y_i'+q(x)y_i=0,$$
即 $y_i''+p(x)y_i'=-q(x)y_i$. 于是
$$\begin{aligned}W'+p(x)W&=(y_1'y_2'+y_1y_2''-y_1''y_2-y_1'y_2')+p(x)(y_1y_2'-y_1'y_2)\\ &=y_1[y_2''+p(x)y_2']-y_2[y_1''+p(x)y_1']\\ &=y_1[-q(x)y_2]-y_2[-q(x)y_1]=0.\end{aligned}$$
故 $W$ 满足所给微分方程.
(2) 因 $W'+p(x)W=0$，分离变量得 $\dfrac{\mathrm{d}W}{W}=-p(x)\mathrm{d}x$. 将上式两端分别在
$[W_0,W]$ 与 $[x_0,x]$ 上积分，得
$$\ln W-\ln W_0=-\int_{x_0}^x p(x)\mathrm{d}x,$$
其中 $W_0=W(x_0)$. 于是得
$$W=W(x_0)\mathrm{e}^{-\int_{x_0}^x p(x)\mathrm{d}x}.$$`,
      exp: String.raw`对 $W(x)$ 求导化简，用一阶线性方程通解公式或反证法讨论零点与线性无关。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch7-11-q11',
      point: ['第7章 微分方程', '欧拉方程'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列欧拉方程的通解：
(1) $x^2y''+3xy'+y=0$；　　　　(2) $x^2y''-4xy'+6y=x$.`,
      ans: String.raw`(1) 令 $x=\mathrm{e}^t$，即 $t=\ln x$，并记 $\mathrm{D}=\dfrac{\mathrm{d}}{\mathrm{d}t}$，则原方程可化为
$$[\mathrm{D}(\mathrm{D}-1)+3\mathrm{D}+1]y=0,$$
即 $(\mathrm{D}^2+2\mathrm{D}+1)y=0$.
该方程的特征方程为 $r^2+2r+1=0$，有根 $r_{1,2}=-1$，于是该方程的通解为
$$y=(C_1+C_2t)\mathrm{e}^{-t},$$
故原方程的通解为
$$y=\frac{C_1+C_2\ln x}{x}.$$
(2) 令 $x=\mathrm{e}^t$，即 $t=\ln x$，并记 $\mathrm{D}=\dfrac{\mathrm{d}}{\mathrm{d}t}$，则原方程可化为
$$[\mathrm{D}(\mathrm{D}-1)-4\mathrm{D}+6]y=\mathrm{e}^t,$$
即 $(\mathrm{D}^2-5\mathrm{D}+6)y=\mathrm{e}^t$.
该方程对应齐次方程的特征方程为 $r^2-5r+6=0$，有根 $r_1=2,r_2=3$. 故齐次方程的通解为
$$Y=C_1\mathrm{e}^{2t}+C_2\mathrm{e}^{3t}.$$
因 $f(t)=\mathrm{e}^t,\lambda=1$ 不是特征方程的根，故可令 $y^*=A\mathrm{e}^t$ 是非齐次方程的特解. 代入 $(\mathrm{D}^2-5\mathrm{D}+6)y=\mathrm{e}^t$ 中并消去 $\mathrm{e}^t$，得 $A=\dfrac12$，即
$$y^*=\frac12\mathrm{e}^t.$$
于是得
$$y=C_1\mathrm{e}^{2t}+C_2\mathrm{e}^{3t}+\frac12\mathrm{e}^t,$$
即原方程的通解为
$$y=C_1x^2+C_2x^3+\frac x2.$$`,
      exp: String.raw`令 $x=e^t$ 化为常系数方程求解后回代。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch7-11-q12',
      point: ['第7章 微分方程', '常系数线性微分方程组'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列常系数线性微分方程组的通解：
(1) $\begin{cases}\dfrac{\mathrm{d}x}{\mathrm{d}t}+2\dfrac{\mathrm{d}y}{\mathrm{d}t}+y=0,\\ 3\dfrac{\mathrm{d}x}{\mathrm{d}t}+2x+4\dfrac{\mathrm{d}y}{\mathrm{d}t}+3y=t;\end{cases}$
(2) $\begin{cases}\dfrac{\mathrm{d}^2x}{\mathrm{d}t^2}+2\dfrac{\mathrm{d}x}{\mathrm{d}t}+x+\dfrac{\mathrm{d}y}{\mathrm{d}t}+y=0,\\ \dfrac{\mathrm{d}x}{\mathrm{d}t}+x+\dfrac{\mathrm{d}^2y}{\mathrm{d}t^2}+2\dfrac{\mathrm{d}y}{\mathrm{d}t}+y=\mathrm{e}^t.\end{cases}$`,
      ans: String.raw`(1) 记 $\mathrm{D}=\dfrac{\mathrm{d}}{\mathrm{d}t}$，方程组可表示为
$$\begin{cases}\mathrm{D}x+(2\mathrm{D}+1)y=0,&①\\ (3\mathrm{D}+2)x+(4\mathrm{D}+3)y=t.&②\end{cases}$$
则有
$$\begin{vmatrix}\mathrm{D}&2\mathrm{D}+1\\ 3\mathrm{D}+2&4\mathrm{D}+3\end{vmatrix}x=\begin{vmatrix}0&2\mathrm{D}+1\\ t&4\mathrm{D}+3\end{vmatrix},$$
即
$$(2\mathrm{D}^2+4\mathrm{D}+2)x=-t-2.$$
方程③对应齐次方程的特征方程为 $2r^2+4r+2=0$，有根 $r_{1,2}=-1$. 因 $f(t)=-t-2$，故令 $x^*=At+B$ 是③的特解，代入③中，即得 $A=\dfrac12,B=0$. 故方程③有通解
$$x=(C_1+C_2t)\mathrm{e}^{-t}+\frac12t.$$
又由②$-2\times$①可得
$$y=-(\mathrm{D}+1)x+t$$
$$=-(C_1+C_2+C_2t)\mathrm{e}^{-t}-\frac12,$$
故方程组的通解为
$$\begin{cases}x=(C_1+C_2t)\mathrm{e}^{-t}+\dfrac12t,\\ y=-(C_1+C_2+C_2t)\mathrm{e}^{-t}-\dfrac12.\end{cases}$$
(2) 记 $\mathrm{D}=\dfrac{\mathrm{d}}{\mathrm{d}t}$，方程组可表示为
$$\begin{cases}(\mathrm{D}^2+2\mathrm{D}+1)x+(\mathrm{D}+1)y=0,\\ (\mathrm{D}+1)x+(\mathrm{D}^2+2\mathrm{D}+1)y=\mathrm{e}^t,\end{cases}$$
即
$$\begin{cases}(\mathrm{D}+1)^2x+(\mathrm{D}+1)y=0,&①\\ (\mathrm{D}+1)x+(\mathrm{D}+1)^2y=\mathrm{e}^t.&②\end{cases}$$
则有
$$\begin{vmatrix}(\mathrm{D}+1)^2&\mathrm{D}+1\\ \mathrm{D}+1&(\mathrm{D}+1)^2\end{vmatrix}x=\begin{vmatrix}0&\mathrm{D}+1\\ \mathrm{e}^t&(\mathrm{D}+1)^2\end{vmatrix}.$$
即
$$(\mathrm{D}^3+3\mathrm{D}^2+2\mathrm{D})x=-\mathrm{e}^t,$$
方程③对应齐次方程的特征方程为 $r(r^2+3r+2)=0$，有根 $r_1=0,r_2=-1,r_3=-2$. 而 $f(t)=-\mathrm{e}^t,\lambda=1$ 不是特征方程的根，故令 $x^*=A\mathrm{e}^t$ 是方程③的特解，代入③中并消去 $\mathrm{e}^t$，可得 $A=-\dfrac16$，即 $x^*=-\dfrac16\mathrm{e}^t$，于是方程③的通解为
$$x=C_1+C_2\mathrm{e}^{-t}+C_3\mathrm{e}^{-2t}-\frac16\mathrm{e}^t.$$
又由方程①得
$$\begin{aligned}
(\mathrm{D}+1)y&=-(\mathrm{D}+1)^2x=-\mathrm{D}^2x-2\mathrm{D}x-x\\
&=-C_1-C_3\mathrm{e}^{-2t}+\frac23\mathrm{e}^t,
\end{aligned}$$
即 $y'+y=-C_1-C_3\mathrm{e}^{-2t}+\dfrac23\mathrm{e}^t$，可解得
$$\begin{aligned}
y&=\mathrm{e}^{-\int\mathrm{d}t}\left[\int\left(-C_1-C_3\mathrm{e}^{-2t}+\frac23\mathrm{e}^t\right)\mathrm{e}^{\int\mathrm{d}t}\mathrm{d}t+C_4\right]\\
&=\mathrm{e}^{-t}\left[\int\left(-C_1\mathrm{e}^t-C_3\mathrm{e}^{-t}+\frac23\mathrm{e}^{2t}\right)\mathrm{d}t+C_4\right]\\
&=-C_1+C_3\mathrm{e}^{-2t}+\frac13\mathrm{e}^t+C_4\mathrm{e}^{-t}.
\end{aligned}$$
故方程组的通解为
$$\begin{cases}
x=C_1+C_2\mathrm{e}^{-t}+C_3\mathrm{e}^{-2t}-\dfrac16\mathrm{e}^t,\\[3pt]
y=C_4\mathrm{e}^{-t}-C_1+C_3\mathrm{e}^{-2t}+\dfrac13\mathrm{e}^t.
\end{cases}$$`,
      exp: String.raw`消元化为高阶方程，或用矩阵特征值法求通解。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    }
  ]
};
