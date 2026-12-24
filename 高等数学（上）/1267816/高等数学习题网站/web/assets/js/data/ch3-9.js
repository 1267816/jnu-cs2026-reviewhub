/* 高等数学第3章 总习题三。（20题）。 */
export default {
  id: 'ch3-9',
  name: '总习题三',
  questions: [
    {
      id: 'ch3-9-q1',
      point: ['第3章 微分中值定理与导数的应用', '函数零点个数（含参数）'],
      type: 'calc',
      score: 8,
      q: String.raw`填空：
设常数 $k>0$，函数 $f(x)=\ln x-\dfrac{x}{\mathrm{e}}+k$ 在 $(0,+\infty)$ 内零点的个数为________。`,
      ans: String.raw`$f'(x)=\dfrac{1}{x}-\dfrac{1}{\mathrm e}=\dfrac{\mathrm e-x}{x\mathrm e}$，令 $f'(x)=0$，得驻点 $x=\mathrm e$.
当 $0<x<\mathrm e$ 时，$f'(x)>0$，故函数 $f(x)$ 在 $(0,\mathrm e]$ 上单调增加；当 $\mathrm e<x<+\infty$ 时，$f'(x)<0$，故函数 $f(x)$ 在 $[\mathrm e,+\infty)$ 上单调减少. 从而 $x=\mathrm e$ 为函数 $f(x)$ 的极大值点. 由于驻点惟一，极大值也是最大值且最大值 $f(\mathrm e)=k>0$. 又
$$\lim_{x\to0^+}f(x)=-\infty,\quad\lim_{x\to+\infty}f(x)=-\infty,$$
故曲线 $y=\ln x-\dfrac{x}{\mathrm e}+k$ 与 $x$ 轴有两个交点，因此函数 $f(x)=\ln x-\dfrac{x}{\mathrm e}+k$ 在 $(0,+\infty)$ 内的零点的个数为 2.`,
      exp: String.raw`构造 $f(x)=x-x\ln x+k$（按题面）并求导，讨论单调性与极小值，由极小值的符号判断零点个数。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch3-9-q2',
      point: ['第3章 微分中值定理与导数的应用', '函数值与导数的大小比较（选择）'],
      type: 'calc',
      score: 10,
      q: String.raw`以下两题中给出了四个结论，从中选出一个正确的结论：
(1) 设在 $[0,1]$ 上 $f''(x)>0$，则 $f'(0),f'(1),f(1)-f(0)$ 或 $f(0)-f(1)$ 几个数的大小顺序为（　）；
(A) $f'(1)>f'(0)>f(1)-f(0)$　　(B) $f'(1)>f(1)-f(0)>f'(0)$
(C) $f(1)-f(0)>f'(1)>f'(0)$　　(D) $f'(1)>f(0)-f(1)>f'(0)$
(2) 设 $f'(x_0)=f''(x_0)=0,f'''(x_0)>0$，则（　）。
(A) $f'(x_0)$ 是 $f'(x)$ 的极大值　　(B) $f(x_0)$ 是 $f(x)$ 的极大值
(C) $f(x_0)$ 是 $f(x)$ 的极小值　　(D) $(x_0,f(x_0))$ 是曲线 $y=f(x)$ 的拐点`,
      ans: String.raw`(1) 由拉格朗日中值定理知 $f(1)-f(0)=f'(\xi)$，其中 $\xi\in(0,1)$. 由于 $f''(x)>0$，$f'(x)$ 单调增加，故 $f'(0)<f'(\xi)<f'(1)$. 即
$$f'(0)<f(1)-f(0)<f'(1).$$
因此应填(B).
(2) 解法一　取 $f(x)=x^3$，$f'(x)=3x^2$，$f''(x)=6x$，$f'''(x)=6>0$，$x_0=0$，符合题意，但明显排除(A)、(B)、(C). 因此应填(D).
解法二　由已知条件及 $f'''(x_0)=\lim\limits_{x\to x_0}\dfrac{f''(x)-f''(x_0)}{x-x_0}=\lim\limits_{x\to x_0}\dfrac{f''(x)}{x-x_0}>0$ 知，在 $x_0$ 某邻域内，当 $x<x_0$ 时，$f''(x)<0$；当 $x>x_0$ 时，$f''(x)>0$，所以 $(x_0,f(x_0))$ 是曲线 $y=f(x)$ 的拐点.
由此可知，在 $x_0$ 的某去心邻域内有 $f'(x)>f'(x_0)=0$，所以 $f(x)$ 在 $x_0$ 的某邻域内是单调增加的，从而 $f(x_0)$ 不是 $f(x)$ 的极值. 再由已知条件及极值的第二充分判别法知，$f'(x_0)$ 是 $f'(x)$ 的极小值. 综上所述，本题只能选(D).`,
      exp: String.raw`由 $f''>0$ 知 $f'$ 单调增，再用拉格朗日中值定理比较 $f(1)-f(0)$ 与 $f'(0),f'(1)$。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch3-9-q3',
      point: ['第3章 微分中值定理与导数的应用', '中值定理结论反例的构造'],
      type: 'calc',
      score: 8,
      q: String.raw`列举一个函数 $f(x)$ 满足：$f(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内除某一点外处处可导，但在 $(a,b)$ 内不存在点 $\xi$，使 $f(b)-f(a)=f'(\xi)(b-a)$。`,
      ans: String.raw`取 $f(x)=|x|$，区间为 $[-1,1]$. 函数 $f(x)$ 在 $[-1,1]$ 上连续，在 $(-1,1)$ 内除点 $x=0$ 外处处可导，但 $f(x)$ 在 $(-1,1)$ 内不存在点 $\xi$，使 $f'(\xi)=0$，即不存在 $\xi\in(-1,1)$，使 $f(1)-f(-1)=f'(\xi)[1-(-1)]$.`,
      exp: String.raw`取在分段点不可导的分段函数（如折线），说明不存在满足结论的 $\xi$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch3-9-q4',
      point: ['第3章 微分中值定理与导数的应用', '导数极限与函数差的极限'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $\lim\limits_{x\to\infty}f'(x)=k$，求 $\lim\limits_{x\to\infty}[f(x+a)-f(x)]$。`,
      ans: String.raw`由拉格朗日中值定理知
$$f(x+a)-f(x)=f'(\xi)a,$$
$\xi$ 介于 $x$ 与 $x+a$ 之间，当 $x\to\infty$ 时，$\xi\to\infty$. 故
$$\lim_{x\to\infty}[f(x+a)-f(x)]=\lim_{\xi\to\infty}f'(\xi)a=ka.$$`,
      exp: String.raw`由 $f'(x)\to k$ 用拉格朗日中值定理或洛必达法则求差商极限 $\lim[f(x+a)-f(x)]$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch3-9-q5',
      point: ['第3章 微分中值定理与导数的应用', '多项式零点个数（反证与罗尔）'],
      type: 'calc',
      score: 6,
      q: String.raw`证明多项式 $f(x)=x^3-3x+a$ 在 $[0,1]$ 上不可能有两个零点。`,
      ans: String.raw`假设多项式 $f(x)=x^3-3x+a$ 在 $[0,1]$ 上有两个零点，即存在 $x_1,x_2\in[0,1]$，使 $f(x_1)=f(x_2)=0$，不妨设 $x_1<x_2$.
函数 $f(x)$ 在 $[x_1,x_2]$ 上连续，在 $(x_1,x_2)$ 内可导，由罗尔定理知至少存在一点 $\xi\in(x_1,x_2)\subset(0,1)$，使 $f'(\xi)=0$，但 $f'(x)=3x^2-3$ 在 $(0,1)$ 内恒不等于零，故多项式 $f(x)=x^3-3x+a$ 在 $[0,1]$ 上不可能有两个零点.`,
      exp: String.raw`反证若有两个零点，罗尔定理得 $f'$ 在 $(0,1)$ 内有两零点，而 $f'=3x^2-3$ 在 $(0,1)$ 内恒负矛盾。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-9-q6',
      point: ['第3章 微分中值定理与导数的应用', '罗尔定理证明多项式零点'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $a_0+\dfrac{a_1}{2}+\cdots+\dfrac{a_n}{n+1}=0$，证明多项式
$$f(x)=a_0+a_1x+\cdots+a_nx^n$$
在 $(0,1)$ 内至少有一个零点。`,
      ans: String.raw`取函数 $F(x)=a_0x+\dfrac{a_1}{2}x^2+\cdots+\dfrac{a_n}{n+1}x^{n+1}$. $F(x)$ 在 $[0,1]$ 上连续，在 $(0,1)$ 内可导，且 $F(0)=0$，$F(1)=a_0+\dfrac{a_1}{2}+\cdots+\dfrac{a_n}{n+1}=0$，由罗尔定理知至少存在一点 $\xi\in(0,1)$，使 $F'(\xi)=0$，即多项式 $f(x)=F'(x)=a_0+a_1x+\cdots+a_nx^n$ 在 $(0,1)$ 内至少有一个零点.`,
      exp: String.raw`构造 $F(x)=a_0x+\dfrac{a_1}{2}x^2+\cdots+\dfrac{a_n}{n+1}x^{n+1}$，验证 $F(0)=F(1)=0$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch3-9-q7',
      point: ['第3章 微分中值定理与导数的应用', '构造辅助函数证明中值点'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x)$ 在 $[0,a]$ 上连续，在 $(0,a)$ 内可导，且 $f(a)=0$，证明存在一点 $\xi\in(0,a)$，使 $f(\xi)+\xi f'(\xi)=0$。`,
      ans: String.raw`取函数 $F(x)=xf(x)$. $F(x)$ 在 $[0,a]$ 上连续，在 $(0,a)$ 内可导，且 $F(0)=0$，$F(a)=af(a)=0$，由罗尔定理知至少存在一点 $\xi\in(0,a)$，使
$$F'(\xi)=[xf(x)]'\Big|_{x=\xi}=f(\xi)+\xi f'(\xi)=0.$$`,
      exp: String.raw`设 $F(x)=xf(x)$，在 $[0,a]$ 上用罗尔定理。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch3-9-q8',
      point: ['第3章 微分中值定理与导数的应用', '柯西中值定理证明含对数等式'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $0<a<b$，函数 $f(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，试利用柯西中值定理，证明存在一点 $\xi\in(a,b)$，使
$$f(b)-f(a)=\xi f'(\xi)\ln\frac{b}{a}.$$`,
      ans: String.raw`取函数 $F(x)=\ln x$,$f(x)$,$F(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，且 $F'(x)=\dfrac{1}{x}\neq0,x\in(a,b)$. 由柯西中值定理知至少存在一点 $\xi\in(a,b)$，使
$$\frac{f(b)-f(a)}{F(b)-F(a)}=\frac{f'(\xi)}{F'(\xi)}.$$
即
$$\frac{f(b)-f(a)}{\ln b-\ln a}=\frac{f'(\xi)}{\frac{1}{\xi}},$$
亦即 $f(b)-f(a)=\xi f'(\xi)\ln\dfrac{b}{a}$.`,
      exp: String.raw`对 $f(x)$ 与 $\ln x$ 在 $[a,b]$ 上用柯西中值定理。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch3-9-q9',
      point: ['第3章 微分中值定理与导数的应用', '导数绝对值不等式'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x)$、$g(x)$ 都是可导函数，且 $|f'(x)|<g'(x)$，证明：当 $x>a$ 时，$|f(x)-f(a)|<g(x)-g(a)$。`,
      ans: String.raw`取 $F(x)=f(x)-g(x),G(x)=f(x)+g(x),x\in(a,+\infty)$. 由 $|f'(x)|<g'(x)$ 知
$$f'(x)-g'(x)<0,\quad f'(x)+g'(x)>0,$$
故 $F'(x)=f'(x)-g'(x)<0,G'(x)=f'(x)+g'(x)>0$，即当 $x>a$ 时函数 $F(x)$ 单调减少，$G(x)$ 单调增加. 因此
$$F(x)<F(a),\quad G(x)>G(a)\ (x>a).$$
从而
$$f(x)-g(x)<f(a)-g(a),f(x)+g(x)>f(a)+g(a)\quad(x>a).$$
即当 $x>a$ 时，$|f(x)-f(a)|<g(x)-g(a)$.`,
      exp: String.raw`对 $f(x)-f(a)$ 用拉格朗日中值定理并取绝对值，结合 $|f'|<g'$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch3-9-q10',
      point: ['第3章 微分中值定理与导数的应用', '幂指函数与 $1^infty$ 型极限'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列极限：
(1) $\lim\limits_{x\to1}\dfrac{x-x^x}{1-x+\ln x}$；　　(2) $\lim\limits_{x\to0}\left[\dfrac{1}{\ln(1+x)}-\dfrac{1}{x}\right]$；
(3) $\lim\limits_{x\to+\infty}\left(\dfrac{2}{\pi}\arctan x\right)^x$；　　(4) $\lim\limits_{x\to\infty}\left[\left(a_1^{\frac{1}{x}}+a_2^{\frac{1}{x}}+\cdots+a_n^{\frac{1}{x}}\right)/n\right]^{nx}$（其中 $a_1,a_2,\cdots,a_n>0$）。`,
      ans: String.raw`(1)
$$\lim_{x\to1}\frac{x-x^x}{1-x+\ln x}=\lim_{x\to1}\frac{1-x^x(1+\ln x)}{-1+\frac{1}{x}}$$
$$=\lim_{x\to1}\frac{x^x\ln x+x^x-1}{x-1}\cdot x$$
$$=\lim_{x\to1}\frac{x^x(\ln x+1)\ln x+x^{x-1}+x^x(\ln x+1)}{1}$$
$$=2.$$
(2) $\lim\limits_{x\to0}\left[\dfrac{1}{\ln(1+x)}-\dfrac{1}{x}\right]=\lim\limits_{x\to0}\dfrac{x-\ln(1+x)}{x\ln(1+x)}$
$$=\lim_{x\to0}\frac{x-\ln(1+x)}{x^2}=\lim_{x\to0}\frac{1-\dfrac{1}{1+x}}{2x}=\lim_{x\to0}\frac{1}{2(1+x)}=\frac{1}{2}.$$
(3) $\lim\limits_{x\to+\infty}\left(\dfrac{2}{\pi}\arctan x\right)^x=\mathrm{e}^{\lim\limits_{x\to+\infty}x\ln\left(\frac{2}{\pi}\arctan x\right)}$，而
$$\lim_{x\to+\infty}x\ln\left(\frac{2}{\pi}\arctan x\right)$$
$$=\lim_{x\to+\infty}\frac{\ln\frac{2}{\pi}+\ln\arctan x}{\frac{1}{x}}$$
$$=\lim_{x\to+\infty}\left(\frac{1}{\arctan x}\cdot\frac{-x^2}{1+x^2}\right)=-\frac{2}{\pi},$$
故 $\lim\limits_{x\to+\infty}\left(\dfrac{2}{\pi}\arctan x\right)^x=\mathrm{e}^{-\frac{2}{\pi}}$.
(4) $\lim\limits_{x\to+\infty}\left[\left(a_1^{\frac{1}{x}}+a_2^{\frac{1}{x}}+\cdots+a_n^{\frac{1}{x}}\right)/n\right]^{nx}=\mathrm{e}^{\lim\limits_{x\to+\infty}nx\left[\ln\left(a_1^{\frac{1}{x}}+a_2^{\frac{1}{x}}+\cdots+a_n^{\frac{1}{x}}\right)-\ln n\right]}$，
而
$$\lim_{x\to+\infty}nx\left[\ln\left(a_1^{\frac{1}{x}}+a_2^{\frac{1}{x}}+\cdots+a_n^{\frac{1}{x}}\right)-\ln n\right]$$
$$=n\lim_{x\to+\infty}\frac{\ln\left(a_1^{\frac{1}{x}}+a_2^{\frac{1}{x}}+\cdots+a_n^{\frac{1}{x}}\right)-\ln n}{\frac{1}{x}}$$
$$=n\lim_{x\to+\infty}\frac{\dfrac{1}{a_1^{\frac{1}{x}}+a_2^{\frac{1}{x}}+\cdots+a_n^{\frac{1}{x}}}\left[a_1^{\frac{1}{x}}\ln a_1+a_2^{\frac{1}{x}}\ln a_2+\cdots+a_n^{\frac{1}{x}}\ln a_n\right]\left(\dfrac{1}{x}\right)'}{\left(\dfrac{1}{x}\right)'}$$
$$=n\cdot\frac{1}{n}(\ln a_1+\ln a_2+\cdots+\ln a_n)=\ln(a_1a_2\cdots a_n),$$
故 $\lim\limits_{x\to+\infty}\left[\left(a_1^{\frac{1}{x}}+a_2^{\frac{1}{x}}+\cdots+a_n^{\frac{1}{x}}\right)/n\right]^{nx}=a_1a_2\cdots a_n$.`,
      exp: String.raw`取对数化为 $\dfrac00$ 或 $\dfrac\infty\infty$，用洛必达法则或等价无穷小。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 3},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch3-9-q11',
      point: ['第3章 微分中值定理与导数的应用', '泰勒公式（指定阶与余项）'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数在指定点 $x_0$ 处具有指定阶数及余项的泰勒公式：
(1) $f(x)=x^3\ln x,x_0=1,n=4$，拉格朗日余项；
(2) $f(x)=\arctan x,x_0=0,n=3$，佩亚诺余项；
(3) $f(x)=\mathrm{e}^{\sin x},x_0=0,n=3$，佩亚诺余项；
(4) $f(x)=\ln\cos x,x_0=0,n=6$，佩亚诺余项。`,
      ans: String.raw`(1) $f(1)=0,f'(x)=3x^2\ln x+x^2,f'(1)=1$;
$f''(x)=6x\ln x+5x,f''(1)=5;f'''(x)=6\ln x+11,f'''(1)=11$;
$f^{(4)}(x)=\dfrac{6}{x},f^{(4)}(1)=6;f^{(5)}(x)=-\dfrac{6}{x^2},f^{(5)}(\xi)=-\dfrac{6}{\xi^2}$,
因此，
$$x^3\ln x=(x-1)+\frac{5}{2!}(x-1)^2+\frac{11}{3!}(x-1)^3+\frac{6}{4!}(x-1)^4-\frac{6}{5!\xi^2}(x-1)^5,$$
其中 $\xi$ 介于 $1$ 和 $x$ 之间.
(2) $f(0)=0,f'(x)=\dfrac{1}{1+x^2},f'(0)=1;f''(x)=-\dfrac{2x}{(1+x^2)^2},f''(0)=0;f'''(x)=-\dfrac{2(1-3x^2)}{(1+x^2)^3},f'''(0)=-2$;
因此，
$$\arctan x=x-\frac{x^2}{3}+o(x^4).$$
注：也可用下列方法求 $y=\arctan x$ 在 $x=0$ 处的导数.
对 $y'=\dfrac{1}{1+x^2}$，即 $(1+x^2)y'=1$，求 $n$ 阶导数：
$$(1+x^2)y^{(n+1)}+2nxy^{(n)}+n(n-1)y^{(n-1)}=0,$$
令 $x=0$ 得
$$y^{(n+1)}(0)=-n(n-1)y^{(n-1)}(0),$$
由 $y''(0)=0,y'(0)=1$ 得
$$y^{(2m)}(0)=0,$$
$$y^{(2m+1)}(0)=-2m(2m-1)y^{(2m-1)}(0)=(-1)(2m)!.$$
(3) $\mathrm{e}^{\sin x}=1+\sin x+\dfrac{1}{2!}\sin^2 x+\dfrac{1}{3!}\sin^3 x+o(x^3)$，又，$\sin x=x-\dfrac{1}{3!}x^3+o(x^4)$，故
$$\mathrm{e}^{\sin x}=1+\left(x-\frac{1}{6}x^3\right)+\frac{1}{2}x^2+\frac{1}{6}x^3+o(x^3)=1+x+\frac{1}{2}x^2+o(x^3).$$
(4) $\ln\cos x=\ln[1+(\cos x-1)]=\cos x-1-\dfrac{1}{2}(\cos x-1)^2+\dfrac{1}{3}(\cos x-1)^3+o(x^6)$，又，$\cos x-1=-\dfrac{1}{2}x^2+\dfrac{1}{4!}x^4-\dfrac{1}{6!}x^6+o(x^7)$，因此，
$$\ln\cos x=\left(-\frac{1}{2}x^2+\frac{1}{24}x^4-\frac{1}{720}x^6\right)-\frac{1}{2}\left(\frac{1}{4}x^4-\frac{1}{24}x^6\right)+\frac{1}{3}\left(-\frac{1}{8}x^6\right)+o(x^6)$$
$$=-\frac{1}{2}x^2-\frac{1}{12}x^4-\frac{1}{45}x^6+o(x^6).$$`,
      exp: String.raw`按题意求导展开到指定阶，拉格朗日余项写含 $\xi$ 的余项，佩亚诺余项写 $o((x-x_0)^n)$。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 3},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch3-9-q12',
      point: ['第3章 微分中值定理与导数的应用', '用导数证明不等式'],
      type: 'calc',
      score: 10,
      q: String.raw`证明下列不等式：
(1) 当 $0<x_1<x_2<\dfrac{\pi}{2}$ 时，$\dfrac{\tan x_2}{\tan x_1}>\dfrac{x_2}{x_1}$；
(2) 当 $x>0$ 时，$\ln(1+x)>\dfrac{\arctan x}{1+x}$；
(3) 当 $\mathrm{e}<a<b<\mathrm{e}^2$ 时，$\ln^2 b-\ln^2 a>\dfrac{4}{\mathrm{e}^2}(b-a)$。`,
      ans: String.raw`(1) 取函数 $f(x)=\dfrac{\tan x}{x},0<x<\dfrac{\pi}{2}$.
当 $0<x<\dfrac{\pi}{2}$ 时，
$$f'(x)=\frac{x\sec^2 x-\tan x}{x^2}>0\ (x\sec^2 x-\tan x>x-\tan x>0)$$
故 $f(x)$ 在 $\left(0,\dfrac{\pi}{2}\right)$ 内单调增加，因此，当 $0<x_1<x_2<\dfrac{\pi}{2}$ 时，
$$f(x_2)>f(x_1),$$
即
$$\frac{\tan x_2}{x_2}>\frac{\tan x_1}{x_1},$$
亦即
$$\frac{\tan x_2}{\tan x_1}>\frac{x_2}{x_1}.$$
(2) 取函数 $f(x)=(1+x)\ln(1+x)-\arctan x\ (x>0)$.
当 $x>0$ 时，
$$f'(x)=\ln(1+x)+1-\frac{1}{1+x^2}>0,$$
故 $f(x)$ 在 $(0,+\infty)$ 内单调增加，因此，当 $x>0$ 时，
$$f(x)>f(0),$$
即 $(1+x)\ln(1+x)-\arctan x>0$，亦即
$$\ln(1+x)>\frac{\arctan x}{1+x}.$$
(3) 设 $f(x)=\ln^2 x\ (\mathrm{e}<a<x<b<\mathrm{e}^2)$.
$f(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，由拉格朗日中值定理知，至少存在一点 $\xi\in(a,b)$，使
$$\ln^2 b-\ln^2 a=\frac{2\ln \xi}{\xi}(b-a).$$
设 $\varphi(t)=\dfrac{\ln t}{t}$，则 $\varphi'(t)=\dfrac{1-\ln t}{t^2}$. 当 $t>\mathrm{e}$ 时，$\varphi'(t)<0$，所以 $\varphi(t)$ 在 $[\mathrm{e},+\infty)$ 上单调减少，而 $\mathrm{e}<a<\xi<b<\mathrm{e}^2$，从而 $\varphi(\xi)>\varphi(\mathrm{e}^2)$，即
$$\frac{\ln \xi}{\xi}>\frac{\ln \mathrm{e}^2}{\mathrm{e}^2}=\frac{2}{\mathrm{e}^2},$$
因此，$\ln^2 b-\ln^2 a>\dfrac{4}{\mathrm{e}^2}(b-a)$.`,
      exp: String.raw`移项构造辅助函数求导判单调，或对差式用拉格朗日中值定理。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 4},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 3}
      ]
    },
    {
      id: 'ch3-9-q13',
      point: ['第3章 微分中值定理与导数的应用', '驻点函数的最值问题'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $a>1,f(x)=a^x-ax$ 在 $(-\infty,+\infty)$ 内的驻点为 $x(a)$。问 $a$ 为何值时，$x(a)$ 最小？并求出最小值。`,
      ans: String.raw`由 $f'(x)=a^x\ln a-a=0$，得惟一驻点
$$x(a)=1-\frac{\ln\ln a}{\ln a}.$$
考察函数 $x(a)=1-\dfrac{\ln\ln a}{\ln a}$ 在 $a>1$ 时的最小值. 令
$$x'(a)=-\frac{\frac{1}{a}-\frac{1}{a}\ln\ln a}{(\ln a)^2}=-\frac{1-\ln\ln a}{a(\ln a)^2}=0,$$
得惟一驻点，$a=\mathrm{e}^{\mathrm{e}}$. 当 $a>\mathrm{e}^{\mathrm{e}}$ 时，$x'(a)>0$；当 $a<\mathrm{e}^{\mathrm{e}}$ 时，$x'(a)<0$，因此
$$x(\mathrm{e}^{\mathrm{e}})=1-\frac{1}{\mathrm{e}}$$
为极小值，也是最小值.`,
      exp: String.raw`求导得驻点 $x(a)$，再对 $a$ 求导求 $x(a)$ 的最小值。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch3-9-q14',
      point: ['第3章 微分中值定理与导数的应用', '条件极值（椭圆上的最值）'],
      type: 'calc',
      score: 6,
      q: String.raw`求椭圆 $x^2-xy+y^2=3$ 上纵坐标最大和最小的点。`,
      ans: String.raw`在椭圆方程两端分别对 $x$ 求导，得
$$2x-y-xy'+2yy'=0,$$
$$y'=\frac{y-2x}{2y-x}.$$
令 $y'=0$，得 $y=2x$. 将 $y=2x$ 代入椭圆方程后得 $x^2=1$，故 $x=\pm1$. 从而得到椭圆上的点 $(1,2),(-1,-2)$. 根据题意即知点 $(1,2),(-1,-2)$ 为椭圆 $x^2-xy+y^2=3$ 上纵坐标最大和最小的点.`,
      exp: String.raw`用隐函数求导或拉格朗日乘数法求驻点，再比较纵坐标大小。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-9-q15',
      point: ['第3章 微分中值定理与导数的应用', '数列的最大项'],
      type: 'calc',
      score: 6,
      q: String.raw`求数列 $\{\sqrt[n]{n}\}$ 的最大项。`,
      ans: String.raw`取函数 $f(x)=x^{\frac{1}{x}}(x>0)$，则
$$f'(x)=x^{\frac{1}{x}-2}(1-\ln x).$$
令 $f'(x)=0$，得驻点 $x=\mathrm{e}$. 当 $0<x<\mathrm{e}$ 时，$f'(x)>0$；当 $\mathrm{e}<x<+\infty$ 时，$f'(x)<0$，因此点 $x=\mathrm{e}$ 为 $f(x)$ 的极大值点. 由于驻点惟一，极大值点也是最大值点且最大值为 $f(\mathrm{e})=\mathrm{e}^{\frac{1}{\mathrm{e}}}$.
由 $1<\sqrt{2}$ 及 $f(x)$ 在 $(\mathrm{e},+\infty)$ 内单调减少，知
$$\sqrt[3]{3}>\sqrt[4]{4}>\cdots>\sqrt[n]{n}>\cdots$$
又 $\max\{\sqrt{2},\sqrt[3]{3}\}=\sqrt[3]{3}$，故数列 $\{\sqrt[n]{n}\}$ 的最大项为 $\sqrt[3]{3}$.`,
      exp: String.raw`考察相邻项之比或函数 $\dfrac{\ln x}{x}$ 的单调性确定最大项。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-9-q16',
      point: ['第3章 微分中值定理与导数的应用', '曲率半径的最小值'],
      type: 'calc',
      score: 6,
      q: String.raw`曲线弧 $y=\sin x$（$0<x<\pi$）上哪一点处的曲率半径最小？求出该点处的曲率半径。`,
      ans: String.raw`$y'=\cos x,y''=-\sin x$，曲线 $y=\sin x\ (0<x<\pi)$ 的曲率为
$$K=\frac{|-\sin x|}{(1+\cos^2 x)^{\frac32}}=\frac{\sin x}{(1+\cos^2 x)^{3/2}},$$
由 $K'=\dfrac{2\cos x(1+\sin^2 x)}{(1+\cos^2 x)^{\frac52}}=0$ 知 $x=\dfrac{\pi}{2}$.
当 $0<x<\dfrac{\pi}{2}$ 时，$K'>0$；当 $\dfrac{\pi}{2}<x<\pi$ 时，$K'<0$. 因此 $x=\dfrac{\pi}{2}$ 为 $K$ 的极大值点. 又驻点惟一，故极大值点也是最大值点，且 $K$ 的最大值为
$$K=\frac{\sin x}{(1+\cos^2 x)^{\frac32}}\bigg|_{x=\frac{\pi}{2}}=1.$$
此时曲率半径 $\rho=1$ 最小，故曲线弧 $y=\sin x\ (0<x<\pi)$ 上点 $x=\dfrac{\pi}{2}$ 处的曲率半径最小且曲率半径为 $\rho=1$.`,
      exp: String.raw`写出曲率半径表达式，求导找极小点并求值。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-9-q17',
      point: ['第3章 微分中值定理与导数的应用', '方程根的唯一性与近似值'],
      type: 'calc',
      score: 6,
      q: String.raw`证明方程 $x^3-5x-2=0$ 只有一个正根，并求此正根的近似值，精确到 $10^{-3}$。`,
      ans: String.raw`取函数 $f(x)=x^3-5x-2,f'(x)=3x^2-5$.
令 $f'(x)=0$ 得驻点 $x=\sqrt{\dfrac{5}{3}}$.
当 $0<x<\sqrt{\dfrac{5}{3}}$ 时，$f'(x)<0$，故 $f(x)$ 在 $\left[0,\sqrt{\dfrac{5}{3}}\right]$ 上单调减少，又
$$f(0)=-2<0,f\left(\sqrt{\frac{5}{3}}\right)=\left(\frac{5}{3}\right)^{\frac32}-5\sqrt{\frac{5}{3}}-2<0.$$
因此方程 $f(x)=0$ 即 $x^3-5x-2=0$ 在 $\left(0,\sqrt{\dfrac{5}{3}}\right)$ 内没有实根.
当 $\sqrt{\dfrac{5}{3}}<x<+\infty$ 时，$f'(x)>0$，故 $f(x)$ 在 $\left[\sqrt{\dfrac{5}{3}},+\infty\right)$ 上单调增加，因此方程 $f(x)=0$ 在 $\left[\sqrt{\dfrac{5}{3}},+\infty\right)$ 上至多有一实根，又 $f(3)=10>0$，由零点定理知至少存在一点 $\xi\in\left(\sqrt{\dfrac{5}{3}},3\right)$，使 $f(\xi)=0$，即方程 $f(x)=0$ 亦即 $x^3-5x-2=0$ 在 $\left(\sqrt{\dfrac{5}{3}},3\right)$ 内至少有一实根，因此方程 $x^3-5x-2=0$ 在 $\left(\sqrt{\dfrac{5}{3}},3\right)$ 内只有一正根.
综上，方程 $x^3-5x-2=0$ 只有一个正根.
现在用二分法来求该方程正根的近似值，由 $f(2)=-4<0$，为了方便起见，取区间 $[2,3]$.
| $n$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ | $11$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $a_n$ | $2$ | $2$ | $2.25$ | $2.375$ | $2.375$ | $2.406$ | $2.406$ | $2.414$ | $2.414$ | $2.414$ | $2.414$ |
| $b_n$ | $3$ | $2.5$ | $2.5$ | $2.5$ | $2.438$ | $2.438$ | $2.422$ | $2.422$ | $2.418$ | $2.416$ | $2.415$ |
| 中点 $x_n$ | $2.5$ | $2.25$ | $2.375$ | $2.438$ | $2.406$ | $2.422$ | $2.414$ | $2.418$ | $2.416$ | $2.415$ | $2.415$ |
| $f(x_n)$ 的符号 | $+$ | $-$ | $-$ | $+$ | $-$ | $+$ | $-$ | $+$ | $+$ | $+$ | $+$ |
故误差不超过 $10^{-3}$ 的正根的近似值为 $\xi=2.415$.`,
      exp: String.raw`用单调性证唯一正根，再用切线法或二分法求近似值。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-9-q18',
      point: ['第3章 微分中值定理与导数的应用', '二阶导数的极限表示'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f''(x_0)$ 存在，证明：
$$\lim\limits_{h\to0}\frac{f(x_0+h)+f(x_0-h)-2f(x_0)}{h^2}=f''(x_0).$$`,
      ans: String.raw`$$\begin{aligned}
\lim_{h\to0}\frac{f(x_0+h)+f(x_0-h)-2f(x_0)}{h^2}
&=\lim_{h\to0}\frac{f'(x_0+h)-f'(x_0-h)}{2h}\\
&=\frac{1}{2}\lim_{h\to0}\left[\frac{f'(x_0+h)-f'(x_0)}{h}+\frac{f'(x_0-h)-f'(x_0)}{-h}\right]\\
&=\frac{1}{2}\left[f''(x_0)+f''(x_0)\right]\\
&=f''(x_0).
\end{aligned}$$`,
      exp: String.raw`用二阶导数定义或洛必达法则对 $h$ 求极限两次。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch3-9-q19',
      point: ['第3章 微分中值定理与导数的应用', '凸函数的定义证明'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x)$ 在 $(a,b)$ 内二阶可导，且 $f''(x)\geqslant0$。证明对于 $(a,b)$ 内任意两点 $x_1$、$x_2$ 及 $0\leqslant t\leqslant1$，有
$$f[(1-t)x_1+tx_2]\leqslant(1-t)f(x_1)+tf(x_2).$$`,
      ans: String.raw`由 $x_1,x_2\in(a,b)$ 知 $x_0=(1-t)x_1+tx_2\in(a,b)$，利用泰勒公式有
$f(x_1)=f(x_0)+f'(x_0)(x_1-x_0)+\dfrac{1}{2!}f''(\xi_1)(x_1-x_0)^2,\xi_1$ 介于 $x_1$ 与 $x_0$ 之间；
$f(x_2)=f(x_0)+f'(x_0)(x_2-x_0)+\dfrac{1}{2!}f''(\xi_2)(x_2-x_0)^2,\xi_2$ 介于 $x_2$ 与 $x_0$ 之间.
由 $f''(x)\geqslant0$ 知 $f''(\xi_1)\geqslant0,f''(\xi_2)\geqslant0$，故
$f(x_1)\geqslant f(x_0)+f'(x_0)(x_1-x_0)$ 及 $f(x_2)\geqslant f(x_0)+f'(x_0)(x_2-x_0)$，
因此，
$$\begin{aligned}
(1-t)f(x_1)+tf(x_2)
&\geqslant(1-t)f(x_0)+tf(x_0)+f'(x_0)\left[(1-t)(x_1-x_0)+t(x_2-x_0)\right]\\
&=f(x_0)+f'(x_0)\left[(1-t)x_1+tx_2-x_0\right]=f(x_0),
\end{aligned}$$
即 $f[(1-t)x_1+tx_2]\leqslant(1-t)f(x_1)+tf(x_2)$.`,
      exp: String.raw`令 $x_0=(1-t)x_1+tx_2$，用二阶泰勒公式或拉格朗日中值定理估计。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch3-9-q20',
      point: ['第3章 微分中值定理与导数的应用', '确定常数使给定阶无穷小'],
      type: 'calc',
      score: 8,
      q: String.raw`试确定常数 $a$ 和 $b$，使 $f(x)=x-(a+b\cos x)\sin x$ 为当 $x\to0$ 时关于 $x$ 的 5 阶无穷小。`,
      ans: String.raw`利用泰勒公式
$$\begin{aligned}
f(x)&=x-a\sin x-\frac{b}{2}\sin 2x\\
&=x-a\left[x-\frac{x^3}{3!}+\frac{x^5}{5!}+o(x^5)\right]-\frac{b}{2}\left[2x-\frac{(2x)^3}{3!}+\frac{(2x)^5}{5!}+o(x^5)\right]\\
&=(1-a-b)x+\left(\frac{a}{6}+\frac{2b}{3}\right)x^3-\left(\frac{a}{120}+\frac{2b}{15}\right)x^5+o(x^5).
\end{aligned}$$
按题意，应有
$$\begin{cases}
1-a-b=0,\\
\dfrac{a}{6}+\dfrac{2b}{3}=0,\\
\dfrac{a}{120}+\dfrac{2b}{15}\neq0,
\end{cases}$$
得 $a=\dfrac{4}{3},b=-\dfrac{1}{3}$. 因此，当 $a=\dfrac{4}{3},b=-\dfrac{1}{3}$ 时，$f(x)=x-(a+b\cos x)\sin x$ 是 $x\to0$ 时关于 $x$ 的 5 阶无穷小.`,
      exp: String.raw`将函数展开到 $x^5$ 项（或多次用洛必达），令低阶项系数为零解 $a,b$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    }
  ]
};
