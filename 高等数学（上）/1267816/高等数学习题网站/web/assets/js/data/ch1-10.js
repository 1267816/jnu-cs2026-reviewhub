/* 高等数学（上）第1章 习题 1-10 闭区间上连续函数的性质（8题）。 */
export default {
  id: 'ch1-10',
  name: '习题 1-10 闭区间上连续函数的性质',
  questions: [
    {
      id: 'ch1-10-q1',
      point: ['第1章 函数与极限', '零点定理与不动点'],
      type: 'calc',
      score: 5,
      q: String.raw`*1. 假设函数 $f(x)$ 在闭区间 $[0,1]$ 上连续，并且对 $[0,1]$ 上任一点 $x$ 有 $0\le f(x)\le1$。试证明 $[0,1]$ 中必存在一点 $c$，使得 $f(c)=c$（$c$ 称为函数 $f(x)$ 的不动点）。`,
      ans: String.raw`令 $F(x)=f(x)-x$，则 $F(x)$ 在 $[0,1]$ 上连续，且
$$F(0)=f(0)\ge0,\quad F(1)=f(1)-1\le0.$$
若 $F(0)=0$，则 $c=0$ 满足 $f(c)=c$；若 $F(1)=0$，则 $c=1$ 满足 $f(c)=c$。
若 $F(0)>0$ 且 $F(1)<0$，由零点定理，存在 $c\in(0,1)$ 使 $F(c)=0$，即 $f(c)=c$。
综上，$[0,1]$ 中必存在 $f(x)$ 的不动点。`,
      exp: String.raw`构造辅助函数 $F(x)=f(x)-x$，验证端点异号，再用零点定理。`,
      rubric: [
        {text: String.raw`构造 $F(x)=f(x)-x$ 并说明其在 $[0,1]$ 上连续，2分`, score: 2},
        {text: String.raw`计算 $F(0)\ge0$、$F(1)\le0$，2分`, score: 2},
        {text: String.raw`分端点为零与异号两种情况用零点定理下结论，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-10-q2',
      point: ['第1章 函数与极限', '零点定理证明方程有根'],
      type: 'calc',
      score: 4,
      q: String.raw`*2. 证明方程 $x^5-3x=1$ 至少有一个根介于 $1$ 和 $2$ 之间。`,
      ans: String.raw`设 $f(x)=x^5-3x-1$，则 $f(x)$ 在闭区间 $[1,2]$ 上连续，且
$$f(1)=1-3-1=-3<0,\quad f(2)=32-6-1=25>0.$$
由零点定理，存在 $\xi\in(1,2)$ 使 $f(\xi)=0$，即 $\xi$ 是原方程的根。`,
      exp: String.raw`移项构造 $f(x)=x^5-3x-1$，验证 $f(1)$ 与 $f(2)$ 异号。`,
      rubric: [
        {text: String.raw`设 $f(x)=x^5-3x-1$ 并指出在 $[1,2]$ 上连续，1分`, score: 1},
        {text: String.raw`算出 $f(1)=-3<0$，$f(2)=25>0$，2分`, score: 2},
        {text: String.raw`用零点定理得出结论，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-10-q3',
      point: ['第1章 函数与极限', '零点定理与根的范围'],
      type: 'calc',
      score: 5,
      q: String.raw`*3. 证明方程 $x=a\sin x+b$，其中 $a>0$，$b>0$，至少有一个正根，并且它不超过 $a+b$。`,
      ans: String.raw`设 $f(x)=x-a\sin x-b$，则 $f(x)$ 在闭区间 $[0,a+b]$ 上连续，且
$$f(0)=-b<0,\quad f(a+b)=a+b-a\sin(a+b)-b=a[1-\sin(a+b)].$$
因为 $\sin(a+b)\le1$，所以 $f(a+b)\ge0$。
若 $f(a+b)>0$，由零点定理，存在 $\xi\in(0,a+b)$ 使 $f(\xi)=0$，$\xi$ 是正根且小于 $a+b$；
若 $f(a+b)=0$，则 $\xi=a+b$ 本身就是满足条件的正根。
所以方程至少有一个不超过 $a+b$ 的正根。`,
      exp: String.raw`在 $[0,a+b]$ 上考察 $f(x)=x-a\sin x-b$，利用 $\sin(a+b)\le1$ 判断右端点的符号。`,
      rubric: [
        {text: String.raw`设 $f(x)=x-a\sin x-b$ 并说明在 $[0,a+b]$ 上连续，1分`, score: 1},
        {text: String.raw`$f(0)=-b<0$，1分`, score: 1},
        {text: String.raw`$f(a+b)=a[1-\sin(a+b)]\ge0$，2分`, score: 2},
        {text: String.raw`分 $>0$ 与 $=0$ 两种情形用零点定理下结论，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-10-q4',
      point: ['第1章 函数与极限', '奇次代数方程实根的存在性'],
      type: 'calc',
      score: 5,
      q: String.raw`*4. 证明任一最高次幂的指数为奇数的代数方程
$$a_0x^{2n+1}+a_1x^{2n}+\cdots+a_{2n}x+a_{2n+1}=0$$
至少有一实根，其中 $a_0,a_1,\cdots,a_{2n+1}$ 均为常数，$n\in\mathbf{N}$。`,
      ans: String.raw`设 $f(x)=a_0x^{2n+1}+a_1x^{2n}+\cdots+a_{2n}x+a_{2n+1}$，则 $f(x)$ 在 $(-\infty,+\infty)$ 上连续，且 $a_0\ne0$。
当 $x\to+\infty$ 时，$f(x)\sim a_0x^{2n+1}$；当 $x\to-\infty$ 时，$f(x)\sim a_0x^{2n+1}$。由于 $2n+1$ 是奇数，
$$\lim_{x\to+\infty}f(x)=\lim_{x\to-\infty}f(x)\text{ 的符号相反（分别与 }a_0\text{ 同号、异号）}.$$
所以存在充分大的 $X>0$，使 $f(X)$ 与 $f(-X)$ 异号。由零点定理，存在 $\xi\in(-X,X)$ 使 $f(\xi)=0$，即方程至少有一实根。`,
      exp: String.raw`奇次多项式在 $+\infty$ 与 $-\infty$ 两端趋于异号无穷，取充分大的区间用零点定理。`,
      rubric: [
        {text: String.raw`指出 $f(x)$ 连续且最高次项系数 $a_0\ne0$，1分`, score: 1},
        {text: String.raw`说明 $x\to\pm\infty$ 时 $f(x)$ 与 $a_0x^{2n+1}$ 同号、两端异号，2分`, score: 2},
        {text: String.raw`取充分大的 $X$ 使 $f(\pm X)$ 异号并用零点定理，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-10-q5',
      point: ['第1章 函数与极限', '介值定理'],
      type: 'calc',
      score: 5,
      q: String.raw`*5. 若 $f(x)$ 在 $[a,b]$ 上连续，$a<x_1<x_2<\cdots<x_n<b\ (n\ge3)$，则在 $(x_1,x_n)$ 内至少有一点 $\xi$，使
$$f(\xi)=\frac{f(x_1)+f(x_2)+\cdots+f(x_n)}{n}.$$`,
      ans: String.raw`因为 $f(x)$ 在 $[a,b]$ 上连续，$[x_1,x_n]\subset[a,b]$，所以 $f(x)$ 在 $[x_1,x_n]$ 上连续，从而有最大值 $M$ 与最小值 $m$。对每个 $i$ 有 $m\le f(x_i)\le M$，相加除以 $n$ 得
$$m\le\frac{f(x_1)+f(x_2)+\cdots+f(x_n)}{n}\le M.$$
记 $c=\dfrac{f(x_1)+f(x_2)+\cdots+f(x_n)}{n}$。若 $m<c<M$，由介值定理，存在 $\xi\in(x_1,x_n)$ 使 $f(\xi)=c$。
若 $c=m$，则每个 $f(x_i)=m$，取 $\xi=x_2$（或 $x_2,\cdots,x_{n-1}$ 中任一点）即有 $f(\xi)=c$；
若 $c=M$，同理每个 $f(x_i)=M$，取 $\xi=x_2$ 即可。`,
      exp: String.raw`平均值介于最小值与最大值之间，再用介值定理；等号情形说明各函数值都等于最值。`,
      rubric: [
        {text: String.raw`指出 $f$ 在 $[x_1,x_n]$ 上连续，有最大值 $M$、最小值 $m$，1分`, score: 1},
        {text: String.raw`证明 $m\le\dfrac{1}{n}\sum f(x_i)\le M$，2分`, score: 2},
        {text: String.raw`严格不等时用介值定理，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-10-q6',
      point: ['第1章 函数与极限', '零点定理与连续性'],
      type: 'calc',
      score: 6,
      q: String.raw`*6. 设函数 $f(x)$ 对于闭区间 $[a,b]$ 上的任意两点 $x,y$，恒有 $|f(x)-f(y)|\le L|x-y|$，其中 $L$ 为正常数，且 $f(a)\cdot f(b)<0$。证明：至少有一点 $\xi\in(a,b)$，使得 $f(\xi)=0$。`,
      ans: String.raw`先证 $f(x)$ 在 $[a,b]$ 上连续。任取 $x_0\in[a,b]$，对任意 $\varepsilon>0$，取 $\delta=\dfrac{\varepsilon}{L}$。当 $x\in[a,b]$ 且 $|x-x_0|<\delta$ 时，
$$|f(x)-f(x_0)|\le L|x-x_0|<L\cdot\frac{\varepsilon}{L}=\varepsilon,$$
所以 $f(x)$ 在 $x_0$ 连续。由 $x_0$ 的任意性，$f(x)$ 在 $[a,b]$ 上连续。
又 $f(a)f(b)<0$，说明 $f(a)$ 与 $f(b)$ 异号。由零点定理，存在 $\xi\in(a,b)$ 使 $f(\xi)=0$。`,
      exp: String.raw`用条件不等式直接验证连续性的 $\varepsilon$-$\delta$ 定义（取 $\delta=\varepsilon/L$），再用零点定理。`,
      rubric: [
        {text: String.raw`取 $\delta=\dfrac{\varepsilon}{L}$ 并验证连续性定义，3分`, score: 3},
        {text: String.raw`指出 $f$ 在 $[a,b]$ 上连续，1分`, score: 1},
        {text: String.raw`由 $f(a)f(b)<0$ 及零点定理得 $\xi\in(a,b)$，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-10-q7',
      point: ['第1章 函数与极限', '无穷区间上连续函数的有界性'],
      type: 'calc',
      score: 5,
      q: String.raw`*7. 证明：若 $f(x)$ 在 $(-\infty,+\infty)$ 内连续，且 $\lim\limits_{x\to\infty}f(x)$ 存在，则 $f(x)$ 必在 $(-\infty,+\infty)$ 内有界。`,
      ans: String.raw`设 $\lim\limits_{x\to\infty}f(x)=A$。取 $\varepsilon=1$，存在 $X>0$，当 $|x|>X$ 时 $|f(x)-A|<1$，于是
$$|f(x)|\le|f(x)-A|+|A|<|A|+1.$$
又 $f(x)$ 在闭区间 $[-X,X]$ 上连续，由有界性定理，存在 $M_1>0$，使 $|f(x)|\le M_1$ 对一切 $x\in[-X,X]$ 成立。
取 $M=\max\{M_1,|A|+1\}$，则对一切 $x\in(-\infty,+\infty)$ 有 $|f(x)|\le M$，所以 $f(x)$ 在 $(-\infty,+\infty)$ 内有界。`,
      exp: String.raw`无穷远处用极限的局部有界性，有限区间 $[-X,X]$ 上用有界性定理，两者取最大值。`,
      rubric: [
        {text: String.raw`取 $\varepsilon=1$ 得 $|x|>X$ 时 $|f(x)|<|A|+1$，2分`, score: 2},
        {text: String.raw`在 $[-X,X]$ 上用有界性定理得 $|f(x)|\le M_1$，2分`, score: 2},
        {text: String.raw`取 $M=\max\{M_1,|A|+1\}$ 并下结论，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-10-q8',
      point: ['第1章 函数与极限', '一致连续性的条件'],
      type: 'calc',
      score: 5,
      q: String.raw`*8. 在什么条件下，$(a,b)$ 内的连续函数 $f(x)$ 为一致连续？`,
      ans: String.raw`条件：$f(a^+)$ 与 $f(b^-)$ 都存在。
证明：若 $f(a^+)$、$f(b^-)$ 都存在，补充定义
$$F(x)=\begin{cases}f(a^+),&x=a,\\f(x),&x\in(a,b),\\f(b^-),&x=b,\end{cases}$$
则 $F(x)$ 在 $[a,b]$ 上连续，从而在 $[a,b]$ 上一致连续。于是对任意 $\varepsilon>0$，存在 $\delta>0$，当 $x',x''\in[a,b]$ 且 $|x'-x''|<\delta$ 时 $|F(x')-F(x'')|<\varepsilon$。特别地，对 $x',x''\in(a,b)$ 同样成立，所以 $f(x)$ 在 $(a,b)$ 内一致连续。`,
      exp: String.raw`把开区间补成闭区间：端点单侧极限存在就能补充定义为闭区间上的连续函数，再用闭区间上连续函数必一致连续。`,
      rubric: [
        {text: String.raw`答出条件“$f(a^+)$ 与 $f(b^-)$ 都存在”，2分`, score: 2},
        {text: String.raw`补充定义构造 $F(x)$ 并说明其在 $[a,b]$ 上连续，2分`, score: 2},
        {text: String.raw`由 $F$ 在 $[a,b]$ 上一致连续推出 $f$ 在 $(a,b)$ 内一致连续，1分`, score: 1}
      ]
    }
  ]
};
