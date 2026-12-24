/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch1-1',
  name: '习题一 行列式',
  questions: [
    {
      id: 'o-ch1-1-q1',
      src: 'ch1-1-q1',
      point: ['第1章 行列式', '行列式计算'],
      type: 'fill',
      score: 2,
      q: String.raw`利用对角线法则计算三阶行列式 $\begin{vmatrix}2&0&1\\1&-4&-1\\-1&8&3\end{vmatrix}=$______。`,
      ans: String.raw`$-4$`,
      exp: String.raw`三阶行列式的对角线法则：$a_{11}a_{22}a_{33}+a_{12}a_{23}a_{31}+a_{13}a_{21}a_{32}-a_{13}a_{22}a_{31}-a_{12}a_{21}a_{33}-a_{11}a_{23}a_{32}$。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q2',
      src: 'ch1-1-q2',
      point: ['第1章 行列式', '行列式概念与性质'],
      type: 'fill',
      score: 2,
      q: String.raw`排列 $4\ 1\ 3\ 2$ 的逆序数为______。`,
      ans: String.raw`$4$`,
      exp: String.raw`一个元素的逆序数等于它前面比它大的数的个数，总逆序数为各元素逆序数之和。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q3',
      src: 'ch1-1-q3',
      point: ['第1章 行列式', '行列式概念与性质'],
      type: 'choice',
      score: 3,
      q: String.raw`四阶行列式中含有因子 $a_{11}a_{23}$ 的项是（　）。`,
      opts: [String.raw`$-a_{11}a_{23}a_{32}a_{44}$`, String.raw`$a_{11}a_{23}a_{34}a_{42}$`, String.raw`$-a_{11}a_{23}a_{32}a_{44}$ 与 $a_{11}a_{23}a_{34}a_{42}$`, String.raw`$a_{11}a_{23}a_{32}a_{44}$ 与 $-a_{11}a_{23}a_{34}a_{42}$`],
      ans: 'C',
      exp: String.raw`确定剩余行、列后枚举取法，再用列标排列的逆序数定符号。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q4',
      src: 'ch1-1-q4',
      point: ['第1章 行列式', '行列式计算'],
      type: 'choice',
      score: 2,
      q: String.raw`计算四阶行列式 $\begin{vmatrix}4&1&2&4\\1&2&0&2\\10&5&2&0\\0&1&1&7\end{vmatrix}=$（　）。`,
      opts: [String.raw`$0$`, String.raw`$1$`, String.raw`$-1$`, String.raw`$2$`],
      ans: 'A',
      exp: String.raw`用行（列）变换把行列式化为上三角形或出现成比例的行（列）；提出公因子、交换两行要变号。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q7',
      src: 'ch1-1-q7',
      point: ['第1章 行列式', '行列式概念与性质'],
      type: 'choice',
      score: 2,
      q: String.raw`设 $n$ 阶行列式 $D=\det(a_{ij})$，将其行序与列序同时颠倒得到 $D_3$，则 $D_3$ 与 $D$ 的关系是（　）。`,
      opts: [String.raw`$D_3=D$`, String.raw`$D_3=-D$`, String.raw`$D_3=(-1)^{\frac{n(n-1)}{2}}D$`, String.raw`$D_3=(-1)^{n}D$`],
      ans: 'A',
      exp: String.raw`数清把顺序完全颠倒需要多少次相邻对换；$D^{\mathrm{T}}=D$。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q9',
      src: 'ch1-1-q9',
      point: ['第1章 行列式', '行列式计算'],
      type: 'fill',
      score: 2,
      q: String.raw`设 $D=\begin{vmatrix}3&1&-1&2\\-5&1&3&-4\\2&0&1&-1\\1&-5&3&-3\end{vmatrix}$，其 $(i,j)$ 元的代数余子式记作 $A_{ij}$，则 $A_{31}+3A_{32}-2A_{33}+2A_{34}=$______。`,
      ans: String.raw`$24$`,
      exp: String.raw`按某行展开的逆用：组合系数 $1,3,-2,2$ 替换第 $3$ 行后作行列式，再计算该行列式。`,
      rubric: []
    }
  ]
};
