/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch2-1',
  name: '习题2-1 导数概念',
  questions: [
    {
      id: 'o-ch2-1-q3-s1',
      src: 'ch2-1-q3',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`设某工厂生产 $x$ 件产品的成本为
$$C(x)=2000+100x-0.1x^2$$（元），
这函数 $C(x)$ 称为成本函数，成本函数 $C(x)$ 的导数 $C'(x)$ 在经济学中称为边际成本。试求
当生产 100 件产品时的边际成本
______`,
      ans: String.raw`$C'(x)=100-0.2x$，
$$C'(100)=100-20=80$$（元/件）.`,
      exp: String.raw`先写增量比的极限，再把结果解释为瞬时速度、冷却速度或边际成本，注意平均量取极限得瞬时量。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q3-s2',
      src: 'ch2-1-q3',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 5,
      q: String.raw`设某工厂生产 $x$ 件产品的成本为
$$C(x)=2000+100x-0.1x^2$$（元），
这函数 $C(x)$ 称为成本函数，成本函数 $C(x)$ 的导数 $C'(x)$ 在经济学中称为边际成本。试求
生产第 101 件产品的成本，并与(1)中求得的边际成本作比较，说明边际成本的实际意义
（　）`,
      opts: [String.raw`$x$`, String.raw`$12$`, String.raw`$n!$`, String.raw`$(2,4)$`],
      ans: 'A',
      exp: String.raw`先写增量比的极限，再把结果解释为瞬时速度、冷却速度或边际成本，注意平均量取极限得瞬时量。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q6',
      src: 'ch2-1-q6',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 3,
      q: String.raw`设 $f'(x_0)$ 存在，下列极限中表示 $2f'(x_0)$ 的是（　）。`,
      opts: [String.raw`$\lim\limits_{\Delta x\to0}\dfrac{f(x_0-\Delta x)-f(x_0)}{\Delta x}$`, String.raw`$\lim\limits_{h\to0}\dfrac{f(x_0+h)-f(x_0)}{h}$`, String.raw`$\lim\limits_{h\to0}\dfrac{f(x_0+h)-f(x_0-h)}{h}$`, String.raw`$\lim\limits_{x\to0}\dfrac{f(x)}{x}$（其中 $f(0)=0$，$f'(0)$ 存在）`],
      ans: 'C',
      exp: String.raw`把极限变形为 $\dfrac{f(x_0+\Delta x)-f(x_0)}{\Delta x}$ 的倍数，注意自变量增量的符号与系数。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q9-s1',
      src: 'ch2-1-q9',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=x^4$
（　）`,
      opts: [String.raw`$y'=4x^3$`, String.raw`$y=x^{\frac{2}{3}},y'=\dfrac{2}{3}x^{-\frac{1}{3}}$`, String.raw`$y'=1.6x^{0.6}$`, String.raw`$y=x^{-\frac{1}{2}},y'=-\dfrac{1}{2}x^{-\frac{3}{2}}$`],
      ans: 'A',
      exp: String.raw`把根式、分式都写成幂函数 $x^\mu$，用 $(x^\mu)'=\mu x^{\mu-1}$。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q9-s2',
      src: 'ch2-1-q9',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\sqrt[3]{x^2}$
（　）`,
      opts: [String.raw`$y'=1.6x^{0.6}$`, String.raw`$y=x^{\frac{2}{3}},y'=\dfrac{2}{3}x^{-\frac{1}{3}}$`, String.raw`$y=x^{-\frac{1}{2}},y'=-\dfrac{1}{2}x^{-\frac{3}{2}}$`, String.raw`$y=x^{-2},y'=-2x^{-3}$`],
      ans: 'B',
      exp: String.raw`把根式、分式都写成幂函数 $x^\mu$，用 $(x^\mu)'=\mu x^{\mu-1}$。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q9-s3',
      src: 'ch2-1-q9',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=x^{1.6}$
（　）`,
      opts: [String.raw`$y=x^{-\frac{1}{2}},y'=-\dfrac{1}{2}x^{-\frac{3}{2}}$`, String.raw`$y=x^{-2},y'=-2x^{-3}$`, String.raw`$y'=1.6x^{0.6}$`, String.raw`$y=x^{\frac{16}{5}},y'=\dfrac{16}{5}x^{\frac{11}{5}}$`],
      ans: 'C',
      exp: String.raw`把根式、分式都写成幂函数 $x^\mu$，用 $(x^\mu)'=\mu x^{\mu-1}$。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q9-s4',
      src: 'ch2-1-q9',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\dfrac{1}{\sqrt{x}}$
（　）`,
      opts: [String.raw`$y=x^{-2},y'=-2x^{-3}$`, String.raw`$y=x^{\frac{16}{5}},y'=\dfrac{16}{5}x^{\frac{11}{5}}$`, String.raw`$y=x^{2+\frac{2}{3}-\frac{5}{2}}=x^{\frac{1}{6}},y'=\dfrac{1}{6}x^{-\frac{5}{6}}$`, String.raw`$y=x^{-\frac{1}{2}},y'=-\dfrac{1}{2}x^{-\frac{3}{2}}$`],
      ans: 'D',
      exp: String.raw`把根式、分式都写成幂函数 $x^\mu$，用 $(x^\mu)'=\mu x^{\mu-1}$。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q9-s5',
      src: 'ch2-1-q9',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\dfrac{1}{x^2}$
（　）`,
      opts: [String.raw`$y=x^{-2},y'=-2x^{-3}$`, String.raw`$y=x^{\frac{16}{5}},y'=\dfrac{16}{5}x^{\frac{11}{5}}$`, String.raw`$y=x^{2+\frac{2}{3}-\frac{5}{2}}=x^{\frac{1}{6}},y'=\dfrac{1}{6}x^{-\frac{5}{6}}$`, String.raw`$y'=4x^3$`],
      ans: 'A',
      exp: String.raw`把根式、分式都写成幂函数 $x^\mu$，用 $(x^\mu)'=\mu x^{\mu-1}$。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q9-s6',
      src: 'ch2-1-q9',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=x^3\sqrt[5]{x}$
（　）`,
      opts: [String.raw`$y=x^{2+\frac{2}{3}-\frac{5}{2}}=x^{\frac{1}{6}},y'=\dfrac{1}{6}x^{-\frac{5}{6}}$`, String.raw`$y=x^{\frac{16}{5}},y'=\dfrac{16}{5}x^{\frac{11}{5}}$`, String.raw`$y'=4x^3$`, String.raw`$y=x^{\frac{2}{3}},y'=\dfrac{2}{3}x^{-\frac{1}{3}}$`],
      ans: 'B',
      exp: String.raw`把根式、分式都写成幂函数 $x^\mu$，用 $(x^\mu)'=\mu x^{\mu-1}$。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q9-s7',
      src: 'ch2-1-q9',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\dfrac{x^2\sqrt[3]{x^2}}{\sqrt{x^5}}$.
（　）`,
      opts: [String.raw`$y'=4x^3$`, String.raw`$y=x^{\frac{2}{3}},y'=\dfrac{2}{3}x^{-\frac{1}{3}}$`, String.raw`$y=x^{2+\frac{2}{3}-\frac{5}{2}}=x^{\frac{1}{6}},y'=\dfrac{1}{6}x^{-\frac{5}{6}}$`, String.raw`$y'=1.6x^{0.6}$`],
      ans: 'C',
      exp: String.raw`把根式、分式都写成幂函数 $x^\mu$，用 $(x^\mu)'=\mu x^{\mu-1}$。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q10',
      src: 'ch2-1-q10',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 2,
      q: String.raw`已知物体的运动规律为 $s=t^3$ m，则物体在 $t=2$ s 时的速度为______m/s。`,
      opts: [String.raw`$n!$`, String.raw`$(2,4)$`, String.raw`$\dfrac{v_0}{g}$`, String.raw`$12$`],
      ans: 'D',
      exp: String.raw`路程对时间的导数就是瞬时速度，先求导再代入 $t=2$。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q11',
      src: 'ch2-1-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若 $f(x)$ 为偶函数且 $f'(0)$ 存在，则 $f'(0)=0$。`,
      ans: true,
      exp: String.raw`由 $f'(0)=\lim\limits_{\Delta x\to0}\dfrac{f(\Delta x)-f(0)}{\Delta x}$，利用偶函数 $f(-\Delta x)=f(\Delta x)$ 与 $f'(0)$ 存在，比较 $\Delta x\to0^+$ 与 $0^-$ 的极限。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q12',
      src: 'ch2-1-q12',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 3,
      q: String.raw`曲线 $y=\sin x$ 在 $x=\dfrac{2\pi}{3}$ 处的切线斜率为（　）。`,
      opts: [String.raw`$-\dfrac{1}{2}$`, String.raw`$\dfrac{1}{2}$`, String.raw`$-1$`, String.raw`$\dfrac{\sqrt{3}}{2}$`],
      ans: 'A',
      exp: String.raw`切线斜率就是导数值，先求导再代入给定横坐标。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q14',
      src: 'ch2-1-q14',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 2,
      q: String.raw`曲线 $y=\mathrm{e}^x$ 在点 $(0,1)$ 处的切线方程为______。`,
      opts: [String.raw`$x-y+1=0$`, String.raw`$4-\dfrac{1}{x^2}$`, String.raw`$207360$`, String.raw`$(2,4)$`],
      ans: 'A',
      exp: String.raw`求导得切线斜率，用点斜式写切线方程，法线斜率取负倒数；平行切线令两处斜率相等。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q15',
      src: 'ch2-1-q15',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 2,
      q: String.raw`在抛物线 $y=x^2$ 上，切线平行于过 $x_1=1$ 与 $x_2=3$ 两点割线的点为______。`,
      opts: [String.raw`$\dfrac{v_0}{g}$`, String.raw`$(2,4)$`, String.raw`$207360$`, String.raw`$4-\dfrac{1}{x^2}$`],
      ans: 'B',
      exp: String.raw`求导得切线斜率，用点斜式写切线方程，法线斜率取负倒数；平行切线令两处斜率相等。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q16',
      src: 'ch2-1-q16',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 3,
      q: String.raw`关于 $y=|\sin x|$ 与 $y=\begin{cases}x^2\sin\dfrac{1}{x},&x\ne0,\\0,&x=0\end{cases}$ 在 $x=0$ 处的连续性与可导性，正确的是（　）。`,
      opts: [String.raw`两者都连续且可导`, String.raw`前者连续不可导，后者连续且可导`, String.raw`前者连续且可导，后者连续不可导`, String.raw`两者都连续但都不可导`],
      ans: 'B',
      exp: String.raw`分段点先看左右极限判断连续性，再分别按定义求左右导数；左右导数存在且相等才可导。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q17',
      src: 'ch2-1-q17',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 3,
      q: String.raw`设 $f(x)=\begin{cases}x^2,&x\leqslant1,\\ax+b,&x>1.\end{cases}$ 若 $f(x)$ 在 $x=1$ 处连续且可导，则 $(a,b)=$（　）。`,
      opts: [String.raw`$(2,-1)$`, String.raw`$(1,0)$`, String.raw`$(2,1)$`, String.raw`$(-2,1)$`],
      ans: 'A',
      exp: String.raw`分段点先看左右极限判断连续性，再分别按定义求左右导数；左右导数存在且相等才可导。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q18',
      src: 'ch2-1-q18',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 3,
      q: String.raw`设 $f(x)=\begin{cases}-x,&x<0,\\x^2,&x\geqslant0.\end{cases}$ 关于 $f'_-(0),f'_+(0)$ 及 $f'(0)$ 正确的是（　）。`,
      opts: [String.raw`$f'_-(0)=-1,\ f'_+(0)=0$，$f'(0)$ 不存在`, String.raw`$f'_-(0)=0,\ f'_+(0)=-1$，$f'(0)$ 不存在`, String.raw`$f'_-(0)=1,\ f'_+(0)=0$，$f'(0)=0$`, String.raw`$f'_-(0)=f'_+(0)=-1$，$f'(0)=-1$`],
      ans: 'A',
      exp: String.raw`分段点先看左右极限判断连续性，再分别按定义求左右导数；左右导数存在且相等才可导。`,
      rubric: []
    }
  ]
};
