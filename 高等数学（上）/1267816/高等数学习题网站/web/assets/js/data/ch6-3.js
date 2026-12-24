/* 高等数学第6章 总习题六。（14题）。 */
export default {
  id: 'ch6-3',
  name: '总习题六',
  questions: [
    {
      id: 'ch6-3-q1',
      point: ['第6章 定积分的应用', '面积与弧长（填空）'],
      type: 'calc',
      score: 10,
      q: String.raw`填空：
(1)曲线 $y=x^5-5x^4+6x$ 与 $x$ 轴所围成的图形的面积 $A=$ ______；
(2)曲线 $y=\dfrac{\sqrt{x}}{3}(3-x)$ 上相应于 $1\leqslant x\leqslant3$ 的一段弧的长度 $s=$ ______.`,
      ans: String.raw`(1) 令 $x^3-5x^2+6x=0$，解得 $x=0,2,3$.
当 $0\leqslant x\leqslant2$ 时，$y\geqslant0$；当 $2\leqslant x\leqslant3$ 时，$y\leqslant0$. 故
$$A=\int_0^2(x^3-5x^2+6x)\mathrm{d}x-\int_2^3(x^3-5x^2+6x)\mathrm{d}x$$
$$=\left[\frac14x^4-\frac53x^3+3x^2\right]_0^2-\left[\frac14x^4-\frac53x^3+3x^2\right]_2^3=\frac{37}{12}.$$
(2) $s=\displaystyle\int_1^3\sqrt{1+y'^2}\mathrm{d}x=\int_1^3\frac{1+x}{2\sqrt{x}}\mathrm{d}x=\left[\sqrt{x}+\frac13x^{\frac32}\right]_1^3=2\sqrt3-\frac43$.`,
      exp: String.raw`用定积分求面积和弧长公式，先确定积分区间与被积式。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch6-3-q2',
      point: ['第6章 定积分的应用', '物理应用选择题'],
      type: 'calc',
      score: 10,
      q: String.raw`以下两题中给出了四个结论，从中选出一个正确的结论：
(1)设 $x$ 轴上有一长度为 $l$、线密度为常数 $\mu$ 的细棒，在与细棒右端的距离为 $a$ 处有一质量为 $m$ 的质点 $M$（图6-34），已知万有引力常量为 $G$，则质点 $M$ 与细棒之间的引力的大小为（　　）；
(A) $\displaystyle\int_{-l}^{0}\frac{Gm\mu}{(a-x)^2}\mathrm{d}x$　　(B) $\displaystyle\int_{0}^{l}\frac{Gm\mu}{(a-x)^2}\mathrm{d}x$
(C) $2\displaystyle\int_{-\frac{l}{2}}^{0}\frac{Gm\mu}{(a+x)^2}\mathrm{d}x$　　(D) $2\displaystyle\int_{0}^{\frac{l}{2}}\frac{Gm\mu}{(a+x)^2}\mathrm{d}x$
(2)设在区间 $[a,b]$ 上 $f(x)>0,f'(x)>0,f''(x)<0$. 令 $A_1=\displaystyle\int_a^b f(x)\mathrm{d}x,A_2=f(a)(b-a)$，$A_3=\dfrac{1}{2}[f(a)+f(b)](b-a)$，则有（　　）.
(A) $A_1<A_2<A_3$　　(B) $A_2<A_1<A_3$
(C) $A_3<A_1<A_2$　　(D) $A_2<A_3<A_1$`,
      ans: String.raw`(1) 选 (A).
(2) 解法一　从几何意义判断：因为 $f'(x)>0$，所以 $f(x)$ 在 $[a,b]$ 上单调增加. 又因 $f''(x)<0$，所以曲线 $y=f(x)$ 在 $[a,b]$ 上向上凸，如图6－23所示，矩形面积＜梯形面积＜曲边梯形面积，故选 (D).
解法二　证 $A_2<A_3$. 因 $f'(x)>0$，故 $f(x)$ 在 $[a,b]$ 上单调增加，得 $f(b)>f(a)$，从而
$$A_3-A_2=(b-a)\frac{f(b)-f(a)}2>0,$$
即 $A_3>A_2$.
证 $A_1>A_3$. 联结点 $(a,f(a))$ 与点 $(b,f(b))$ 的直线方程为
$y=f(a)+\dfrac{f(b)-f(a)}{b-a}(x-a).$
因为 $f''(x)<0$，所以曲线 $y=f(x)$ 是向上凸的，从而有
$$f(x)>f(a)+\frac{f(b)-f(a)}{b-a}(x-a),\quad x\in(a,b).$$
两边积分，得
$$\int_a^bf(x)\mathrm{d}x>\frac12[f(a)+f(b)](b-a),$$
即 $A_1>A_3$.`,
      exp: String.raw`按物理模型写微元积分并比较各选项。`,
      fig: 'assets/img/fig6-34.png',
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch6-3-q3',
      point: ['第6章 定积分的应用', '变力做功、质量与面积综合'],
      type: 'calc',
      score: 8,
      q: String.raw`一金属棒长 $3\ \mathrm{m}$，离棒左端 $x\ \mathrm{m}$ 处的线密度为 $\rho(x)=\dfrac{1}{\sqrt{x+1}}\ \mathrm{kg/m}$. 问 $x$ 为何值时，$[0,x]$ 一段的质量为全棒质量的一半.`,
      ans: String.raw`$[0,x]$ 一段的质量为
$$m(x)=\int_0^x\rho(x)\mathrm{d}x=\int_0^x\frac{1}{\sqrt{1+x}}\mathrm{d}x=2(\sqrt{1+x}-1),$$
总质量为 $m(3)=2$，要满足 $m(x)=\dfrac12m(3)$，求得 $x=\dfrac54$ (m).`,
      exp: String.raw`由线密度积分求质量，或由面积关系列方程求未知曲线。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch6-3-q4',
      point: ['第6章 定积分的应用', '变力做功、质量与面积综合'],
      type: 'calc',
      score: 8,
      q: String.raw`求由曲线 $\rho=a\sin\theta,\rho=a(\cos\theta+\sin\theta)\ (a>0)$ 所围图形公共部分的面积.`,
      ans: String.raw`首先求出两曲线的交点，联立方程 $\begin{cases}\rho=a\sin\theta,\\\rho=a(\cos\theta+\sin\theta),\end{cases}$ 解得交点坐标为 $\left(a,\dfrac\pi2\right)$，注意到当 $\theta=0$ 时，$\rho=a\sin\theta=0$，当 $\theta=\dfrac{3\pi}{4}$ 时，$\rho=a(\cos\theta+\sin\theta)=0$，故两曲线分别过 $(0,0)$ 和 $\left(0,\dfrac{3\pi}{4}\right)$，即都过极点(见图6－24)，因此所求面积为
$$A=\int_{\frac\pi2}^{\frac{3\pi}4}\frac12[a(\cos\theta+\sin\theta)]^2\mathrm{d}\theta+\frac12\pi\left(\frac a2\right)^2$$
$$=\frac{a^2}{2}\int_{\frac\pi2}^{\frac{3\pi}4}(1+\sin2\theta)\mathrm{d}\theta+\frac{\pi a^2}{8}$$
$$=\frac{a^2}{4}(\pi-1).$$`,
      exp: String.raw`由线密度积分求质量，或由面积关系列方程求未知曲线。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch6-3-q5',
      point: ['第6章 定积分的应用', '变力做功、质量与面积综合'],
      type: 'calc',
      score: 8,
      q: String.raw`如图6-35所示，从下到上依次有三条曲线：$y=x^2,y=2x^2$ 和 $C$. 假设对曲线 $y=2x^2$ 上的任一点 $P$，所对应的面积 $A$ 和 $B$ 恒相等，求曲线 $C$ 的方程.`,
      ans: String.raw`设曲线 $C$ 的方程为 $x=f(y)$，$P$ 点坐标为 $\left(\sqrt{\dfrac y2},y\right)$，则
$$A=\int_0^y\left[\sqrt{\frac y2}-f(y)\right]\mathrm{d}y,\quad B=\int_0^{\sqrt{\frac y2}}(2x^2-x^2)\mathrm{d}x,$$
根据条件，对任意 $y\geqslant0$ 都有
$$\int_0^y\left[\sqrt{\frac y2}-f(y)\right]\mathrm{d}y=\int_0^{\sqrt{\frac y2}}(2x^2-x^2)\mathrm{d}x,$$
上式对 $y$ 求导，得
$$\sqrt{\frac y2}-f(y)=\frac y2\cdot\frac{1}{2\sqrt{2y}},$$
因此
$$f(y)=\frac{3\sqrt{2y}}{8},$$
即曲线 $C$ 为 $x=\dfrac{3\sqrt{2y}}{8}$，或 $y=\dfrac{32}{9}x^2\ (x\geqslant0)$.`,
      exp: String.raw`由线密度积分求质量，或由面积关系列方程求未知曲线。`,
      fig: 'assets/img/fig6-35.png',
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch6-3-q6',
      point: ['第6章 定积分的应用', '变力做功、质量与面积综合'],
      type: 'calc',
      score: 8,
      q: String.raw`设抛物线 $y=ax^2+bx+c$ 通过点 $(0,0)$，且当 $x\in[0,1]$ 时，$y\geqslant0$. 试确定 $a,b,c$ 的值，使得抛物线 $y=ax^2+bx+c$ 与直线 $x=1,y=0$ 所围图形的面积为 $\dfrac{4}{9}$，且使该图形绕 $x$ 轴旋转而成的旋转体的体积最小.`,
      ans: String.raw`由已知条件：抛物线 $y=ax^2+bx+c$ 通过点 $(0,0)$，可得 $c=0$. 抛物线
$y=ax^2+bx+c$ 与直线 $x=1,y=0$ 所围图形的面积为
$$S=\int_0^1(ax^2+bx)\mathrm{d}x=\frac a3+\frac b2,$$
从而得到 $\dfrac a3+\dfrac b2=\dfrac49$，即 $a=\dfrac43-\dfrac32b$. 该图形绕 $x$ 轴旋转而成的旋转体的体积为
$$V=\int_0^1\pi(ax^2+bx)^2\mathrm{d}x=\pi\left(\frac{a^2}{5}+\frac{ab}{2}+\frac{b^2}{3}\right)=\frac{\pi}{30}(b-2)^2+\frac29\pi,$$
因此当 $b=2$ 时体积为最小，此时 $a=-\dfrac53$，抛物线为
$$y=-\frac53x^2+2x=\frac x3(6-5x),$$
在区间 $[0,1]$ 上，此抛物线满足 $y\geqslant0$，故所求解：$a=-\dfrac53,b=2,c=0$ 符合题目要求.`,
      exp: String.raw`由线密度积分求质量，或由面积关系列方程求未知曲线。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch6-3-q7',
      point: ['第6章 定积分的应用', '旋转体体积（参数、极坐标、绕斜线）'],
      type: 'calc',
      score: 10,
      q: String.raw`过坐标原点作曲线 $y=\ln x$ 的切线，该切线与曲线 $y=\ln x$ 及 $x$ 轴围成平面图形 $D$.
(1)求平面图形 $D$ 的面积 $A$；
(2)求平面图形 $D$ 绕直线 $x=\mathrm{e}$ 旋转一周所得旋转体的体积 $V$.`,
      ans: String.raw`(1) 设切点的横坐标为 $x_0$，则曲线 $y=\ln x$ 在点 $(x_0,\ln x_0)$ 处的切线方程是
$$y=\ln x_0+\frac1{x_0}(x-x_0).$$
由该切线过原点知 $y=\ln x_0-1=0$，从而 $x_0=e$，所以该切线的方程是
$$y=\frac1ex.$$
平面图形 $D$ 的面积
$$A=\int_0^1(e^y-ey)\mathrm{d}y=\frac12e-1.$$
(2) 切线 $y=\dfrac xe$ 与 $x$ 轴及直线 $x=e$ 所围成的三角形绕直线 $x=e$ 旋转所得的圆锥体的体积为
$$V_1=\frac13\pi e^2.$$
曲线 $y=\ln x$ 与 $x$ 轴及直线 $x=e$ 所围成的图形绕直线 $x=e$ 旋转所得的旋转体的体积为
$$V_2=\int_0^1\pi(e-e^y)^2\mathrm{d}y=\frac\pi2(-e^2+4e-1),$$
因此，所求旋转体的体积为
$$V=V_1-V_2=\frac\pi6(5e^2-12e+3).$$`,
      exp: String.raw`参数方程用 $V=\pi\int y^2x'\mathrm{d}t$；绕非坐标轴旋转用微元法或换元。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch6-3-q8',
      point: ['第6章 定积分的应用', '旋转体体积（参数、极坐标、绕斜线）'],
      type: 'calc',
      score: 8,
      q: String.raw`求由曲线 $y=x^{\frac{3}{2}}$、直线 $x=4$ 及 $x$ 轴所围图形绕 $y$ 轴旋转而成的旋转体的体积.`,
      ans: String.raw`如图6－26，取 $x$ 为积分变量，则 $x$ 的变化范围为 $[0,4]$，因此体积为
$$V=\int_0^4 2\pi xf(x)\mathrm{d}x=\int_0^4 2\pi x^{\frac52}\mathrm{d}x=\frac{512}{7}\pi.$$`,
      exp: String.raw`参数方程用 $V=\pi\int y^2x'\mathrm{d}t$；绕非坐标轴旋转用微元法或换元。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch6-3-q9',
      point: ['第6章 定积分的应用', '旋转体体积（参数、极坐标、绕斜线）'],
      type: 'calc',
      score: 6,
      q: String.raw`求圆盘 $(x-2)^2+y^2\leqslant1$ 绕 $y$ 轴旋转而成的旋转体的体积.`,
      ans: String.raw`这是一个圆环面，可以看作由图形 $\{(x,y)\mid 0\leqslant x\leqslant2+\sqrt{1-y^2},-1\leqslant y\leqslant1\}$ 绕 $y$ 轴旋转所得的立体减去由图形 $\{(x,y)\mid 0\leqslant x\leqslant2-\sqrt{1-y^2},-1\leqslant y\leqslant1\}$ 绕 $y$ 轴旋转所得的立体，因此
$$V=\int_{-1}^1\pi(2+\sqrt{1-y^2})^2\mathrm{d}y-\int_{-1}^1\pi(2-\sqrt{1-y^2})^2\mathrm{d}y=8\pi\int_{-1}^1\sqrt{1-y^2}\mathrm{d}y$$
$$=8\pi\left[\frac y2\sqrt{1-y^2}+\frac12\arcsin y\right]_{-1}^1=4\pi^2.$$`,
      exp: String.raw`参数方程用 $V=\pi\int y^2x'\mathrm{d}t$；绕非坐标轴旋转用微元法或换元。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch6-3-q10',
      point: ['第6章 定积分的应用', '弧长'],
      type: 'calc',
      score: 6,
      q: String.raw`求抛物线 $y=\dfrac{1}{2}x^2$ 被圆 $x^2+y^2=3$ 所截下的有限部分的弧长.`,
      ans: String.raw`联立两曲线方程 $\begin{cases}y=\dfrac12x^2,\\x^2+y^2=3,\end{cases}$ 得到两曲线的交点为 $(-\sqrt2,1),(\sqrt2,1)$，因此
所求弧长为
$$s=\int_{-\sqrt2}^{\sqrt2}\sqrt{1+y'^2}\mathrm{d}x=\int_{-\sqrt2}^{\sqrt2}\sqrt{1+x^2}\mathrm{d}x$$
$$=\frac12\left[x\sqrt{1+x^2}+\ln(x+\sqrt{1+x^2})\right]_{-\sqrt2}^{\sqrt2}$$
$$=\sqrt6+\ln(\sqrt2+\sqrt3).$$`,
      exp: String.raw`用弧长公式，求交点定积分限。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch6-3-q11',
      point: ['第6章 定积分的应用', '物理应用综合'],
      type: 'calc',
      score: 6,
      q: String.raw`半径为 $r$ 的球沉入水中，球的上部与水面相切，球的密度与水相同，现将球从水中取出，需作多少功？`,
      ans: String.raw`取 $x$ 轴的正向铅直向上，沉入水中的球心为原点，并取 $x$ 为积分变量，则 $x$ 的变化范围为 $[-r,r]$. 对应区间 $[x,x+\mathrm{d}x]$ 的球的薄片的体积为
$$\mathrm{d}V=\pi(\sqrt{r^2-x^2})^2\mathrm{d}x=\pi(r^2-x^2)\mathrm{d}x,$$
由于该部分在水面以下重力与浮力的合力为零(因为球的密度与水的密度相同)，在水面以上移动距离为 $r+x$，故作功为
$$W=\int_{-r}^rg\pi(r^2-x^2)(r+x)\mathrm{d}x$$
$$=\int_{-r}^rg\pi r(r^2-x^2)\mathrm{d}x+\int_{-r}^rg\pi x(r^2-x^2)\mathrm{d}x$$
$$=2\pi gr\int_0^r(r^2-x^2)\mathrm{d}x=\frac43\pi gr^4.$$`,
      exp: String.raw`取微元，写微元功、压力或引力，注意坐标选取与积分限。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch6-3-q12',
      point: ['第6章 定积分的应用', '物理应用综合'],
      type: 'calc',
      score: 8,
      q: String.raw`边长为 $a$ 和 $b$ 的矩形薄板，与液面成 $\alpha$ 角斜沉于液体内，长边平行于液面而位于深 $h$ 处，设 $a>b$，液体的密度为 $\rho$，试求薄板每面所受的压力.`,
      ans: String.raw`如图6－27，记 $x$ 为薄板上点到近水面的长边的距离，取 $x$ 为积分变量，则 $x$ 的变化范围为 $[0,b]$，对应小区间 $[x,x+\mathrm{d}x]$，压强为 $\rho g(h+x\sin\alpha)$，面积为 $a\mathrm{d}x$，因此压力为
$$F=\int_0^b\rho ga(h+x\sin\alpha)\mathrm{d}x=\frac12\rho gab(2h+b\sin\alpha).$$`,
      exp: String.raw`取微元，写微元功、压力或引力，注意坐标选取与积分限。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch6-3-q13',
      point: ['第6章 定积分的应用', '物理应用综合'],
      type: 'calc',
      score: 8,
      q: String.raw`设星形线 $x=a\cos^3 t,y=a\sin^3 t$ 上每一点处的线密度的大小等于该点到原点距离的立方，在原点 $O$ 处有一单位质点，求星形线在第一象限的弧段对这质点的引力.`,
      ans: String.raw`取参数 $t$ 为积分变量，变化范围为 $\left[0,\dfrac\pi2\right]$，对应区间 $[t,t+\mathrm{d}t]$ 的弧长为
$$\mathrm{d}s=\sqrt{\left(\frac{\mathrm{d}x}{\mathrm{d}t}\right)^2+\left(\frac{\mathrm{d}y}{\mathrm{d}t}\right)^2}\mathrm{d}t=3a\cos t\sin t\mathrm{d}t,$$
该弧段质量为 $(a^2\cos^6t+a^2\sin^6t)^{\frac32}\mathrm{d}s=3a^4\cos t\sin t(\cos^6t+\sin^6t)^{\frac32}\mathrm{d}t$，该弧段与质点的引力大小为
$$G\frac{3a^4\cos t\sin t(\cos^6t+\sin^6t)^{\frac32}\mathrm{d}t}{a^2\cos^6t+a^2\sin^6t}=3Ga^2\cos t\sin t(\cos^6t+\sin^6t)^{\frac12}\mathrm{d}t,$$
因此曲线弧对这质点引力的水平方向分量、铅直方向分量分别为
$$F_x=\int_0^{\frac\pi2}\frac{a\cos^3t}{\sqrt{a^2\cos^6t+a^2\sin^6t}}3Ga^2\cos t\sin t(\cos^6t+\sin^6t)^{\frac12}\mathrm{d}t$$
$$=\int_0^{\frac\pi2}3Ga^2\cos^4t\sin t\mathrm{d}t=3Ga^2\left[-\frac{\cos^5t}{5}\right]_0^{\frac\pi2}=\frac35Ga^2,$$
$$F_y=\int_0^{\frac\pi2}\frac{a\sin^3t}{\sqrt{a^2\cos^6t+a^2\sin^6t}}3Ga^2\cos t\sin t(\cos^6t+\sin^6t)^{\frac12}\mathrm{d}t$$
$$=\int_0^{\frac\pi2}3Ga^2\cos t\sin^4t\mathrm{d}t=3Ga^2\left[\frac{\sin^5t}{5}\right]_0^{\frac\pi2}=\frac35Ga^2,$$
因此所求引力 $F=\left(\dfrac35Ga^2,\dfrac35Ga^2\right)$，即大小为 $\dfrac{3\sqrt2}{5}Ga^2$，方向角为 $\dfrac\pi4$.`,
      exp: String.raw`取微元，写微元功、压力或引力，注意坐标选取与积分限。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch6-3-q14',
      point: ['第6章 定积分的应用', '物理应用综合'],
      type: 'calc',
      score: 10,
      q: String.raw`某建筑工程打地基时，需用汽锤将桩打进土层. 汽锤每次击打，都要克服土层对桩的阻力作功. 设土层对桩的阻力的大小与桩被打进地下的深度成正比（比例系数为 $k,k>0$）. 汽锤第一次击打将桩打进地下 $a\ \mathrm{m}$. 根据设计方案，要求汽锤每次击打桩时所作的功与前一次击打时所作的功之比为常数 $r$（$0<r<1$）. 问
(1)汽锤击打桩 3 次后，可将桩打进地下多深？
(2)若击打次数不限，则汽锤至多能将桩打进地下多深？`,
      ans: String.raw`(1) 设第 $n$ 次击打后，桩被打进地下 $x_n$，第 $n$ 次击打时，汽锤克服阻力所作的功为 $W_n(n\in\mathbf{N}^*)$. 由题设，当桩被打进地下的深度为 $x$ 时，土层对桩的阻力的大小为 $kx$，所以
$$W_1=\int_0^{x_1}kx\mathrm{d}x=\frac k2x_1^2=\frac k2a^2,$$
$$W_2=\int_{x_1}^{x_2}kx\mathrm{d}x=\frac k2(x_2^2-x_1^2)=\frac k2(x_2^2-a^2).$$
由 $W_2=rW_1$，可得
$$x_2^2-a^2=ra^2,$$
即 $x_2^2=(1+r)a^2$.
$$W_3=\int_{x_2}^{x_3}kx\mathrm{d}x=\frac k2(x_3^2-x_2^2)=\frac k2\left[x_3^2-(1+r)a^2\right],$$
由 $W_3=rW_2=r^2W_1$，可得
$$x_3^2-(1+r)a^2=r^2a^2,$$
从而
$$x_3=\sqrt{1+r+r^2}a\ \mathrm{m}.$$
即汽锤击打桩3次后，可将桩打进地下 $\sqrt{1+r+r^2}a$ m.
(2) $W_n=\displaystyle\int_{x_{n-1}}^{x_n}kx\mathrm{d}x=\frac k2(x_n^2-x_{n-1}^2)$，由 $W_n=rW_{n-1}$，可得
$$x_n^2-x_{n-1}^2=r(x_{n-1}^2-x_{n-2}^2),$$
由(1)知 $x_2^2-x_1^2=ra^2$，因此 $x_n^2-x_{n-1}^2=r^{n-1}a^2$，从而由归纳法，可得
$$x_n=\sqrt{1+r+\cdots+r^{n-1}}a,$$
故
$$\lim_{n\to\infty}x_n=\lim_{n\to\infty}a\sqrt{\frac{1-r^n}{1-r}}=\frac{a}{\sqrt{1-r}},$$
即若击打次数不限，汽锤至多能将桩打进地下 $\dfrac{a}{\sqrt{1-r}}$ m.`,
      exp: String.raw`取微元，写微元功、压力或引力，注意坐标选取与积分限。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    }
  ]
};
