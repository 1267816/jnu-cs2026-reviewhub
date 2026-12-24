/* 高等数学（上）第1章 习题 1-1 映射与函数（18题）。 */
export default {
  id: 'ch1-1',
  name: '习题 1-1 映射与函数',
  questions: [
    {
      id: 'ch1-1-q1',
      point: ['第1章 函数与极限', '函数自然定义域'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数的自然定义域：
(1) $y=\sqrt{3x+2}$；
(2) $y=\dfrac{1}{1-x^2}$；
(3) $y=\dfrac{1}{x}\sqrt{1-x^2}$；
(4) $y=\dfrac{1}{\sqrt{4-x^2}}$；
(5) $y=\sin\sqrt{x}$；
(6) $y=\tan(x+1)$；
(7) $y=\arcsin(x-3)$；
(8) $y=\sqrt{3-x}+\arctan\dfrac{1}{x}$；
(9) $y=\ln(x+1)$；
(10) $y=e^{\frac{1}{x}}$。`,
      ans: String.raw`(1) 由 $3x+2\ge0$ 得 $x\ge-\dfrac{2}{3}$，定义域为 $\left[-\dfrac{2}{3},+\infty\right)$。
(2) 由 $1-x^2\ne0$ 得 $x\ne\pm1$，定义域为 $(-\infty,-1)\cup(-1,1)\cup(1,+\infty)$。
(3) 由 $x\ne0$ 且 $1-x^2\ge0$ 得 $-1\le x\le1$ 且 $x\ne0$，定义域为 $[-1,0)\cup(0,1]$。
(4) 由 $4-x^2>0$ 得 $-2<x<2$，定义域为 $(-2,2)$。
(5) 由 $x\ge0$ 得定义域为 $[0,+\infty)$。
(6) 由 $x+1\ne k\pi+\dfrac{\pi}{2}\ (k\in\mathbf{Z})$ 得 $x\ne\left(k+\dfrac{1}{2}\right)\pi-1$，定义域为 $\left\{x\ \middle|\ x\ne\left(k+\dfrac{1}{2}\right)\pi-1,\ k\in\mathbf{Z}\right\}$。
(7) 由 $|x-3|\le1$ 得 $2\le x\le4$，定义域为 $[2,4]$。
(8) 由 $3-x\ge0$ 且 $x\ne0$ 得定义域为 $(-\infty,0)\cup(0,3]$。
(9) 由 $x+1>0$ 得定义域为 $(-1,+\infty)$。
(10) 由 $x\ne0$ 得定义域为 $(-\infty,0)\cup(0,+\infty)$。`,
      exp: String.raw`先分别写出各部分有意义的条件，再取交集：分母不为零，偶次根号下非负，对数真数为正，反正弦自变量在 $[-1,1]$ 内，正切角不等于 $k\pi+\dfrac{\pi}{2}$。`,
      rubric: [
        {text: String.raw`第(1)(2)(4)(5)(7)(9)(10)题：限制条件与区间端点都正确，每问1分`, score: 7},
        {text: String.raw`第(3)(6)(8)题：两个限制条件同时满足，区间正确，每问1分`, score: 3}
      ]
    },
    {
      id: 'ch1-1-q2',
      point: ['第1章 函数与极限', '函数相同判定（定义域与对应法则）'],
      type: 'calc',
      score: 8,
      q: String.raw`下列各题中，函数 $f(x)$ 和 $g(x)$ 是否相同？为什么？
(1) $f(x)=\lg x^2,\ g(x)=2\lg x$；
(2) $f(x)=x,\ g(x)=\sqrt{x^2}$；
(3) $f(x)=\sqrt[3]{x^4-x^3},\ g(x)=x\sqrt[3]{x-1}$；
(4) $f(x)=1,\ g(x)=\sec^2x-\tan^2x$。`,
      ans: String.raw`(1) 不同。定义域不同：$f$ 的定义域为 $x\ne0$，$g$ 的定义域为 $x>0$。
(2) 不同。对应法则不同：$g(x)=|x|=\begin{cases}x,&x\ge0,\\-x,&x<0,\end{cases}$，当 $x<0$ 时与 $f(x)=x$ 不相等。
(3) 相同。两者的定义域都是 $\mathbf{R}$，且 $\sqrt[3]{x^4-x^3}=\sqrt[3]{x^3(x-1)}=x\sqrt[3]{x-1}$，对应法则也相同。
(4) 不同。定义域不同：$f$ 的定义域为 $\mathbf{R}$，$g$ 要求 $\cos x\ne0$，即 $x\ne k\pi+\dfrac{\pi}{2}\ (k\in\mathbf{Z})$。`,
      exp: String.raw`两个函数相同，当且仅当定义域相同且对应法则相同；定义域优先判断。`,
      rubric: [
        {text: String.raw`(1) 判断不同并指出定义域不同，2分`, score: 2},
        {text: String.raw`(2) 判断不同并指出对应法则不同（化简为 $|x|$），2分`, score: 2},
        {text: String.raw`(3) 判断相同并从定义域、对应法则两方面说明，2分`, score: 2},
        {text: String.raw`(4) 判断不同并指出定义域不同，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-1-q3',
      point: ['第1章 函数与极限', '分段函数求值与作图'],
      type: 'calc',
      score: 6,
      q: String.raw`设
$$\varphi(x)=\begin{cases}|\sin x|, & |x|<\dfrac{\pi}{3},\\ 0, & |x|\geqslant\dfrac{\pi}{3},\end{cases}$$
求 $\varphi\left(\dfrac{\pi}{6}\right),\varphi\left(\dfrac{\pi}{4}\right),\varphi\left(-\dfrac{\pi}{4}\right),\varphi(-2)$，并作出函数 $y=\varphi(x)$ 的图形。`,
      ans: String.raw`因为 $\left|\dfrac{\pi}{6}\right|,\left|\dfrac{\pi}{4}\right|<\dfrac{\pi}{3}$，所以
$$\varphi\left(\frac{\pi}{6}\right)=\left|\sin\frac{\pi}{6}\right|=\frac{1}{2},\quad \varphi\left(\frac{\pi}{4}\right)=\left|\sin\frac{\pi}{4}\right|=\frac{\sqrt{2}}{2},$$
$$\varphi\left(-\frac{\pi}{4}\right)=\left|\sin\left(-\frac{\pi}{4}\right)\right|=\frac{\sqrt{2}}{2}.$$
因为 $|-2|>\dfrac{\pi}{3}$，所以 $\varphi(-2)=0$。
图形：在 $|x|<\dfrac{\pi}{3}$ 内是 $y=|\sin x|$，由原点向两侧上升到 $\left(\pm\dfrac{\pi}{3},\dfrac{\sqrt{3}}{2}\right)$，两端为空心点，且关于 $y$ 轴对称；在 $|x|\geqslant\dfrac{\pi}{3}$ 上是 $x$ 轴上的两条射线，并在 $\left(\pm\dfrac{\pi}{3},0\right)$ 处取实点。`,
      exp: String.raw`先判断自变量落在哪一段，再代入；作图时注意分界点处函数值取第二段，所以端点处是空心点加 $x$ 轴上的实点。`,
      rubric: [
        {text: String.raw`$\varphi\left(\dfrac{\pi}{6}\right)=\dfrac{1}{2}$，1分`, score: 1},
        {text: String.raw`$\varphi\left(\dfrac{\pi}{4}\right)=\dfrac{\sqrt{2}}{2}$，1分`, score: 1},
        {text: String.raw`$\varphi\left(-\dfrac{\pi}{4}\right)=\dfrac{\sqrt{2}}{2}$，1分`, score: 1},
        {text: String.raw`$\varphi(-2)=0$ 并说明理由，1分`, score: 1},
        {text: String.raw`图形画出 $|x|<\dfrac{\pi}{3}$ 内的两段弧，2分（分界点空心与否占1分）`, score: 2}
      ]
    },
    {
      id: 'ch1-1-q4',
      point: ['第1章 函数与极限', '单调性定义证明'],
      type: 'calc',
      score: 6,
      q: String.raw`试证下列函数在指定区间内的单调性：
(1) $y=\dfrac{x}{1-x},\ (-\infty,1)$；
(2) $y=x+\ln x,\ (0,+\infty)$。`,
      ans: String.raw`(1) 设 $x_1<x_2<1$。因为
$$f(x_2)-f(x_1)=\frac{x_2}{1-x_2}-\frac{x_1}{1-x_1}=\frac{x_2-x_1}{(1-x_1)(1-x_2)}>0,$$
所以 $f(x_2)>f(x_1)$，$f(x)$ 在 $(-\infty,1)$ 内单调增加。
(2) 设 $0<x_1<x_2$。因为
$$f(x_2)-f(x_1)=(x_2-x_1)+(\ln x_2-\ln x_1)=(x_2-x_1)+\ln\frac{x_2}{x_1}>0,$$
所以 $f(x_2)>f(x_1)$，$f(x)$ 在 $(0,+\infty)$ 内单调增加。`,
      exp: String.raw`按定义作差，判断差的符号；作差后通分或拆成两个明显为正的部分。`,
      rubric: [
        {text: String.raw`(1) 作差通分得到 $\dfrac{x_2-x_1}{(1-x_1)(1-x_2)}$，2分；判断符号并下结论，1分`, score: 3},
        {text: String.raw`(2) 作差写成 $(x_2-x_1)+\ln\dfrac{x_2}{x_1}$，2分；判断符号并下结论，1分`, score: 3}
      ]
    },
    {
      id: 'ch1-1-q5',
      point: ['第1章 函数与极限', '奇函数的单调性'],
      type: 'calc',
      score: 5,
      q: String.raw`设 $f(x)$ 为定义在 $(-l,l)$ 内的奇函数，若 $f(x)$ 在 $(0,l)$ 内单调增加，证明 $f(x)$ 在 $(-l,0)$ 内也单调增加。`,
      ans: String.raw`设 $-l<x_1<x_2<0$，则 $0<-x_2<-x_1<l$。因为 $f(x)$ 在 $(0,l)$ 内单调增加，所以
$$f(-x_2)<f(-x_1).$$
又 $f(x)$ 是奇函数，$f(-x_2)=-f(x_2)$，$f(-x_1)=-f(x_1)$，代入得
$$-f(x_2)<-f(x_1),\quad\text{即}\quad f(x_2)>f(x_1).$$
所以 $f(x)$ 在 $(-l,0)$ 内也单调增加。`,
      exp: String.raw`把 $(-l,0)$ 中的点通过奇性翻到 $(0,l)$ 内，再用已知单调性，最后把不等号翻回来。`,
      rubric: [
        {text: String.raw`任取 $-l<x_1<x_2<0$ 并转化为 $0<-x_2<-x_1<l$，2分`, score: 2},
        {text: String.raw`利用 $(0,l)$ 上单调性得到 $f(-x_2)<f(-x_1)$，1分`, score: 1},
        {text: String.raw`利用奇函数化为 $f(x_2)>f(x_1)$ 并下结论，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-1-q6',
      point: ['第1章 函数与极限', '奇偶函数的运算性质'],
      type: 'calc',
      score: 6,
      q: String.raw`设下面所考虑的函数都是定义在区间 $(-l,l)$ 上的。证明：
(1) 两个偶函数的和是偶函数，两个奇函数的和是奇函数；
(2) 两个偶函数的乘积是偶函数，两个奇函数的乘积是偶函数，偶函数与奇函数的乘积是奇函数。`,
      ans: String.raw`(1) 设 $f_1,f_2$ 都是偶函数，令 $F(x)=f_1(x)+f_2(x)$，则
$$F(-x)=f_1(-x)+f_2(-x)=f_1(x)+f_2(x)=F(x),$$
故 $F$ 是偶函数。设 $g_1,g_2$ 都是奇函数，令 $G(x)=g_1(x)+g_2(x)$，则
$$G(-x)=g_1(-x)+g_2(-x)=-g_1(x)-g_2(x)=-G(x),$$
故 $G$ 是奇函数。
(2) 设 $f_1,f_2$ 都是偶函数，令 $F(x)=f_1(x)f_2(x)$，则 $F(-x)=f_1(-x)f_2(-x)=f_1(x)f_2(x)=F(x)$，故 $F$ 是偶函数。设 $g_1,g_2$ 都是奇函数，令 $G(x)=g_1(x)g_2(x)$，则 $G(-x)=[-g_1(x)][-g_2(x)]=g_1(x)g_2(x)=G(x)$，故 $G$ 是偶函数。设 $f$ 为偶函数、$g$ 为奇函数，令 $H(x)=f(x)g(x)$，则 $H(-x)=f(-x)g(-x)=f(x)[-g(x)]=-H(x)$，故 $H$ 是奇函数。`,
      exp: String.raw`按奇偶性定义，把 $-x$ 代入所构造的新函数，与 $F(x)$ 或 $-F(x)$ 比较。`,
      rubric: [
        {text: String.raw`(1) 偶函数之和为偶函数，证明完整，1.5分`, score: 1.5},
        {text: String.raw`(1) 奇函数之和为奇函数，证明完整，1.5分`, score: 1.5},
        {text: String.raw`(2) 偶×偶为偶、奇×奇为偶、偶×奇为奇，每个1分`, score: 3}
      ]
    },
    {
      id: 'ch1-1-q7',
      point: ['第1章 函数与极限', '函数奇偶性判定'],
      type: 'calc',
      score: 6,
      q: String.raw`下列函数中哪些是偶函数，哪些是奇函数，哪些既非偶函数又非奇函数？
(1) $y=x^2(1-x^2)$；
(2) $y=3x^2-x^3$；
(3) $y=\dfrac{1-x^2}{1+x^2}$；
(4) $y=x(x-1)(x+1)$；
(5) $y=\sin x-\cos x+1$；
(6) $y=\dfrac{a^x+a^{-x}}{2}$。`,
      ans: String.raw`(1) $f(-x)=x^2(1-x^2)=f(x)$，是偶函数。
(2) $f(-x)=3x^2+x^3$，既等于 $f(x)$ 又等于 $-f(x)$ 都不成立，既非偶函数又非奇函数。
(3) $f(-x)=\dfrac{1-x^2}{1+x^2}=f(x)$，是偶函数。
(4) $f(-x)=-x(-x-1)(-x+1)=-x(x+1)(x-1)=-f(x)$，是奇函数。
(5) $f(-x)=-\sin x-\cos x+1$，既不等于 $f(x)$ 也不等于 $-f(x)$，既非偶函数又非奇函数。
(6) $f(-x)=\dfrac{a^{-x}+a^x}{2}=f(x)$，是偶函数。`,
      exp: String.raw`定义域都是关于原点对称的区间，直接计算 $f(-x)$ 并与 $f(x)$、$-f(x)$ 比较。`,
      rubric: [
        {text: String.raw`(1)(3)(6) 判断为偶函数，每问1分`, score: 3},
        {text: String.raw`(4) 判断为奇函数，1分`, score: 1},
        {text: String.raw`(2)(5) 判断为既非奇又非偶，每问1分`, score: 2}
      ]
    },
    {
      id: 'ch1-1-q8',
      point: ['第1章 函数与极限', '函数周期性判定'],
      type: 'calc',
      score: 5,
      q: String.raw`下列各函数中哪些是周期函数？对于周期函数，指出其周期：
(1) $y=\cos(x-2)$；
(2) $y=\cos4x$；
(3) $y=1+\sin\pi x$；
(4) $y=x\cos x$；
(5) $y=\sin^2x$。`,
      ans: String.raw`(1) 是周期函数，周期 $T=2\pi$。
(2) 是周期函数，周期 $T=\dfrac{2\pi}{4}=\dfrac{\pi}{2}$。
(3) 是周期函数，周期 $T=\dfrac{2\pi}{\pi}=2$。
(4) 不是周期函数。
(5) 是周期函数，因为 $\sin^2x=\dfrac{1-\cos2x}{2}$，周期 $T=\dfrac{2\pi}{2}=\pi$。`,
      exp: String.raw`$\cos(\omega x+\varphi)$、$\sin(\omega x+\varphi)$ 的周期为 $\dfrac{2\pi}{|\omega|}$；$x\cos x$ 的振幅随 $x$ 变化，不可能周期重复。`,
      rubric: [
        {text: String.raw`(1)(2)(3)(5) 判断为周期函数并写对周期，每问1分`, score: 4},
        {text: String.raw`(4) 判断不是周期函数，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-1-q9',
      point: ['第1章 函数与极限', '反函数求法与定义域'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列函数的反函数：
(1) $y=\sqrt[3]{x+1}$；
(2) $y=\dfrac{1-x}{1+x}$；
(3) $y=\dfrac{ax+b}{cx+d}\ (ad-bc\ne0)$；
(4) $y=2\sin3x\ \left(-\dfrac{\pi}{6}\le x\le\dfrac{\pi}{6}\right)$；
(5) $y=1+\ln(x+2)$；
(6) $y=\dfrac{2^x}{2^x+1}$。`,
      ans: String.raw`(1) 由 $y=\sqrt[3]{x+1}$ 得 $x=y^3-1$，反函数为 $y=x^3-1$。
(2) 由 $y=\dfrac{1-x}{1+x}$ 得 $x=\dfrac{1-y}{1+y}$，反函数为 $y=\dfrac{1-x}{1+x}\ (x\ne-1)$。
(3) 由 $y=\dfrac{ax+b}{cx+d}$ 得 $x=\dfrac{b-dy}{cy-a}$，反函数为 $y=\dfrac{b-dx}{cx-a}\ \left(x\ne\dfrac{a}{c}\right)$。
(4) 由 $y=2\sin3x$ 得 $\sin3x=\dfrac{y}{2}$，$x=\dfrac{1}{3}\arcsin\dfrac{y}{2}$；原函数值域为 $[-2,2]$，反函数为 $y=\dfrac{1}{3}\arcsin\dfrac{x}{2},\ x\in[-2,2]$。
(5) 由 $y=1+\ln(x+2)$ 得 $x=e^{y-1}-2$，反函数为 $y=e^{x-1}-2$。
(6) 由 $y=\dfrac{2^x}{2^x+1}$ 得 $2^x=\dfrac{y}{1-y}$，$x=\log_2\dfrac{y}{1-y}$；原函数值域为 $(0,1)$，反函数为 $y=\log_2\dfrac{x}{1-x},\ x\in(0,1)$。`,
      exp: String.raw`先从 $y=f(x)$ 中解出 $x$，再交换 $x,y$；必要时写出反函数的定义域（即原函数的值域）。`,
      rubric: [
        {text: String.raw`(1)(2)(5) 反函数表达式正确，每问1分`, score: 3},
        {text: String.raw`(3) 反函数表达式正确，1分`, score: 1},
        {text: String.raw`(4) 表达式正确并写出定义域 $[-2,2]$，1分`, score: 1},
        {text: String.raw`(6) 表达式正确并写出定义域 $(0,1)$，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-1-q10',
      point: ['第1章 函数与极限', '函数有界性的充要条件'],
      type: 'calc',
      score: 5,
      q: String.raw`设函数 $f(x)$ 在数集 $X$ 上有定义，试证：函数 $f(x)$ 在 $X$ 上有界的充分必要条件是它在 $X$ 上既有上界又有下界。`,
      ans: String.raw`必要性：设 $f(x)$ 在 $X$ 上有界，则存在 $M>0$，使 $|f(x)|\le M\ (x\in X)$，即
$$-M\le f(x)\le M\quad(x\in X),$$
所以 $-M$ 是下界，$M$ 是上界。
充分性：设 $f(x)$ 在 $X$ 上有上界 $K_1$、下界 $K_2$，即 $K_2\le f(x)\le K_1$。取 $M=\max\{|K_1|,|K_2|\}$，则 $-M\le K_2\le f(x)\le K_1\le M$，即 $|f(x)|\le M\ (x\in X)$，所以 $f(x)$ 在 $X$ 上有界。`,
      exp: String.raw`有界即存在 $M>0$ 使 $|f(x)|\le M$；充分性中取上下界绝对值较大者作 $M$。`,
      rubric: [
        {text: String.raw`必要性：由 $|f(x)|\le M$ 推出 $-M\le f(x)\le M$，2分`, score: 2},
        {text: String.raw`充分性：由上下界取 $M=\max\{|K_1|,|K_2|\}$ 并说明 $|f(x)|\le M$，2分`, score: 2},
        {text: String.raw`结论：两个方向都写明，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-1-q11',
      point: ['第1章 函数与极限', '复合函数求值与定义域'],
      type: 'calc',
      score: 5,
      q: String.raw`在下列各题中，求由所给函数构成的复合函数，并求这函数分别对应于给定自变量值 $x_1$ 和 $x_2$ 的函数值：
(1) $y=u^2,\ u=\sin x,\ x_1=\dfrac{\pi}{6},\ x_2=\dfrac{\pi}{3}$；
(2) $y=\sin u,\ u=2x,\ x_1=\dfrac{\pi}{8},\ x_2=\dfrac{\pi}{4}$；
(3) $y=\sqrt{u},\ u=1+x^2,\ x_1=1,\ x_2=2$；
(4) $y=e^u,\ u=x^2,\ x_1=0,\ x_2=1$；
(5) $y=u^2,\ u=e^x,\ x_1=1,\ x_2=-1$。`,
      ans: String.raw`(1) $y=\sin^2x$，$y_1=\dfrac{1}{4}$，$y_2=\dfrac{3}{4}$。
(2) $y=\sin2x$，$y_1=\dfrac{\sqrt{2}}{2}$，$y_2=1$。
(3) $y=\sqrt{1+x^2}$，$y_1=\sqrt{2}$，$y_2=\sqrt{5}$。
(4) $y=e^{x^2}$，$y_1=1$，$y_2=e$。
(5) $y=e^{2x}$，$y_1=e^2$，$y_2=e^{-2}$。`,
      exp: String.raw`把中间变量代入外层函数得到复合函数，再代入 $x_1,x_2$。`,
      rubric: [
        {text: String.raw`(1)(2)(3)(4)(5) 复合函数表达式正确，每问0.6分`, score: 3},
        {text: String.raw`(1)(2)(3)(4)(5) 两个函数值都正确，每问0.4分`, score: 2}
      ]
    },
    {
      id: 'ch1-1-q12',
      point: ['第1章 函数与极限', '抽象函数定义域'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x)$ 的定义域 $D=[0,1]$，求下列各函数的定义域：
(1) $f(x^2)$；
(2) $f(\sin x)$；
(3) $f(x+a)\ (a>0)$；
(4) $f(x+a)+f(x-a)\ (a>0)$。`,
      ans: String.raw`(1) 由 $0\le x^2\le1$ 得 $-1\le x\le1$，定义域为 $[-1,1]$。
(2) 由 $0\le\sin x\le1$ 得 $2n\pi\le x\le(2n+1)\pi\ (n\in\mathbf{Z})$，定义域为 $\bigcup_{n\in\mathbf{Z}}[2n\pi,(2n+1)\pi]$。
(3) 由 $0\le x+a\le1$ 得 $-a\le x\le1-a$，定义域为 $[-a,1-a]$。
(4) 需同时满足 $0\le x+a\le1$ 与 $0\le x-a\le1$，即 $-a\le x\le1-a$ 且 $a\le x\le1+a$。当 $0<a\le\dfrac{1}{2}$ 时，定义域为 $[a,1-a]$；当 $a>\dfrac{1}{2}$ 时，两区间不相交，定义域为 $\varnothing$。`,
      exp: String.raw`把内层函数整体看成 $f$ 的自变量，令其落在 $[0,1]$ 内解不等式；第(4)题取两个区间的交集，需按 $a$ 与 $\dfrac{1}{2}$ 的大小分类。`,
      rubric: [
        {text: String.raw`(1) 定义域 $[-1,1]$，2分`, score: 2},
        {text: String.raw`(2) 定义域 $\bigcup_{n\in\mathbf{Z}}[2n\pi,(2n+1)\pi]$，2分`, score: 2},
        {text: String.raw`(3) 定义域 $[-a,1-a]$，2分`, score: 2},
        {text: String.raw`(4) 正确分类：$0<a\le\dfrac{1}{2}$ 时为 $[a,1-a]$，$a>\dfrac{1}{2}$ 时为 $\varnothing$，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-1-q13',
      point: ['第1章 函数与极限', '分段函数的复合与作图'],
      type: 'calc',
      score: 6,
      q: String.raw`设
$$f(x)=\begin{cases}1, & |x|<1,\\ 0, & |x|=1,\\ -1, & |x|>1,\end{cases}\quad g(x)=e^x,$$
求 $f[g(x)]$ 和 $g[f(x)]$，并作出这两个函数的图形。`,
      ans: String.raw`因为 $e^x>0$，所以
$$f[g(x)]=f(e^x)=\begin{cases}1, & e^x<1,\\ 0, & e^x=1,\\ -1, & e^x>1\end{cases}=\begin{cases}1, & x<0,\\ 0, & x=0,\\ -1, & x>0.\end{cases}$$
又 $f(x)\in\{1,0,-1\}$，所以
$$g[f(x)]=e^{f(x)}=\begin{cases}e, & |x|<1,\\ 1, & |x|=1,\\ e^{-1}, & |x|>1.\end{cases}$$
图形：$y=f[g(x)]$ 在 $x<0$ 时为水平射线 $y=1$，在 $x=0$ 处为孤立点 $(0,0)$，在 $x>0$ 时为水平射线 $y=-1$；$y=g[f(x)]$ 在 $|x|<1$ 时为水平线段 $y=e$（端点 $(-1,e),(1,e)$ 为空心点），在 $x=\pm1$ 处取点 $(\pm1,1)$，在 $|x|>1$ 时为两条水平射线 $y=e^{-1}$。`,
      exp: String.raw`复合函数要按内层函数的值域分段讨论：$g(x)=e^x$ 恒正，$f(x)$ 只取 $1,0,-1$ 三个值。`,
      rubric: [
        {text: String.raw`$f[g(x)]$ 分段表达式正确，2分`, score: 2},
        {text: String.raw`$g[f(x)]$ 分段表达式正确，2分`, score: 2},
        {text: String.raw`两个图形画对（分段位置、端点空心/实心），2分`, score: 2}
      ]
    },
    {
      id: 'ch1-1-q14',
      point: ['第1章 函数与极限', '函数建模：几何量函数关系与定义域'],
      type: 'calc',
      score: 6,
      fig: 'assets/img/ch1-fig1-4.png',
      q: String.raw`已知水渠的横断面为等腰梯形，斜角 $\varphi=40^\circ$（图 1-4）。当过水断面 $ABCD$ 的面积为定值 $S_0$ 时，求湿周 $L\ (L=AB+BC+CD)$ 与水深 $h$ 之间的函数关系式，并指明其定义域。`,
      ans: String.raw`由等腰梯形的几何关系，
$$AB=CD=\frac{h}{\sin40^\circ}.$$
过水断面面积为
$$S_0=\frac{1}{2}h\left[BC+(BC+2\cot40^\circ\cdot h)\right],$$
解得
$$BC=\frac{S_0}{h}-\cot40^\circ\cdot h.$$
于是湿周
$$L=AB+BC+CD=\frac{2h}{\sin40^\circ}+\frac{S_0}{h}-\frac{\cos40^\circ}{\sin40^\circ}h=\frac{S_0}{h}+\frac{2-\cos40^\circ}{\sin40^\circ}h.$$
由 $h>0$ 且 $BC>0$，即 $\dfrac{S_0}{h}-\cot40^\circ\cdot h>0$，得 $0<h<\sqrt{S_0\tan40^\circ}$。
所以 $L(h)=\dfrac{S_0}{h}+\dfrac{2-\cos40^\circ}{\sin40^\circ}h$，定义域为 $\left(0,\sqrt{S_0\tan40^\circ}\right)$。`,
      exp: String.raw`用 $h$ 表示腰长 $AB,CD$，再由梯形面积公式反解下底 $BC$，最后把三边相加；定义域由 $h>0$ 与 $BC>0$ 共同确定。`,
      rubric: [
        {text: String.raw`写出 $AB=CD=\dfrac{h}{\sin40^\circ}$，1分`, score: 1},
        {text: String.raw`由面积 $S_0$ 正确解出 $BC=\dfrac{S_0}{h}-\cot40^\circ\cdot h$，2分`, score: 2},
        {text: String.raw`得到 $L$ 与 $h$ 的关系式并化简，2分`, score: 2},
        {text: String.raw`定义域 $\left(0,\sqrt{S_0\tan40^\circ}\right)$ 及理由，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-1-q15',
      point: ['第1章 函数与极限', '分段函数建模：面积函数'],
      type: 'calc',
      score: 6,
      q: String.raw`设 $xOy$ 平面上有正方形 $D=\{(x,y)\mid 0\le x\le1,\ 0\le y\le1\}$ 及直线 $l:x+y=t\ (t\ge0)$。若 $S(t)$ 表示正方形 $D$ 位于直线 $l$ 左下方部分的面积，试求 $S(t)$ 与 $t$ 之间的函数关系。`,
      ans: String.raw`直线 $x+y=t$ 在 $x$ 轴、$y$ 轴上的截距均为 $t$。
当 $0\le t\le1$ 时，左下方部分是以 $t$ 为直角边长的等腰直角三角形，
$$S(t)=\frac{1}{2}t^2.$$
当 $1<t\le2$ 时，左下方部分为正方形去掉右上角以 $2-t$ 为直角边长的等腰直角三角形，
$$S(t)=1-\frac{1}{2}(2-t)^2=-\frac{1}{2}t^2+2t-1.$$
当 $t>2$ 时，直线位于正方形右上方，整个正方形都在左下方，$S(t)=1$。
故
$$S(t)=\begin{cases}\dfrac{1}{2}t^2, & 0\le t\le1,\\ -\dfrac{1}{2}t^2+2t-1, & 1<t\le2,\\ 1, & t>2.\end{cases}$$`,
      exp: String.raw`按直线与正方形的位置关系分三段：扫过左下角、切去右上角、完全越过正方形。`,
      rubric: [
        {text: String.raw`$0\le t\le1$ 时 $S(t)=\dfrac{1}{2}t^2$，2分`, score: 2},
        {text: String.raw`$1<t\le2$ 时 $S(t)=-\dfrac{1}{2}t^2+2t-1$，2分`, score: 2},
        {text: String.raw`$t>2$ 时 $S(t)=1$，1分`, score: 1},
        {text: String.raw`写成分段函数形式，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-1-q16',
      point: ['第1章 函数与极限', '一次函数建模：温度换算'],
      type: 'calc',
      score: 5,
      q: String.raw`求联系华氏温度（用 $F$ 表示）和摄氏温度（用 $C$ 表示）的转换公式，并求
(1) $90^\circ\mathrm{F}$ 的等价摄氏温度和 $-5^\circ\mathrm{C}$ 的等价华氏温度；
(2) 是否存在一个温度值，使华氏温度计和摄氏温度计的读数是一样的？如果存在，那么该温度值是多少？`,
      ans: String.raw`设 $F=mC+b$。由 $C=0$ 时 $F=32$，$C=100$ 时 $F=212$，得 $b=32$，$m=\dfrac{212-32}{100}=1.8$。
故 $F=1.8C+32$，或 $C=\dfrac{5}{9}(F-32)$。
(1) $F=90^\circ$ 时，$C=\dfrac{5}{9}(90-32)=\dfrac{290}{9}\approx32.2^\circ\mathrm{C}$；$C=-5^\circ$ 时，$F=1.8\times(-5)+32=23^\circ\mathrm{F}$。
(2) 令 $t=1.8t+32$，解得 $t=-40$。所以华氏 $-40^\circ$ 与摄氏 $-40^\circ$ 读数相同。`,
      exp: String.raw`用两个已知点 $(0,32)$、$(100,212)$ 确定一次函数；读数相同即解 $t=1.8t+32$。`,
      rubric: [
        {text: String.raw`转换公式 $F=1.8C+32$ 与 $C=\dfrac{5}{9}(F-32)$ 正确，2分`, score: 2},
        {text: String.raw`(1) $90^\circ\mathrm{F}\approx32.2^\circ\mathrm{C}$，1分；$-5^\circ\mathrm{C}=23^\circ\mathrm{F}$，1分`, score: 2},
        {text: String.raw`(2) 解出 $t=-40$ 并说明存在，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-1-q17',
      point: ['第1章 函数与极限', '分段函数建模：动点路程'],
      type: 'calc',
      score: 8,
      q: String.raw`已知 $\mathrm{Rt}\triangle ABC$ 中，直角边 $AC,BC$ 的长度分别为 $20,15$，动点 $P$ 从 $C$ 出发，沿三角形边界按 $C\to B\to A$ 方向移动；动点 $Q$ 从 $C$ 出发，沿三角形边界按 $C\to A\to B$ 方向移动，移动到两动点相遇时为止，且点 $Q$ 移动的速度是点 $P$ 移动的速度的 $2$ 倍。设动点 $P$ 移动的距离为 $x$，$\triangle CPQ$ 的面积为 $y$，试求 $y$ 与 $x$ 之间的函数关系。`,
      ans: String.raw`由 $AC=20,BC=15$ 得 $AB=25$。两点沿边界相向移动，相遇时满足 $x+2x=15+20+25=60$，即 $x=20$，所以定义域为 $(0,20)$。
(1) 当 $0<x<10$ 时，$P$ 在 $CB$ 上，$Q$ 在 $CA$ 上，$|CP|=x$，$|CQ|=2x$，$\angle C=90^\circ$，
$$y=\frac{1}{2}x\cdot2x=x^2.$$
(2) 当 $10\le x\le15$ 时，$P$ 在 $CB$ 上，$Q$ 在 $AB$ 上，$|CP|=x$，$|AQ|=2x-20$，$|BQ|=45-2x$。设 $Q$ 到 $BC$ 的距离为 $h$，由相似比 $\dfrac{h}{20}=\dfrac{|BQ|}{25}=\dfrac{45-2x}{25}$ 得 $h=\dfrac{4}{5}(45-2x)$，故
$$y=\frac{1}{2}xh=-\frac{4}{5}x^2+18x.$$
(3) 当 $15<x<20$ 时，$P,Q$ 都在 $AB$ 上，$|BP|=x-15$，$|AQ|=2x-20$，$|PQ|=25-|BP|-|AQ|=60-3x$。点 $C$ 到 $AB$ 的距离为 $\dfrac{15\times20}{25}=12$，故
$$y=\frac{1}{2}|PQ|\times12=360-18x.$$
综上
$$y=\begin{cases}x^2, & 0<x<10,\\ -\dfrac{4}{5}x^2+18x, & 10\le x\le15,\\ 360-18x, & 15<x<20.\end{cases}$$`,
      exp: String.raw`先由总路程求相遇时的 $x$ 得定义域，再按 $P$ 在 $CB$、$Q$ 在 $CA/AB$、$P,Q$ 同在 $AB$ 分三段，每段用相似比求高。`,
      rubric: [
        {text: String.raw`求出相遇时 $x=20$，定义域 $(0,20)$，2分`, score: 2},
        {text: String.raw`$0<x<10$ 时 $y=x^2$，1.5分`, score: 1.5},
        {text: String.raw`$10\le x\le15$ 时 $y=-\dfrac{4}{5}x^2+18x$（含求高），2.5分`, score: 2.5},
        {text: String.raw`$15<x<20$ 时 $y=360-18x$，1.5分`, score: 1.5},
        {text: String.raw`写成分段函数，0.5分`, score: 0.5}
      ]
    },
    {
      id: 'ch1-1-q18',
      point: ['第1章 函数与极限', '指数模型与数据拟合'],
      type: 'calc',
      score: 4,
      q: String.raw`利用以下美国人口普查局提供的世界人口数据以及指数模型来推测 2020 年的世界人口。
年份：2008　2009　2010　2011　2012　2013
人口数（百万）：6708.2　6786.4　6863.8　6940.7　7017.5　7095.2
年增长率（%）：1.166　1.140　1.121　1.107　1.107　—`,
      ans: String.raw`观察年增长率逐年接近 $1.1\%$，取年增长率为 $1.1\%$。设 2008 年后第 $t$ 年的世界人口为 $p(t)$（百万），则
$$p(t)=6708.2\times1.011^t.$$
2020 年对应 $t=12$，于是
$$p(12)=6708.2\times1.011^{12}\approx7649.3\text{（百万）}\approx76\text{（亿）}.$$
即推测 2020 年世界人口约为 76 亿。`,
      exp: String.raw`指数模型 $p(t)=p_0(1+r)^t$，增长率取表中稳定值 $1.1\%$，再代入 $t=12$。`,
      rubric: [
        {text: String.raw`建立指数模型 $p(t)=6708.2\times1.011^t$，2分`, score: 2},
        {text: String.raw`代入 $t=12$ 算得约 7649.3（百万），1分`, score: 1},
        {text: String.raw`结论约为 76 亿，1分`, score: 1}
      ]
    }
  ]
};
