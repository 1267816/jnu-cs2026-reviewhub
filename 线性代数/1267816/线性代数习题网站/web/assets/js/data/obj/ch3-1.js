/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch3-1',
  name: '习题三 矩阵的初等变换与线性方程组',
  questions: [
    {
      id: 'o-ch3-1-q1-s1',
      src: 'ch3-1-q1',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'choice',
      score: 3,
      q: String.raw`用初等行变换把下列矩阵化为行最简形矩阵：
$$\begin{pmatrix} 1 & 0 & 2 & -1 \\ 2 & 0 & 3 & 1 \\ 3 & 0 & 4 & 3 \end{pmatrix}$$
（　）`,
      opts: [String.raw`$$\boldsymbol{A}^{-1}=\begin{pmatrix} 1 & 1 & -2 & -4 \\ 0 & 1 & 0 & -1 \\ -1 & -1 & 3 & 6 \\ 2 & 1 & -6 & -10 \end{pmatrix}.$$`, String.raw`$$\begin{pmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{pmatrix}=c\begin{pmatrix} \dfrac{4}{3} \\ -3 \\ \dfrac{4}{3} \\ 1 \end{pmatrix}\quad(c\in\mathbb{R}).$$`, String.raw`$$\xrightarrow{r_1-2r_2} \begin{pmatrix} 1 & 0 & 0 & 5 \\ 0 & 0 & 1 & -3 \\ 0 & 0 & 0 & 0 \end{pmatrix};$$`, String.raw`$$\boldsymbol{A}^{-1}=\begin{pmatrix} \dfrac{7}{6} & \dfrac{2}{3} & -\dfrac{3}{2} \\ -1 & -1 & 2 \\ -\dfrac{1}{2} & 0 & \dfrac{1}{2} \end{pmatrix};$$`],
      ans: 'C',
      exp: String.raw`行最简形要求：非零行在零行之上、主元全为 $1$、主元所在列其余元全为 $0$。按“先造主元、再向上消元”的顺序做。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q1-s2',
      src: 'ch3-1-q1',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`用初等行变换把下列矩阵化为行最简形矩阵：
$$\begin{pmatrix} 0 & 2 & -3 & 1 \\ 0 & 3 & -4 & 3 \\ 0 & 4 & -7 & -1 \end{pmatrix};$$
______`,
      ans: String.raw`$$\begin{pmatrix} 0 & 2 & -3 & 1 \\ 0 & 3 & -4 & 3 \\ 0 & 4 & -7 & -1 \end{pmatrix}\xrightarrow[r_3-2r_1]{r_2-r_1} \begin{pmatrix} 0 & 2 & -3 & 1 \\ 0 & 1 & -1 & 2 \\ 0 & 0 & -1 & -3 \end{pmatrix}\xrightarrow{r_1\leftrightarrow r_2} \begin{pmatrix} 0 & 1 & -1 & 2 \\ 0 & 2 & -3 & 1 \\ 0 & 0 & -1 & -3 \end{pmatrix}$$
$$\xrightarrow[r_2-2r_1]{r_3\times(-1)} \begin{pmatrix} 0 & 1 & -1 & 2 \\ 0 & 0 & -1 & -3 \\ 0 & 0 & 1 & 3 \end{pmatrix}\xrightarrow{r_3+r_2} \begin{pmatrix} 0 & 1 & 0 & 5 \\ 0 & 0 & 1 & 3 \\ 0 & 0 & 0 & 0 \end{pmatrix};$$`,
      exp: String.raw`行最简形要求：非零行在零行之上、主元全为 $1$、主元所在列其余元全为 $0$。按“先造主元、再向上消元”的顺序做。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q1-s3',
      src: 'ch3-1-q1',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'choice',
      score: 3,
      q: String.raw`用初等行变换把下列矩阵化为行最简形矩阵：
$$\begin{pmatrix} 1 & -1 & 3 & -4 & 3 \\ 3 & -3 & 5 & -4 & 1 \\ 2 & -2 & 3 & -2 & 0 \\ 3 & -3 & 4 & -2 & -1 \end{pmatrix}$$
（　）`,
      opts: [String.raw`$$\xrightarrow[r_3+3r_2]{r_1-3r_2} \begin{pmatrix} 1 & -1 & 0 & 2 & -3 \\ 0 & 0 & 1 & -2 & 2 \\ 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{pmatrix};$$`, String.raw`$$\begin{pmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{pmatrix}=c_1\begin{pmatrix} \dfrac{3}{17} \\ \dfrac{19}{17} \\ 1 \\ 0 \end{pmatrix}+c_2\begin{pmatrix} -\dfrac{13}{17} \\ -\dfrac{20}{17} \\ 0 \\ 1 \end{pmatrix}\quad(c_1,c_2\in\mathbb{R}).$$`, String.raw`$$\begin{pmatrix} x \\ y \\ z \\ w \end{pmatrix}=c_1\begin{pmatrix} \dfrac{1}{7} \\ \dfrac{5}{7} \\ 1 \\ 0 \end{pmatrix}+c_2\begin{pmatrix} \dfrac{1}{7} \\ -\dfrac{9}{7} \\ 0 \\ 1 \end{pmatrix}+\begin{pmatrix} \dfrac{6}{7} \\ -\dfrac{5}{7} \\ 0 \\ 0 \end{pmatrix}\quad(c_1,c_2\in\mathbb{R}).$$`, String.raw`$$\xrightarrow[r_4-r_3]{r_2+r_3} \begin{pmatrix} 1 & 0 & 2 & 0 & -2 \\ 0 & 1 & -1 & 0 & 3 \\ 0 & 0 & 0 & 1 & 4 \\ 0 & 0 & 0 & 0 & 0 \end{pmatrix}.$$`],
      ans: 'A',
      exp: String.raw`行最简形要求：非零行在零行之上、主元全为 $1$、主元所在列其余元全为 $0$。按“先造主元、再向上消元”的顺序做。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q1-s4',
      src: 'ch3-1-q1',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`用初等行变换把下列矩阵化为行最简形矩阵：
$$\begin{pmatrix} 2 & 3 & 1 & -3 & -7 \\ 1 & 2 & 0 & -2 & -4 \\ 3 & -2 & 8 & 3 & 0 \\ 2 & -3 & 7 & 4 & 3 \end{pmatrix}.$$
______`,
      ans: String.raw`$$\begin{pmatrix} 2 & 3 & 1 & -3 & -7 \\ 1 & 2 & 0 & -2 & -4 \\ 3 & -2 & 8 & 3 & 0 \\ 2 & -3 & 7 & 4 & 3 \end{pmatrix}\xrightarrow{r_1\leftrightarrow r_2} \begin{pmatrix} 1 & 2 & 0 & -2 & -4 \\ 2 & 3 & 1 & -3 & -7 \\ 3 & -2 & 8 & 3 & 0 \\ 2 & -3 & 7 & 4 & 3 \end{pmatrix}$$
$$\xrightarrow[r_3-3r_1,\ r_4-2r_1]{r_2-2r_1} \begin{pmatrix} 1 & 2 & 0 & -2 & -4 \\ 0 & -1 & 1 & 1 & 1 \\ 0 & -8 & 8 & 9 & 12 \\ 0 & -7 & 7 & 8 & 11 \end{pmatrix}\xrightarrow[r_1-2r_2,\ r_3+8r_2,\ r_4+7r_2]{r_2\times(-1)} \begin{pmatrix} 1 & 0 & 2 & 0 & -2 \\ 0 & 1 & -1 & -1 & -1 \\ 0 & 0 & 0 & 1 & 4 \\ 0 & 0 & 0 & 1 & 4 \end{pmatrix}$$
$$\xrightarrow[r_4-r_3]{r_2+r_3} \begin{pmatrix} 1 & 0 & 2 & 0 & -2 \\ 0 & 1 & -1 & 0 & 3 \\ 0 & 0 & 0 & 1 & 4 \\ 0 & 0 & 0 & 0 & 0 \end{pmatrix}.$$`,
      exp: String.raw`行最简形要求：非零行在零行之上、主元全为 $1$、主元所在列其余元全为 $0$。按“先造主元、再向上消元”的顺序做。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q4-s1',
      src: 'ch3-1-q4',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'choice',
      score: 5,
      q: String.raw`试利用矩阵的初等变换，求下列方阵的逆矩阵：
$$\begin{pmatrix} 3 & 2 & 1 \\ 3 & 1 & 5 \\ 3 & 2 & 3 \end{pmatrix}$$
（　）`,
      opts: [String.raw`$$\boldsymbol{X}=(\boldsymbol{A}-2\boldsymbol{E})^{-1}\boldsymbol{A}=\begin{pmatrix} 0 & 1 & -1 \\ -1 & 0 & 1 \\ 1 & -1 & 0 \end{pmatrix}.$$`, String.raw`$$\begin{pmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{pmatrix}=c\begin{pmatrix} \dfrac{4}{3} \\ -3 \\ \dfrac{4}{3} \\ 1 \end{pmatrix}\quad(c\in\mathbb{R}).$$`, String.raw`$$\boldsymbol{A}^{-1}=\begin{pmatrix} \dfrac{7}{6} & \dfrac{2}{3} & -\dfrac{3}{2} \\ -1 & -1 & 2 \\ -\dfrac{1}{2} & 0 & \dfrac{1}{2} \end{pmatrix};$$`, String.raw`$$\begin{pmatrix} x \\ y \\ z \end{pmatrix}=c\begin{pmatrix} -2 \\ 1 \\ 1 \end{pmatrix}+\begin{pmatrix} -1 \\ 2 \\ 0 \end{pmatrix}\quad(c\in\mathbb{R});$$`],
      ans: 'C',
      exp: String.raw`不必套伴随矩阵公式：把 $E$ 放在右侧作同样行变换，左侧变成 $E$ 时右侧就是逆矩阵。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q4-s2',
      src: 'ch3-1-q4',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`试利用矩阵的初等变换，求下列方阵的逆矩阵：
$$\begin{pmatrix} 3 & -2 & 0 & -1 \\ 0 & 2 & 2 & 1 \\ 1 & -2 & -3 & -2 \\ 0 & 1 & 2 & 1 \end{pmatrix}.$$
______`,
      ans: String.raw`$$(\boldsymbol{A},\boldsymbol{E})=\begin{pmatrix} 3 & -2 & 0 & -1 & 1 & 0 & 0 & 0 \\ 0 & 2 & 2 & 1 & 0 & 1 & 0 & 0 \\ 1 & -2 & -3 & -2 & 0 & 0 & 1 & 0 \\ 0 & 1 & 2 & 1 & 0 & 0 & 0 & 1 \end{pmatrix}\xrightarrow[r_2\leftrightarrow r_4]{r_1\leftrightarrow r_3} \begin{pmatrix} 1 & -2 & -3 & -2 & 0 & 0 & 1 & 0 \\ 0 & 1 & 2 & 1 & 0 & 0 & 0 & 1 \\ 3 & -2 & 0 & -1 & 1 & 0 & 0 & 0 \\ 0 & 2 & 2 & 1 & 0 & 1 & 0 & 0 \end{pmatrix}$$
$$\xrightarrow[r_4-2r_2]{r_3-3r_1} \begin{pmatrix} 1 & -2 & -3 & -2 & 0 & 0 & 1 & 0 \\ 0 & 1 & 2 & 1 & 0 & 0 & 0 & 1 \\ 0 & 4 & 9 & 5 & 1 & 0 & -3 & 0 \\ 0 & 0 & -2 & -1 & 0 & 1 & 0 & -2 \end{pmatrix}$$
$$\xrightarrow[r_3-4r_2]{r_1+2r_2} \begin{pmatrix} 1 & 0 & 1 & 0 & 0 & 1 & 0 & 2 \\ 0 & 1 & 2 & 1 & 0 & 0 & 0 & 1 \\ 0 & 0 & 1 & 1 & 1 & -4 & -3 & -4 \\ 0 & 0 & -2 & -1 & 0 & -2 & 0 & -2 \end{pmatrix}$$
$$\xrightarrow[r_2-2r_3]{r_1-r_3,\ r_4+2r_3} \begin{pmatrix} 1 & 0 & 0 & -1 & -1 & 0 & 4 & 6 \\ 0 & 1 & 0 & -1 & -2 & 0 & 6 & 9 \\ 0 & 0 & 1 & 1 & 1 & -4 & -3 & -4 \\ 0 & 0 & 0 & 1 & 2 & 1 & -6 & -10 \end{pmatrix}$$
$$\xrightarrow[r_2+r_4]{r_1+r_4,\ r_3-r_4} \begin{pmatrix} 1 & 0 & 0 & 0 & 1 & 1 & -2 & -4 \\ 0 & 1 & 0 & 0 & 0 & 1 & 0 & -1 \\ 0 & 0 & 1 & 0 & -1 & -1 & 3 & 6 \\ 0 & 0 & 0 & 1 & 2 & 1 & -6 & -10 \end{pmatrix},$$
因 $\boldsymbol{A}\overset{r}{\sim}\boldsymbol{E}$，由定理 1 之推论，知 $\boldsymbol{A}$ 可逆，并且
$$\boldsymbol{A}^{-1}=\begin{pmatrix} 1 & 1 & -2 & -4 \\ 0 & 1 & 0 & -1 \\ -1 & -1 & 3 & 6 \\ 2 & 1 & -6 & -10 \end{pmatrix}.$$`,
      exp: String.raw`不必套伴随矩阵公式：把 $E$ 放在右侧作同样行变换，左侧变成 $E$ 时右侧就是逆矩阵。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q5',
      src: 'ch3-1-q5',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'choice',
      score: 2,
      q: String.raw`用初等行变换解线性方程组 $\begin{cases}x_1+x_2+x_3=2,\\x_1+2x_2+4x_3=3,\\x_1+3x_2+9x_3=5,\end{cases}$ 其解为______。`,
      opts: [String.raw`$R(\boldsymbol{A})-1\leqslant R(\boldsymbol{B})\leqslant R(\boldsymbol{A})$`, String.raw`$(1,-2,6)^{\mathrm{T}}$`, String.raw`$x_1=2,\ x_2=-\dfrac{1}{2},\ x_3=\dfrac{1}{2}$`, String.raw`$\begin{pmatrix}1&2&5&2\\0&1&2&-4\\0&0&-4&3\\0&0&0&-9\end{pmatrix}$`],
      ans: 'C',
      exp: String.raw`写出增广矩阵，化到行最简形直接读出解；与逆矩阵法相比不需要先求逆。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q6-s1',
      src: 'ch3-1-q6',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'choice',
      score: 4,
      q: String.raw`设 $\boldsymbol{A}=\begin{pmatrix} 4 & 1 & -2 \\ 2 & 2 & 1 \\ 3 & 1 & -1 \end{pmatrix},\boldsymbol{B}=\begin{pmatrix} 1 & -3 \\ 2 & 2 \\ 3 & -1 \end{pmatrix}$，求 $\boldsymbol{X}$ 使 $\boldsymbol{AX}=\boldsymbol{B}$
（　）`,
      opts: [String.raw`$\boldsymbol{X}=\begin{pmatrix} 10 & 2 \\ -15 & -3 \\ 12 & 4 \end{pmatrix}$`, String.raw`$R(\boldsymbol{A})-1\leqslant R(\boldsymbol{B})\leqslant R(\boldsymbol{A})$`, String.raw`$\boldsymbol{X}=\begin{pmatrix} 2 & -1 & -1 \\ -4 & 7 & 4 \end{pmatrix}$`, String.raw`$x_1=2,\ x_2=-\dfrac{1}{2},\ x_3=\dfrac{1}{2}$`],
      ans: 'A',
      exp: String.raw`$AX=B$ 用 $(A\mid B)\to(E\mid A^{-1}B)$；$AX=2X+A$ 先移项左提出 $X$ 得 $(A-2E)X=A$，保证 $A-2E$ 可逆。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q6-s2',
      src: 'ch3-1-q6',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'fill',
      auto: false,
      score: 4,
      q: String.raw`设 $\boldsymbol{A}=\begin{pmatrix} 0 & 2 & 1 \\ 2 & -1 & 3 \\ -3 & 3 & -4 \end{pmatrix},\boldsymbol{B}=\begin{pmatrix} 1 & 2 & 3 \\ 2 & -3 & 1 \end{pmatrix}$，求 $\boldsymbol{X}$ 使 $\boldsymbol{XA}=\boldsymbol{B}$
______`,
      ans: String.raw`因 $\boldsymbol{XA}=\boldsymbol{B}\Rightarrow\boldsymbol{A}^{\mathrm{T}}\boldsymbol{X}^{\mathrm{T}}=\boldsymbol{B}^{\mathrm{T}}$，对照 (1)，可用初等行变换先求得 $\boldsymbol{X}^{\mathrm{T}}$，再转置求得 $\boldsymbol{X}$. 计算如下：
$$(\boldsymbol{A}^{\mathrm{T}},\boldsymbol{B}^{\mathrm{T}})=\begin{pmatrix} 0 & 2 & -3 & 1 & 2 \\ 2 & -1 & 3 & 2 & -3 \\ 1 & 3 & -4 & 3 & 1 \end{pmatrix}\xrightarrow[r_2-2r_1]{r_1\leftrightarrow r_3} \begin{pmatrix} 1 & 3 & -4 & 3 & 1 \\ 0 & -7 & 11 & -4 & -5 \\ 0 & 2 & -3 & 1 & 2 \end{pmatrix}$$
$$\xrightarrow[r_1-3r_2]{r_2+4r_3} \begin{pmatrix} 1 & 0 & -1 & 3 & -8 \\ 0 & 1 & -1 & 0 & 3 \\ 0 & 0 & -1 & 1 & -4 \end{pmatrix}\xrightarrow[r_2-r_3,\ r_3\times(-1)]{r_1-r_3} \begin{pmatrix} 1 & 0 & 0 & 2 & -4 \\ 0 & 1 & 0 & -1 & 7 \\ 0 & 0 & 1 & -1 & 4 \end{pmatrix},$$
于是 $\boldsymbol{X}^{\mathrm{T}}=\begin{pmatrix} 2 & -4 \\ -1 & 7 \\ -1 & 4 \end{pmatrix}$，从而 $\boldsymbol{X}=\begin{pmatrix} 2 & -1 & -1 \\ -4 & 7 & 4 \end{pmatrix}$.`,
      exp: String.raw`$AX=B$ 用 $(A\mid B)\to(E\mid A^{-1}B)$；$AX=2X+A$ 先移项左提出 $X$ 得 $(A-2E)X=A$，保证 $A-2E$ 可逆。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q6-s3',
      src: 'ch3-1-q6',
      point: ['第3章 矩阵的初等变换与线性方程组', '初等变换与矩阵的秩'],
      type: 'choice',
      score: 4,
      q: String.raw`设 $\boldsymbol{A}=\begin{pmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ -1 & 0 & 1 \end{pmatrix},\boldsymbol{AX}=2\boldsymbol{X}+\boldsymbol{A}$，求 $\boldsymbol{X}$.
（　）`,
      opts: [String.raw`$$\boldsymbol{A}^{-1}=\begin{pmatrix} \dfrac{7}{6} & \dfrac{2}{3} & -\dfrac{3}{2} \\ -1 & -1 & 2 \\ -\dfrac{1}{2} & 0 & \dfrac{1}{2} \end{pmatrix};$$`, String.raw`$$\begin{pmatrix} x \\ y \\ z \end{pmatrix}=c\begin{pmatrix} -2 \\ 1 \\ 1 \end{pmatrix}+\begin{pmatrix} -1 \\ 2 \\ 0 \end{pmatrix}\quad(c\in\mathbb{R});$$`, String.raw`$$\boldsymbol{X}=(\boldsymbol{A}-2\boldsymbol{E})^{-1}\boldsymbol{A}=\begin{pmatrix} 0 & 1 & -1 \\ -1 & 0 & 1 \\ 1 & -1 & 0 \end{pmatrix}.$$`, String.raw`$$\begin{pmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{pmatrix}=c\begin{pmatrix} \dfrac{4}{3} \\ -3 \\ \dfrac{4}{3} \\ 1 \end{pmatrix}\quad(c\in\mathbb{R}).$$`],
      ans: 'C',
      exp: String.raw`$AX=B$ 用 $(A\mid B)\to(E\mid A^{-1}B)$；$AX=2X+A$ 先移项左提出 $X$ 得 $(A-2E)X=A$，保证 $A-2E$ 可逆。`,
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
      type: 'choice',
      score: 2,
      q: String.raw`从矩阵 $\boldsymbol{A}$ 中划去一行得到矩阵 $\boldsymbol{B}$，则二者秩的关系为______。`,
      opts: [String.raw`$x_1=2,\ x_2=-\dfrac{1}{2},\ x_3=\dfrac{1}{2}$`, String.raw`$(1,-2,6)^{\mathrm{T}}$`, String.raw`$-4\times10^{7}$`, String.raw`$R(\boldsymbol{A})-1\leqslant R(\boldsymbol{B})\leqslant R(\boldsymbol{A})$`],
      ans: 'D',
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
      id: 'o-ch3-1-q13-s1',
      src: 'ch3-1-q13',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求解下列齐次线性方程组：
$$\begin{cases} x_1+x_2+2x_3-\ \ x_4=0, \\ 2x_1+x_2+\ \ x_3-\ \ x_4=0, \\ 2x_1+2x_2+x_3+2x_4=0; \end{cases}$$
______`,
      ans: String.raw`$$\boldsymbol{A}=\begin{pmatrix} 1 & 1 & 2 & -1 \\ 2 & 1 & 1 & -1 \\ 2 & 2 & 1 & 2 \end{pmatrix}\xrightarrow[r_3-2r_1]{r_2-2r_1} \begin{pmatrix} 1 & 1 & 2 & -1 \\ 0 & -1 & -3 & 1 \\ 0 & 0 & -3 & 4 \end{pmatrix}\xrightarrow[r_3\div(-3)]{r_2\times(-1)} \begin{pmatrix} 1 & 1 & 2 & -1 \\ 0 & 1 & 3 & -1 \\ 0 & 0 & 1 & -\dfrac{4}{3} \end{pmatrix}$$
$$\xrightarrow[r_2-3r_3]{r_1-r_2} \begin{pmatrix} 1 & 0 & -1 & 0 \\ 0 & 1 & 0 & 3 \\ 0 & 0 & 1 & -\dfrac{4}{3} \end{pmatrix}\xrightarrow{r_1+r_3} \begin{pmatrix} 1 & 0 & 0 & -\dfrac{4}{3} \\ 0 & 1 & 0 & 3 \\ 0 & 0 & 1 & -\dfrac{4}{3} \end{pmatrix},$$
于是 $R(\boldsymbol{A})=3$，故方程组有 $4-R(\boldsymbol{A})=1$ 个自由未知数；并且同解方程组为
$$\begin{cases} x_1-\dfrac{4}{3}x_4=0, \\ x_2+3x_4=0, \\ x_3-\dfrac{4}{3}x_4=0, \end{cases}$$
取 $x_4$ 为自由未知数，得
$$\begin{pmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{pmatrix}=c\begin{pmatrix} \dfrac{4}{3} \\ -3 \\ \dfrac{4}{3} \\ 1 \end{pmatrix}\quad(c\in\mathbb{R}).$$`,
      exp: String.raw`系数矩阵化行最简形，主元变量用自由未知量表示，自由未知量依次取单位向量即得基础解系；基础解系中向量个数为 $n-R(A)$。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q13-s2',
      src: 'ch3-1-q13',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'choice',
      score: 3,
      q: String.raw`求解下列齐次线性方程组：
$$\begin{cases} x_1+2x_2+x_3-\ \ x_4=0, \\ 3x_1+6x_2-x_3-3x_4=0, \\ 5x_1+10x_2+x_3-5x_4=0; \end{cases}$$
（　）`,
      opts: [String.raw`$$\begin{pmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{pmatrix}=c_1\begin{pmatrix} -2 \\ 1 \\ 0 \\ 0 \end{pmatrix}+c_2\begin{pmatrix} 1 \\ 0 \\ 0 \\ 1 \end{pmatrix}\quad(c_1,c_2\in\mathbb{R}).$$`, String.raw`$$\begin{pmatrix} x \\ y \\ z \\ w \end{pmatrix}=c_1\begin{pmatrix} -\dfrac{1}{2} \\ 1 \\ 0 \\ 0 \end{pmatrix}+c_2\begin{pmatrix} \dfrac{1}{2} \\ 0 \\ 1 \\ 0 \end{pmatrix}+\begin{pmatrix} \dfrac{1}{2} \\ 0 \\ 0 \\ 0 \end{pmatrix}\quad(c_1,c_2\in\mathbb{R});$$`, String.raw`$$\boldsymbol{A}^{-1}=\begin{pmatrix} 1 & 1 & -2 & -4 \\ 0 & 1 & 0 & -1 \\ -1 & -1 & 3 & 6 \\ 2 & 1 & -6 & -10 \end{pmatrix}.$$`, String.raw`$$\xrightarrow{r_1-2r_2} \begin{pmatrix} 1 & 0 & 0 & 5 \\ 0 & 0 & 1 & -3 \\ 0 & 0 & 0 & 0 \end{pmatrix};$$`],
      ans: 'A',
      exp: String.raw`系数矩阵化行最简形，主元变量用自由未知量表示，自由未知量依次取单位向量即得基础解系；基础解系中向量个数为 $n-R(A)$。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q13-s3',
      src: 'ch3-1-q13',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求解下列齐次线性方程组：
$$\begin{cases} 3x_1+x_2+2x_3-7x_4=0, \\ 2x_1+x_2-\ \ x_3+7x_4=0, \\ 3x_1+2x_2+x_3-7x_4=0, \\ 4x_1+x_2-3x_3+6x_4=0; \end{cases}$$
______`,
      ans: String.raw`$$\boldsymbol{A}=\begin{pmatrix} 2 & 3 & -1 & -7 \\ 3 & 1 & 2 & -7 \\ 4 & 1 & -3 & 6 \\ 1 & -2 & 5 & -5 \end{pmatrix}\xrightarrow[r_2-3r_1,\ r_3-4r_1,\ r_4-2r_1]{r_1\leftrightarrow r_4} \begin{pmatrix} 1 & -2 & 5 & -5 \\ 0 & 7 & -13 & 8 \\ 0 & 9 & -23 & 26 \\ 0 & 7 & -11 & 3 \end{pmatrix}$$
$$\xrightarrow[r_2\div2,\ r_1+2r_2,\ r_3-7r_2,\ r_4-7r_2]{r_2\leftrightarrow r_3} \begin{pmatrix} 1 & 0 & -5 & 13 \\ 0 & 1 & -5 & 9 \\ 0 & 0 & 22 & -55 \\ 0 & 0 & 2 & -5 \end{pmatrix}\xrightarrow[r_1+5r_3,\ r_2+5r_3,\ r_4-2r_3]{r_3\div22} \begin{pmatrix} 1 & 0 & 0 & \dfrac{1}{2} \\ 0 & 1 & 0 & -\dfrac{7}{2} \\ 0 & 0 & 1 & -\dfrac{5}{2} \\ 0 & 0 & 0 & 0 \end{pmatrix},$$
取 $x_4$ 为自由未知数，得
$$\begin{cases} x_1=-\dfrac{1}{2}x_4, \\ x_2=\dfrac{7}{2}x_4, \\ x_3=\dfrac{5}{2}x_4, \end{cases}\quad\text{即有通解}\quad \begin{pmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{pmatrix}=c\begin{pmatrix} -\dfrac{1}{2} \\ \dfrac{7}{2} \\ \dfrac{5}{2} \\ 1 \end{pmatrix}\quad(c\in\mathbb{R}).$$`,
      exp: String.raw`系数矩阵化行最简形，主元变量用自由未知量表示，自由未知量依次取单位向量即得基础解系；基础解系中向量个数为 $n-R(A)$。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q13-s4',
      src: 'ch3-1-q13',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'choice',
      score: 3,
      q: String.raw`求解下列齐次线性方程组：
$$\begin{cases} 3x_1+4x_2-5x_3+7x_4=0, \\ 2x_1-3x_2+3x_3-2x_4=0, \\ 4x_1+11x_2-13x_3+16x_4=0, \\ 7x_1-2x_2+\ \ x_3+3x_4=0. \end{cases}$$
（　）`,
      opts: [String.raw`$$\xrightarrow[r_3+3r_2]{r_1-3r_2} \begin{pmatrix} 1 & -1 & 0 & 2 & -3 \\ 0 & 0 & 1 & -2 & 2 \\ 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{pmatrix};$$`, String.raw`$$\begin{pmatrix} x \\ y \\ z \\ w \end{pmatrix}=c_1\begin{pmatrix} \dfrac{1}{7} \\ \dfrac{5}{7} \\ 1 \\ 0 \end{pmatrix}+c_2\begin{pmatrix} \dfrac{1}{7} \\ -\dfrac{9}{7} \\ 0 \\ 1 \end{pmatrix}+\begin{pmatrix} \dfrac{6}{7} \\ -\dfrac{5}{7} \\ 0 \\ 0 \end{pmatrix}\quad(c_1,c_2\in\mathbb{R}).$$`, String.raw`$$\begin{pmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{pmatrix}=c_1\begin{pmatrix} \dfrac{3}{17} \\ \dfrac{19}{17} \\ 1 \\ 0 \end{pmatrix}+c_2\begin{pmatrix} -\dfrac{13}{17} \\ -\dfrac{20}{17} \\ 0 \\ 1 \end{pmatrix}\quad(c_1,c_2\in\mathbb{R}).$$`, String.raw`$$\xrightarrow[r_4-r_3]{r_2+r_3} \begin{pmatrix} 1 & 0 & 2 & 0 & -2 \\ 0 & 1 & -1 & 0 & 3 \\ 0 & 0 & 0 & 1 & 4 \\ 0 & 0 & 0 & 0 & 0 \end{pmatrix}.$$`],
      ans: 'C',
      exp: String.raw`系数矩阵化行最简形，主元变量用自由未知量表示，自由未知量依次取单位向量即得基础解系；基础解系中向量个数为 $n-R(A)$。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q14-s1',
      src: 'ch3-1-q14',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求解下列非齐次线性方程组：
$$\begin{cases} 4x_1+2x_2-\ \ x_3=2, \\ 3x_1-\ \ x_2+2x_3=10, \\ 11x_1+3x_2\ \ \ \ \ \ \ =8; \end{cases}$$
______`,
      ans: String.raw`$$\boldsymbol{B}=\begin{pmatrix} 4 & 2 & -1 & 2 \\ 3 & -1 & 2 & 10 \\ 11 & 3 & 0 & 8 \end{pmatrix}\xrightarrow{r_1-r_2} \begin{pmatrix} 1 & 3 & -3 & -8 \\ 3 & -1 & 2 & 10 \\ 11 & 3 & 0 & 8 \end{pmatrix}\xrightarrow[r_3-11r_1]{r_2-3r_1} \begin{pmatrix} 1 & 3 & -3 & -8 \\ 0 & -10 & 11 & 34 \\ 0 & -30 & 33 & 96 \end{pmatrix}$$
$$\xrightarrow{r_3-3r_2} \begin{pmatrix} 1 & 3 & -3 & -8 \\ 0 & -10 & 11 & 34 \\ 0 & 0 & 0 & -6 \end{pmatrix},$$
因 $R(\boldsymbol{A})=2,R(\boldsymbol{B})=3,R(\boldsymbol{A})\neq R(\boldsymbol{B})$，知方程组无解；`,
      exp: String.raw`先由 $R(A)$ 与 $R(A\mid b)$ 判断无解或有解；有解时用行最简形求一个特解，再求对应齐次方程组的基础解系，通解=特解+齐次通解。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q14-s2',
      src: 'ch3-1-q14',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'choice',
      score: 3,
      q: String.raw`求解下列非齐次线性方程组：
$$\begin{cases} 2x+3y+\ \ z=\ \ 4, \\ \ \ x-2y+4z=-5, \\ 3x+8y-2z=13, \\ 4x-\ \ y+9z=-6; \end{cases}$$
（　）`,
      opts: [String.raw`$$\begin{pmatrix} x \\ y \\ z \end{pmatrix}=c\begin{pmatrix} -2 \\ 1 \\ 1 \end{pmatrix}+\begin{pmatrix} -1 \\ 2 \\ 0 \end{pmatrix}\quad(c\in\mathbb{R});$$`, String.raw`$$\boldsymbol{X}=(\boldsymbol{A}-2\boldsymbol{E})^{-1}\boldsymbol{A}=\begin{pmatrix} 0 & 1 & -1 \\ -1 & 0 & 1 \\ 1 & -1 & 0 \end{pmatrix}.$$`, String.raw`$$\boldsymbol{A}^{-1}=\begin{pmatrix} \dfrac{7}{6} & \dfrac{2}{3} & -\dfrac{3}{2} \\ -1 & -1 & 2 \\ -\dfrac{1}{2} & 0 & \dfrac{1}{2} \end{pmatrix};$$`, String.raw`$$\begin{pmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{pmatrix}=c\begin{pmatrix} \dfrac{4}{3} \\ -3 \\ \dfrac{4}{3} \\ 1 \end{pmatrix}\quad(c\in\mathbb{R}).$$`],
      ans: 'A',
      exp: String.raw`先由 $R(A)$ 与 $R(A\mid b)$ 判断无解或有解；有解时用行最简形求一个特解，再求对应齐次方程组的基础解系，通解=特解+齐次通解。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q14-s3',
      src: 'ch3-1-q14',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求解下列非齐次线性方程组：
$$\begin{cases} 2x+y-z+w=1, \\ 4x+2y-2z+w=2, \\ 2x+y-z-w=1; \end{cases}$$
______`,
      ans: String.raw`$$\boldsymbol{B}=\begin{pmatrix} 2 & 1 & -1 & 1 & 1 \\ 4 & 2 & -2 & 1 & 2 \\ 2 & 1 & -1 & -1 & 1 \end{pmatrix}\xrightarrow[r_3-r_1]{r_2-2r_1} \begin{pmatrix} 2 & 1 & -1 & 1 & 1 \\ 0 & 0 & 0 & -1 & 0 \\ 0 & 0 & 0 & -2 & 0 \end{pmatrix}$$
$$\xrightarrow[r_3-2r_2,\ r_1\div2]{r_2\times(-1)} \begin{pmatrix} 1 & \dfrac{1}{2} & -\dfrac{1}{2} & 0 & \dfrac{1}{2} \\ 0 & 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{pmatrix},$$
选 $y,z$ 为自由未知数，得到同解方程组
$$\begin{cases} x=-\dfrac{1}{2}y+\dfrac{1}{2}z+\dfrac{1}{2}, \\ w=0, \end{cases}$$
即得
$$\begin{pmatrix} x \\ y \\ z \\ w \end{pmatrix}=c_1\begin{pmatrix} -\dfrac{1}{2} \\ 1 \\ 0 \\ 0 \end{pmatrix}+c_2\begin{pmatrix} \dfrac{1}{2} \\ 0 \\ 1 \\ 0 \end{pmatrix}+\begin{pmatrix} \dfrac{1}{2} \\ 0 \\ 0 \\ 0 \end{pmatrix}\quad(c_1,c_2\in\mathbb{R});$$`,
      exp: String.raw`先由 $R(A)$ 与 $R(A\mid b)$ 判断无解或有解；有解时用行最简形求一个特解，再求对应齐次方程组的基础解系，通解=特解+齐次通解。`,
      rubric: []
    },
    {
      id: 'o-ch3-1-q14-s4',
      src: 'ch3-1-q14',
      point: ['第3章 矩阵的初等变换与线性方程组', '线性方程组的解'],
      type: 'choice',
      score: 3,
      q: String.raw`求解下列非齐次线性方程组：
$$\begin{cases} 2x+y-z+w=1, \\ 3x-2y+z-3w=4, \\ \ \ x+4y-3z+5w=-2. \end{cases}$$
（　）`,
      opts: [String.raw`$$\begin{pmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{pmatrix}=c_1\begin{pmatrix} \dfrac{3}{17} \\ \dfrac{19}{17} \\ 1 \\ 0 \end{pmatrix}+c_2\begin{pmatrix} -\dfrac{13}{17} \\ -\dfrac{20}{17} \\ 0 \\ 1 \end{pmatrix}\quad(c_1,c_2\in\mathbb{R}).$$`, String.raw`$$\xrightarrow[r_3+3r_2]{r_1-3r_2} \begin{pmatrix} 1 & -1 & 0 & 2 & -3 \\ 0 & 0 & 1 & -2 & 2 \\ 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{pmatrix};$$`, String.raw`$$\begin{pmatrix} x \\ y \\ z \\ w \end{pmatrix}=c_1\begin{pmatrix} \dfrac{1}{7} \\ \dfrac{5}{7} \\ 1 \\ 0 \end{pmatrix}+c_2\begin{pmatrix} \dfrac{1}{7} \\ -\dfrac{9}{7} \\ 0 \\ 1 \end{pmatrix}+\begin{pmatrix} \dfrac{6}{7} \\ -\dfrac{5}{7} \\ 0 \\ 0 \end{pmatrix}\quad(c_1,c_2\in\mathbb{R}).$$`, String.raw`$$\xrightarrow[r_4-r_3]{r_2+r_3} \begin{pmatrix} 1 & 0 & 2 & 0 & -2 \\ 0 & 1 & -1 & 0 & 3 \\ 0 & 0 & 0 & 1 & 4 \\ 0 & 0 & 0 & 0 & 0 \end{pmatrix}.$$`],
      ans: 'C',
      exp: String.raw`先由 $R(A)$ 与 $R(A\mid b)$ 判断无解或有解；有解时用行最简形求一个特解，再求对应齐次方程组的基础解系，通解=特解+齐次通解。`,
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
