/* 出法校准映射：参考常见考查角度（定义变体、间断分类、判敛、参数反推、正交条件、行列式项符号等），
   仍以教材课后习题为素材就地改写，保留原id、point、exp，不照搬任何试卷原题。 */
export default {
  gs: {
    'ch2-1-q6': {
      type: 'choice', score: 3,
      q: String.raw`设 $f'(x_0)$ 存在，下列极限中表示 $2f'(x_0)$ 的是（　）。`,
      opts: [
        String.raw`$\lim\limits_{\Delta x\to0}\dfrac{f(x_0-\Delta x)-f(x_0)}{\Delta x}$`,
        String.raw`$\lim\limits_{h\to0}\dfrac{f(x_0+h)-f(x_0)}{h}$`,
        String.raw`$\lim\limits_{h\to0}\dfrac{f(x_0+h)-f(x_0-h)}{h}$`,
        String.raw`$\lim\limits_{x\to0}\dfrac{f(x)}{x}$（其中 $f(0)=0$，$f'(0)$ 存在）`
      ],
      ans: 'C'
    },
    'ch2-1-q16': {
      type: 'choice', score: 3,
      q: String.raw`关于 $y=|\sin x|$ 与 $y=\begin{cases}x^2\sin\dfrac{1}{x},&x\ne0,\\0,&x=0\end{cases}$ 在 $x=0$ 处的连续性与可导性，正确的是（　）。`,
      opts: [
        String.raw`两者都连续且可导`,
        String.raw`前者连续不可导，后者连续且可导`,
        String.raw`前者连续且可导，后者连续不可导`,
        String.raw`两者都连续但都不可导`
      ],
      ans: 'B'
    },
    'ch1-8-q3': {
      type: 'choice', score: 3,
      q: String.raw`函数 $y=\dfrac{x^2-1}{x^2-3x+2}$ 在 $x=1$ 与 $x=2$ 处的间断点类型分别是（　）。`,
      opts: [
        String.raw`可去间断点、可去间断点`,
        String.raw`可去间断点、无穷间断点（第二类）`,
        String.raw`跳跃间断点、可去间断点`,
        String.raw`无穷间断点（第二类）、无穷间断点（第二类）`
      ],
      ans: 'B'
    },
    'ch1-8-q4': {
      type: 'choice', score: 3,
      q: String.raw`设 $f(x)=\lim\limits_{n\to\infty}\dfrac{1-x^{2n}}{1+x^{2n}}x$，则 $f(x)$ 的间断点是（　）。`,
      opts: [
        String.raw`$x=\pm1$，均为可去间断点`,
        String.raw`$x=\pm1$，均为跳跃间断点`,
        String.raw`$x=1$ 为跳跃间断点，$x=-1$ 为可去间断点`,
        String.raw`无间断点，在 $(-\infty,+\infty)$ 内连续`
      ],
      ans: 'B'
    },
    'ch5-4-q2': {
      type: 'fill', score: 2,
      q: String.raw`反常积分 $\displaystyle\int_2^{+\infty}\frac{\mathrm{d}x}{x(\ln x)^k}$ 收敛的充要条件是______。`,
      ans: String.raw`$k>1$`,
      exp: String.raw`令 $u=\ln x$，化为 $\displaystyle\int_{\ln 2}^{+\infty}\frac{\mathrm{d}u}{u^k}$，由 $p$ 积分判敛得 $k>1$。`
    },
    'ch2-1-q17': {
      type: 'choice', score: 3,
      q: String.raw`设 $f(x)=\begin{cases}x^2,&x\leqslant1,\\ax+b,&x>1.\end{cases}$ 若 $f(x)$ 在 $x=1$ 处连续且可导，则 $(a,b)=$（　）。`,
      opts: [String.raw`$(2,-1)$`, String.raw`$(1,0)$`, String.raw`$(2,1)$`, String.raw`$(-2,1)$`],
      ans: 'A'
    }
  },
  xd: {
    'ch1-1-q3': {
      type: 'choice', score: 3,
      q: String.raw`四阶行列式中含有因子 $a_{11}a_{23}$ 的项是（　）。`,
      opts: [
        String.raw`$-a_{11}a_{23}a_{32}a_{44}$`,
        String.raw`$a_{11}a_{23}a_{34}a_{42}$`,
        String.raw`$-a_{11}a_{23}a_{32}a_{44}$ 与 $a_{11}a_{23}a_{34}a_{42}$`,
        String.raw`$a_{11}a_{23}a_{32}a_{44}$ 与 $-a_{11}a_{23}a_{34}a_{42}$`
      ],
      ans: 'C'
    },
    'ch5-1-q1': {
      type: 'fill', score: 2,
      q: String.raw`设 $\boldsymbol{a}=(1,0,-2)^{\mathrm{T}},\ \boldsymbol{b}=(-4,2,3)^{\mathrm{T}}$，$\boldsymbol{c}$ 与 $\boldsymbol{a}$ 正交且 $\boldsymbol{b}=\lambda\boldsymbol{a}+\boldsymbol{c}$，则 $\lambda=$______。`,
      ans: String.raw`$-2$`,
      exp: String.raw`以 $\boldsymbol{a}^{\mathrm{T}}$ 左乘 $\boldsymbol{b}=\lambda\boldsymbol{a}+\boldsymbol{c}$，由 $\boldsymbol{a}^{\mathrm{T}}\boldsymbol{c}=0$ 得 $\lambda=\dfrac{\boldsymbol{a}^{\mathrm{T}}\boldsymbol{b}}{\boldsymbol{a}^{\mathrm{T}}\boldsymbol{a}}=-2$。`
    },
    'ch2-1-q8': {
      type: 'choice', score: 3,
      q: String.raw`设 $A,B$ 均为 $n$ 阶矩阵，且 $A$ 为对称矩阵，则 $B^{\mathrm{T}}AB$ 必为（　）。`,
      opts: [
        String.raw`对称矩阵`,
        String.raw`反对称矩阵`,
        String.raw`可逆矩阵`,
        String.raw`与 $A$ 相似的矩阵`
      ],
      ans: 'A',
      exp: String.raw`验证转置等于自身：$(B^{\mathrm{T}}AB)^{\mathrm{T}}=B^{\mathrm{T}}A^{\mathrm{T}}B=B^{\mathrm{T}}AB$；$B$ 不必对称也不必可逆。`
    }
  }
};
