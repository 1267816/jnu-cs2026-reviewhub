/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch2-1',
  name: '习题二 矩阵及其运算',
  questions: [
    {
      id: 'o-ch2-1-q1',
      src: 'ch2-1-q1',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'fill',
      score: 2,
      q: String.raw`计算乘积 $(1,2,3)\begin{pmatrix}3\\2\\1\end{pmatrix}=$______。`,
      ans: String.raw`$10$`,
      exp: String.raw`按“左行乘右列”的内积规则逐个元素计算；注意行乘列得数、列乘行得矩阵、矩阵乘列得列。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q4',
      src: 'ch2-1-q4',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'choice',
      score: 2,
      q: String.raw`设 $A=\begin{pmatrix}1&2\\1&3\end{pmatrix}$，$B=\begin{pmatrix}1&0\\1&2\end{pmatrix}$，下列等式成立的是（　）。`,
      opts: [String.raw`$AB=BA$`, String.raw`$(A+B)^2=A^2+2AB+B^2$`, String.raw`$(A+B)(A-B)=A^2-B^2$`, String.raw`以上都不成立`],
      ans: 'D',
      exp: String.raw`矩阵乘法一般不满足交换律，展开乘法公式时 $AB$ 与 $BA$ 都要保留；直接算出两边比较即可。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q5',
      src: 'ch2-1-q5',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若方阵 $A$ 满足 $A^2=A$，则必有 $A=O$ 或 $A=E$。`,
      ans: false,
      exp: String.raw`$2\times2$ 矩阵里取含零行或零列的简单矩阵，就能让乘积为零而矩阵本身非零。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q8',
      src: 'ch2-1-q8',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'choice',
      score: 3,
      q: String.raw`设 $A,B$ 均为 $n$ 阶矩阵，且 $A$ 为对称矩阵，则 $B^{\mathrm{T}}AB$ 必为（　）。`,
      opts: [String.raw`对称矩阵`, String.raw`反对称矩阵`, String.raw`可逆矩阵`, String.raw`与 $A$ 相似的矩阵`],
      ans: 'A',
      exp: String.raw`验证转置等于自身：$(B^{\mathrm{T}}AB)^{\mathrm{T}}=B^{\mathrm{T}}A^{\mathrm{T}}B=B^{\mathrm{T}}AB$；$B$ 不必对称也不必可逆。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q9',
      src: 'ch2-1-q9',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'choice',
      score: 2,
      q: String.raw`矩阵 $\begin{pmatrix}1&2\\2&5\end{pmatrix}$ 的逆矩阵为（　）。`,
      opts: [String.raw`$\begin{pmatrix}5&-2\\-2&1\end{pmatrix}$`, String.raw`$\begin{pmatrix}5&2\\2&1\end{pmatrix}$`, String.raw`$\begin{pmatrix}1&-2\\-2&5\end{pmatrix}$`, String.raw`$\begin{pmatrix}-5&2\\2&-1\end{pmatrix}$`],
      ans: 'A',
      exp: String.raw`二阶用公式，三阶先算行列式再求伴随矩阵（注意伴随矩阵是代数余子式矩阵的转置），对角矩阵直接取倒数。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q11',
      src: 'ch2-1-q11',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：设 $J$ 为元素全为 $1$ 的 $n$（$n\geqslant2$）阶方阵，$E$ 为单位矩阵，则 $(E-J)^{-1}=E-\dfrac{1}{n-1}J$。`,
      ans: true,
      exp: String.raw`按定义找候选逆矩阵：由 $J^2=nJ$ 凑出 $E-(E-J)\cdot(\cdot)=0$；$J$ 的幂只需算到 $J^2$。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q12',
      src: 'ch2-1-q12',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若 $A^k=O$（$k$ 为正整数），则 $(E-A)^{-1}=E+A+A^2+\cdots+A^{k-1}$。`,
      ans: true,
      exp: String.raw`把 $E-A$ 与 $E+A+\cdots+A^{k-1}$ 相乘以引出 $E-A^k$，中间项全部相消。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q13',
      src: 'ch2-1-q13',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若方阵 $A$ 满足 $A^2-A-2E=O$，则 $(A+2E)^{-1}=\dfrac{1}{4}(3E-A)$。`,
      ans: true,
      exp: String.raw`把已知等式写成 $(\cdot)(\cdot)=kE$ 的形式，括号中的因子与 $k$ 的倒数即为逆矩阵组合。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q16',
      src: 'ch2-1-q16',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'fill',
      score: 2,
      q: String.raw`设 $A$ 为 $3$ 阶矩阵，$|A|=\dfrac{1}{2}$，则 $|(2A)^{-1}-5A^*|=$______。`,
      ans: String.raw`$-16$`,
      exp: String.raw`把 $A^*$ 与 $(2A)^{-1}$ 都化成 $A^{-1}$ 的倍数，再用 $|A^{-1}|=1/|A|$ 与 $|kA|=k^n|A|$。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q23',
      src: 'ch2-1-q23',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若矩阵 $A$ 可逆，则 $(A^*)^{-1}=(A^{-1})^*$。`,
      ans: true,
      exp: String.raw`利用核心关系 $A^*=|A|A^{-1}$ 与 $|A^{-1}|=1/|A|$，从两侧分别把逆算出来比较。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q24',
      src: 'ch2-1-q24',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：对 $n$ 阶矩阵 $A$ 的伴随矩阵 $A^*$，恒有 $|A^*|=|A|^{n-1}$。`,
      ans: true,
      exp: String.raw`一切从 $AA^*=|A|E$ 出发：零行列式的情形用反证法，一般情形直接两边取行列式。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q25',
      src: 'ch2-1-q25',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`计算 $\begin{pmatrix}1&2&1&0\\0&1&0&1\\0&0&2&1\\0&0&0&3\end{pmatrix}\begin{pmatrix}1&0&3&1\\0&1&2&-1\\0&0&-2&3\\0&0&0&-3\end{pmatrix}=$______。`,
      ans: String.raw`$\begin{pmatrix}1&2&5&2\\0&1&2&-4\\0&0&-4&3\\0&0&0&-9\end{pmatrix}$`,
      exp: String.raw`利用上三角结构，只需算 $i\le j$ 的元素，对角元直接是两边对角元之积。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q26',
      src: 'ch2-1-q26',
      point: ['第2章 矩阵及其运算', '分块矩阵与矩阵方程'],
      type: 'fill',
      score: 2,
      q: String.raw`设 $A=\begin{pmatrix}3&4&0&0\\4&-3&0&0\\0&0&2&0\\0&0&2&2\end{pmatrix}$，则 $|A^8|=$______。`,
      ans: String.raw`$10^{16}$`,
      exp: String.raw`准对角矩阵的幂与行列式按块独立计算；$B$ 满足 $B^2=25E$，$C$ 是数量矩阵加幂零矩阵，用二项式定理。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q27',
      src: 'ch2-1-q27',
      point: ['第2章 矩阵及其运算', '分块矩阵与矩阵方程'],
      type: 'choice',
      score: 3,
      q: String.raw`设 $A,B$ 均可逆，则 $\begin{pmatrix}O&A\\B&O\end{pmatrix}^{-1}=$（　）。`,
      opts: [String.raw`$\begin{pmatrix}O&B^{-1}\\A^{-1}&O\end{pmatrix}$`, String.raw`$\begin{pmatrix}O&A^{-1}\\B^{-1}&O\end{pmatrix}$`, String.raw`$\begin{pmatrix}B^{-1}&O\\O&A^{-1}\end{pmatrix}$`, String.raw`$\begin{pmatrix}A^{-1}&O\\O&B^{-1}\end{pmatrix}$`],
      ans: 'A',
      exp: String.raw`按分块乘法设出逆矩阵，比较各块；副对角块求逆时两个块要交换位置。`,
      rubric: []
    }
  ]
};
