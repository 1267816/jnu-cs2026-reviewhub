/* 线性代数第5章 习题五 相似矩阵及二次型。（34题）。 */
export default {
  id: 'ch5-1',
  name: '习题五 相似矩阵及二次型',
  questions: [
    {
      id: 'ch5-1-q1',
      point: ['第5章 相似矩阵及二次型', '内积与正交向量'],
      type: 'fill',
      score: 2,
      q: String.raw`设 $\boldsymbol{a}=(1,0,-2)^{\mathrm{T}},\ \boldsymbol{b}=(-4,2,3)^{\mathrm{T}}$，$\boldsymbol{c}$ 与 $\boldsymbol{a}$ 正交且 $\boldsymbol{b}=\lambda\boldsymbol{a}+\boldsymbol{c}$，则 $\lambda=$______。`,
      ans: String.raw`$-2$`,
      exp: String.raw`以 $\boldsymbol{a}^{\mathrm{T}}$ 左乘 $\boldsymbol{b}=\lambda\boldsymbol{a}+\boldsymbol{c}$，由 $\boldsymbol{a}^{\mathrm{T}}\boldsymbol{c}=0$ 得 $\lambda=\dfrac{\boldsymbol{a}^{\mathrm{T}}\boldsymbol{b}}{\boldsymbol{a}^{\mathrm{T}}\boldsymbol{a}}=-2$。`,
      rubric: []
    },
    {
      id: 'ch5-1-q2',
      point: ['第5章 相似矩阵及二次型', '施密特正交化与单位化'],
      type: 'calc',
      score: 10,
      q: String.raw`试把下列向量组施密特正交化，然后再单位化：
$$(1)\ (\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3)=\begin{pmatrix} 1 & 1 & 1 \\ 1 & 2 & 4 \\ 1 & 3 & 9 \end{pmatrix};\quad (2)\ (\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3)=\begin{pmatrix} 1 & 1 & -1 \\ 0 & -1 & 1 \\ -1 & 0 & 1 \\ 1 & 1 & 0 \end{pmatrix}.$$`,
      ans: String.raw`(1) $\boldsymbol{b}_1=\boldsymbol{a}_1=\begin{pmatrix}1\\1\\1\end{pmatrix}$，单位化得 $\boldsymbol{p}_1=\dfrac{\boldsymbol{b}_1}{\|\boldsymbol{b}_1\|}=\dfrac{1}{\sqrt3}\begin{pmatrix}1\\1\\1\end{pmatrix}$，
$$\boldsymbol{b}_2=\boldsymbol{a}_2-\frac{[\boldsymbol{b}_1,\boldsymbol{a}_2]}{[\boldsymbol{b}_1,\boldsymbol{b}_1]}\boldsymbol{b}_1=\begin{pmatrix}1\\2\\3\end{pmatrix}-\frac{6}{3}\begin{pmatrix}1\\1\\1\end{pmatrix}=\begin{pmatrix}-1\\0\\1\end{pmatrix},\ \text{单位化得}\ \boldsymbol{p}_2=\frac{1}{\sqrt2}\begin{pmatrix}-1\\0\\1\end{pmatrix},$$
$$\boldsymbol{b}_3=\boldsymbol{a}_3-\frac{[\boldsymbol{b}_1,\boldsymbol{a}_3]}{[\boldsymbol{b}_1,\boldsymbol{b}_1]}\boldsymbol{b}_1-\frac{[\boldsymbol{b}_2,\boldsymbol{a}_3]}{[\boldsymbol{b}_2,\boldsymbol{b}_2]}\boldsymbol{b}_2=\begin{pmatrix}1\\4\\9\end{pmatrix}-\frac{14}{3}\begin{pmatrix}1\\1\\1\end{pmatrix}-\frac{8}{2}\begin{pmatrix}-1\\0\\1\end{pmatrix}=\frac{1}{3}\begin{pmatrix}1\\-2\\1\end{pmatrix},$$
单位化得 $\boldsymbol{p}_3=\dfrac{\boldsymbol{b}_3}{\|\boldsymbol{b}_3\|}=\dfrac{(1,-2,1)^{\mathrm{T}}}{\|(1,-2,1)^{\mathrm{T}}\|}=\dfrac{1}{\sqrt6}\begin{pmatrix}1\\-2\\1\end{pmatrix}$；
注　这里并没有直接对 $\boldsymbol{b}_3$ 单位化，而是对 $(1,-2,1)^{\mathrm{T}}$ 单位化，小小的技巧给计算带来不小的方便.
(2) $\boldsymbol{b}_1=\boldsymbol{a}_1=(1,0,-1,1)^{\mathrm{T}}$，单位化向量为 $\dfrac{1}{\sqrt3}(1,0,-1,1)^{\mathrm{T}}$，
$$\boldsymbol{b}_2=\boldsymbol{a}_2-\frac{[\boldsymbol{b}_1,\boldsymbol{a}_2]}{[\boldsymbol{b}_1,\boldsymbol{b}_1]}\boldsymbol{b}_1=\begin{pmatrix}1\\-1\\0\\1\end{pmatrix}-\frac{2}{3}\begin{pmatrix}1\\0\\-1\\1\end{pmatrix}=\frac{1}{3}\begin{pmatrix}1\\-3\\2\\1\end{pmatrix},\ \text{单位化向量为}\ \frac{1}{\sqrt{15}}\begin{pmatrix}1\\-3\\2\\1\end{pmatrix},$$
$$\boldsymbol{b}_3=\boldsymbol{a}_3-\frac{[\boldsymbol{b}_1,\boldsymbol{a}_3]}{[\boldsymbol{b}_1,\boldsymbol{b}_1]}\boldsymbol{b}_1-\frac{[\boldsymbol{b}_2,\boldsymbol{a}_3]}{[\boldsymbol{b}_2,\boldsymbol{b}_2]}\boldsymbol{b}_2=\begin{pmatrix}-1\\1\\1\\0\end{pmatrix}+\frac{2}{3}\begin{pmatrix}1\\0\\-1\\1\end{pmatrix}+\frac{2}{15}\begin{pmatrix}1\\-3\\2\\1\end{pmatrix}=\frac{1}{5}\begin{pmatrix}-1\\3\\3\\4\end{pmatrix},$$
其单位化向量为 $\dfrac{1}{\sqrt{35}}(-1,3,3,4)^{\mathrm{T}}$.`,
      exp: String.raw`依次用 $\beta_1=\alpha_1$、$\beta_k=\alpha_k-\sum\dfrac{(\alpha_k,\beta_i)}{(\beta_i,\beta_i)}\beta_i$，再各除以模长。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch5-1-q3',
      point: ['第5章 相似矩阵及二次型', '正交矩阵的判定与性质'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：矩阵 $\begin{pmatrix}1&-\dfrac{1}{2}&\dfrac{1}{3}\\-\dfrac{1}{2}&1&\dfrac{1}{2}\\\dfrac{1}{3}&\dfrac{1}{2}&-1\end{pmatrix}$ 是正交矩阵。`,
      ans: false,
      exp: String.raw`验证 $A^TA=E$ 或列向量组是标准正交基；证明对称正交矩阵利用 $H^T=H$、$H^TH=E$。`,
      rubric: []
    },
    {
      id: 'ch5-1-q4',
      point: ['第5章 相似矩阵及二次型', '正交矩阵的判定与性质'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：设 $\boldsymbol{x}^{\mathrm{T}}\boldsymbol{x}=1$，$H=E-2\boldsymbol{xx}^{\mathrm{T}}$，则 $H$ 是对称的正交矩阵。`,
      ans: true,
      exp: String.raw`验证 $A^TA=E$ 或列向量组是标准正交基；证明对称正交矩阵利用 $H^T=H$、$H^TH=E$。`,
      rubric: []
    },
    {
      id: 'ch5-1-q5',
      point: ['第5章 相似矩阵及二次型', '正交矩阵的判定与性质'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3$ 为两两正交的单位向量组，$\boldsymbol{b}_1=-\dfrac{1}{3}\boldsymbol{a}_1+\dfrac{2}{3}\boldsymbol{a}_2+\dfrac{2}{3}\boldsymbol{a}_3$，$\boldsymbol{b}_2=\dfrac{2}{3}\boldsymbol{a}_1+\dfrac{2}{3}\boldsymbol{a}_2-\dfrac{1}{3}\boldsymbol{a}_3$，$\boldsymbol{b}_3=-\dfrac{2}{3}\boldsymbol{a}_1+\dfrac{1}{3}\boldsymbol{a}_2-\dfrac{2}{3}\boldsymbol{a}_3$，证明 $\boldsymbol{b}_1,\boldsymbol{b}_2,\boldsymbol{b}_3$ 也是两两正交的单位向量组.`,
      ans: String.raw`$[\boldsymbol{b}_1,\boldsymbol{b}_2]=\left[-\dfrac13\boldsymbol{a}_1+\dfrac23\boldsymbol{a}_2+\dfrac23\boldsymbol{a}_3,\ \dfrac23\boldsymbol{a}_1+\dfrac23\boldsymbol{a}_2-\dfrac13\boldsymbol{a}_3\right]$
$$=-\frac29[\boldsymbol{a}_1,\boldsymbol{a}_1]+\frac49[\boldsymbol{a}_2,\boldsymbol{a}_2]-\frac29[\boldsymbol{a}_3,\boldsymbol{a}_3]=-\frac29+\frac49-\frac29=0,$$
故 $\boldsymbol{b}_1$ 与 $\boldsymbol{b}_2$ 正交，类似可证 $\boldsymbol{b}_1$ 与 $\boldsymbol{b}_3,\boldsymbol{b}_2$ 与 $\boldsymbol{b}_3$ 正交；
又 $[\boldsymbol{b}_1,\boldsymbol{b}_1]=\left[-\dfrac13\boldsymbol{a}_1+\dfrac23\boldsymbol{a}_2+\dfrac23\boldsymbol{a}_3,\ -\dfrac13\boldsymbol{a}_1+\dfrac23\boldsymbol{a}_2+\dfrac23\boldsymbol{a}_3\right]$
$$=\frac19[\boldsymbol{a}_1,\boldsymbol{a}_1]+\frac49[\boldsymbol{a}_2,\boldsymbol{a}_2]+\frac49[\boldsymbol{a}_3,\boldsymbol{a}_3]=\frac19+\frac49+\frac49=1,$$
故 $\boldsymbol{b}_1$ 为单位向量，类似可证 $\boldsymbol{b}_2,\boldsymbol{b}_3$ 为单位向量.
证二　把题设条件写成矩阵形式
$$(\boldsymbol{b}_1,\boldsymbol{b}_2,\boldsymbol{b}_3)=(\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3)\begin{pmatrix}-\dfrac13&\dfrac23&-\dfrac23\\[4pt]\dfrac23&\dfrac23&\dfrac13\\[4pt]\dfrac23&-\dfrac13&-\dfrac23\end{pmatrix},$$
上式记为 $\boldsymbol{B}=\boldsymbol{AK}$. 因 $\boldsymbol{A}$ 的列向量组为两两正交单位向量组，故 $\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A}=\boldsymbol{E}_3$；因 $\boldsymbol{K}$ 为正交阵，故 $\boldsymbol{K}^{\mathrm{T}}\boldsymbol{K}=\boldsymbol{E}_3$. 于是
$$\boldsymbol{B}^{\mathrm{T}}\boldsymbol{B}=(\boldsymbol{AK})^{\mathrm{T}}(\boldsymbol{AK})=\boldsymbol{K}^{\mathrm{T}}(\boldsymbol{A}^{\mathrm{T}}\boldsymbol{A})\boldsymbol{K}=\boldsymbol{K}^{\mathrm{T}}\boldsymbol{K}=\boldsymbol{E}_3,$$
这表明 $\boldsymbol{B}$ 的列向量组，即 $\boldsymbol{b}_1,\boldsymbol{b}_2,\boldsymbol{b}_3$ 是两两正交单位向量组.
注　上面所述矩阵 $\boldsymbol{A}$ 和 $\boldsymbol{B}$ 均不一定是方阵，因而不能当作正交阵.`,
      exp: String.raw`验证 $A^TA=E$ 或列向量组是标准正交基；证明对称正交矩阵利用 $H^T=H$、$H^TH=E$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q6',
      point: ['第5章 相似矩阵及二次型', '求特征值与特征向量'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列矩阵的特征值和特征向量：
$$(1)\ \begin{pmatrix} 2 & -1 & 2 \\ 5 & -3 & 3 \\ -1 & 0 & -2 \end{pmatrix};\quad (2)\ \begin{pmatrix} 1 & 2 & 3 \\ 2 & 1 & 3 \\ 3 & 3 & 6 \end{pmatrix};\quad (3)\ \begin{pmatrix} 0 & 0 & 0 & 1 \\ 0 & 0 & 1 & 0 \\ 0 & 1 & 0 & 0 \\ 1 & 0 & 0 & 0 \end{pmatrix}.$$`,
      ans: String.raw`(1) $|\boldsymbol{A}-\lambda\boldsymbol{E}|=\begin{vmatrix}2-\lambda&-1&2\\5&-3-\lambda&3\\-1&0&-2-\lambda\end{vmatrix}$
$$\xlongequal{c_3-(\lambda+2)c_1}\begin{vmatrix}2-\lambda&-1&\lambda^2-2\\5&-3-\lambda&-7-5\lambda\\-1&0&0\end{vmatrix}$$
$$\xlongequal{\text{按 }r_3\text{ 展开}}\begin{vmatrix}-1&\lambda^2-2\\3+\lambda&7+5\lambda\end{vmatrix}\xlongequal[c_2=c_1+(1+\lambda)]{c_2-c_1}-(1+\lambda)\begin{vmatrix}-1&\lambda-1\\3+\lambda&4\end{vmatrix}=-(1+\lambda)^3,$$
所以 $\boldsymbol{A}$ 的特征值为 $\lambda_1=\lambda_2=\lambda_3=-1$（三重根）.
对于特征值 $-1$，解方程 $(\boldsymbol{A}+\boldsymbol{E})\boldsymbol{x}=\boldsymbol{0}$. 由
$$\boldsymbol{A}+\boldsymbol{E}=\begin{pmatrix}3&-1&2\\5&-2&3\\-1&0&-1\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}1&0&1\\0&1&1\\0&0&0\end{pmatrix}$$
得特征向量 $\boldsymbol{p}=(-1,-1,1)^{\mathrm{T}}$；
注　请读者注意，在求特征值时，尽量避免对三次多项式作因式分解.
(2) $|\boldsymbol{A}-\lambda\boldsymbol{E}|=\begin{vmatrix}1-\lambda&2&3\\2&1-\lambda&3\\3&3&6-\lambda\end{vmatrix}\xlongequal{c_1-c_2}\begin{vmatrix}-(1+\lambda)&2&3\\1+\lambda&1-\lambda&3\\0&3&6-\lambda\end{vmatrix}$
$$\xlongequal[r_2+r_1]{c_1\div(1+\lambda)}\begin{vmatrix}-1&2&3\\0&3-\lambda&6\\0&3&6-\lambda\end{vmatrix}=-(1+\lambda)\begin{vmatrix}3-\lambda&6\\3&6-\lambda\end{vmatrix}=-\lambda(\lambda+1)(\lambda-9).$$
所以 $\boldsymbol{A}$ 的特征值为 $\lambda_1=-1,\lambda_2=0,\lambda_3=9$.
当 $\lambda_1=-1$ 时，解方程 $(\boldsymbol{A}+\boldsymbol{E})\boldsymbol{x}=\boldsymbol{0}$，由
$$\boldsymbol{A}+\boldsymbol{E}=\begin{pmatrix}2&2&3\\2&2&3\\3&3&7\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}1&1&4\\0&0&1\\0&0&0\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}1&1&0\\0&0&1\\0&0&0\end{pmatrix}$$
得对应的特征向量 $\boldsymbol{p}_1=(-1,1,0)^{\mathrm{T}}$；
当 $\lambda_2=0$ 时，解方程 $\boldsymbol{Ax}=\boldsymbol{0}$，由
$$\boldsymbol{A}=\begin{pmatrix}1&2&3\\2&1&3\\3&3&6\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}1&2&3\\0&-3&-3\\0&-3&-3\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}1&2&3\\0&1&1\\0&0&0\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}1&0&1\\0&1&1\\0&0&0\end{pmatrix}$$
得对应的特征向量 $\boldsymbol{p}_2=(-1,-1,1)^{\mathrm{T}}$.
当 $\lambda_3=9$ 时，解方程 $(\boldsymbol{A}-9\boldsymbol{E})\boldsymbol{x}=\boldsymbol{0}$，由
$$\boldsymbol{A}-9\boldsymbol{E}=\begin{pmatrix}-8&2&3\\2&-8&3\\3&3&-3\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}-5&5&0\\5&-5&0\\-1&-1&1\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}0&0&0\\1&-1&0\\0&-2&1\end{pmatrix}$$
得对应的特征向量 $\boldsymbol{p}_3=\begin{pmatrix}1\\1\\2\end{pmatrix}$；
(3) 特征多项式为
$$\begin{aligned}|\boldsymbol{A}-\lambda\boldsymbol{E}|&=\begin{vmatrix}-\lambda&0&0&1\\0&-\lambda&1&0\\0&1&-\lambda&0\\1&0&0&-\lambda\end{vmatrix}\xlongequal[c_4\leftrightarrow c_2]{r_4\leftrightarrow r_2}\begin{vmatrix}-\lambda&1&&\\1&-\lambda&&\\&&-\lambda&1\\&&1&-\lambda\end{vmatrix}\\&=\begin{vmatrix}-\lambda&1\\1&-\lambda\end{vmatrix}\begin{vmatrix}-\lambda&1\\1&-\lambda\end{vmatrix}=(\lambda^2-1)^2,\end{aligned}$$
所以 $\boldsymbol{A}$ 的特征值为 $\lambda_1=\lambda_2=-1,\lambda_3=\lambda_4=1$.
当 $\lambda_1=\lambda_2=-1$ 时，解方程 $(\boldsymbol{A}+\boldsymbol{E})\boldsymbol{x}=\boldsymbol{0}$，由
$$\boldsymbol{A}+\boldsymbol{E}=\begin{pmatrix}1&0&0&1\\0&1&1&0\\0&1&1&0\\1&0&0&1\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}1&0&0&1\\0&1&1&0\\0&0&0&0\\0&0&0&0\end{pmatrix}$$
得对应的线性无关特征向量为
$$\boldsymbol{p}_1=(0,-1,1,0)^{\mathrm{T}},\quad \boldsymbol{p}_2=(-1,0,0,1)^{\mathrm{T}};$$
当 $\lambda_3=\lambda_4=1$ 时，解方程 $(\boldsymbol{A}-\boldsymbol{E})\boldsymbol{x}=\boldsymbol{0}$，由
$$\boldsymbol{A}-\boldsymbol{E}=\begin{pmatrix}-1&0&0&1\\0&-1&1&0\\0&1&-1&0\\1&0&0&-1\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}-1&0&0&1\\0&-1&1&0\\0&0&0&0\\0&0&0&0\end{pmatrix}$$
得对应的线性无关特征向量为
$$\boldsymbol{p}_3=(1,0,0,1)^{\mathrm{T}},\boldsymbol{p}_4=(0,1,1,0)^{\mathrm{T}}.$$`,
      exp: String.raw`解特征方程 $|A-\lambda E|=0$ 得特征值，再对每个特征值解 $(A-\lambda E)x=0$ 得特征向量。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 4},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q7',
      point: ['第5章 相似矩阵及二次型', '特征值的性质与证明'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：设 $A$ 为 $n$ 阶矩阵，则 $A^{\mathrm{T}}$ 与 $A$ 的特征值相同。`,
      ans: true,
      exp: String.raw`用特征方程 $|A-\lambda E|=|(A-\lambda E)^T|$、特征值的多项式关系、矩阵秩与特征子空间维数讨论。`,
      rubric: []
    },
    {
      id: 'ch5-1-q8',
      point: ['第5章 相似矩阵及二次型', '特征值的性质与证明'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：设 $n$ 阶矩阵 $A,B$ 满足 $R(A)+R(B)<n$，则 $A$ 与 $B$ 有公共的特征值和公共的特征向量。`,
      ans: true,
      exp: String.raw`用特征方程 $|A-\lambda E|=|(A-\lambda E)^T|$、特征值的多项式关系、矩阵秩与特征子空间维数讨论。`,
      rubric: []
    },
    {
      id: 'ch5-1-q9',
      point: ['第5章 相似矩阵及二次型', '特征值的性质与证明'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若矩阵 $A$ 满足 $A^2-3A+2E=O$，则 $A$ 的特征值只能取 $1$ 或 $2$。`,
      ans: true,
      exp: String.raw`用特征方程 $|A-\lambda E|=|(A-\lambda E)^T|$、特征值的多项式关系、矩阵秩与特征子空间维数讨论。`,
      rubric: []
    },
    {
      id: 'ch5-1-q10',
      point: ['第5章 相似矩阵及二次型', '特征值的性质与证明'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若 $A$ 为正交矩阵且 $|A|=-1$，则 $\lambda=-1$ 是 $A$ 的特征值。`,
      ans: true,
      exp: String.raw`用特征方程 $|A-\lambda E|=|(A-\lambda E)^T|$、特征值的多项式关系、矩阵秩与特征子空间维数讨论。`,
      rubric: []
    },
    {
      id: 'ch5-1-q11',
      point: ['第5章 相似矩阵及二次型', '特征值的性质与证明'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若 $\lambda\ne0$ 是 $AB$ 的特征值，则 $\lambda$ 也是 $BA$ 的特征值。`,
      ans: true,
      exp: String.raw`用特征方程 $|A-\lambda E|=|(A-\lambda E)^T|$、特征值的多项式关系、矩阵秩与特征子空间维数讨论。`,
      rubric: []
    },
    {
      id: 'ch5-1-q12',
      point: ['第5章 相似矩阵及二次型', '用特征值求矩阵多项式的行列式'],
      type: 'fill',
      score: 2,
      q: String.raw`已知 $3$ 阶矩阵 $A$ 的特征值为 $1,2,3$，则 $|A^*-5A^2+7A|=$______。`,
      ans: String.raw`$18$`,
      exp: String.raw`由特征值写出 $A^*$ 与多项式 $f(A)$ 的特征值，行列式等于特征值之积。`,
      rubric: []
    },
    {
      id: 'ch5-1-q13',
      point: ['第5章 相似矩阵及二次型', '用特征值求矩阵多项式的行列式'],
      type: 'fill',
      score: 2,
      q: String.raw`已知 $3$ 阶矩阵 $A$ 的特征值为 $1,2,-3$，则 $|A^*+3A+2E|=$______。`,
      ans: String.raw`$25$`,
      exp: String.raw`由特征值写出 $A^*$ 与多项式 $f(A)$ 的特征值，行列式等于特征值之积。`,
      rubric: []
    },
    {
      id: 'ch5-1-q14',
      point: ['第5章 相似矩阵及二次型', '矩阵相似的证明'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：设 $A,B$ 都是 $n$ 阶矩阵且 $A$ 可逆，则 $AB$ 与 $BA$ 相似。`,
      ans: true,
      exp: String.raw`由 $A$ 可逆，$AB=A(BA)A^{-1}$ 即得 $AB\sim BA$。`,
      rubric: []
    },
    {
      id: 'ch5-1-q15',
      point: ['第5章 相似矩阵及二次型', '相似对角化求参数'],
      type: 'choice',
      score: 2,
      q: String.raw`设矩阵 $A=\begin{pmatrix}2&0&1\\3&1&x\\4&0&5\end{pmatrix}$ 可相似对角化，则 $x=$（　）。`,
      opts: [String.raw`$3$`, String.raw`$-3$`, String.raw`$0$`, String.raw`$4$`],
      ans: 'A',
      exp: String.raw`可相似对角化需有 $n$ 个线性无关特征向量（重根的特征子空间维数等于重数）；由 $Ap=\lambda p$ 解参数。`,
      rubric: []
    },
    {
      id: 'ch5-1-q16',
      point: ['第5章 相似矩阵及二次型', '相似对角化求参数'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：已知 $\boldsymbol{p}=(1,1,-1)^{\mathrm{T}}$ 是 $A=\begin{pmatrix}2&-1&2\\5&a&3\\-1&b&-2\end{pmatrix}$ 的特征向量，则 $A$ 不能相似于对角阵。`,
      ans: true,
      exp: String.raw`可相似对角化需有 $n$ 个线性无关特征向量（重根的特征子空间维数等于重数）；由 $Ap=\lambda p$ 解参数。`,
      rubric: []
    },
    {
      id: 'ch5-1-q17',
      point: ['第5章 相似矩阵及二次型', '相似对角化的应用'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $A=\begin{pmatrix} 1 & 4 & 2 \\ 0 & -3 & 4 \\ 0 & 4 & 3 \end{pmatrix}$，求 $A^{100}$.`,
      ans: String.raw`利用矩阵 $\boldsymbol{A}$ 的相似对角阵来求 $\boldsymbol{A}^{100}$.
(1) 求 $\boldsymbol{A}$ 的特征值：
$$|\boldsymbol{A}-\lambda\boldsymbol{E}|=\begin{vmatrix}1-\lambda&4&2\\0&-3-\lambda&4\\0&4&3-\lambda\end{vmatrix}=(1-\lambda)\begin{vmatrix}-3-\lambda&4\\4&3-\lambda\end{vmatrix}=(1-\lambda)(\lambda-5)(\lambda+5),$$
所以 $\boldsymbol{A}$ 的特征值为 $\lambda_1=-5,\lambda_2=1,\lambda_3=5$，并且它们互不相同，由定理 4 的推论知 $\boldsymbol{A}$ 可对角化.
(2) 对应 $\lambda_1=-5$，解方程 $(\boldsymbol{A}+5\boldsymbol{E})\boldsymbol{x}=\boldsymbol{0}$，由
$$\boldsymbol{A}+5\boldsymbol{E}=\begin{pmatrix}6&4&2\\0&2&4\\0&4&8\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}6&0&-6\\0&1&2\\0&0&0\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}1&0&-1\\0&1&2\\0&0&0\end{pmatrix}$$
得特征向量 $\boldsymbol{p}_1=(1,-2,1)^{\mathrm{T}}$；
对应 $\lambda_2=1$，解方程 $(\boldsymbol{A}-\boldsymbol{E})\boldsymbol{x}=\boldsymbol{0}$，由
$$\boldsymbol{A}-\boldsymbol{E}=\begin{pmatrix}0&4&2\\0&-4&4\\0&4&2\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}0&1&-1\\0&2&1\\0&0&0\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}$$
得特征向量 $\boldsymbol{p}_2=(1,0,0)^{\mathrm{T}}$；
对应 $\lambda_3=5$，解方程 $(\boldsymbol{A}-5\boldsymbol{E})\boldsymbol{x}=\boldsymbol{0}$，由
$$\boldsymbol{A}-5\boldsymbol{E}=\begin{pmatrix}-4&4&2\\0&-8&4\\0&4&-2\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}2&-2&-1\\0&-2&1\\0&0&0\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}1&-2&0\\0&-2&1\\0&0&0\end{pmatrix}$$
得特征向量 $\boldsymbol{p}_3=(2,1,2)^{\mathrm{T}}$.
(3) 令
$$\boldsymbol{P}=(\boldsymbol{p}_1,\boldsymbol{p}_2,\boldsymbol{p}_3)=\begin{pmatrix}1&2&2\\-2&0&1\\1&0&2\end{pmatrix},$$
则由定理 2，$\boldsymbol{P}$ 为可逆矩阵，且
$$\boldsymbol{P}^{-1}\boldsymbol{AP}=\boldsymbol{\Lambda}=\operatorname{diag}(-5,1,5),$$
于是
$$\boldsymbol{A}=\boldsymbol{P}\boldsymbol{\Lambda}\boldsymbol{P}^{-1}\Rightarrow\boldsymbol{A}^{100}=\boldsymbol{P}\boldsymbol{\Lambda}^{100}\boldsymbol{P}^{-1}.$$
求出 $\boldsymbol{P}^{-1}=\dfrac{1}{5}\begin{pmatrix}0&-2&1\\5&0&-5\\0&1&2\end{pmatrix}$，代入得
$$\begin{aligned}\boldsymbol{A}^{100}&=\frac{1}{5}\begin{pmatrix}1&2&2\\-2&0&1\\1&0&2\end{pmatrix}\begin{pmatrix}5^{100}&&\\&1&\\&&5^{100}\end{pmatrix}\begin{pmatrix}0&-2&1\\5&0&-5\\0&1&2\end{pmatrix}\\&=\frac{1}{5}\begin{pmatrix}5^{100}&1&2\cdot5^{100}\\-2\cdot5^{100}&0&5^{100}\\5^{100}&0&2\cdot5^{100}\end{pmatrix}\begin{pmatrix}0&-2&1\\5&0&-5\\0&1&2\end{pmatrix}\end{aligned}$$
$$=\begin{pmatrix}1&0&5^{100}-1\\0&5^{100}&0\\0&0&5^{100}\end{pmatrix}.$$`,
      exp: String.raw`求特征值与特征向量，写 $A=P\Lambda P^{-1}$ 后求 $A^n$；人口转移构造矩阵模型并用特征值分解。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q18',
      point: ['第5章 相似矩阵及二次型', '相似对角化的应用'],
      type: 'calc',
      score: 10,
      q: String.raw`在某国，每年有比例为 $p$ 的农村居民移居城镇，有比例为 $q$ 的城镇居民移居农村. 假设该国总人口数不变，且上述人口迁移的规律也不变. 把 $n$ 年后农村人口和城镇人口占总人口的比例依次记为 $x_n$ 和 $y_n$（$x_n+y_n=1$）.
(1) 求关系式 $\begin{pmatrix} x_{n+1} \\ y_{n+1} \end{pmatrix}=A\begin{pmatrix} x_n \\ y_n \end{pmatrix}$ 中的矩阵 $A$；
(2) 设目前农村人口与城镇人口相等，即 $\begin{pmatrix} x_0 \\ y_0 \end{pmatrix}=\begin{pmatrix} 0.5 \\ 0.5 \end{pmatrix}$，求 $\begin{pmatrix} x_n \\ y_n \end{pmatrix}$.`,
      ans: String.raw`(1) 这是一个应用问题. 关系式
$$\binom{x_{n+1}}{y_{n+1}}=\boldsymbol{A}\binom{x_n}{y_n}$$
可看作是向量 $\dbinom{x_n}{y_n}$ 到 $\dbinom{x_{n+1}}{y_{n+1}}$ 的递推关系式，从而有
$$\binom{x_n}{y_n}=\boldsymbol{A}\binom{x_{n-1}}{y_{n-1}}=\cdots=\boldsymbol{A}^n\binom{x_0}{y_0}=\frac{1}{2}\boldsymbol{A}^n\binom{1}{1},$$
即把应用问题归结为求 $\boldsymbol{A}$ 的幂 $\boldsymbol{A}^n$. 遵循这一思路，先求 $\boldsymbol{A}$. 由题设，有
$$\begin{cases}x_{n+1}=(1-p)x_n+qy_n,\\y_{n+1}=px_n+(1-q)y_n\end{cases}\Rightarrow\binom{x_{n+1}}{y_{n+1}}=\begin{pmatrix}1-p&q\\p&1-q\end{pmatrix}\binom{x_n}{y_n},$$
故
$$\boldsymbol{A}=\begin{pmatrix}1-p&q\\p&1-q\end{pmatrix}.$$
(2) 再求 $\boldsymbol{A}$ 的特征值和特征向量. 易求得 $\boldsymbol{A}$ 的特征值 $\lambda_1=1,\lambda_2=1-p-q$.
对应于 $\lambda_1=1$ 的特征向量为 $\boldsymbol{\xi}_1=(q,p)^{\mathrm{T}}$；对应于 $\lambda_2=1-p-q$ 的特征向量为 $\boldsymbol{\xi}_2=(-1,1)^{\mathrm{T}}$. 令 $\boldsymbol{P}=(\boldsymbol{\xi}_1,\boldsymbol{\xi}_2)$，则 $\boldsymbol{P}$ 可逆，且 $\boldsymbol{P}^{-1}\boldsymbol{AP}=\operatorname{diag}(1,r)$，其中 $r=1-p-q$. 因此
$$\boldsymbol{A}=\boldsymbol{P}\begin{pmatrix}1&0\\0&r\end{pmatrix}\boldsymbol{P}^{-1}$$
$$\Rightarrow\binom{x_n}{y_n}=\boldsymbol{A}^n\binom{x_0}{y_0}=\boldsymbol{P}\begin{pmatrix}1&0\\0&r^n\end{pmatrix}\boldsymbol{P}^{-1}\binom{x_0}{y_0}$$
$$=\frac{1}{2(p+q)}\binom{2q+(p-q)r^n}{2p+(q-p)r^n},\quad r=1-p-q.$$`,
      exp: String.raw`求特征值与特征向量，写 $A=P\Lambda P^{-1}$ 后求 $A^n$；人口转移构造矩阵模型并用特征值分解。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch5-1-q19',
      point: ['第5章 相似矩阵及二次型', '对称矩阵的正交对角化'],
      type: 'calc',
      score: 10,
      q: String.raw`试求一个正交的相似变换矩阵，将下列对称矩阵化为对角矩阵：
$$(1)\ \begin{pmatrix} 2 & -2 & 0 \\ -2 & 1 & -2 \\ 0 & -2 & 0 \end{pmatrix};\quad (2)\ \begin{pmatrix} 2 & 2 & -2 \\ 2 & 5 & -4 \\ -2 & -4 & 5 \end{pmatrix}.$$`,
      ans: String.raw`(1) 先求特征值：
$$\begin{aligned}|\boldsymbol{A}-\lambda\boldsymbol{E}|&=\begin{vmatrix}2-\lambda&-2&0\\-2&1-\lambda&-2\\0&-2&-\lambda\end{vmatrix}=-\lambda(1-\lambda)(2-\lambda)-4(2-\lambda)+4\lambda\\&=-\lambda(1-\lambda)(2-\lambda)-8(1-\lambda)=(1-\lambda)(\lambda-4)(\lambda+2),\end{aligned}$$
所以 $\boldsymbol{A}$ 的特征值为 $\lambda_1=-2,\lambda_2=1,\lambda_3=4$.
再求特征向量：
对应 $\lambda_1=-2$，解方程 $(\boldsymbol{A}+2\boldsymbol{E})\boldsymbol{x}=\boldsymbol{0}$，由
$$\boldsymbol{A}+2\boldsymbol{E}=\begin{pmatrix}4&-2&0\\-2&3&-2\\0&-2&2\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}-2&3&-2\\0&4&-4\\0&1&-1\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}-2&0&1\\0&1&-1\\0&0&0\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}-2&1&0\\0&1&-1\\0&0&0\end{pmatrix}$$
得单位特征向量 $\boldsymbol{p}_1=\dfrac{1}{3}(1,2,2)^{\mathrm{T}}$；
对应 $\lambda_2=1$，解方程 $(\boldsymbol{A}-\boldsymbol{E})\boldsymbol{x}=\boldsymbol{0}$，由
$$\boldsymbol{A}-\boldsymbol{E}=\begin{pmatrix}1&-2&0\\-2&0&-2\\0&-2&-1\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}1&-2&0\\0&-4&-2\\0&-2&-1\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}1&-2&0\\0&2&1\\0&0&0\end{pmatrix}$$
得单位特征向量 $\boldsymbol{p}_2=\dfrac{1}{3}(2,1,-2)^{\mathrm{T}}$；
对应 $\lambda_3=4$，解方程 $(\boldsymbol{A}-4\boldsymbol{E})\boldsymbol{x}=\boldsymbol{0}$，由
$$\boldsymbol{A}-4\boldsymbol{E}=\begin{pmatrix}-2&-2&0\\-2&-3&-2\\0&-2&-4\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}1&1&0\\0&-1&-2\\0&-2&-4\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}1&0&-2\\0&1&2\\0&0&0\end{pmatrix}$$
得单位特征向量 $\boldsymbol{p}_3=\dfrac{1}{3}(2,-2,1)^{\mathrm{T}}$.
令
$$\boldsymbol{P}=(\boldsymbol{p}_1,\boldsymbol{p}_2,\boldsymbol{p}_3)=\frac{1}{3}\begin{pmatrix}1&2&2\\2&1&-2\\2&-2&1\end{pmatrix},$$
则 $\boldsymbol{P}$ 是正交阵，且有
$$\boldsymbol{P}^{-1}\boldsymbol{AP}=\boldsymbol{P}^{\mathrm{T}}\boldsymbol{AP}=\begin{pmatrix}-2&&\\&1&\\&&4\end{pmatrix}.$$
(2) $\det(\boldsymbol{A}-\lambda\boldsymbol{E})=\begin{vmatrix}2-\lambda&2&-2\\2&5-\lambda&-4\\-2&-4&5-\lambda\end{vmatrix}\xlongequal[c_3-c_2]{r_2+r_3}\begin{vmatrix}2-\lambda&2&-4\\0&1-\lambda&0\\-2&-4&9-\lambda\end{vmatrix}$
$$=(1-\lambda)\begin{vmatrix}2-\lambda&-4\\-2&9-\lambda\end{vmatrix}=-(1-\lambda)^2(\lambda-10),$$
所以 $\boldsymbol{A}$ 的特征值为 $\lambda_1=10,\lambda_2=\lambda_3=1$（二重根）.
对应 $\lambda_1=10$，解方程 $(\boldsymbol{A}-10\boldsymbol{E})\boldsymbol{x}=\boldsymbol{0}$，由
$$\boldsymbol{A}-10\boldsymbol{E}=\begin{pmatrix}-8&2&-2\\2&-5&-4\\-2&-4&-5\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}2&-5&-4\\0&-9&-9\\0&-18&-18\end{pmatrix}$$
$$\overset{r}{\sim}\begin{pmatrix}2&0&1\\0&1&1\\0&0&0\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}-2&1&0\\2&0&1\\0&0&0\end{pmatrix}$$
得单位特征向量 $\boldsymbol{p}_1=\dfrac{1}{3}(1,2,-2)^{\mathrm{T}}$.
对应 $\lambda_2=\lambda_3=1$，解方程 $(\boldsymbol{A}-\boldsymbol{E})\boldsymbol{x}=\boldsymbol{0}$，由
$$\boldsymbol{A}-\boldsymbol{E}=\begin{pmatrix}1&2&-2\\2&4&-4\\-2&-4&4\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}1&2&-2\\0&0&0\\0&0&0\end{pmatrix}$$
得线性无关特征向量：$\boldsymbol{a}_1=\begin{pmatrix}0\\1\\1\end{pmatrix},\boldsymbol{a}_2=\begin{pmatrix}2\\0\\1\end{pmatrix}$. 将 $\boldsymbol{a}_1$ 和 $\boldsymbol{a}_2$ 正交化得
$$\boldsymbol{b}_1=\boldsymbol{a}_1=\begin{pmatrix}0\\1\\1\end{pmatrix},\ \boldsymbol{b}_2=\boldsymbol{a}_2-\frac{[\boldsymbol{b}_1,\boldsymbol{a}_2]}{[\boldsymbol{b}_1,\boldsymbol{b}_1]}\boldsymbol{b}_1=\begin{pmatrix}2\\0\\1\end{pmatrix}-\frac{1}{2}\begin{pmatrix}0\\1\\1\end{pmatrix}=\frac{1}{2}\begin{pmatrix}4\\-1\\1\end{pmatrix}.$$
再分别单位化得：$\boldsymbol{p}_2=\dfrac{1}{\sqrt2}(0,1,1)^{\mathrm{T}},\boldsymbol{p}_3=\dfrac{1}{3\sqrt2}(4,-1,1)^{\mathrm{T}}$.
令
$$\boldsymbol{P}=(\boldsymbol{p}_1,\boldsymbol{p}_2,\boldsymbol{p}_3)=\begin{pmatrix}\dfrac13&0&\dfrac{4}{3\sqrt2}\\[4pt]\dfrac23&\dfrac{1}{\sqrt2}&-\dfrac{1}{3\sqrt2}\\[4pt]-\dfrac23&\dfrac{1}{\sqrt2}&\dfrac{1}{3\sqrt2}\end{pmatrix},$$
则 $\boldsymbol{P}$ 是正交阵，且有 $\boldsymbol{P}^{-1}\boldsymbol{AP}=\boldsymbol{P}^{\mathrm{T}}\boldsymbol{AP}=\begin{pmatrix}10&&\\&1&\\&&1\end{pmatrix}$.`,
      exp: String.raw`对称矩阵不同特征值的特征向量正交，重根用施密特正交化，再单位化组成正交矩阵 $P$，使 $P^{-1}AP=\Lambda$。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch5-1-q20',
      point: ['第5章 相似矩阵及二次型', '对称矩阵的正交对角化'],
      type: 'calc',
      score: 8,
      q: String.raw`设矩阵 $A=\begin{pmatrix} 1 & -2 & -4 \\ -2 & x & -2 \\ -4 & -2 & 1 \end{pmatrix}$ 与 $\Lambda=\begin{pmatrix} 5 & & \\ & -4 & \\ & & y \end{pmatrix}$ 相似，求 $x,y$；并求一个正交矩阵 $P$，使 $P^{-1}AP=\Lambda$.`,
      ans: String.raw`先求 $x,y$：
因 $\boldsymbol{A}$ 与 $\boldsymbol{\Lambda}$ 相似，故 $\boldsymbol{A}$ 的特征值是 $5,-4,y$. 由特征值性质知
$$5+(-4)+y=\boldsymbol{A}\ \text{的特征值之和}=\boldsymbol{A}\ \text{的对角元之和}=2+x,$$
得 $y=1+x$.
因 $\lambda=-4$ 是 $\boldsymbol{A}$ 的特征值，有 $|\boldsymbol{A}+4\boldsymbol{E}|=0$. 由
$$|\boldsymbol{A}+4\boldsymbol{E}|=\begin{vmatrix}5&-2&-4\\-2&x+4&-2\\-4&-2&5\end{vmatrix}\xlongequal{r_3-r_1}\begin{vmatrix}5&-2&-4\\-2&x+4&-2\\-9&0&9\end{vmatrix}\xlongequal{c_1+c_3}\begin{vmatrix}1&-2&-4\\-4&x+4&-2\\0&0&9\end{vmatrix}=9(x-4),$$
得 $x=4$. 再代入 $y=1+x$，得 $y=5$. 于是 $\boldsymbol{A}$ 的特征值为 $\lambda_1=\lambda_3=5,\lambda_2=-4$.
再求正交阵 $\boldsymbol{P}$.
对应于 $\lambda_1=\lambda_3=5$，解方程 $(\boldsymbol{A}-5\boldsymbol{E})\boldsymbol{x}=\boldsymbol{0}$，由
$$\boldsymbol{A}-5\boldsymbol{E}=\begin{pmatrix}-4&-2&-4\\-2&-1&-2\\-4&-2&-4\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}2&1&2\\0&0&0\\0&0&0\end{pmatrix}$$
得基础解系 $\boldsymbol{\xi}_1=(1,0,-1)^{\mathrm{T}},\boldsymbol{\xi}_3=(1,-2,0)^{\mathrm{T}}$. 把它们正交化、单位化，得
$$\boldsymbol{p}_1=\frac{1}{\sqrt2}\begin{pmatrix}1\\0\\-1\end{pmatrix},\ \boldsymbol{p}_3=\frac{1}{3\sqrt2}\begin{pmatrix}1\\-4\\1\end{pmatrix};$$
对应于 $\lambda_2=-4$ 解方程 $(\boldsymbol{A}+4\boldsymbol{E})\boldsymbol{x}=\boldsymbol{0}$，由
$$\boldsymbol{A}+4\boldsymbol{E}=\begin{pmatrix}5&-2&-4\\-2&8&-2\\-4&-2&5\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}5&-2&-4\\18&0&-18\\-9&0&9\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}1&0&-1\\0&-2&1\\0&0&0\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}1&-2&0\\0&-2&1\\0&0&0\end{pmatrix}$$
得单位特征向量 $\boldsymbol{p}_2=\dfrac{1}{3}(2,1,2)^{\mathrm{T}}$.
令 $\boldsymbol{P}=(\boldsymbol{p}_1,\boldsymbol{p}_2,\boldsymbol{p}_3)=\begin{pmatrix}\dfrac{1}{\sqrt2}&\dfrac23&\dfrac{1}{3\sqrt2}\\[4pt]0&\dfrac13&-\dfrac{4}{3\sqrt2}\\[4pt]-\dfrac{1}{\sqrt2}&\dfrac23&\dfrac{1}{3\sqrt2}\end{pmatrix}$，则 $\boldsymbol{P}$ 是正交阵，且有
$$\boldsymbol{P}^{-1}\boldsymbol{AP}=\boldsymbol{P}^{\mathrm{T}}\boldsymbol{AP}=\boldsymbol{\Lambda}.$$
注　(1) 在寻找 $x,y$ 的关系式时，题解中用了 $\boldsymbol{A}$ 的对角元之和 $=\boldsymbol{\Lambda}$ 的对角元之和以及 $|\boldsymbol{A}+4\boldsymbol{E}|=0$，也可利用特征值的另一性质：$|\boldsymbol{A}|=\boldsymbol{A}$ 的特征值之积 $=\boldsymbol{\Lambda}$ 的特征值之积 $=|\boldsymbol{\Lambda}|$，得 $3x+8=4y$. 但由 $|\boldsymbol{A}-5\boldsymbol{E}|=0$ 不能得到 $x,y$ 的关系式，因 $|\boldsymbol{A}-5\boldsymbol{E}|\equiv0$.
(2) 因相似对角阵 $\boldsymbol{\Lambda}$ 是给定的，所以要注意 $\boldsymbol{P}$ 中列向量的排列与 $\boldsymbol{\Lambda}$ 中对角元对应.`,
      exp: String.raw`对称矩阵不同特征值的特征向量正交，重根用施密特正交化，再单位化组成正交矩阵 $P$，使 $P^{-1}AP=\Lambda$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q21',
      point: ['第5章 相似矩阵及二次型', '由特征值与特征向量反求矩阵'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $3$ 阶矩阵 $A$ 的特征值为 $\lambda_1=2,\lambda_2=-2,\lambda_3=1$，对应的特征向量依次为
$$\boldsymbol{p}_1=\begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix},\ \boldsymbol{p}_2=\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix},\ \boldsymbol{p}_3=\begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix},$$
求 $A$.`,
      ans: String.raw`因 $\boldsymbol{A}$ 的特征值互异，故由定理 2，知向量组 $\boldsymbol{p}_1,\boldsymbol{p}_2,\boldsymbol{p}_3$ 线性无关，于是若记矩阵 $\boldsymbol{P}=(\boldsymbol{p}_1,\boldsymbol{p}_2,\boldsymbol{p}_3)$，则 $\boldsymbol{P}$ 为可逆矩阵，且有
$$\boldsymbol{P}^{-1}\boldsymbol{AP}=\operatorname{diag}(2,-2,1)$$
$\Rightarrow\boldsymbol{A}=\boldsymbol{P}\operatorname{diag}(2,-2,1)\boldsymbol{P}^{-1}$，
用初等行变换求得 $\boldsymbol{P}^{-1}=\begin{pmatrix}-1&1&0\\1&-1&1\\0&1&-1\end{pmatrix}$. 于是
$$\boldsymbol{A}=\begin{pmatrix}0&1&1\\1&1&1\\1&1&0\end{pmatrix}\begin{pmatrix}2&0&0\\0&-2&0\\0&0&1\end{pmatrix}\begin{pmatrix}-1&1&0\\1&-1&1\\0&1&-1\end{pmatrix}=\begin{pmatrix}-2&3&-3\\-4&5&-3\\-4&4&-2\end{pmatrix}.$$`,
      exp: String.raw`按 $A=P\Lambda P^{-1}$ 求 $A$；对称矩阵利用不同特征向量正交补出第三个特征向量。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q22',
      point: ['第5章 相似矩阵及二次型', '由特征值与特征向量反求矩阵'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $3$ 阶对称矩阵 $A$ 的特征值为 $\lambda_1=1,\lambda_2=-1,\lambda_3=0$，对应 $\lambda_1,\lambda_2$ 的特征向量依次为
$$\boldsymbol{p}_1=\begin{pmatrix} 1 \\ 2 \\ 2 \end{pmatrix},\ \boldsymbol{p}_2=\begin{pmatrix} 2 \\ 1 \\ -2 \end{pmatrix},$$
求 $A$.`,
      ans: String.raw`因 $\boldsymbol{A}$ 对称，由定理 5，有正交阵 $\boldsymbol{Q}=(\boldsymbol{q}_1,\boldsymbol{q}_2,\boldsymbol{q}_3)$，使 $\boldsymbol{Q}^{\mathrm{T}}\boldsymbol{AQ}=\boldsymbol{Q}^{-1}\boldsymbol{AQ}=\operatorname{diag}(1,-1,0)$. 显然 $\boldsymbol{q}_1,\boldsymbol{q}_2$ 可依次取为 $\boldsymbol{p}_1,\boldsymbol{p}_2$ 的单位化向量，即
$$\boldsymbol{q}_1=\frac13\begin{pmatrix}1\\2\\2\end{pmatrix},\ \boldsymbol{q}_2=\frac13\begin{pmatrix}2\\1\\-2\end{pmatrix};$$
$\boldsymbol{q}_3$ 与 $\boldsymbol{p}_1,\boldsymbol{p}_2$ 正交，于是 $\boldsymbol{q}_3$ 可取为方程 $\begin{pmatrix}\boldsymbol{p}_1^{\mathrm{T}}\\\boldsymbol{p}_2^{\mathrm{T}}\end{pmatrix}\boldsymbol{x}=\boldsymbol{0}$ 的单位解向量.
由
$$\begin{pmatrix}\boldsymbol{p}_1^{\mathrm{T}}\\\boldsymbol{p}_2^{\mathrm{T}}\end{pmatrix}=\begin{pmatrix}1&2&2\\2&1&-2\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}1&0&-2\\0&1&2\end{pmatrix}$$
可知 $\boldsymbol{q}_3=\dfrac13(2,-2,1)^{\mathrm{T}}$. 于是
$$\begin{aligned}\boldsymbol{A}&=\boldsymbol{Q}\operatorname{diag}(1,-1,0)\boldsymbol{Q}^{\mathrm{T}}\\&=\frac{1}{9}\begin{pmatrix}1&2&2\\2&1&-2\\2&-2&1\end{pmatrix}\begin{pmatrix}1&0&0\\0&-1&0\\0&0&0\end{pmatrix}\begin{pmatrix}1&2&2\\2&1&-2\\2&-2&1\end{pmatrix}=\frac{1}{3}\begin{pmatrix}-1&0&2\\0&1&2\\2&2&0\end{pmatrix}.\end{aligned}$$`,
      exp: String.raw`按 $A=P\Lambda P^{-1}$ 求 $A$；对称矩阵利用不同特征向量正交补出第三个特征向量。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q23',
      point: ['第5章 相似矩阵及二次型', '由特征值与特征向量反求矩阵'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $3$ 阶对称矩阵 $A$ 的特征值为 $\lambda_1=6,\lambda_2=\lambda_3=3$，与特征值 $\lambda_1=6$ 对应的特征向量为 $\boldsymbol{p}_1=(1,1,1)^{\mathrm{T}}$，求 $A$.`,
      ans: String.raw`用与前两题相同的方法，这是求解本题及类似题型的基本方法.
(1) 求 $\boldsymbol{A}$ 的对应于特征值 $3$ 的两个线性无关的特征向量 $\boldsymbol{p}_2,\boldsymbol{p}_3$. 由对称阵特征向量的性质知，$\boldsymbol{p}_1$ 与 $\boldsymbol{p}_2$ 和 $\boldsymbol{p}_3$ 都正交，即有
$$\begin{cases}\boldsymbol{p}_1^{\mathrm{T}}\boldsymbol{p}_2=0,\\\boldsymbol{p}_1^{\mathrm{T}}\boldsymbol{p}_3=0,\end{cases}$$
其系数矩阵 $\boldsymbol{p}_1^{\mathrm{T}}$ 的秩等于 $1$. 于是，$\boldsymbol{p}_2,\boldsymbol{p}_3$ 是它的一个基础解系，取其为
$$\boldsymbol{p}_2=\begin{pmatrix}-1\\1\\0\end{pmatrix},\ \boldsymbol{p}_3=\begin{pmatrix}-1\\0\\1\end{pmatrix}.$$
(2) 把向量组 $\boldsymbol{p}_2,\boldsymbol{p}_3$ 用施密特方法正交化，得
$$\tilde{\boldsymbol{p}}_2=\boldsymbol{p}_2=\begin{pmatrix}-1\\1\\0\end{pmatrix},\ \tilde{\boldsymbol{p}}_3=\boldsymbol{p}_3-\frac{[\tilde{\boldsymbol{p}}_2,\boldsymbol{p}_3]}{[\tilde{\boldsymbol{p}}_2,\tilde{\boldsymbol{p}}_2]}\tilde{\boldsymbol{p}}_2=\frac{1}{2}\begin{pmatrix}-1\\-1\\2\end{pmatrix}.$$
(3) 分别把向量 $\boldsymbol{p}_1,\tilde{\boldsymbol{p}}_2,\tilde{\boldsymbol{p}}_3$ 单位化，得
$$\boldsymbol{\xi}_1=\frac{1}{\sqrt3}\begin{pmatrix}1\\1\\1\end{pmatrix},\ \boldsymbol{\xi}_2=\frac{1}{\sqrt2}\begin{pmatrix}-1\\1\\0\end{pmatrix},\ \boldsymbol{\xi}_3=\frac{1}{\sqrt6}\begin{pmatrix}-1\\-1\\2\end{pmatrix}.$$
令 $\boldsymbol{Q}=(\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3)=\begin{pmatrix}\dfrac{1}{\sqrt3}&-\dfrac{1}{\sqrt2}&-\dfrac{1}{\sqrt6}\\[4pt]\dfrac{1}{\sqrt3}&\dfrac{1}{\sqrt2}&-\dfrac{1}{\sqrt6}\\[4pt]\dfrac{1}{\sqrt3}&0&\dfrac{2}{\sqrt6}\end{pmatrix}$，则 $\boldsymbol{Q}$ 为正交矩阵，并有
$$\boldsymbol{Q}^{\mathrm{T}}\boldsymbol{AQ}=\boldsymbol{Q}^{-1}\boldsymbol{AQ}=\operatorname{diag}(6,3,3),$$
于是 $\boldsymbol{A}=\boldsymbol{Q}\operatorname{diag}(6,3,3)\boldsymbol{Q}^{-1}=\boldsymbol{Q}\operatorname{diag}(6,3,3)\boldsymbol{Q}^{\mathrm{T}}=\begin{pmatrix}4&1&1\\1&4&1\\1&1&4\end{pmatrix}$.
解二　因 $\boldsymbol{A}$ 是对称阵，故存在正交阵 $\boldsymbol{Q}$，使
$$\boldsymbol{Q}^{\mathrm{T}}\boldsymbol{AQ}=\boldsymbol{Q}^{-1}\boldsymbol{AQ}=\operatorname{diag}(6,3,3)=\boldsymbol{\Lambda},$$
也即 $\boldsymbol{A}=\boldsymbol{Q}\boldsymbol{\Lambda}\boldsymbol{Q}^{\mathrm{T}}$，
并且，若 $\boldsymbol{Q}$ 按列分块为 $\boldsymbol{Q}=(\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3)$，则向量 $\boldsymbol{\xi}_1$ 是对应于特征值 $\lambda_1=6$ 的单位特征向量. 于是，由题设
$$\boldsymbol{\xi}_1=\frac{1}{\sqrt3}(1,1,1)^{\mathrm{T}}.$$
由 (5.4) 式得 $\boldsymbol{A}-3\boldsymbol{E}=\boldsymbol{Q}(\boldsymbol{\Lambda}-3\boldsymbol{E})\boldsymbol{Q}^{\mathrm{T}}$
$$=(\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3)\begin{pmatrix}3&0&0\\0&0&0\\0&0&0\end{pmatrix}\begin{pmatrix}\boldsymbol{\xi}_1^{\mathrm{T}}\\\boldsymbol{\xi}_2^{\mathrm{T}}\\\boldsymbol{\xi}_3^{\mathrm{T}}\end{pmatrix}=3(\boldsymbol{\xi}_1,\boldsymbol{0},\boldsymbol{0})\begin{pmatrix}\boldsymbol{\xi}_1^{\mathrm{T}}\\\boldsymbol{\xi}_2^{\mathrm{T}}\\\boldsymbol{\xi}_3^{\mathrm{T}}\end{pmatrix}$$
$$=3\boldsymbol{\xi}_1\boldsymbol{\xi}_1^{\mathrm{T}}\xlongequal[(5.5)\text{ 代入}]{}\frac{1}{3}\begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix},$$
于是
$$\boldsymbol{A}=\begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix}+3\boldsymbol{E}=\begin{pmatrix}4&1&1\\1&4&1\\1&1&4\end{pmatrix}.$$
注　(1) 第 21,22,23 题都是矩阵对角化（特别是对称阵对角化）理论的应用. 比较三题所给条件：第 21 题知 3 个特征值及 3 个特征向量；第 22 题知 3 个特征值及 2 个特征向量，且知 $\boldsymbol{A}$ 对称；第 23 题知一个二重特征值和一个单重特征值及其特征向量，且知 $\boldsymbol{A}$ 对称. 由第 21 题的解法，再利用对称阵的特征向量正交性，便可得第 22,23 题的解法.
(2) 第 22 题解中，在写出单位特征向量 $\boldsymbol{q}_1,\boldsymbol{q}_2$ 后，由 (5.3) 式有
$$\boldsymbol{A}=\boldsymbol{Q}\operatorname{diag}(1,-1,0)\boldsymbol{Q}^{\mathrm{T}}=(\boldsymbol{q}_1,\boldsymbol{q}_2,\boldsymbol{q}_3)\begin{pmatrix}1&0&0\\0&-1&0\\0&0&0\end{pmatrix}\begin{pmatrix}\boldsymbol{q}_1^{\mathrm{T}}\\\boldsymbol{q}_2^{\mathrm{T}}\\\boldsymbol{q}_3^{\mathrm{T}}\end{pmatrix}=\boldsymbol{q}_1\boldsymbol{q}_1^{\mathrm{T}}-\boldsymbol{q}_2\boldsymbol{q}_2^{\mathrm{T}},$$
由此可知对应 $\lambda_3=0$ 的特征向量 $\boldsymbol{q}_3$ 是不必具体求出的，因为这时 $\boldsymbol{A}$ 已由 $\boldsymbol{q}_1,\boldsymbol{q}_2$ 确定了. 这是由 $0$ 是 $\boldsymbol{A}$ 的特征值这一特殊情况所带来的方便之处. 由此启发得出第 23 题的解二：把求矩阵 $\boldsymbol{A}$ 转换成求 $\boldsymbol{A}-3\boldsymbol{E}$，因为 $0$ 是 $\boldsymbol{A}-3\boldsymbol{E}$ 的二重特
征值.`,
      exp: String.raw`按 $A=P\Lambda P^{-1}$ 求 $A$；对称矩阵利用不同特征向量正交补出第三个特征向量。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q24',
      point: ['第5章 相似矩阵及二次型', '秩 1 矩阵的特征值'],
      type: 'fill',
      score: 2,
      q: String.raw`设 $\boldsymbol{a}\neq\boldsymbol{0}$，$A=\boldsymbol{aa}^{\mathrm{T}}$，则 $A$ 的非零特征值为______。`,
      ans: String.raw`$\boldsymbol{a}^{\mathrm{T}}\boldsymbol{a}$`,
      exp: String.raw`$A=aa^T$ 的秩为 $1$，非零特征值为 $\mathrm{tr}A=a^Ta$，零为 $n-1$ 重特征值，特征向量由 $a^Tx=0$ 给出。`,
      rubric: []
    },
    {
      id: 'ch5-1-q25',
      point: ['第5章 相似矩阵及二次型', '矩阵多项式与特征值'],
      type: 'calc',
      score: 10,
      q: String.raw`(1) 设 $A=\begin{pmatrix} 3 & -2 \\ -2 & 3 \end{pmatrix}$，求 $\varphi(A)=A^{10}-5A^9$；
(2) 设 $A=\begin{pmatrix} 2 & 1 & 2 \\ 1 & 2 & 2 \\ 2 & 2 & 1 \end{pmatrix}$，求 $\varphi(A)=A^{10}-6A^9+5A^8$.`,
      ans: String.raw`(1) 由 $|\boldsymbol{A}-\lambda\boldsymbol{E}|=\begin{vmatrix}3-\lambda&-2\\-2&3-\lambda\end{vmatrix}=(3-\lambda)^2-4=(1-\lambda)(5-\lambda)$，
求得 $\boldsymbol{A}$ 的特征值为 $\lambda_1=1,\lambda_2=5$.
对应 $\lambda_1=1$，解方程 $(\boldsymbol{A}-\boldsymbol{E})\boldsymbol{x}=\boldsymbol{0}$，由
$$\boldsymbol{A}-\boldsymbol{E}=\begin{pmatrix}2&-2\\-2&2\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}1&-1\\0&0\end{pmatrix}$$
得单位特征向量 $\boldsymbol{p}_1=\dfrac{1}{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix}$；
对应 $\lambda_2=5$，解方程 $(\boldsymbol{A}-5\boldsymbol{E})\boldsymbol{x}=\boldsymbol{0}$，由
$$\boldsymbol{A}-5\boldsymbol{E}=\begin{pmatrix}-2&-2\\-2&-2\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}1&1\\0&0\end{pmatrix}$$
得单位特征向量 $\boldsymbol{p}_2=\dfrac{1}{\sqrt2}\begin{pmatrix}-1\\1\end{pmatrix}$.
令 $\boldsymbol{P}=(\boldsymbol{p}_1,\boldsymbol{p}_2)=\dfrac{1}{\sqrt2}\begin{pmatrix}1&-1\\1&1\end{pmatrix}$，则 $\boldsymbol{P}$ 是正交阵，且有
$$\boldsymbol{P}^{-1}\boldsymbol{AP}=\boldsymbol{P}^{\mathrm{T}}\boldsymbol{AP}=\boldsymbol{\Lambda}=\begin{pmatrix}1&0\\0&5\end{pmatrix}\Rightarrow\boldsymbol{A}=\boldsymbol{P}\boldsymbol{\Lambda}\boldsymbol{P}^{\mathrm{T}}$$
$\Rightarrow\varphi(\boldsymbol{A})=\boldsymbol{P}\varphi(\boldsymbol{\Lambda})\boldsymbol{P}^{\mathrm{T}}$
$$=\frac{1}{2}\begin{pmatrix}1&-1\\1&1\end{pmatrix}\begin{pmatrix}\varphi(1)&0\\0&\varphi(5)\end{pmatrix}\begin{pmatrix}1&1\\-1&1\end{pmatrix}=\frac{1}{2}\begin{pmatrix}1&-1\\1&1\end{pmatrix}\begin{pmatrix}-4&0\\0&0\end{pmatrix}\begin{pmatrix}1&1\\-1&1\end{pmatrix}=-2\begin{pmatrix}1&1\\1&1\end{pmatrix}.$$
(2) $|\boldsymbol{A}-\lambda\boldsymbol{E}|=\begin{vmatrix}2-\lambda&1&2\\1&2-\lambda&2\\2&2&1-\lambda\end{vmatrix}\xlongequal{c_1+c_2+c_3}\begin{vmatrix}5-\lambda&1&2\\5-\lambda&2-\lambda&2\\5-\lambda&2&1-\lambda\end{vmatrix}$
$$=(5-\lambda)\begin{vmatrix}1&1&2\\1&2-\lambda&2\\1&2&1-\lambda\end{vmatrix}\xlongequal[r_3-r_1]{r_2-r_1}(5-\lambda)\begin{vmatrix}1&1&2\\0&1-\lambda&0\\0&1&-(1+\lambda)\end{vmatrix}$$
$$=(5-\lambda)\begin{vmatrix}1-\lambda&0\\1&-(1+\lambda)\end{vmatrix}=(1-\lambda)(1+\lambda)(\lambda-5),$$
于是 $\boldsymbol{A}$ 的特征值 $\lambda_1=-1,\lambda_2=1,\lambda_3=5$. 因为 $\boldsymbol{A}$ 是对称阵，由定理 5，存在正交阵 $\boldsymbol{Q}=(\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3)$，使
$$\boldsymbol{Q}^{\mathrm{T}}\boldsymbol{AQ}=\boldsymbol{Q}^{-1}\boldsymbol{AQ}=\operatorname{diag}(-1,1,5)=\boldsymbol{\Lambda},$$
也即 $\boldsymbol{A}=\boldsymbol{Q}\boldsymbol{\Lambda}\boldsymbol{Q}^{\mathrm{T}}$，
并且 $\boldsymbol{Q}$ 的列向量 $\boldsymbol{\xi}_i$ 是对应特征值 $\lambda_i$ 的单位特征向量，$i=1,2,3$. 从而有
$$\begin{aligned}\varphi(\boldsymbol{A})&=\boldsymbol{Q}\varphi(\boldsymbol{\Lambda})\boldsymbol{Q}^{\mathrm{T}}\\&=\boldsymbol{Q}\varphi(\operatorname{diag}(-1,1,5))\boldsymbol{Q}^{\mathrm{T}}\\&=\boldsymbol{Q}\operatorname{diag}(\varphi(-1),\varphi(1),\varphi(5))\boldsymbol{Q}^{\mathrm{T}}\\&=(\boldsymbol{\xi}_1,\boldsymbol{\xi}_2,\boldsymbol{\xi}_3)\begin{pmatrix}12&0&0\\0&0&0\\0&0&0\end{pmatrix}\begin{pmatrix}\boldsymbol{\xi}_1^{\mathrm{T}}\\\boldsymbol{\xi}_2^{\mathrm{T}}\\\boldsymbol{\xi}_3^{\mathrm{T}}\end{pmatrix}\\&=12\boldsymbol{\xi}_1\boldsymbol{\xi}_1^{\mathrm{T}},\end{aligned}$$
其中 $\varphi(x)=x^{10}-6x^9+5x^8,\varphi(-1)=12,\varphi(1)=0,\varphi(5)=0$. 这样，只需计算出 $\boldsymbol{\xi}_1$，即对应 $\lambda_1=-1$ 的单位特征向量，代入上式即得 $\varphi(\boldsymbol{A})$.
解方程 $(\boldsymbol{A}+\boldsymbol{E})\boldsymbol{x}=\boldsymbol{0}$，由
$$\boldsymbol{A}+\boldsymbol{E}\overset{r}{\sim}\begin{pmatrix}1&-1&0\\0&2&1\\0&0&0\end{pmatrix}$$
得单位特征向量 $\boldsymbol{\xi}_1=\dfrac{1}{\sqrt6}(1,1,-2)^{\mathrm{T}}$.
代入 (5.7) 式，即求得
$$\varphi(\boldsymbol{A})=2\begin{pmatrix}1&1&-2\\1&1&-2\\-2&-2&4\end{pmatrix}.$$`,
      exp: String.raw`先求特征值与特征向量，作对角化后计算 $f(A)$，或利用 $A=P\Lambda P^{-1}$。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch5-1-q26',
      point: ['第5章 相似矩阵及二次型', '二次型的矩阵表示'],
      type: 'calc',
      score: 10,
      q: String.raw`用矩阵记号表示下列二次型：
(1) $f=x^2+4xy+4y^2+2xz+z^2+4yz$；
(2) $f=x^2+y^2-7z^2-2xy-4xz-4yz$；
(3) $f=x_1^2+x_2^2+x_3^2-2x_1x_2+6x_2x_3$.`,
      ans: String.raw`(1) $f=(x,y,z)\begin{pmatrix}1&2&1\\2&4&2\\1&2&1\end{pmatrix}\begin{pmatrix}x\\y\\z\end{pmatrix}$；
(2) $f=(x,y,z)\begin{pmatrix}1&-1&-2\\-1&1&-2\\-2&-2&-7\end{pmatrix}\begin{pmatrix}x\\y\\z\end{pmatrix}$；
(3) $f=(x_1,x_2,x_3)\begin{pmatrix}1&-1&0\\-1&1&3\\0&3&1\end{pmatrix}\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}$.`,
      exp: String.raw`平方项系数放在对角元，交叉项 $a_{ij}x_ix_j$ 的系数平分到 $a_{ij}$ 与 $a_{ji}$。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 4},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q27',
      point: ['第5章 相似矩阵及二次型', '二次型的矩阵表示'],
      type: 'calc',
      score: 10,
      q: String.raw`写出下列二次型的矩阵：
$$(1)\ f(\boldsymbol{x})=\boldsymbol{x}^{\mathrm{T}}\begin{pmatrix} 2 & 1 \\ 3 & 1 \end{pmatrix}\boldsymbol{x};\qquad (2)\ f(\boldsymbol{x})=\boldsymbol{x}^{\mathrm{T}}\begin{pmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{pmatrix}\boldsymbol{x}.$$`,
      ans: String.raw`(1) 记 $\boldsymbol{x}=\begin{pmatrix}x_1\\x_2\end{pmatrix}$，则
$$\begin{aligned}f(\boldsymbol{x})&=(x_1,x_2)\begin{pmatrix}2&1\\3&1\end{pmatrix}\begin{pmatrix}x_1\\x_2\end{pmatrix}=2x_1^2+x_2^2+x_1x_2+3x_2x_1=2x_1^2+x_2^2+4x_1x_2\\&=(x_1,x_2)\begin{pmatrix}2&2\\2&1\end{pmatrix}\begin{pmatrix}x_1\\x_2\end{pmatrix},\end{aligned}$$
故 $f$ 的矩阵为 $\begin{pmatrix}2&2\\2&1\end{pmatrix}$；
(2) 与 (1) 相仿，
$$f(\boldsymbol{x})=\boldsymbol{x}^{\mathrm{T}}\begin{pmatrix}1&2&3\\4&5&6\\7&8&9\end{pmatrix}\boldsymbol{x}=\boldsymbol{x}^{\mathrm{T}}\begin{pmatrix}1&3&5\\3&5&7\\5&7&9\end{pmatrix}\boldsymbol{x},$$
故 $f$ 的矩阵为 $\begin{pmatrix}1&3&5\\3&5&7\\5&7&9\end{pmatrix}$.`,
      exp: String.raw`平方项系数放在对角元，交叉项 $a_{ij}x_ix_j$ 的系数平分到 $a_{ij}$ 与 $a_{ji}$。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch5-1-q28',
      point: ['第5章 相似矩阵及二次型', '正交变换化二次型为标准形'],
      type: 'calc',
      score: 10,
      q: String.raw`求一个正交变换化下列二次型成标准形：
(1) $f=2x_1^2+3x_2^2+3x_3^2+4x_2x_3$；
(2) $f=x_1^2+x_3^2+2x_1x_2-2x_2x_3$.`,
      ans: String.raw`(1) 二次型 $f$ 的矩阵为 $\boldsymbol{A}=\begin{pmatrix}2&0&0\\0&3&2\\0&2&3\end{pmatrix}$，
$$|\boldsymbol{A}-\lambda\boldsymbol{E}|=\begin{vmatrix}2-\lambda&0&0\\0&3-\lambda&2\\0&2&3-\lambda\end{vmatrix}=(2-\lambda)\begin{vmatrix}3-\lambda&2\\2&3-\lambda\end{vmatrix}$$
$$=(2-\lambda)(\lambda-1)(\lambda-5),$$
所以 $\boldsymbol{A}$ 的特征值为 $\lambda_1=1,\lambda_2=2,\lambda_3=5$.
对应特征值 $\lambda_1=1$，解方程 $(\boldsymbol{A}-\boldsymbol{E})\boldsymbol{x}=\boldsymbol{0}$，由
$$\boldsymbol{A}-\boldsymbol{E}=\begin{pmatrix}1&0&0\\0&2&2\\0&2&2\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}1&0&0\\0&1&1\\0&0&0\end{pmatrix}$$
得单位特征向量 $\boldsymbol{p}_1=\dfrac{1}{\sqrt2}(0,-1,1)^{\mathrm{T}}$；
对应特征值 $\lambda_2=2$，解方程 $(\boldsymbol{A}-2\boldsymbol{E})\boldsymbol{x}=\boldsymbol{0}$，由
$$\boldsymbol{A}-2\boldsymbol{E}=\begin{pmatrix}0&0&0\\0&1&2\\0&2&1\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}$$
得单位特征向量 $\boldsymbol{p}_2=(1,0,0)^{\mathrm{T}}$；
对应特征值 $\lambda_3=5$，解方程 $(\boldsymbol{A}-5\boldsymbol{E})\boldsymbol{x}=\boldsymbol{0}$，由
$$\boldsymbol{A}-5\boldsymbol{E}=\begin{pmatrix}-3&0&0\\0&-2&2\\0&2&-2\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}1&0&0\\0&1&-1\\0&0&0\end{pmatrix}$$
得单位特征向量 $\boldsymbol{p}_3=\dfrac{1}{\sqrt2}(0,1,1)^{\mathrm{T}}$.
令 $\boldsymbol{P}=(\boldsymbol{p}_1,\boldsymbol{p}_2,\boldsymbol{p}_3)=\begin{pmatrix}0&1&0\\[4pt]-\dfrac{1}{\sqrt2}&0&\dfrac{1}{\sqrt2}\\[4pt]\dfrac{1}{\sqrt2}&0&\dfrac{1}{\sqrt2}\end{pmatrix}$，则 $\boldsymbol{P}$ 为正交阵，再作正交变换 $\boldsymbol{x}=\boldsymbol{Py}$，
即 $\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}=\begin{pmatrix}0&1&0\\-\dfrac{1}{\sqrt2}&0&\dfrac{1}{\sqrt2}\\\dfrac{1}{\sqrt2}&0&\dfrac{1}{\sqrt2}\end{pmatrix}\begin{pmatrix}y_1\\y_2\\y_3\end{pmatrix}$ 或 $\begin{cases}x_1=y_2,\\[2pt]x_2=-\dfrac{1}{\sqrt2}y_1+\dfrac{1}{\sqrt2}y_3,\\[2pt]x_3=\dfrac{1}{\sqrt2}y_1+\dfrac{1}{\sqrt2}y_3,\end{cases}$
便把 $f$ 化为标准形
$$f=y_1^2+2y_2^2+5y_3^2;$$
(2) 二次型的矩阵为 $\boldsymbol{A}=\begin{pmatrix}1&1&0\\1&0&-1\\0&-1&1\end{pmatrix}$，它的特征多项式为
$$\begin{aligned}|\boldsymbol{A}-\lambda\boldsymbol{E}|&=\begin{vmatrix}1-\lambda&1&0\\1&-\lambda&-1\\0&-1&1-\lambda\end{vmatrix}\xlongequal[r_1\div(1-\lambda)]{r_1+r_3}(1-\lambda)\begin{vmatrix}1&0&1\\1&-\lambda&-1\\0&-1&1-\lambda\end{vmatrix}\\&\xlongequal{c_3-c_1}(1-\lambda)\begin{vmatrix}1&0&0\\1&-\lambda&-2\\0&-1&1-\lambda\end{vmatrix}=(1-\lambda)\begin{vmatrix}-\lambda&-2\\-1&1-\lambda\end{vmatrix}=-(\lambda-2)(\lambda-1)(\lambda+1),\end{aligned}$$
所以 $\boldsymbol{A}$ 的特征值为 $\lambda_1=2,\lambda_2=1,\lambda_3=-1$.
对应 $\lambda_1=2$，解方程 $(\boldsymbol{A}-2\boldsymbol{E})\boldsymbol{x}=\boldsymbol{0}$，由
$$\boldsymbol{A}-2\boldsymbol{E}=\begin{pmatrix}-1&1&0\\1&-2&-1\\0&-1&-1\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}1&-1&0\\0&1&1\\0&0&0\end{pmatrix}$$
得单位特征向量 $\boldsymbol{p}_1=\dfrac{1}{\sqrt3}(1,1,-1)^{\mathrm{T}}$；
对应 $\lambda_2=1$，解方程 $(\boldsymbol{A}-\boldsymbol{E})\boldsymbol{x}=\boldsymbol{0}$，由
$$\boldsymbol{A}-\boldsymbol{E}=\begin{pmatrix}0&1&0\\1&-1&-1\\0&-1&0\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}1&0&-1\\0&1&0\\0&0&0\end{pmatrix}$$
得单位特征向量 $\boldsymbol{p}_2=\dfrac{1}{\sqrt2}(1,0,1)^{\mathrm{T}}$；
对应 $\lambda_3=-1$，解方程 $(\boldsymbol{A}+\boldsymbol{E})\boldsymbol{x}=\boldsymbol{0}$，由
$$\boldsymbol{A}+\boldsymbol{E}=\begin{pmatrix}2&1&0\\1&1&-1\\0&-1&2\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}1&0&1\\1&1&-1\\0&-1&2\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}1&0&1\\0&1&-2\\0&0&0\end{pmatrix}$$
得单位特征向量 $\boldsymbol{p}_3=\dfrac{1}{\sqrt6}(-1,2,1)^{\mathrm{T}}$.
令 $\boldsymbol{P}=(\boldsymbol{p}_1,\boldsymbol{p}_2,\boldsymbol{p}_3)$，则 $\boldsymbol{P}$ 为正交阵，再作正交变换 $\boldsymbol{x}=\boldsymbol{Py}$，
即 $\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}=\begin{pmatrix}\dfrac{1}{\sqrt3}&\dfrac{1}{\sqrt2}&-\dfrac{1}{\sqrt6}\\[4pt]\dfrac{1}{\sqrt3}&0&\dfrac{2}{\sqrt6}\\[4pt]-\dfrac{1}{\sqrt3}&\dfrac{1}{\sqrt2}&\dfrac{1}{\sqrt6}\end{pmatrix}\begin{pmatrix}y_1\\y_2\\y_3\end{pmatrix}$，
则化 $f$ 为标准形：$f=2y_1^2+y_2^2-y_3^2$.`,
      exp: String.raw`求矩阵特征值，正交对角化后令 $x=Py$，标准形系数为特征值；证明最值用特征值展开。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch5-1-q29',
      point: ['第5章 相似矩阵及二次型', '正交变换化二次型为标准形'],
      type: 'calc',
      score: 6,
      q: String.raw`求一个正交变换把二次曲面的方程
$$3x^2+5y^2+5z^2+4xy-4xz-10yz=1$$
化成标准方程.`,
      ans: String.raw`记二次曲面为 $f=1$，则 $f$ 为二次型，它的矩阵为
$$\boldsymbol{A}=\begin{pmatrix}3&2&-2\\2&5&-5\\-2&-5&5\end{pmatrix}.$$
由 $|\boldsymbol{A}-\lambda\boldsymbol{E}|=\begin{vmatrix}3-\lambda&2&-2\\2&5-\lambda&-5\\-2&-5&5-\lambda\end{vmatrix}\xlongequal[r_3\div(-\lambda)]{r_3+r_2}(-\lambda)\begin{vmatrix}3-\lambda&2&-2\\2&5-\lambda&-5\\0&1&1\end{vmatrix}$
$$\xlongequal{c_2-c_3}(-\lambda)\begin{vmatrix}3-\lambda&4&-2\\2&10-\lambda&-5\\0&0&1\end{vmatrix}=(-\lambda)\begin{vmatrix}3-\lambda&4\\2&10-\lambda\end{vmatrix}=(-\lambda)(\lambda-2)(\lambda-11)$$
得 $\boldsymbol{A}$ 的特征值为 $\lambda_1=0,\lambda_2=2,\lambda_3=11$.
对应于 $\lambda_1=0$，解方程 $\boldsymbol{Ax}=\boldsymbol{0}$，由
$$\boldsymbol{A}=\begin{pmatrix}3&2&-2\\2&5&-5\\-2&-5&5\end{pmatrix}\xlongequal[r_3+r_2]{r_1-r_2}\begin{pmatrix}1&-3&3\\2&5&-5\\0&0&0\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}1&0&0\\0&1&-1\\0&0&0\end{pmatrix}$$
得单位特征向量 $\boldsymbol{p}_1=\dfrac{1}{\sqrt2}(0,1,1)^{\mathrm{T}}$；
对应于特征值 $\lambda_2=2$，解方程 $(\boldsymbol{A}-2\boldsymbol{E})\boldsymbol{x}=\boldsymbol{0}$，由
$$\boldsymbol{A}-2\boldsymbol{E}=\begin{pmatrix}1&2&-2\\2&3&-5\\-2&-5&3\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}1&0&-4\\0&1&1\\0&0&0\end{pmatrix}$$
得单位特征向量 $\boldsymbol{p}_2=\dfrac{1}{3\sqrt2}(4,-1,1)^{\mathrm{T}}$；
对应于特征值 $\lambda_3=11$，解方程 $(\boldsymbol{A}-11\boldsymbol{E})\boldsymbol{x}=\boldsymbol{0}$，由
$$\boldsymbol{A}-11\boldsymbol{E}=\begin{pmatrix}-8&2&-2\\2&-6&-5\\-2&-5&-6\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}2&-6&-5\\0&-22&-22\\0&-11&-11\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}2&0&1\\0&1&1\\0&0&0\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}2&0&1\\-2&1&0\\0&0&0\end{pmatrix}$$
得单位特征向量 $\boldsymbol{p}_3=\dfrac{1}{3}(1,2,-2)^{\mathrm{T}}$.
令 $\boldsymbol{P}=(\boldsymbol{p}_1,\boldsymbol{p}_2,\boldsymbol{p}_3)=\begin{pmatrix}0&\dfrac{4}{3\sqrt2}&\dfrac13\\[4pt]\dfrac{1}{\sqrt2}&-\dfrac{1}{3\sqrt2}&\dfrac23\\[4pt]\dfrac{1}{\sqrt2}&\dfrac{1}{3\sqrt2}&-\dfrac23\end{pmatrix}$，则 $\boldsymbol{P}$ 为正交阵，并且正交变换
$$\begin{pmatrix}x\\y\\z\end{pmatrix}=\begin{pmatrix}0&\dfrac{4}{3\sqrt2}&\dfrac13\\\dfrac{1}{\sqrt2}&-\dfrac{1}{3\sqrt2}&\dfrac23\\\dfrac{1}{\sqrt2}&\dfrac{1}{3\sqrt2}&-\dfrac23\end{pmatrix}\begin{pmatrix}u\\v\\w\end{pmatrix}\ \text{或}\ \begin{cases}x=\dfrac{4}{3\sqrt2}v+\dfrac13w,\\[2pt]y=\dfrac{1}{\sqrt2}u-\dfrac{1}{3\sqrt2}v+\dfrac23w,\\[2pt]z=\dfrac{1}{\sqrt2}u+\dfrac{1}{3\sqrt2}v-\dfrac23w,\end{cases}$$
即为所求，在此变换下，二次曲面的方程化为标准方程 $2v^2+11w^2=1$（它是椭圆柱面）.`,
      exp: String.raw`求矩阵特征值，正交对角化后令 $x=Py$，标准形系数为特征值；证明最值用特征值展开。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch5-1-q30',
      point: ['第5章 相似矩阵及二次型', '正交变换化二次型为标准形'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：二次型 $f=\boldsymbol{x}^{\mathrm{T}}A\boldsymbol{x}$ 在 $\|\boldsymbol{x}\|=1$ 时的最大值为矩阵 $A$ 的最大特征值。`,
      ans: true,
      exp: String.raw`求矩阵特征值，正交对角化后令 $x=Py$，标准形系数为特征值；证明最值用特征值展开。`,
      rubric: []
    },
    {
      id: 'ch5-1-q31',
      point: ['第5章 相似矩阵及二次型', '配方法化二次型为标准形'],
      type: 'calc',
      score: 10,
      q: String.raw`用配方法化下列二次型成规范形，并写出所用变换的矩阵：
(1) $f(x_1,x_2,x_3)=x_1^2+3x_2^2+5x_3^2+2x_1x_2-4x_1x_3$；
(2) $f(x_1,x_2,x_3)=x_1^2+2x_3^2+2x_1x_3+2x_2x_3$；
(3) $f(x_1,x_2,x_3)=2x_1^2+x_2^2+4x_3^2+2x_1x_2-2x_2x_3$.`,
      ans: String.raw`(1) 由于 $f$ 中含变量 $x_1$ 的平方项，故把含 $x_1$ 的项归并起来，配方可得
$$f(x_1,x_2,x_3)=x_1^2+2x_1x_2-4x_1x_3+3x_2^2+5x_3^2$$
$$=(x_1+x_2-2x_3)^2-x_2^2-4x_3^2+4x_2x_3+3x_2^2+5x_3^2$$
$$=(x_1+x_2-2x_3)^2+2x_2^2+x_3^2+4x_2x_3$$
$$=(x_1+x_2-2x_3)^2+2(x_2+x_3)^2-x_3^2,$$
令 $\begin{cases}y_1=x_1+x_2-2x_3,\\y_2=\sqrt2(x_2+x_3),\\y_3=x_3,\end{cases}$ 即 $\begin{cases}x_1=y_1-\dfrac{1}{\sqrt2}y_2+3y_3,\\x_2=\dfrac{1}{\sqrt2}y_2-y_3,\\x_3=y_3,\end{cases}$
写成矩阵形式：$\boldsymbol{x}=\boldsymbol{Cy}$，这里 $\boldsymbol{C}=\begin{pmatrix}1&-\dfrac{1}{\sqrt2}&3\\[4pt]0&\dfrac{1}{\sqrt2}&-1\\[4pt]0&0&1\end{pmatrix}$ 为可逆矩阵. 在此变换下，
$f$ 化为规范形：
$$f(\boldsymbol{x})=f(\boldsymbol{Cy})=y_1^2+y_2^2-y_3^2.$$
(2) 由于 $f$ 中含变量 $x_1$ 的平方项，故把含 $x_1$ 的项归并起来，配方可得
$$f(x_1,x_2,x_3)=x_1^2+2x_2^2+2x_1x_3+2x_2x_3=(x_1+x_3)^2+x_2^2+2x_2x_3=(x_1+x_3)^2-x_2^2+(x_2+x_3)^2,$$
令 $\begin{cases}y_1=x_1+x_3,\\y_2=x_2,\\y_3=x_2+x_3,\end{cases}$ 即 $\begin{cases}x_1=y_1+y_2-y_3,\\x_2=y_2,\\x_3=-y_2+y_3,\end{cases}$
写成矩阵形式：$\boldsymbol{x}=\boldsymbol{Cy}$，这里 $\boldsymbol{C}=\begin{pmatrix}1&1&-1\\0&1&0\\0&-1&1\end{pmatrix}$ 为可逆矩阵. 在此变换下，$f$ 化为规范形：
$$f(\boldsymbol{x})=f(\boldsymbol{Cy})=y_1^2-y_2^2+y_3^2.$$
(3) 由于 $f(x_1,x_2,x_3)$ 中含变量 $x_1$ 的平方项，故把含 $x_1$ 的项归并起来，配方可得
$$f(x_1,x_2,x_3)=2x_1^2+2x_1x_2+x_2^2+4x_3^2-2x_2x_3$$
$$=\left(\sqrt2x_1+\frac{1}{\sqrt2}x_2\right)^2+\frac{1}{2}x_2^2+2x_3^2-2x_2x_3+2x_3^2$$
$$=\left(\sqrt2x_1+\frac{1}{\sqrt2}x_2\right)^2+\left(\frac{1}{\sqrt2}x_2-\sqrt2x_3\right)^2+(\sqrt2x_3)^2,$$
令 $\begin{cases}y_1=\sqrt2x_1+\dfrac{1}{\sqrt2}x_2,\\y_2=\dfrac{1}{\sqrt2}x_2-\sqrt2x_3,\\y_3=\sqrt2x_3,\end{cases}$ 即 $\boldsymbol{y}=\boldsymbol{Px}$，这里 $\boldsymbol{P}=\begin{pmatrix}\sqrt2&\dfrac{1}{\sqrt2}&0\\[4pt]0&\dfrac{1}{\sqrt2}&-\sqrt2\\[4pt]0&0&\sqrt2\end{pmatrix}$ 为可逆矩阵，且易求得
$$\boldsymbol{C}=\boldsymbol{P}^{-1}=\frac{1}{\sqrt2}\begin{pmatrix}1&-1&-1\\0&2&2\\0&0&1\end{pmatrix}.$$
于是在变换 $\boldsymbol{x}=\boldsymbol{Cy}$ 下，$f$ 化为规范形：
$$f(\boldsymbol{x})=f(\boldsymbol{Cy})=y_1^2+y_2^2+y_3^2.$$`,
      exp: String.raw`依次对含变量的平方项配方，写出线性变换并验证其可逆。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 4},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 3}
      ]
    },
    {
      id: 'ch5-1-q32',
      point: ['第5章 相似矩阵及二次型', '正定二次型的判定与参数'],
      type: 'choice',
      score: 2,
      q: String.raw`设 $f=x_1^2+x_2^2+5x_3^2+2ax_1x_2-2x_1x_3+4x_2x_3$ 为正定二次型，则 $a$ 的取值范围是（　）。`,
      opts: [String.raw`$-\dfrac{4}{5}<a<0$`, String.raw`$0<a<\dfrac{4}{5}$`, String.raw`$-1<a<1$`, String.raw`$a>0$`],
      ans: 'A',
      exp: String.raw`用顺序主子式全大于零（或特征值全正）判定并求参数范围。`,
      rubric: []
    },
    {
      id: 'ch5-1-q33',
      point: ['第5章 相似矩阵及二次型', '正定二次型的判定与参数'],
      type: 'choice',
      score: 2,
      q: String.raw`二次型 $f=-2x_1^2-6x_2^2-4x_3^2+2x_1x_2+2x_1x_3$ 是（　）。`,
      opts: [String.raw`负定`, String.raw`正定`, String.raw`不定`, String.raw`半正定`],
      ans: 'A',
      exp: String.raw`用顺序主子式全大于零（或特征值全正）判定并求参数范围。`,
      rubric: []
    },
    {
      id: 'ch5-1-q34',
      point: ['第5章 相似矩阵及二次型', '正定矩阵的合同条件'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：对称矩阵 $A$ 为正定的充分必要条件是存在可逆矩阵 $U$ 使 $A=U^{\mathrm{T}}U$。`,
      ans: true,
      exp: String.raw`必要性由正定矩阵有 $A=P\Lambda P^T$ 取 $U=\Lambda^{1/2}P^T$；充分性验证 $A=U^TU$ 正定。`,
      rubric: []
    }
  ]
};
