/* 高等数学（上）第1章 习题 1-7 无穷小的比较（6题）。 */
export default {
  id: 'ch1-7',
  name: '习题 1-7 无穷小的比较',
  questions: [
    {
      id: 'ch1-7-q1',
      point: ['第1章 函数与极限', '无穷小阶的比较'],
      type: 'calc',
      score: 3,
      q: String.raw`1. 当 $x\to0$ 时，$2x-x^2$ 与 $x^2-x^3$ 相比，哪一个是高阶无穷小？`,
      ans: String.raw`因为
$$\lim_{x\to0}\frac{x^2-x^3}{2x-x^2}=\lim_{x\to0}\frac{x(1-x)}{2-x}=0,$$
所以当 $x\to0$ 时，$x^2-x^3$ 是比 $2x-x^2$ 高阶的无穷小。`,
      exp: String.raw`求两者之比的极限，极限为 $0$ 则分子是分母的高阶无穷小。`,
      rubric: [
        {text: String.raw`正确作比并求出极限为 $0$，2分`, score: 2},
        {text: String.raw`结论：$x^2-x^3$ 是高阶无穷小，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-7-q2',
      point: ['第1章 函数与极限', '无穷小阶的比较与等价无穷小'],
      type: 'calc',
      score: 3,
      q: String.raw`2. 当 $x\to0$ 时，$(1-\cos x)^2$ 与 $\sin^2x$ 相比，哪一个是高阶无穷小？`,
      ans: String.raw`因为当 $x\to0$ 时 $1-\cos x\sim\dfrac{1}{2}x^2$，$\sin x\sim x$，所以
$$\lim_{x\to0}\frac{(1-\cos x)^2}{\sin^2x}=\lim_{x\to0}\frac{\left(\frac{1}{2}x^2\right)^2}{x^2}=\lim_{x\to0}\frac{x^2}{4}=0.$$
所以 $(1-\cos x)^2$ 是比 $\sin^2x$ 高阶的无穷小。`,
      exp: String.raw`用等价无穷小代换 $\dfrac{1-\cos x}{x^2/2}\to1$ 与 $\dfrac{\sin x}{x}\to1$，再求比值极限。`,
      rubric: [
        {text: String.raw`正确作比并用等价无穷小化简，2分`, score: 2},
        {text: String.raw`结论：$(1-\cos x)^2$ 是高阶无穷小，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-7-q3',
      point: ['第1章 函数与极限', '同阶无穷小与等价无穷小判定'],
      type: 'calc',
      score: 4,
      q: String.raw`3. 当 $x\to1$ 时，无穷小 $1-x$ 和 (1) $1-x^3$，(2) $\dfrac{1}{2}(1-x^2)$ 是否同阶，是否等价？`,
      ans: String.raw`(1) $\lim\limits_{x\to1}\dfrac{1-x}{1-x^3}=\lim\limits_{x\to1}\dfrac{1}{1+x+x^2}=\dfrac{1}{3}$，是同阶无穷小，但不等价。
(2) $\lim\limits_{x\to1}\dfrac{1-x}{\frac{1}{2}(1-x^2)}=\lim\limits_{x\to1}\dfrac{2}{1+x}=1$，是同阶无穷小，也是等价无穷小。`,
      exp: String.raw`同阶看比值极限是否为非零常数，等价看比值极限是否为 $1$；先因式分解再约分。`,
      rubric: [
        {text: String.raw`(1) 比值极限为 $\dfrac{1}{3}$，判断同阶不等价，2分`, score: 2},
        {text: String.raw`(2) 比值极限为 $1$，判断同阶且等价，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-7-q4',
      point: ['第1章 函数与极限', '等价无穷小的证明'],
      type: 'calc',
      score: 4,
      q: String.raw`4. 证明：当 $x\to0$ 时，有
(1) $\arctan x\sim x$；
(2) $\sec x-1\sim\dfrac{x^2}{2}$。`,
      ans: String.raw`(1) 令 $x=\tan t$，则 $t=\arctan x$，当 $x\to0$ 时 $t\to0$。于是
$$\lim_{x\to0}\frac{\arctan x}{x}=\lim_{t\to0}\frac{t}{\tan t}=\lim_{t\to0}\left(\frac{t}{\sin t}\cdot\cos t\right)=1,$$
所以 $\arctan x\sim x\ (x\to0)$。
(2) 因为
$$\sec x-1=\frac{1-\cos x}{\cos x},$$
而 $1-\cos x\sim\dfrac{x^2}{2}$，$\lim\limits_{x\to0}\cos x=1$，所以
$$\lim_{x\to0}\frac{\sec x-1}{\frac{x^2}{2}}=\lim_{x\to0}\frac{1-\cos x}{\frac{x^2}{2}}\cdot\frac{1}{\cos x}=1,$$
即 $\sec x-1\sim\dfrac{x^2}{2}\ (x\to0)$。`,
      exp: String.raw`(1) 用换元把反三角函数化为三角函数；(2) 化为 $\dfrac{1-\cos x}{\cos x}$，再用 $1-\cos x\sim\dfrac{x^2}{2}$。`,
      rubric: [
        {text: String.raw`(1) 正确换元并求出比值极限为 $1$，2分`, score: 2},
        {text: String.raw`(2) 化为 $\dfrac{1-\cos x}{\cos x}$ 并求出比值极限为 $1$，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-7-q5',
      point: ['第1章 函数与极限', '等价无穷小替换求极限'],
      type: 'calc',
      score: 8,
      q: String.raw`5. 利用等价无穷小的性质，求下列极限：
(1) $\lim\limits_{x\to0}\dfrac{\tan3x}{2x}$；
(2) $\lim\limits_{x\to0}\dfrac{\sin(x^n)}{(\sin x)^m}$（$n,m$ 为正整数）；
(3) $\lim\limits_{x\to0}\dfrac{\tan x-\sin x}{\sin^3x}$；
(4) $\lim\limits_{x\to0}\dfrac{\sin x-\tan x}{(\sqrt[3]{1+x^2}-1)(\sqrt{1+\sin x}-1)}$。`,
      ans: String.raw`(1) 当 $x\to0$ 时 $\tan3x\sim3x$，所以 $\lim\limits_{x\to0}\dfrac{\tan3x}{2x}=\lim\limits_{x\to0}\dfrac{3x}{2x}=\dfrac{3}{2}$。
(2) 当 $x\to0$ 时 $\sin(x^n)\sim x^n$，$\sin x\sim x$，所以
$$\lim_{x\to0}\frac{\sin(x^n)}{(\sin x)^m}=\lim_{x\to0}\frac{x^n}{x^m}=\begin{cases}0, & n>m,\\ 1, & n=m,\\ \infty, & n<m.\end{cases}$$
(3) 分子 $\tan x-\sin x=\sin x\left(\dfrac{1}{\cos x}-1\right)=\sin x\cdot\dfrac{1-\cos x}{\cos x}\sim x\cdot\dfrac{x^2}{2}=\dfrac{x^3}{2}$，分母 $\sin^3x\sim x^3$，所以原式 $=\lim\limits_{x\to0}\dfrac{\frac{1}{2}x^3}{x^3}=\dfrac{1}{2}$。
(4) 分子 $\sin x-\tan x=\sin x(1-\sec x)=-\sin x\cdot\dfrac{1-\cos x}{\cos x}\sim-x\cdot\dfrac{x^2}{2}=-\dfrac{x^3}{2}$；
分母中 $\sqrt[3]{1+x^2}-1\sim\dfrac{1}{3}x^2$，$\sqrt{1+\sin x}-1\sim\dfrac{1}{2}\sin x\sim\dfrac{x}{2}$，分母 $\sim\dfrac{x^3}{6}$。
所以原式 $=\lim\limits_{x\to0}\dfrac{-\frac{1}{2}x^3}{\frac{1}{6}x^3}=-3$。`,
      exp: String.raw`乘除因子可直接用等价无穷小代换，加减项不能直接代换；$\tan x-\sin x$、$\sqrt[n]{1+\Box}-1\sim\dfrac{\Box}{n}$ 是常用等价关系。`,
      rubric: [
        {text: String.raw`(1) 极限为 $\dfrac{3}{2}$，1分`, score: 1},
        {text: String.raw`(2) 分 $n>m$、$n=m$、$n<m$ 三种情形讨论正确，2分`, score: 2},
        {text: String.raw`(3) 分子化为 $\sin x\cdot\dfrac{1-\cos x}{\cos x}\sim\dfrac{x^3}{2}$，极限为 $\dfrac{1}{2}$，2分`, score: 2},
        {text: String.raw`(4) 分子等价为 $-\dfrac{x^3}{2}$，分母等价为 $\dfrac{x^3}{6}$，极限为 $-3$，3分`, score: 3}
      ]
    },
    {
      id: 'ch1-7-q6',
      point: ['第1章 函数与极限', '等价无穷小关系的性质'],
      type: 'calc',
      score: 4,
      q: String.raw`6. 证明无穷小的等价关系具有下列性质：
(1) $\alpha\sim\alpha$（自反性）；
(2) 若 $\alpha\sim\beta$，则 $\beta\sim\alpha$（对称性）；
(3) 若 $\alpha\sim\beta$，$\beta\sim\gamma$，则 $\alpha\sim\gamma$（传递性）。`,
      ans: String.raw`(1) 因为 $\lim\dfrac{\alpha}{\alpha}=1$，所以 $\alpha\sim\alpha$。
(2) 由 $\alpha\sim\beta$ 得 $\lim\dfrac{\alpha}{\beta}=1$，于是 $\lim\dfrac{\beta}{\alpha}=\dfrac{1}{\lim\frac{\alpha}{\beta}}=1$，所以 $\beta\sim\alpha$。
(3) 由 $\alpha\sim\beta$、$\beta\sim\gamma$ 得 $\lim\dfrac{\alpha}{\beta}=1$，$\lim\dfrac{\beta}{\gamma}=1$，于是
$$\lim\frac{\alpha}{\gamma}=\lim\left(\frac{\alpha}{\beta}\cdot\frac{\beta}{\gamma}\right)=\lim\frac{\alpha}{\beta}\cdot\lim\frac{\beta}{\gamma}=1,$$
所以 $\alpha\sim\gamma$。`,
      exp: String.raw`等价即比值极限为 $1$，用极限的四则运算法则。`,
      rubric: [
        {text: String.raw`(1) 自反性证明，1分`, score: 1},
        {text: String.raw`(2) 对称性证明，1分`, score: 1},
        {text: String.raw`(3) 传递性证明，2分`, score: 2}
      ]
    }
  ]
};
