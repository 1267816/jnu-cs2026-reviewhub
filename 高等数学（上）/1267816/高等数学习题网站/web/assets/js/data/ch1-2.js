/* 高等数学（上）第1章 习题 1-2 数列的极限（8题）。 */
export default {
  id: 'ch1-2',
  name: '习题 1-2 数列的极限',
  questions: [
    {
      id: 'ch1-2-q1',
      point: ['第1章 函数与极限', '数列收敛与发散判定'],
      type: 'calc',
      score: 8,
      q: String.raw`下列各题中，哪些数列收敛，哪些数列发散？对收敛数列，通过观察 $\{x_n\}$ 的变化趋势，写出它们的极限：
(1) $\left\{\dfrac{1}{2^n}\right\}$；
(2) $\left\{(-1)^n\dfrac{1}{n}\right\}$；
(3) $\left\{2+\dfrac{1}{n^2}\right\}$；
(4) $\left\{\dfrac{n-1}{n+1}\right\}$；
(5) $\{n(-1)^n\}$；
(6) $\left\{\dfrac{2^n-1}{3^n}\right\}$；
(7) $\left\{n-\dfrac{1}{n}\right\}$；
(8) $\left\{[(-1)^n+1]\dfrac{n+1}{n}\right\}$。`,
      ans: String.raw`(1) 收敛，$\lim\limits_{n\to\infty}\dfrac{1}{2^n}=0$。
(2) 收敛，$\lim\limits_{n\to\infty}(-1)^n\dfrac{1}{n}=0$。
(3) 收敛，$\lim\limits_{n\to\infty}\left(2+\dfrac{1}{n^2}\right)=2$。
(4) 收敛，$\lim\limits_{n\to\infty}\dfrac{n-1}{n+1}=\lim\limits_{n\to\infty}\dfrac{1-\frac{1}{n}}{1+\frac{1}{n}}=1$。
(5) 发散：$n$ 为偶数时 $n(-1)^n=n\to+\infty$，$n$ 为奇数时 $n(-1)^n=-n\to-\infty$。
(6) 收敛，$\lim\limits_{n\to\infty}\dfrac{2^n-1}{3^n}=\lim\limits_{n\to\infty}\left[\left(\dfrac{2}{3}\right)^n-\left(\dfrac{1}{3}\right)^n\right]=0$。
(7) 发散：$n-\dfrac{1}{n}\to+\infty$。
(8) 发散：$n$ 为奇数时通项为 $0$；$n$ 为偶数时通项为 $2\cdot\dfrac{n+1}{n}\to2$，两个子列极限不同。`,
      exp: String.raw`先看通项随 $n$ 增大的趋势；含 $(-1)^n$ 时分别考察奇、偶子列，两个子列极限不同则发散。`,
      rubric: [
        {text: String.raw`(1)(2)(3)(4)(6) 判断收敛且极限正确，每问1分`, score: 5},
        {text: String.raw`(5)(7) 判断发散，每问1分`, score: 2},
        {text: String.raw`(8) 判断发散并说明奇偶子列极限不同，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-2-q2',
      point: ['第1章 函数与极限', '收敛数列的有界性'],
      type: 'calc',
      score: 4,
      q: String.raw`(1) 数列的有界性是数列收敛的什么条件？
(2) 无界数列是否一定发散？
(3) 有界数列是否一定收敛？`,
      ans: String.raw`(1) 必要条件。收敛数列必有界，但有界数列未必收敛。
(2) 一定发散。因为收敛必有界，所以无界数列不可能收敛。
(3) 不一定。例如 $\{(-1)^n\}$ 有界，但在 $-1$ 与 $1$ 之间摆动，发散。`,
      exp: String.raw`收敛 $\Rightarrow$ 有界，反之不成立；举反例用 $(-1)^n$。`,
      rubric: [
        {text: String.raw`(1) 答“必要条件”，1分`, score: 1},
        {text: String.raw`(2) 答“一定发散”，1分`, score: 1},
        {text: String.raw`(3) 答“不一定”并举出正确反例，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-2-q3',
      point: ['第1章 函数与极限', '数列极限的ε-N定义辨析'],
      type: 'calc',
      score: 8,
      q: String.raw`下列关于数列 $\{x_n\}$ 的极限是 $a$ 的定义，哪些是对的，哪些是错的？如果是对的，试说明理由；如果是错的，试给出一个反例。
(1) 对于任意给定的 $\varepsilon>0$，存在 $N\in\mathbf{N}_+$，当 $n>N$ 时，不等式 $x_n-a<\varepsilon$ 成立；
(2) 对于任意给定的 $\varepsilon>0$，存在 $N\in\mathbf{N}_+$，当 $n>N$ 时，有无穷多项 $x_n$，使不等式 $|x_n-a|<\varepsilon$ 成立；
(3) 对于任意给定的 $\varepsilon>0$，存在 $N\in\mathbf{N}_+$，当 $n>N$ 时，不等式 $|x_n-a|<c\varepsilon$ 成立，其中 $c$ 为某个正常数；
(4) 对于任意给定的 $m\in\mathbf{N}_+$，存在 $N\in\mathbf{N}_+$，当 $n>N$ 时，不等式 $|x_n-a|<\dfrac{1}{m}$ 成立。`,
      ans: String.raw`(1) 错。少了绝对值，只限制了 $x_n$ 不超过 $a+\varepsilon$。反例：$x_n=(-1)^n+\dfrac{1}{n}$，取 $a=1$。对任意 $\varepsilon>0$，当 $n$ 充分大时 $x_n-1=(-1)^n+\dfrac{1}{n}-1<\varepsilon$ 总成立，但 $\{x_n\}$ 的极限不存在。
(2) 错。“有无穷多项”不等于“从某项起所有项”。反例：$x_n=\begin{cases}n, & n\text{为奇数},\\ 1-\dfrac{1}{n}, & n\text{为偶数},\end{cases}$ 取 $a=1$。对任意 $\varepsilon>0$，当 $n$ 为充分大的偶数时 $|x_n-1|=\dfrac{1}{n}<\varepsilon$，这样的项有无穷多项，但奇数项趋于 $+\infty$，数列极限不存在。
(3) 对。对任意给定的 $\varepsilon_0>0$，取 $\varepsilon=\dfrac{\varepsilon_0}{c}>0$，按假设存在 $N$，当 $n>N$ 时 $|x_n-a|<c\cdot\dfrac{\varepsilon_0}{c}=\varepsilon_0$，符合极限定义。
(4) 对。对任意给定的 $\varepsilon>0$，取正整数 $m>\dfrac{1}{\varepsilon}$，则 $\dfrac{1}{m}<\varepsilon$。按假设存在 $N$，当 $n>N$ 时 $|x_n-a|<\dfrac{1}{m}<\varepsilon$，符合极限定义。`,
      exp: String.raw`对照定义：对任意 $\varepsilon>0$，存在 $N$，当 $n>N$ 时所有项都满足 $|x_n-a|<\varepsilon$。逐条检查“绝对值”“所有项”“任意小”三处。`,
      rubric: [
        {text: String.raw`(1) 判断错误并给出有效反例，2分`, score: 2},
        {text: String.raw`(2) 判断错误并给出有效反例，2分`, score: 2},
        {text: String.raw`(3) 判断正确并用 $\varepsilon=\varepsilon_0/c$ 说明，2分`, score: 2},
        {text: String.raw`(4) 判断正确并说明 $\dfrac{1}{m}$ 可任意小，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-2-q4',
      point: ['第1章 函数与极限', '按数列极限定义求N'],
      type: 'calc',
      score: 5,
      q: String.raw`设数列 $\{x_n\}$ 的一般项 $x_n=\dfrac{1}{n}\cos\dfrac{n\pi}{2}$。问 $\lim\limits_{n\to\infty}x_n=$？求出 $N$，使当 $n>N$ 时，$x_n$ 与其极限之差的绝对值小于正数 $\varepsilon$。当 $\varepsilon=0.001$ 时，求出数 $N$。`,
      ans: String.raw`因为 $\left|\cos\dfrac{n\pi}{2}\right|\le1$，所以
$$|x_n-0|=\left|\frac{1}{n}\cos\frac{n\pi}{2}\right|\le\frac{1}{n}.$$
要使 $|x_n-0|<\varepsilon$，只要 $\dfrac{1}{n}<\varepsilon$，即 $n>\dfrac{1}{\varepsilon}$。取 $N=\left[\dfrac{1}{\varepsilon}\right]$，则当 $n>N$ 时 $|x_n-0|<\varepsilon$，故 $\lim\limits_{n\to\infty}x_n=0$。
当 $\varepsilon=0.001$ 时，$N=\left[\dfrac{1}{0.001}\right]=1000$，即只要 $n>1000$，就有 $|x_n-0|<0.001$。`,
      exp: String.raw`用 $|\cos|\le1$ 把 $|x_n-0|$ 放大成 $\dfrac{1}{n}$，再由 $\dfrac{1}{n}<\varepsilon$ 解出 $N$。`,
      rubric: [
        {text: String.raw`指出极限为 $0$，1分`, score: 1},
        {text: String.raw`用 $\left|\cos\dfrac{n\pi}{2}\right|\le1$ 放大得到 $|x_n|\le\dfrac{1}{n}$，2分`, score: 2},
        {text: String.raw`取 $N=\left[\dfrac{1}{\varepsilon}\right]$ 并说明，1分`, score: 1},
        {text: String.raw`$\varepsilon=0.001$ 时 $N=1000$，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-2-q5',
      point: ['第1章 函数与极限', '用ε-N定义证明数列极限'],
      type: 'calc',
      score: 8,
      q: String.raw`根据数列极限的定义证明：
(1) $\lim\limits_{n\to\infty}\dfrac{1}{n^2}=0$；
(2) $\lim\limits_{n\to\infty}\dfrac{3n+1}{2n+1}=\dfrac{3}{2}$；
(3) $\lim\limits_{n\to\infty}\dfrac{\sqrt{n^2+a^2}}{n}=1$；
(4) $\lim\limits_{n\to\infty}0.\underbrace{999\cdots9}_{n\text{个}}=1$。`,
      ans: String.raw`(1) 对任意 $\varepsilon>0$，要使 $\left|\dfrac{1}{n^2}-0\right|=\dfrac{1}{n^2}<\varepsilon$，只要 $n>\dfrac{1}{\sqrt{\varepsilon}}$。取 $N=\left[\dfrac{1}{\sqrt{\varepsilon}}\right]$，则当 $n>N$ 时 $\left|\dfrac{1}{n^2}-0\right|<\varepsilon$，所以 $\lim\limits_{n\to\infty}\dfrac{1}{n^2}=0$。
(2) 因为
$$\left|\frac{3n+1}{2n+1}-\frac{3}{2}\right|=\frac{1}{2(2n+1)}<\frac{1}{4n},$$
对任意 $\varepsilon>0$，只要 $\dfrac{1}{4n}<\varepsilon$，即 $n>\dfrac{1}{4\varepsilon}$。取 $N=\left[\dfrac{1}{4\varepsilon}\right]$，则当 $n>N$ 时 $\left|\dfrac{3n+1}{2n+1}-\dfrac{3}{2}\right|<\varepsilon$，所以极限为 $\dfrac{3}{2}$。
(3) 当 $a=0$ 时数列为常数列 $1$，结论显然。当 $a\ne0$ 时，
$$\left|\frac{\sqrt{n^2+a^2}}{n}-1\right|=\frac{\sqrt{n^2+a^2}-n}{n}=\frac{a^2}{n(\sqrt{n^2+a^2}+n)}<\frac{a^2}{2n^2}.$$
对任意 $\varepsilon>0$，只要 $\dfrac{a^2}{2n^2}<\varepsilon$，即 $n>\dfrac{|a|}{\sqrt{2\varepsilon}}$。取 $N=\left[\dfrac{|a|}{\sqrt{2\varepsilon}}\right]$，则当 $n>N$ 时 $\left|\dfrac{\sqrt{n^2+a^2}}{n}-1\right|<\varepsilon$，所以极限为 $1$。
(4) 因为 $0.\underbrace{999\cdots9}_{n\text{个}}=1-\dfrac{1}{10^n}$，所以
$$\left|0.\underbrace{999\cdots9}_{n\text{个}}-1\right|=\frac{1}{10^n}.$$
对任意 $\varepsilon>0$，要使 $\dfrac{1}{10^n}<\varepsilon$，只要 $n>\lg\dfrac{1}{\varepsilon}$。取 $N=\left[\lg\dfrac{1}{\varepsilon}\right]$，则当 $n>N$ 时不等式成立，所以极限为 $1$。`,
      exp: String.raw`先化简并适当放大 $|x_n-a|$，再由放大后的式子小于 $\varepsilon$ 解出 $n$ 的范围，最后取 $N$。`,
      rubric: [
        {text: String.raw`(1) 取 $N=\left[\dfrac{1}{\sqrt{\varepsilon}}\right]$ 并完成证明，2分`, score: 2},
        {text: String.raw`(2) 化简为 $\dfrac{1}{2(2n+1)}<\dfrac{1}{4n}$，取 $N=\left[\dfrac{1}{4\varepsilon}\right]$，2分`, score: 2},
        {text: String.raw`(3) 分子有理化并放大为 $\dfrac{a^2}{2n^2}$，取 $N=\left[\dfrac{|a|}{\sqrt{2\varepsilon}}\right]$（$a=0$ 单独说明），2分`, score: 2},
        {text: String.raw`(4) 化为 $\dfrac{1}{10^n}<\varepsilon$，取 $N=\left[\lg\dfrac{1}{\varepsilon}\right]$，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-2-q6',
      point: ['第1章 函数与极限', '绝对值数列的极限'],
      type: 'calc',
      score: 5,
      q: String.raw`*6. 若 $\lim\limits_{n\to\infty}u_n=a$，证明 $\lim\limits_{n\to\infty}|u_n|=|a|$。并举例说明：如果数列 $\{|u_n|\}$ 有极限，但数列 $\{u_n\}$ 未必有极限。`,
      ans: String.raw`因为 $\lim\limits_{n\to\infty}u_n=a$，所以对任意 $\varepsilon>0$，存在 $N$，当 $n>N$ 时 $|u_n-a|<\varepsilon$。由三角不等式
$$\big||u_n|-|a|\big|\le|u_n-a|<\varepsilon,$$
所以 $\lim\limits_{n\to\infty}|u_n|=|a|$。
反过来不成立。例如 $u_n=(-1)^n$，则 $|u_n|=1$，$\lim\limits_{n\to\infty}|u_n|=1$，但 $\{(-1)^n\}$ 发散，没有极限。`,
      exp: String.raw`用不等式 $\big||u_n|-|a|\big|\le|u_n-a|$；反例取正负交替的数列。`,
      rubric: [
        {text: String.raw`用三角不等式完成证明，3分`, score: 3},
        {text: String.raw`举出 $(-1)^n$ 一类反例并说明，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-2-q7',
      point: ['第1章 函数与极限', '有界数列乘无穷小'],
      type: 'calc',
      score: 4,
      q: String.raw`*7. 设数列 $\{x_n\}$ 有界，又 $\lim\limits_{n\to\infty}y_n=0$，证明：$\lim\limits_{n\to\infty}x_ny_n=0$。`,
      ans: String.raw`因为 $\{x_n\}$ 有界，所以存在 $M>0$，使 $|x_n|\le M$ 对一切 $n$ 成立。
对任意 $\varepsilon>0$，由 $\lim\limits_{n\to\infty}y_n=0$，对 $\varepsilon_1=\dfrac{\varepsilon}{M}>0$，存在 $N$，当 $n>N$ 时 $|y_n|<\dfrac{\varepsilon}{M}$。于是
$$|x_ny_n-0|=|x_n||y_n|<M\cdot\frac{\varepsilon}{M}=\varepsilon,$$
所以 $\lim\limits_{n\to\infty}x_ny_n=0$。`,
      exp: String.raw`有界量乘无穷小仍是无穷小：把 $M$ 提出来，对 $y_n$ 取 $\dfrac{\varepsilon}{M}$。`,
      rubric: [
        {text: String.raw`写出 $|x_n|\le M$，1分`, score: 1},
        {text: String.raw`对 $y_n$ 取 $\varepsilon_1=\dfrac{\varepsilon}{M}$ 并得到 $|y_n|<\dfrac{\varepsilon}{M}$，2分`, score: 2},
        {text: String.raw`推出 $|x_ny_n|<\varepsilon$ 并下结论，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-2-q8',
      point: ['第1章 函数与极限', '奇偶子数列与数列极限'],
      type: 'calc',
      score: 4,
      q: String.raw`*8. 对于数列 $\{x_n\}$，若 $x_{2k-1}\to a\ (k\to\infty)$，$x_{2k}\to a\ (k\to\infty)$，证明：$x_n\to a\ (n\to\infty)$。`,
      ans: String.raw`对任意 $\varepsilon>0$，由 $x_{2k-1}\to a$，存在 $k_1$，当 $k>k_1$ 时 $|x_{2k-1}-a|<\varepsilon$；由 $x_{2k}\to a$，存在 $k_2$，当 $k>k_2$ 时 $|x_{2k}-a|<\varepsilon$。
取 $K=\max\{k_1,k_2\}$，令 $N=2K$。当 $n>N$ 时：
若 $n=2k-1$ 为奇数，则 $k>K+\dfrac{1}{2}>k_1$，$|x_n-a|=|x_{2k-1}-a|<\varepsilon$；
若 $n=2k$ 为偶数，则 $k>K\ge k_2$，$|x_n-a|=|x_{2k}-a|<\varepsilon$。
所以对一切 $n>N$ 有 $|x_n-a|<\varepsilon$，即 $\lim\limits_{n\to\infty}x_n=a$。`,
      exp: String.raw`奇数项、偶数项各有一个 $N$，取两者中较大的 $N$ 统一控制。`,
      rubric: [
        {text: String.raw`分别写出两个子列极限的定义，2分`, score: 2},
        {text: String.raw`取 $K=\max\{k_1,k_2\}$、$N=2K$ 并分奇偶验证，2分`, score: 2}
      ]
    }
  ]
};
