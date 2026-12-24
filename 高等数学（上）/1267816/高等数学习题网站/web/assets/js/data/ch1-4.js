/* 高等数学（上）第1章 习题 1-4 无穷小与无穷大（8题）。 */
export default {
  id: 'ch1-4',
  name: '习题 1-4 无穷小与无穷大',
  questions: [
    {
      id: 'ch1-4-q1',
      point: ['第1章 函数与极限', '两个无穷小之商'],
      type: 'calc',
      score: 4,
      q: String.raw`*1. 两个无穷小的商是否一定是无穷小？举例说明之。`,
      ans: String.raw`不一定。例如当 $x\to0$ 时，$\alpha(x)=2x$ 与 $\beta(x)=3x$ 都是无穷小，但
$$\frac{\alpha(x)}{\beta(x)}=\frac{2}{3},$$
它的极限是 $\dfrac{2}{3}\ne0$，不是无穷小。`,
      exp: String.raw`无穷小是极限为 $0$ 的变量，两个无穷小的商可以是常数、无穷小，也可以是无界量，取决于它们的阶。`,
      rubric: [
        {text: String.raw`判断“不一定”，1分`, score: 1},
        {text: String.raw`举出两个同阶无穷小之商为常数的例子，2分`, score: 2},
        {text: String.raw`说明该商不是无穷小，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-4-q2',
      point: ['第1章 函数与极限', '用定义证明无穷小'],
      type: 'calc',
      score: 4,
      q: String.raw`*2. 根据定义证明：
(1) $y=\dfrac{x^2-9}{x+3}$ 为当 $x\to3$ 时的无穷小；
(2) $y=x\sin\dfrac{1}{x}$ 为当 $x\to0$ 时的无穷小。`,
      ans: String.raw`(1) 当 $x\ne-3$ 时，$\left|\dfrac{x^2-9}{x+3}\right|=|x-3|$。对任意 $\varepsilon>0$，取 $\delta=\varepsilon$，当 $0<|x-3|<\delta$ 时 $\left|\dfrac{x^2-9}{x+3}\right|<\varepsilon$，所以它是 $x\to3$ 时的无穷小。
(2) 因为 $\left|x\sin\dfrac{1}{x}\right|\le|x|$，对任意 $\varepsilon>0$，取 $\delta=\varepsilon$，当 $0<|x|<\delta$ 时 $\left|x\sin\dfrac{1}{x}\right|<\varepsilon$，所以它是 $x\to0$ 时的无穷小。`,
      exp: String.raw`按无穷小的定义：证明函数绝对值可以小于任意给定的 $\varepsilon$；第(2)题用 $|\sin|\le1$ 放大。`,
      rubric: [
        {text: String.raw`(1) 化简为 $|x-3|$ 并取 $\delta=\varepsilon$，2分`, score: 2},
        {text: String.raw`(2) 用 $\left|\sin\dfrac{1}{x}\right|\le1$ 放大并取 $\delta=\varepsilon$，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-4-q3',
      point: ['第1章 函数与极限', '用定义证明无穷大'],
      type: 'calc',
      score: 4,
      q: String.raw`*3. 根据定义证明：函数 $y=\dfrac{1+2x}{x}$ 为当 $x\to0$ 时的无穷大。问 $x$ 应满足什么条件，能使 $|y|>10^4$？`,
      ans: String.raw`因为
$$\left|\frac{1+2x}{x}\right|=\left|\frac{1}{x}+2\right|\ge\frac{1}{|x|}-2,$$
对任意 $M>0$，要使 $\left|\dfrac{1+2x}{x}\right|>M$，只要 $\dfrac{1}{|x|}-2>M$，即 $|x|<\dfrac{1}{M+2}$。取 $\delta=\dfrac{1}{M+2}$，当 $0<|x|<\delta$ 时 $\left|\dfrac{1+2x}{x}\right|>M$，所以它是 $x\to0$ 时的无穷大。
取 $M=10^4$，当 $0<|x|<\dfrac{1}{10002}$ 时，就有 $|y|>10^4$。`,
      exp: String.raw`按无穷大的定义，把 $|y|$ 缩小成 $\dfrac{1}{|x|}-2$，再解 $\dfrac{1}{|x|}-2>M$。`,
      rubric: [
        {text: String.raw`写出 $\left|\dfrac{1+2x}{x}\right|\ge\dfrac{1}{|x|}-2$，2分`, score: 2},
        {text: String.raw`取 $\delta=\dfrac{1}{M+2}$ 完成证明，1分`, score: 1},
        {text: String.raw`得到 $0<|x|<\dfrac{1}{10002}$，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-4-q4',
      point: ['第1章 函数与极限', '极限运算法则求有理式极限'],
      type: 'calc',
      score: 4,
      q: String.raw`4. 求下列极限并说明理由：
(1) $\lim\limits_{x\to\infty}\dfrac{2x+1}{x}$；
(2) $\lim\limits_{x\to0}\dfrac{1-x^2}{1-x}$。`,
      ans: String.raw`(1) $\lim\limits_{x\to\infty}\dfrac{2x+1}{x}=\lim\limits_{x\to\infty}\left(2+\dfrac{1}{x}\right)=2$。理由：$\dfrac{1}{x}$ 是 $x\to\infty$ 时的无穷小，常数 $2$ 与无穷小之和的极限为 $2$。
(2) 当 $x\ne1$ 时 $\dfrac{1-x^2}{1-x}=1+x$，所以 $\lim\limits_{x\to0}\dfrac{1-x^2}{1-x}=\lim\limits_{x\to0}(1+x)=1$。理由：多项式函数在 $x=0$ 处连续（直接代入）。`,
      exp: String.raw`(1) 拆成常数与无穷小之和；(2) 先约去公因式 $1-x$，再代入。`,
      rubric: [
        {text: String.raw`(1) 极限为 $2$ 并说明 $1/x$ 为无穷小，2分`, score: 2},
        {text: String.raw`(2) 约分得 $1+x$，极限为 $1$ 并说明理由，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-4-q5',
      point: ['第1章 函数与极限', '函数极限与无穷大的定义表'],
      type: 'calc',
      score: 8,
      q: String.raw`*5. 根据函数极限或无穷大定义，填写下表：行依次为 $x\to x_0$、$x\to x_0^+$、$x\to x_0^-$、$x\to\infty$、$x\to+\infty$、$x\to-\infty$，列依次为 $f(x)\to A$、$f(x)\to\infty$、$f(x)\to+\infty$、$f(x)\to-\infty$，共 6 行 4 列 24 格。`,
      ans: String.raw`表的每一格都由“对自变量的限制”和“对函数值的结论”两部分组成。
结论部分：
$f(x)\to A$：$\forall\varepsilon>0$，$|f(x)-A|<\varepsilon$；
$f(x)\to\infty$：$\forall M>0$，$|f(x)|>M$；
$f(x)\to+\infty$：$\forall M>0$，$f(x)>M$；
$f(x)\to-\infty$：$\forall M>0$，$f(x)<-M$。
自变量部分：
$x\to x_0$：$\exists\delta>0$，$0<|x-x_0|<\delta$；
$x\to x_0^+$：$\exists\delta>0$，$0<x-x_0<\delta$；
$x\to x_0^-$：$\exists\delta>0$，$-\delta<x-x_0<0$；
$x\to\infty$：$\exists X>0$，$|x|>X$；
$x\to+\infty$：$\exists X>0$，$x>X$；
$x\to-\infty$：$\exists X>0$，$x<-X$。
把任一行与任一列组合，即得对应格的定义。例如 $x\to x_0^-$ 且 $f(x)\to+\infty$：$\forall M>0$，$\exists\delta>0$，当 $-\delta<x-x_0<0$ 时，$f(x)>M$。`,
      exp: String.raw`横向看函数的趋势决定不等式的形式（用 $\varepsilon$ 还是 $M$），纵向看自变量的过程决定 $x$ 的范围。`,
      rubric: [
        {text: String.raw`$x\to x_0$、$x\to x_0^+$、$x\to x_0^-$ 三行的自变量条件正确，3分（每行1分）`, score: 3},
        {text: String.raw`$x\to\infty$、$x\to+\infty$、$x\to-\infty$ 三行的自变量条件正确，3分（每行1分）`, score: 3},
        {text: String.raw`四种函数趋势对应的结论不等式正确，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-4-q6',
      point: ['第1章 函数与极限', '函数无界与无穷大的区别'],
      type: 'calc',
      score: 4,
      q: String.raw`*6. 函数 $y=x\cos x$ 在 $(-\infty,+\infty)$ 内是否有界？这个函数是否为 $x\to+\infty$ 时的无穷大？为什么？`,
      ans: String.raw`无界。对任意 $M>0$，取 $x_0=2k\pi$ 充分大，则 $\cos x_0=1$，$y(x_0)=2k\pi>M$，所以 $y=x\cos x$ 在 $(-\infty,+\infty)$ 内无界。
不是 $x\to+\infty$ 时的无穷大。对任意 $M>0$ 和任意 $X>0$，取 $x_0=2k\pi+\dfrac{\pi}{2}>X$，则 $\cos x_0=0$，$y(x_0)=0<M$，不满足无穷大的定义。`,
      exp: String.raw`无界只需找到一列点使函数值超过任意 $M$；无穷大要求 $x$ 充分大后所有点的函数值都超过 $M$，这里余弦会取零，故不是。`,
      rubric: [
        {text: String.raw`判断无界，并用 $x=2k\pi$ 说明，2分`, score: 2},
        {text: String.raw`判断不是无穷大，并用 $x=2k\pi+\dfrac{\pi}{2}$ 说明，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-4-q7',
      point: ['第1章 函数与极限', '无界但非无穷大的函数'],
      type: 'calc',
      score: 4,
      q: String.raw`*7. 证明：函数 $y=\dfrac{1}{x}\sin\dfrac{1}{x}$ 在区间 $(0,1]$ 内无界，但这个函数不是 $x\to0^+$ 时的无穷大。`,
      ans: String.raw`无界：对任意 $M>0$，取 $x_k=\dfrac{1}{2k\pi+\dfrac{\pi}{2}}\in(0,1]$（$k$ 充分大），则
$$y(x_k)=\left(2k\pi+\frac{\pi}{2}\right)\sin\frac{\pi}{2}=2k\pi+\frac{\pi}{2},$$
当 $k$ 充分大时 $y(x_k)>M$，所以函数在 $(0,1]$ 内无界。
不是 $x\to0^+$ 时的无穷大：对任意 $M>0$ 和任意 $\delta>0$，取 $x_k=\dfrac{1}{2k\pi}$，当 $k$ 充分大时 $0<x_k<\delta$，但
$$y(x_k)=2k\pi\sin2k\pi=0<M,$$
所以不满足无穷大的定义。`,
      exp: String.raw`取使 $\sin\dfrac{1}{x}=1$ 的点列证明无界，取使 $\sin\dfrac{1}{x}=0$ 的点列证明不是无穷大。`,
      rubric: [
        {text: String.raw`取 $x_k=\dfrac{1}{2k\pi+\pi/2}$ 证明无界，2分`, score: 2},
        {text: String.raw`取 $x_k=\dfrac{1}{2k\pi}$ 证明不是无穷大，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-4-q8',
      point: ['第1章 函数与极限', '曲线的水平渐近线与铅直渐近线'],
      type: 'calc',
      score: 4,
      q: String.raw`*8. 求函数 $f(x)=\dfrac{4}{2-x^2}$ 的图形的渐近线。`,
      ans: String.raw`因为 $\lim\limits_{x\to\infty}\dfrac{4}{2-x^2}=0$，所以 $y=0$ 是水平渐近线。
因为当 $x\to\pm\sqrt{2}$ 时 $2-x^2\to0$，从而 $\lim\limits_{x\to\pm\sqrt{2}}\dfrac{4}{2-x^2}=\infty$，所以 $x=-\sqrt{2}$ 与 $x=\sqrt{2}$ 都是铅直渐近线。`,
      exp: String.raw`水平渐近线看 $x\to\infty$ 时函数是否趋于常数；铅直渐近线看使分母为零且分子非零的点。`,
      rubric: [
        {text: String.raw`求出水平渐近线 $y=0$，2分`, score: 2},
        {text: String.raw`求出两条铅直渐近线 $x=\pm\sqrt{2}$，2分`, score: 2}
      ]
    }
  ]
};
