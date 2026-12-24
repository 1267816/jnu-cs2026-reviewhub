/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch2-1',
  name: '习题二 矩阵及其运算',
  questions: [
    {
      id: 'o-ch2-1-q1',
      src: 'ch2-1-q1',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'choice',
      score: 2,
      q: String.raw`计算乘积 $(1,2,3)\begin{pmatrix}3\\2\\1\end{pmatrix}=$______。`,
      opts: [String.raw`$-2$`, String.raw`$-4$`, String.raw`$10$`, String.raw`$18$`],
      ans: 'C',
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
      id: 'o-ch2-1-q6-s1',
      src: 'ch2-1-q6',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'choice',
      score: 4,
      q: String.raw`6.
设 $A=\begin{pmatrix}1&0\\\lambda&1\end{pmatrix}$，求 $A^2,A^3,\cdots,A^k$
（　）`,
      opts: [String.raw`$$X=\begin{pmatrix}1&1\\\dfrac{1}{4}&0\end{pmatrix}.$$`, String.raw`$$X=\begin{pmatrix}3&-5\\-1&2\end{pmatrix}\begin{pmatrix}4&-6\\2&1\end{pmatrix}=\begin{pmatrix}2&-23\\0&8\end{pmatrix}.$$`, String.raw`$$A^k=\begin{pmatrix}1&0\\k\lambda&1\end{pmatrix}.$$`, String.raw`$\begin{pmatrix}1&2&5&2\\0&1&2&-4\\0&0&-4&3\\0&0&0&-9\end{pmatrix}$`],
      ans: 'C',
      exp: String.raw`把矩阵拆成“数量矩阵加幂零矩阵”，利用 $(\lambda E)$ 与 $N$ 可交换套用二项式定理，高次项为零后截断。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q6-s2',
      src: 'ch2-1-q6',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'fill',
      auto: false,
      score: 4,
      q: String.raw`6.
设 $A=\begin{pmatrix}\lambda&1&0\\0&\lambda&1\\0&0&\lambda\end{pmatrix}$，求 $A^4$.
______`,
      ans: String.raw`写 $A=\lambda E+N$，其中 $N=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}$，$N^2=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix}$，$N^3=O$。由于 $\lambda E$ 与 $N$ 可交换，可用二项式定理：
$$A^4=\lambda^4E+4\lambda^3N+6\lambda^2N^2=\begin{pmatrix}\lambda^4&4\lambda^3&6\lambda^2\\0&\lambda^4&4\lambda^3\\0&0&\lambda^4\end{pmatrix}.$$`,
      exp: String.raw`把矩阵拆成“数量矩阵加幂零矩阵”，利用 $(\lambda E)$ 与 $N$ 可交换套用二项式定理，高次项为零后截断。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q7-s1',
      src: 'ch2-1-q7',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'choice',
      score: 4,
      q: String.raw`7.
设 $A=\begin{pmatrix}3&1\\1&-3\end{pmatrix}$，求 $A^{50}$ 和 $A^{51}$
（　）`,
      opts: [String.raw`$$A^{50}=(A^2)^{25}=10^{25}E=\begin{pmatrix}10^{25}&0\\0&10^{25}\end{pmatrix},\qquad A^{51}=A^{50}A=10^{25}\begin{pmatrix}3&1\\1&-3\end{pmatrix}.$$`, String.raw`$$X=\frac{1}{3}\begin{pmatrix}1&-1&3\\4&3&2\end{pmatrix}\begin{pmatrix}1&0&1\\-2&3&-2\\-3&3&0\end{pmatrix}=\begin{pmatrix}-2&2&1\\-\dfrac{8}{3}&5&-\dfrac{2}{3}\end{pmatrix}.$$`, String.raw`$$A^{-1}=\begin{pmatrix}O&C^{-1}\\\left(\frac{1}{5}\right)^{-1}&O\end{pmatrix}
=\begin{pmatrix}0&3/2&-1/2\\0&-2&1\\5&0&0\end{pmatrix}
=\frac{1}{2}\begin{pmatrix}0&3&-1\\0&-4&2\\10&0&0\end{pmatrix}.$$`, String.raw`$$X=\frac{1}{3}\begin{pmatrix}4&-1\\-5&2\end{pmatrix}\begin{pmatrix}1&0&-1\\1&-2&0\end{pmatrix}\begin{pmatrix}7&-3&-3\\-1&1&0\\-1&0&1\end{pmatrix}=\frac{1}{3}\begin{pmatrix}23&-7&-13\\-22&5&14\end{pmatrix}.$$`],
      ans: 'A',
      exp: String.raw`先算低次幂寻找规律（如 $A^2=10E$）；秩为 $1$ 的矩阵写成列乘行，利用 $\boldsymbol{b}^{\mathrm{T}}\boldsymbol{a}$ 是数把中间括号合并。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q7-s2',
      src: 'ch2-1-q7',
      point: ['第2章 矩阵及其运算', '矩阵运算与转置'],
      type: 'fill',
      auto: false,
      score: 4,
      q: String.raw`7.
设 $\boldsymbol{a}=\begin{pmatrix}2\\1\\-3\end{pmatrix}$，$\boldsymbol{b}=\begin{pmatrix}1\\2\\4\end{pmatrix}$，$A=\boldsymbol{a}\boldsymbol{b}^{\mathrm{T}}$，求 $A^{100}$.
______`,
      ans: String.raw`秩为 $1$ 的矩阵用结合律反复配对：$A^{100}=(\boldsymbol{a}\boldsymbol{b}^{\mathrm{T}})\cdots(\boldsymbol{a}\boldsymbol{b}^{\mathrm{T}})=\boldsymbol{a}(\boldsymbol{b}^{\mathrm{T}}\boldsymbol{a})^{99}\boldsymbol{b}^{\mathrm{T}}$。
计算内积 $\boldsymbol{b}^{\mathrm{T}}\boldsymbol{a}=2+2-12=-8$，所以
$$A^{100}=(-8)^{99}\boldsymbol{a}\boldsymbol{b}^{\mathrm{T}}=-8^{99}\begin{pmatrix}2&4&8\\1&2&4\\-3&-6&-12\end{pmatrix}.$$`,
      exp: String.raw`先算低次幂寻找规律（如 $A^2=10E$）；秩为 $1$ 的矩阵写成列乘行，利用 $\boldsymbol{b}^{\mathrm{T}}\boldsymbol{a}$ 是数把中间括号合并。`,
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
      id: 'o-ch2-1-q14-s1',
      src: 'ch2-1-q14',
      point: ['第2章 矩阵及其运算', '分块矩阵与矩阵方程'],
      type: 'choice',
      score: 3,
      q: String.raw`14. 解下列矩阵方程：
$$\begin{pmatrix}2&5\\1&3\end{pmatrix}X=\begin{pmatrix}4&-6\\2&1\end{pmatrix}$$
（　）`,
      opts: [String.raw`$\begin{pmatrix}1&2&5&2\\0&1&2&-4\\0&0&-4&3\\0&0&0&-9\end{pmatrix}$`, String.raw`$$\begin{pmatrix}1&-2&0&0\\-2&5&0&0\\0&0&2&-3\\0&0&-5&8\end{pmatrix}.$$`, String.raw`$$X=\begin{pmatrix}3&-5\\-1&2\end{pmatrix}\begin{pmatrix}4&-6\\2&1\end{pmatrix}=\begin{pmatrix}2&-23\\0&8\end{pmatrix}.$$`, String.raw`$$x=\frac{1}{2}\begin{pmatrix}12-18+10\\-10+24-15\\2-6+5\end{pmatrix}=\begin{pmatrix}2\\-\frac{1}{2}\\\frac{1}{2}\end{pmatrix}.$$`],
      ans: 'C',
      exp: String.raw`把方程化成 $AX=B$、$XB=C$ 或 $AXB=C$ 的标准形，再左乘或右乘相应逆矩阵；注意乘在左侧还是右侧由 $X$ 的位置决定。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q14-s2',
      src: 'ch2-1-q14',
      point: ['第2章 矩阵及其运算', '分块矩阵与矩阵方程'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`14. 解下列矩阵方程：
$$X\begin{pmatrix}2&1&-1\\2&1&0\\1&-1&1\end{pmatrix}=\begin{pmatrix}1&-1&3\\4&3&2\end{pmatrix};$$
______`,
      ans: String.raw`$B=\begin{pmatrix}2&1&-1\\2&1&0\\1&-1&1\end{pmatrix}$，$|B|=3$，求得 $B^{-1}=\dfrac{1}{3}\begin{pmatrix}1&0&1\\-2&3&-2\\-3&3&0\end{pmatrix}$。于是 $X=CB^{-1}$：
$$X=\frac{1}{3}\begin{pmatrix}1&-1&3\\4&3&2\end{pmatrix}\begin{pmatrix}1&0&1\\-2&3&-2\\-3&3&0\end{pmatrix}=\begin{pmatrix}-2&2&1\\-\dfrac{8}{3}&5&-\dfrac{2}{3}\end{pmatrix}.$$`,
      exp: String.raw`把方程化成 $AX=B$、$XB=C$ 或 $AXB=C$ 的标准形，再左乘或右乘相应逆矩阵；注意乘在左侧还是右侧由 $X$ 的位置决定。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q14-s3',
      src: 'ch2-1-q14',
      point: ['第2章 矩阵及其运算', '分块矩阵与矩阵方程'],
      type: 'choice',
      score: 3,
      q: String.raw`14. 解下列矩阵方程：
$$\begin{pmatrix}1&4\\-1&2\end{pmatrix}X\begin{pmatrix}2&0\\-1&1\end{pmatrix}=\begin{pmatrix}3&1\\0&-1\end{pmatrix};$$
（　）`,
      opts: [String.raw`$$X=\begin{pmatrix}1&1\\\dfrac{1}{4}&0\end{pmatrix}.$$`, String.raw`$$A^k=\begin{pmatrix}1&0\\k\lambda&1\end{pmatrix}.$$`, String.raw`$10^{16}$`, String.raw`$-16$`],
      ans: 'A',
      exp: String.raw`把方程化成 $AX=B$、$XB=C$ 或 $AXB=C$ 的标准形，再左乘或右乘相应逆矩阵；注意乘在左侧还是右侧由 $X$ 的位置决定。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q14-s4',
      src: 'ch2-1-q14',
      point: ['第2章 矩阵及其运算', '分块矩阵与矩阵方程'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`14. 解下列矩阵方程：
$$AXB=C,\text{其中 }A=\begin{pmatrix}2&1\\5&4\end{pmatrix},\ B=\begin{pmatrix}1&3&3\\1&4&3\\1&3&4\end{pmatrix},\ C=\begin{pmatrix}1&0&-1\\1&-2&0\end{pmatrix}.$$
______`,
      ans: String.raw`$X=A^{-1}CB^{-1}$，其中 $A^{-1}=\dfrac{1}{3}\begin{pmatrix}4&-1\\-5&2\end{pmatrix}$，而 $B^{-1}=\begin{pmatrix}7&-3&-3\\-1&1&0\\-1&0&1\end{pmatrix}$，于是
$$X=\frac{1}{3}\begin{pmatrix}4&-1\\-5&2\end{pmatrix}\begin{pmatrix}1&0&-1\\1&-2&0\end{pmatrix}\begin{pmatrix}7&-3&-3\\-1&1&0\\-1&0&1\end{pmatrix}=\frac{1}{3}\begin{pmatrix}23&-7&-13\\-22&5&14\end{pmatrix}.$$`,
      exp: String.raw`把方程化成 $AX=B$、$XB=C$ 或 $AXB=C$ 的标准形，再左乘或右乘相应逆矩阵；注意乘在左侧还是右侧由 $X$ 的位置决定。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q15-s1',
      src: 'ch2-1-q15',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'choice',
      score: 4,
      q: String.raw`15. 分别应用克拉默法则和逆矩阵解下列线性方程组：
$$\begin{cases}x_1+2x_2+3x_3=1,\\2x_1+2x_2+5x_3=2,\\3x_1+5x_2+x_3=3;\end{cases}$$
（　）`,
      opts: [String.raw`$$A^{100}=(-8)^{99}\boldsymbol{a}\boldsymbol{b}^{\mathrm{T}}=-8^{99}\begin{pmatrix}2&4&8\\1&2&4\\-3&-6&-12\end{pmatrix}.$$`, String.raw`$$x=\frac{1}{2}\begin{pmatrix}12-18+10\\-10+24-15\\2-6+5\end{pmatrix}=\begin{pmatrix}2\\-\frac{1}{2}\\\frac{1}{2}\end{pmatrix}.$$`, String.raw`$$x=A^{-1}b=\frac{1}{15}\begin{pmatrix}-23+26+12\\13-16+3\\4+2-6\end{pmatrix}=\begin{pmatrix}1\\0\\0\end{pmatrix}.$$`, String.raw`$$\begin{pmatrix}1&-2&0&0\\-2&5&0&0\\0&0&2&-3\\0&0&-5&8\end{pmatrix}.$$`],
      ans: 'C',
      exp: String.raw`先算系数行列式确认非零；克拉默法则逐个把右端列替换第 $j$ 列算 $D_j$；逆矩阵法求 $A^{-1}$ 后作 $A^{-1}b$。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q15-s2',
      src: 'ch2-1-q15',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'fill',
      auto: false,
      score: 4,
      q: String.raw`15. 分别应用克拉默法则和逆矩阵解下列线性方程组：
$$\begin{cases}x_1+x_2+x_3=2,\\x_1+2x_2+4x_3=3,\\x_1+3x_2+9x_3=5.\end{cases}$$
______`,
      ans: String.raw`系数行列式是范德蒙行列式，$D=(2-1)(3-1)(3-2)=2\ne0$。
$$D_1=\begin{vmatrix}2&1&1\\3&2&4\\5&3&9\end{vmatrix}=2(18-12)-(27-20)+(9-10)=4,\quad D_2=\begin{vmatrix}1&2&1\\1&3&4\\1&5&9\end{vmatrix}=7-10+2=-1,$$
$$D_3=\begin{vmatrix}1&1&2\\1&2&3\\1&3&5\end{vmatrix}=(10-9)-(5-3)+2(3-2)=1,$$
所以 $x_1=D_1/D=2$，$x_2=D_2/D=-\dfrac{1}{2}$，$x_3=D_3/D=\dfrac{1}{2}$。
逆矩阵法：$x=A^{-1}b$，计算得 $A^{-1}=\dfrac{1}{2}\begin{pmatrix}6&-6&2\\-5&8&-3\\1&-2&1\end{pmatrix}$，于是
$$x=\frac{1}{2}\begin{pmatrix}12-18+10\\-10+24-15\\2-6+5\end{pmatrix}=\begin{pmatrix}2\\-\frac{1}{2}\\\frac{1}{2}\end{pmatrix}.$$`,
      exp: String.raw`先算系数行列式确认非零；克拉默法则逐个把右端列替换第 $j$ 列算 $D_j$；逆矩阵法求 $A^{-1}$ 后作 $A^{-1}b$。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q16',
      src: 'ch2-1-q16',
      point: ['第2章 矩阵及其运算', '逆矩阵与伴随矩阵'],
      type: 'choice',
      score: 2,
      q: String.raw`设 $A$ 为 $3$ 阶矩阵，$|A|=\dfrac{1}{2}$，则 $|(2A)^{-1}-5A^*|=$______。`,
      opts: [String.raw`$-2$`, String.raw`$-4$`, String.raw`$10$`, String.raw`$-16$`],
      ans: 'D',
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
      type: 'choice',
      score: 2,
      q: String.raw`计算 $\begin{pmatrix}1&2&1&0\\0&1&0&1\\0&0&2&1\\0&0&0&3\end{pmatrix}\begin{pmatrix}1&0&3&1\\0&1&2&-1\\0&0&-2&3\\0&0&0&-3\end{pmatrix}=$______。`,
      opts: [String.raw`$\begin{pmatrix}1&2&5&2\\0&1&2&-4\\0&0&-4&3\\0&0&0&-9\end{pmatrix}$`, String.raw`$x_1=2,\ x_2=-\dfrac{1}{2},\ x_3=\dfrac{1}{2}$`, String.raw`$R(\boldsymbol{A})-1\leqslant R(\boldsymbol{B})\leqslant R(\boldsymbol{A})$`, String.raw`$(1,-2,6)^{\mathrm{T}}$`],
      ans: 'A',
      exp: String.raw`利用上三角结构，只需算 $i\le j$ 的元素，对角元直接是两边对角元之积。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q26',
      src: 'ch2-1-q26',
      point: ['第2章 矩阵及其运算', '分块矩阵与矩阵方程'],
      type: 'choice',
      score: 2,
      q: String.raw`设 $A=\begin{pmatrix}3&4&0&0\\4&-3&0&0\\0&0&2&0\\0&0&2&2\end{pmatrix}$，则 $|A^8|=$______。`,
      opts: [String.raw`$\boldsymbol{a}^{\mathrm{T}}\boldsymbol{a}$`, String.raw`$10^{16}$`, String.raw`$a^2b^2$`, String.raw`$-16$`],
      ans: 'B',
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
    },
    {
      id: 'o-ch2-1-q28-s1',
      src: 'ch2-1-q28',
      point: ['第2章 矩阵及其运算', '分块矩阵与矩阵方程'],
      type: 'choice',
      score: 4,
      q: String.raw`28. 求下列矩阵的逆矩阵：
$$\begin{pmatrix}5&2&0&0\\2&1&0&0\\0&0&8&3\\0&0&5&2\end{pmatrix}$$
（　）`,
      opts: [String.raw`$$\begin{pmatrix}1&-2&0&0\\-2&5&0&0\\0&0&2&-3\\0&0&-5&8\end{pmatrix}.$$`, String.raw`$$X=\begin{pmatrix}3&-5\\-1&2\end{pmatrix}\begin{pmatrix}4&-6\\2&1\end{pmatrix}=\begin{pmatrix}2&-23\\0&8\end{pmatrix}.$$`, String.raw`$\begin{pmatrix}1&2&5&2\\0&1&2&-4\\0&0&-4&3\\0&0&0&-9\end{pmatrix}$`, String.raw`$$x=\frac{1}{2}\begin{pmatrix}12-18+10\\-10+24-15\\2-6+5\end{pmatrix}=\begin{pmatrix}2\\-\frac{1}{2}\\\frac{1}{2}\end{pmatrix}.$$`],
      ans: 'A',
      exp: String.raw`准对角矩阵分块取逆；副对角分块矩阵求逆要交换两块的位置再分别取逆。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q28-s2',
      src: 'ch2-1-q28',
      point: ['第2章 矩阵及其运算', '分块矩阵与矩阵方程'],
      type: 'fill',
      auto: false,
      score: 4,
      q: String.raw`28. 求下列矩阵的逆矩阵：
$$\begin{pmatrix}0&0&\frac{1}{5}\\2&1&0\\4&3&0\end{pmatrix}.$$
______`,
      ans: String.raw`记 $A=\begin{pmatrix}O&\frac{1}{5}\\C&O\end{pmatrix}$，其中 $C=\begin{pmatrix}2&1\\4&3\end{pmatrix}$，$|C|=2$，$C^{-1}=\dfrac{1}{2}\begin{pmatrix}3&-1\\-4&2\end{pmatrix}$。按分块求逆公式（位置互换、各自取逆）得
$$A^{-1}=\begin{pmatrix}O&C^{-1}\\\left(\frac{1}{5}\right)^{-1}&O\end{pmatrix}
=\begin{pmatrix}0&3/2&-1/2\\0&-2&1\\5&0&0\end{pmatrix}
=\frac{1}{2}\begin{pmatrix}0&3&-1\\0&-4&2\\10&0&0\end{pmatrix}.$$`,
      exp: String.raw`准对角矩阵分块取逆；副对角分块矩阵求逆要交换两块的位置再分别取逆。`,
      rubric: []
    }
  ]
};
