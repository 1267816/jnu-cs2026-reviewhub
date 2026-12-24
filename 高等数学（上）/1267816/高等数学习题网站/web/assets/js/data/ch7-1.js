/* 高等数学第7章 习题7-1 微分方程的基本概念。（7题）。 */
export default {
  id: 'ch7-1',
  name: '习题7-1 微分方程的基本概念',
  questions: [
    {
      id: 'ch7-1-q1',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 10,
      q: String.raw`试说出下列各微分方程的阶数：
(1) $x(y')^2-2yy'+x=0$；　　(2) $x^2y''-xy'+y=0$；
(3) $xy'''+2y''+x^2y=0$；　　(4) $(7x-6y)\mathrm{d}x+(x+y)\mathrm{d}y=0$；
(5) $L\dfrac{\mathrm{d}^2Q}{\mathrm{d}t^2}+R\dfrac{\mathrm{d}Q}{\mathrm{d}t}+\dfrac{Q}{C}=0$；　　(6) $\dfrac{\mathrm{d}\rho}{\mathrm{d}\theta}+\rho=\sin^2\theta$.`,
      ans: String.raw`(1) 一阶；(2) 二阶；(3) 三阶；(4) 一阶；(5) 二阶；(6) 一阶.`,
      exp: String.raw`看方程中出现的最高阶导数。`,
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
      id: 'ch7-1-q2',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 10,
      q: String.raw`指出下列各题中的函数是否为所给微分方程的解：
(1) $xy'=2y,y=5x^2$；
(2) $y''+y=0,y=3\sin x-4\cos x$；
(3) $y''-2y'+y=0,y=x^2\mathrm{e}^x$；
(4) $y''-(\lambda_1+\lambda_2)y'+\lambda_1\lambda_2y=0,y=C_1\mathrm{e}^{\lambda_1x}+C_2\mathrm{e}^{\lambda_2x}$.`,
      ans: String.raw`(1) 由 $y=5x^2$，得 $y'=10x$，$xy'=10x^2=2y$，故 $y=5x^2$ 是所给微分方程的解.
(2) 由 $y=3\sin x-4\cos x$，得 $y'=3\cos x+4\sin x$，进而得
$$y''=-3\sin x+4\cos x,$$
于是
$$y''+y=(-3\sin x+4\cos x)+(3\sin x-4\cos x)=0,$$
故 $y=3\sin x-4\cos x$ 是所给微分方程的解.
(3) 由 $y=x^2\mathrm{e}^x$，得 $y'=2x\mathrm{e}^x+x^2\mathrm{e}^x=(2x+x^2)\mathrm{e}^x$，进而得
$$y''=(2+2x)\mathrm{e}^x+(2x+x^2)\mathrm{e}^x=(2+4x+x^2)\mathrm{e}^x,$$
于是
$$y''-2y'+y=\left[(2+4x+x^2)-2(2x+x^2)+x^2\right]\mathrm{e}^x=2\mathrm{e}^x\neq0,$$
故 $y=x^2\mathrm{e}^x$ 不是所给微分方程的解.
(4) 由 $y=C_1\mathrm{e}^{\lambda_1x}+C_2\mathrm{e}^{\lambda_2x}$，得 $y'=\lambda_1C_1\mathrm{e}^{\lambda_1x}+\lambda_2C_2\mathrm{e}^{\lambda_2x}$，进而得
$$y''=\lambda_1^2C_1\mathrm{e}^{\lambda_1x}+\lambda_2^2C_2\mathrm{e}^{\lambda_2x},$$
于是
$$y''-(\lambda_1+\lambda_2)y'+\lambda_1\lambda_2y$$
$$=\lambda_1^2C_1\mathrm{e}^{\lambda_1x}+\lambda_2^2C_2\mathrm{e}^{\lambda_2x}-\lambda_1(\lambda_1+\lambda_2)C_1\mathrm{e}^{\lambda_1x}-\lambda_2(\lambda_1+\lambda_2)C_2\mathrm{e}^{\lambda_2x}+$$
$$\lambda_1\lambda_2C_1\mathrm{e}^{\lambda_1x}+\lambda_1\lambda_2C_2\mathrm{e}^{\lambda_2x}=0,$$
故 $y=C_1\mathrm{e}^{\lambda_1x}+C_2\mathrm{e}^{\lambda_2x}$ 是所给微分方程的解.`,
      exp: String.raw`求所需阶数的导数代入方程左右两边化简验证。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 3},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch7-1-q3',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 10,
      q: String.raw`在下列各题中，验证所给二元方程所确定的函数为所给微分方程的解：
(1) $(x-2y)y'=2x-y,x^2-xy+y^2=C$；
(2) $(xy-x)y''+xy'^2+yy'-2y'=0,y=\ln(xy)$.`,
      ans: String.raw`(1) 在方程 $x^2-xy+y^2=C$ 两端对 $x$ 求导，得
$$2x-(y+xy')+2yy'=0,$$
即 $(x-2y)y'=2x-y$. 故所给二元方程所确定的函数是微分方程的解.
(2) 在方程 $y=\ln(xy)$ 两端对 $x$ 求导，得
$$y'=\frac{y+xy'}{xy},$$
即 $(xy-x)y'-y=0$，再在上式两端对 $x$ 求导，得
$$(y+xy'-1)y'+(xy-x)y''-y'=0,$$
即 $(xy-x)y''+xy'^2+yy'-2y'=0$. 故所给二元方程所确定的函数是所给微分方程的解.`,
      exp: String.raw`求所需阶数的导数代入方程左右两边化简验证。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch7-1-q4',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 10,
      q: String.raw`在下列各题中，确定函数关系式中所含的参数，使函数满足所给的初值条件：
(1) $x^2-y^2=C,y|_{x=0}=5$；
(2) $y=(C_1+C_2x)\mathrm{e}^{2x},y|_{x=0}=0,y'|_{x=0}=1$；
(3) $y=C_1\sin(x-C_2),y|_{x=\pi}=1,y'|_{x=\pi}=0$.`,
      ans: String.raw`(1) 由 $y|_{x=0}=5$，将 $x=0,y=5$ 代入函数关系中，得 $C=-25$，即
$$x^2-y^2=-25.$$
(2) 由 $y=(C_1+C_2x)\mathrm{e}^{2x}$，得
$$y'=(C_2+2C_1+2C_2x)\mathrm{e}^{2x}.$$
将 $x=0,y=0$ 及 $y'=1$ 代入以上两式，得
$$\begin{cases}0=C_1,\\1=C_2+2C_1,\end{cases}$$
故 $C_1=0,C_2=1,y=x\mathrm{e}^{2x}$.
(3) 由 $y=C_1\sin(x-C_2)$，得
$$y'=C_1\cos(x-C_2).$$
将 $x=\pi,y=1$ 及 $y'=0$ 代入以上两式，得
$$\begin{cases}1=C_1\sin(\pi-C_2)=C_1\sin C_2,&①\\0=C_1\cos(\pi-C_2)=-C_1\cos C_2.&②\end{cases}$$
由 $①^2+②^2$ 得 $C_1^2=1$，不妨取 $C_1=1$，由①式得 $C_2=2k\pi+\dfrac\pi2$，故
$$y=\sin\left(x-2k\pi-\frac\pi2\right)=-\cos x.$$
注　取 $C_1=-1$，可得相同的结果.`,
      exp: String.raw`把初值代入通解及其导数，解方程组定常数。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 4},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 3}
      ]
    },
    {
      id: 'ch7-1-q5',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 10,
      q: String.raw`写出由下列条件确定的曲线所满足的微分方程：
(1) 曲线在点 $(x,y)$ 处的切线的斜率等于该点横坐标的平方；
(2) 曲线上点 $P(x,y)$ 处的法线与 $x$ 轴的交点为 $Q$，且线段 $PQ$ 被 $y$ 轴平分.`,
      ans: String.raw`(1) 设曲线方程为 $y=y(x)$，它在点 $(x,y)$ 处的切线斜率为 $y'$，依条件，有
$$y'=x^2,$$
此为曲线方程所满足的微分方程.
(2) 设曲线方程为 $y=y(x)$，因它在点 $P(x,y)$ 处的切线斜率为 $y'$，故该点处法线斜率为 $-\dfrac1{y'}$.
由条件知 $PQ$ 之中点位于 $y$ 轴上，故点 $Q$ 的坐标是 $(-x,0)$，于是有
$$\frac{y-0}{x-(-x)}=-\frac1{y'},$$
即微分方程 $yy'+2x=0$.`,
      exp: String.raw`把切线斜率、法线条件或变化率翻译成 $y'$ 的等式，注意符号与坐标。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch7-1-q6',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 6,
      q: String.raw`用微分方程表示一物理命题：某种气体的压强 $p$ 对于温度 $T$ 的变化率与压强成正比，与温度的平方成反比.`,
      ans: String.raw`因 $\dfrac{\mathrm{d}P}{\mathrm{d}T}$ 与 $P$ 成正比，与 $T^2$ 成反比，若比例系数为 $k$，则有
$$\frac{\mathrm{d}P}{\mathrm{d}T}=k\frac{P}{T^2}.$$`,
      exp: String.raw`把切线斜率、法线条件或变化率翻译成 $y'$ 的等式，注意符号与坐标。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch7-1-q7',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'calc',
      score: 8,
      q: String.raw`一个半球体形状的雪堆，其体积融化率与半球面面积 $A$ 成正比，比例系数 $k>0$. 假设在融化过程中雪堆始终保持半球体形状，已知半径为 $r_0$ 的雪堆在开始融化的 3 小时内，融化了其体积的 $\dfrac{7}{8}$，问雪堆全部融化需要多少小时？`,
      ans: String.raw`设雪堆在时刻 $t$ 的体积为 $V=\dfrac23\pi r^3$，侧面积 $S=2\pi r^2$. 由题设知
$$\frac{\mathrm{d}V}{\mathrm{d}t}=2\pi r^2\frac{\mathrm{d}r}{\mathrm{d}t}=-kS=-2\pi kr^2,$$
于是
$$\frac{\mathrm{d}r}{\mathrm{d}t}=-k,$$
积分得
$$r=-kt+C.$$
由 $r|_{t=0}=r_0$，得 $C=r_0$，$r=r_0-kt$，又 $V|_{t=3}=\dfrac18V|_{t=0}$，即 $\dfrac23\pi(r_0-3k)^3=$
$\dfrac18\cdot\dfrac23\pi r_0^3$，得 $k=\dfrac16r_0$，从而
$$r=r_0-\frac16r_0t$$
因雪堆全部融化时，$r=0$，故得 $t=6$，即雪堆全部融化需6小时.`,
      exp: String.raw`设半径为 $r(t)$，由体积对时间导数与表面积成正比列方程，分离变量积分并代初始条件。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    }
  ]
};
