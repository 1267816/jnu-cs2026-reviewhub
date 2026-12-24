/* 就地改造增量映射：按模板客观题缺口，从教材课后习题逐题改写。 */
export default {
  gs: {
    'ch1-1-q2': {
      type: 'choice', score: 3,
      q: String.raw`下列各组函数中，$f(x)$ 与 $g(x)$ 相同的是（　）。`,
      opts: [
        String.raw`$f(x)=\lg x^2,\ g(x)=2\lg x$`,
        String.raw`$f(x)=x,\ g(x)=\sqrt{x^2}$`,
        String.raw`$f(x)=\sqrt[3]{x^4-x^3},\ g(x)=x\sqrt[3]{x-1}$`,
        String.raw`$f(x)=1,\ g(x)=\sec^2x-\tan^2x$`
      ],
      ans: 'C'
    },
    'ch1-1-q7': {
      type: 'choice', score: 3,
      q: String.raw`下列函数中为奇函数的是（　）。`,
      opts: [
        String.raw`$y=x^2(1-x^2)$`,
        String.raw`$y=3x^2-x^3$`,
        String.raw`$y=\dfrac{1-x^2}{1+x^2}$`,
        String.raw`$y=x(x-1)(x+1)$`
      ],
      ans: 'D'
    },
    'ch1-1-q11': {
      type: 'fill', score: 2,
      q: String.raw`由 $y=u^2,\ u=\sin x$ 构成复合函数，则当 $x=\dfrac{\pi}{3}$ 时函数值为______。`,
      ans: String.raw`$\dfrac{3}{4}$`
    },
    'ch1-1-q12': {
      type: 'choice', score: 3,
      q: String.raw`设 $f(x)$ 的定义域为 $[0,1]$，则 $f(x^2)$ 的定义域是（　）。`,
      opts: [String.raw`$[-1,1]$`, String.raw`$[0,1]$`, String.raw`$[0,+\infty)$`, String.raw`$[-1,0]$`],
      ans: 'A'
    },
    'ch1-2-q3': {
      type: 'tf', score: 2,
      q: String.raw`判断：若对任意给定的 $\varepsilon>0$，存在 $N\in\mathbf{N}_+$，当 $n>N$ 时 $x_n-a<\varepsilon$，则 $\lim\limits_{n\to\infty}x_n=a$。`,
      ans: false
    },
    'ch1-3-q4': {
      type: 'choice', score: 3,
      q: String.raw`关于 $f(x)=\dfrac{x}{x}$ 与 $\varphi(x)=\dfrac{|x|}{x}$ 当 $x\to0$ 时的极限，正确的是（　）。`,
      opts: [
        String.raw`两者的极限都存在且相等`,
        String.raw`$\lim\limits_{x\to0}f(x)=1$，$\lim\limits_{x\to0}\varphi(x)$ 不存在`,
        String.raw`$\lim\limits_{x\to0}\varphi(x)=1$，$\lim\limits_{x\to0}f(x)$ 不存在`,
        String.raw`两者的极限都不存在`
      ],
      ans: 'B'
    },
    'ch1-3-q7': {
      type: 'fill', score: 2,
      q: String.raw`当 $x\to2$ 时 $y=x^2\to4$，取 $\delta=$______，可使当 $|x-2|<\delta$ 时 $|y-4|<0.001$。`,
      ans: String.raw`$0.0002$`
    },
    'ch1-3-q8': {
      type: 'fill', score: 2,
      q: String.raw`当 $x\to\infty$ 时 $y=\dfrac{x^2-1}{x^2+3}\to1$，取 $X=$______，可使当 $|x|>X$ 时 $|y-1|<0.01$。`,
      ans: String.raw`$20$`
    },
    'ch1-4-q4': {
      type: 'fill', score: 2,
      q: String.raw`$\lim\limits_{x\to\infty}\dfrac{2x+1}{x}=$______。`,
      ans: String.raw`$2$`
    },
    'ch1-5-q3': {
      type: 'fill', score: 2,
      q: String.raw`$\lim\limits_{x\to0}x^2\sin\dfrac{1}{x}=$______。`,
      ans: String.raw`$0$`
    },
    'ch1-5-q4': {
      type: 'tf', score: 2,
      q: String.raw`判断：设 $\{a_n\},\{b_n\},\{c_n\}$ 均为非负数列，且 $a_n\to0,\ b_n\to1,\ c_n\to\infty$，则 $\lim\limits_{n\to\infty}a_nc_n$ 一定不存在。`,
      ans: false
    },
    'ch1-5-q5': {
      type: 'tf', score: 2,
      q: String.raw`判断：若 $\lim\limits_{x\to x_0}f(x)$ 存在而 $\lim\limits_{x\to x_0}g(x)$ 不存在，则 $\lim\limits_{x\to x_0}[f(x)+g(x)]$ 必不存在。`,
      ans: true
    },
    'ch1-7-q2': {
      type: 'choice', score: 3,
      q: String.raw`当 $x\to0$ 时，$(1-\cos x)^2$ 与 $\sin^2x$ 相比（　）。`,
      opts: [
        String.raw`前者是比后者高阶的无穷小`,
        String.raw`后者是比前者高阶的无穷小`,
        String.raw`两者同阶但不等价`,
        String.raw`两者等价`
      ],
      ans: 'A'
    },
    'ch1-8-q5': {
      type: 'tf', score: 2,
      q: String.raw`判断：若 $|f(x)|$ 在点 $a$ 连续，则 $f(x)$ 也在点 $a$ 连续。`,
      ans: false
    },
    'ch1-9-q6': {
      type: 'fill', score: 2,
      q: String.raw`设 $f(x)=\begin{cases}e^x,&x<0,\\a+x,&x\ge0.\end{cases}$ 若 $f(x)$ 在 $(-\infty,+\infty)$ 内连续，则 $a=$______。`,
      ans: String.raw`$1$`
    },
    'ch1-9-q1': {
      type: 'fill', score: 2,
      q: String.raw`设 $f(x)=\dfrac{x^3+3x^2-x-3}{x^2+x-6}$，则 $\lim\limits_{x\to0}f(x)=$______。`,
      ans: String.raw`$\dfrac{1}{2}$`
    },
    'ch1-10-q2': {
      type: 'tf', score: 2,
      q: String.raw`判断：方程 $x^5-3x=1$ 至少有一个根介于 $1$ 和 $2$ 之间。`,
      ans: true
    },
    'ch2-1-q11': {
      type: 'tf', score: 2,
      q: String.raw`判断：若 $f(x)$ 为偶函数且 $f'(0)$ 存在，则 $f'(0)=0$。`,
      ans: true
    },
    'ch2-1-q12': {
      type: 'choice', score: 3,
      q: String.raw`曲线 $y=\sin x$ 在 $x=\dfrac{2\pi}{3}$ 处的切线斜率为（　）。`,
      opts: [String.raw`$-\dfrac{1}{2}$`, String.raw`$\dfrac{1}{2}$`, String.raw`$-1$`, String.raw`$\dfrac{\sqrt{3}}{2}$`],
      ans: 'A'
    },
    'ch2-1-q18': {
      type: 'choice', score: 3,
      q: String.raw`设 $f(x)=\begin{cases}-x,&x<0,\\x^2,&x\geqslant0.\end{cases}$ 关于 $f'_-(0),f'_+(0)$ 及 $f'(0)$ 正确的是（　）。`,
      opts: [
        String.raw`$f'_-(0)=-1,\ f'_+(0)=0$，$f'(0)$ 不存在`,
        String.raw`$f'_-(0)=0,\ f'_+(0)=-1$，$f'(0)$ 不存在`,
        String.raw`$f'_-(0)=1,\ f'_+(0)=0$，$f'(0)=0$`,
        String.raw`$f'_-(0)=f'_+(0)=-1$，$f'(0)=-1$`
      ],
      ans: 'A'
    },
    'ch2-2-q4': {
      type: 'fill', score: 2,
      q: String.raw`以初速 $v_0$ 竖直上抛的物体，上升高度 $s=v_0t-\dfrac{1}{2}gt^2$，则达到最高点的时刻为______。`,
      ans: String.raw`$\dfrac{v_0}{g}$`
    },
    'ch2-2-q5': {
      type: 'choice', score: 3,
      q: String.raw`曲线 $y=2\sin x+x^2$ 在 $x=0$ 对应点处的切线方程为（　）。`,
      opts: [String.raw`$2x-y=0$`, String.raw`$x+2y=0$`, String.raw`$y-2x=0$`, String.raw`$x-2y=0$`],
      ans: 'A'
    },
    'ch2-3-q1': {
      type: 'fill', score: 2,
      q: String.raw`设 $y=2x^2+\ln x$，则 $y''=$______。`,
      ans: String.raw`$4-\dfrac{1}{x^2}$`
    },
    'ch2-3-q7': {
      type: 'choice', score: 3,
      q: String.raw`质点沿 $x$ 轴运动的速度为 $\dfrac{\mathrm{d}x}{\mathrm{d}t}=f(x)$，则其加速度为（　）。`,
      opts: [String.raw`$f'(x)f(x)$`, String.raw`$f'(x)$`, String.raw`$f(x)$`, String.raw`$f''(x)f(x)$`],
      ans: 'A'
    },
    'ch2-5-q4': {
      type: 'choice', score: 3,
      q: String.raw`使 $\mathrm{d}(\quad)=3x\mathrm{d}x$ 成立的是（　）。`,
      opts: [
        String.raw`$\dfrac{3}{2}x^2+C$`,
        String.raw`$3x^2+C$`,
        String.raw`$x^2+C$`,
        String.raw`$\dfrac{3}{2}x+C$`
      ],
      ans: 'A'
    },
    'ch2-6-q3': {
      type: 'choice', score: 3,
      q: String.raw`设 $f(x)$ 在 $x=a$ 的某邻域内有定义，则 $f(x)$ 在 $x=a$ 处可导的一个充分条件是（　）。`,
      opts: [
        String.raw`$\lim\limits_{h\to+\infty}h\left[f\left(a+\dfrac{1}{h}\right)-f(a)\right]$ 存在`,
        String.raw`$\lim\limits_{h\to0}\dfrac{f(a+2h)-f(a+h)}{h}$ 存在`,
        String.raw`$\lim\limits_{h\to0}\dfrac{f(a+h)-f(a-h)}{2h}$ 存在`,
        String.raw`$\lim\limits_{h\to0}\dfrac{f(a)-f(a-h)}{h}$ 存在`
      ],
      ans: 'D'
    },
    'ch3-1-q1': {
      type: 'fill', score: 2,
      q: String.raw`对 $f(x)=\ln\sin x$ 在 $\left[\dfrac{\pi}{6},\dfrac{5\pi}{6}\right]$ 上应用罗尔定理，满足 $f'(\xi)=0$ 的 $\xi=$______。`,
      ans: String.raw`$\dfrac{\pi}{2}$`
    },
    'ch3-2-q1': {
      type: 'fill', score: 2,
      q: String.raw`$\lim\limits_{x\to0}\dfrac{\ln(1+x)}{x}=$______。`,
      ans: String.raw`$1$`
    },
    'ch3-3-q6': {
      type: 'choice', score: 3,
      q: String.raw`$f(x)=\tan x$ 带佩亚诺余项的 3 阶麦克劳林公式为（　）。`,
      opts: [
        String.raw`$x+\dfrac{x^3}{3}+o(x^3)$`,
        String.raw`$x-\dfrac{x^3}{3}+o(x^3)$`,
        String.raw`$x+\dfrac{x^3}{6}+o(x^3)$`,
        String.raw`$x+x^3+o(x^3)$`
      ],
      ans: 'A'
    },
    'ch3-4-q16': {
      type: 'tf', score: 2,
      q: String.raw`判断：若 $f(x)$ 在 $x_0$ 某邻域内三阶连续可导，$f''(x_0)=0$ 且 $f'''(x_0)\ne0$，则 $(x_0,f(x_0))$ 是曲线的拐点。`,
      ans: true
    },
    'ch3-5-q1': {
      type: 'fill', score: 2,
      q: String.raw`函数 $y=2x^3-6x^2-18x+7$ 的极大值为______。`,
      ans: String.raw`$17$`
    },
    'ch3-9-q2': {
      type: 'choice', score: 3,
      q: String.raw`设在 $[0,1]$ 上 $f''(x)>0$，则（　）。`,
      opts: [
        String.raw`$f'(1)>f'(0)>f(1)-f(0)$`,
        String.raw`$f'(1)>f(1)-f(0)>f'(0)$`,
        String.raw`$f(1)-f(0)>f'(1)>f'(0)$`,
        String.raw`$f'(1)>f(0)-f(1)>f'(0)$`
      ],
      ans: 'B'
    },
    'ch3-9-q3': {
      type: 'tf', score: 2,
      q: String.raw`判断：$f(x)=|x|$ 在 $[-1,1]$ 上连续、在 $(-1,1)$ 内除 $x=0$ 外处处可导，且存在 $\xi\in(-1,1)$ 使 $f(1)-f(-1)=f'(\xi)\cdot2$。`,
      ans: false
    },
    'ch5-1-q13': {
      type: 'choice', score: 3,
      q: String.raw`下列各对定积分中，前者小于后者的是（　）。`,
      opts: [
        String.raw`$\displaystyle\int_0^1 x^2\mathrm{d}x$ 与 $\displaystyle\int_0^1 x^3\mathrm{d}x$`,
        String.raw`$\displaystyle\int_1^2 x^2\mathrm{d}x$ 与 $\displaystyle\int_1^2 x^3\mathrm{d}x$`,
        String.raw`$\displaystyle\int_1^2\ln x\mathrm{d}x$ 与 $\displaystyle\int_1^2(\ln x)^2\mathrm{d}x$`,
        String.raw`以上都不对`
      ],
      ans: 'B'
    },
    'ch5-6-q2': {
      type: 'choice', score: 3,
      q: String.raw`设 $F(x)$ 是连续函数 $f(x)$ 的一个原函数，则必有（　）。`,
      opts: [
        String.raw`$F(x)$ 是偶函数 $\Longleftrightarrow$ $f(x)$ 是奇函数`,
        String.raw`$F(x)$ 是奇函数 $\Longleftrightarrow$ $f(x)$ 是偶函数`,
        String.raw`$F(x)$ 是周期函数 $\Longleftrightarrow$ $f(x)$ 是周期函数`,
        String.raw`$F(x)$ 是单调函数 $\Longleftrightarrow$ $f(x)$ 是单调函数`
      ],
      ans: 'A'
    },
    'ch5-6-q6': {
      type: 'tf', score: 2,
      q: String.raw`判断：作代换 $u=\dfrac{1}{x}$ 可得 $\displaystyle\int_{-1}^1\frac{\mathrm{d}x}{1+x^2}=-\left[-\arctan\frac{1}{x}\right]_{-1}^1=-\dfrac{\pi}{2}$。`,
      ans: false
    },
    'ch6-3-q2': {
      type: 'choice', score: 3,
      q: String.raw`设在 $[a,b]$ 上 $f(x)>0,\ f'(x)>0,\ f''(x)<0$，记 $A_1=\displaystyle\int_a^b f(x)\mathrm{d}x,\ A_2=f(a)(b-a),\ A_3=\dfrac{1}{2}[f(a)+f(b)](b-a)$，则（　）。`,
      opts: [
        String.raw`$A_1<A_2<A_3$`,
        String.raw`$A_2<A_1<A_3$`,
        String.raw`$A_3<A_1<A_2$`,
        String.raw`$A_2<A_3<A_1$`
      ],
      ans: 'D'
    },
    'ch7-1-q2': {
      type: 'tf', score: 2,
      q: String.raw`判断：$y=x^2\mathrm{e}^x$ 是微分方程 $y''-2y'+y=0$ 的解。`,
      ans: false
    },
    'ch7-6-q1': {
      type: 'choice', score: 3,
      q: String.raw`下列函数组在其定义区间内线性相关的是（　）。`,
      opts: [
        String.raw`$x,\ x^2$`,
        String.raw`$x,\ 2x$`,
        String.raw`$\mathrm{e}^{-x},\ \mathrm{e}^{x}$`,
        String.raw`$\cos 2x,\ \sin 2x$`
      ],
      ans: 'B'
    },
    'ch7-11-q2': {
      type: 'choice', score: 3,
      q: String.raw`设非齐次线性微分方程 $y'+P(x)y=Q(x)$ 有两个不同的解 $y_1(x),y_2(x)$，$C$ 为任意常数，则该方程的通解是（　）。`,
      opts: [
        String.raw`$C[y_1(x)-y_2(x)]$`,
        String.raw`$y_1(x)+C[y_1(x)-y_2(x)]$`,
        String.raw`$C[y_1(x)+y_2(x)]$`,
        String.raw`$y_1(x)+C[y_1(x)+y_2(x)]$`
      ],
      ans: 'B'
    }
  },
  xd: {
    'ch2-1-q5': {
      type: 'tf', score: 2,
      q: String.raw`判断：若方阵 $A$ 满足 $A^2=A$，则必有 $A=O$ 或 $A=E$。`,
      ans: false
    },
    'ch2-1-q11': {
      type: 'tf', score: 2,
      q: String.raw`判断：设 $J$ 为元素全为 $1$ 的 $n$（$n\geqslant2$）阶方阵，$E$ 为单位矩阵，则 $(E-J)^{-1}=E-\dfrac{1}{n-1}J$。`,
      ans: true
    },
    'ch2-1-q12': {
      type: 'tf', score: 2,
      q: String.raw`判断：若 $A^k=O$（$k$ 为正整数），则 $(E-A)^{-1}=E+A+A^2+\cdots+A^{k-1}$。`,
      ans: true
    },
    'ch2-1-q13': {
      type: 'tf', score: 2,
      q: String.raw`判断：若方阵 $A$ 满足 $A^2-A-2E=O$，则 $(A+2E)^{-1}=\dfrac{1}{4}(3E-A)$。`,
      ans: true
    },
    'ch2-1-q27': {
      type: 'choice', score: 3,
      q: String.raw`设 $A,B$ 均可逆，则 $\begin{pmatrix}O&A\\B&O\end{pmatrix}^{-1}=$（　）。`,
      opts: [
        String.raw`$\begin{pmatrix}O&B^{-1}\\A^{-1}&O\end{pmatrix}$`,
        String.raw`$\begin{pmatrix}O&A^{-1}\\B^{-1}&O\end{pmatrix}$`,
        String.raw`$\begin{pmatrix}B^{-1}&O\\O&A^{-1}\end{pmatrix}$`,
        String.raw`$\begin{pmatrix}A^{-1}&O\\O&B^{-1}\end{pmatrix}$`
      ],
      ans: 'A'
    },
    'ch3-1-q7': {
      type: 'tf', score: 2,
      q: String.raw`判断：秩为 $r$ 的矩阵中必有等于 $0$ 的 $r$ 阶子式。`,
      ans: false
    },
    'ch3-1-q21': {
      type: 'tf', score: 2,
      q: String.raw`判断：若 $A$ 为列满秩矩阵且 $AB=C$，则方程 $Bx=0$ 与 $Cx=0$ 同解。`,
      ans: true
    },
    'ch4-1-q17': {
      type: 'tf', score: 2,
      q: String.raw`判断：$n$ 维向量组 $\boldsymbol{a}_1,\boldsymbol{a}_2,\cdots,\boldsymbol{a}_n$ 线性无关的充分必要条件是任一 $n$ 维向量都可由它们线性表示。`,
      ans: true
    },
    'ch4-1-q18': {
      type: 'tf', score: 2,
      q: String.raw`判断：若向量组 $\boldsymbol{a}_1,\boldsymbol{a}_2,\cdots,\boldsymbol{a}_m$ 线性相关且 $\boldsymbol{a}_1\ne\boldsymbol{0}$，则存在某个 $\boldsymbol{a}_k$（$2\leqslant k\leqslant m$）可由 $\boldsymbol{a}_1,\cdots,\boldsymbol{a}_{k-1}$ 线性表示。`,
      ans: true
    },
    'ch4-1-q26': {
      type: 'choice', score: 3,
      q: String.raw`设 $A$ 为 $n$（$n\geqslant2$）阶矩阵，$A^*$ 为其伴随矩阵，若 $R(A)=n-1$，则 $R(A^*)=$（　）。`,
      opts: [String.raw`$0$`, String.raw`$1$`, String.raw`$n-1$`, String.raw`$n$`],
      ans: 'B'
    },
    'ch4-1-q33': {
      type: 'tf', score: 2,
      q: String.raw`判断：设 $\boldsymbol{\eta}_1,\cdots,\boldsymbol{\eta}_s$ 是非齐次线性方程组 $Ax=b$ 的解，若 $k_1+\cdots+k_s=1$，则 $k_1\boldsymbol{\eta}_1+\cdots+k_s\boldsymbol{\eta}_s$ 也是 $Ax=b$ 的解。`,
      ans: true
    },
    'ch4-1-q35': {
      type: 'tf', score: 2,
      q: String.raw`判断：集合 $V=\{\boldsymbol{x}=(x_1,\cdots,x_n)^{\mathrm{T}}\mid x_1+\cdots+x_n=1\}$ 对向量加法和数乘封闭，构成向量空间。`,
      ans: false
    },
    'ch5-1-q4': {
      type: 'tf', score: 2,
      q: String.raw`判断：设 $\boldsymbol{x}^{\mathrm{T}}\boldsymbol{x}=1$，$H=E-2\boldsymbol{xx}^{\mathrm{T}}$，则 $H$ 是对称的正交矩阵。`,
      ans: true
    },
    'ch5-1-q8': {
      type: 'tf', score: 2,
      q: String.raw`判断：设 $n$ 阶矩阵 $A,B$ 满足 $R(A)+R(B)<n$，则 $A$ 与 $B$ 有公共的特征值和公共的特征向量。`,
      ans: true
    },
    'ch5-1-q11': {
      type: 'tf', score: 2,
      q: String.raw`判断：若 $\lambda\ne0$ 是 $AB$ 的特征值，则 $\lambda$ 也是 $BA$ 的特征值。`,
      ans: true
    },
    'ch6-1-q8': {
      type: 'choice', score: 3,
      q: String.raw`平面上线性变换 $T\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}-1&0\\0&1\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}$ 的几何意义是（　）。`,
      opts: [
        String.raw`关于 $y$ 轴反射`,
        String.raw`关于 $x$ 轴反射`,
        String.raw`向 $y$ 轴投影`,
        String.raw`关于直线 $y=x$ 反射`
      ],
      ans: 'A'
    }
  }
};
