/* 高等数学（上）第1章 习题 1-3 函数的极限（12题）。 */
export default {
  id: 'ch1-3',
  name: '习题 1-3 函数的极限',
  questions: [
    {
      id: 'ch1-3-q1',
      point: ['第1章 函数与极限', '由函数图像求极限'],
      type: 'calc',
      score: 6,
      fig: 'assets/img/ch1-fig1-8.png',
      q: String.raw`对图 1-8 所示的函数 $f(x)$，求下列极限，如极限不存在，说明理由。
(1) $\lim\limits_{x\to-2}f(x)$；
(2) $\lim\limits_{x\to-1}f(x)$；
(3) $\lim\limits_{x\to0}f(x)$。`,
      ans: String.raw`(1) 当 $x$ 从两侧趋于 $-2$ 时，函数图形都趋近于点 $(-2,0)$，所以 $\lim\limits_{x\to-2}f(x)=0$。
(2) 当 $x$ 从两侧趋于 $-1$ 时，函数图形都趋近于点 $(-1,-1)$，所以 $\lim\limits_{x\to-1}f(x)=-1$。
(3) 当 $x\to0^-$ 时 $f(x)\to-1$，当 $x\to0^+$ 时 $f(x)\to1$，左右极限不相等，所以 $\lim\limits_{x\to0}f(x)$ 不存在。`,
      exp: String.raw`从图形读出左右极限；左右极限存在且相等，极限才存在，与函数在该点是否有定义无关。`,
      rubric: [
        {text: String.raw`(1) 极限为 $0$，2分`, score: 2},
        {text: String.raw`(2) 极限为 $-1$，2分`, score: 2},
        {text: String.raw`(3) 判断不存在并指出左右极限不等（$-1$ 与 $1$），2分`, score: 2}
      ]
    },
    {
      id: 'ch1-3-q2',
      point: ['第1章 函数与极限', '由图像判断函数极限不存在'],
      type: 'calc',
      score: 6,
      fig: 'assets/img/ch1-fig1-9.png',
      q: String.raw`对图 1-9 所示的函数 $f(x)$，下列陈述中哪些是对的，哪些是错的？
(1) $\lim\limits_{x\to0}f(x)$ 不存在；
(2) $\lim\limits_{x\to0}f(x)=0$；
(3) $\lim\limits_{x\to0}f(x)=1$；
(4) $\lim\limits_{x\to1}f(x)=0$；
(5) $\lim\limits_{x\to1}f(x)$ 不存在；
(6) 对每个 $x_0\in(-1,1)$，$\lim\limits_{x\to x_0}f(x)$ 存在。`,
      ans: String.raw`(1) 错。$x\to0$ 时左右两侧图形都趋近于原点，极限存在且为 $0$。
(2) 对。$f(0^+)=f(0^-)=0$。
(3) 错。极限值与 $f(0)$ 的值无关，实际上 $\lim\limits_{x\to0}f(x)=0$。
(4) 错。$x\to1^-$ 时 $f(x)\to0$，$x\to1^+$ 时 $f(x)\to0$？观察图形：$x<1$ 时图形是两条斜线，$x\to1^-$ 时 $f(x)\to-1$；$x>1$ 时 $f(x)=x-1\to0$，左右极限不相等，极限不存在。
(5) 对。$f(1^-)=-1$，$f(1^+)=0$，左右极限不等。
(6) 对。在 $(-1,0)\cup(0,1)$ 内图形是连续的线段，在 $x=0$ 处极限为 $0$，所以每个 $x_0\in(-1,1)$ 处极限都存在。`,
      exp: String.raw`逐条对照图形：先看左右两侧是否趋近同一高度，再注意 $x_0$ 处函数值不影响极限。`,
      rubric: [
        {text: String.raw`(1)(3) 判断错误并说明极限为 $0$，每问1分`, score: 2},
        {text: String.raw`(2) 判断正确，1分`, score: 1},
        {text: String.raw`(4) 判断错误并指出左右极限不等，1分`, score: 1},
        {text: String.raw`(5) 判断正确，1分`, score: 1},
        {text: String.raw`(6) 判断正确，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-3-q3',
      point: ['第1章 函数与极限', '单侧极限与函数图像'],
      type: 'calc',
      score: 8,
      fig: 'assets/img/ch1-fig1-10.png',
      q: String.raw`对图 1-10 所示的函数，下列陈述中哪些是对的，哪些是错的？
(1) $\lim\limits_{x\to-1^+}f(x)=1$；
(2) $\lim\limits_{x\to-1^-}f(x)$ 不存在；
(3) $\lim\limits_{x\to0}f(x)=0$；
(4) $\lim\limits_{x\to0}f(x)=1$；
(5) $\lim\limits_{x\to1^-}f(x)=1$；
(6) $\lim\limits_{x\to1^+}f(x)=0$；
(7) $\lim\limits_{x\to2^-}f(x)=0$；
(8) $\lim\limits_{x\to2}f(x)=0$。`,
      ans: String.raw`(1) 对。$x$ 从右侧趋近 $-1$ 时图形趋近于点 $(-1,1)$。
(2) 对。函数只在 $[-1,2]$ 上有定义，$x<-1$ 时无定义，左极限不存在。
(3) 对。$f(0^+)=f(0^-)=0$。
(4) 错。极限值与 $f(0)=1$ 无关，实际上 $\lim\limits_{x\to0}f(x)=0$。
(5) 对。$x\to1^-$ 时图形趋近于 $(1,1)$。
(6) 对。$x\to1^+$ 时图形趋近于 $(1,0)$。
(7) 对。$x\to2^-$ 时图形趋近于 $(2,0)$。
(8) 错。$x>2$ 时函数无定义，右极限不存在，所以 $x\to2$ 的极限不存在。`,
      exp: String.raw`单侧极限只看对应一侧；端点处若一侧无定义，则该侧极限不存在。`,
      rubric: [
        {text: String.raw`(1)(2)(3)(5)(6)(7) 判断正确，每问1分`, score: 6},
        {text: String.raw`(4) 判断错误并说明极限为 $0$，1分`, score: 1},
        {text: String.raw`(8) 判断错误并说明右极限不存在，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-3-q4',
      point: ['第1章 函数与极限', '左极限、右极限与极限存在性'],
      type: 'calc',
      score: 5,
      q: String.raw`求 $f(x)=\dfrac{x}{x}$，$\varphi(x)=\dfrac{|x|}{x}$ 当 $x\to0$ 时的左、右极限，并说明它们在 $x\to0$ 时的极限是否存在。`,
      ans: String.raw`对 $f(x)$：当 $x\ne0$ 时 $f(x)=1$，所以
$$\lim_{x\to0^+}f(x)=1,\quad \lim_{x\to0^-}f(x)=1.$$
左右极限存在且相等，故 $\lim\limits_{x\to0}f(x)=1$。
对 $\varphi(x)$：当 $x>0$ 时 $\varphi(x)=\dfrac{x}{x}=1$；当 $x<0$ 时 $\varphi(x)=\dfrac{-x}{x}=-1$，所以
$$\lim_{x\to0^+}\varphi(x)=1,\quad \lim_{x\to0^-}\varphi(x)=-1.$$
左右极限不相等，故 $\lim\limits_{x\to0}\varphi(x)$ 不存在。`,
      exp: String.raw`先去绝对值，再分别求左右极限；左右极限相等则极限存在且等于该值。`,
      rubric: [
        {text: String.raw`$f(x)$ 左右极限均为 $1$，1分`, score: 1},
        {text: String.raw`说明 $f(x)$ 极限存在且为 $1$，1分`, score: 1},
        {text: String.raw`$\varphi(x)$ 右极限 $1$、左极限 $-1$，2分`, score: 2},
        {text: String.raw`说明 $\varphi(x)$ 极限不存在，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-3-q5',
      point: ['第1章 函数与极限', '用ε-δ定义证明函数极限'],
      type: 'calc',
      score: 8,
      q: String.raw`*5. 根据函数极限的定义证明：
(1) $\lim\limits_{x\to3}(3x-1)=8$；
(2) $\lim\limits_{x\to2}(5x+2)=12$；
(3) $\lim\limits_{x\to-2}\dfrac{x^2-4}{x+2}=-4$；
(4) $\lim\limits_{x\to-\frac{1}{2}}\dfrac{1-4x^2}{2x+1}=2$。`,
      ans: String.raw`(1) $|(3x-1)-8|=3|x-3|$。对任意 $\varepsilon>0$，取 $\delta=\dfrac{\varepsilon}{3}$，当 $0<|x-3|<\delta$ 时 $|(3x-1)-8|<3\cdot\dfrac{\varepsilon}{3}=\varepsilon$，故极限为 $8$。
(2) $|(5x+2)-12|=5|x-2|$。对任意 $\varepsilon>0$，取 $\delta=\dfrac{\varepsilon}{5}$，当 $0<|x-2|<\delta$ 时 $|(5x+2)-12|<\varepsilon$，故极限为 $12$。
(3) 当 $x\ne-2$ 时，
$$\left|\frac{x^2-4}{x+2}-(-4)\right|=|x-2+4|=|x+2|.$$
对任意 $\varepsilon>0$，取 $\delta=\varepsilon$，当 $0<|x-(-2)|<\delta$ 时 $\left|\dfrac{x^2-4}{x+2}+4\right|<\varepsilon$，故极限为 $-4$。
(4) 当 $x\ne-\dfrac{1}{2}$ 时，
$$\left|\frac{1-4x^2}{2x+1}-2\right|=|1-2x-2|=2\left|x+\frac{1}{2}\right|.$$
对任意 $\varepsilon>0$，取 $\delta=\dfrac{\varepsilon}{2}$，当 $0<\left|x+\dfrac{1}{2}\right|<\delta$ 时 $\left|\dfrac{1-4x^2}{2x+1}-2\right|<\varepsilon$，故极限为 $2$。`,
      exp: String.raw`把 $|f(x)-A|$ 化简成 $k|x-x_0|$ 的形式，再取 $\delta=\varepsilon/k$。`,
      rubric: [
        {text: String.raw`(1) 化简出 $3|x-3|$ 并取 $\delta=\varepsilon/3$，2分`, score: 2},
        {text: String.raw`(2) 化简出 $5|x-2|$ 并取 $\delta=\varepsilon/5$，2分`, score: 2},
        {text: String.raw`(3) 约分得到 $|x+2|$ 并取 $\delta=\varepsilon$，2分`, score: 2},
        {text: String.raw`(4) 约分得到 $2\left|x+\dfrac{1}{2}\right|$ 并取 $\delta=\varepsilon/2$，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-3-q6',
      point: ['第1章 函数与极限', '用ε-X定义证明函数极限'],
      type: 'calc',
      score: 4,
      q: String.raw`*6. 根据函数极限的定义证明：
(1) $\lim\limits_{x\to\infty}\dfrac{1+x^3}{2x^3}=\dfrac{1}{2}$；
(2) $\lim\limits_{x\to+\infty}\dfrac{\sin x}{\sqrt{x}}=0$。`,
      ans: String.raw`(1) 因为
$$\left|\frac{1+x^3}{2x^3}-\frac{1}{2}\right|=\frac{1}{2|x|^3},$$
对任意 $\varepsilon>0$，要使 $\dfrac{1}{2|x|^3}<\varepsilon$，只要 $|x|>\dfrac{1}{\sqrt[3]{2\varepsilon}}$。取 $X=\dfrac{1}{\sqrt[3]{2\varepsilon}}$，当 $|x|>X$ 时不等式成立，故极限为 $\dfrac{1}{2}$。
(2) 因为
$$\left|\frac{\sin x}{\sqrt{x}}-0\right|\le\frac{1}{\sqrt{x}},$$
对任意 $\varepsilon>0$，要使 $\dfrac{1}{\sqrt{x}}<\varepsilon$，只要 $x>\dfrac{1}{\varepsilon^2}$。取 $X=\dfrac{1}{\varepsilon^2}$，当 $x>X$ 时不等式成立，故极限为 $0$。`,
      exp: String.raw`$x\to\infty$ 型用 $|x|>X$ 控制；第(2)题用 $|\sin x|\le1$ 放大。`,
      rubric: [
        {text: String.raw`(1) 化简出 $\dfrac{1}{2|x|^3}$ 并取 $X=\dfrac{1}{\sqrt[3]{2\varepsilon}}$，2分`, score: 2},
        {text: String.raw`(2) 放大为 $\dfrac{1}{\sqrt{x}}$ 并取 $X=\dfrac{1}{\varepsilon^2}$，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-3-q7',
      point: ['第1章 函数与极限', '按ε-δ定义估计δ'],
      type: 'calc',
      score: 4,
      q: String.raw`*7. 当 $x\to2$ 时，$y=x^2\to4$。问 $\delta$ 等于多少，使当 $|x-2|<\delta$ 时，$|y-4|<0.001$？`,
      ans: String.raw`先限制 $|x-2|<1$，即 $1<x<3$，此时 $|x+2|<5$。于是
$$|x^2-4|=|x+2||x-2|<5|x-2|.$$
要使 $|x^2-4|<0.001$，只要 $5|x-2|<0.001$，即 $|x-2|<0.0002$。
取 $\delta=0.0002$（它小于 $1$，与前面的限制相容），则当 $0<|x-2|<\delta$ 时 $|x^2-4|<0.001$。`,
      exp: String.raw`先限定 $|x-2|<1$ 把 $|x+2|$ 放大成 $5$，再解 $5|x-2|<0.001$。`,
      rubric: [
        {text: String.raw`先限定 $|x-2|<1$ 并得到 $|x+2|<5$，2分`, score: 2},
        {text: String.raw`解出 $|x-2|<0.0002$，取 $\delta=0.0002$，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-3-q8',
      point: ['第1章 函数与极限', '按ε-X定义估计X'],
      type: 'calc',
      score: 4,
      q: String.raw`*8. 当 $x\to\infty$ 时，$y=\dfrac{x^2-1}{x^2+3}\to1$。问 $X$ 等于多少，使当 $|x|>X$ 时，$|y-1|<0.01$？`,
      ans: String.raw`因为
$$\left|\frac{x^2-1}{x^2+3}-1\right|=\frac{4}{x^2+3}<\frac{4}{x^2},$$
要使 $\left|\dfrac{x^2-1}{x^2+3}-1\right|<0.01$，只要 $\dfrac{4}{x^2}<0.01$，即 $|x|>20$。
取 $X=20$，则当 $|x|>X$ 时 $\left|\dfrac{x^2-1}{x^2+3}-1\right|<0.01$。`,
      exp: String.raw`把分式差化简后放大为 $\dfrac{4}{x^2}$，再解不等式。`,
      rubric: [
        {text: String.raw`化简得 $\dfrac{4}{x^2+3}<\dfrac{4}{x^2}$，2分`, score: 2},
        {text: String.raw`解出 $|x|>20$，取 $X=20$，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-3-q9',
      point: ['第1章 函数与极限', '绝对值函数的极限证明'],
      type: 'calc',
      score: 3,
      q: String.raw`*9. 证明函数 $f(x)=|x|$ 当 $x\to0$ 时极限为零。`,
      ans: String.raw`因为 $\big||x|-0\big|=|x|=|x-0|$，对任意 $\varepsilon>0$，取 $\delta=\varepsilon$，当 $0<|x-0|<\delta$ 时
$$\big||x|-0\big|=|x|<\varepsilon,$$
所以 $\lim\limits_{x\to0}|x|=0$。`,
      exp: String.raw`直接按定义，取 $\delta=\varepsilon$。`,
      rubric: [
        {text: String.raw`写出 $\big||x|-0\big|=|x-0|$，1分`, score: 1},
        {text: String.raw`取 $\delta=\varepsilon$ 并完成论证，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-3-q10',
      point: ['第1章 函数与极限', '无穷远处极限与单侧极限的关系'],
      type: 'calc',
      score: 4,
      q: String.raw`*10. 证明：若 $x\to+\infty$ 及 $x\to-\infty$ 时，函数 $f(x)$ 的极限都存在且都等于 $A$，则 $\lim\limits_{x\to\infty}f(x)=A$。`,
      ans: String.raw`对任意 $\varepsilon>0$，由 $\lim\limits_{x\to+\infty}f(x)=A$，存在 $X_1>0$，当 $x>X_1$ 时 $|f(x)-A|<\varepsilon$；由 $\lim\limits_{x\to-\infty}f(x)=A$，存在 $X_2>0$，当 $x<-X_2$ 时 $|f(x)-A|<\varepsilon$。
取 $X=\max\{X_1,X_2\}$，当 $|x|>X$ 时，或者 $x>X\ge X_1$，或者 $x<-X\le-X_2$，两种情形都有 $|f(x)-A|<\varepsilon$。所以 $\lim\limits_{x\to\infty}f(x)=A$。`,
      exp: String.raw`分别取两个 $X$，再取较大者；$|x|>X$ 拆成 $x>X$ 或 $x<-X$ 两种情况。`,
      rubric: [
        {text: String.raw`分别写出 $x\to+\infty$ 与 $x\to-\infty$ 的极限条件，2分`, score: 2},
        {text: String.raw`取 $X=\max\{X_1,X_2\}$ 并分两种情况说明，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-3-q11',
      point: ['第1章 函数与极限', '左右极限与极限存在的充要条件'],
      type: 'calc',
      score: 6,
      q: String.raw`*11. 根据函数极限的定义证明：函数 $f(x)$ 当 $x\to x_0$ 时极限存在的充分必要条件是左极限、右极限各自存在并且相等。`,
      ans: String.raw`必要性：设 $\lim\limits_{x\to x_0}f(x)=A$，则对任意 $\varepsilon>0$，存在 $\delta>0$，当 $0<|x-x_0|<\delta$ 时 $|f(x)-A|<\varepsilon$。特别地，当 $0<x-x_0<\delta$ 时也有 $|f(x)-A|<\varepsilon$，所以 $\lim\limits_{x\to x_0^+}f(x)=A$；当 $-\delta<x-x_0<0$ 时也有 $|f(x)-A|<\varepsilon$，所以 $\lim\limits_{x\to x_0^-}f(x)=A$。
充分性：设 $\lim\limits_{x\to x_0^+}f(x)=\lim\limits_{x\to x_0^-}f(x)=A$。对任意 $\varepsilon>0$，存在 $\delta_1>0$，当 $0<x-x_0<\delta_1$ 时 $|f(x)-A|<\varepsilon$；存在 $\delta_2>0$，当 $-\delta_2<x-x_0<0$ 时 $|f(x)-A|<\varepsilon$。取 $\delta=\min\{\delta_1,\delta_2\}$，当 $0<|x-x_0|<\delta$ 时，$x$ 落在 $x_0$ 的右侧或左侧，都有 $|f(x)-A|<\varepsilon$，所以 $\lim\limits_{x\to x_0}f(x)=A$。`,
      exp: String.raw`必要性由 $0<|x-x_0|<\delta$ 推出单侧；充分性取 $\delta=\min\{\delta_1,\delta_2\}$ 合并两侧。`,
      rubric: [
        {text: String.raw`必要性：由极限定义分别推出左、右极限为 $A$，3分`, score: 3},
        {text: String.raw`充分性：取 $\delta=\min\{\delta_1,\delta_2\}$ 并说明两侧同时成立，3分`, score: 3}
      ]
    },
    {
      id: 'ch1-3-q12',
      point: ['第1章 函数与极限', '函数极限的局部有界性'],
      type: 'calc',
      score: 5,
      q: String.raw`*12. 试给出 $x\to\infty$ 时函数极限的局部有界性的定理，并加以证明。`,
      ans: String.raw`定理：如果 $\lim\limits_{x\to\infty}f(x)=A$，那么存在常数 $M>0$ 和 $X>0$，使得当 $|x|>X$ 时，$|f(x)|\le M$。
证明：因为 $\lim\limits_{x\to\infty}f(x)=A$，取 $\varepsilon=1>0$，存在 $X>0$，当 $|x|>X$ 时 $|f(x)-A|<1$，于是
$$|f(x)|\le|f(x)-A|+|A|<1+|A|.$$
取 $M=|A|+1$，则当 $|x|>X$ 时 $|f(x)|\le M$。`,
      exp: String.raw`取 $\varepsilon=1$，用 $|f(x)|\le|f(x)-A|+|A|$ 放大。`,
      rubric: [
        {text: String.raw`正确叙述定理（$M>0$、$X>0$ 及 $|x|>X$ 时 $|f(x)|\le M$），2分`, score: 2},
        {text: String.raw`取 $\varepsilon=1$ 得到 $|f(x)-A|<1$，1分`, score: 1},
        {text: String.raw`用三角不等式取 $M=|A|+1$ 完成证明，2分`, score: 2}
      ]
    }
  ]
};
