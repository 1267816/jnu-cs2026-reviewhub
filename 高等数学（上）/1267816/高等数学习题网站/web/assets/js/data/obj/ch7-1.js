/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch7-1',
  name: '习题7-1 微分方程的基本概念',
  questions: [
    {
      id: 'o-ch7-1-q2',
      src: 'ch7-1-q2',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：$y=x^2\mathrm{e}^x$ 是微分方程 $y''-2y'+y=0$ 的解。`,
      ans: false,
      exp: String.raw`求所需阶数的导数代入方程左右两边化简验证。`,
      rubric: []
    },
    {
      id: 'o-ch7-1-q3-s1',
      src: 'ch7-1-q3',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`在下列各题中，验证所给二元方程所确定的函数为所给微分方程的解：
$(x-2y)y'=2x-y,x^2-xy+y^2=C$
______`,
      ans: String.raw`在方程 $x^2-xy+y^2=C$ 两端对 $x$ 求导，得
$$2x-(y+xy')+2yy'=0,$$
即 $(x-2y)y'=2x-y$. 故所给二元方程所确定的函数是微分方程的解.`,
      exp: String.raw`求所需阶数的导数代入方程左右两边化简验证。`,
      rubric: []
    },
    {
      id: 'o-ch7-1-q3-s2',
      src: 'ch7-1-q3',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`在下列各题中，验证所给二元方程所确定的函数为所给微分方程的解：
$(xy-x)y''+xy'^2+yy'-2y'=0,y=\ln(xy)$.
______`,
      ans: String.raw`在方程 $y=\ln(xy)$ 两端对 $x$ 求导，得
$$y'=\frac{y+xy'}{xy},$$
即 $(xy-x)y'-y=0$，再在上式两端对 $x$ 求导，得
$$(y+xy'-1)y'+(xy-x)y''-y'=0,$$
即 $(xy-x)y''+xy'^2+yy'-2y'=0$. 故所给二元方程所确定的函数是所给微分方程的解.`,
      exp: String.raw`求所需阶数的导数代入方程左右两边化简验证。`,
      rubric: []
    },
    {
      id: 'o-ch7-1-q4-s1',
      src: 'ch7-1-q4',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`在下列各题中，确定函数关系式中所含的参数，使函数满足所给的初值条件：
$x^2-y^2=C,y|_{x=0}=5$
______`,
      ans: String.raw`由 $y|_{x=0}=5$，将 $x=0,y=5$ 代入函数关系中，得 $C=-25$，即
$$x^2-y^2=-25.$$`,
      exp: String.raw`把初值代入通解及其导数，解方程组定常数。`,
      rubric: []
    },
    {
      id: 'o-ch7-1-q4-s2',
      src: 'ch7-1-q4',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`在下列各题中，确定函数关系式中所含的参数，使函数满足所给的初值条件：
$y=(C_1+C_2x)\mathrm{e}^{2x},y|_{x=0}=0,y'|_{x=0}=1$
______`,
      ans: String.raw`由 $y=(C_1+C_2x)\mathrm{e}^{2x}$，得
$$y'=(C_2+2C_1+2C_2x)\mathrm{e}^{2x}.$$
将 $x=0,y=0$ 及 $y'=1$ 代入以上两式，得
$$\begin{cases}0=C_1,\\1=C_2+2C_1,\end{cases}$$
故 $C_1=0,C_2=1,y=x\mathrm{e}^{2x}$.`,
      exp: String.raw`把初值代入通解及其导数，解方程组定常数。`,
      rubric: []
    },
    {
      id: 'o-ch7-1-q4-s3',
      src: 'ch7-1-q4',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`在下列各题中，确定函数关系式中所含的参数，使函数满足所给的初值条件：
$y=C_1\sin(x-C_2),y|_{x=\pi}=1,y'|_{x=\pi}=0$.
______`,
      ans: String.raw`由 $y=C_1\sin(x-C_2)$，得
$$y'=C_1\cos(x-C_2).$$
将 $x=\pi,y=1$ 及 $y'=0$ 代入以上两式，得
$$\begin{cases}1=C_1\sin(\pi-C_2)=C_1\sin C_2,&①\\0=C_1\cos(\pi-C_2)=-C_1\cos C_2.&②\end{cases}$$
由 $①^2+②^2$ 得 $C_1^2=1$，不妨取 $C_1=1$，由①式得 $C_2=2k\pi+\dfrac\pi2$，故
$$y=\sin\left(x-2k\pi-\frac\pi2\right)=-\cos x.$$
注　取 $C_1=-1$，可得相同的结果.`,
      exp: String.raw`把初值代入通解及其导数，解方程组定常数。`,
      rubric: []
    },
    {
      id: 'o-ch7-1-q5-s1',
      src: 'ch7-1-q5',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`写出由下列条件确定的曲线所满足的微分方程：
曲线在点 $(x,y)$ 处的切线的斜率等于该点横坐标的平方
______`,
      ans: String.raw`设曲线方程为 $y=y(x)$，它在点 $(x,y)$ 处的切线斜率为 $y'$，依条件，有
$$y'=x^2,$$
此为曲线方程所满足的微分方程.`,
      exp: String.raw`把切线斜率、法线条件或变化率翻译成 $y'$ 的等式，注意符号与坐标。`,
      rubric: []
    },
    {
      id: 'o-ch7-1-q5-s2',
      src: 'ch7-1-q5',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`写出由下列条件确定的曲线所满足的微分方程：
曲线上点 $P(x,y)$ 处的法线与 $x$ 轴的交点为 $Q$，且线段 $PQ$ 被 $y$ 轴平分.
______`,
      ans: String.raw`设曲线方程为 $y=y(x)$，因它在点 $P(x,y)$ 处的切线斜率为 $y'$，故该点处法线斜率为 $-\dfrac1{y'}$.
由条件知 $PQ$ 之中点位于 $y$ 轴上，故点 $Q$ 的坐标是 $(-x,0)$，于是有
$$\frac{y-0}{x-(-x)}=-\frac1{y'},$$
即微分方程 $yy'+2x=0$.`,
      exp: String.raw`把切线斜率、法线条件或变化率翻译成 $y'$ 的等式，注意符号与坐标。`,
      rubric: []
    },
    {
      id: 'o-ch7-1-q6',
      src: 'ch7-1-q6',
      point: ['第7章 微分方程', '微分方程基本概念与可分离变量方程'],
      type: 'choice',
      score: 2,
      q: String.raw`某种气体的压强 $p$ 对温度 $T$ 的变化率与压强成正比、与温度的平方成反比（比例系数 $k$），用微分方程表示为______。`,
      opts: [String.raw`$-\mathrm{e}^{-x}(x+1)+C$`, String.raw`$\dfrac{\mathrm{d}p}{\mathrm{d}T}=k\dfrac{p}{T^2}$`, String.raw`$-x\cos x+\sin x+C$`, String.raw`$\arccos\dfrac{1}{|x|}+C$`],
      ans: 'B',
      exp: String.raw`把切线斜率、法线条件或变化率翻译成 $y'$ 的等式，注意符号与坐标。`,
      rubric: []
    }
  ]
};
