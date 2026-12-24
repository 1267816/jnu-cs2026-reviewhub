/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch3-5',
  name: '习题3-5 函数的极值与最大值最小值',
  questions: [
    {
      id: 'o-ch3-5-q1',
      src: 'ch3-5-q1',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 2,
      q: String.raw`函数 $y=2x^3-6x^2-18x+7$ 的极大值为______。`,
      opts: [String.raw`$-1$`, String.raw`$17$`, String.raw`$12$`, String.raw`$20$`],
      ans: 'B',
      exp: String.raw`求导找驻点与不可导点，用一阶导数变号或二阶导数符号判断极值。`,
      rubric: []
    },
    {
      id: 'o-ch3-5-q4-s1',
      src: 'ch3-5-q4',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`设函数 $f(x)$ 在 $x_0$ 处有 $n$ 阶导数，且 $f'(x_0)=f''(x_0)=\cdots=f^{(n-1)}(x_0)=0,f^{(n)}(x_0)\neq0$，证明：
当 $n$ 为奇数时，$f(x)$ 在 $x_0$ 处不取得极值
______`,
      ans: String.raw`当 $n$ 为奇数时，$(x-x_0)^n$ 在 $x_0$ 两侧异号，所以 $\dfrac{f^{(n)}(x_0)}{n!}(x-x_0)^n$ 在 $x_0$ 两侧异号，从而 $f(x)-f(x_0)$ 在 $x_0$ 两侧异号，故 $f(x)$ 在 $x_0$ 处不取得极值.`,
      exp: String.raw`用带佩亚诺余项的泰勒公式展开 $f(x)-f(x_0)$，由最低阶非零导数的阶数与符号判断。`,
      rubric: []
    },
    {
      id: 'o-ch3-5-q4-s2',
      src: 'ch3-5-q4',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 5,
      q: String.raw`设函数 $f(x)$ 在 $x_0$ 处有 $n$ 阶导数，且 $f'(x_0)=f''(x_0)=\cdots=f^{(n-1)}(x_0)=0,f^{(n)}(x_0)\neq0$，证明：
当 $n$ 为偶数时，$f(x)$ 在 $x_0$ 处取得极值，且当 $f^{(n)}(x_0)<0$ 时，$f(x_0)$ 为极大值，当 $f^{(n)}(x_0)>0$ 时，$f(x_0)$ 为极小值
（　）`,
      opts: [String.raw`$[-1,3]$`, String.raw`$\left[\dfrac{1}{2},1\right]$`, String.raw`$f(x_0)$`, String.raw`$\mathrm{e}^x>x\cdot\mathrm{e}$`],
      ans: 'C',
      exp: String.raw`用带佩亚诺余项的泰勒公式展开 $f(x)-f(x_0)$，由最低阶非零导数的阶数与符号判断。`,
      rubric: []
    },
    {
      id: 'o-ch3-5-q6-s1',
      src: 'ch3-5-q6',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列函数的最大值、最小值：
$y=2x^3-3x^2,-1\leqslant x\leqslant4$
______`,
      ans: String.raw`函数在 $[-1,4]$ 上可导，且 $y'=6x^2-6x=6x(x-1)$.
令 $y'=0$，得驻点 $x_1=0,x_2=1$. 比较 $y|_{x=-1}=-5,y|_{x=0}=0,y|_{x=1}=-1$，$y|_{x=4}=80$，得函数的最大值为 $y|_{x=4}=80$，最小值为 $y|_{x=-1}=-5$.`,
      exp: String.raw`求导找驻点及不可导点，算各点函数值与端点值并比较。`,
      rubric: []
    },
    {
      id: 'o-ch3-5-q6-s2',
      src: 'ch3-5-q6',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 3,
      q: String.raw`求下列函数的最大值、最小值：
$y=x^4-8x^2+2,-1\leqslant x\leqslant3$
（　）`,
      opts: [String.raw`$y|_{x=2}=-14$`, String.raw`$\left[\dfrac{1}{2},+\infty\right)$`, String.raw`$y|_{x=-1}=-5$`, String.raw`$(-\infty,+\infty)$`],
      ans: 'A',
      exp: String.raw`求导找驻点及不可导点，算各点函数值与端点值并比较。`,
      rubric: []
    },
    {
      id: 'o-ch3-5-q6-s3',
      src: 'ch3-5-q6',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列函数的最大值、最小值：
$y=x+\sqrt{1-x},-5\leqslant x\leqslant1$.
______`,
      ans: String.raw`函数在 $[-5,1)$ 上可导，且 $y'=1-\dfrac{1}{2\sqrt{1-x}}=\dfrac{2\sqrt{1-x}-1}{2\sqrt{1-x}}$.
令 $y'=0$，得驻点 $x=\dfrac{3}{4}$. 比较 $y|_{x=-5}=-5+\sqrt6,y|_{x=\frac{3}{4}}=\dfrac{5}{4},y|_{x=1}=1$，得函数的最大值为 $y|_{x=\frac{3}{4}}=\dfrac{5}{4}$，最小值为 $y|_{x=-5}=\sqrt6-5$.`,
      exp: String.raw`求导找驻点及不可导点，算各点函数值与端点值并比较。`,
      rubric: []
    },
    {
      id: 'o-ch3-5-q7',
      src: 'ch3-5-q7',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 2,
      q: String.raw`函数 $y=2x^3-6x^2-18x-7\ (1\leqslant x\leqslant4)$ 在 $[1,4]$ 上的最大值为______。`,
      opts: [String.raw`$\dfrac{1}{2}$`, String.raw`$\dfrac{3}{4}$`, String.raw`$-29$`, String.raw`$\dfrac{5}{4}$`],
      ans: 'C',
      exp: String.raw`求导找驻点及不可导点，算各点函数值与端点值并比较。`,
      rubric: []
    },
    {
      id: 'o-ch3-5-q18',
      src: 'ch3-5-q18',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 2,
      q: String.raw`制作一个背包的成本为 $40$ 元，售出价为 $x$ 元时售出数 $n=\dfrac{a}{x-40}+b(80-x)$（$a,b>0$），带来最大利润的售出价为______元。`,
      opts: [String.raw`$-1$`, String.raw`$12$`, String.raw`$17$`, String.raw`$60$`],
      ans: 'D',
      exp: String.raw`写出收入或利润函数，求导找驻点并判断最值。`,
      rubric: []
    }
  ]
};
