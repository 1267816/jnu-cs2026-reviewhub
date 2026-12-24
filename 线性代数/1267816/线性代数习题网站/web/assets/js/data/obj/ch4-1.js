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
      id: 'o-ch4-1-q5-s1',
      src: 'ch4-1-q5',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`设矩阵 $\boldsymbol{A}=\boldsymbol{aa}^{\mathrm{T}}+\boldsymbol{bb}^{\mathrm{T}}$，这里 $\boldsymbol{a},\boldsymbol{b}$ 为 $n$ 维列向量. 证明
$R(\boldsymbol{A})\leqslant2$
______`,
      ans: String.raw`由矩阵秩的性质
$$R(\boldsymbol{A})=R(\boldsymbol{aa}^{\mathrm{T}}+\boldsymbol{bb}^{\mathrm{T}})\leqslant R(\boldsymbol{aa}^{\mathrm{T}})+R(\boldsymbol{bb}^{\mathrm{T}})\leqslant R(\boldsymbol{a})+R(\boldsymbol{b})\leqslant1+1=2;$$`,
      exp: String.raw`用定义设线性组合为零，或利用矩阵秩的不等式 $R(AB)\le\min\{R(A),R(B)\}$；注意秩与极大无关组。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q5-s2',
      src: 'ch4-1-q5',
      point: ['第4章 向量组的线性相关性', '向量组的线性相关性'],
      type: 'choice',
      score: 5,
      q: String.raw`设矩阵 $\boldsymbol{A}=\boldsymbol{aa}^{\mathrm{T}}+\boldsymbol{bb}^{\mathrm{T}}$，这里 $\boldsymbol{a},\boldsymbol{b}$ 为 $n$ 维列向量. 证明
当 $\boldsymbol{a},\boldsymbol{b}$ 线性相关时，$R(\boldsymbol{A})\leqslant1$.
（　）`,
      opts: [String.raw`$$R(\boldsymbol{A})=R\big((1+\lambda^2)\boldsymbol{aa}^{\mathrm{T}}\big)=R(\boldsymbol{aa}^{\mathrm{T}})\leqslant R(\boldsymbol{a})=1.$$`, String.raw`$$R(\boldsymbol{A})=R(\boldsymbol{aa}^{\mathrm{T}}+\boldsymbol{bb}^{\mathrm{T}})\leqslant R(\boldsymbol{aa}^{\mathrm{T}})+R(\boldsymbol{bb}^{\mathrm{T}})\leqslant R(\boldsymbol{a})+R(\boldsymbol{b})\leqslant1+1=2;$$`, String.raw`$$\boldsymbol{b}=\boldsymbol{Ax}=(\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3)\begin{pmatrix} c \\ -(2c+1) \\ 1 \end{pmatrix}=c\boldsymbol{a}_1-(2c+1)\boldsymbol{a}_2+\boldsymbol{a}_3,\quad c\in\mathbb{R}.$$`, String.raw`$\begin{pmatrix} y_1 \\ y_2 \\ y_3 \end{pmatrix}=-\dfrac{1}{2}\begin{pmatrix} 1 & 3 & 4 \\ 0 & 2 & 0 \\ -1 & -3 & -2 \end{pmatrix}\begin{pmatrix} 1 \\ 1 \\ 3 \end{pmatrix}=\begin{pmatrix} -8 \\ -1 \\ 5 \end{pmatrix}$`],
      ans: 'A',
      exp: String.raw`用定义设线性组合为零，或利用矩阵秩的不等式 $R(AB)\le\min\{R(A),R(B)\}$；注意秩与极大无关组。`,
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
      id: 'o-ch4-1-q14-s1',
      src: 'ch4-1-q14',
      point: ['第4章 向量组的线性相关性', '向量组的秩与最大无关组'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`利用初等行变换求下列矩阵的列向量组的一个最大无关组，并把其余列向量用最大无关组线性表示：
$$\begin{pmatrix} 25 & 31 & 17 & 43 \\ 75 & 94 & 53 & 132 \\ 75 & 94 & 54 & 134 \\ 25 & 32 & 20 & 48 \end{pmatrix}$$
______`,
      ans: String.raw`记 $\boldsymbol{A}=(\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3,\boldsymbol{a}_4)$，因
$$\boldsymbol{A}=\begin{pmatrix} 25 & 31 & 17 & 43 \\ 75 & 94 & 53 & 132 \\ 75 & 94 & 54 & 134 \\ 25 & 32 & 20 & 48 \end{pmatrix}\xrightarrow[r_3-r_2,\ r_2-3r_1]{r_4-r_1} \begin{pmatrix} 25 & 31 & 17 & 43 \\ 0 & 1 & 2 & 3 \\ 0 & 0 & 1 & 2 \\ 0 & 1 & 3 & 5 \end{pmatrix}$$
$$\xrightarrow[r_4-r_3]{r_4-r_2} \begin{pmatrix} 25 & 31 & 17 & 43 \\ 0 & 1 & 2 & 3 \\ 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 0 \end{pmatrix}\xrightarrow[r_2-2r_3]{r_1-17r_3} \begin{pmatrix} 25 & 31 & 0 & 9 \\ 0 & 1 & 0 & -1 \\ 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 0 \end{pmatrix}$$
$$\xrightarrow{r_1-31r_2} \begin{pmatrix} 25 & 0 & 0 & 40 \\ 0 & 1 & 0 & -1 \\ 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 0 \end{pmatrix}\xrightarrow{r_1\div25} \begin{pmatrix} 1 & 0 & 0 & \dfrac{8}{5} \\ 0 & 1 & 0 & -1 \\ 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 0 \end{pmatrix},$$
从 $\boldsymbol{A}$ 的行最简形可知：$\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3$ 是 $\boldsymbol{A}$ 的列向量组的一个最大无关组，且
$$\boldsymbol{a}_4=\frac{8}{5}\boldsymbol{a}_1-\boldsymbol{a}_2+2\boldsymbol{a}_3;$$`,
      exp: String.raw`以向量为列作矩阵，初等行变换化为行最简形，主元对应列为最大无关组，非主元列由主元列表示。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q14-s2',
      src: 'ch4-1-q14',
      point: ['第4章 向量组的线性相关性', '向量组的秩与最大无关组'],
      type: 'choice',
      score: 5,
      q: String.raw`利用初等行变换求下列矩阵的列向量组的一个最大无关组，并把其余列向量用最大无关组线性表示：
$$\begin{pmatrix} 1 & 1 & 2 & 2 & 1 \\ 0 & 2 & 1 & 5 & -1 \\ 2 & 0 & 3 & -1 & 3 \\ 1 & 0 & 4 & -1 & -1 \end{pmatrix}.$$
（　）`,
      opts: [String.raw`$\boldsymbol{P}=\boldsymbol{A}^{-1}\boldsymbol{B}=\begin{pmatrix} 2 & 3 & 4 \\ 0 & -1 & 0 \\ -1 & 0 & -1 \end{pmatrix}$`, String.raw`$\boldsymbol{\xi}_1=\begin{pmatrix} 1 \\ 7 \\ 0 \\ 19 \end{pmatrix},\boldsymbol{\xi}_2=\begin{pmatrix} 0 \\ 0 \\ 1 \\ 2 \end{pmatrix}$`, String.raw`$$\boldsymbol{a}_4=\boldsymbol{a}_1+3\boldsymbol{a}_2-\boldsymbol{a}_3,\quad \boldsymbol{a}_5=-\boldsymbol{a}_2+\boldsymbol{a}_3.$$`, String.raw`$\boldsymbol{\eta}^*,\boldsymbol{\xi}_1,\cdots,\boldsymbol{\xi}_{n-r}$`],
      ans: 'C',
      exp: String.raw`以向量为列作矩阵，初等行变换化为行最简形，主元对应列为最大无关组，非主元列由主元列表示。`,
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
      id: 'o-ch4-1-q20-s1',
      src: 'ch4-1-q20',
      point: ['第4章 向量组的线性相关性', '向量组的秩与最大无关组'],
      type: 'choice',
      score: 5,
      q: String.raw`已知 3 阶矩阵 $\boldsymbol{A}$ 与 3 维列向量 $\boldsymbol{x}$ 满足 $\boldsymbol{A}^3\boldsymbol{x}=3\boldsymbol{Ax}-\boldsymbol{A}^2\boldsymbol{x}$，且向量组 $\boldsymbol{x},\boldsymbol{Ax},\boldsymbol{A}^2\boldsymbol{x}$ 线性无关.
记 $\boldsymbol{y}=\boldsymbol{Ax},\boldsymbol{z}=\boldsymbol{Ay},\boldsymbol{P}=(\boldsymbol{x},\boldsymbol{y},\boldsymbol{z})$，求 3 阶矩阵 $\boldsymbol{B}$，使 $\boldsymbol{AP}=\boldsymbol{PB}$
（　）`,
      opts: [String.raw`$\boldsymbol{x},\boldsymbol{y},\boldsymbol{z}$`, String.raw`$n-r+1$`, String.raw`$b=5$`, String.raw`$A$`],
      ans: 'A',
      exp: String.raw`利用 $R(A)$ 与最大无关组、线性表示的关系，或构造矩阵 $P$ 使 $AP=PB$ 后用 $|A||P|=|B||P|$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q20-s2',
      src: 'ch4-1-q20',
      point: ['第4章 向量组的线性相关性', '向量组的秩与最大无关组'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`已知 3 阶矩阵 $\boldsymbol{A}$ 与 3 维列向量 $\boldsymbol{x}$ 满足 $\boldsymbol{A}^3\boldsymbol{x}=3\boldsymbol{Ax}-\boldsymbol{A}^2\boldsymbol{x}$，且向量组 $\boldsymbol{x},\boldsymbol{Ax},\boldsymbol{A}^2\boldsymbol{x}$ 线性无关.
求 $|\boldsymbol{A}|$.
______`,
      ans: String.raw`由 $\boldsymbol{B}=\boldsymbol{P}^{-1}\boldsymbol{AP}$，两边取行列式，便有 $|\boldsymbol{A}|=|\boldsymbol{B}|=0$.`,
      exp: String.raw`利用 $R(A)$ 与最大无关组、线性表示的关系，或构造矩阵 $P$ 使 $AP=PB$ 后用 $|A||P|=|B||P|$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q21-s1',
      src: 'ch4-1-q21',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'choice',
      score: 3,
      q: String.raw`求下列齐次线性方程组的基础解系：
$$\begin{cases} x_1-8x_2+10x_3+2x_4=0, \\ 2x_1+4x_2+5x_3-\ \ x_4=0, \\ 3x_1+8x_2+6x_3-2x_4=0; \end{cases}$$
（　）`,
      opts: [String.raw`$\boldsymbol{\xi}_1=\begin{pmatrix} 1 \\ 7 \\ 0 \\ 19 \end{pmatrix},\boldsymbol{\xi}_2=\begin{pmatrix} 0 \\ 0 \\ 1 \\ 2 \end{pmatrix}$`, String.raw`$$\boldsymbol{\xi}_1=\begin{pmatrix} -9 \\ 1 \\ 7 \\ 0 \end{pmatrix},\quad \boldsymbol{\xi}_2=\begin{pmatrix} -4 \\ 0 \\ \dfrac{7}{2} \\ 1 \end{pmatrix}.$$`, String.raw`$\boldsymbol{\xi}_1=\begin{pmatrix} 0 \\ 1 \\ 0 \\ 4 \end{pmatrix},\boldsymbol{\xi}_2=\begin{pmatrix} -4 \\ 0 \\ 1 \\ -3 \end{pmatrix}$`, String.raw`$$\boldsymbol{a}_4=\boldsymbol{a}_1+3\boldsymbol{a}_2-\boldsymbol{a}_3,\quad \boldsymbol{a}_5=-\boldsymbol{a}_2+\boldsymbol{a}_3.$$`],
      ans: 'C',
      exp: String.raw`对系数矩阵作初等行变换求行最简形，自由未知量依次取单位向量得基础解系；已知基础解系可反求方程。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q21-s2',
      src: 'ch4-1-q21',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列齐次线性方程组的基础解系：
$$\begin{cases} 2x_1-3x_2-2x_3+\ \ x_4=0, \\ 3x_1+5x_2+4x_3-2x_4=0, \\ 8x_1+7x_2+6x_3-3x_4=0; \end{cases}$$
______`,
      ans: String.raw`$\boldsymbol{A}=\begin{pmatrix} 2 & -3 & -2 & 1 \\ 3 & 5 & 4 & -2 \\ 8 & 7 & 6 & -3 \end{pmatrix}\xrightarrow[r_3+3r_1]{r_2+2r_1} \begin{pmatrix} 2 & -3 & -2 & 1 \\ 7 & -1 & 0 & 0 \\ 14 & -2 & 0 & 0 \end{pmatrix}$
$$\xrightarrow[r_1+3r_2,\ r_3+2r_2]{r_2\times(-1)} \begin{pmatrix} -19 & 0 & -2 & 1 \\ -7 & 1 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix},$$
可得同解方程为
$$\begin{cases} -19x_1-2x_3+x_4=0, \\ -7x_1+x_2=0, \end{cases}\Rightarrow\begin{cases} x_2=7x_1, \\ x_4=19x_1+2x_3. \end{cases}$$
分别取 $\begin{pmatrix} x_1 \\ x_3 \end{pmatrix}=\begin{pmatrix} 1 \\ 0 \end{pmatrix}$ 和 $\begin{pmatrix} 0 \\ 1 \end{pmatrix}$，得基础解系 $\boldsymbol{\xi}_1=\begin{pmatrix} 1 \\ 7 \\ 0 \\ 19 \end{pmatrix},\boldsymbol{\xi}_2=\begin{pmatrix} 0 \\ 0 \\ 1 \\ 2 \end{pmatrix}$.
注　解本题时，矩阵的初等行变换与第 3 章中的已有了一些变化，要求概念掌握得更加清晰，初等变换运用得更加娴熟.`,
      exp: String.raw`对系数矩阵作初等行变换求行最简形，自由未知量依次取单位向量得基础解系；已知基础解系可反求方程。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q21-s3',
      src: 'ch4-1-q21',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'choice',
      score: 3,
      q: String.raw`求下列齐次线性方程组的基础解系：
$$nx_1+(n-1)x_2+\cdots+2x_{n-1}+x_n=0.$$
（　）`,
      opts: [String.raw`$$\boldsymbol{\xi}_1=\begin{pmatrix} 1 \\ 0 \\ \vdots \\ 0 \\ -n \end{pmatrix},\ \boldsymbol{\xi}_2=\begin{pmatrix} 0 \\ 1 \\ \vdots \\ 0 \\ -(n-1) \end{pmatrix},\ \cdots,\ \boldsymbol{\xi}_{n-1}=\begin{pmatrix} 0 \\ 0 \\ \vdots \\ 1 \\ -2 \end{pmatrix}.$$`, String.raw`$$\boldsymbol{b}=\boldsymbol{Ax}=(\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3)\begin{pmatrix} c \\ -(2c+1) \\ 1 \end{pmatrix}=c\boldsymbol{a}_1-(2c+1)\boldsymbol{a}_2+\boldsymbol{a}_3,\quad c\in\mathbb{R}.$$`, String.raw`$\begin{pmatrix} y_1 \\ y_2 \\ y_3 \end{pmatrix}=-\dfrac{1}{2}\begin{pmatrix} 1 & 3 & 4 \\ 0 & 2 & 0 \\ -1 & -3 & -2 \end{pmatrix}\begin{pmatrix} 1 \\ 1 \\ 3 \end{pmatrix}=\begin{pmatrix} -8 \\ -1 \\ 5 \end{pmatrix}$`, String.raw`$$R(\boldsymbol{A})=R(\boldsymbol{aa}^{\mathrm{T}}+\boldsymbol{bb}^{\mathrm{T}})\leqslant R(\boldsymbol{aa}^{\mathrm{T}})+R(\boldsymbol{bb}^{\mathrm{T}})\leqslant R(\boldsymbol{a})+R(\boldsymbol{b})\leqslant1+1=2;$$`],
      ans: 'A',
      exp: String.raw`对系数矩阵作初等行变换求行最简形，自由未知量依次取单位向量得基础解系；已知基础解系可反求方程。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q24-s1',
      src: 'ch4-1-q24',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`设四元齐次线性方程组
$$\mathrm{I}:\begin{cases} x_1+x_2=0, \\ x_2-x_4=0; \end{cases}\qquad \mathrm{II}:\begin{cases} x_1-x_2+x_3=0, \\ x_2-x_3+x_4=0, \end{cases}$$
求
方程组 $\mathrm{I}$ 与 $\mathrm{II}$ 的基础解系
______`,
      ans: String.raw`求方程组 $\mathrm{I}$ 的基础解系：系数矩阵为
$$\begin{pmatrix} 1 & 1 & 0 & 0 \\ 0 & 1 & 0 & -1 \end{pmatrix}\overset{r}{\sim}\begin{pmatrix} 1 & 1 & 0 & 0 \\ 0 & -1 & 0 & 1 \end{pmatrix},$$
其基础解系可取为
$$\boldsymbol{\xi}_1=(-1,1,0,1)^{\mathrm{T}},\quad \boldsymbol{\xi}_2=(0,0,1,0)^{\mathrm{T}};$$
求方程组 $\mathrm{II}$ 的基础解系：系数矩阵为 $\begin{pmatrix} 1 & -1 & 1 & 0 \\ 0 & 1 & -1 & 1 \end{pmatrix}$，故可取基础解系为
$$\boldsymbol{\zeta}_1=(1,1,0,-1)^{\mathrm{T}},\quad \boldsymbol{\zeta}_2=(-1,0,1,1)^{\mathrm{T}}.$$`,
      exp: String.raw`对系数矩阵作初等行变换求行最简形，自由未知量依次取单位向量得基础解系；已知基础解系可反求方程。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q24-s2',
      src: 'ch4-1-q24',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'choice',
      score: 5,
      q: String.raw`设四元齐次线性方程组
$$\mathrm{I}:\begin{cases} x_1+x_2=0, \\ x_2-x_4=0; \end{cases}\qquad \mathrm{II}:\begin{cases} x_1-x_2+x_3=0, \\ x_2-x_3+x_4=0, \end{cases}$$
求
$\mathrm{I}$ 与 $\mathrm{II}$ 的公共解.
（　）`,
      opts: [String.raw`$$\boldsymbol{a}_4=\frac{8}{5}\boldsymbol{a}_1-\boldsymbol{a}_2+2\boldsymbol{a}_3;$$`, String.raw`$\boldsymbol{\xi}=\begin{pmatrix} -1 \\ 1 \\ 1 \\ 0 \end{pmatrix}$`, String.raw`$$\boldsymbol{x}=k\begin{pmatrix} -1 \\ 1 \\ 2 \\ 1 \end{pmatrix},\quad k\in\mathbb{R}.$$`, String.raw`$\boldsymbol{\eta}^*,\boldsymbol{\xi}_1,\cdots,\boldsymbol{\xi}_{n-r}$`],
      ans: 'C',
      exp: String.raw`对系数矩阵作初等行变换求行最简形，自由未知量依次取单位向量得基础解系；已知基础解系可反求方程。`,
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
      id: 'o-ch4-1-q27-s1',
      src: 'ch4-1-q27',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`求下列非齐次线性方程组的一个解及对应的齐次线性方程组的基础解系：
$$\begin{cases} x_1+\ \ x_2\ \ \ \ \ \ \ \ \ \ \ \ =5, \\ 2x_1+\ \ x_2+\ \ x_3+2x_4=1, \\ 5x_1+3x_2+2x_3+2x_4=3; \end{cases}$$
______`,
      ans: String.raw`增广矩阵
$$\boldsymbol{B}=\begin{pmatrix} 1 & 1 & 0 & 0 & 5 \\ 2 & 1 & 1 & 2 & 1 \\ 5 & 3 & 2 & 2 & 3 \end{pmatrix}\xrightarrow[r_3-5r_1]{r_2-2r_1} \begin{pmatrix} 1 & 1 & 0 & 0 & 5 \\ 0 & -1 & 1 & 2 & -9 \\ 0 & -2 & 2 & 2 & -22 \end{pmatrix}$$
$$\xrightarrow[r_1-r_2,\ r_3+2r_2]{r_2\times(-1)} \begin{pmatrix} 1 & 0 & 1 & 2 & -4 \\ 0 & 1 & -1 & -2 & 9 \\ 0 & 0 & 0 & -2 & -4 \end{pmatrix}\xrightarrow[r_1-2r_3,\ r_2+2r_3]{r_3\div(-2)} \begin{pmatrix} 1 & 0 & 1 & 0 & -8 \\ 0 & 1 & -1 & 0 & 13 \\ 0 & 0 & 0 & 1 & 2 \end{pmatrix},$$
据此，得原方程组的同解方程为
$$\begin{cases} x_1=-x_3-8, \\ x_2=x_3+13, \\ x_4=2. \end{cases}$$
取 $x_3=0$ 得特解 $\boldsymbol{\eta}=\begin{pmatrix} -8 \\ 13 \\ 0 \\ 2 \end{pmatrix}$；取 $x_3=1$ 得对应齐次方程基础解系 $\boldsymbol{\xi}=\begin{pmatrix} -1 \\ 1 \\ 1 \\ 0 \end{pmatrix}$.`,
      exp: String.raw`先求特解，再求对应的齐次方程基础解系，通解为特解加齐次通解；解的性质用 $A\eta=b$ 验证。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q27-s2',
      src: 'ch4-1-q27',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'choice',
      score: 5,
      q: String.raw`求下列非齐次线性方程组的一个解及对应的齐次线性方程组的基础解系：
$$\begin{cases} x_1-5x_2+2x_3-3x_4=11, \\ 5x_1+3x_2+6x_3-\ \ x_4=-1, \\ 2x_1+4x_2+2x_3+\ \ x_4=-6. \end{cases}$$
（　）`,
      opts: [String.raw`$$\boldsymbol{\xi}_1=\begin{pmatrix} -9 \\ 1 \\ 7 \\ 0 \end{pmatrix},\quad \boldsymbol{\xi}_2=\begin{pmatrix} -4 \\ 0 \\ \dfrac{7}{2} \\ 1 \end{pmatrix}.$$`, String.raw`$\boldsymbol{\xi}_1=\begin{pmatrix} 0 \\ 1 \\ 0 \\ 4 \end{pmatrix},\boldsymbol{\xi}_2=\begin{pmatrix} -4 \\ 0 \\ 1 \\ -3 \end{pmatrix}$`, String.raw`$\boldsymbol{\xi}_1=\begin{pmatrix} 1 \\ 7 \\ 0 \\ 19 \end{pmatrix},\boldsymbol{\xi}_2=\begin{pmatrix} 0 \\ 0 \\ 1 \\ 2 \end{pmatrix}$`, String.raw`$$\boldsymbol{\zeta}_1=(1,1,0,-1)^{\mathrm{T}},\quad \boldsymbol{\zeta}_2=(-1,0,1,1)^{\mathrm{T}}.$$`],
      ans: 'A',
      exp: String.raw`先求特解，再求对应的齐次方程基础解系，通解为特解加齐次通解；解的性质用 $A\eta=b$ 验证。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q29-s1',
      src: 'ch4-1-q29',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`设有向量组 $A:\boldsymbol{a}_1=\begin{pmatrix} \alpha \\ 2 \\ 10 \end{pmatrix},\ \boldsymbol{a}_2=\begin{pmatrix} -2 \\ 1 \\ 5 \end{pmatrix},\ \boldsymbol{a}_3=\begin{pmatrix} -1 \\ 1 \\ 4 \end{pmatrix}$ 及向量 $\boldsymbol{b}=\begin{pmatrix} 1 \\ \beta \\ -1 \end{pmatrix}$，
问 $\alpha,\beta$ 为何值时
向量 $\boldsymbol{b}$ 不能由向量组 $A$ 线性表示
______`,
      ans: String.raw`当方程 (4.7) 的系数行列式
$$\begin{vmatrix} \alpha & -2 & -1 \\ 2 & 1 & 1 \\ 10 & 5 & 4 \end{vmatrix}\neq0,\ \text{即}\ \alpha\neq-4\ \text{时},$$
方程 (4.7) 有惟一解，从而向量 $\boldsymbol{b}$ 能由 $A$ 组线性表示，且表示式惟一；`,
      exp: String.raw`先求特解，再求对应的齐次方程基础解系，通解为特解加齐次通解；解的性质用 $A\eta=b$ 验证。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q29-s2',
      src: 'ch4-1-q29',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'choice',
      score: 3,
      q: String.raw`设有向量组 $A:\boldsymbol{a}_1=\begin{pmatrix} \alpha \\ 2 \\ 10 \end{pmatrix},\ \boldsymbol{a}_2=\begin{pmatrix} -2 \\ 1 \\ 5 \end{pmatrix},\ \boldsymbol{a}_3=\begin{pmatrix} -1 \\ 1 \\ 4 \end{pmatrix}$ 及向量 $\boldsymbol{b}=\begin{pmatrix} 1 \\ \beta \\ -1 \end{pmatrix}$，
问 $\alpha,\beta$ 为何值时
向量 $\boldsymbol{b}$ 能由向量组 $A$ 线性表示，且表示式惟一
（　）`,
      opts: [String.raw`$b=5$`, String.raw`$\boldsymbol{x},\boldsymbol{y},\boldsymbol{z}$`, String.raw`$A$`, String.raw`$n-r+1$`],
      ans: 'C',
      exp: String.raw`先求特解，再求对应的齐次方程基础解系，通解为特解加齐次通解；解的性质用 $A\eta=b$ 验证。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q29-s3',
      src: 'ch4-1-q29',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`设有向量组 $A:\boldsymbol{a}_1=\begin{pmatrix} \alpha \\ 2 \\ 10 \end{pmatrix},\ \boldsymbol{a}_2=\begin{pmatrix} -2 \\ 1 \\ 5 \end{pmatrix},\ \boldsymbol{a}_3=\begin{pmatrix} -1 \\ 1 \\ 4 \end{pmatrix}$ 及向量 $\boldsymbol{b}=\begin{pmatrix} 1 \\ \beta \\ -1 \end{pmatrix}$，
问 $\alpha,\beta$ 为何值时
向量 $\boldsymbol{b}$ 能由向量组 $A$ 线性表示，且表示式不惟一，并求一般表示式.
______`,
      ans: String.raw`当 $\alpha=-4,\beta=0$ 时，
$$(\boldsymbol{A},\boldsymbol{b})\overset{r}{\sim}\begin{pmatrix} 2 & 1 & 0 & -1 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 0 \end{pmatrix},$$
$R(\boldsymbol{A})=R(\boldsymbol{A},\boldsymbol{b})=2<3$，方程 (4.7) 有无限多解，从而向量 $\boldsymbol{b}$ 可由 $A$ 组线性表示，且表示式不惟一.
因方程 (4.7) 的通解为
$$\boldsymbol{x}=c\begin{pmatrix} 1 \\ -2 \\ 0 \end{pmatrix}+\begin{pmatrix} 0 \\ -1 \\ 1 \end{pmatrix}=\begin{pmatrix} c \\ -(2c+1) \\ 1 \end{pmatrix},\quad c\in\mathbb{R},$$
故 $\boldsymbol{b}$ 由向量组 $A$ 线性表示的一般表示式为
$$\boldsymbol{b}=\boldsymbol{Ax}=(\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3)\begin{pmatrix} c \\ -(2c+1) \\ 1 \end{pmatrix}=c\boldsymbol{a}_1-(2c+1)\boldsymbol{a}_2+\boldsymbol{a}_3,\quad c\in\mathbb{R}.$$`,
      exp: String.raw`先求特解，再求对应的齐次方程基础解系，通解为特解加齐次通解；解的性质用 $A\eta=b$ 验证。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q32-s1',
      src: 'ch4-1-q32',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`设 $\boldsymbol{\eta}^*$ 是非齐次线性方程组 $\boldsymbol{Ax}=\boldsymbol{b}$ 的一个解，$\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_{n-r}$ 是对应
的齐次线性方程组的一个基础解系，证明
$\boldsymbol{\eta}^*,\boldsymbol{\xi}_1,\cdots,\boldsymbol{\xi}_{n-r}$ 线性无关
______`,
      ans: String.raw`设有关系式
$$k_0\boldsymbol{\eta}^*+k_1\boldsymbol{\xi}_1+\cdots+k_{n-r}\boldsymbol{\xi}_{n-r}=\boldsymbol{0},$$
用矩阵 $\boldsymbol{A}$ 左乘上式两边，并注意题设条件，得
$$\boldsymbol{0}=\boldsymbol{A}(k_0\boldsymbol{\eta}^*+k_1\boldsymbol{\xi}_1+\cdots+k_{n-r}\boldsymbol{\xi}_{n-r})$$
$$=k_0\boldsymbol{A\eta}^*+k_1\boldsymbol{A\xi}_1+\cdots+k_{n-r}\boldsymbol{A\xi}_{n-r}=k_0\boldsymbol{b},$$
但 $\boldsymbol{b}\neq\boldsymbol{0}$，由上式知 $k_0=0$，于是 (4.8) 式成为
$$k_1\boldsymbol{\xi}_1+k_2\boldsymbol{\xi}_2+\cdots+k_{n-r}\boldsymbol{\xi}_{n-r}=\boldsymbol{0}.$$
因向量组 $\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_{n-r}$ 是对应齐次方程的基础解系，从而线性无关，于是 $k_1=k_2=\cdots=k_{n-r}=0$，由定义知 $\boldsymbol{\eta}^*,\boldsymbol{\xi}_1,\cdots,\boldsymbol{\xi}_{n-r}$ 线性无关.`,
      exp: String.raw`先求特解，再求对应的齐次方程基础解系，通解为特解加齐次通解；解的性质用 $A\eta=b$ 验证。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q32-s2',
      src: 'ch4-1-q32',
      point: ['第4章 向量组的线性相关性', '线性方程组解的结构'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`设 $\boldsymbol{\eta}^*$ 是非齐次线性方程组 $\boldsymbol{Ax}=\boldsymbol{b}$ 的一个解，$\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\cdots,\boldsymbol{\xi}_{n-r}$ 是对应
的齐次线性方程组的一个基础解系，证明
$\boldsymbol{\eta}^*,\boldsymbol{\eta}^*+\boldsymbol{\xi}_1,\cdots,\boldsymbol{\eta}^*+\boldsymbol{\xi}_{n-r}$ 线性无关.
______`,
      ans: String.raw`设有关系式
$$\lambda_0\boldsymbol{\eta}^*+\lambda_1(\boldsymbol{\eta}^*+\boldsymbol{\xi}_1)+\cdots+\lambda_{n-r}(\boldsymbol{\eta}^*+\boldsymbol{\xi}_{n-r})=\boldsymbol{0},$$
也即
$$(\lambda_0+\lambda_1+\cdots+\lambda_{n-r})\boldsymbol{\eta}^*+\lambda_1\boldsymbol{\xi}_1+\cdots+\lambda_{n-r}\boldsymbol{\xi}_{n-r}=\boldsymbol{0}.$$
由 (1)，向量组 $\boldsymbol{\eta}^*,\boldsymbol{\xi}_1,\cdots,\boldsymbol{\xi}_{n-r}$ 线性无关，故 $\lambda_1=\lambda_2=\cdots=\lambda_{n-r}=0$ 并且 $\lambda_0+\lambda_1+\cdots+\lambda_{n-r}=0$，于是 $\lambda_0$ 也等于 $0$，故所给向量组线性无关.
注　显然，因 $\boldsymbol{A}(\boldsymbol{\eta}^*+\boldsymbol{\xi}_i)=\boldsymbol{A\eta}^*+\boldsymbol{A\xi}_i=\boldsymbol{b}$，故 $\boldsymbol{\eta}^*+\boldsymbol{\xi}_i$ 是原方程组的解. 于是本题的意义在于：若有解的非齐次线性方程的系数矩阵的秩为 $r$，则它有 $n-r+1$ 个线性无关的解. 而习题 34 则进一步揭示它恰好有 $n-r+1$ 个线性无关的解，并且它的任一解都可由它们线性表示.`,
      exp: String.raw`先求特解，再求对应的齐次方程基础解系，通解为特解加齐次通解；解的性质用 $A\eta=b$ 验证。`,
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
    },
    {
      id: 'o-ch4-1-q38-s1',
      src: 'ch4-1-q38',
      point: ['第4章 向量组的线性相关性', '向量空间'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`已知 $\mathbb{R}^3$ 的两个基为
$$\boldsymbol{a}_1=\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix},\ \boldsymbol{a}_2=\begin{pmatrix} 1 \\ 0 \\ -1 \end{pmatrix},\ \boldsymbol{a}_3=\begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}\ \text{及}\ \boldsymbol{b}_1=\begin{pmatrix} 1 \\ 2 \\ 1 \end{pmatrix},\ \boldsymbol{b}_2=\begin{pmatrix} 2 \\ 3 \\ 4 \end{pmatrix},\ \boldsymbol{b}_3=\begin{pmatrix} 3 \\ 4 \\ 3 \end{pmatrix},$$
求由基 $\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3$ 到基 $\boldsymbol{b}_1,\boldsymbol{b}_2,\boldsymbol{b}_3$ 的过渡矩阵 $\boldsymbol{P}$
______`,
      ans: String.raw`记矩阵 $\boldsymbol{A}=(\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3),\boldsymbol{B}=(\boldsymbol{b}_1,\boldsymbol{b}_2,\boldsymbol{b}_3)$. 因 $\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3$ 与 $\boldsymbol{b}_1,\boldsymbol{b}_2,\boldsymbol{b}_3$ 均为 $\mathbb{R}^3$ 的基，故 $\boldsymbol{A}$ 和 $\boldsymbol{B}$ 均为 3 阶可逆矩阵. 由过渡矩阵定义，
$$(\boldsymbol{b}_1,\boldsymbol{b}_2,\boldsymbol{b}_3)=(\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3)\boldsymbol{P}\ \text{或}\ \boldsymbol{B}=\boldsymbol{AP}$$
$$\Rightarrow\boldsymbol{P}=\boldsymbol{A}^{-1}\boldsymbol{B}.$$
利用第 3 章介绍的方法可求 $\boldsymbol{P}$ 如下：
$$(\boldsymbol{A},\boldsymbol{B})=\begin{pmatrix} 1 & 1 & 1 & 1 & 2 & 3 \\ 1 & 0 & 0 & 2 & 3 & 4 \\ 1 & -1 & 1 & 4 & 3 & 3 \end{pmatrix}\xrightarrow{r} \begin{pmatrix} 1 & 0 & 0 & 2 & 3 & 4 \\ 0 & 1 & 0 & 0 & -1 & 0 \\ 0 & 0 & 1 & -1 & 0 & -1 \end{pmatrix},$$
从而 $\boldsymbol{P}=\boldsymbol{A}^{-1}\boldsymbol{B}=\begin{pmatrix} 2 & 3 & 4 \\ 0 & -1 & 0 \\ -1 & 0 & -1 \end{pmatrix}$；`,
      exp: String.raw`验证基需证明线性无关且能生成；求坐标解线性方程组，基变换用过渡矩阵 $P$ 与 $P^{-1}$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q38-s2',
      src: 'ch4-1-q38',
      point: ['第4章 向量组的线性相关性', '向量空间'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`已知 $\mathbb{R}^3$ 的两个基为
$$\boldsymbol{a}_1=\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix},\ \boldsymbol{a}_2=\begin{pmatrix} 1 \\ 0 \\ -1 \end{pmatrix},\ \boldsymbol{a}_3=\begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}\ \text{及}\ \boldsymbol{b}_1=\begin{pmatrix} 1 \\ 2 \\ 1 \end{pmatrix},\ \boldsymbol{b}_2=\begin{pmatrix} 2 \\ 3 \\ 4 \end{pmatrix},\ \boldsymbol{b}_3=\begin{pmatrix} 3 \\ 4 \\ 3 \end{pmatrix},$$
设向量 $\boldsymbol{x}$ 在前一基中的坐标为 $(1,1,3)^{\mathrm{T}}$，求它在后一基中的坐标.
______`,
      ans: String.raw`由 $(\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3)\begin{pmatrix} 1 \\ 1 \\ 3 \end{pmatrix}=(\boldsymbol{b}_1,\boldsymbol{b}_2,\boldsymbol{b}_3)\begin{pmatrix} y_1 \\ y_2 \\ y_3 \end{pmatrix}$，这里 $y_1,y_2,y_3$ 是 $\boldsymbol{x}$ 在后一基中的坐标，得
$$\begin{pmatrix} y_1 \\ y_2 \\ y_3 \end{pmatrix}=(\boldsymbol{b}_1,\boldsymbol{b}_2,\boldsymbol{b}_3)^{-1}(\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3)\begin{pmatrix} 1 \\ 1 \\ 3 \end{pmatrix}=\boldsymbol{B}^{-1}\boldsymbol{A}\begin{pmatrix} 1 \\ 1 \\ 3 \end{pmatrix}=\boldsymbol{P}^{-1}\begin{pmatrix} 1 \\ 1 \\ 3 \end{pmatrix}.$$
因 $\boldsymbol{P}^{-1}=-\dfrac{1}{2}\begin{pmatrix} 1 & 3 & 4 \\ 0 & 2 & 0 \\ -1 & -3 & -2 \end{pmatrix}$，故 $\begin{pmatrix} y_1 \\ y_2 \\ y_3 \end{pmatrix}=-\dfrac{1}{2}\begin{pmatrix} 1 & 3 & 4 \\ 0 & 2 & 0 \\ -1 & -3 & -2 \end{pmatrix}\begin{pmatrix} 1 \\ 1 \\ 3 \end{pmatrix}=\begin{pmatrix} -8 \\ -1 \\ 5 \end{pmatrix}$.`,
      exp: String.raw`验证基需证明线性无关且能生成；求坐标解线性方程组，基变换用过渡矩阵 $P$ 与 $P^{-1}$。`,
      rubric: []
    }
  ]
};
