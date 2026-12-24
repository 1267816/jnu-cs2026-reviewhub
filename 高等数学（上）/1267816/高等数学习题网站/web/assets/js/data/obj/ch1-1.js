/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch1-1',
  name: '习题 1-1 映射与函数',
  questions: [
    {
      id: 'o-ch1-1-q1-s1',
      src: 'ch1-1-q1',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的自然定义域：
$y=\sqrt{3x+2}$
（　）`,
      opts: [String.raw`$\left[-\dfrac{2}{3},+\infty\right)$`, String.raw`$(-1,+\infty)$`, String.raw`$-40^\circ$`, String.raw`$y=e^{x-1}-2$`],
      ans: 'A',
      exp: String.raw`先分别写出各部分有意义的条件，再取交集：分母不为零，偶次根号下非负，对数真数为正，反正弦自变量在 $[-1,1]$ 内，正切角不等于 $k\pi+\dfrac{\pi}{2}$。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q1-s2',
      src: 'ch1-1-q1',
      point: ['第1章 函数与极限', '函数'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列函数的自然定义域：
$y=\dfrac{1}{1-x^2}$
______`,
      ans: String.raw`由 $1-x^2\ne0$ 得 $x\ne\pm1$，定义域为 $(-\infty,-1)\cup(-1,1)\cup(1,+\infty)$。`,
      exp: String.raw`先分别写出各部分有意义的条件，再取交集：分母不为零，偶次根号下非负，对数真数为正，反正弦自变量在 $[-1,1]$ 内，正切角不等于 $k\pi+\dfrac{\pi}{2}$。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q1-s3',
      src: 'ch1-1-q1',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的自然定义域：
$y=\dfrac{1}{x}\sqrt{1-x^2}$
（　）`,
      opts: [String.raw`$(-\infty,0)\cup(0,3]$`, String.raw`$\left[-\dfrac{2}{3},+\infty\right)$`, String.raw`$[-1,0)\cup(0,1]$`, String.raw`$(-\infty,0)\cup(0,+\infty)$`],
      ans: 'C',
      exp: String.raw`先分别写出各部分有意义的条件，再取交集：分母不为零，偶次根号下非负，对数真数为正，反正弦自变量在 $[-1,1]$ 内，正切角不等于 $k\pi+\dfrac{\pi}{2}$。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q1-s4',
      src: 'ch1-1-q1',
      point: ['第1章 函数与极限', '函数'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列函数的自然定义域：
$y=\dfrac{1}{\sqrt{4-x^2}}$
______`,
      ans: String.raw`由 $4-x^2>0$ 得 $-2<x<2$，定义域为 $(-2,2)$。`,
      exp: String.raw`先分别写出各部分有意义的条件，再取交集：分母不为零，偶次根号下非负，对数真数为正，反正弦自变量在 $[-1,1]$ 内，正切角不等于 $k\pi+\dfrac{\pi}{2}$。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q1-s5',
      src: 'ch1-1-q1',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的自然定义域：
$y=\sin\sqrt{x}$
（　）`,
      opts: [String.raw`$[0,+\infty)$`, String.raw`$(-\infty,0]$`, String.raw`$(-\infty,1)$`, String.raw`$(0,+\infty)$`],
      ans: 'A',
      exp: String.raw`先分别写出各部分有意义的条件，再取交集：分母不为零，偶次根号下非负，对数真数为正，反正弦自变量在 $[-1,1]$ 内，正切角不等于 $k\pi+\dfrac{\pi}{2}$。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q1-s6',
      src: 'ch1-1-q1',
      point: ['第1章 函数与极限', '函数'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列函数的自然定义域：
$y=\tan(x+1)$
______`,
      ans: String.raw`由 $x+1\ne k\pi+\dfrac{\pi}{2}\ (k\in\mathbf{Z})$ 得 $x\ne\left(k+\dfrac{1}{2}\right)\pi-1$，定义域为 $\left\{x\ \middle|\ x\ne\left(k+\dfrac{1}{2}\right)\pi-1,\ k\in\mathbf{Z}\right\}$。`,
      exp: String.raw`先分别写出各部分有意义的条件，再取交集：分母不为零，偶次根号下非负，对数真数为正，反正弦自变量在 $[-1,1]$ 内，正切角不等于 $k\pi+\dfrac{\pi}{2}$。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q1-s7',
      src: 'ch1-1-q1',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的自然定义域：
$y=\arcsin(x-3)$
（　）`,
      opts: [String.raw`$[0,1]$`, String.raw`$[1,e]$`, String.raw`$[2,4]$`, String.raw`$(-2,2)$`],
      ans: 'C',
      exp: String.raw`先分别写出各部分有意义的条件，再取交集：分母不为零，偶次根号下非负，对数真数为正，反正弦自变量在 $[-1,1]$ 内，正切角不等于 $k\pi+\dfrac{\pi}{2}$。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q1-s8',
      src: 'ch1-1-q1',
      point: ['第1章 函数与极限', '函数'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列函数的自然定义域：
$y=\sqrt{3-x}+\arctan\dfrac{1}{x}$
______`,
      ans: String.raw`由 $3-x\ge0$ 且 $x\ne0$ 得定义域为 $(-\infty,0)\cup(0,3]$。`,
      exp: String.raw`先分别写出各部分有意义的条件，再取交集：分母不为零，偶次根号下非负，对数真数为正，反正弦自变量在 $[-1,1]$ 内，正切角不等于 $k\pi+\dfrac{\pi}{2}$。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q1-s9',
      src: 'ch1-1-q1',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的自然定义域：
$y=\ln(x+1)$
（　）`,
      opts: [String.raw`$(-1,+\infty)$`, String.raw`$-40^\circ$`, String.raw`$y=e^{x-1}-2$`, String.raw`$(-\infty,0]$`],
      ans: 'A',
      exp: String.raw`先分别写出各部分有意义的条件，再取交集：分母不为零，偶次根号下非负，对数真数为正，反正弦自变量在 $[-1,1]$ 内，正切角不等于 $k\pi+\dfrac{\pi}{2}$。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q1-s10',
      src: 'ch1-1-q1',
      point: ['第1章 函数与极限', '函数'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列函数的自然定义域：
$y=e^{\frac{1}{x}}$
______`,
      ans: String.raw`由 $x\ne0$ 得定义域为 $(-\infty,0)\cup(0,+\infty)$。`,
      exp: String.raw`先分别写出各部分有意义的条件，再取交集：分母不为零，偶次根号下非负，对数真数为正，反正弦自变量在 $[-1,1]$ 内，正切角不等于 $k\pi+\dfrac{\pi}{2}$。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q2',
      src: 'ch1-1-q2',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 3,
      q: String.raw`下列各组函数中，$f(x)$ 与 $g(x)$ 相同的是（　）。`,
      opts: [String.raw`$f(x)=\lg x^2,\ g(x)=2\lg x$`, String.raw`$f(x)=x,\ g(x)=\sqrt{x^2}$`, String.raw`$f(x)=\sqrt[3]{x^4-x^3},\ g(x)=x\sqrt[3]{x-1}$`, String.raw`$f(x)=1,\ g(x)=\sec^2x-\tan^2x$`],
      ans: 'C',
      exp: String.raw`两个函数相同，当且仅当定义域相同且对应法则相同；定义域优先判断。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q4-s1',
      src: 'ch1-1-q4',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 3,
      q: String.raw`试证下列函数在指定区间内的单调性：
$y=\dfrac{x}{1-x},\ (-\infty,1)$
（　）`,
      opts: [String.raw`$(-\infty,0]$`, String.raw`$(0,+\infty)$`, String.raw`$(-\infty,1)$`, String.raw`$[0,+\infty)$`],
      ans: 'C',
      exp: String.raw`按定义作差，判断差的符号；作差后通分或拆成两个明显为正的部分。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q4-s2',
      src: 'ch1-1-q4',
      point: ['第1章 函数与极限', '函数'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`试证下列函数在指定区间内的单调性：
$y=x+\ln x,\ (0,+\infty)$
______`,
      ans: String.raw`设 $0<x_1<x_2$。因为
$$f(x_2)-f(x_1)=(x_2-x_1)+(\ln x_2-\ln x_1)=(x_2-x_1)+\ln\frac{x_2}{x_1}>0,$$
所以 $f(x_2)>f(x_1)$，$f(x)$ 在 $(0,+\infty)$ 内单调增加。`,
      exp: String.raw`按定义作差，判断差的符号；作差后通分或拆成两个明显为正的部分。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q6-s1',
      src: 'ch1-1-q6',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 3,
      q: String.raw`设下面所考虑的函数都是定义在区间 $(-l,l)$ 上的。证明：
两个偶函数的和是偶函数，两个奇函数的和是奇函数
（　）`,
      opts: [String.raw`$G$`, String.raw`$2$`, String.raw`$H$`, String.raw`$y$`],
      ans: 'A',
      exp: String.raw`按奇偶性定义，把 $-x$ 代入所构造的新函数，与 $F(x)$ 或 $-F(x)$ 比较。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q6-s2',
      src: 'ch1-1-q6',
      point: ['第1章 函数与极限', '函数'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`设下面所考虑的函数都是定义在区间 $(-l,l)$ 上的。证明：
两个偶函数的乘积是偶函数，两个奇函数的乘积是偶函数，偶函数与奇函数的乘积是奇函数
______`,
      ans: String.raw`设 $f_1,f_2$ 都是偶函数，令 $F(x)=f_1(x)f_2(x)$，则 $F(-x)=f_1(-x)f_2(-x)=f_1(x)f_2(x)=F(x)$，故 $F$ 是偶函数。设 $g_1,g_2$ 都是奇函数，令 $G(x)=g_1(x)g_2(x)$，则 $G(-x)=[-g_1(x)][-g_2(x)]=g_1(x)g_2(x)=G(x)$，故 $G$ 是偶函数。设 $f$ 为偶函数、$g$ 为奇函数，令 $H(x)=f(x)g(x)$，则 $H(-x)=f(-x)g(-x)=f(x)[-g(x)]=-H(x)$，故 $H$ 是奇函数。`,
      exp: String.raw`按奇偶性定义，把 $-x$ 代入所构造的新函数，与 $F(x)$ 或 $-F(x)$ 比较。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q7',
      src: 'ch1-1-q7',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 3,
      q: String.raw`下列函数中为奇函数的是（　）。`,
      opts: [String.raw`$y=x^2(1-x^2)$`, String.raw`$y=3x^2-x^3$`, String.raw`$y=\dfrac{1-x^2}{1+x^2}$`, String.raw`$y=x(x-1)(x+1)$`],
      ans: 'D',
      exp: String.raw`定义域都是关于原点对称的区间，直接计算 $f(-x)$ 并与 $f(x)$、$-f(x)$ 比较。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q8',
      src: 'ch1-1-q8',
      point: ['第1章 函数与极限', '函数'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：函数 $y=x\cos x$ 是周期函数。`,
      ans: false,
      exp: String.raw`$\cos(\omega x+\varphi)$、$\sin(\omega x+\varphi)$ 的周期为 $\dfrac{2\pi}{|\omega|}$；$x\cos x$ 的振幅随 $x$ 变化，不可能周期重复。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q9-s1',
      src: 'ch1-1-q9',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的反函数：
$y=\sqrt[3]{x+1}$
（　）`,
      opts: [String.raw`$(-2,2)$`, String.raw`$(-\infty,0]$`, String.raw`$y=x^3-1$`, String.raw`$(-\infty,1)$`],
      ans: 'C',
      exp: String.raw`先从 $y=f(x)$ 中解出 $x$，再交换 $x,y$；必要时写出反函数的定义域（即原函数的值域）。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q9-s2',
      src: 'ch1-1-q9',
      point: ['第1章 函数与极限', '函数'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列函数的反函数：
$y=\dfrac{1-x}{1+x}$
______`,
      ans: String.raw`由 $y=\dfrac{1-x}{1+x}$ 得 $x=\dfrac{1-y}{1+y}$，反函数为 $y=\dfrac{1-x}{1+x}\ (x\ne-1)$。`,
      exp: String.raw`先从 $y=f(x)$ 中解出 $x$，再交换 $x,y$；必要时写出反函数的定义域（即原函数的值域）。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q9-s3',
      src: 'ch1-1-q9',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的反函数：
$y=\dfrac{ax+b}{cx+d}\ (ad-bc\ne0)$
（　）`,
      opts: [String.raw`$y=\dfrac{b-dx}{cx-a}\ \left(x\ne\dfrac{a}{c}\right)$`, String.raw`$F=1.8\times(-5)+32=23^\circ\mathrm{F}$`, String.raw`$y=\dfrac{1}{3}\arcsin\dfrac{x}{2},\ x\in[-2,2]$`, String.raw`$y=\log_2\dfrac{x}{1-x},\ x\in(0,1)$`],
      ans: 'A',
      exp: String.raw`先从 $y=f(x)$ 中解出 $x$，再交换 $x,y$；必要时写出反函数的定义域（即原函数的值域）。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q9-s4',
      src: 'ch1-1-q9',
      point: ['第1章 函数与极限', '函数'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列函数的反函数：
$y=2\sin3x\ \left(-\dfrac{\pi}{6}\le x\le\dfrac{\pi}{6}\right)$
______`,
      ans: String.raw`由 $y=2\sin3x$ 得 $\sin3x=\dfrac{y}{2}$，$x=\dfrac{1}{3}\arcsin\dfrac{y}{2}$；原函数值域为 $[-2,2]$，反函数为 $y=\dfrac{1}{3}\arcsin\dfrac{x}{2},\ x\in[-2,2]$。`,
      exp: String.raw`先从 $y=f(x)$ 中解出 $x$，再交换 $x,y$；必要时写出反函数的定义域（即原函数的值域）。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q9-s5',
      src: 'ch1-1-q9',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的反函数：
$y=1+\ln(x+2)$
（　）`,
      opts: [String.raw`$(-1,+\infty)$`, String.raw`$-40^\circ$`, String.raw`$y=e^{x-1}-2$`, String.raw`$(-\infty,0]$`],
      ans: 'C',
      exp: String.raw`先从 $y=f(x)$ 中解出 $x$，再交换 $x,y$；必要时写出反函数的定义域（即原函数的值域）。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q9-s6',
      src: 'ch1-1-q9',
      point: ['第1章 函数与极限', '函数'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列函数的反函数：
$y=\dfrac{2^x}{2^x+1}$
______`,
      ans: String.raw`由 $y=\dfrac{2^x}{2^x+1}$ 得 $2^x=\dfrac{y}{1-y}$，$x=\log_2\dfrac{y}{1-y}$；原函数值域为 $(0,1)$，反函数为 $y=\log_2\dfrac{x}{1-x},\ x\in(0,1)$。`,
      exp: String.raw`先从 $y=f(x)$ 中解出 $x$，再交换 $x,y$；必要时写出反函数的定义域（即原函数的值域）。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q11',
      src: 'ch1-1-q11',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 2,
      q: String.raw`由 $y=u^2,\ u=\sin x$ 构成复合函数，则当 $x=\dfrac{\pi}{3}$ 时函数值为______。`,
      opts: [String.raw`$\dfrac{3}{4}$`, String.raw`$-29$`, String.raw`$\dfrac{1}{2}$`, String.raw`$\dfrac{5}{4}$`],
      ans: 'A',
      exp: String.raw`把中间变量代入外层函数得到复合函数，再代入 $x_1,x_2$。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q12',
      src: 'ch1-1-q12',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 3,
      q: String.raw`设 $f(x)$ 的定义域为 $[0,1]$，则 $f(x^2)$ 的定义域是（　）。`,
      opts: [String.raw`$[-1,1]$`, String.raw`$[0,1]$`, String.raw`$[0,+\infty)$`, String.raw`$[-1,0]$`],
      ans: 'A',
      exp: String.raw`把内层函数整体看成 $f$ 的自变量，令其落在 $[0,1]$ 内解不等式；第(4)题取两个区间的交集，需按 $a$ 与 $\dfrac{1}{2}$ 的大小分类。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q16-s1',
      src: 'ch1-1-q16',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 3,
      q: String.raw`求联系华氏温度（用 $F$ 表示）和摄氏温度（用 $C$ 表示）的转换公式，并求
$90^\circ\mathrm{F}$ 的等价摄氏温度和 $-5^\circ\mathrm{C}$ 的等价华氏温度
（　）`,
      opts: [String.raw`$F=1.8\times(-5)+32=23^\circ\mathrm{F}$`, String.raw`$y=\dfrac{b-dx}{cx-a}\ \left(x\ne\dfrac{a}{c}\right)$`, String.raw`$(-\infty,0)\cup(0,+\infty)$`, String.raw`$y=\dfrac{1-x}{1+x}\ (x\ne-1)$`],
      ans: 'A',
      exp: String.raw`用两个已知点 $(0,32)$、$(100,212)$ 确定一次函数；读数相同即解 $t=1.8t+32$。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q16-s2',
      src: 'ch1-1-q16',
      point: ['第1章 函数与极限', '函数'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求联系华氏温度（用 $F$ 表示）和摄氏温度（用 $C$ 表示）的转换公式，并求
是否存在一个温度值，使华氏温度计和摄氏温度计的读数是一样的？如果存在，那么该温度值是多少？
______`,
      ans: String.raw`令 $t=1.8t+32$，解得 $t=-40$。所以华氏 $-40^\circ$ 与摄氏 $-40^\circ$ 读数相同。`,
      exp: String.raw`用两个已知点 $(0,32)$、$(100,212)$ 确定一次函数；读数相同即解 $t=1.8t+32$。`,
      rubric: []
    }
  ]
};
