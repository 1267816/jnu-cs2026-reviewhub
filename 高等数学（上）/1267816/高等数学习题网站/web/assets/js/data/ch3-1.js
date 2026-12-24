/* 高等数学第3章 习题3-1 微分中值定理（15题）。 */
export default {
  id: 'ch3-1',
  name: '习题3-1 微分中值定理',
  questions: [
    {
      id: 'ch3-1-q1',
      point: ['第3章 微分中值定理与导数的应用', '中值定理的验证'],
      type: 'calc',
      score: 8,
      q: String.raw`验证罗尔定理对函数 $y=\ln\sin x$ 在区间 $\left[\dfrac{\pi}{6},\dfrac{5\pi}{6}\right]$ 上的正确性。`,
      ans: String.raw`函数 $f(x)=\ln\sin x$ 在 $\left[\dfrac{\pi}{6},\dfrac{5\pi}{6}\right]$ 上连续，在 $\left(\dfrac{\pi}{6},\dfrac{5\pi}{6}\right)$ 内可导，又
$$f\left(\frac{\pi}{6}\right)=\ln\sin\frac{\pi}{6}=\ln\frac{1}{2},\quad f\left(\frac{5\pi}{6}\right)=\ln\sin\frac{5\pi}{6}=\ln\frac{1}{2},$$
即 $f\left(\dfrac{\pi}{6}\right)=f\left(\dfrac{5\pi}{6}\right)$，故 $f(x)$ 在 $\left[\dfrac{\pi}{6},\dfrac{5\pi}{6}\right]$ 上满足罗尔定理条件，由罗尔定理知至少存在一点 $\xi\in\left(\dfrac{\pi}{6},\dfrac{5\pi}{6}\right)$，使 $f'(\xi)=0$. 又 $f'(x)=\dfrac{\cos x}{\sin x}=\cot x$，令 $f'(x)=0$ 得 $x=n\pi+\dfrac{\pi}{2}$ $(n=0,\pm1,\pm2,\cdots)$. 取 $n=0$，得 $\xi=\dfrac{\pi}{2}\in\left(\dfrac{\pi}{6},\dfrac{5\pi}{6}\right)$. 因此罗尔定理对函数 $y=\ln\sin x$ 在区间 $\left[\dfrac{\pi}{6},\dfrac{5\pi}{6}\right]$ 上是正确的.`,
      exp: String.raw`分别验证连续、可导与端点值条件，再按定理结论求出对应的点。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch3-1-q2',
      point: ['第3章 微分中值定理与导数的应用', '中值定理的验证'],
      type: 'calc',
      score: 6,
      q: String.raw`验证拉格朗日中值定理对函数 $y=4x^3-5x^2+x-2$ 在区间 $[0,1]$ 上的正确性。`,
      ans: String.raw`函数 $f(x)=4x^3-5x^2+x-2$ 在区间 $[0,1]$ 上连续，在 $(0,1)$ 内可导，故 $f(x)$ 在 $[0,1]$ 上满足拉格朗日中值定理条件，从而至少存在一点 $\xi\in(0,1)$，使
$$f'(\xi)=\frac{f(1)-f(0)}{1-0}=\frac{-2-(-2)}{1}=0.$$
又，由 $f'(\xi)=12\xi^2-10\xi+1=0$ 可知 $\xi=\dfrac{5\pm\sqrt{13}}{12}\in(0,1)$，因此拉格朗日中值定理对函数 $y=4x^3-5x^2+x-2$ 在区间 $[0,1]$ 上是正确的.`,
      exp: String.raw`分别验证连续、可导与端点值条件，再按定理结论求出对应的点。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-1-q3',
      point: ['第3章 微分中值定理与导数的应用', '中值定理的验证'],
      type: 'calc',
      score: 8,
      q: String.raw`对函数 $f(x)=\sin x$ 及 $F(x)=x+\cos x$ 在区间 $\left[0,\dfrac{\pi}{2}\right]$ 上验证柯西中值定理的正确性。`,
      ans: String.raw`函数 $f(x)=\sin x,F(x)=x+\cos x$ 在区间 $\left[0,\dfrac{\pi}{2}\right]$ 上连续，在 $\left(0,\dfrac{\pi}{2}\right)$ 内可导，且在 $\left(0,\dfrac{\pi}{2}\right)$ 内，$F'(x)=1-\sin x\neq0$，故 $f(x),F(x)$ 满足柯西中值定理条件，从而至少存在一点 $\xi\in\left(0,\dfrac{\pi}{2}\right)$，使
$$\frac{f\left(\dfrac{\pi}{2}\right)-f(0)}{F\left(\dfrac{\pi}{2}\right)-F(0)}=\frac{f'(\xi)}{F'(\xi)}.$$
由
$$\frac{1-0}{\dfrac{\pi}{2}-1}=\frac{\cos\xi}{1-\sin\xi},$$
即 $\dfrac{\cos\dfrac{\xi}{2}+\sin\dfrac{\xi}{2}}{\cos\dfrac{\xi}{2}-\sin\dfrac{\xi}{2}}=\dfrac{2}{\pi-2}$，可得 $\tan\dfrac{\xi}{2}=\dfrac{4-\pi}{\pi}$. 所以，$\xi=2n\pi+2\arctan\dfrac{4-\pi}{\pi}$. 由题设，取 $n=0$，得 $\xi_0=2\arctan\dfrac{4-\pi}{\pi}$. 因 $0<\dfrac{4-\pi}{\pi}<1$，故 $\xi_0=2\arctan\left(\dfrac{4-\pi}{\pi}\right)\in\left(0,\dfrac{\pi}{2}\right)$. 因此，柯西中值定理对 $f(x)=\sin x,F(x)=x+\cos x$ 在区间 $\left[0,\dfrac{\pi}{2}\right]$ 上是正确的.`,
      exp: String.raw`分别验证连续、可导与端点值条件，再按定理结论求出对应的点。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch3-1-q4',
      point: ['第3章 微分中值定理与导数的应用', '拉格朗日中值定理的中点'],
      type: 'calc',
      score: 6,
      q: String.raw`试证明对函数 $y=px^2+qx+r$ 应用拉格朗日中值定理时所求得的点 $\xi$ 总是位于区间的正中间。`,
      ans: String.raw`任取数值 $a,b$，不妨设 $a<b$，函数 $f(x)=px^2+qx+r$ 在区间 $[a,b]$ 上连续，在 $(a,b)$ 内可导，故由拉格朗日中值定理知至少存在一点 $\xi\in(a,b)$，使
$$f(b)-f(a)=f'(\xi)(b-a),$$
即 $pb^2+qb+r-pa^2-qa-r=(2p\xi+q)(b-a)$. 经整理得 $\xi=\dfrac{a+b}{2}$，即所求得的 $\xi$ 总是位于区间的正中间.`,
      exp: String.raw`对二次函数求导代入拉格朗日中值公式解出 $\xi$，验证为区间中点。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-1-q5',
      point: ['第3章 微分中值定理与导数的应用', '罗尔定理与导函数零点个数'],
      type: 'calc',
      score: 8,
      q: String.raw`不用求出函数 $f(x)=(x-1)(x-2)(x-3)(x-4)$ 的导数，说明方程 $f'(x)=0$ 有几个实根，并指出它们所在的区间。`,
      ans: String.raw`函数 $f(x)$ 分别在 $[1,2],[2,3],[3,4]$ 上连续，分别在 $(1,2),(2,3),(3,4)$ 内可导，且 $f(1)=f(2)=f(3)=f(4)=0$. 由罗尔定理知至少存在 $\xi_1\in(1,2),\xi_2\in(2,3)$，$\xi_3\in(3,4)$，使
$$f'(\xi_1)=f'(\xi_2)=f'(\xi_3)=0.$$
即方程 $f'(x)=0$ 至少有三个实根，又方程 $f'(x)=0$ 为三次方程，故它至多有三个实根，因此方程 $f'(x)=0$ 有且仅有三个实根，它们分别位于区间 $(1,2),(2,3),(3,4)$ 内.`,
      exp: String.raw`多项式有四个实根，在相邻根之间用罗尔定理得导函数至少三个零点，再由次数确定恰有三个。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch3-1-q6',
      point: ['第3章 微分中值定理与导数的应用', '用导数证明恒等式'],
      type: 'calc',
      score: 8,
      q: String.raw`证明恒等式：$\arcsin x+\arccos x=\dfrac{\pi}{2}$（$-1\leqslant x\leqslant1$）。`,
      ans: String.raw`取函数 $f(x)=\arcsin x+\arccos x,x\in[-1,1]$. 因
$$f'(x)=\frac{1}{\sqrt{1-x^2}}-\frac{1}{\sqrt{1-x^2}}\equiv0,$$
故 $f(x)=C$. 取 $x=0$，得 $f(0)=C=\dfrac{\pi}{2}$. 因此
$$\arcsin x+\arccos x=\frac{\pi}{2},\quad x\in[-1,1].$$`,
      exp: String.raw`设 $f(x)=\arcsin x+\arccos x$，求导得 $0$，再取一点定常数。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch3-1-q7',
      point: ['第3章 微分中值定理与导数的应用', '罗尔定理证明导函数方程有根'],
      type: 'calc',
      score: 8,
      q: String.raw`若方程 $a_0x^n+a_1x^{n-1}+\cdots+a_{n-1}x=0$ 有一个正根 $x=x_0$，证明方程 $a_0nx^{n-1}+a_1(n-1)x^{n-2}+\cdots+a_{n-1}=0$ 必有一个小于 $x_0$ 的正根。`,
      ans: String.raw`取函数 $f(x)=a_0x^n+a_1x^{n-1}+\cdots+a_{n-1}x$. $f(x)$ 在 $[0,x_0]$ 上连续，在 $(0,x_0)$ 内可导，且 $f(0)=f(x_0)=0$，由罗尔定理知至少存在一点 $\xi\in(0,x_0)$，使 $f'(\xi)=0$，即方程 $a_0nx^{n-1}+a_1(n-1)x^{n-2}+\cdots+a_{n-1}=0$ 必有一个小于 $x_0$ 的正根.`,
      exp: String.raw`对 $f(x)=a_0x^n+\cdots+a_{n-1}x$ 在 $[0,x_0]$ 上用罗尔定理。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch3-1-q8',
      point: ['第3章 微分中值定理与导数的应用', '二阶导数的零点（两次罗尔定理）'],
      type: 'calc',
      score: 8,
      q: String.raw`若函数 $f(x)$ 在 $(a,b)$ 内具有二阶导数，且 $f(x_1)=f(x_2)=f(x_3)$，其中 $a<x_1<x_2<x_3<b$，证明：在 $(x_1,x_3)$ 内至少有一点 $\xi$，使得 $f''(\xi)=0$。`,
      ans: String.raw`根据题意知函数 $f(x)$ 在 $[x_1,x_2],[x_2,x_3]$ 上连续，在 $(x_1,x_2),(x_2,x_3)$ 内可导且 $f(x_1)=f(x_2)=f(x_3)$，故由罗尔定理知至少存在点 $\xi_1\in(x_1,x_2),\xi_2\in(x_2,x_3)$，使
$$f'(\xi_1)=f'(\xi_2)=0.$$
又 $f'(x)$ 在 $[\xi_1,\xi_2]$ 上连续，在 $(\xi_1,\xi_2)$ 内可导，故由罗尔定理知至少存在点 $\xi\in(\xi_1,\xi_2)\subset(x_1,x_3)$ 使 $f''(\xi)=0$.`,
      exp: String.raw`由 $f(x_1)=f(x_2)=f(x_3)$ 在相邻区间两次用罗尔定理。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch3-1-q9',
      point: ['第3章 微分中值定理与导数的应用', '用拉格朗日中值定理证明不等式'],
      type: 'calc',
      score: 6,
      q: String.raw`设 $a>b>0,n>1$，证明：
$$nb^{n-1}(a-b)<a^n-b^n<na^{n-1}(a-b).$$`,
      ans: String.raw`取函数 $f(x)=x^n,f(x)$ 在 $[b,a]$ 上连续，在 $(b,a)$ 内可导，由拉格朗日中值定理知，至少存在一点 $\xi\in(b,a)$，使
$$f(a)-f(b)=f'(\xi)(a-b),$$
即 $a^n-b^n=n\xi^{n-1}(a-b)$. 又 $0<b<\xi<a,n>1$，故
$$0<b^{n-1}<\xi^{n-1}<a^{n-1}.$$
因此
$$nb^{n-1}(a-b)<n\xi^{n-1}(a-b)<na^{n-1}(a-b),$$
即 $nb^{n-1}(a-b)<a^n-b^n<na^{n-1}(a-b)$.`,
      exp: String.raw`对 $x^n$ 或 $\ln x$ 在区间 $[b,a]$ 上用拉格朗日中值定理，再按 $\xi$ 的范围放缩。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-1-q10',
      point: ['第3章 微分中值定理与导数的应用', '用拉格朗日中值定理证明不等式'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $a>b>0$，证明：
$$\frac{a-b}{a}<\ln\frac{a}{b}<\frac{a-b}{b}.$$`,
      ans: String.raw`取函数 $f(x)=\ln x,f(x)$ 在 $[b,a]$ 上连续，在 $(b,a)$ 内可导，由拉格朗日中值定理知，至少存在一点 $\xi\in(b,a)$，使
$$f(a)-f(b)=f'(\xi)(a-b),$$
即 $\ln a-\ln b=\dfrac{1}{\xi}(a-b)$. 又 $0<b<\xi<a$，故 $0<\dfrac{1}{a}<\dfrac{1}{\xi}<\dfrac{1}{b}$，因此
$$\frac{a-b}{a}<\frac{a-b}{\xi}<\frac{a-b}{b},$$
即 $\dfrac{a-b}{a}<\ln\dfrac{a}{b}<\dfrac{a-b}{b}$.`,
      exp: String.raw`对 $x^n$ 或 $\ln x$ 在区间 $[b,a]$ 上用拉格朗日中值定理，再按 $\xi$ 的范围放缩。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch3-1-q11',
      point: ['第3章 微分中值定理与导数的应用', '绝对值与指数不等式'],
      type: 'calc',
      score: 10,
      q: String.raw`证明下列不等式：
(1) $|\arctan a-\arctan b|\leqslant|a-b|$；
(2) 当 $x>1$ 时，$\mathrm{e}^x>\mathrm{e}x$。`,
      ans: String.raw`(1) 当 $a=b$ 时，显然成立. 当 $a\neq b$ 时，取函数 $f(x)=\arctan x,f(x)$ 在 $[a,b]$ 或 $[b,a]$ 上连续，在 $(a,b)$ 或 $(b,a)$ 内可导，由拉格朗日中值定理知，至少存在一点 $\xi\in(a,b)$ 或 $(b,a)$，使
$$f(a)-f(b)=f'(\xi)(a-b),$$
即 $\arctan a-\arctan b=\dfrac{1}{1+\xi^2}(a-b)$，故
$$|\arctan a-\arctan b|=\frac{1}{1+\xi^2}|a-b|\leqslant|a-b|.$$
(2) 取函数 $f(t)=\mathrm{e}^t,f(t)$ 在 $[1,x]$ 上连续，在 $(1,x)$ 内可导. 由拉格朗日中值定理知，至少存在一点 $\xi\in(1,x)$，使
$$f(x)-f(1)=f'(\xi)(x-1),$$
即 $\mathrm{e}^x-\mathrm{e}=\mathrm{e}^{\xi}(x-1)$. 又，$1<\xi<x$，故 $\mathrm{e}^{\xi}>\mathrm{e}$，因此
$$\mathrm{e}^x-\mathrm{e}>\mathrm{e}(x-1),$$
即 $\mathrm{e}^x>x\cdot\mathrm{e}$.`,
      exp: String.raw`分别对 $\sin x$、$e^x$ 用拉格朗日中值定理并放缩。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch3-1-q12',
      point: ['第3章 微分中值定理与导数的应用', '方程根的唯一性'],
      type: 'calc',
      score: 6,
      q: String.raw`证明方程 $x^5+x-1=0$ 只有一个正根。`,
      ans: String.raw`取函数 $f(x)=x^5+x-1,f(x)$ 在 $[0,1]$ 上连续，
$$f(0)=-1<0,\quad f(1)=1>0,$$
由零点定理知，至少存在点 $x_1\in(0,1)$，使 $f(x_1)=0$，即方程 $x^5+x-1=0$ 在 $(0,1)$ 内至少有一个正根.
若方程 $x^5+x-1=0$ 还有一个正根 $x_2$，即 $f(x_2)=0$，则由 $f(x)=x^5+x-1$ 在 $[x_1,x_2]$（或 $[x_2,x_1]$）上连续，在 $(x_1,x_2)$（或 $(x_2,x_1)$）内可导，知 $f(x)$ 满足罗尔定理条件，故至少存在点 $\xi\in(x_1,x_2)$（或 $(x_2,x_1)$），使
$$f'(\xi)=0.$$
但 $f'(\xi)=5\xi^4+1>0$，矛盾. 因此方程 $x^5+x-1=0$ 只有一个正根.`,
      exp: String.raw`用单调性证明至多一个正根，用介值定理证明至少一个。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-1-q13',
      point: ['第3章 微分中值定理与导数的应用', '柯西中值定理证明行列式等式'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $f(x),g(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，证明在 $(a,b)$ 内有一点 $\xi$，使
$$\begin{vmatrix}f(a)&f(b)\\g(a)&g(b)\end{vmatrix}=(b-a)\begin{vmatrix}f(a)&f'(\xi)\\g(a)&g'(\xi)\end{vmatrix}.$$`,
      ans: String.raw`取函数 $F(x)=\begin{vmatrix}f(a)&f(x)\\g(a)&g(x)\end{vmatrix}$，由 $f(x),g(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导知 $F(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，由拉格朗日中值定理知，至少存在一点 $\xi\in(a,b)$，使 $F(b)-F(a)=F'(\xi)(b-a)$. 即
$$F(b)=\begin{vmatrix}f(a)&f(b)\\g(a)&g(b)\end{vmatrix},\quad F(a)=\begin{vmatrix}f(a)&f(a)\\g(a)&g(a)\end{vmatrix}=0,$$
$$F'(x)=\begin{vmatrix}0&f(x)\\0&g(x)\end{vmatrix}+\begin{vmatrix}f(a)&f'(x)\\g(a)&g'(x)\end{vmatrix}=\begin{vmatrix}f(a)&f'(x)\\g(a)&g'(x)\end{vmatrix},$$
故
$$\begin{vmatrix}f(a)&f(b)\\g(a)&g(b)\end{vmatrix}=\begin{vmatrix}f(a)&f'(\xi)\\g(a)&g'(\xi)\end{vmatrix}(b-a).$$`,
      exp: String.raw`对 $f,g$ 在 $[a,b]$ 上用柯西中值定理，整理成行列式形式。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch3-1-q14',
      point: ['第3章 微分中值定理与导数的应用', '由导数等于自身与初值确定函数'],
      type: 'calc',
      score: 8,
      q: String.raw`证明：若函数 $f(x)$ 在 $(-\infty,+\infty)$ 内满足关系式 $f'(x)=f(x)$，且 $f(0)=1$，则 $f(x)=\mathrm{e}^x$。`,
      ans: String.raw`取函数 $F(x)=\dfrac{f(x)}{\mathrm{e}^x}$，因
$$F'(x)=\frac{f'(x)\mathrm{e}^x-f(x)\mathrm{e}^x}{\mathrm{e}^{2x}}=\frac{f'(x)-f(x)}{\mathrm{e}^x}=0,$$
故 $F(x)=C$. 又 $F(0)=C=f(0)=1$，因此 $F(x)=1$，即 $\dfrac{f(x)}{\mathrm{e}^x}=1$，故 $f(x)=\mathrm{e}^x$.`,
      exp: String.raw`构造 $F(x)=f(x)e^{-x}$，求导得 $F'=0$，再由 $F(0)=1$ 得 $F\equiv1$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch3-1-q15',
      point: ['第3章 微分中值定理与导数的应用', '柯西中值定理与高阶导数'],
      type: 'calc',
      score: 8,
      q: String.raw`设函数 $y=f(x)$ 在 $x=0$ 的某邻域内具有 $n$ 阶导数，且 $f(0)=f'(0)=\cdots=f^{(n-1)}(0)=0$，试用柯西中值定理证明：
$$\frac{f(x)}{x^n}=\frac{f^{(n)}(\theta x)}{n!}\quad(0<\theta<1).$$`,
      ans: String.raw`已知 $f(x)$ 在 $x=0$ 的某邻域内具有 $n$ 阶导数，在该邻域内任取点 $x$，由柯西中值定理得
$$\frac{f(x)}{x^n}=\frac{f(x)-f(0)}{x^n-0^n}=\frac{f'(\xi_1)}{n\xi_1^{n-1}},$$
其中 $\xi_1$ 介于 $0,x$ 之间. 又
$$\frac{f'(\xi_1)}{n\xi_1^{n-1}}=\frac{f'(\xi_1)-f'(0)}{n(\xi_1^{n-1}-0^{n-1})}=\frac{f''(\xi_2)}{n(n-1)\xi_2^{n-2}},$$
其中 $\xi_2$ 介于 $0,\xi_1$ 之间. 依此类推，得
$$\frac{f^{(n-1)}(\xi_{n-1})}{n!\xi_{n-1}}=\frac{f^{(n-1)}(\xi_{n-1})-f^{(n-1)}(0)}{n!(\xi_{n-1}-0)}=\frac{f^{(n)}(\xi_n)}{n!},$$
其中 $\xi_n$ 介于 $0,\xi_{n-1}$ 之间，记 $\xi_n=\theta x(0<\theta<1)$，因此
$$\frac{f(x)}{x^n}=\frac{f^{(n)}(\xi_n)}{n!}=\frac{f^{(n)}(\theta x)}{n!}\quad(0<\theta<1).$$`,
      exp: String.raw`对 $f(x)$ 与 $x^n$ 在 $[0,x]$ 上用柯西中值定理，注意高阶导数条件。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    }
  ]
};
