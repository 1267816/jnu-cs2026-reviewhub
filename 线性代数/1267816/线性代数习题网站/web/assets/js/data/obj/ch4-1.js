/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch4-1',
  name: '习题四 向量组的线性相关性',
  questions: [
    {
      id: 'o-ch4-1-q3',
      src: 'ch4-1-q3',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'choice',
      score: 2,
      q: String.raw`向量组 $\begin{pmatrix}-1\\3\\1\end{pmatrix},\ \begin{pmatrix}2\\1\\0\end{pmatrix},\ \begin{pmatrix}1\\4\\1\end{pmatrix}$ 的线性相关性为（　）。`,
      opts: [String.raw`线性相关`, String.raw`线性无关`, String.raw`仅前两个向量线性相关`, String.raw`无法判定`],
      ans: 'A',
      exp: String.raw`把向量作列构成矩阵，化为行阶梯形看秩是否小于向量个数；含参数时按秩讨论。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q4',
      src: 'ch4-1-q4',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'choice',
      score: 2,
      q: String.raw`使向量组 $\boldsymbol{a}_1=(a,1,1)^{\mathrm{T}},\ \boldsymbol{a}_2=(1,a,-1)^{\mathrm{T}},\ \boldsymbol{a}_3=(1,-1,a)^{\mathrm{T}}$ 线性相关的 $a$ 为（　）。`,
      opts: [String.raw`$a=-1$`, String.raw`$a=2$`, String.raw`$a=-1$ 或 $a=2$`, String.raw`$a=1$`],
      ans: 'C',
      exp: String.raw`把向量作列构成矩阵，化为行阶梯形看秩是否小于向量个数；含参数时按秩讨论。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q7',
      src: 'ch4-1-q7',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若 $\boldsymbol{a}_1,\boldsymbol{a}_2$ 线性相关，$\boldsymbol{b}_1,\boldsymbol{b}_2$ 也线性相关，则 $\boldsymbol{a}_1+\boldsymbol{b}_1,\boldsymbol{a}_2+\boldsymbol{b}_2$ 必线性相关。`,
      ans: false,
      exp: String.raw`用定义设线性组合为零，或利用矩阵秩的不等式 $R(AB)\le\min\{R(A),R(B)\}$；注意秩与极大无关组。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q9',
      src: 'ch4-1-q9',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：设 $\boldsymbol{b}_1=\boldsymbol{a}_1+\boldsymbol{a}_2,\ \boldsymbol{b}_2=\boldsymbol{a}_2+\boldsymbol{a}_3,\ \boldsymbol{b}_3=\boldsymbol{a}_3+\boldsymbol{a}_4,\ \boldsymbol{b}_4=\boldsymbol{a}_4+\boldsymbol{a}_1$，则 $\boldsymbol{b}_1,\boldsymbol{b}_2,\boldsymbol{b}_3,\boldsymbol{b}_4$ 恒线性相关。`,
      ans: true,
      exp: String.raw`用定义设线性组合为零，或利用矩阵秩的不等式 $R(AB)\le\min\{R(A),R(B)\}$；注意秩与极大无关组。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q10',
      src: 'ch4-1-q10',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若 $\boldsymbol{a}_1,\boldsymbol{a}_2,\cdots,\boldsymbol{a}_r$ 线性无关，$\boldsymbol{b}_i=\boldsymbol{a}_1+\cdots+\boldsymbol{a}_i$，则 $\boldsymbol{b}_1,\boldsymbol{b}_2,\cdots,\boldsymbol{b}_r$ 也线性无关。`,
      ans: true,
      exp: String.raw`用定义设线性组合为零，或利用矩阵秩的不等式 $R(AB)\le\min\{R(A),R(B)\}$；注意秩与极大无关组。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q11',
      src: 'ch4-1-q11',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若 $\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3$ 线性无关，$\boldsymbol{b}_1=\boldsymbol{a}_1-\boldsymbol{a}_2,\ \boldsymbol{b}_2=2\boldsymbol{a}_2+\boldsymbol{a}_3,\ \boldsymbol{b}_3=\boldsymbol{a}_1+\boldsymbol{a}_2+\boldsymbol{a}_3$，则 $\boldsymbol{b}_1,\boldsymbol{b}_2,\boldsymbol{b}_3$ 线性相关。`,
      ans: true,
      exp: String.raw`用定义设线性组合为零，或利用矩阵秩的不等式 $R(AB)\le\min\{R(A),R(B)\}$；注意秩与极大无关组。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q15',
      src: 'ch4-1-q15',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'fill',
      score: 2,
      q: String.raw`设向量组 $\boldsymbol{a}_1=(a,3,1)^{\mathrm{T}},\ \boldsymbol{a}_2=(2,b,3)^{\mathrm{T}},\ \boldsymbol{a}_3=(1,2,1)^{\mathrm{T}},\ \boldsymbol{a}_4=(2,3,1)^{\mathrm{T}}$ 的秩为 $2$，则 $a,b$ 满足______。`,
      ans: String.raw`$a=2$ 且 $b=5$`,
      exp: String.raw`以向量为列作行列式，令行列式为零求参数，注意讨论与验证。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q17',
      src: 'ch4-1-q17',
      point: ['第4章 向量组的线性相关性', '向量组的秩与最大无关组'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：$n$ 维向量组 $\boldsymbol{a}_1,\boldsymbol{a}_2,\cdots,\boldsymbol{a}_n$ 线性无关的充分必要条件是任一 $n$ 维向量都可由它们线性表示。`,
      ans: true,
      exp: String.raw`利用 $R(A)$ 与最大无关组、线性表示的关系，或构造矩阵 $P$ 使 $AP=PB$ 后用 $|A||P|=|B||P|$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q18',
      src: 'ch4-1-q18',
      point: ['第4章 向量组的线性相关性', '向量组的秩与最大无关组'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若向量组 $\boldsymbol{a}_1,\boldsymbol{a}_2,\cdots,\boldsymbol{a}_m$ 线性相关且 $\boldsymbol{a}_1\ne\boldsymbol{0}$，则存在某个 $\boldsymbol{a}_k$（$2\leqslant k\leqslant m$）可由 $\boldsymbol{a}_1,\cdots,\boldsymbol{a}_{k-1}$ 线性表示。`,
      ans: true,
      exp: String.raw`利用 $R(A)$ 与最大无关组、线性表示的关系，或构造矩阵 $P$ 使 $AP=PB$ 后用 $|A||P|=|B||P|$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q25',
      src: 'ch4-1-q25',
      point: ['第4章 向量组的线性相关性', '向量组的秩与最大无关组'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若 $n$ 阶矩阵 $\boldsymbol{A}$ 满足 $\boldsymbol{A}^2=\boldsymbol{A}$，则 $R(\boldsymbol{A})+R(\boldsymbol{A}-\boldsymbol{E})=n$。`,
      ans: true,
      exp: String.raw`用 $R(A)+R(A-E)\le n$ 与 $R(A)+R(A-E)\ge R(E)$ 夹逼；伴随矩阵的秩按 $R(A)$ 分三种情形讨论。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q26',
      src: 'ch4-1-q26',
      point: ['第4章 向量组的线性相关性', '向量组的秩与最大无关组'],
      type: 'choice',
      score: 3,
      q: String.raw`设 $A$ 为 $n$（$n\geqslant2$）阶矩阵，$A^*$ 为其伴随矩阵，若 $R(A)=n-1$，则 $R(A^*)=$（　）。`,
      opts: [String.raw`$0$`, String.raw`$1$`, String.raw`$n-1$`, String.raw`$n$`],
      ans: 'B',
      exp: String.raw`用 $R(A)+R(A-E)\le n$ 与 $R(A)+R(A-E)\ge R(E)$ 夹逼；伴随矩阵的秩按 $R(A)$ 分三种情形讨论。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q33',
      src: 'ch4-1-q33',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：设 $\boldsymbol{\eta}_1,\cdots,\boldsymbol{\eta}_s$ 是非齐次线性方程组 $Ax=b$ 的解，若 $k_1+\cdots+k_s=1$，则 $k_1\boldsymbol{\eta}_1+\cdots+k_s\boldsymbol{\eta}_s$ 也是 $Ax=b$ 的解。`,
      ans: true,
      exp: String.raw`先求特解，再求对应的齐次方程基础解系，通解为特解加齐次通解；解的性质用 $A\eta=b$ 验证。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q35',
      src: 'ch4-1-q35',
      point: ['第4章 向量组的线性相关性', '向量空间'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：集合 $V=\{\boldsymbol{x}=(x_1,\cdots,x_n)^{\mathrm{T}}\mid x_1+\cdots+x_n=1\}$ 对向量加法和数乘封闭，构成向量空间。`,
      ans: false,
      exp: String.raw`验证基需证明线性无关且能生成；求坐标解线性方程组，基变换用过渡矩阵 $P$ 与 $P^{-1}$。`,
      rubric: []
    }
  ]
};
