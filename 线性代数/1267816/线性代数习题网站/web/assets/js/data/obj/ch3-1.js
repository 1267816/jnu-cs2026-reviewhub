/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch3-1',
  name: '习题三 矩阵的初等变换与线性方程组',
  questions: [
    {
      id: 'o-ch3-1-q5',
      src: 'ch3-1-q5',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`用初等行变换解线性方程组 $\begin{cases}x_1+x_2+x_3=2,\\x_1+2x_2+4x_3=3,\\x_1+3x_2+9x_3=5,\end{cases}$ 其解为______。`,
      ans: String.raw`$x_1=2,\ x_2=-\dfrac{1}{2},\ x_3=\dfrac{1}{2}$`,
      exp: String.raw`写出增广矩阵，化到行最简形直接读出解；与逆矩阵法相比不需要先求逆。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q7',
      src: 'ch3-1-q7',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：秩为 $r$ 的矩阵中必有等于 $0$ 的 $r$ 阶子式。`,
      ans: false,
      exp: String.raw`秩为 $r$ 只要求“存在”非零的 $r$ 阶子式且所有 $r+1$ 阶子式为零，对个别 $r$ 阶、$r-1$ 阶子式是否为零不作要求。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q8',
      src: 'ch3-1-q8',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`从矩阵 $\boldsymbol{A}$ 中划去一行得到矩阵 $\boldsymbol{B}$，则二者秩的关系为______。`,
      ans: String.raw`$R(\boldsymbol{A})-1\leqslant R(\boldsymbol{B})\leqslant R(\boldsymbol{A})$`,
      exp: String.raw`把矩阵的秩看成行向量组的秩：少一个向量秩至多不变，多一个向量秩至多增加 $1$。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q10',
      src: 'ch3-1-q10',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'choice',
      score: 2,
      q: String.raw`矩阵 $\begin{pmatrix}3&1&0&2\\1&-1&2&-1\\1&3&-4&4\end{pmatrix}$ 的秩为（　）。`,
      opts: [String.raw`$2$`, String.raw`$1$`, String.raw`$3$`, String.raw`$0$`],
      ans: 'A',
      exp: String.raw`用初等行变换化为行阶梯形，数非零行的个数；若能观察出行的线性组合，可直接判断。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q11',
      src: 'ch3-1-q11',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：同型矩阵 $\boldsymbol{A},\boldsymbol{B}$ 等价的充分必要条件是 $R(\boldsymbol{A})=R(\boldsymbol{B})$。`,
      ans: true,
      exp: String.raw`把初等变换和标准形联系起来：矩阵按秩分类，同秩的矩阵都与同一个标准形等价。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q12',
      src: 'ch3-1-q12',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'choice',
      score: 2,
      q: String.raw`设 $\boldsymbol{A}=\begin{pmatrix}1&-2&3k\\-1&2k&-3\\k&-2&3\end{pmatrix}$，使 $R(\boldsymbol{A})=1$ 的 $k$ 值为（　）。`,
      opts: [String.raw`$1$`, String.raw`$-2$`, String.raw`$0$`, String.raw`$3$`],
      ans: 'A',
      exp: String.raw`先算行列式定出 $R=3$ 的范围，再对 $|A|=0$ 的两个参数值分别验证是秩 $1$ 还是秩 $2$。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q20',
      src: 'ch3-1-q20',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：$R(\boldsymbol{A})=1$ 的充分必要条件是存在非零列向量 $\boldsymbol{a}$ 与非零行向量 $\boldsymbol{b}^{\mathrm{T}}$，使 $\boldsymbol{A}=\boldsymbol{ab}^{\mathrm{T}}$。`,
      ans: true,
      exp: String.raw`秩为 $1$ 的矩阵各列都成比例，把比例系数收集成行向量即可；反过来列向量乘行向量的所得各列成比例，秩不超过 $1$。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q21',
      src: 'ch3-1-q21',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若 $A$ 为列满秩矩阵且 $AB=C$，则方程 $Bx=0$ 与 $Cx=0$ 同解。`,
      ans: true,
      exp: String.raw`列满秩等价于“$A\boldsymbol{y}=\boldsymbol{0}$ 只有零解”；把 $\boldsymbol{Cx}=\boldsymbol{0}$ 看成 $\boldsymbol{Bx}$ 再左乘 $A$ 的复合。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q22',
      src: 'ch3-1-q22',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：设 $\boldsymbol{A}$ 为 $m\times n$ 矩阵，方程 $\boldsymbol{AX}=\boldsymbol{E}_m$ 有解的充分必要条件是 $R(\boldsymbol{A})=m$。`,
      ans: true,
      exp: String.raw`按列拆开矩阵方程，转化为 $m$ 个有右端项 $\boldsymbol{e}_j$ 的线性方程组；有解条件用秩判定 $R(A)=R(A\mid\boldsymbol{e}_j)$。`,
      rubric: []
    }
  ]
};
