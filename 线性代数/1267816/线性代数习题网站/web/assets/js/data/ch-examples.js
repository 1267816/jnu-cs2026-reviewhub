/* 线性代数教材正文例题精选：适合客观化且有考查价值的例题。 */
export default {
  id: 'ex-xd',
  name: '正文例题精选（客观题）',
  questions: [
    {
      id: 'ex-xd-1',
      point: ['第1章 行列式', '三阶行列式的对角线法则'],
      type: 'fill', score: 2,
      q: String.raw`计算三阶行列式 $\begin{vmatrix}1&2&-4\\-2&2&1\\-3&4&-2\end{vmatrix}=$______。`,
      ans: String.raw`$-14$`,
      exp: String.raw`用对角线法则展开六项并相加：$1\times2\times(-2)+2\times1\times(-3)+(-4)\times(-2)\times4-1\times1\times4-2\times(-2)\times(-2)-(-4)\times2\times(-3)=-14$。`,
      rubric: []
    },
    {
      id: 'ex-xd-2',
      point: ['第1章 行列式', '行列式方程'],
      type: 'choice', score: 3,
      q: String.raw`方程 $\begin{vmatrix}1&1&1\\2&3&x\\4&9&x^2\end{vmatrix}=0$ 的解是（　）。`,
      opts: [String.raw`$x=1$ 或 $x=2$`, String.raw`$x=2$ 或 $x=3$`, String.raw`$x=1$ 或 $x=3$`, String.raw`$x=3$ 或 $x=4$`],
      ans: 'B',
      exp: String.raw`展开得 $x^2-5x+6=0$，解得 $x=2$ 或 $x=3$。`,
      rubric: []
    },
    {
      id: 'ex-xd-3',
      point: ['第1章 行列式', '排列的逆序数'],
      type: 'fill', score: 2,
      q: String.raw`排列 $3\ 2\ 5\ 1\ 4$ 的逆序数为______。`,
      ans: String.raw`$5$`,
      exp: String.raw`逐位统计前面比它大的数：$0+1+0+3+1=5$。`,
      rubric: []
    },
    {
      id: 'ex-xd-4',
      point: ['第1章 行列式', '行列式性质与化上三角'],
      type: 'fill', score: 2,
      q: String.raw`四阶行列式 $\begin{vmatrix}3&1&1&1\\1&3&1&1\\1&1&3&1\\1&1&1&3\end{vmatrix}=$______。`,
      ans: String.raw`$48$`,
      exp: String.raw`各列元素之和为 $6$，把第 $2,3,4$ 行加到第 $1$ 行后提出 $6$，再各行减第 $1$ 行得上三角形式，得 $6\times2^3=48$。`,
      rubric: []
    },
    {
      id: 'ex-xd-5',
      point: ['第1章 行列式', '范德蒙德行列式'],
      type: 'choice', score: 3,
      q: String.raw`范德蒙德行列式 $D_n=\begin{vmatrix}1&1&\cdots&1\\x_1&x_2&\cdots&x_n\\x_1^2&x_2^2&\cdots&x_n^2\\\vdots&\vdots&&\vdots\\x_1^{n-1}&x_2^{n-1}&\cdots&x_n^{n-1}\end{vmatrix}=$（　）。`,
      opts: [
        String.raw`$\prod\limits_{1\leqslant i<j\leqslant n}(x_j-x_i)$`,
        String.raw`$\prod\limits_{1\leqslant i<j\leqslant n}(x_i-x_j)$`,
        String.raw`$\sum\limits_{i=1}^{n}x_i$`,
        String.raw`$x_1x_2\cdots x_n$`
      ],
      ans: 'A',
      exp: String.raw`用数学归纳法，从最后一行起逐行减去前一行的 $x_1$ 倍，按第 $1$ 列展开并提公因子。`,
      rubric: []
    },
    {
      id: 'ex-xd-6',
      point: ['第1章 行列式', '三角与对角行列式'],
      type: 'tf', score: 2,
      q: String.raw`判断：下三角行列式的值等于其主对角线元素的乘积。`,
      ans: true,
      exp: String.raw`下三角行列式按第 $1$ 行逐次展开，或直接由行列式定义知非对角项必含零因子。`,
      rubric: []
    },
    {
      id: 'ex-xd-7',
      point: ['第2章 矩阵及其运算', '矩阵乘法不交换'],
      type: 'choice', score: 3,
      q: String.raw`设 $\boldsymbol{A}=\begin{pmatrix}-2&4\\1&-2\end{pmatrix}$，$\boldsymbol{B}=\begin{pmatrix}2&4\\-3&-6\end{pmatrix}$，则（　）。`,
      opts: [
        String.raw`$\boldsymbol{AB}=\boldsymbol{O}$ 且 $\boldsymbol{BA}=\boldsymbol{O}$`,
        String.raw`$\boldsymbol{BA}=\boldsymbol{O}$ 但 $\boldsymbol{AB}\ne\boldsymbol{O}$`,
        String.raw`$\boldsymbol{AB}=\boldsymbol{O}$ 但 $\boldsymbol{BA}\ne\boldsymbol{O}$`,
        String.raw`$\boldsymbol{AB}=\boldsymbol{BA}$`
      ],
      ans: 'B',
      exp: String.raw`直接相乘：$\boldsymbol{BA}=\boldsymbol{O}$，而 $\boldsymbol{AB}=\begin{pmatrix}-16&-32\\8&16\end{pmatrix}\ne\boldsymbol{O}$，说明矩阵乘法不满足交换律且零因子可存在。`,
      rubric: []
    },
    {
      id: 'ex-xd-8',
      point: ['第2章 矩阵及其运算', '二阶矩阵求逆'],
      type: 'choice', score: 3,
      q: String.raw`设 $\boldsymbol{A}=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ 且 $ad-bc\ne0$，则 $\boldsymbol{A}^{-1}=$（　）。`,
      opts: [
        String.raw`$\dfrac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$`,
        String.raw`$\dfrac{1}{ad-bc}\begin{pmatrix}a&-b\\-c&d\end{pmatrix}$`,
        String.raw`$\dfrac{1}{ad-bc}\begin{pmatrix}d&b\\c&a\end{pmatrix}$`,
        String.raw`$\dfrac{1}{ad+bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$`
      ],
      ans: 'A',
      exp: String.raw`二阶伴随矩阵为主对角线对调、副对角线变号：$\boldsymbol{A}^*=\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$。`,
      rubric: []
    },
    {
      id: 'ex-xd-9',
      point: ['第2章 矩阵及其运算', '转置与内积'],
      type: 'tf', score: 2,
      q: String.raw`判断：对任意实矩阵 $\boldsymbol{A}$，$\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}=\boldsymbol{O}$ 的充分必要条件是 $\boldsymbol{A}=\boldsymbol{O}$。`,
      ans: true,
      exp: String.raw`把 $\boldsymbol{A}$ 按列分块，$\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}$ 的对角元是各列与自身的内积，等于零则每列为零向量。`,
      rubric: []
    },
    {
      id: 'ex-xd-10',
      point: ['第2章 矩阵及其运算', '矩阵转置的运算性质'],
      type: 'fill', score: 2,
      q: String.raw`设 $\boldsymbol{A},\boldsymbol{B}$ 为可乘矩阵，则 $(\boldsymbol{AB})^{\mathrm{T}}=$______。`,
      ans: String.raw`$\boldsymbol{B}^{\mathrm{T}}\boldsymbol{A}^{\mathrm{T}}$`,
      exp: String.raw`转置乘积次序反转：$(\boldsymbol{AB})^{\mathrm{T}}=\boldsymbol{B}^{\mathrm{T}}\boldsymbol{A}^{\mathrm{T}}$。`,
      rubric: []
    },
    {
      id: 'ex-xd-11',
      point: ['第2章 矩阵及其运算', '对称与正交矩阵'],
      type: 'tf', score: 2,
      q: String.raw`判断：设 $\boldsymbol{X}^{\mathrm{T}}\boldsymbol{X}=1$，则 $\boldsymbol{H}=\boldsymbol{E}-2\boldsymbol{XX}^{\mathrm{T}}$ 是对称的正交矩阵。`,
      ans: true,
      exp: String.raw`$\boldsymbol{H}^{\mathrm{T}}=\boldsymbol{H}$，且 $\boldsymbol{H}^2=\boldsymbol{E}-4\boldsymbol{XX}^{\mathrm{T}}+4\boldsymbol{X}(\boldsymbol{X}^{\mathrm{T}}\boldsymbol{X})\boldsymbol{X}^{\mathrm{T}}=\boldsymbol{E}$。`,
      rubric: []
    },
    {
      id: 'ex-xd-12',
      point: ['第3章 矩阵的初等变换与线性方程组', '矩阵秩的不等式'],
      type: 'fill', score: 2,
      q: String.raw`设 $\boldsymbol{A}$ 为 $n$ 阶矩阵，$\boldsymbol{E}$ 为单位矩阵，则 $R(\boldsymbol{A}+\boldsymbol{E})+R(\boldsymbol{A}-\boldsymbol{E})\geqslant$______。`,
      ans: String.raw`$n$`,
      exp: String.raw`由 $(\boldsymbol{A}+\boldsymbol{E})+(\boldsymbol{E}-\boldsymbol{A})=2\boldsymbol{E}$ 及 $R(\boldsymbol{X}+\boldsymbol{Y})\leqslant R(\boldsymbol{X})+R(\boldsymbol{Y})$，且 $R(\boldsymbol{E}-\boldsymbol{A})=R(\boldsymbol{A}-\boldsymbol{E})$。`,
      rubric: []
    },
    {
      id: 'ex-xd-13',
      point: ['第3章 矩阵的初等变换与线性方程组', '列满秩与秩的传递'],
      type: 'tf', score: 2,
      q: String.raw`判断：若 $\boldsymbol{A}_{m\times n}\boldsymbol{B}_{n\times l}=\boldsymbol{C}$ 且 $R(\boldsymbol{A})=n$，则 $R(\boldsymbol{B})=R(\boldsymbol{C})$。`,
      ans: true,
      exp: String.raw`存在可逆矩阵 $\boldsymbol{P}$ 使 $\boldsymbol{PA}=\begin{pmatrix}\boldsymbol{E}_n\\\boldsymbol{O}\end{pmatrix}$，故 $\boldsymbol{PC}=\begin{pmatrix}\boldsymbol{B}\\\boldsymbol{O}\end{pmatrix}$，秩不变。`,
      rubric: []
    },
    {
      id: 'ex-xd-14',
      point: ['第3章 矩阵的初等变换与线性方程组', '矩阵乘积为零与秩'],
      type: 'fill', score: 2,
      q: String.raw`设 $\boldsymbol{A}_{m\times n}\boldsymbol{B}_{n\times l}=\boldsymbol{O}$，则 $R(\boldsymbol{A})+R(\boldsymbol{B})\leqslant$______。`,
      ans: String.raw`$n$`,
      exp: String.raw`$\boldsymbol{B}$ 的各列都是 $\boldsymbol{Ax}=\boldsymbol{0}$ 的解，解空间维数为 $n-R(\boldsymbol{A})$，故 $R(\boldsymbol{B})\leqslant n-R(\boldsymbol{A})$。`,
      rubric: []
    },
    {
      id: 'ex-xd-15',
      point: ['第3章 矩阵的初等变换与线性方程组', '同解方程组与秩'],
      type: 'tf', score: 2,
      q: String.raw`判断：若 $n$ 元齐次线性方程组 $\boldsymbol{Ax}=\boldsymbol{0}$ 与 $\boldsymbol{Bx}=\boldsymbol{0}$ 同解，则 $R(\boldsymbol{A})=R(\boldsymbol{B})$。`,
      ans: true,
      exp: String.raw`同解即解空间相同，其维数 $n-R(\boldsymbol{A})=n-R(\boldsymbol{B})$。`,
      rubric: []
    },
    {
      id: 'ex-xd-16',
      point: ['第3章 矩阵的初等变换与线性方程组', '转置乘积的秩'],
      type: 'fill', score: 2,
      q: String.raw`对任意实矩阵 $\boldsymbol{A}$，$R(\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A})=$______。`,
      ans: String.raw`$R(\boldsymbol{A})$`,
      exp: String.raw`$\boldsymbol{Ax}=\boldsymbol{0}$ 与 $\boldsymbol{A}^{\mathrm{T}}\boldsymbol{Ax}=\boldsymbol{0}$ 同解，故两者秩相等。`,
      rubric: []
    },
    {
      id: 'ex-xd-17',
      point: ['第4章 向量组的线性相关性', '单位坐标向量组的表示'],
      type: 'fill', score: 2,
      q: String.raw`设 $n$ 维向量组 $\boldsymbol{A}=(\boldsymbol{a}_1,\cdots,\boldsymbol{a}_m)$，则 $n$ 维单位坐标向量组 $\boldsymbol{e}_1,\cdots,\boldsymbol{e}_n$ 能由 $\boldsymbol{A}$ 线性表示的充分必要条件是 $R(\boldsymbol{A})=$______。`,
      ans: String.raw`$n$`,
      exp: String.raw`$\boldsymbol{e}_1,\cdots,\boldsymbol{e}_n$ 可表示等价于单位矩阵 $\boldsymbol{E}$ 的列在 $\boldsymbol{A}$ 的列空间中，即 $R(\boldsymbol{A})=n$。`,
      rubric: []
    },
    {
      id: 'ex-xd-18',
      point: ['第4章 向量组的线性相关性', '线性无关的判定'],
      type: 'tf', score: 2,
      q: String.raw`判断：若 $\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3$ 线性无关，$\boldsymbol{b}_1=\boldsymbol{a}_1+\boldsymbol{a}_2$，$\boldsymbol{b}_2=\boldsymbol{a}_2+\boldsymbol{a}_3$，$\boldsymbol{b}_3=\boldsymbol{a}_3+\boldsymbol{a}_1$，则 $\boldsymbol{b}_1,\boldsymbol{b}_2,\boldsymbol{b}_3$ 线性无关。`,
      ans: true,
      exp: String.raw`系数矩阵为 $\begin{pmatrix}1&0&1\\1&1&0\\0&1&1\end{pmatrix}$，行列式为 $2\ne0$，故变换可逆，保持线性无关性。`,
      rubric: []
    },
    {
      id: 'ex-xd-19',
      point: ['第4章 向量组的线性相关性', '线性相关与线性表示'],
      type: 'tf', score: 2,
      q: String.raw`判断：若向量组 $\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3$ 线性相关，而 $\boldsymbol{a}_2,\boldsymbol{a}_3,\boldsymbol{a}_4$ 线性无关，则 $\boldsymbol{a}_1$ 能由 $\boldsymbol{a}_2,\boldsymbol{a}_3$ 线性表示。`,
      ans: true,
      exp: String.raw`由相关性设 $\lambda_1\boldsymbol{a}_1+\lambda_2\boldsymbol{a}_2+\lambda_3\boldsymbol{a}_3=\boldsymbol{0}$，若 $\lambda_1=0$ 则 $\boldsymbol{a}_2,\boldsymbol{a}_3$ 相关，与后者无关矛盾，故 $\lambda_1\ne0$。`,
      rubric: []
    },
    {
      id: 'ex-xd-20',
      point: ['第4章 向量组的线性相关性', '向量空间的秩'],
      type: 'fill', score: 2,
      q: String.raw`全体 $n$ 维向量构成的向量组 $\mathbb{R}^n$ 的秩为______。`,
      ans: String.raw`$n$`,
      exp: String.raw`单位坐标向量组 $\boldsymbol{e}_1,\cdots,\boldsymbol{e}_n$ 线性无关且可表示任意 $n$ 维向量，是最大无关组。`,
      rubric: []
    },
    {
      id: 'ex-xd-21',
      point: ['第4章 向量组的线性相关性', '向量组等价'],
      type: 'tf', score: 2,
      q: String.raw`判断：若向量组 $\boldsymbol{B}$ 能由向量组 $\boldsymbol{A}$ 线性表示，且 $R_A=R_B$，则 $\boldsymbol{A}$ 与 $\boldsymbol{B}$ 等价。`,
      ans: true,
      exp: String.raw`$\boldsymbol{B}$ 由 $\boldsymbol{A}$ 表示得 $R_A=R_{A,B}$，结合 $R_A=R_B$ 得 $R_A=R_B=R_{A,B}$，故两组等价。`,
      rubric: []
    },
    {
      id: 'ex-xd-22',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'choice', score: 3,
      q: String.raw`矩阵 $\boldsymbol{A}=\begin{pmatrix}3&-1\\-1&3\end{pmatrix}$ 的特征值为（　）。`,
      opts: [
        String.raw`$4,\ 2$`,
        String.raw`$3,\ 3$`,
        String.raw`$2,\ -2$`,
        String.raw`$4,\ -2$`
      ],
      ans: 'A',
      exp: String.raw`$|\boldsymbol{A}-\lambda\boldsymbol{E}|=(3-\lambda)^2-1=(\lambda-4)(\lambda-2)$。`,
      rubric: []
    },
    {
      id: 'ex-xd-23',
      point: ['第5章 相似矩阵及二次型', '矩阵多项式的特征值'],
      type: 'choice', score: 3,
      q: String.raw`设 3 阶矩阵 $\boldsymbol{A}$ 的特征值为 $1,-1,2$，则 $\boldsymbol{A}^*+3\boldsymbol{A}-2\boldsymbol{E}$ 的特征值为（　）。`,
      opts: [
        String.raw`$-1,\ -3,\ 3$`,
        String.raw`$1,\ -3,\ 3$`,
        String.raw`$-1,\ 3,\ -3$`,
        String.raw`$2,\ -2,\ 4$`
      ],
      ans: 'A',
      exp: String.raw`$|\boldsymbol{A}|=-2$，$\boldsymbol{A}^*=-2\boldsymbol{A}^{-1}$，对应 $\varphi(\lambda)=-\dfrac{2}{\lambda}+3\lambda-2$，代入 $1,-1,2$ 得 $-1,-3,3$。`,
      rubric: []
    },
    {
      id: 'ex-xd-24',
      point: ['第5章 相似矩阵及二次型', '特征值的性质'],
      type: 'tf', score: 2,
      q: String.raw`判断：若 $\lambda$ 是方阵 $\boldsymbol{A}$ 的特征值，则 $\lambda^2$ 是 $\boldsymbol{A}^2$ 的特征值；当 $\boldsymbol{A}$ 可逆时 $\dfrac{1}{\lambda}$ 是 $\boldsymbol{A}^{-1}$ 的特征值。`,
      ans: true,
      exp: String.raw`设 $\boldsymbol{Ap}=\lambda\boldsymbol{p}$，则 $\boldsymbol{A}^2\boldsymbol{p}=\lambda^2\boldsymbol{p}$；可逆时左乘 $\boldsymbol{A}^{-1}$ 得 $\boldsymbol{A}^{-1}\boldsymbol{p}=\dfrac{1}{\lambda}\boldsymbol{p}$。`,
      rubric: []
    },
    {
      id: 'ex-xd-25',
      point: ['第5章 相似矩阵及二次型', '不同特征值的特征向量'],
      type: 'tf', score: 2,
      q: String.raw`判断：设 $\lambda_1\ne\lambda_2$ 是矩阵 $\boldsymbol{A}$ 的两个特征值，对应特征向量依次为 $\boldsymbol{p}_1,\boldsymbol{p}_2$，则 $\boldsymbol{p}_1+\boldsymbol{p}_2$ 也是 $\boldsymbol{A}$ 的特征向量。`,
      ans: false,
      exp: String.raw`$\boldsymbol{A}(\boldsymbol{p}_1+\boldsymbol{p}_2)=\lambda_1\boldsymbol{p}_1+\lambda_2\boldsymbol{p}_2$，因 $\lambda_1\ne\lambda_2$ 且 $\boldsymbol{p}_1,\boldsymbol{p}_2$ 线性无关，不存在 $\lambda$ 使上式等于 $\lambda(\boldsymbol{p}_1+\boldsymbol{p}_2)$。`,
      rubric: []
    },
    {
      id: 'ex-xd-26',
      point: ['第5章 相似矩阵及二次型', '对称矩阵的特征值'],
      type: 'choice', score: 3,
      q: String.raw`对称矩阵 $\boldsymbol{A}=\begin{pmatrix}0&-1&1\\-1&0&1\\1&1&0\end{pmatrix}$ 的特征值为（　）。`,
      opts: [
        String.raw`$-2,\ 1,\ 1$`,
        String.raw`$-1,\ 1,\ 2$`,
        String.raw`$0,\ 1,\ 2$`,
        String.raw`$-2,\ 2,\ 1$`
      ],
      ans: 'A',
      exp: String.raw`$|\boldsymbol{A}-\lambda\boldsymbol{E}|=-(\lambda-1)^2(\lambda+2)$，特征值为 $-2,1,1$。`,
      rubric: []
    },
    {
      id: 'ex-xd-27',
      point: ['第5章 相似矩阵及二次型', '对称矩阵对角化'],
      type: 'choice', score: 3,
      q: String.raw`矩阵 $\boldsymbol{A}=\begin{pmatrix}2&-1\\-1&2\end{pmatrix}$ 的特征值为（　）。`,
      opts: [String.raw`$1,\ 3$`, String.raw`$2,\ 2$`, String.raw`$-1,\ 3$`, String.raw`$1,\ 2$`],
      ans: 'A',
      exp: String.raw`$|\boldsymbol{A}-\lambda\boldsymbol{E}|=\lambda^2-4\lambda+3=(\lambda-1)(\lambda-3)$。`,
      rubric: []
    },
    {
      id: 'ex-xd-28',
      point: ['第5章 相似矩阵及二次型', '正交变换化标准形'],
      type: 'choice', score: 3,
      q: String.raw`二次型 $f=-2x_1x_2+2x_1x_3+2x_2x_3$ 经正交变换化成的标准形为（　）。`,
      opts: [
        String.raw`$-2y_1^2+y_2^2+y_3^2$`,
        String.raw`$2y_1^2+y_2^2-y_3^2$`,
        String.raw`$y_1^2+y_2^2+y_3^2$`,
        String.raw`$-2y_1^2-2y_2^2+y_3^2$`
      ],
      ans: 'A',
      exp: String.raw`二次型矩阵为 $\begin{pmatrix}0&-1&1\\-1&0&1\\1&1&0\end{pmatrix}$，特征值 $-2,1,1$。`,
      rubric: []
    },
    {
      id: 'ex-xd-29',
      point: ['第5章 相似矩阵及二次型', '二次型正定性'],
      type: 'tf', score: 2,
      q: String.raw`判断：二次型 $f=-5x^2-6y^2-4z^2+4xy+4xz$ 是负定的。`,
      ans: true,
      exp: String.raw`矩阵各阶顺序主子式依次为 $-5<0$、$26>0$、$-80<0$，符号交替，故负定。`,
      rubric: []
    }
  ]
};
