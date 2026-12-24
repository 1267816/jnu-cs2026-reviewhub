/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch1-8',
  name: '习题 1-8 函数的连续性与间断点',
  questions: [
    {
      id: 'o-ch1-8-q2-s1',
      src: 'ch1-8-q2',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'choice',
      score: 3,
      q: String.raw`2. 研究下列函数的连续性，并画出函数的图形：
$f(x)=\begin{cases}x^2,&0\le x\le1,\\2-x,&1<x\le2;\end{cases}$
（　）`,
      opts: [String.raw`$\dfrac{1}{2}$`, String.raw`$x=0$`, String.raw`$(1,1)$`, String.raw`$x=1$`],
      ans: 'C',
      exp: String.raw`分段函数在分段点处分别求左右极限，只有左极限、右极限、函数值三者相等才连续；其余区间内是初等函数，直接连续。`,
      rubric: []
    },
    {
      id: 'o-ch1-8-q2-s2',
      src: 'ch1-8-q2',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`2. 研究下列函数的连续性，并画出函数的图形：
$f(x)=\begin{cases}x,&-1\le x\le1,\\1,&x<-1\text{ 或 }x>1.\end{cases}$
______`,
      ans: String.raw`在 $(-\infty,-1)$ 与 $(1,+\infty)$ 内 $f(x)=1$ 连续，在 $[-1,1]$ 内 $f(x)=x$ 连续。在 $x=-1$ 处，
$$\lim_{x\to-1^-}f(x)=1,\quad \lim_{x\to-1^+}f(x)=-1,\quad f(-1)=-1,$$
左右极限不等，$x=-1$ 是跳跃间断点，但 $f$ 在 $x=-1$ 处右连续。在 $x=1$ 处，
$$\lim_{x\to1^-}f(x)=1,\quad \lim_{x\to1^+}f(x)=1,\quad f(1)=1,$$
连续。图形为：$x<-1$ 与 $x>1$ 时是水平线 $y=1$；$[-1,1]$ 上是线段 $y=x$，端点为 $(-1,-1)$ 与 $(1,1)$；在 $x=-1$ 处水平线与线段断开（跳跃），在 $x=1$ 处相接。`,
      exp: String.raw`分段函数在分段点处分别求左右极限，只有左极限、右极限、函数值三者相等才连续；其余区间内是初等函数，直接连续。`,
      rubric: []
    },
    {
      id: 'o-ch1-8-q3',
      src: 'ch1-8-q3',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'choice',
      score: 3,
      q: String.raw`函数 $y=\dfrac{x^2-1}{x^2-3x+2}$ 在 $x=1$ 与 $x=2$ 处的间断点类型分别是（　）。`,
      opts: [String.raw`可去间断点、可去间断点`, String.raw`可去间断点、无穷间断点（第二类）`, String.raw`跳跃间断点、可去间断点`, String.raw`无穷间断点（第二类）、无穷间断点（第二类）`],
      ans: 'B',
      exp: String.raw`先求该点处的左右极限：极限存在但函数无定义或值不等则为可去；左右极限存在不等为跳跃；极限为无穷或振荡为第二类。`,
      rubric: []
    },
    {
      id: 'o-ch1-8-q4',
      src: 'ch1-8-q4',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'choice',
      score: 3,
      q: String.raw`设 $f(x)=\lim\limits_{n\to\infty}\dfrac{1-x^{2n}}{1+x^{2n}}x$，则 $f(x)$ 的间断点是（　）。`,
      opts: [String.raw`$x=\pm1$，均为可去间断点`, String.raw`$x=\pm1$，均为跳跃间断点`, String.raw`$x=1$ 为跳跃间断点，$x=-1$ 为可去间断点`, String.raw`无间断点，在 $(-\infty,+\infty)$ 内连续`],
      ans: 'B',
      exp: String.raw`先对 $x^{2n}$ 的极限按 $|x|<1$、$|x|=1$、$|x|>1$ 分类求出 $f(x)$ 的分段表达式，再检查分段点。`,
      rubric: []
    },
    {
      id: 'o-ch1-8-q5',
      src: 'ch1-8-q5',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若 $|f(x)|$ 在点 $a$ 连续，则 $f(x)$ 也在点 $a$ 连续。`,
      ans: false,
      exp: String.raw`(1) 用不等式 $\big||u|-|v|\big|\le|u-v|$；(2) 取符号函数型的反例。`,
      rubric: []
    },
    {
      id: 'o-ch1-8-q7-s1',
      src: 'ch1-8-q7',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'choice',
      score: 3,
      q: String.raw`*7. 设
$$f(x)=\begin{cases}x,&x\in\mathbf{Q},\\0,&x\in\mathbf{R}\setminus\mathbf{Q},\end{cases}$$
证明：
$f(x)$ 在 $x=0$ 连续
（　）`,
      opts: [String.raw`$x=0$`, String.raw`$\dfrac{1}{2}$`, String.raw`$x=1$`, String.raw`$(1,1)$`],
      ans: 'A',
      exp: String.raw`连续要证极限等于函数值；不连续用“函数极限与数列极限的关系”，分别沿有理点和无理点趋近，得到不同的极限。`,
      rubric: []
    },
    {
      id: 'o-ch1-8-q7-s2',
      src: 'ch1-8-q7',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`*7. 设
$$f(x)=\begin{cases}x,&x\in\mathbf{Q},\\0,&x\in\mathbf{R}\setminus\mathbf{Q},\end{cases}$$
证明：
$f(x)$ 在非零的 $x$ 处都不连续
______`,
      ans: String.raw`设 $x_0=r\ne0$ 为有理数，则 $f(r)=r$。取有理数列 $r_n\to r\ (r_n\ne r)$，则 $f(r_n)=r_n\to r$；取无理数列 $s_n\to r$，则 $f(s_n)=0\to0$。两个子列的函数值极限不同（$r\ne0$），所以 $\lim\limits_{x\to r}f(x)$ 不存在，$f$ 在 $r$ 处不连续。
设 $x_0=s\ne0$ 为无理数，则 $f(s)=0$。取无理数列 $s_n\to s$，$f(s_n)=0\to0$；取有理数列 $r_n\to s$，$f(r_n)=r_n\to s\ne0$。两个子列的函数值极限不同，所以 $\lim\limits_{x\to s}f(x)$ 不存在，$f$ 在 $s$ 处不连续。`,
      exp: String.raw`连续要证极限等于函数值；不连续用“函数极限与数列极限的关系”，分别沿有理点和无理点趋近，得到不同的极限。`,
      rubric: []
    }
  ]
};
