/* 线性代数第3章 习题三 矩阵的初等变换与线性方程组（22题）。 */
export default {
  id: 'ch3-1',
  name: '习题三 矩阵的初等变换与线性方程组',
  questions: [
    {
      id: 'ch3-1-q1',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等行变换化行最简形'],
      type: 'calc',
      score: 10,
      q: String.raw`用初等行变换把下列矩阵化为行最简形矩阵：
$$(1)\ \begin{pmatrix} 1 & 0 & 2 & -1 \\ 2 & 0 & 3 & 1 \\ 3 & 0 & 4 & 3 \end{pmatrix};\qquad (2)\ \begin{pmatrix} 0 & 2 & -3 & 1 \\ 0 & 3 & -4 & 3 \\ 0 & 4 & -7 & -1 \end{pmatrix};$$
$$(3)\ \begin{pmatrix} 1 & -1 & 3 & -4 & 3 \\ 3 & -3 & 5 & -4 & 1 \\ 2 & -2 & 3 & -2 & 0 \\ 3 & -3 & 4 & -2 & -1 \end{pmatrix};\qquad (4)\ \begin{pmatrix} 2 & 3 & 1 & -3 & -7 \\ 1 & 2 & 0 & -2 & -4 \\ 3 & -2 & 8 & 3 & 0 \\ 2 & -3 & 7 & 4 & 3 \end{pmatrix}.$$`,
      ans: String.raw`(1)
$$\begin{pmatrix} 1 & 0 & 2 & -1 \\ 2 & 0 & 3 & 1 \\ 3 & 0 & 4 & 3 \end{pmatrix}\xrightarrow[r_3-3r_1]{r_2-2r_1} \begin{pmatrix} 1 & 0 & 2 & -1 \\ 0 & 0 & -1 & 3 \\ 0 & 0 & -2 & 6 \end{pmatrix}\xrightarrow[r_3+2r_2]{r_2\times(-1)} \begin{pmatrix} 1 & 0 & 2 & -1 \\ 0 & 0 & 1 & -3 \\ 0 & 0 & 0 & 0 \end{pmatrix}$$
$$\xrightarrow{r_1-2r_2} \begin{pmatrix} 1 & 0 & 0 & 5 \\ 0 & 0 & 1 & -3 \\ 0 & 0 & 0 & 0 \end{pmatrix};$$
(2)
$$\begin{pmatrix} 0 & 2 & -3 & 1 \\ 0 & 3 & -4 & 3 \\ 0 & 4 & -7 & -1 \end{pmatrix}\xrightarrow[r_3-2r_1]{r_2-r_1} \begin{pmatrix} 0 & 2 & -3 & 1 \\ 0 & 1 & -1 & 2 \\ 0 & 0 & -1 & -3 \end{pmatrix}\xrightarrow{r_1\leftrightarrow r_2} \begin{pmatrix} 0 & 1 & -1 & 2 \\ 0 & 2 & -3 & 1 \\ 0 & 0 & -1 & -3 \end{pmatrix}$$
$$\xrightarrow[r_2-2r_1]{r_3\times(-1)} \begin{pmatrix} 0 & 1 & -1 & 2 \\ 0 & 0 & -1 & -3 \\ 0 & 0 & 1 & 3 \end{pmatrix}\xrightarrow{r_3+r_2} \begin{pmatrix} 0 & 1 & 0 & 5 \\ 0 & 0 & 1 & 3 \\ 0 & 0 & 0 & 0 \end{pmatrix};$$
(3)
$$\begin{pmatrix} 1 & -1 & 3 & -4 & 3 \\ 3 & -3 & 5 & -4 & 1 \\ 2 & -2 & 3 & -2 & 0 \\ 3 & -3 & 4 & -2 & -1 \end{pmatrix}\xrightarrow[r_3-2r_1,\ r_4-3r_1]{r_2-3r_1} \begin{pmatrix} 1 & -1 & 3 & -4 & 3 \\ 0 & 0 & -4 & 8 & -8 \\ 0 & 0 & -3 & 6 & -6 \\ 0 & 0 & -5 & 10 & -10 \end{pmatrix}$$
$$\xrightarrow[r_3+3r_2]{r_1-3r_2} \begin{pmatrix} 1 & -1 & 0 & 2 & -3 \\ 0 & 0 & 1 & -2 & 2 \\ 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{pmatrix};$$
(4)
$$\begin{pmatrix} 2 & 3 & 1 & -3 & -7 \\ 1 & 2 & 0 & -2 & -4 \\ 3 & -2 & 8 & 3 & 0 \\ 2 & -3 & 7 & 4 & 3 \end{pmatrix}\xrightarrow{r_1\leftrightarrow r_2} \begin{pmatrix} 1 & 2 & 0 & -2 & -4 \\ 2 & 3 & 1 & -3 & -7 \\ 3 & -2 & 8 & 3 & 0 \\ 2 & -3 & 7 & 4 & 3 \end{pmatrix}$$
$$\xrightarrow[r_3-3r_1,\ r_4-2r_1]{r_2-2r_1} \begin{pmatrix} 1 & 2 & 0 & -2 & -4 \\ 0 & -1 & 1 & 1 & 1 \\ 0 & -8 & 8 & 9 & 12 \\ 0 & -7 & 7 & 8 & 11 \end{pmatrix}\xrightarrow[r_1-2r_2,\ r_3+8r_2,\ r_4+7r_2]{r_2\times(-1)} \begin{pmatrix} 1 & 0 & 2 & 0 & -2 \\ 0 & 1 & -1 & -1 & -1 \\ 0 & 0 & 0 & 1 & 4 \\ 0 & 0 & 0 & 1 & 4 \end{pmatrix}$$
$$\xrightarrow[r_4-r_3]{r_2+r_3} \begin{pmatrix} 1 & 0 & 2 & 0 & -2 \\ 0 & 1 & -1 & 0 & 3 \\ 0 & 0 & 0 & 1 & 4 \\ 0 & 0 & 0 & 0 & 0 \end{pmatrix}.$$`,
      exp: String.raw`行最简形要求：非零行在零行之上、主元全为 $1$、主元所在列其余元全为 $0$。按“先造主元、再向上消元”的顺序做。`,
      rubric: [
        {text: String.raw`(1)(2) 结果正确`, score: 5},
        {text: String.raw`(3)(4) 结果正确`, score: 5}
      ]
    },
    {
      id: 'ch3-1-q2',
      point: ['第3章 矩阵的初等变换与线性方程组', '用初等行变换求可逆行变换矩阵'],
      type: 'calc',
      score: 6,
      q: String.raw`设 $\boldsymbol{A}=\begin{pmatrix} 1 & 2 & 3 & 4 \\ 2 & 3 & 4 & 5 \\ 5 & 4 & 3 & 2 \end{pmatrix}$，求一个可逆矩阵 $\boldsymbol{P}$，使 $\boldsymbol{PA}$ 为行最简形.`,
      ans: String.raw`$$(\boldsymbol{A},\boldsymbol{E})=\begin{pmatrix} 1 & 2 & 3 & 4 & 1 & 0 & 0 \\ 2 & 3 & 4 & 5 & 0 & 1 & 0 \\ 5 & 4 & 3 & 2 & 0 & 0 & 1 \end{pmatrix}\xrightarrow[r_3-5r_1]{r_2-2r_1} \begin{pmatrix} 1 & 2 & 3 & 4 & 1 & 0 & 0 \\ 0 & -1 & -2 & -3 & -2 & 1 & 0 \\ 0 & -6 & -12 & -18 & -5 & 0 & 1 \end{pmatrix}$$
$$\xrightarrow[r_3-6r_2]{r_2\times(-1)} \begin{pmatrix} 1 & 2 & 3 & 4 & 1 & 0 & 0 \\ 0 & 1 & 2 & 3 & 2 & -1 & 0 \\ 0 & 0 & 0 & 0 & 7 & -6 & 1 \end{pmatrix}\xrightarrow{r_1-2r_2} \begin{pmatrix} 1 & 0 & -1 & -2 & -3 & 2 & 0 \\ 0 & 1 & 2 & 3 & 2 & -1 & 0 \\ 0 & 0 & 0 & 0 & 7 & -6 & 1 \end{pmatrix},$$
故 $\boldsymbol{P}=\begin{pmatrix} -3 & 2 & 0 \\ 2 & -1 & 0 \\ 7 & -6 & 1 \end{pmatrix}$，并且 $\boldsymbol{A}$ 的行最简形为 $\boldsymbol{PA}=\begin{pmatrix} 1 & 0 & -1 & -2 \\ 0 & 1 & 2 & 3 \\ 0 & 0 & 0 & 0 \end{pmatrix}$.`,
      exp: String.raw`把单位矩阵并入右侧，同步记录每一步行变换，左侧化到行最简形时右侧的矩阵就满足 $PA$ 为行最简形。`,
      rubric: [
        {text: String.raw`用 $(A\mid E)$ 作行变换的方法正确`, score: 3},
        {text: String.raw`$P$ 与 $PA$ 均正确`, score: 3}
      ]
    },
    {
      id: 'ch3-1-q3',
      point: ['第3章 矩阵的初等变换与线性方程组', '构造满足行最简形的可逆矩阵'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $\boldsymbol{A}=\begin{pmatrix} -5 & 3 & 1 \\ 2 & -1 & 1 \end{pmatrix}$，(1) 求一个可逆矩阵 $\boldsymbol{P}$，使 $\boldsymbol{PA}$ 为行最简形；(2) 求一个可逆矩阵 $\boldsymbol{Q}$，使 $\boldsymbol{QA}^{\mathrm{T}}$ 为行最简形.`,
      ans: String.raw`(1)
$$(\boldsymbol{A},\boldsymbol{E})=\begin{pmatrix} -5 & 3 & 1 & 1 & 0 \\ 2 & -1 & 1 & 0 & 1 \end{pmatrix}\xrightarrow{r_1+3r_2} \begin{pmatrix} 1 & 0 & 4 & 1 & 3 \\ 2 & -1 & 1 & 0 & 1 \end{pmatrix}\xrightarrow[r_2\times(-1)]{r_2-2r_1} \begin{pmatrix} 1 & 0 & 4 & 1 & 3 \\ 0 & 1 & 7 & 2 & 5 \end{pmatrix},$$
于是 $\boldsymbol{P}=\begin{pmatrix} 1 & 3 \\ 2 & 5 \end{pmatrix}$，且 $\boldsymbol{PA}=\begin{pmatrix} 1 & 0 & 4 \\ 0 & 1 & 7 \end{pmatrix}$ 为 $\boldsymbol{A}$ 的行最简形；
(2)
$$(\boldsymbol{A}^{\mathrm{T}},\boldsymbol{E})=\begin{pmatrix} -5 & 2 & 1 & 0 & 0 \\ 3 & -1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 0 & 1 \end{pmatrix}\xrightarrow{r_1+2r_2} \begin{pmatrix} 1 & 0 & 1 & 2 & 0 \\ 3 & -1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 0 & 1 \end{pmatrix}$$
$$\xrightarrow[r_3-r_1]{r_2-3r_1} \begin{pmatrix} 1 & 0 & 1 & 2 & 0 \\ 0 & -1 & -3 & -5 & 0 \\ 0 & 1 & -1 & -2 & 1 \end{pmatrix}\xrightarrow[r_3+r_2]{r_2\times(-1)} \begin{pmatrix} 1 & 0 & 1 & 2 & 0 \\ 0 & 1 & 3 & 5 & 0 \\ 0 & 0 & -4 & -7 & 1 \end{pmatrix},$$
于是 $\boldsymbol{Q}=\begin{pmatrix} 1 & 2 & 0 \\ 3 & 5 & 0 \\ -4 & -7 & 1 \end{pmatrix}$，并且 $\boldsymbol{QA}^{\mathrm{T}}=\begin{pmatrix} 1 & 0 \\ 0 & 1 \\ 0 & 0 \end{pmatrix}$ 为 $\boldsymbol{A}^{\mathrm{T}}$ 的行最简形.`,
      exp: String.raw`$PA$ 为行最简形，就是把 $A$ 的行变换全部记录在 $P$ 中；对 $A^{\mathrm{T}}$ 同样处理，只是它的列数决定行最简形中单位块的位置。`,
      rubric: [
        {text: String.raw`(1) $P$ 与 $PA$ 正确`, score: 4},
        {text: String.raw`(2) $Q$ 与 $QA^{\mathrm{T}}$ 正确`, score: 4}
      ]
    },
    {
      id: 'ch3-1-q4',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换法求逆矩阵'],
      type: 'calc',
      score: 10,
      q: String.raw`试利用矩阵的初等变换，求下列方阵的逆矩阵：
$$(1)\ \begin{pmatrix} 3 & 2 & 1 \\ 3 & 1 & 5 \\ 3 & 2 & 3 \end{pmatrix};\qquad (2)\ \begin{pmatrix} 3 & -2 & 0 & -1 \\ 0 & 2 & 2 & 1 \\ 1 & -2 & -3 & -2 \\ 0 & 1 & 2 & 1 \end{pmatrix}.$$`,
      ans: String.raw`记所给的矩阵为 $\boldsymbol{A}$.
(1)
$$(\boldsymbol{A},\boldsymbol{E})=\begin{pmatrix} 3 & 2 & 1 & 1 & 0 & 0 \\ 3 & 1 & 5 & 0 & 1 & 0 \\ 3 & 2 & 3 & 0 & 0 & 1 \end{pmatrix}\xrightarrow{r_2-r_1} \begin{pmatrix} 3 & 2 & 1 & 1 & 0 & 0 \\ 0 & -1 & 4 & -1 & 1 & 0 \\ 3 & 2 & 3 & 0 & 0 & 1 \end{pmatrix}$$
$$\xrightarrow[r_1-2r_2]{r_2\times(-1)} \begin{pmatrix} 3 & 0 & 9 & -1 & 2 & 0 \\ 0 & 1 & -4 & 1 & -1 & 0 \\ 0 & 0 & 2 & -1 & 0 & 1 \end{pmatrix}\xrightarrow[r_2+4r_3]{r_3\div2} \begin{pmatrix} 3 & 0 & 9 & -1 & 2 & 0 \\ 0 & 1 & 0 & -1 & -1 & 2 \\ 0 & 0 & 1 & -\dfrac{1}{2} & 0 & \dfrac{1}{2} \end{pmatrix}$$
$$\xrightarrow{r_1\div3} \begin{pmatrix} 1 & 0 & 0 & \dfrac{7}{6} & \dfrac{2}{3} & -\dfrac{3}{2} \\ 0 & 1 & 0 & -1 & -1 & 2 \\ 0 & 0 & 1 & -\dfrac{1}{2} & 0 & \dfrac{1}{2} \end{pmatrix},$$
因 $\boldsymbol{A}\overset{r}{\sim}\boldsymbol{E}$，由定理 1 的推论，知 $\boldsymbol{A}$ 可逆，且
$$\boldsymbol{A}^{-1}=\begin{pmatrix} \dfrac{7}{6} & \dfrac{2}{3} & -\dfrac{3}{2} \\ -1 & -1 & 2 \\ -\dfrac{1}{2} & 0 & \dfrac{1}{2} \end{pmatrix};$$
(2)
$$(\boldsymbol{A},\boldsymbol{E})=\begin{pmatrix} 3 & -2 & 0 & -1 & 1 & 0 & 0 & 0 \\ 0 & 2 & 2 & 1 & 0 & 1 & 0 & 0 \\ 1 & -2 & -3 & -2 & 0 & 0 & 1 & 0 \\ 0 & 1 & 2 & 1 & 0 & 0 & 0 & 1 \end{pmatrix}\xrightarrow[r_2\leftrightarrow r_4]{r_1\leftrightarrow r_3} \begin{pmatrix} 1 & -2 & -3 & -2 & 0 & 0 & 1 & 0 \\ 0 & 1 & 2 & 1 & 0 & 0 & 0 & 1 \\ 3 & -2 & 0 & -1 & 1 & 0 & 0 & 0 \\ 0 & 2 & 2 & 1 & 0 & 1 & 0 & 0 \end{pmatrix}$$
$$\xrightarrow[r_4-2r_2]{r_3-3r_1} \begin{pmatrix} 1 & -2 & -3 & -2 & 0 & 0 & 1 & 0 \\ 0 & 1 & 2 & 1 & 0 & 0 & 0 & 1 \\ 0 & 4 & 9 & 5 & 1 & 0 & -3 & 0 \\ 0 & 0 & -2 & -1 & 0 & 1 & 0 & -2 \end{pmatrix}$$
$$\xrightarrow[r_3-4r_2]{r_1+2r_2} \begin{pmatrix} 1 & 0 & 1 & 0 & 0 & 1 & 0 & 2 \\ 0 & 1 & 2 & 1 & 0 & 0 & 0 & 1 \\ 0 & 0 & 1 & 1 & 1 & -4 & -3 & -4 \\ 0 & 0 & -2 & -1 & 0 & -2 & 0 & -2 \end{pmatrix}$$
$$\xrightarrow[r_2-2r_3]{r_1-r_3,\ r_4+2r_3} \begin{pmatrix} 1 & 0 & 0 & -1 & -1 & 0 & 4 & 6 \\ 0 & 1 & 0 & -1 & -2 & 0 & 6 & 9 \\ 0 & 0 & 1 & 1 & 1 & -4 & -3 & -4 \\ 0 & 0 & 0 & 1 & 2 & 1 & -6 & -10 \end{pmatrix}$$
$$\xrightarrow[r_2+r_4]{r_1+r_4,\ r_3-r_4} \begin{pmatrix} 1 & 0 & 0 & 0 & 1 & 1 & -2 & -4 \\ 0 & 1 & 0 & 0 & 0 & 1 & 0 & -1 \\ 0 & 0 & 1 & 0 & -1 & -1 & 3 & 6 \\ 0 & 0 & 0 & 1 & 2 & 1 & -6 & -10 \end{pmatrix},$$
因 $\boldsymbol{A}\overset{r}{\sim}\boldsymbol{E}$，由定理 1 之推论，知 $\boldsymbol{A}$ 可逆，并且
$$\boldsymbol{A}^{-1}=\begin{pmatrix} 1 & 1 & -2 & -4 \\ 0 & 1 & 0 & -1 \\ -1 & -1 & 3 & 6 \\ 2 & 1 & -6 & -10 \end{pmatrix}.$$`,
      exp: String.raw`不必套伴随矩阵公式：把 $E$ 放在右侧作同样行变换，左侧变成 $E$ 时右侧就是逆矩阵。`,
      rubric: [
        {text: String.raw`(1) 逆矩阵正确`, score: 4},
        {text: String.raw`(2) 逆矩阵正确`, score: 6}
      ]
    },
    {
      id: 'ch3-1-q5',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等行变换解线性方程组'],
      type: 'calc',
      score: 4,
      q: String.raw`试利用矩阵的初等行变换，求解第 2 章习题二第 15 题之 (2).`,
      ans: String.raw`对此方程组的增广矩阵作初等行变换得
$$\boldsymbol{B}=\begin{pmatrix} 1 & 1 & 1 & 2 \\ 1 & 2 & 4 & 3 \\ 1 & 3 & 9 & 5 \end{pmatrix}\xrightarrow[r_3-r_1]{r_2-r_1} \begin{pmatrix} 1 & 1 & 1 & 2 \\ 0 & 1 & 3 & 1 \\ 0 & 2 & 8 & 3 \end{pmatrix}\xrightarrow[r_3\times\frac{1}{2}]{r_1-r_2,\ r_3-2r_2} \begin{pmatrix} 1 & 0 & -2 & 1 \\ 0 & 1 & 3 & 1 \\ 0 & 0 & 1 & \dfrac{1}{2} \end{pmatrix}$$
$$\xrightarrow[r_2-3r_3]{r_1+2r_3} \begin{pmatrix} 1 & 0 & 0 & 2 \\ 0 & 1 & 0 & -\dfrac{1}{2} \\ 0 & 0 & 1 & \dfrac{1}{2} \end{pmatrix}.$$
由此得到解为 $x_1=2,x_2=-\dfrac{1}{2},x_3=\dfrac{1}{2}$.`,
      exp: String.raw`写出增广矩阵，化到行最简形直接读出解；与逆矩阵法相比不需要先求逆。`,
      rubric: [
        {text: String.raw`增广矩阵化为行最简形`, score: 2},
        {text: String.raw`解正确`, score: 2}
      ]
    },
    {
      id: 'ch3-1-q6',
      point: ['第3章 矩阵的初等变换与线性方程组', '用初等行变换解矩阵方程'],
      type: 'calc',
      score: 12,
      q: String.raw`(1) 设 $\boldsymbol{A}=\begin{pmatrix} 4 & 1 & -2 \\ 2 & 2 & 1 \\ 3 & 1 & -1 \end{pmatrix},\boldsymbol{B}=\begin{pmatrix} 1 & -3 \\ 2 & 2 \\ 3 & -1 \end{pmatrix}$，求 $\boldsymbol{X}$ 使 $\boldsymbol{AX}=\boldsymbol{B}$；
(2) 设 $\boldsymbol{A}=\begin{pmatrix} 0 & 2 & 1 \\ 2 & -1 & 3 \\ -3 & 3 & -4 \end{pmatrix},\boldsymbol{B}=\begin{pmatrix} 1 & 2 & 3 \\ 2 & -3 & 1 \end{pmatrix}$，求 $\boldsymbol{X}$ 使 $\boldsymbol{XA}=\boldsymbol{B}$；
(3) 设 $\boldsymbol{A}=\begin{pmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ -1 & 0 & 1 \end{pmatrix},\boldsymbol{AX}=2\boldsymbol{X}+\boldsymbol{A}$，求 $\boldsymbol{X}$.`,
      ans: String.raw`(1) 与教材例 3 相仿，若 $\boldsymbol{A}$ 是可逆矩阵，则可求得矩阵方程的解为 $\boldsymbol{X}=\boldsymbol{A}^{-1}\boldsymbol{B}$，而判断 $\boldsymbol{A}$ 是否可逆进而求解这两件事可通过 $(\boldsymbol{A},\boldsymbol{B})$ 的行最简形一起解决：即若 $\boldsymbol{A}\overset{r}{\sim}\boldsymbol{E}$，则 $\boldsymbol{A}$ 可逆，并且初等行变换把 $\boldsymbol{A}$ 变为 $\boldsymbol{E}$ 的同时，把 $\boldsymbol{B}$ 变为
$$(\boldsymbol{A},\boldsymbol{B})=\begin{pmatrix} 4 & 1 & -2 & 1 & -3 \\ 2 & 2 & 1 & 2 & 2 \\ 3 & 1 & -1 & 3 & -1 \end{pmatrix}\xrightarrow{r_1\leftrightarrow r_3} \begin{pmatrix} 3 & 1 & -1 & 3 & -1 \\ 2 & 2 & 1 & 2 & 2 \\ 4 & 1 & -2 & 1 & -3 \end{pmatrix}$$
$$\xrightarrow[r_3-3r_1]{r_2-2r_1} \begin{pmatrix} 1 & 0 & -1 & -2 & -2 \\ 0 & 2 & 3 & 6 & 6 \\ 0 & 1 & 2 & 9 & 5 \end{pmatrix}\xrightarrow[r_3-2r_2]{r_2\leftrightarrow r_3} \begin{pmatrix} 1 & 0 & -1 & -2 & -2 \\ 0 & 1 & 2 & 9 & 5 \\ 0 & 0 & -1 & -12 & -4 \end{pmatrix}\xrightarrow[r_1+r_3,\ r_2-2r_3]{r_3\times(-1)} \begin{pmatrix} 1 & 0 & 0 & 10 & 2 \\ 0 & 1 & 0 & -15 & -3 \\ 0 & 0 & 1 & 12 & 4 \end{pmatrix},$$
于是 $\boldsymbol{A}$ 可逆，且 $\boldsymbol{X}=\begin{pmatrix} 10 & 2 \\ -15 & -3 \\ 12 & 4 \end{pmatrix}$.
(2) 因 $\boldsymbol{XA}=\boldsymbol{B}\Rightarrow\boldsymbol{A}^{\mathrm{T}}\boldsymbol{X}^{\mathrm{T}}=\boldsymbol{B}^{\mathrm{T}}$，对照 (1)，可用初等行变换先求得 $\boldsymbol{X}^{\mathrm{T}}$，再转置求得 $\boldsymbol{X}$. 计算如下：
$$(\boldsymbol{A}^{\mathrm{T}},\boldsymbol{B}^{\mathrm{T}})=\begin{pmatrix} 0 & 2 & -3 & 1 & 2 \\ 2 & -1 & 3 & 2 & -3 \\ 1 & 3 & -4 & 3 & 1 \end{pmatrix}\xrightarrow[r_2-2r_1]{r_1\leftrightarrow r_3} \begin{pmatrix} 1 & 3 & -4 & 3 & 1 \\ 0 & -7 & 11 & -4 & -5 \\ 0 & 2 & -3 & 1 & 2 \end{pmatrix}$$
$$\xrightarrow[r_1-3r_2]{r_2+4r_3} \begin{pmatrix} 1 & 0 & -1 & 3 & -8 \\ 0 & 1 & -1 & 0 & 3 \\ 0 & 0 & -1 & 1 & -4 \end{pmatrix}\xrightarrow[r_2-r_3,\ r_3\times(-1)]{r_1-r_3} \begin{pmatrix} 1 & 0 & 0 & 2 & -4 \\ 0 & 1 & 0 & -1 & 7 \\ 0 & 0 & 1 & -1 & 4 \end{pmatrix},$$
于是 $\boldsymbol{X}^{\mathrm{T}}=\begin{pmatrix} 2 & -4 \\ -1 & 7 \\ -1 & 4 \end{pmatrix}$，从而 $\boldsymbol{X}=\begin{pmatrix} 2 & -1 & -1 \\ -4 & 7 & 4 \end{pmatrix}$.
(3) $\boldsymbol{AX}=2\boldsymbol{X}+\boldsymbol{A}\Rightarrow(\boldsymbol{A}-2\boldsymbol{E})\boldsymbol{X}=\boldsymbol{A}$. 欲解此方程，需要 (i) 判断 $\boldsymbol{A}-2\boldsymbol{E}$ 为可逆矩阵；(ii) 进一步求 $\boldsymbol{X}=(\boldsymbol{A}-2\boldsymbol{E})^{-1}\boldsymbol{A}$. 这两件事可由 $(\boldsymbol{A}-2\boldsymbol{E},\boldsymbol{A})$ 的行最简形一揽子解决.
$$(\boldsymbol{A}-2\boldsymbol{E},\boldsymbol{A})=\begin{pmatrix} -1 & -1 & 0 & 1 & -1 & 0 \\ 0 & -1 & -1 & 0 & 1 & -1 \\ -1 & 0 & -1 & -1 & 0 & 1 \end{pmatrix}\xrightarrow[r_3+r_1,\ r_2\times(-1)]{r_1\times(-1)} \begin{pmatrix} 1 & 1 & 0 & -1 & 1 & 0 \\ 0 & 1 & 1 & 0 & -1 & 1 \\ 0 & 1 & -1 & -2 & 1 & 1 \end{pmatrix}$$
$$\xrightarrow[r_3-r_2]{r_1-r_2} \begin{pmatrix} 1 & 0 & -1 & -1 & 2 & -1 \\ 0 & 1 & 1 & 0 & -1 & 1 \\ 0 & 0 & -2 & -2 & 2 & 0 \end{pmatrix}\xrightarrow[r_1+r_3,\ r_2-r_3]{r_3\div(-2)} \begin{pmatrix} 1 & 0 & 0 & 0 & 1 & -1 \\ 0 & 1 & 0 & -1 & 0 & 1 \\ 0 & 0 & 1 & 1 & -1 & 0 \end{pmatrix},$$
上述结果表明 $\boldsymbol{A}-2\boldsymbol{E}\overset{r}{\sim}\boldsymbol{E}$，故 $\boldsymbol{A}-2\boldsymbol{E}$ 可逆，且
$$\boldsymbol{X}=(\boldsymbol{A}-2\boldsymbol{E})^{-1}\boldsymbol{A}=\begin{pmatrix} 0 & 1 & -1 \\ -1 & 0 & 1 \\ 1 & -1 & 0 \end{pmatrix}.$$`,
      exp: String.raw`$AX=B$ 用 $(A\mid B)\to(E\mid A^{-1}B)$；$AX=2X+A$ 先移项左提出 $X$ 得 $(A-2E)X=A$，保证 $A-2E$ 可逆。`,
      rubric: [
        {text: String.raw`(1) 结果正确`, score: 4},
        {text: String.raw`(2) 结果正确`, score: 4},
        {text: String.raw`(3) 化为 $(A-2E)X=A$ 并得结果`, score: 4}
      ]
    },
    {
      id: 'ch3-1-q7',
      point: ['第3章 矩阵的初等变换与线性方程组', '秩与子式的关系'],
      type: 'calc',
      score: 4,
      q: String.raw`在秩是 $r$ 的矩阵中，有没有等于 $0$ 的 $r-1$ 阶子式？有没有等于 $0$ 的 $r$ 阶子式？`,
      ans: String.raw`在秩是 $r$ 的矩阵中等于 $0$ 的 $r-1$ 阶子式可能有，也可能没有；等于 $0$ 的 $r$ 阶子式可能有，也可能没有. 例如：
(i) 矩阵 $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ 的秩为 2，有等于 0 的 1 阶子式（简称 1 阶零子式，下同），但没有 2 阶零子式；
(ii) 矩阵 $\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ 的秩为 2，没有 1 阶零子式，也没有 2 阶零子式；
(iii) 矩阵 $\begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 1 \end{pmatrix}$ 的秩为 2，有 1 阶零子式，也有 2 阶零子式；
(iv) 矩阵 $\begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$ 的秩为 2，没有 1 阶零子式，但有 2 阶零子式.`,
      exp: String.raw`秩为 $r$ 只要求“存在”非零的 $r$ 阶子式且所有 $r+1$ 阶子式为零，对个别 $r$ 阶、$r-1$ 阶子式是否为零不作要求。`,
      rubric: [
        {text: String.raw`指出两类子式都可能为零`, score: 2},
        {text: String.raw`用例子说明且逻辑正确`, score: 2}
      ]
    },
    {
      id: 'ch3-1-q8',
      point: ['第3章 矩阵的初等变换与线性方程组', '划去一行后秩的变化范围'],
      type: 'calc',
      score: 4,
      q: String.raw`从矩阵 $\boldsymbol{A}$ 中划去一行得到矩阵 $\boldsymbol{B}$，问 $\boldsymbol{A},\boldsymbol{B}$ 的秩的关系怎样？`,
      ans: String.raw`由矩阵秩的性质 ⑤，有
$$R(\boldsymbol{A})-1\leqslant R(\boldsymbol{B})\leqslant R(\boldsymbol{A}).$$`,
      exp: String.raw`把矩阵的秩看成行向量组的秩：少一个向量秩至多不变，多一个向量秩至多增加 $1$。`,
      rubric: [
        {text: String.raw`给出不等式 $R(A)-1\le R(B)\le R(A)$`, score: 2},
        {text: String.raw`用行向量组秩的论证说明`, score: 2}
      ]
    },
    {
      id: 'ch3-1-q9',
      point: ['第3章 矩阵的初等变换与线性方程组', '由指定行向量构造给定秩的矩阵'],
      type: 'calc',
      score: 5,
      q: String.raw`求作一个秩是 4 的方阵，它的两个行向量是
$$(1,0,1,0,0),(1,-1,0,0,0).$$`,
      ans: String.raw`因 $\begin{pmatrix} 1 & 0 & 1 & 0 & 0 \\ 1 & -1 & 0 & 0 & 0 \end{pmatrix}$ 的秩为 2，故满足要求的方阵可以取为
$$\begin{pmatrix} 1 & 0 & 1 & 0 & 0 \\ 1 & -1 & 0 & 0 & 0 \\ 0 & 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 & 0 \end{pmatrix}.$$
注　(1) 显然所求矩阵应是 5 阶方阵；
(2) 有无限多个 5 阶方阵满足要求，我们给出的是最简单、最朴素的方法：
在秩为 2 的行向量组下面，再适当地铺上两个台阶，以构成含四个有效台阶的行向量组.`,
      exp: String.raw`在给定两行的基础上补两个使行向量组线性无关的简单向量，再加一个零行，使秩恰为 $4$。`,
      rubric: [
        {text: String.raw`构造出方阵且包含给定的两个行向量`, score: 2},
        {text: String.raw`说明秩为 $4$`, score: 3}
      ]
    },
    {
      id: 'ch3-1-q10',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等行变换求矩阵的秩'],
      type: 'calc',
      score: 9,
      q: String.raw`求下列矩阵的秩：
$$(1)\ \begin{pmatrix} 3 & 1 & 0 & 2 \\ 1 & -1 & 2 & -1 \\ 1 & 3 & -4 & 4 \end{pmatrix};\qquad (2)\ \begin{pmatrix} 3 & 2 & -1 & -3 & -1 \\ 2 & -1 & 3 & 1 & -3 \\ 7 & 0 & 5 & -1 & -8 \end{pmatrix};$$
$$(3)\ \begin{pmatrix} 2 & 1 & 8 & 3 & 7 \\ 2 & -3 & 0 & 7 & -5 \\ 3 & -2 & 5 & 8 & 0 \\ 1 & 0 & 3 & 2 & 0 \end{pmatrix}.$$`,
      ans: String.raw`(1)
$$\begin{pmatrix} 3 & 1 & 0 & 2 \\ 1 & -1 & 2 & -1 \\ 1 & 3 & -4 & 4 \end{pmatrix}\xrightarrow{r_1\leftrightarrow r_2} \begin{pmatrix} 1 & -1 & 2 & -1 \\ 3 & 1 & 0 & 2 \\ 1 & 3 & -4 & 4 \end{pmatrix}\xrightarrow[r_3-r_1]{r_2-3r_1} \begin{pmatrix} 1 & -1 & 2 & -1 \\ 0 & 4 & -6 & 5 \\ 0 & 4 & -6 & 5 \end{pmatrix}\xrightarrow{r_3-r_2} \begin{pmatrix} 1 & -1 & 2 & -1 \\ 0 & 4 & -6 & 5 \\ 0 & 0 & 0 & 0 \end{pmatrix},$$
故它的秩为 2；
(2)
$$\begin{pmatrix} 3 & 2 & -1 & -3 & -1 \\ 2 & -1 & 3 & 1 & -3 \\ 7 & 0 & 5 & -1 & -8 \end{pmatrix}\xrightarrow[r_2-2r_1]{r_1-r_2,\ r_3-7r_1} \begin{pmatrix} 1 & 3 & -4 & -4 & 2 \\ 0 & -7 & 11 & 9 & -7 \\ 0 & -21 & 33 & 27 & -22 \end{pmatrix}\xrightarrow{r_3-3r_2} \begin{pmatrix} 1 & 3 & -4 & -4 & 2 \\ 0 & -7 & 11 & 9 & -7 \\ 0 & 0 & 0 & 0 & -1 \end{pmatrix},$$
于是它的秩为 3；
(3)
$$\begin{pmatrix} 2 & 1 & 8 & 3 & 7 \\ 2 & -3 & 0 & 7 & -5 \\ 3 & -2 & 5 & 8 & 0 \\ 1 & 0 & 3 & 2 & 0 \end{pmatrix}\xrightarrow{r_1\leftrightarrow r_4} \begin{pmatrix} 1 & 0 & 3 & 2 & 0 \\ 2 & -3 & 0 & 7 & -5 \\ 3 & -2 & 5 & 8 & 0 \\ 2 & 1 & 8 & 3 & 7 \end{pmatrix}$$
$$\xrightarrow[r_3-3r_1,\ r_4-2r_1]{r_2-2r_1} \begin{pmatrix} 1 & 0 & 3 & 2 & 0 \\ 0 & -3 & -6 & 3 & -5 \\ 0 & -2 & -4 & 2 & 0 \\ 0 & 1 & 2 & -1 & 7 \end{pmatrix}\xrightarrow[r_3+2r_2,\ r_4+3r_2]{r_2\leftrightarrow r_4} \begin{pmatrix} 1 & 0 & 3 & 2 & 0 \\ 0 & 1 & 2 & -1 & 7 \\ 0 & 0 & 0 & 0 & 14 \\ 0 & 0 & 0 & 0 & 16 \end{pmatrix}$$
$$\xrightarrow[r_4-16r_3]{r_3\div14} \begin{pmatrix} 1 & 0 & 3 & 2 & 0 \\ 0 & 1 & 2 & -1 & 7 \\ 0 & 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 & 0 \end{pmatrix},$$
于是它的秩为 3.`,
      exp: String.raw`用初等行变换化为行阶梯形，数非零行的个数；若能观察出行的线性组合，可直接判断。`,
      rubric: [
        {text: String.raw`(1) 秩为 $2$`, score: 2},
        {text: String.raw`(2) 秩为 $3$`, score: 3},
        {text: String.raw`(3) 秩为 $3$`, score: 4}
      ]
    },
    {
      id: 'ch3-1-q11',
      point: ['第3章 矩阵的初等变换与线性方程组', '等价矩阵与秩的关系'],
      type: 'calc',
      score: 6,
      q: String.raw`设 $\boldsymbol{A},\boldsymbol{B}$ 都是 $m\times n$ 矩阵，证明 $A\sim B$ 的充要条件是 $R(\boldsymbol{A})=R(\boldsymbol{B})$.`,
      ans: String.raw`必要性即定理 2，故只需证明充分性. 设 $R(\boldsymbol{A})=R(\boldsymbol{B})=r$，那么矩阵 $\boldsymbol{A},\boldsymbol{B}$ 有相同的标准形
$$\boldsymbol{F}=\begin{pmatrix} \boldsymbol{E}_r & \boldsymbol{O} \\ \boldsymbol{O} & \boldsymbol{O} \end{pmatrix}_{m\times n},$$
于是 $\boldsymbol{A}\sim\boldsymbol{F},\boldsymbol{B}\sim\boldsymbol{F}$，从而由等价关系的对称性和传递性，知 $\boldsymbol{A}\sim\boldsymbol{B}$.`,
      exp: String.raw`把初等变换和标准形联系起来：矩阵按秩分类，同秩的矩阵都与同一个标准形等价。`,
      rubric: [
        {text: String.raw`说明初等变换不改变秩`, score: 2},
        {text: String.raw`用标准形证明充分性`, score: 4}
      ]
    },
    {
      id: 'ch3-1-q12',
      point: ['第3章 矩阵的初等变换与线性方程组', '由秩确定参数的值'],
      type: 'calc',
      score: 8,
      q: String.raw`设 $\boldsymbol{A}=\begin{pmatrix} 1 & -2 & 3k \\ -1 & 2k & -3 \\ k & -2 & 3 \end{pmatrix}$，问 $k$ 为何值，可使
(1) $R(\boldsymbol{A})=1$；(2) $R(\boldsymbol{A})=2$；(3) $R(\boldsymbol{A})=3$.`,
      ans: String.raw`因 $\boldsymbol{A}$ 为 3 阶方阵，故 $R(\boldsymbol{A})=3\Leftrightarrow|\boldsymbol{A}|\neq0$. 因
$$|\boldsymbol{A}|=-6(k-1)^2(k+2),$$
所以当 $k\neq1$ 且 $k\neq-2$ 时，$R(\boldsymbol{A})=3$.
当 $k=-2$ 时，$R(\boldsymbol{A})\leqslant2$，又 $\boldsymbol{A}$ 的左上角二阶子式不为零，故 $R(\boldsymbol{A})\geqslant2$，于是 $R(\boldsymbol{A})=2$；
当 $k=1$ 时，$\boldsymbol{A}=\begin{pmatrix} 1 & -2 & 3 \\ -1 & 2 & -3 \\ 1 & -2 & 3 \end{pmatrix}\sim\begin{pmatrix} 1 & -2 & 3 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$，
知 $R(\boldsymbol{A})=1$.
解二　对 $\boldsymbol{A}$ 作初等行变换.
$$\boldsymbol{A}=\begin{pmatrix} 1 & -2 & 3k \\ -1 & 2k & -3 \\ k & -2 & 3 \end{pmatrix}\xrightarrow[r_3-kr_1]{r_2+r_1} \begin{pmatrix} 1 & -2 & 3k \\ 0 & 2(k-1) & 3(k-1) \\ 0 & 2(k-1) & -3(k^2-1) \end{pmatrix}$$
$$\xrightarrow{r_3-r_2} \begin{pmatrix} 1 & -2 & 3k \\ 0 & 2(k-1) & 3(k-1) \\ 0 & 0 & -3(k-1)(k+2) \end{pmatrix},$$
于是，(1) 当 $k=1$ 时，$R(\boldsymbol{A})=1$；(2) 当 $k=-2$ 时，$R(\boldsymbol{A})=2$；(3) 当 $k\neq1$ 且 $k\neq-2$ 时，$R(\boldsymbol{A})=3$.`,
      exp: String.raw`先算行列式定出 $R=3$ 的范围，再对 $|A|=0$ 的两个参数值分别验证是秩 $1$ 还是秩 $2$。`,
      rubric: [
        {text: String.raw`行列式分解为 $-6(k-1)^2(k+2)$`, score: 3},
        {text: String.raw`$k=1$ 时秩为 $1$、$k=-2$ 时秩为 $2$ 的验证`, score: 3},
        {text: String.raw`结论完整`, score: 2}
      ]
    },
    {
      id: 'ch3-1-q13',
      point: ['第3章 矩阵的初等变换与线性方程组', '齐次线性方程组的基础解系与通解'],
      type: 'calc',
      score: 12,
      q: String.raw`求解下列齐次线性方程组：
$$(1)\ \begin{cases} x_1+x_2+2x_3-\ \ x_4=0, \\ 2x_1+x_2+\ \ x_3-\ \ x_4=0, \\ 2x_1+2x_2+x_3+2x_4=0; \end{cases}\qquad (2)\ \begin{cases} x_1+2x_2+x_3-\ \ x_4=0, \\ 3x_1+6x_2-x_3-3x_4=0, \\ 5x_1+10x_2+x_3-5x_4=0; \end{cases}$$
$$(3)\ \begin{cases} 3x_1+x_2+2x_3-7x_4=0, \\ 2x_1+x_2-\ \ x_3+7x_4=0, \\ 3x_1+2x_2+x_3-7x_4=0, \\ 4x_1+x_2-3x_3+6x_4=0; \end{cases}\qquad (4)\ \begin{cases} 3x_1+4x_2-5x_3+7x_4=0, \\ 2x_1-3x_2+3x_3-2x_4=0, \\ 4x_1+11x_2-13x_3+16x_4=0, \\ 7x_1-2x_2+\ \ x_3+3x_4=0. \end{cases}$$`,
      ans: String.raw`对系数矩阵 $\boldsymbol{A}$ 作初等行变换，化为行最简形.
(1)
$$\boldsymbol{A}=\begin{pmatrix} 1 & 1 & 2 & -1 \\ 2 & 1 & 1 & -1 \\ 2 & 2 & 1 & 2 \end{pmatrix}\xrightarrow[r_3-2r_1]{r_2-2r_1} \begin{pmatrix} 1 & 1 & 2 & -1 \\ 0 & -1 & -3 & 1 \\ 0 & 0 & -3 & 4 \end{pmatrix}\xrightarrow[r_3\div(-3)]{r_2\times(-1)} \begin{pmatrix} 1 & 1 & 2 & -1 \\ 0 & 1 & 3 & -1 \\ 0 & 0 & 1 & -\dfrac{4}{3} \end{pmatrix}$$
$$\xrightarrow[r_2-3r_3]{r_1-r_2} \begin{pmatrix} 1 & 0 & -1 & 0 \\ 0 & 1 & 0 & 3 \\ 0 & 0 & 1 & -\dfrac{4}{3} \end{pmatrix}\xrightarrow{r_1+r_3} \begin{pmatrix} 1 & 0 & 0 & -\dfrac{4}{3} \\ 0 & 1 & 0 & 3 \\ 0 & 0 & 1 & -\dfrac{4}{3} \end{pmatrix},$$
于是 $R(\boldsymbol{A})=3$，故方程组有 $4-R(\boldsymbol{A})=1$ 个自由未知数；并且同解方程组为
$$\begin{cases} x_1-\dfrac{4}{3}x_4=0, \\ x_2+3x_4=0, \\ x_3-\dfrac{4}{3}x_4=0, \end{cases}$$
取 $x_4$ 为自由未知数，得
$$\begin{pmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{pmatrix}=c\begin{pmatrix} \dfrac{4}{3} \\ -3 \\ \dfrac{4}{3} \\ 1 \end{pmatrix}\quad(c\in\mathbb{R}).$$
(2)
$$\boldsymbol{A}=\begin{pmatrix} 1 & 2 & 1 & -1 \\ 3 & 6 & -1 & -3 \\ 5 & 10 & 1 & -5 \end{pmatrix}\xrightarrow[r_3-5r_1]{r_2-3r_1} \begin{pmatrix} 1 & 2 & 1 & -1 \\ 0 & 0 & -4 & 0 \\ 0 & 0 & -4 & 0 \end{pmatrix}\xrightarrow[r_1-r_2,\ r_3+4r_2]{r_2\div(-4)} \begin{pmatrix} 1 & 2 & 0 & -1 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix},$$
取 $x_2$ 和 $x_4$ 为自由未知数，得同解方程组
$$\begin{cases} x_1=-2x_2+x_4, \\ x_3=0, \end{cases}$$
得
$$\begin{pmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{pmatrix}=c_1\begin{pmatrix} -2 \\ 1 \\ 0 \\ 0 \end{pmatrix}+c_2\begin{pmatrix} 1 \\ 0 \\ 0 \\ 1 \end{pmatrix}\quad(c_1,c_2\in\mathbb{R}).$$
(3)
$$\boldsymbol{A}=\begin{pmatrix} 2 & 3 & -1 & -7 \\ 3 & 1 & 2 & -7 \\ 4 & 1 & -3 & 6 \\ 1 & -2 & 5 & -5 \end{pmatrix}\xrightarrow[r_2-3r_1,\ r_3-4r_1,\ r_4-2r_1]{r_1\leftrightarrow r_4} \begin{pmatrix} 1 & -2 & 5 & -5 \\ 0 & 7 & -13 & 8 \\ 0 & 9 & -23 & 26 \\ 0 & 7 & -11 & 3 \end{pmatrix}$$
$$\xrightarrow[r_2\div2,\ r_1+2r_2,\ r_3-7r_2,\ r_4-7r_2]{r_2\leftrightarrow r_3} \begin{pmatrix} 1 & 0 & -5 & 13 \\ 0 & 1 & -5 & 9 \\ 0 & 0 & 22 & -55 \\ 0 & 0 & 2 & -5 \end{pmatrix}\xrightarrow[r_1+5r_3,\ r_2+5r_3,\ r_4-2r_3]{r_3\div22} \begin{pmatrix} 1 & 0 & 0 & \dfrac{1}{2} \\ 0 & 1 & 0 & -\dfrac{7}{2} \\ 0 & 0 & 1 & -\dfrac{5}{2} \\ 0 & 0 & 0 & 0 \end{pmatrix},$$
取 $x_4$ 为自由未知数，得
$$\begin{cases} x_1=-\dfrac{1}{2}x_4, \\ x_2=\dfrac{7}{2}x_4, \\ x_3=\dfrac{5}{2}x_4, \end{cases}\quad\text{即有通解}\quad \begin{pmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{pmatrix}=c\begin{pmatrix} -\dfrac{1}{2} \\ \dfrac{7}{2} \\ \dfrac{5}{2} \\ 1 \end{pmatrix}\quad(c\in\mathbb{R}).$$
(4)
$$\boldsymbol{A}=\begin{pmatrix} 3 & 4 & -5 & 7 \\ 2 & -3 & 3 & -2 \\ 4 & 11 & -13 & 16 \\ 7 & -2 & 1 & 3 \end{pmatrix}\xrightarrow{r_1-r_2} \begin{pmatrix} 1 & 7 & -8 & 9 \\ 2 & -3 & 3 & -2 \\ 4 & 11 & -13 & 16 \\ 7 & -2 & 1 & 3 \end{pmatrix}\xrightarrow[r_3-4r_1,\ r_4-7r_1]{r_2-2r_1} \begin{pmatrix} 1 & 7 & -8 & 9 \\ 0 & -17 & 19 & -20 \\ 0 & -17 & 19 & -20 \\ 0 & -51 & 57 & -60 \end{pmatrix}$$
$$\xrightarrow[r_3-r_2]{r_4-3r_2} \begin{pmatrix} 1 & 7 & -8 & 9 \\ 0 & -17 & 19 & -20 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix}\xrightarrow[r_2\div(-17)]{r_1-7r_2} \begin{pmatrix} 1 & 0 & -\dfrac{3}{17} & \dfrac{13}{17} \\ 0 & 1 & -\dfrac{19}{17} & \dfrac{20}{17} \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix},$$
取 $x_3$ 和 $x_4$ 为自由未知数，得同解方程组
$$\begin{cases} x_1=\dfrac{3}{17}x_3-\dfrac{13}{17}x_4, \\ x_2=\dfrac{19}{17}x_3-\dfrac{20}{17}x_4, \end{cases}$$
即得通解
$$\begin{pmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{pmatrix}=c_1\begin{pmatrix} \dfrac{3}{17} \\ \dfrac{19}{17} \\ 1 \\ 0 \end{pmatrix}+c_2\begin{pmatrix} -\dfrac{13}{17} \\ -\dfrac{20}{17} \\ 0 \\ 1 \end{pmatrix}\quad(c_1,c_2\in\mathbb{R}).$$`,
      exp: String.raw`系数矩阵化行最简形，主元变量用自由未知量表示，自由未知量依次取单位向量即得基础解系；基础解系中向量个数为 $n-R(A)$。`,
      rubric: [
        {text: String.raw`(1) 基础解系与通解正确`, score: 3},
        {text: String.raw`(2) 基础解系与通解正确`, score: 3},
        {text: String.raw`(3) 基础解系与通解正确`, score: 3},
        {text: String.raw`(4) 基础解系与通解正确`, score: 3}
      ]
    },
    {
      id: 'ch3-1-q14',
      point: ['第3章 矩阵的初等变换与线性方程组', '非齐次线性方程组的通解'],
      type: 'calc',
      score: 12,
      q: String.raw`求解下列非齐次线性方程组：
$$(1)\ \begin{cases} 4x_1+2x_2-\ \ x_3=2, \\ 3x_1-\ \ x_2+2x_3=10, \\ 11x_1+3x_2\ \ \ \ \ \ \ =8; \end{cases}\qquad (2)\ \begin{cases} 2x+3y+\ \ z=\ \ 4, \\ \ \ x-2y+4z=-5, \\ 3x+8y-2z=13, \\ 4x-\ \ y+9z=-6; \end{cases}$$
$$(3)\ \begin{cases} 2x+y-z+w=1, \\ 4x+2y-2z+w=2, \\ 2x+y-z-w=1; \end{cases}\qquad (4)\ \begin{cases} 2x+y-z+w=1, \\ 3x-2y+z-3w=4, \\ \ \ x+4y-3z+5w=-2. \end{cases}$$`,
      ans: String.raw`本题中分别以 $\boldsymbol{A}$ 和 $\boldsymbol{B}$ 表示方程组的系数矩阵和增广矩阵.
(1)
$$\boldsymbol{B}=\begin{pmatrix} 4 & 2 & -1 & 2 \\ 3 & -1 & 2 & 10 \\ 11 & 3 & 0 & 8 \end{pmatrix}\xrightarrow{r_1-r_2} \begin{pmatrix} 1 & 3 & -3 & -8 \\ 3 & -1 & 2 & 10 \\ 11 & 3 & 0 & 8 \end{pmatrix}\xrightarrow[r_3-11r_1]{r_2-3r_1} \begin{pmatrix} 1 & 3 & -3 & -8 \\ 0 & -10 & 11 & 34 \\ 0 & -30 & 33 & 96 \end{pmatrix}$$
$$\xrightarrow{r_3-3r_2} \begin{pmatrix} 1 & 3 & -3 & -8 \\ 0 & -10 & 11 & 34 \\ 0 & 0 & 0 & -6 \end{pmatrix},$$
因 $R(\boldsymbol{A})=2,R(\boldsymbol{B})=3,R(\boldsymbol{A})\neq R(\boldsymbol{B})$，知方程组无解；
(2)
$$\boldsymbol{B}=\begin{pmatrix} 2 & 3 & 1 & 4 \\ 1 & -2 & 4 & -5 \\ 3 & 8 & -2 & 13 \\ 4 & -1 & 9 & -6 \end{pmatrix}\xrightarrow{r_1\leftrightarrow r_2} \begin{pmatrix} 1 & -2 & 4 & -5 \\ 2 & 3 & 1 & 4 \\ 3 & 8 & -2 & 13 \\ 4 & -1 & 9 & -6 \end{pmatrix}$$
$$\xrightarrow[r_3-3r_1,\ r_4-4r_1]{r_2-2r_1} \begin{pmatrix} 1 & -2 & 4 & -5 \\ 0 & 7 & -7 & 14 \\ 0 & 14 & -14 & 28 \\ 0 & 7 & -7 & 14 \end{pmatrix}\xrightarrow[r_3-14r_2,\ r_4-7r_2]{r_2\div7} \begin{pmatrix} 1 & -2 & 4 & -5 \\ 0 & 1 & -1 & 2 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix}$$
$$\xrightarrow{r_1+2r_2} \begin{pmatrix} 1 & 0 & 2 & -1 \\ 0 & 1 & -1 & 2 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix},$$
因 $R(\boldsymbol{A})=R(\boldsymbol{B})=2<3$，故方程组有无限多解，并且有 $3-R(\boldsymbol{A})=1$ 个自由未知数. 选 $z$ 为自由未知数，得到同解方程组：
$$\begin{cases} x+2z=-1, \\ y-z=2, \end{cases}\Rightarrow\begin{cases} x=-2z-1, \\ y=z+2, \end{cases}$$
即得
$$\begin{pmatrix} x \\ y \\ z \end{pmatrix}=c\begin{pmatrix} -2 \\ 1 \\ 1 \end{pmatrix}+\begin{pmatrix} -1 \\ 2 \\ 0 \end{pmatrix}\quad(c\in\mathbb{R});$$
(3)
$$\boldsymbol{B}=\begin{pmatrix} 2 & 1 & -1 & 1 & 1 \\ 4 & 2 & -2 & 1 & 2 \\ 2 & 1 & -1 & -1 & 1 \end{pmatrix}\xrightarrow[r_3-r_1]{r_2-2r_1} \begin{pmatrix} 2 & 1 & -1 & 1 & 1 \\ 0 & 0 & 0 & -1 & 0 \\ 0 & 0 & 0 & -2 & 0 \end{pmatrix}$$
$$\xrightarrow[r_3-2r_2,\ r_1\div2]{r_2\times(-1)} \begin{pmatrix} 1 & \dfrac{1}{2} & -\dfrac{1}{2} & 0 & \dfrac{1}{2} \\ 0 & 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{pmatrix},$$
选 $y,z$ 为自由未知数，得到同解方程组
$$\begin{cases} x=-\dfrac{1}{2}y+\dfrac{1}{2}z+\dfrac{1}{2}, \\ w=0, \end{cases}$$
即得
$$\begin{pmatrix} x \\ y \\ z \\ w \end{pmatrix}=c_1\begin{pmatrix} -\dfrac{1}{2} \\ 1 \\ 0 \\ 0 \end{pmatrix}+c_2\begin{pmatrix} \dfrac{1}{2} \\ 0 \\ 1 \\ 0 \end{pmatrix}+\begin{pmatrix} \dfrac{1}{2} \\ 0 \\ 0 \\ 0 \end{pmatrix}\quad(c_1,c_2\in\mathbb{R});$$
(4)
$$\boldsymbol{B}=\begin{pmatrix} 2 & 1 & -1 & 1 & 1 \\ 3 & -2 & 1 & -3 & 4 \\ 1 & 4 & -3 & 5 & -2 \end{pmatrix}\xrightarrow{r_1\leftrightarrow r_3} \begin{pmatrix} 1 & 4 & -3 & 5 & -2 \\ 3 & -2 & 1 & -3 & 4 \\ 2 & 1 & -1 & 1 & 1 \end{pmatrix}$$
$$\xrightarrow[r_3-2r_1]{r_2-3r_1} \begin{pmatrix} 1 & 4 & -3 & 5 & -2 \\ 0 & -14 & 10 & -18 & 10 \\ 0 & -7 & 5 & -9 & 5 \end{pmatrix}\xrightarrow[r_2\div(-14)]{r_3-\frac{1}{2}r_2} \begin{pmatrix} 1 & 4 & -3 & 5 & -2 \\ 0 & 1 & -\dfrac{5}{7} & \dfrac{9}{7} & -\dfrac{5}{7} \\ 0 & 0 & 0 & 0 & 0 \end{pmatrix}$$
$$\xrightarrow{r_1-4r_2} \begin{pmatrix} 1 & 0 & -\dfrac{1}{7} & -\dfrac{1}{7} & \dfrac{6}{7} \\ 0 & 1 & -\dfrac{5}{7} & \dfrac{9}{7} & -\dfrac{5}{7} \\ 0 & 0 & 0 & 0 & 0 \end{pmatrix},$$
选 $z,w$ 为自由未知数，得同解方程组
$$\begin{cases} x=\dfrac{1}{7}z+\dfrac{1}{7}w+\dfrac{6}{7}, \\ y=\dfrac{5}{7}z-\dfrac{9}{7}w-\dfrac{5}{7}, \end{cases}$$
即得
$$\begin{pmatrix} x \\ y \\ z \\ w \end{pmatrix}=c_1\begin{pmatrix} \dfrac{1}{7} \\ \dfrac{5}{7} \\ 1 \\ 0 \end{pmatrix}+c_2\begin{pmatrix} \dfrac{1}{7} \\ -\dfrac{9}{7} \\ 0 \\ 1 \end{pmatrix}+\begin{pmatrix} \dfrac{6}{7} \\ -\dfrac{5}{7} \\ 0 \\ 0 \end{pmatrix}\quad(c_1,c_2\in\mathbb{R}).$$`,
      exp: String.raw`先由 $R(A)$ 与 $R(A\mid b)$ 判断无解或有解；有解时用行最简形求一个特解，再求对应齐次方程组的基础解系，通解=特解+齐次通解。`,
      rubric: [
        {text: String.raw`(1) 判断无解并说明矛盾`, score: 2},
        {text: String.raw`(2) 基础解系与特解正确`, score: 3},
        {text: String.raw`(3) 基础解系与特解正确`, score: 3},
        {text: String.raw`(4) 基础解系与特解正确`, score: 4}
      ]
    },
    {
      id: 'ch3-1-q15',
      point: ['第3章 矩阵的初等变换与线性方程组', '由通解反求齐次线性方程组'],
      type: 'calc',
      score: 5,
      q: String.raw`写出一个以
$$\boldsymbol{x}=c_1\begin{pmatrix} 2 \\ -3 \\ 1 \\ 0 \end{pmatrix}+c_2\begin{pmatrix} -2 \\ 4 \\ 0 \\ 1 \end{pmatrix}$$
为通解的齐次线性方程组.`,
      ans: String.raw`把 (3.2) 式改写为
$$\begin{pmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{pmatrix}=\begin{pmatrix} 2c_1-2c_2 \\ -3c_1+4c_2 \\ c_1 \\ c_2 \end{pmatrix}\xrightarrow{\text{以 }c_1=x_3,\ c_2=x_4\text{ 代入}} \begin{pmatrix} 2x_3-2x_4 \\ -3x_3+4x_4 \\ x_3 \\ x_4 \end{pmatrix},$$
由此知所求方程组有 2 个自由未知数 $x_3,x_4$，且对应的方程组为
$$\begin{cases} x_1=2x_3-2x_4, \\ x_2=-3x_3+4x_4, \end{cases}\quad\text{即}\quad\begin{cases} x_1-2x_3+2x_4=0, \\ x_2+3x_3-4x_4=0, \end{cases}$$
它以 (3.2) 式为通解.
注　(1) 有无限多个齐次方程组以 (3.2) 式为通解表示式，这里给出比较简单的一个，即系数矩阵为行最简形.
(2) 本题与习题四题 23 相仿，是同一问题的两种提法.`,
      exp: String.raw`把通解中任意常数对应的坐标取为 $x_3,x_4$，反解出 $x_1,x_2$ 关于它们的表达式，再写成齐次方程。`,
      rubric: [
        {text: String.raw`由基础解系写出约束方程`, score: 3},
        {text: String.raw`验证且说明解空间维数匹配`, score: 2}
      ]
    },
    {
      id: 'ch3-1-q16',
      point: ['第3章 矩阵的初等变换与线性方程组', '含参数方程组的解的判定与通解'],
      type: 'calc',
      score: 10,
      q: String.raw`设有线性方程组
$$\begin{pmatrix} 1 & \lambda-1 & -2 \\ 0 & \lambda-2 & \lambda+1 \\ 0 & 0 & 2\lambda+1 \end{pmatrix}\begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix}=\begin{pmatrix} 1 \\ 3 \\ 5 \end{pmatrix},$$
问 $\lambda$ 为何值时 (1) 有唯一解；(2) 无解；(3) 有无穷多解？并在有无穷多解时求其通解.`,
      ans: String.raw`记此方程组为 $\boldsymbol{Ax}=\boldsymbol{b}$，那么当 $\lambda\neq2$，且 $\lambda\neq-\dfrac{1}{2}$ 时 $R(\boldsymbol{A})=R(\boldsymbol{A},\boldsymbol{b})=3$，有唯一解；当 $\lambda=-\dfrac{1}{2}$ 时，$R(\boldsymbol{A})=2$，而 $R(\boldsymbol{A},\boldsymbol{b})=3$，故方程组无解；当 $\lambda=2$ 时，
$$(\boldsymbol{A},\boldsymbol{b})=\begin{pmatrix} 1 & 1 & -2 & 1 \\ 0 & 0 & 3 & 3 \\ 0 & 0 & 5 & 5 \end{pmatrix}\sim\begin{pmatrix} 1 & 1 & 0 & 3 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 0 \end{pmatrix},$$
$R(\boldsymbol{A})=R(\boldsymbol{A},\boldsymbol{b})=2<3$，故方程组有无穷多解，且同解方程组为
$$\begin{cases} x_1=-x_2+3, \\ x_3=1, \end{cases}\quad\text{得通解}\quad\begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix}=c\begin{pmatrix} -1 \\ 1 \\ 0 \end{pmatrix}+\begin{pmatrix} 3 \\ 0 \\ 1 \end{pmatrix}\quad(c\in\mathbb{R}).$$`,
      exp: String.raw`阶梯形方程组先看对角元：全非零则唯一解；出现零对角元时分别检查对应行是 $0=d$（无解）还是 $0=0$（无穷多解）。`,
      rubric: [
        {text: String.raw`唯一解条件正确`, score: 3},
        {text: String.raw`无解条件正确`, score: 3},
        {text: String.raw`无穷多解条件与通解正确`, score: 4}
      ]
    },
    {
      id: 'ch3-1-q17',
      point: ['第3章 矩阵的初等变换与线性方程组', '含参数对称方程组的解的判定'],
      type: 'calc',
      score: 10,
      q: String.raw`$\lambda$ 取何值时，非齐次线性方程组
$$\begin{cases} \lambda x_1+\ \ x_2+\ \ x_3=1, \\ \ \ x_1+\lambda x_2+\ \ x_3=\lambda, \\ \ \ x_1+\ \ x_2+\lambda x_3=\lambda^2 \end{cases}$$
(1) 有唯一解；(2) 无解；(3) 有无穷多解？并在有无穷多解时求其通解.`,
      ans: String.raw`仿照教材例 13，本题也有两种解法，且以行列式解法较为简单，故这里只用此法解之.
系数矩阵 $\boldsymbol{A}$ 的行列式为 [可参看习题一题 8(2)]
$$|\boldsymbol{A}|=\begin{vmatrix} \lambda & 1 & 1 \\ 1 & \lambda & 1 \\ 1 & 1 & \lambda \end{vmatrix}\xrightarrow[r_1\div(\lambda+2)]{r_1+r_2+r_3}(\lambda+2)\begin{vmatrix} 1 & 1 & 1 \\ 1 & \lambda & 1 \\ 1 & 1 & \lambda \end{vmatrix}$$
$$\xrightarrow[r_3-r_1]{r_2-r_1}(\lambda+2)\begin{vmatrix} 1 & 1 & 1 \\ 0 & \lambda-1 & 0 \\ 0 & 0 & \lambda-1 \end{vmatrix}=(\lambda-1)^2(\lambda+2).$$
当 $|\boldsymbol{A}|\neq0$ 时，即当 $\lambda\neq1,\lambda\neq-2$ 时，$R(\boldsymbol{A})=3$，方程组有唯一解；
当 $\lambda=1$ 时，增广矩阵成为
$$\boldsymbol{B}=\begin{pmatrix} 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 1 \\ 1 & 1 & 1 & 1 \end{pmatrix}\sim\begin{pmatrix} 1 & 1 & 1 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix},$$
可见，$R(\boldsymbol{A})=R(\boldsymbol{B})=1<3$，于是方程组有无穷多解. 因同解方程为 $x_1=-x_2-x_3+1$，
故通解为
$$\begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix}=c_1\begin{pmatrix} -1 \\ 1 \\ 0 \end{pmatrix}+c_2\begin{pmatrix} -1 \\ 0 \\ 1 \end{pmatrix}+\begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix}\quad(c_1,c_2\in\mathbb{R}).$$
当 $\lambda=-2$ 时，
$$\boldsymbol{B}=\begin{pmatrix} -2 & 1 & 1 & 1 \\ 1 & -2 & 1 & -2 \\ 1 & 1 & -2 & 4 \end{pmatrix}\xrightarrow[r_2-r_1,\ r_3+2r_1]{r_3\leftrightarrow r_1} \begin{pmatrix} 1 & 1 & -2 & 4 \\ 0 & -3 & 3 & -6 \\ 0 & 3 & -3 & 9 \end{pmatrix}\xrightarrow{r_3+r_2} \begin{pmatrix} 1 & 1 & -2 & 4 \\ 0 & -3 & 3 & -6 \\ 0 & 0 & 0 & 3 \end{pmatrix},$$
可见 $R(\boldsymbol{A})=2,R(\boldsymbol{B})=3,R(\boldsymbol{A})\neq R(\boldsymbol{B})$，于是方程组无解.`,
      exp: String.raw`先把行列式分解；参数使行列式为零时，把该值代回原方程组，用“三式相加”等整体技巧判断是矛盾还是降为一个方程。`,
      rubric: [
        {text: String.raw`行列式计算并分解`, score: 3},
        {text: String.raw`唯一解与无解条件正确`, score: 4},
        {text: String.raw`无穷多解时的通解正确`, score: 3}
      ]
    },
    {
      id: 'ch3-1-q18',
      point: ['第3章 矩阵的初等变换与线性方程组', '含参数方程组的相容条件'],
      type: 'calc',
      score: 8,
      q: String.raw`非齐次线性方程组
$$\begin{cases} -2x_1+\ \ x_2+\ \ x_3=-2, \\ \ \ x_1-2x_2+\ \ x_3=\lambda, \\ \ \ x_1+\ \ x_2-2x_3=\lambda^2 \end{cases}$$
当 $\lambda$ 取何值时有解？并求出它的通解.`,
      ans: String.raw`这里系数矩阵 $\boldsymbol{A}$ 是方阵，但 $\boldsymbol{A}$ 中不含参数，故以对增广矩阵作初等行变换为宜，求解如下：
$$\boldsymbol{B}=\begin{pmatrix} -2 & 1 & 1 & -2 \\ 1 & -2 & 1 & \lambda \\ 1 & 1 & -2 & \lambda^2 \end{pmatrix}\xrightarrow{r_1\leftrightarrow r_2} \begin{pmatrix} 1 & -2 & 1 & \lambda \\ -2 & 1 & 1 & -2 \\ 1 & 1 & -2 & \lambda^2 \end{pmatrix}$$
$$\xrightarrow[r_3-r_1]{r_2+2r_1} \begin{pmatrix} 1 & -2 & 1 & \lambda \\ 0 & -3 & 3 & -2+2\lambda \\ 0 & 3 & -3 & \lambda^2-\lambda \end{pmatrix}\xrightarrow[r_3+r_2]{r_2\div(-3)} \begin{pmatrix} 1 & -2 & 1 & \lambda \\ 0 & 1 & -1 & \dfrac{2}{3}(1-\lambda) \\ 0 & 0 & 0 & (\lambda-1)(\lambda+2) \end{pmatrix},$$
因 $R(\boldsymbol{A})=2$，故当 $R(\boldsymbol{B})=2$，即当 $\lambda=1$ 或 $\lambda=-2$ 时，方程组有解.
当 $\lambda=1$ 时，
$$\boldsymbol{B}\sim\begin{pmatrix} 1 & -2 & 1 & 1 \\ 0 & 1 & -1 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix}\xrightarrow{r_1+2r_2} \begin{pmatrix} 1 & 0 & -1 & 1 \\ 0 & 1 & -1 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix},$$
选 $x_3$ 为自由未知数，得同解方程组
$$\begin{cases} x_1=x_3+1, \\ x_2=x_3, \end{cases}$$
即
$$\begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix}=c\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}+\begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix}\quad(c\in\mathbb{R});$$
当 $\lambda=-2$ 时，
$$\boldsymbol{B}\sim\begin{pmatrix} 1 & -2 & 1 & -2 \\ 0 & 1 & -1 & 2 \\ 0 & 0 & 0 & 0 \end{pmatrix}\xrightarrow{r_1+2r_2} \begin{pmatrix} 1 & 0 & -1 & 2 \\ 0 & 1 & -1 & 2 \\ 0 & 0 & 0 & 0 \end{pmatrix},$$
选 $x_3$ 为自由未知数，得
$$\begin{cases} x_1=x_3+2, \\ x_2=x_3+2, \end{cases}$$
即
$$\begin{pmatrix} x_1 \\ x_2 \\ x_3 \end{pmatrix}=c\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}+\begin{pmatrix} 2 \\ 2 \\ 0 \end{pmatrix}\quad(c\in\mathbb{R}).$$`,
      exp: String.raw`三式相加发现左端恒为 $0$，由此得到相容条件，再对两个参数值分别求基础解系与特解。`,
      rubric: [
        {text: String.raw`由三式相加求得 $\lambda=1$ 或 $-2$`, score: 3},
        {text: String.raw`$\lambda=1$ 的通解正确`, score: 2},
        {text: String.raw`$\lambda=-2$ 的通解正确`, score: 3}
      ]
    },
    {
      id: 'ch3-1-q19',
      point: ['第3章 矩阵的初等变换与线性方程组', '含参数方程组的讨论与通解'],
      type: 'calc',
      score: 10,
      q: String.raw`设
$$\begin{cases} (2-\lambda)x_1\quad\ \ +2x_2\quad\ \ -2x_3=1, \\ \quad\ \ 2x_1+(5-\lambda)x_2-4x_3=2, \\ -2x_1\quad\ \ -4x_2+(5-\lambda)x_3=-(\lambda+1), \end{cases}$$
问 $\lambda$ 为何值时，此方程组有唯一解、无解或有无穷多解？并在有无穷多解时求其通解.`,
      ans: String.raw`由于系数矩阵是方阵，其行列式
$$|\boldsymbol{A}|=\begin{vmatrix} 2-\lambda & 2 & -2 \\ 2 & 5-\lambda & -4 \\ -2 & -4 & 5-\lambda \end{vmatrix}\xrightarrow[c_3+c_2]{r_3+r_2} \begin{vmatrix} 2-\lambda & 2 & 0 \\ 2 & 5-\lambda & 1-\lambda \\ 0 & 1-\lambda & 2(1-\lambda) \end{vmatrix}$$
$$=(1-\lambda)\begin{vmatrix} 2-\lambda & 2 & 0 \\ 2 & 5-\lambda & 1 \\ 0 & 1 & 2 \end{vmatrix}\xrightarrow{c_3-2c_2} (1-\lambda)\begin{vmatrix} 2-\lambda & 2 & -4 \\ 2 & 5-\lambda & \lambda-9 \\ 0 & 1 & 0 \end{vmatrix}$$
$$=(\lambda-1)\begin{vmatrix} 2-\lambda & -4 \\ 2 & \lambda-9 \end{vmatrix}=-(\lambda-1)^2(\lambda-10),$$
当 $|\boldsymbol{A}|\neq0$，即 $\lambda\neq1$ 且 $\lambda\neq10$ 时，方程组有唯一解；
当 $\lambda=10$ 时，增广矩阵成为
$$\boldsymbol{B}=\begin{pmatrix} -8 & 2 & -2 & 1 \\ 2 & -5 & -4 & 2 \\ -2 & -4 & -5 & -11 \end{pmatrix}\xrightarrow[r_3+4r_1]{r_1+r_2} \begin{pmatrix} 2 & -5 & -4 & 2 \\ 0 & -18 & -18 & 9 \\ 0 & -9 & -9 & -9 \end{pmatrix}\sim\begin{pmatrix} 2 & -5 & -4 & 2 \\ 0 & 1 & 1 & \dfrac{1}{2} \\ 0 & 0 & 0 & 1 \end{pmatrix},$$
可见 $R(\boldsymbol{A})=2,R(\boldsymbol{B})=3,R(\boldsymbol{A})\neq R(\boldsymbol{B})$，方程组无解；
当 $\lambda=1$ 时，增广矩阵成为
$$\boldsymbol{B}=\begin{pmatrix} 1 & 2 & -2 & 1 \\ 2 & 4 & -4 & 2 \\ -2 & -4 & 4 & -2 \end{pmatrix}\overset{r}{\sim}\begin{pmatrix} 1 & 2 & -2 & 1 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix},$$
知 $R(\boldsymbol{A})=R(\boldsymbol{B})=1$，方程组有无穷多解，且其通解为
$$\boldsymbol{x}=c_1\begin{pmatrix} -2 \\ 1 \\ 0 \end{pmatrix}+c_2\begin{pmatrix} 2 \\ 0 \\ 1 \end{pmatrix}+\begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix}\quad(c_1,c_2\in\mathbb{R}).$$`,
      exp: String.raw`按“行列式为零的两个参数值分别代入”的套路：一个可能矛盾无解，一个可能无穷多解，无穷多解时用行最简形写出通解。`,
      rubric: [
        {text: String.raw`行列式分解正确`, score: 3},
        {text: String.raw`唯一解、无解条件正确`, score: 3},
        {text: String.raw`无穷多解时通解正确`, score: 4}
      ]
    },
    {
      id: 'ch3-1-q20',
      point: ['第3章 矩阵的初等变换与线性方程组', '秩为1矩阵的分解与证明'],
      type: 'calc',
      score: 6,
      q: String.raw`证明 $R(\boldsymbol{A})=1$ 的充分必要条件是存在非零列向量 $\boldsymbol{a}$ 和非零行向量 $\boldsymbol{b}^{\mathrm{T}}$，使 $\boldsymbol{A}=\boldsymbol{ab}^{\mathrm{T}}$.`,
      ans: String.raw`先证充分性. 设 $\boldsymbol{a}=(a_1,a_2,\cdots,a_m)^{\mathrm{T}},\boldsymbol{b}^{\mathrm{T}}=(b_1,b_2,\cdots,b_n)^{\mathrm{T}}$，并不妨设 $a_1b_1\neq0$.
按矩阵秩的性质 ⑦，由 $\boldsymbol{A}=\boldsymbol{ab}^{\mathrm{T}}$ 有 $R(\boldsymbol{A})\leqslant R(\boldsymbol{a})=1$；另一方面，$\boldsymbol{A}$ 的 $(1,1)$ 元 $a_1b_1\neq0$，知 $R(\boldsymbol{A})\geqslant1$. 于是 $R(\boldsymbol{A})=1$.
再证必要性. 设 $\boldsymbol{A}=(a_{ij})_{m\times n},R(\boldsymbol{A})=1$，并不妨设 $a_{kl}\neq0$.
因 $R(\boldsymbol{A})=1$，知 $\boldsymbol{A}$ 的所有二阶子式均为零，故对 $\boldsymbol{A}$ 的任一元 $a_{ij}$（$i\neq k,j\neq l$）有
$$\begin{vmatrix} a_{ij} & a_{il} \\ a_{kj} & a_{kl} \end{vmatrix}=0,\quad\text{即}\quad a_{kl}a_{ij}=a_{il}a_{kj}.$$
上式当 $i=k$ 或 $j=l$ 时也显然成立. 于是
$$\begin{pmatrix} a_{1l} \\ a_{2l} \\ \vdots \\ a_{ml} \end{pmatrix}(a_{k1},a_{k2},\cdots,a_{kn})=(a_{il}a_{kj})_{m\times n}=(a_{kl}a_{ij})_{m\times n}=a_{kl}\boldsymbol{A}.$$
令 $\boldsymbol{a}=\dfrac{1}{a_{kl}}\begin{pmatrix} a_{1l} \\ a_{2l} \\ \vdots \\ a_{ml} \end{pmatrix},\boldsymbol{b}^{\mathrm{T}}=(a_{k1},a_{k2},\cdots,a_{kn})$，则因 $a_{kl}\neq0$，故 $\boldsymbol{a},\boldsymbol{b}^{\mathrm{T}}$ 分别是非零
列向量和非零行向量，且有 $\boldsymbol{A}=\boldsymbol{ab}^{\mathrm{T}}$.`,
      exp: String.raw`秩为 $1$ 的矩阵各列都成比例，把比例系数收集成行向量即可；反过来列向量乘行向量的所得各列成比例，秩不超过 $1$。`,
      rubric: [
        {text: String.raw`必要性：由列成比例写出 $A=\boldsymbol{a}\boldsymbol{b}^{\mathrm{T}}$`, score: 3},
        {text: String.raw`充分性：说明 $R(A)\le1$ 且 $A\ne O$`, score: 3}
      ]
    },
    {
      id: 'ch3-1-q21',
      point: ['第3章 矩阵的初等变换与线性方程组', '列满秩矩阵与同解方程组'],
      type: 'calc',
      score: 5,
      q: String.raw`设 $\boldsymbol{A}$ 为列满秩矩阵，$\boldsymbol{AB}=\boldsymbol{C}$，证明方程 $\boldsymbol{Bx}=\boldsymbol{0}$ 与 $\boldsymbol{Cx}=\boldsymbol{0}$ 同解.`,
      ans: String.raw`若 $\boldsymbol{x}$ 满足 $\boldsymbol{Bx}=\boldsymbol{0}$，则 $\boldsymbol{ABx}=\boldsymbol{0}$，即 $\boldsymbol{Cx}=\boldsymbol{0}$；
若 $\boldsymbol{x}$ 满足 $\boldsymbol{Cx}=\boldsymbol{0}$，即 $\boldsymbol{ABx}=\boldsymbol{0}$，因 $\boldsymbol{A}$ 为列满秩矩阵，由定理 4 知方程 $\boldsymbol{Ay}=\boldsymbol{0}$ 只有零解，故 $\boldsymbol{Bx}=\boldsymbol{0}$.
综上即知方程 $\boldsymbol{Bx}=\boldsymbol{0}$ 与 $\boldsymbol{Cx}=\boldsymbol{0}$ 同解.`,
      exp: String.raw`列满秩等价于“$A\boldsymbol{y}=\boldsymbol{0}$ 只有零解”；把 $\boldsymbol{Cx}=\boldsymbol{0}$ 看成 $\boldsymbol{Bx}$ 再左乘 $A$ 的复合。`,
      rubric: [
        {text: String.raw`指出 $A\boldsymbol{y}=\boldsymbol{0}$ 只有零解`, score: 2},
        {text: String.raw`双向验证同解`, score: 3}
      ]
    },
    {
      id: 'ch3-1-q22',
      point: ['第3章 矩阵的初等变换与线性方程组', '矩阵方程有解的充要条件'],
      type: 'calc',
      score: 5,
      q: String.raw`设 $\boldsymbol{A}$ 为 $m\times n$ 矩阵，证明方程 $\boldsymbol{AX}=\boldsymbol{E}_m$ 有解的充分必要条件是 $R(\boldsymbol{A})=m$.`,
      ans: String.raw`按定理 6 知，方程 $\boldsymbol{AX}=\boldsymbol{E}_m$ 有解 $\iff R(\boldsymbol{A})=R(\boldsymbol{A},\boldsymbol{E}_m)$，而 $(\boldsymbol{A},\boldsymbol{E}_m)$ 含 $m$ 行，有 $R(\boldsymbol{A},\boldsymbol{E}_m)\leqslant m$；又 $R(\boldsymbol{A},\boldsymbol{E}_m)\geqslant R(\boldsymbol{E}_m)=m$，因此 $R(\boldsymbol{A},\boldsymbol{E}_m)=m$. 所以方程 $\boldsymbol{AX}=\boldsymbol{E}_m$ 有解 $\iff R(\boldsymbol{A})=m$.`,
      exp: String.raw`按列拆开矩阵方程，转化为 $m$ 个有右端项 $\boldsymbol{e}_j$ 的线性方程组；有解条件用秩判定 $R(A)=R(A\mid\boldsymbol{e}_j)$。`,
      rubric: [
        {text: String.raw`按列拆分为 $m$ 个方程组`, score: 2},
        {text: String.raw`用秩的判定完成充要性证明`, score: 3}
      ]
    }
  ]
};
