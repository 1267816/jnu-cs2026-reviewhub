/* 高等数学第3章 习题3-7 曲率。（11题）。 */
export default {
  id: 'ch3-7',
  name: '习题3-7 曲率',
  questions: [
    {
      id: 'ch3-7-q1',
      point: ['第3章 微分中值定理与导数的应用', '曲率与曲率半径计算'],
      type: 'calc',
      score: 6,
      q: String.raw`求椭圆 $4x^2+y^2=4$ 在点 $(0,2)$ 处的曲率。`,
      ans: String.raw`由 $8x+2yy'=0$ 知 $y'=\dfrac{-4x}{y},y''=\dfrac{-16}{y^3}$. 故 $y'\Big|_{x=0}=0,y''\Big|_{x=0}=-2$，故在点 $(0,2)$ 处的曲率为
$$K=\frac{|y''|}{(1+y'^2)^{\frac{3}{2}}}\Big|_{(0,2)}=2.$$`,
      exp: String.raw`用 $K=\dfrac{|y''|}{(1+y'^2)^{3/2}}$ 或参数式公式，再取倒数得曲率半径。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-7-q2',
      point: ['第3章 微分中值定理与导数的应用', '曲率与曲率半径计算'],
      type: 'calc',
      score: 6,
      q: String.raw`求曲线 $y=\ln\sec x$ 在点 $(x,y)$ 处的曲率及曲率半径。`,
      ans: String.raw`$y'=\dfrac{1}{\sec x}\cdot\sec x\tan x=\tan x,y''=\sec^2 x$. 故曲率
$$K=\frac{|y''|}{(1+y'^2)^{3/2}}=\frac{\sec^2 x}{(1+\tan^2 x)^{3/2}}=|\cos x|,$$
曲率半径 $\rho=\dfrac{1}{K}=|\sec x|$.`,
      exp: String.raw`用 $K=\dfrac{|y''|}{(1+y'^2)^{3/2}}$ 或参数式公式，再取倒数得曲率半径。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-7-q3',
      point: ['第3章 微分中值定理与导数的应用', '曲率与曲率半径计算'],
      type: 'calc',
      score: 6,
      q: String.raw`求抛物线 $y=x^2-4x+3$ 在其顶点处的曲率及曲率半径。`,
      ans: String.raw`抛物线的顶点为 $(2,-1)$，$y'=2x-4,y''=2$.
抛物线 $y=x^2-4x+3$ 在其顶点处的曲率
$$K=\frac{|y''|}{(1+y'^2)^{3/2}}\Big|_{(2,-1)}=2,$$
曲率半径 $\rho=\dfrac{1}{K}=\dfrac{1}{2}$.`,
      exp: String.raw`用 $K=\dfrac{|y''|}{(1+y'^2)^{3/2}}$ 或参数式公式，再取倒数得曲率半径。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-7-q4',
      point: ['第3章 微分中值定理与导数的应用', '曲率与曲率半径计算'],
      type: 'calc',
      score: 6,
      q: String.raw`求曲线 $x=a\cos^3 t,y=a\sin^3 t$ 在 $t=t_0$ 相应的点处的曲率。`,
      ans: String.raw`$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{\mathrm{d}y}{\mathrm{d}t}}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{3a\sin^2 t\cos t}{-3a\cos^2 t\sin t}=-\tan t$，
$$\frac{\mathrm{d}^2y}{\mathrm{d}x^2}=\frac{\dfrac{\mathrm{d}}{\mathrm{d}t}\left(\dfrac{\mathrm{d}y}{\mathrm{d}x}\right)}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\frac{-\sec^2 t}{-3a\cos^2 t\sin t}=\frac{1}{3a\sin t\cos^4 t}.$$
故曲线在 $t=t_0$ 处的曲率为
$$K=\frac{|y''|}{(1+y'^2)^{3/2}}\Big|_{t=t_0}=\frac{\left|\dfrac{1}{3a\sin t\cos^4 t}\right|}{\left[1+(-\tan t)^2\right]^{3/2}}\Big|_{t=t_0}=\frac{2}{|3a\sin(2t_0)|}.$$`,
      exp: String.raw`用 $K=\dfrac{|y''|}{(1+y'^2)^{3/2}}$ 或参数式公式，再取倒数得曲率半径。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-7-q5',
      point: ['第3章 微分中值定理与导数的应用', '曲率半径的最值与证明'],
      type: 'calc',
      score: 6,
      q: String.raw`对数曲线 $y=\ln x$ 上哪一点处的曲率半径最小？求出该点处的曲率半径。`,
      ans: String.raw`$y'=\dfrac{1}{x},y''=-\dfrac{1}{x^2}$. 曲线的曲率
$$K=\frac{|y''|}{(1+y'^2)^{\frac{3}{2}}}=\frac{\left|-\dfrac{1}{x^2}\right|}{\left[1+\left(\dfrac{1}{x}\right)^2\right]^{3/2}}=\frac{x}{(1+x^2)^{3/2}},$$
曲率半径为
$$\rho=\frac{(1+x^2)^{\frac{3}{2}}}{x}.$$
又 $\rho'=\dfrac{(1+x^2)^{\frac{1}{2}}(2x^2-1)}{x^2}$. 令 $\rho'=0$ 得驻点 $x_1=\dfrac{\sqrt2}{2},x_2=-\dfrac{\sqrt2}{2}$（舍去）.
当 $0<x<\dfrac{\sqrt2}{2}$ 时，$\rho'<0$，即 $\rho$ 在 $\left(0,\dfrac{\sqrt2}{2}\right)$ 上单调减少；当 $\dfrac{\sqrt2}{2}<x<+\infty$ 时，$\rho'>0$，即 $\rho$ 在 $\left[\dfrac{\sqrt2}{2},+\infty\right)$ 上单调增加. 因此在 $x=\dfrac{\sqrt2}{2}$ 处 $\rho$ 取得极小值；驻点惟一，从而 $\rho$ 的极小值就是最小值，因此最小的曲率半径为
$$\rho\Big|_{x=\frac{\sqrt2}{2}}=\frac{\left(1+\dfrac{1}{2}\right)^{\frac{3}{2}}}{\dfrac{\sqrt2}{2}}=\frac{3\sqrt3}{2}.$$`,
      exp: String.raw`先写曲率半径表达式，求导找驻点或化简为已知形式。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-7-q6',
      point: ['第3章 微分中值定理与导数的应用', '曲率半径的最值与证明'],
      type: 'calc',
      score: 8,
      q: String.raw`证明曲线 $y=a\operatorname{ch}\dfrac{x}{a}$ 在点 $(x,y)$ 处的曲率半径为 $\dfrac{y^2}{a}$。`,
      ans: String.raw`$y'=\mathrm{sh}\dfrac{x}{a},y''=\dfrac{1}{a}\mathrm{ch}\dfrac{x}{a}$，曲线在点 $(x,y)$ 处的曲率为
$$K=\frac{|y''|}{(1+y'^2)^{\frac{3}{2}}}=\frac{\left|\dfrac{1}{a}\mathrm{ch}\dfrac{x}{a}\right|}{\left(1+\mathrm{sh}^2\dfrac{x}{a}\right)^{\frac{3}{2}}}=\frac{1}{a\mathrm{ch}^2\dfrac{x}{a}},$$
曲率半径为 $\rho=\dfrac{1}{K}=a\mathrm{ch}^2\dfrac{x}{a}=\dfrac{y^2}{a}$.`,
      exp: String.raw`先写曲率半径表达式，求导找驻点或化简为已知形式。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch3-7-q7',
      point: ['第3章 微分中值定理与导数的应用', '曲率在物理问题中的应用'],
      type: 'calc',
      score: 8,
      q: String.raw`一飞机沿抛物线路径 $y=\dfrac{x^2}{10\ 000}$（$y$ 轴铅直向上，单位为 $\mathrm{m}$）做俯冲飞行。在坐标原点 $O$ 处飞机的速度为 $v=200\ \mathrm{m/s}$。飞行员体重 $G=70\ \mathrm{kg}$。求飞机俯冲至最低点即原点 $O$ 处时座椅对飞行员的反力。`,
      ans: String.raw`$y'=\dfrac{2x}{10\,000}=\dfrac{x}{5\,000},y''=\dfrac{1}{5\,000}$.
抛物线在坐标原点的曲率半径为
$$\rho=\frac{1}{K}\Big|_{x=0}=\frac{(1+y'^2)^{\frac{3}{2}}}{|y''|}\Big|_{x=0}=5\,000.$$
所以向心力为 $F_1=\dfrac{mv^2}{\rho}=\dfrac{70\times200^2}{5\,000}=560\ (\mathrm{N})$.
座椅对飞行员的反力 $F$ 等于飞行员的离心力及飞行员本身的重量对座椅的压力之和，因此
$$F=mg+F_1=70\times9.8+560=1\,246\ (\mathrm{N}).$$`,
      exp: String.raw`在指定点求曲率半径 $\rho$，用向心加速度 $\dfrac{v^2}{\rho}$ 结合牛顿第二定律求支持力或压力。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch3-7-q8',
      point: ['第3章 微分中值定理与导数的应用', '曲率在物理问题中的应用'],
      type: 'calc',
      score: 8,
      q: String.raw`汽车连同载重共 $5\ \mathrm{t}$，在抛物线拱桥上行驶，速度为 $21.6\ \mathrm{km/h}$，桥的跨度为 $10\ \mathrm{m}$，拱的矢高为 $0.25\ \mathrm{m}$（图3-37）。求汽车越过桥顶时对桥的压力。`,
      ans: String.raw`设立直角坐标系如图3-37所示，设抛物线拱桥方程为
$$y=ax^2.$$
由于抛物线过点 $(5,0.25)$，代入方程得 $a=\dfrac{y}{x^2}\Big|_{(5,0.25)}=\dfrac{0.25}{25}=0.01$.
$$y'=2ax,\quad y''=2a,$$
因此
$$y'\Big|_{x=0}=0,y''\Big|_{x=0}=0.02,$$
$$\rho\Big|_{x=0}=\frac{1}{K}\Big|_{x=0}=\frac{(1+y'^2)^{\frac{3}{2}}}{|y''|}\Big|_{x=0}=50.$$
汽车越过桥顶时对桥的压力为
$$F=mg-\frac{mv^2}{\rho}=5\times10^3\times9.8-\frac{5\times10^3\times\left(\dfrac{21.6\times10^3}{3\,600}\right)^2}{50}=45\,400\ (\mathrm{N}).$$`,
      exp: String.raw`在指定点求曲率半径 $\rho$，用向心加速度 $\dfrac{v^2}{\rho}$ 结合牛顿第二定律求支持力或压力。`,
      fig: 'assets/img/fig3-37.png',
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch3-7-q9',
      point: ['第3章 微分中值定理与导数的应用', '曲率圆方程'],
      type: 'calc',
      score: 6,
      q: String.raw`求曲线 $y=\ln x$ 在与 $x$ 轴交点处的曲率圆方程。`,
      ans: String.raw`解方程组 $\begin{cases}y=\ln x,\\y=0,\end{cases}$ 得曲线与 $x$ 轴的交点为 $(1,0)$.
$y'=\dfrac{1}{x},y''=-\dfrac{1}{x^2}$，故 $y'\Big|_{x=1}=1,y''\Big|_{x=1}=-1$.
设曲线在点 $(1,0)$ 处的曲率中心为 $(\alpha,\beta)$，则
$$\alpha=\left[x-\frac{y'(1+y'^2)}{y''}\right]_{(1,0)}=1-\frac{1\cdot(1+1^2)}{-1}=3,$$
$$\beta=\left[y+\frac{1+y'^2}{y''}\right]_{(1,0)}=0+\frac{1+1^2}{-1}=-2.$$
曲率半径
$$\rho=\frac{1}{K}\Big|_{x=1}=\frac{(1+y'^2)^{\frac{3}{2}}}{|y''|}\Big|_{x=1}=\frac{(1+1^2)^{\frac{3}{2}}}{1}=\sqrt8,$$
因此所求的曲率圆方程为 $(\xi-3)^2+(\eta+2)^2=8$.`,
      exp: String.raw`求曲率与曲率半径，确定曲率中心坐标（沿法线方向），写圆的方程。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-7-q10',
      point: ['第3章 微分中值定理与导数的应用', '曲率圆方程'],
      type: 'calc',
      score: 6,
      q: String.raw`求曲线 $y=\tan x$ 在点 $\left(\dfrac{\pi}{4},1\right)$ 处的曲率圆方程。`,
      ans: String.raw`$y'=\sec^2 x,y''=2\sec^2 x\tan x$，故 $y'\Big|_{x=\frac{\pi}{4}}=2,y''\Big|_{x=\frac{\pi}{4}}=4$.
设曲线在点 $\left(\dfrac{\pi}{4},1\right)$ 处的曲率中心的坐标为 $(\alpha,\beta)$，则
$$\alpha=\left[x-\frac{y'(1+y'^2)}{y''}\right]_{\left(\frac{\pi}{4},1\right)}=\frac{\pi}{4}-\frac{2(1+4)}{4}=\frac{\pi-10}{4},$$
$$\beta=\left[y+\frac{1+y'^2}{y''}\right]_{\left(\frac{\pi}{4},1\right)}=1+\frac{1+4}{4}=\frac{9}{4}.$$
曲率半径
$$\rho=\frac{1}{K}\Big|_{x=\frac{\pi}{4}}=\frac{(1+y'^2)^{\frac{3}{2}}}{|y''|}\Big|_{x=\frac{\pi}{4}}=\frac{5^{\frac{3}{2}}}{4},$$
因此所求的曲率圆方程为 $\left(\xi-\dfrac{\pi-10}{4}\right)^2+\left(\eta-\dfrac{9}{4}\right)^2=\dfrac{125}{16}$.`,
      exp: String.raw`求曲率与曲率半径，确定曲率中心坐标（沿法线方向），写圆的方程。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-7-q11',
      point: ['第3章 微分中值定理与导数的应用', '渐屈线方程'],
      type: 'calc',
      score: 6,
      q: String.raw`求抛物线 $y^2=2px$ 的渐屈线方程。`,
      ans: String.raw`由 $2yy'=2p$，及 $y'^2+yy''=0$ 知 $y'=\dfrac{p}{y},y''=-\dfrac{p^2}{y^3}$.
故抛物线 $y^2=2px$ 的渐屈线方程为
$$\begin{cases}
\alpha=x-\dfrac{y'(1+y'^2)}{y''}=x-\dfrac{\dfrac{p}{y}\left[1+\left(\dfrac{p}{y}\right)^2\right]}{-\dfrac{p^2}{y^3}}=\dfrac{3y^2}{2p}+p,\\[6pt]
\beta=y+\dfrac{1+y'^2}{y''}=y+\dfrac{1+\left(\dfrac{p}{y}\right)^2}{-\dfrac{p^2}{y^3}}=-\dfrac{y^3}{p^2},
\end{cases}$$
其中 $y$ 为参数，消去参数 $y$ 得渐屈线方程为
$$27p\beta^2=8(\alpha-p)^3.$$`,
      exp: String.raw`由曲线求曲率中心的参数式轨迹，消去参数得渐屈线方程。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    }
  ]
};
