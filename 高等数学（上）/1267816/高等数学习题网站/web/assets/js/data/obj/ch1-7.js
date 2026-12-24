/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch1-7',
  name: '习题 1-7 无穷小的比较',
  questions: [
    {
      id: 'o-ch1-7-q1',
      src: 'ch1-7-q1',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'choice',
      score: 2,
      q: String.raw`当 $x\to0$ 时，$2x-x^2$ 与 $x^2-x^3$ 相比，哪一个是高阶无穷小？`,
      opts: [String.raw`$2x-x^2$`, String.raw`$x^2-x^3$`, String.raw`两者同阶但非等价`, String.raw`两者等价`],
      ans: 'B',
      exp: String.raw`求两者之比的极限，极限为 $0$ 则分子是分母的高阶无穷小。`,
      rubric: []
    },
    {
      id: 'o-ch1-7-q2',
      src: 'ch1-7-q2',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'choice',
      score: 3,
      q: String.raw`当 $x\to0$ 时，$(1-\cos x)^2$ 与 $\sin^2x$ 相比（　）。`,
      opts: [String.raw`前者是比后者高阶的无穷小`, String.raw`后者是比前者高阶的无穷小`, String.raw`两者同阶但不等价`, String.raw`两者等价`],
      ans: 'A',
      exp: String.raw`用等价无穷小代换 $\dfrac{1-\cos x}{x^2/2}\to1$ 与 $\dfrac{\sin x}{x}\to1$，再求比值极限。`,
      rubric: []
    },
    {
      id: 'o-ch1-7-q3',
      src: 'ch1-7-q3',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'choice',
      score: 2,
      q: String.raw`当 $x\to1$ 时，$1-x$ 与 $1-x^3$ 的关系是（　）。`,
      opts: [String.raw`同阶且等价`, String.raw`同阶但不等价`, String.raw`等价但不同阶`, String.raw`既不同阶也不等价`],
      ans: 'B',
      exp: String.raw`同阶看比值极限是否为非零常数，等价看比值极限是否为 $1$；先因式分解再约分。`,
      rubric: []
    },
    {
      id: 'o-ch1-7-q4-s1',
      src: 'ch1-7-q4',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`4. 证明：当 $x\to0$ 时，有
$\arctan x\sim x$
______`,
      ans: String.raw`令 $x=\tan t$，则 $t=\arctan x$，当 $x\to0$ 时 $t\to0$。于是
$$\lim_{x\to0}\frac{\arctan x}{x}=\lim_{t\to0}\frac{t}{\tan t}=\lim_{t\to0}\left(\frac{t}{\sin t}\cdot\cos t\right)=1,$$
所以 $\arctan x\sim x\ (x\to0)$。`,
      exp: String.raw`(1) 用换元把反三角函数化为三角函数；(2) 化为 $\dfrac{1-\cos x}{\cos x}$，再用 $1-\cos x\sim\dfrac{x^2}{2}$。`,
      rubric: []
    },
    {
      id: 'o-ch1-7-q4-s2',
      src: 'ch1-7-q4',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'choice',
      score: 2,
      q: String.raw`4. 证明：当 $x\to0$ 时，有
$\sec x-1\sim\dfrac{x^2}{2}$
（　）`,
      opts: [String.raw`$\arctan x\sim x\ (x\to0)$`, String.raw`$\alpha\sim\alpha$`, String.raw`$\sec x-1\sim\dfrac{x^2}{2}\ (x\to0)$`, String.raw`$\alpha\sim\gamma$`],
      ans: 'C',
      exp: String.raw`(1) 用换元把反三角函数化为三角函数；(2) 化为 $\dfrac{1-\cos x}{\cos x}$，再用 $1-\cos x\sim\dfrac{x^2}{2}$。`,
      rubric: []
    },
    {
      id: 'o-ch1-7-q5-s1',
      src: 'ch1-7-q5',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`5. 利用等价无穷小的性质，求下列极限：
$\lim\limits_{x\to0}\dfrac{\tan3x}{2x}$
______`,
      ans: String.raw`当 $x\to0$ 时 $\tan3x\sim3x$，所以 $\lim\limits_{x\to0}\dfrac{\tan3x}{2x}=\lim\limits_{x\to0}\dfrac{3x}{2x}=\dfrac{3}{2}$。`,
      exp: String.raw`乘除因子可直接用等价无穷小代换，加减项不能直接代换；$\tan x-\sin x$、$\sqrt[n]{1+\Box}-1\sim\dfrac{\Box}{n}$ 是常用等价关系。`,
      rubric: []
    },
    {
      id: 'o-ch1-7-q5-s2',
      src: 'ch1-7-q5',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 2,
      q: String.raw`5. 利用等价无穷小的性质，求下列极限：
$\lim\limits_{x\to0}\dfrac{\sin(x^n)}{(\sin x)^m}$（$n,m$ 为正整数）
（　）`,
      opts: [String.raw`$$\lim_{x\to0}\frac{\sin(x^n)}{(\sin x)^m}=\lim_{x\to0}\frac{x^n}{x^m}=\begin{cases}0, & n>m,\\ 1, & n=m,\\ \infty, & n<m.\end{cases}$$`, String.raw`$\lim\limits_{x\to+\infty}\dfrac{x}{\sqrt{x^2+1}+x}=\lim\limits_{x\to+\infty}\dfrac{1}{\sqrt{1+\frac{1}{x^2}}+1}=\dfrac{1}{2}$`, String.raw`$$\lim_{x\to a}\frac{\ln x-\ln a}{x-a}=\lim_{t\to0}\frac{\ln\left(1+\frac{t}{a}\right)}{t}=\frac{1}{a}\lim_{t\to0}\ln\left(1+\frac{t}{a}\right)^{\frac{a}{t}}=\frac{1}{a}.$$`, String.raw`$\lim\limits_{x\to4}\dfrac{(x-4)(x-2)}{(x-4)(x-1)}=\lim\limits_{x\to4}\dfrac{x-2}{x-1}=\dfrac{2}{3}$`],
      ans: 'A',
      exp: String.raw`乘除因子可直接用等价无穷小代换，加减项不能直接代换；$\tan x-\sin x$、$\sqrt[n]{1+\Box}-1\sim\dfrac{\Box}{n}$ 是常用等价关系。`,
      rubric: []
    },
    {
      id: 'o-ch1-7-q5-s3',
      src: 'ch1-7-q5',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`5. 利用等价无穷小的性质，求下列极限：
$\lim\limits_{x\to0}\dfrac{\tan x-\sin x}{\sin^3x}$
______`,
      ans: String.raw`分子 $\tan x-\sin x=\sin x\left(\dfrac{1}{\cos x}-1\right)=\sin x\cdot\dfrac{1-\cos x}{\cos x}\sim x\cdot\dfrac{x^2}{2}=\dfrac{x^3}{2}$，分母 $\sin^3x\sim x^3$，所以原式 $=\lim\limits_{x\to0}\dfrac{\frac{1}{2}x^3}{x^3}=\dfrac{1}{2}$。`,
      exp: String.raw`乘除因子可直接用等价无穷小代换，加减项不能直接代换；$\tan x-\sin x$、$\sqrt[n]{1+\Box}-1\sim\dfrac{\Box}{n}$ 是常用等价关系。`,
      rubric: []
    },
    {
      id: 'o-ch1-7-q5-s4',
      src: 'ch1-7-q5',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 2,
      q: String.raw`5. 利用等价无穷小的性质，求下列极限：
$\lim\limits_{x\to0}\dfrac{\sin x-\tan x}{(\sqrt[3]{1+x^2}-1)(\sqrt{1+\sin x}-1)}$
（　）`,
      opts: [String.raw`$\lim\limits_{x\to0}\dfrac{4x^2-2x+1}{3x+2}=\dfrac{1}{2}$`, String.raw`$\lim\limits_{x\to\infty}\left(2-\dfrac{1}{x}+\dfrac{1}{x^2}\right)=2-0+0=2$`, String.raw`$=\lim\limits_{x\to0}\dfrac{-\frac{1}{2}x^3}{\frac{1}{6}x^3}=-3$`, String.raw`$=\lim\limits_{n\to\infty}\dfrac{n(n-1)}{2n^2}=\dfrac{1}{2}$`],
      ans: 'C',
      exp: String.raw`乘除因子可直接用等价无穷小代换，加减项不能直接代换；$\tan x-\sin x$、$\sqrt[n]{1+\Box}-1\sim\dfrac{\Box}{n}$ 是常用等价关系。`,
      rubric: []
    },
    {
      id: 'o-ch1-7-q6-s1',
      src: 'ch1-7-q6',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`6. 证明无穷小的等价关系具有下列性质：
$\alpha\sim\alpha$（自反性）
______`,
      ans: String.raw`因为 $\lim\dfrac{\alpha}{\alpha}=1$，所以 $\alpha\sim\alpha$。`,
      exp: String.raw`等价即比值极限为 $1$，用极限的四则运算法则。`,
      rubric: []
    },
    {
      id: 'o-ch1-7-q6-s2',
      src: 'ch1-7-q6',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'choice',
      score: 1,
      q: String.raw`6. 证明无穷小的等价关系具有下列性质：
若 $\alpha\sim\beta$，则 $\beta\sim\alpha$（对称性）
（　）`,
      opts: [String.raw`$\beta\sim\alpha$`, String.raw`$\alpha\sim\alpha$`, String.raw`$\alpha\sim\gamma$`, String.raw`$\arctan x\sim x\ (x\to0)$`],
      ans: 'A',
      exp: String.raw`等价即比值极限为 $1$，用极限的四则运算法则。`,
      rubric: []
    },
    {
      id: 'o-ch1-7-q6-s3',
      src: 'ch1-7-q6',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`6. 证明无穷小的等价关系具有下列性质：
若 $\alpha\sim\beta$，$\beta\sim\gamma$，则 $\alpha\sim\gamma$（传递性）
______`,
      ans: String.raw`由 $\alpha\sim\beta$、$\beta\sim\gamma$ 得 $\lim\dfrac{\alpha}{\beta}=1$，$\lim\dfrac{\beta}{\gamma}=1$，于是
$$\lim\frac{\alpha}{\gamma}=\lim\left(\frac{\alpha}{\beta}\cdot\frac{\beta}{\gamma}\right)=\lim\frac{\alpha}{\beta}\cdot\lim\frac{\beta}{\gamma}=1,$$
所以 $\alpha\sim\gamma$。`,
      exp: String.raw`等价即比值极限为 $1$，用极限的四则运算法则。`,
      rubric: []
    }
  ]
};
