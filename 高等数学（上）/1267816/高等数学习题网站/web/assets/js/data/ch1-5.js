/* 高等数学（上）第1章 习题 1-5 极限运算法则（6题）。 */
export default {
  id: 'ch1-5',
  name: '习题 1-5 极限运算法则',
  questions: [
    {
      id: 'ch1-5-q1',
      point: ['第1章 函数与极限', '极限的四则运算法则'],
      type: 'calc',
      score: 14,
      q: String.raw`*1. 计算下列极限：
(1) $\lim\limits_{x\to2}\dfrac{x^2+5}{x-3}$；
(2) $\lim\limits_{x\to-\sqrt{3}}\dfrac{x^2-3}{x^2+1}$；
(3) $\lim\limits_{x\to1}\dfrac{x^2-2x+1}{x^2-1}$；
(4) $\lim\limits_{x\to0}\dfrac{4x^3-2x^2+x}{3x^2+2x}$；
(5) $\lim\limits_{h\to0}\dfrac{(x+h)^2-x^2}{h}$；
(6) $\lim\limits_{x\to\infty}\left(2-\dfrac{1}{x}+\dfrac{1}{x^2}\right)$；
(7) $\lim\limits_{x\to\infty}\dfrac{x^2-1}{2x^2-x-1}$；
(8) $\lim\limits_{x\to\infty}\dfrac{x^2+x}{x^4-3x^2+1}$；
(9) $\lim\limits_{x\to4}\dfrac{x^2-6x+8}{x^2-5x+4}$；
(10) $\lim\limits_{x\to\infty}\left(1+\dfrac{1}{x}\right)\left(2-\dfrac{1}{x^2}\right)$；
(11) $\lim\limits_{n\to\infty}\left(1+\dfrac{1}{2}+\dfrac{1}{4}+\cdots+\dfrac{1}{2^n}\right)$；
(12) $\lim\limits_{n\to\infty}\dfrac{1+2+3+\cdots+(n-1)}{n^2}$；
(13) $\lim\limits_{n\to\infty}\dfrac{(n+1)(n+2)(n+3)}{5n^3}$；
(14) $\lim\limits_{x\to1}\left(\dfrac{1}{1-x}-\dfrac{3}{1-x^3}\right)$。`,
      ans: String.raw`(1) 分母极限为 $-1\ne0$，直接代入：$\dfrac{4+5}{2-3}=-9$。
(2) 分母极限为 $4\ne0$，直接代入：$\dfrac{3-3}{3+1}=0$。
(3) 约去 $(x-1)$：$\lim\limits_{x\to1}\dfrac{(x-1)^2}{(x-1)(x+1)}=\lim\limits_{x\to1}\dfrac{x-1}{x+1}=0$。
(4) 约去 $x$：$\lim\limits_{x\to0}\dfrac{4x^2-2x+1}{3x+2}=\dfrac{1}{2}$。
(5) 展开约去 $h$：$\lim\limits_{h\to0}\dfrac{2xh+h^2}{h}=\lim\limits_{h\to0}(2x+h)=2x$。
(6) $\lim\limits_{x\to\infty}\left(2-\dfrac{1}{x}+\dfrac{1}{x^2}\right)=2-0+0=2$。
(7) 分子分母同除以 $x^2$：$\lim\limits_{x\to\infty}\dfrac{1-\frac{1}{x^2}}{2-\frac{1}{x}-\frac{1}{x^2}}=\dfrac{1}{2}$。
(8) 分子分母同除以 $x^4$：$\lim\limits_{x\to\infty}\dfrac{\frac{1}{x^2}+\frac{1}{x^3}}{1-\frac{3}{x^2}+\frac{1}{x^4}}=0$。
(9) 约去 $(x-4)$：$\lim\limits_{x\to4}\dfrac{(x-4)(x-2)}{(x-4)(x-1)}=\lim\limits_{x\to4}\dfrac{x-2}{x-1}=\dfrac{2}{3}$。
(10) 两个因子的极限都存在：$1\times2=2$。
(11) 等比数列求和：$1+\dfrac{1}{2}+\cdots+\dfrac{1}{2^n}=\dfrac{1-\frac{1}{2^{n+1}}}{1-\frac{1}{2}}=2\left(1-\dfrac{1}{2^{n+1}}\right)$，极限为 $2$。
(12) $1+2+\cdots+(n-1)=\dfrac{n(n-1)}{2}$，所以原式 $=\lim\limits_{n\to\infty}\dfrac{n(n-1)}{2n^2}=\dfrac{1}{2}$。
(13) $\lim\limits_{n\to\infty}\dfrac{1}{5}\left(1+\dfrac{1}{n}\right)\left(1+\dfrac{2}{n}\right)\left(1+\dfrac{3}{n}\right)=\dfrac{1}{5}$。
(14) 通分：
$$\lim_{x\to1}\frac{1+x+x^2-3}{(1-x)(1+x+x^2)}=\lim_{x\to1}\frac{(x-1)(x+2)}{(1-x)(1+x+x^2)}=\lim_{x\to1}\frac{-(x+2)}{1+x+x^2}=-1.$$`,
      exp: String.raw`先判断是否属于“$\dfrac{0}{0}$”“$\dfrac{\infty}{\infty}$”等未定式：能代入就代入，不能代入就约去零因子、有理化或同除以最高次幂。`,
      rubric: [
        {text: String.raw`(1)(2)(4)(5)(6)(10) 直接代入或简单化简后求值正确，每问1分`, score: 6},
        {text: String.raw`(3)(7)(8)(9)(12)(13) 约分或同除最高次幂后求值正确，每问1分`, score: 6},
        {text: String.raw`(11)(14) 求和或通分后求值正确，每问1分`, score: 2}
      ]
    },
    {
      id: 'ch1-5-q2',
      point: ['第1章 函数与极限', '极限不存在的情形（无穷大）'],
      type: 'calc',
      score: 3,
      q: String.raw`*2. 计算下列极限：
(1) $\lim\limits_{x\to2}\dfrac{x^3+2x^2}{(x-2)^2}$；
(2) $\lim\limits_{x\to\infty}\dfrac{x^2}{2x+1}$；
(3) $\lim\limits_{x\to\infty}(2x^3-x+1)$。`,
      ans: String.raw`(1) 因为 $\lim\limits_{x\to2}\dfrac{(x-2)^2}{x^3+2x^2}=\dfrac{0}{16}=0$，所以 $\lim\limits_{x\to2}\dfrac{x^3+2x^2}{(x-2)^2}=\infty$。
(2) 因为 $\lim\limits_{x\to\infty}\dfrac{2x+1}{x^2}=\lim\limits_{x\to\infty}\left(\dfrac{2}{x}+\dfrac{1}{x^2}\right)=0$，所以 $\lim\limits_{x\to\infty}\dfrac{x^2}{2x+1}=\infty$。
(3) 因为 $\lim\limits_{x\to\infty}\dfrac{1}{2x^3-x+1}=\lim\limits_{x\to\infty}\dfrac{\frac{1}{x^3}}{2-\frac{1}{x^2}+\frac{1}{x^3}}=0$，所以 $\lim\limits_{x\to\infty}(2x^3-x+1)=\infty$。`,
      exp: String.raw`“$\dfrac{1}{\infty}=0$”型：先说明倒数的极限为 $0$，再得原式为无穷大。`,
      rubric: [
        {text: String.raw`(1) 说明倒数极限为 $0$ 并得原极限为 $\infty$，1分`, score: 1},
        {text: String.raw`(2) 同法得 $\infty$，1分`, score: 1},
        {text: String.raw`(3) 同法得 $\infty$，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-5-q3',
      point: ['第1章 函数与极限', '有界函数乘无穷小求极限'],
      type: 'calc',
      score: 2,
      q: String.raw`*3. 计算下列极限：
(1) $\lim\limits_{x\to0}x^2\sin\dfrac{1}{x}$；
(2) $\lim\limits_{x\to\infty}\dfrac{\arctan x}{x}$。`,
      ans: String.raw`(1) 因为 $x^2\to0\ (x\to0)$，而 $\left|\sin\dfrac{1}{x}\right|\le1$ 有界，所以 $\lim\limits_{x\to0}x^2\sin\dfrac{1}{x}=0$。
(2) 因为 $\dfrac{1}{x}\to0\ (x\to\infty)$，而 $|\arctan x|<\dfrac{\pi}{2}$ 有界，所以 $\lim\limits_{x\to\infty}\dfrac{\arctan x}{x}=0$。`,
      exp: String.raw`无穷小乘有界量仍是无穷小。`,
      rubric: [
        {text: String.raw`(1) 用“无穷小×有界量”得 $0$，1分`, score: 1},
        {text: String.raw`(2) 用“无穷小×有界量”得 $0$，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-5-q4',
      point: ['第1章 函数与极限', '数列极限运算与无穷小比较'],
      type: 'calc',
      score: 4,
      q: String.raw`*4. 设 $\{a_n\},\{b_n\},\{c_n\}$ 均为非负数列，且 $\lim\limits_{n\to\infty}a_n=0$，$\lim\limits_{n\to\infty}b_n=1$，$\lim\limits_{n\to\infty}c_n=\infty$。下列陈述中哪些是对的，哪些是错的？如果是对的，说明理由；如果是错的，试给出一个反例。
(1) $a_n<b_n,\ n\in\mathbf{N}_+$；
(2) $b_n<c_n,\ n\in\mathbf{N}_+$；
(3) $\lim\limits_{n\to\infty}a_nc_n$ 不存在；
(4) $\lim\limits_{n\to\infty}b_nc_n$ 不存在。`,
      ans: String.raw`(1) 错。取 $a_n=\dfrac{1}{n}$，$b_n=\dfrac{n}{n+1}$，则 $a_1=1>\dfrac{1}{2}=b_1$。
(2) 错。取 $b_n=\dfrac{n}{n+1}$，$c_n=n-1$，都是非负数列且 $b_n\to1$，$c_n\to\infty$，但 $b_1=\dfrac{1}{2}>0=c_1$。
(3) 错。取 $a_n=\dfrac{1}{n^2}$，$c_n=n$，则 $a_nc_n=\dfrac{1}{n}\to0$，极限存在。
(4) 对。若 $\lim\limits_{n\to\infty}b_nc_n=L$ 存在，由于 $b_n\to1$，当 $n$ 充分大时 $b_n\ne0$，于是
$$\lim_{n\to\infty}c_n=\lim_{n\to\infty}\frac{b_nc_n}{b_n}=\frac{L}{1}=L,$$
与 $c_n\to\infty$ 矛盾，所以 $b_nc_n$ 的极限不存在。`,
      exp: String.raw`极限只控制“充分靠后”的项，不能推出对一切 $n$ 成立；无穷大乘趋于 $1$ 的量仍是无穷大，可用反证法。`,
      rubric: [
        {text: String.raw`(1) 判断错误并给出反例，1分`, score: 1},
        {text: String.raw`(2) 判断错误并给出非负反例，1分`, score: 1},
        {text: String.raw`(3) 判断错误并给出反例，1分`, score: 1},
        {text: String.raw`(4) 判断正确并用反证法说明，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-5-q5',
      point: ['第1章 函数与极限', '极限运算性质的辨析'],
      type: 'calc',
      score: 3,
      q: String.raw`*5. 下列陈述中，哪些是对的，哪些是错的？如果是对的，说明理由；如果是错的，试给出一个反例。
(1) 如果 $\lim\limits_{x\to x_0}f(x)$ 存在，但 $\lim\limits_{x\to x_0}g(x)$ 不存在，那么 $\lim\limits_{x\to x_0}[f(x)+g(x)]$ 不存在；
(2) 如果 $\lim\limits_{x\to x_0}f(x)$ 和 $\lim\limits_{x\to x_0}g(x)$ 都不存在，那么 $\lim\limits_{x\to x_0}[f(x)+g(x)]$ 不存在；
(3) 如果 $\lim\limits_{x\to x_0}f(x)$ 存在，但 $\lim\limits_{x\to x_0}g(x)$ 不存在，那么 $\lim\limits_{x\to x_0}f(x)\cdot g(x)$ 不存在。`,
      ans: String.raw`(1) 对。若 $\lim[f(x)+g(x)]$ 存在，则 $g(x)=[f(x)+g(x)]-f(x)$ 的极限也存在，与已知矛盾。
(2) 错。取 $f(x)=\mathrm{sgn}\,x$，$g(x)=-\mathrm{sgn}\,x$，在 $x\to0$ 时两者的极限都不存在，但 $f(x)+g(x)=0$ 的极限存在。
(3) 错。取 $f(x)=x$，$g(x)=\sin\dfrac{1}{x}$。当 $x\to0$ 时 $\lim f(x)=0$ 存在，$\lim g(x)$ 不存在，但 $f(x)g(x)=x\sin\dfrac{1}{x}\to0$，极限存在。`,
      exp: String.raw`和的极限法则要求两个极限都存在；乘法中若存在极限的那个因子为 $0$，可能“压住”不存在的因子。`,
      rubric: [
        {text: String.raw`(1) 判断正确并给出理由，1分`, score: 1},
        {text: String.raw`(2) 判断错误并给出反例，1分`, score: 1},
        {text: String.raw`(3) 判断错误并给出反例，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-5-q6',
      point: ['第1章 函数与极限', '极限乘法法则的证明'],
      type: 'calc',
      score: 4,
      q: String.raw`*6. 证明本节定理 3 中的(2)：如果 $\lim f(x)=A$，$\lim g(x)=B$，那么
$$\lim[f(x)\cdot g(x)]=\lim f(x)\cdot\lim g(x)=A\cdot B.$$`,
      ans: String.raw`由 $\lim f(x)=A$，$\lim g(x)=B$，有
$$f(x)=A+\alpha,\quad g(x)=B+\beta,$$
其中 $\alpha,\beta$ 都是无穷小。于是
$$f(x)g(x)=(A+\alpha)(B+\beta)=AB+(A\beta+B\alpha+\alpha\beta).$$
常数乘无穷小仍是无穷小，两个无穷小之积仍是无穷小，所以 $A\beta$、$B\alpha$、$\alpha\beta$ 都是无穷小，它们的和 $A\beta+B\alpha+\alpha\beta$ 也是无穷小。因此
$$\lim f(x)g(x)=AB=\lim f(x)\cdot\lim g(x).$$`,
      exp: String.raw`把函数写成“极限值+无穷小”，展开后逐项判断是否为无穷小。`,
      rubric: [
        {text: String.raw`写出 $f(x)=A+\alpha$，$g(x)=B+\beta$（$\alpha,\beta$ 为无穷小），2分`, score: 2},
        {text: String.raw`展开为 $AB+(A\beta+B\alpha+\alpha\beta)$，1分`, score: 1},
        {text: String.raw`说明括号内为无穷小并得出极限为 $AB$，1分`, score: 1}
      ]
    }
  ]
};
