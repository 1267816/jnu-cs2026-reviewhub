/* 线性代数第2章 习题二 矩阵及其运算（28题）。 */
export default {
  id: 'ch2-1',
  name: '习题二 矩阵及其运算',
  questions: [
    {
      id: 'ch2-1-q1',
      point: ['第2章 矩阵及其运算', '矩阵乘法定义与行列向量乘积'],
      type: 'calc',
      score: 10,
      q: String.raw`1. 计算下列乘积：
(1) $\begin{pmatrix}4&3&1\\1&-2&3\\5&7&0\end{pmatrix}\begin{pmatrix}7\\2\\1\end{pmatrix}$；
(2) $(1,2,3)\begin{pmatrix}3\\2\\1\end{pmatrix}$；
(3) $\begin{pmatrix}2\\1\\3\end{pmatrix}(-1,2)$；
(4) $\begin{pmatrix}2&1&4&0\\1&-1&3&4\end{pmatrix}\begin{pmatrix}1&3&1\\0&-1&2\\1&-3&1\\4&0&-2\end{pmatrix}$；
(5) $(x_1,x_2,x_3)\begin{pmatrix}a_{11}&a_{12}&a_{13}\\a_{12}&a_{22}&a_{23}\\a_{13}&a_{23}&a_{33}\end{pmatrix}\begin{pmatrix}x_1\\x_2\\x_3\end{pmatrix}$.`,
      ans: String.raw`(1) 左矩阵第 $i$ 行与右列向量作内积：
$$(4\times7+3\times2+1\times1,\ 1\times7-2\times2+3\times1,\ 5\times7+7\times2+0\times1)^{\mathrm{T}}=(35,6,49)^{\mathrm{T}}.$$
(2) 行向量乘列向量是一个数：$1\times3+2\times2+3\times1=10$。
(3) 列向量乘行向量是 $3\times2$ 矩阵，第 $i$ 行是 $2,1,3$ 中的第 $i$ 个数乘 $(-1,2)$：
$$\begin{pmatrix}2\cdot(-1)&2\cdot2\\1\cdot(-1)&1\cdot2\\3\cdot(-1)&3\cdot2\end{pmatrix}=\begin{pmatrix}-2&4\\-1&2\\-3&6\end{pmatrix}.$$
(4) 逐行逐列作内积：
$$(1,1)\text{元}:2+0+4+0=6,\quad(1,2)\text{元}:6-1-12+0=-7,\quad(1,3)\text{元}:2+2+4+0=8,$$
$$(2,1)\text{元}:1+0+3+16=20,\quad(2,2)\text{元}:3+1-9+0=-5,\quad(2,3)\text{元}:1-2+3-8=-6,$$
结果为 $\begin{pmatrix}6&-7&8\\20&-5&-6\end{pmatrix}$。
(5) 先算行向量乘矩阵得 $(x_1,x_2,x_3)A$，再乘列向量，按 $a_{ij}=a_{ji}$ 合并同类项：
$$a_{11}x_1^2+a_{22}x_2^2+a_{33}x_3^2+2a_{12}x_1x_2+2a_{13}x_1x_3+2a_{23}x_2x_3.$$`,
      exp: String.raw`按“左行乘右列”的内积规则逐个元素计算；注意行乘列得数、列乘行得矩阵、矩阵乘列得列。`,
      rubric: [
        {text: String.raw`(1) 结果正确，2分`, score: 2},
        {text: String.raw`(2) 结果为 $10$，1分`, score: 1},
        {text: String.raw`(3) 写出 $3\times2$ 矩阵且元素正确，2分`, score: 2},
        {text: String.raw`(4) 六个元素全部正确，3分`, score: 3},
        {text: String.raw`(5) 二次型展开系数正确（交叉项系数为 $2a_{ij}$），2分`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q2',
      point: ['第2章 矩阵及其运算', '矩阵乘法与转置运算'],
      type: 'calc',
      score: 6,
      q: String.raw`2. 设 $A=\begin{pmatrix}1&1&1\\1&1&-1\\1&-1&1\end{pmatrix}$，$B=\begin{pmatrix}1&2&3\\-1&-2&4\\0&5&1\end{pmatrix}$，求 $3AB-2A$ 及 $A^{\mathrm{T}}B$.`,
      ans: String.raw`先算 $AB$：
$$AB=\begin{pmatrix}1-1+0&2-2+5&3+4+1\\1-1+0&2-2-5&3+4-1\\1+1+0&2+2+5&3-4+1\end{pmatrix}=\begin{pmatrix}0&5&8\\0&-5&6\\2&9&0\end{pmatrix}.$$
于是
$$3AB-2A=\begin{pmatrix}0&15&24\\0&-15&18\\6&27&0\end{pmatrix}-\begin{pmatrix}2&2&2\\2&2&-2\\2&-2&2\end{pmatrix}=\begin{pmatrix}-2&13&22\\-2&-17&20\\4&29&-2\end{pmatrix}.$$
又 $A^{\mathrm{T}}=A$，故 $A^{\mathrm{T}}B=AB=\begin{pmatrix}0&5&8\\0&-5&6\\2&9&0\end{pmatrix}$。`,
      exp: String.raw`先算 $AB$，再按数乘与加减逐元素运算；$A$ 是对称矩阵，转置后不变。`,
      rubric: [
        {text: String.raw`$AB$ 计算正确，2分`, score: 2},
        {text: String.raw`$3AB-2A$ 计算正确，2分`, score: 2},
        {text: String.raw`指出 $A^{\mathrm{T}}=A$ 并给出 $A^{\mathrm{T}}B$，2分`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q3',
      point: ['第2章 矩阵及其运算', '线性变换的矩阵表示与矩阵乘法'],
      type: 'calc',
      score: 6,
      q: String.raw`3. 已知两个线性变换
$$\begin{cases}x_1=2y_1+y_3,\\x_2=-2y_1+3y_2+2y_3,\\x_3=4y_1+y_2+5y_3,\end{cases}\qquad\qquad\begin{cases}y_1=-3z_1+z_2,\\y_2=2z_1+z_3,\\y_3=-z_2+3z_3,\end{cases}$$
求从 $z_1,z_2,z_3$ 到 $x_1,x_2,x_3$ 的线性变换.`,
      ans: String.raw`记 $x=Ay$，$y=Bz$，其中
$$A=\begin{pmatrix}2&0&1\\-2&3&2\\4&1&5\end{pmatrix},\qquad B=\begin{pmatrix}-3&1&0\\2&0&1\\0&-1&3\end{pmatrix}.$$
则 $x=Ay=A(Bz)=(AB)z$，而
$$AB=\begin{pmatrix}-6&1&3\\12&-4&9\\-10&-1&16\end{pmatrix}.$$
所以所求变换为
$$\begin{cases}x_1=-6z_1+z_2+3z_3,\\x_2=12z_1-4z_2+9z_3,\\x_3=-10z_1-z_2+16z_3.\end{cases}$$`,
      exp: String.raw`把两个变换写成 $x=Ay$、$y=Bz$，复合变换的系数矩阵就是乘积 $AB$。`,
      rubric: [
        {text: String.raw`写出两个系数矩阵 $A,B$，2分`, score: 2},
        {text: String.raw`$AB$ 计算正确，2分`, score: 2},
        {text: String.raw`写出最终线性变换，2分`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q4',
      point: ['第2章 矩阵及其运算', '矩阵乘法不满足交换律与消去律'],
      type: 'calc',
      score: 6,
      q: String.raw`4. 设 $A=\begin{pmatrix}1&2\\1&3\end{pmatrix}$，$B=\begin{pmatrix}1&0\\1&2\end{pmatrix}$，问：
(1) $AB=BA$ 吗？
(2) $(A+B)^2=A^2+2AB+B^2$ 吗？
(3) $(A+B)(A-B)=A^2-B^2$ 吗？`,
      ans: String.raw`(1) $AB=\begin{pmatrix}3&4\\4&6\end{pmatrix}$，$BA=\begin{pmatrix}1&2\\3&8\end{pmatrix}$，二者不相等，所以 $AB\ne BA$。
(2) 因为 $(A+B)^2=A^2+AB+BA+B^2$，而 $AB\ne BA$，所以一般不成立。具体地
$$(A+B)^2=\begin{pmatrix}2&2\\2&5\end{pmatrix}^2=\begin{pmatrix}8&14\\14&29\end{pmatrix},$$
$$A^2+2AB+B^2=\begin{pmatrix}3&8\\4&11\end{pmatrix}+\begin{pmatrix}6&8\\8&12\end{pmatrix}+\begin{pmatrix}1&0\\3&4\end{pmatrix}=\begin{pmatrix}10&16\\15&27\end{pmatrix},$$
两者不等。
(3) $(A+B)(A-B)=A^2-AB+BA-B^2\ne A^2-B^2$。具体地
$$(A+B)(A-B)=\begin{pmatrix}2&2\\2&5\end{pmatrix}\begin{pmatrix}0&2\\0&1\end{pmatrix}=\begin{pmatrix}0&6\\0&9\end{pmatrix},$$
而 $A^2-B^2=\begin{pmatrix}2&8\\1&7\end{pmatrix}$，两者不等。`,
      exp: String.raw`矩阵乘法一般不满足交换律，展开乘法公式时 $AB$ 与 $BA$ 都要保留；直接算出两边比较即可。`,
      rubric: [
        {text: String.raw`(1) 算出 $AB\ne BA$，2分`, score: 2},
        {text: String.raw`(2) 判断不成立并给出计算或理由，2分`, score: 2},
        {text: String.raw`(3) 判断不成立并给出计算或理由，2分`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q5',
      point: ['第2章 矩阵及其运算', '矩阵乘法的反例构造'],
      type: 'calc',
      score: 6,
      q: String.raw`5. 举反例说明下列命题是错误的：
(1) 若 $A^2=O$，则 $A=O$；
(2) 若 $A^2=A$，则 $A=O$ 或 $A=E$；
(3) 若 $AX=AY$，且 $A\ne O$，则 $X=Y$.`,
      ans: String.raw`(1) 取 $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$，则 $A\ne O$，但 $A^2=O$。
(2) 取 $A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$，则 $A\ne O$ 且 $A\ne E$，但 $A^2=A$。
(3) 取 $A=\begin{pmatrix}1&0\\0&0\end{pmatrix}$，$X=\begin{pmatrix}0&0\\0&1\end{pmatrix}$，$Y=O$，则 $AX=AY=O$，但 $X\ne Y$。`,
      exp: String.raw`$2\times2$ 矩阵里取含零行或零列的简单矩阵，就能让乘积为零而矩阵本身非零。`,
      rubric: [
        {text: String.raw`(1) 反例满足 $A\ne O$ 且 $A^2=O$，2分`, score: 2},
        {text: String.raw`(2) 反例满足 $A\ne O,A\ne E$ 且 $A^2=A$，2分`, score: 2},
        {text: String.raw`(3) 反例满足 $A\ne O$、$AX=AY$ 且 $X\ne Y$，2分`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q6',
      point: ['第2章 矩阵及其运算', '矩阵的幂与二项式展开'],
      type: 'calc',
      score: 8,
      q: String.raw`6. (1) 设 $A=\begin{pmatrix}1&0\\\lambda&1\end{pmatrix}$，求 $A^2,A^3,\cdots,A^k$；
(2) 设 $A=\begin{pmatrix}\lambda&1&0\\0&\lambda&1\\0&0&\lambda\end{pmatrix}$，求 $A^4$.`,
      ans: String.raw`(1) $A^2=\begin{pmatrix}1&0\\2\lambda&1\end{pmatrix}$，$A^3=\begin{pmatrix}1&0\\3\lambda&1\end{pmatrix}$，归纳可得
$$A^k=\begin{pmatrix}1&0\\k\lambda&1\end{pmatrix}.$$
(2) 写 $A=\lambda E+N$，其中 $N=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}$，$N^2=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix}$，$N^3=O$。由于 $\lambda E$ 与 $N$ 可交换，可用二项式定理：
$$A^4=\lambda^4E+4\lambda^3N+6\lambda^2N^2=\begin{pmatrix}\lambda^4&4\lambda^3&6\lambda^2\\0&\lambda^4&4\lambda^3\\0&0&\lambda^4\end{pmatrix}.$$`,
      exp: String.raw`把矩阵拆成“数量矩阵加幂零矩阵”，利用 $(\lambda E)$ 与 $N$ 可交换套用二项式定理，高次项为零后截断。`,
      rubric: [
        {text: String.raw`(1) 算出 $A^2,A^3$ 并归纳出 $A^k$，4分`, score: 4},
        {text: String.raw`(2) 拆分 $A=\lambda E+N$ 并用二项式定理，2分`, score: 2},
        {text: String.raw`(2) 结果正确，2分`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q7',
      point: ['第2章 矩阵及其运算', '矩阵高次幂的求法'],
      type: 'calc',
      score: 8,
      q: String.raw`7. (1) 设 $A=\begin{pmatrix}3&1\\1&-3\end{pmatrix}$，求 $A^{50}$ 和 $A^{51}$；
(2) 设 $\boldsymbol{a}=\begin{pmatrix}2\\1\\-3\end{pmatrix}$，$\boldsymbol{b}=\begin{pmatrix}1\\2\\4\end{pmatrix}$，$A=\boldsymbol{a}\boldsymbol{b}^{\mathrm{T}}$，求 $A^{100}$.`,
      ans: String.raw`(1) $A^2=\begin{pmatrix}10&0\\0&10\end{pmatrix}=10E$，所以
$$A^{50}=(A^2)^{25}=10^{25}E=\begin{pmatrix}10^{25}&0\\0&10^{25}\end{pmatrix},\qquad A^{51}=A^{50}A=10^{25}\begin{pmatrix}3&1\\1&-3\end{pmatrix}.$$
(2) 秩为 $1$ 的矩阵用结合律反复配对：$A^{100}=(\boldsymbol{a}\boldsymbol{b}^{\mathrm{T}})\cdots(\boldsymbol{a}\boldsymbol{b}^{\mathrm{T}})=\boldsymbol{a}(\boldsymbol{b}^{\mathrm{T}}\boldsymbol{a})^{99}\boldsymbol{b}^{\mathrm{T}}$。
计算内积 $\boldsymbol{b}^{\mathrm{T}}\boldsymbol{a}=2+2-12=-8$，所以
$$A^{100}=(-8)^{99}\boldsymbol{a}\boldsymbol{b}^{\mathrm{T}}=-8^{99}\begin{pmatrix}2&4&8\\1&2&4\\-3&-6&-12\end{pmatrix}.$$`,
      exp: String.raw`先算低次幂寻找规律（如 $A^2=10E$）；秩为 $1$ 的矩阵写成列乘行，利用 $\boldsymbol{b}^{\mathrm{T}}\boldsymbol{a}$ 是数把中间括号合并。`,
      rubric: [
        {text: String.raw`(1) 算出 $A^2=10E$，2分`, score: 2},
        {text: String.raw`(1) $A^{50}$ 与 $A^{51}$ 正确，3分`, score: 3},
        {text: String.raw`(2) 写成 $\boldsymbol{a}(\boldsymbol{b}^{\mathrm{T}}\boldsymbol{a})^{99}\boldsymbol{b}^{\mathrm{T}}$ 并算出 $\boldsymbol{b}^{\mathrm{T}}\boldsymbol{a}=-8$，2分`, score: 2},
        {text: String.raw`(2) $A^{100}$ 结果正确，1分`, score: 1}
      ]
    },
    {
      id: 'ch2-1-q8',
      point: ['第2章 矩阵及其运算', '对称矩阵的判定与证明'],
      type: 'calc',
      score: 6,
      q: String.raw`8. (1) 设 $A,B$ 为 $n$ 阶矩阵，且 $A$ 为对称矩阵，证明 $B^{\mathrm{T}}AB$ 也是对称矩阵；
(2) 设 $A,B$ 都是 $n$ 阶对称矩阵，证明 $AB$ 是对称矩阵的充分必要条件是 $AB=BA$.`,
      ans: String.raw`(1) 用 $(\cdot)^{\mathrm{T}}$ 对乘积“逐个转置并倒序”：
$$(B^{\mathrm{T}}AB)^{\mathrm{T}}=B^{\mathrm{T}}A^{\mathrm{T}}(B^{\mathrm{T}})^{\mathrm{T}}=B^{\mathrm{T}}AB,$$
所以 $B^{\mathrm{T}}AB$ 是对称矩阵。
(2) 因为 $A^{\mathrm{T}}=A$，$B^{\mathrm{T}}=B$，所以
$$(AB)^{\mathrm{T}}=B^{\mathrm{T}}A^{\mathrm{T}}=BA.$$
于是 $AB$ 对称 $\iff(AB)^{\mathrm{T}}=AB\iff BA=AB$，即 $AB$ 是对称矩阵的充要条件是 $AB=BA$。`,
      exp: String.raw`验证对称就是验证转置等于自身；$(\cdot)^{\mathrm{T}}$ 对乘积要倒序，再代入 $A^{\mathrm{T}}=A$、$B^{\mathrm{T}}=B$。`,
      rubric: [
        {text: String.raw`(1) 正确展开转置并得 $B^{\mathrm{T}}AB$，3分`, score: 3},
        {text: String.raw`(2) 推出 $(AB)^{\mathrm{T}}=BA$，1分`, score: 1},
        {text: String.raw`(2) 完成双向等价说明，2分`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q9',
      point: ['第2章 矩阵及其运算', '逆矩阵的计算'],
      type: 'calc',
      score: 10,
      q: String.raw`9. 求下列矩阵的逆矩阵：
(1) $\begin{pmatrix}1&2\\2&5\end{pmatrix}$；
(2) $\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$；
(3) $\begin{pmatrix}1&2&-1\\3&4&-2\\5&-4&1\end{pmatrix}$；
(4) $\begin{pmatrix}a_1&&&0\\&a_2&&\\&&\ddots&\\0&&&a_n\end{pmatrix}$ $(a_1a_2\cdots a_n\ne0)$.`,
      ans: String.raw`(1) $|A|=1$，由二阶公式 $A^{-1}=\dfrac{1}{|A|}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$ 得 $\begin{pmatrix}5&-2\\-2&1\end{pmatrix}$。
(2) $|A|=\cos^2\theta+\sin^2\theta=1$，故
$$A^{-1}=\begin{pmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{pmatrix}.$$
(3) 按第一行展开得 $|A|=1\times(4-8)-2\times(3+10)+(-1)\times(-12-20)=-4-26+32=2$。各代数余子式排列成伴随矩阵：
$$A^*=\begin{pmatrix}-4&2&0\\-13&6&-1\\-32&14&-2\end{pmatrix},$$
所以
$$A^{-1}=\frac{1}{2}A^*=\begin{pmatrix}-2&1&0\\-\frac{13}{2}&3&-\frac{1}{2}\\-16&7&-1\end{pmatrix}.$$
(4) 对角矩阵的行列式为 $a_1a_2\cdots a_n\ne0$，且
$$\begin{pmatrix}a_1&&&0\\&a_2&&\\&&\ddots&\\0&&&a_n\end{pmatrix}\begin{pmatrix}\frac{1}{a_1}&&&0\\&\frac{1}{a_2}&&\\&&\ddots&\\0&&&\frac{1}{a_n}\end{pmatrix}=E,$$
故 $A^{-1}=\operatorname{diag}\left(\dfrac{1}{a_1},\dfrac{1}{a_2},\cdots,\dfrac{1}{a_n}\right)$。`,
      exp: String.raw`二阶用公式，三阶先算行列式再求伴随矩阵（注意伴随矩阵是代数余子式矩阵的转置），对角矩阵直接取倒数。`,
      rubric: [
        {text: String.raw`(1) 逆矩阵正确，2分`, score: 2},
        {text: String.raw`(2) 逆矩阵正确，2分`, score: 2},
        {text: String.raw`(3) 算出 $|A|=2$ 与伴随矩阵，2分`, score: 2},
        {text: String.raw`(3) 逆矩阵元素全部正确，2分`, score: 2},
        {text: String.raw`(4) 结论正确，2分`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q10',
      point: ['第2章 矩阵及其运算', '逆矩阵与线性变换的逆变换'],
      type: 'calc',
      score: 6,
      q: String.raw`10. 已知线性变换
$$\begin{cases}x_1=2y_1+2y_2+y_3,\\x_2=3y_1+y_2+5y_3,\\x_3=3y_1+2y_2+3y_3,\end{cases}$$
求从变量 $x_1,x_2,x_3$ 到变量 $y_1,y_2,y_3$ 的线性变换.`,
      ans: String.raw`记 $x=Ay$，其中 $A=\begin{pmatrix}2&2&1\\3&1&5\\3&2&3\end{pmatrix}$。$|A|=2(3-10)-2(9-15)+(6-3)=1\ne0$，故 $A$ 可逆。求伴随矩阵得
$$A^*=\begin{pmatrix}-7&-4&9\\6&3&-7\\3&2&-4\end{pmatrix},$$
所以 $A^{-1}=A^*$。于是 $y=A^{-1}x$，即
$$\begin{cases}y_1=-7x_1-4x_2+9x_3,\\y_2=6x_1+3x_2-7x_3,\\y_3=3x_1+2x_2-4x_3.\end{cases}$$`,
      exp: String.raw`把变换写成 $x=Ay$，反解就是 $y=A^{-1}x$。先算 $|A|\ne0$ 说明可逆，再求逆矩阵。`,
      rubric: [
        {text: String.raw`写出系数矩阵并判断 $|A|=1\ne0$，2分`, score: 2},
        {text: String.raw`求出 $A^{-1}$，2分`, score: 2},
        {text: String.raw`写出逆变换，2分`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q11',
      point: ['第2章 矩阵及其运算', '利用定义证明矩阵可逆'],
      type: 'calc',
      score: 5,
      q: String.raw`11. 设 $J$ 是元素全为 $1$ 的 $n$（$\ge2$）阶方阵. 证明 $E-J$ 是可逆方阵，且 $(E-J)^{-1}=E-\dfrac{1}{n-1}J$，这里 $E$ 是与 $J$ 同阶的单位矩阵.`,
      ans: String.raw`直接验证乘积为单位矩阵。注意 $J^2=nJ$，所以
$$(E-J)\left(E-\frac{1}{n-1}J\right)=E-J-\frac{1}{n-1}J+\frac{1}{n-1}J^2=E+\left(-1-\frac{1}{n-1}+\frac{n}{n-1}\right)J.$$
括号内为 $-1+\dfrac{n-1}{n-1}=0$，故
$$(E-J)\left(E-\frac{1}{n-1}J\right)=E.$$
同理 $\left(E-\dfrac{1}{n-1}J\right)(E-J)=E$，所以 $E-J$ 可逆，且 $(E-J)^{-1}=E-\dfrac{1}{n-1}J$。`,
      exp: String.raw`按定义找候选逆矩阵：由 $J^2=nJ$ 凑出 $E-(E-J)\cdot(\cdot)=0$；$J$ 的幂只需算到 $J^2$。`,
      rubric: [
        {text: String.raw`指出 $J^2=nJ$，1分`, score: 1},
        {text: String.raw`展开乘积并化简含 $J$ 的系数，2分`, score: 2},
        {text: String.raw`得到右侧为 $E$ 并说明可逆，2分`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q12',
      point: ['第2章 矩阵及其运算', '幂零矩阵与逆矩阵展开'],
      type: 'calc',
      score: 5,
      q: String.raw`12. 设 $A^k=O$（$k$ 为正整数），证明
$$(E-A)^{-1}=E+A+A^2+\cdots+A^{k-1}.$$`,
      ans: String.raw`记 $B=E+A+A^2+\cdots+A^{k-1}$，则
$$(E-A)B=(E+A+\cdots+A^{k-1})-(A+A^2+\cdots+A^k)=E-A^k=E,$$
同理 $B(E-A)=E$。所以 $E-A$ 可逆，且 $(E-A)^{-1}=B$。`,
      exp: String.raw`把 $E-A$ 与 $E+A+\cdots+A^{k-1}$ 相乘以引出 $E-A^k$，中间项全部相消。`,
      rubric: [
        {text: String.raw`展开乘积得 $E-A^k$，3分`, score: 3},
        {text: String.raw`利用 $A^k=O$ 得 $E$ 并说明可逆，2分`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q13',
      point: ['第2章 矩阵及其运算', '由矩阵多项式求逆矩阵'],
      type: 'calc',
      score: 6,
      q: String.raw`13. 设方阵 $A$ 满足 $A^2-A-2E=O$，证明 $A$ 及 $A+2E$ 都可逆，并求 $A^{-1}$ 及 $(A+2E)^{-1}$.`,
      ans: String.raw`由 $A^2-A-2E=O$ 得 $A^2-A=2E$，即 $A(A-E)=2E$，所以 $A$ 可逆，且
$$A^{-1}=\frac{1}{2}(A-E).$$
再变形：由 $A^2-A-2E=O$ 得 $A^2-A=2E$，从而
$$(A+2E)(A-3E)=A^2-A-6E=2E-6E=-4E,$$
所以 $A+2E$ 可逆，且
$$(A+2E)^{-1}=-\frac{1}{4}(A-3E)=\frac{1}{4}(3E-A).$$`,
      exp: String.raw`把已知等式写成 $(\cdot)(\cdot)=kE$ 的形式，括号中的因子与 $k$ 的倒数即为逆矩阵组合。`,
      rubric: [
        {text: String.raw`推出 $A(A-E)=2E$ 并求得 $A^{-1}$，3分`, score: 3},
        {text: String.raw`推出 $(A+2E)(A-3E)=-4E$ 并求得 $(A+2E)^{-1}$，3分`, score: 3}
      ]
    },
    {
      id: 'ch2-1-q14',
      point: ['第2章 矩阵及其运算', '解矩阵方程'],
      type: 'calc',
      score: 12,
      q: String.raw`14. 解下列矩阵方程：
$$(1)\ \begin{pmatrix}2&5\\1&3\end{pmatrix}X=\begin{pmatrix}4&-6\\2&1\end{pmatrix};\qquad (2)\ X\begin{pmatrix}2&1&-1\\2&1&0\\1&-1&1\end{pmatrix}=\begin{pmatrix}1&-1&3\\4&3&2\end{pmatrix};$$
$$(3)\ \begin{pmatrix}1&4\\-1&2\end{pmatrix}X\begin{pmatrix}2&0\\-1&1\end{pmatrix}=\begin{pmatrix}3&1\\0&-1\end{pmatrix};$$
$$(4)\ AXB=C,\text{其中 }A=\begin{pmatrix}2&1\\5&4\end{pmatrix},\ B=\begin{pmatrix}1&3&3\\1&4&3\\1&3&4\end{pmatrix},\ C=\begin{pmatrix}1&0&-1\\1&-2&0\end{pmatrix}.$$`,
      ans: String.raw`(1) $\begin{pmatrix}2&5\\1&3\end{pmatrix}^{-1}=\begin{pmatrix}3&-5\\-1&2\end{pmatrix}$，所以
$$X=\begin{pmatrix}3&-5\\-1&2\end{pmatrix}\begin{pmatrix}4&-6\\2&1\end{pmatrix}=\begin{pmatrix}2&-23\\0&8\end{pmatrix}.$$
(2) $B=\begin{pmatrix}2&1&-1\\2&1&0\\1&-1&1\end{pmatrix}$，$|B|=3$，求得 $B^{-1}=\dfrac{1}{3}\begin{pmatrix}1&0&1\\-2&3&-2\\-3&3&0\end{pmatrix}$。于是 $X=CB^{-1}$：
$$X=\frac{1}{3}\begin{pmatrix}1&-1&3\\4&3&2\end{pmatrix}\begin{pmatrix}1&0&1\\-2&3&-2\\-3&3&0\end{pmatrix}=\begin{pmatrix}-2&2&1\\-\dfrac{8}{3}&5&-\dfrac{2}{3}\end{pmatrix}.$$
(3) 记左、右矩阵分别为 $A,B$，则 $A^{-1}=\dfrac{1}{6}\begin{pmatrix}2&-4\\1&1\end{pmatrix}$，$B^{-1}=\dfrac{1}{2}\begin{pmatrix}1&0\\1&2\end{pmatrix}$，$X=A^{-1}CB^{-1}$，计算得
$$X=\begin{pmatrix}1&1\\\dfrac{1}{4}&0\end{pmatrix}.$$
(4) $X=A^{-1}CB^{-1}$，其中 $A^{-1}=\dfrac{1}{3}\begin{pmatrix}4&-1\\-5&2\end{pmatrix}$，而 $B^{-1}=\begin{pmatrix}7&-3&-3\\-1&1&0\\-1&0&1\end{pmatrix}$，于是
$$X=\frac{1}{3}\begin{pmatrix}4&-1\\-5&2\end{pmatrix}\begin{pmatrix}1&0&-1\\1&-2&0\end{pmatrix}\begin{pmatrix}7&-3&-3\\-1&1&0\\-1&0&1\end{pmatrix}=\frac{1}{3}\begin{pmatrix}23&-7&-13\\-22&5&14\end{pmatrix}.$$`,
      exp: String.raw`把方程化成 $AX=B$、$XB=C$ 或 $AXB=C$ 的标准形，再左乘或右乘相应逆矩阵；注意乘在左侧还是右侧由 $X$ 的位置决定。`,
      rubric: [
        {text: String.raw`(1) 逆矩阵与结果 $X$ 正确，2分`, score: 2},
        {text: String.raw`(2) 求得 $B^{-1}$，2分`, score: 2},
        {text: String.raw`(2) 结果 $X$ 正确，2分`, score: 2},
        {text: String.raw`(3) 化成 $A^{-1}CB^{-1}$ 并算对，3分`, score: 3},
        {text: String.raw`(4) 化成 $A^{-1}CB^{-1}$，1分`, score: 1},
        {text: String.raw`(4) 结果正确，2分`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q15',
      point: ['第2章 矩阵及其运算', '克拉默法则与逆矩阵解方程组'],
      type: 'calc',
      score: 8,
      q: String.raw`15. 分别应用克拉默法则和逆矩阵解下列线性方程组：
$$(1)\ \begin{cases}x_1+2x_2+3x_3=1,\\2x_1+2x_2+5x_3=2,\\3x_1+5x_2+x_3=3;\end{cases}\qquad (2)\ \begin{cases}x_1+x_2+x_3=2,\\x_1+2x_2+4x_3=3,\\x_1+3x_2+9x_3=5.\end{cases}$$`,
      ans: String.raw`(1) 系数行列式 $D=\begin{vmatrix}1&2&3\\2&2&5\\3&5&1\end{vmatrix}=(2-25)-2(2-15)+3(10-6)=15\ne0$，方程组有唯一解。
克拉默法则：
$$D_1=\begin{vmatrix}1&2&3\\2&2&5\\3&5&1\end{vmatrix}=15,\quad D_2=\begin{vmatrix}1&1&3\\2&2&5\\3&3&1\end{vmatrix}=0,\quad D_3=\begin{vmatrix}1&2&1\\2&2&2\\3&5&3\end{vmatrix}=0,$$
所以 $x_1=D_1/D=1$，$x_2=x_3=0$。
逆矩阵法：求出 $A^{-1}=\dfrac{1}{15}\begin{pmatrix}-23&13&4\\13&-8&1\\4&1&-2\end{pmatrix}$，于是
$$x=A^{-1}b=\frac{1}{15}\begin{pmatrix}-23+26+12\\13-16+3\\4+2-6\end{pmatrix}=\begin{pmatrix}1\\0\\0\end{pmatrix}.$$
(2) 系数行列式是范德蒙行列式，$D=(2-1)(3-1)(3-2)=2\ne0$。
$$D_1=\begin{vmatrix}2&1&1\\3&2&4\\5&3&9\end{vmatrix}=2(18-12)-(27-20)+(9-10)=4,\quad D_2=\begin{vmatrix}1&2&1\\1&3&4\\1&5&9\end{vmatrix}=7-10+2=-1,$$
$$D_3=\begin{vmatrix}1&1&2\\1&2&3\\1&3&5\end{vmatrix}=(10-9)-(5-3)+2(3-2)=1,$$
所以 $x_1=D_1/D=2$，$x_2=D_2/D=-\dfrac{1}{2}$，$x_3=D_3/D=\dfrac{1}{2}$。
逆矩阵法：$x=A^{-1}b$，计算得 $A^{-1}=\dfrac{1}{2}\begin{pmatrix}6&-6&2\\-5&8&-3\\1&-2&1\end{pmatrix}$，于是
$$x=\frac{1}{2}\begin{pmatrix}12-18+10\\-10+24-15\\2-6+5\end{pmatrix}=\begin{pmatrix}2\\-\frac{1}{2}\\\frac{1}{2}\end{pmatrix}.$$`,
      exp: String.raw`先算系数行列式确认非零；克拉默法则逐个把右端列替换第 $j$ 列算 $D_j$；逆矩阵法求 $A^{-1}$ 后作 $A^{-1}b$。`,
      rubric: [
        {text: String.raw`(1) 算出 $D=15$ 及各 $D_j$，得 $x=(1,0,0)^{\mathrm{T}}$，2分`, score: 2},
        {text: String.raw`(1) 用逆矩阵法完成（或验证解），2分`, score: 2},
        {text: String.raw`(2) 算出 $D=2$ 与 $D_1,D_2,D_3$，得解，2分`, score: 2},
        {text: String.raw`(2) 写出 $A^{-1}$ 并作 $A^{-1}b$，2分`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q16',
      point: ['第2章 矩阵及其运算', '伴随矩阵与行列式性质'],
      type: 'calc',
      score: 4,
      q: String.raw`16. 设 $A$ 为 $3$ 阶矩阵，$|A|=\dfrac{1}{2}$，求 $|(2A)^{-1}-5A^*|$.`,
      ans: String.raw`由 $A^*=|A|A^{-1}=\dfrac{1}{2}A^{-1}$，且 $(2A)^{-1}=\dfrac{1}{2}A^{-1}$，得
$$(2A)^{-1}-5A^*=\frac{1}{2}A^{-1}-\frac{5}{2}A^{-1}=-2A^{-1}.$$
于是
$$|(2A)^{-1}-5A^*|=(-2)^3|A^{-1}|=-8\cdot\frac{1}{|A|}=-8\times2=-16.$$`,
      exp: String.raw`把 $A^*$ 与 $(2A)^{-1}$ 都化成 $A^{-1}$ 的倍数，再用 $|A^{-1}|=1/|A|$ 与 $|kA|=k^n|A|$。`,
      rubric: [
        {text: String.raw`化为 $-2A^{-1}$，2分`, score: 2},
        {text: String.raw`利用 $|A^{-1}|=2$ 算出 $-16$，2分`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q17',
      point: ['第2章 矩阵及其运算', '矩阵方程求未知矩阵'],
      type: 'calc',
      score: 6,
      q: String.raw`17. 设 $A=\begin{pmatrix}0&3&3\\1&1&0\\-1&2&3\end{pmatrix}$，$AB=A+2B$，求 $B$.`,
      ans: String.raw`由 $AB=A+2B$ 移项得 $AB-2B=A$，即 $(A-2E)B=A$。
$$A-2E=\begin{pmatrix}-2&3&3\\1&-1&0\\-1&2&1\end{pmatrix},\qquad|A-2E|=2\ne0,$$
故 $A-2E$ 可逆，$B=(A-2E)^{-1}A$。求得
$$(A-2E)^{-1}=\frac{1}{2}\begin{pmatrix}-1&3&3\\-1&1&3\\1&1&-1\end{pmatrix},$$
于是
$$B=\frac{1}{2}\begin{pmatrix}-1&3&3\\-1&1&3\\1&1&-1\end{pmatrix}\begin{pmatrix}0&3&3\\1&1&0\\-1&2&3\end{pmatrix}=\begin{pmatrix}0&3&3\\-1&2&3\\1&1&0\end{pmatrix}.$$`,
      exp: String.raw`把含 $B$ 的项移到一边并提取 $B$（注意左提），得到 $(A-2E)B=A$，验证 $A-2E$ 可逆后左乘其逆。`,
      rubric: [
        {text: String.raw`化为 $(A-2E)B=A$，2分`, score: 2},
        {text: String.raw`说明 $A-2E$ 可逆并求逆，2分`, score: 2},
        {text: String.raw`结果正确，2分`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q18',
      point: ['第2章 矩阵及其运算', '矩阵多项式方程化简'],
      type: 'calc',
      score: 5,
      q: String.raw`18. 设 $A=\begin{pmatrix}1&0&1\\0&2&0\\1&0&1\end{pmatrix}$，且 $AB+E=A^2+B$，求 $B$.`,
      ans: String.raw`移项得 $AB-B=A^2-E$，即 $(A-E)B=(A-E)(A+E)$。
$$A-E=\begin{pmatrix}0&0&1\\0&1&0\\1&0&0\end{pmatrix},\qquad|A-E|=-1\ne0,$$
故 $A-E$ 可逆，两边左乘 $(A-E)^{-1}$ 得
$$B=A+E=\begin{pmatrix}2&0&1\\0&3&0\\1&0&2\end{pmatrix}.$$`,
      exp: String.raw`把 $A^2-E$ 因式分解为 $(A-E)(A+E)$，验证 $A-E$ 可逆后左消去。`,
      rubric: [
        {text: String.raw`化为 $(A-E)B=(A-E)(A+E)$，2分`, score: 2},
        {text: String.raw`说明 $A-E$ 可逆并消去，2分`, score: 2},
        {text: String.raw`结果正确，1分`, score: 1}
      ]
    },
    {
      id: 'ch2-1-q19',
      point: ['第2章 矩阵及其运算', '伴随矩阵与对角矩阵方程'],
      type: 'calc',
      score: 6,
      q: String.raw`19. 设 $A=\operatorname{diag}(1,-2,1)$，$A^*BA=2BA-8E$，求 $B$.`,
      ans: String.raw`对对角矩阵 $A$ 有 $|A|=-2$，$A^{-1}=\operatorname{diag}(1,-\tfrac{1}{2},1)$，故 $A^*=|A|A^{-1}=\operatorname{diag}(-2,1,-2)$。
原方程化为 $(A^*-2E)BA=-8E$，而
$$(A^*-2E)=\operatorname{diag}(-4,-1,-4)$$
可逆，于是
$$B=(A^*-2E)^{-1}(-8E)A^{-1}=\operatorname{diag}\left(\frac{-8}{-4\cdot1},\ \frac{-8}{(-1)\cdot(-2)},\ \frac{-8}{-4\cdot1}\right)=\operatorname{diag}(2,-4,2)=2A.$$`,
      exp: String.raw`对角矩阵的伴随矩阵仍是数量矩阵，可先把 $B$ 提出来得到左右两侧都是数量矩阵，逐对角元相除即可。`,
      rubric: [
        {text: String.raw`求出 $A^*=\operatorname{diag}(-2,1,-2)$，2分`, score: 2},
        {text: String.raw`化简为 $(A^*-2E)BA=-8E$，2分`, score: 2},
        {text: String.raw`求出 $B=\operatorname{diag}(2,-4,2)$，2分`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q20',
      point: ['第2章 矩阵及其运算', '伴随矩阵行列式与矩阵方程'],
      type: 'calc',
      score: 6,
      q: String.raw`20. 已知矩阵 $A$ 的伴随矩阵 $A^*=\operatorname{diag}(1,1,1,8)$，且 $ABA^{-1}=BA^{-1}+3E$，求 $B$.`,
      ans: String.raw`由 $|A^*|=|A|^{n-1}$（$n=4$）得 $|A|^3=8$，故 $|A|=2$。于是 $A^{-1}=|A|^{-1}A^*=\operatorname{diag}\left(\frac{1}{2},\frac{1}{2},\frac{1}{2},4\right)$，$A=\operatorname{diag}(2,2,2,\frac{1}{4})$。
原方程两边右乘 $A$：$AB=B+3A$，即 $(A-E)B=3A$，故
$$B=3(A-E)^{-1}A.$$
$A-E=\operatorname{diag}(1,1,1,-\tfrac{3}{4})$，其逆为 $\operatorname{diag}(1,1,1,-\tfrac{4}{3})$，所以
$$B=3\operatorname{diag}\left(2,2,2,-\frac{1}{3}\right)=\operatorname{diag}(6,6,6,-1).$$`,
      exp: String.raw`先用 $|A^*|=|A|^{n-1}$ 求 $|A|$，再由 $A^*=|A|A^{-1}$ 得 $A$，最后解矩阵方程。`,
      rubric: [
        {text: String.raw`由 $|A^*|=|A|^3$ 求得 $|A|=2$，2分`, score: 2},
        {text: String.raw`求出 $A$ 并化为 $(A-E)B=3A$，2分`, score: 2},
        {text: String.raw`求出 $B$，2分`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q21',
      point: ['第2章 矩阵及其运算', '相似矩阵与矩阵高次幂'],
      type: 'calc',
      score: 6,
      q: String.raw`21. 设 $P^{-1}AP=\Lambda$，其中 $P=\begin{pmatrix}-1&-4\\1&1\end{pmatrix}$，$\Lambda=\begin{pmatrix}1&0\\0&2\end{pmatrix}$，求 $A^{11}$.`,
      ans: String.raw`由 $P^{-1}AP=\Lambda$ 得 $A=P\Lambda P^{-1}$，从而 $A^{11}=P\Lambda^{11}P^{-1}$。
$|P|=3$，$P^{-1}=\dfrac{1}{3}\begin{pmatrix}1&4\\-1&-1\end{pmatrix}$，$\Lambda^{11}=\operatorname{diag}(1,2^{11})$。于是
$$A^{11}=\frac{1}{3}\begin{pmatrix}-1&-4\\1&1\end{pmatrix}\begin{pmatrix}1&0\\0&2^{11}\end{pmatrix}\begin{pmatrix}1&4\\-1&-1\end{pmatrix}
=\frac{1}{3}\begin{pmatrix}-1&-4\cdot2^{11}\\1&2^{11}\end{pmatrix}\begin{pmatrix}1&4\\-1&-1\end{pmatrix},$$
$$A^{11}=\frac{1}{3}\begin{pmatrix}2^{13}-1&2^{13}-4\\1-2^{11}&4-2^{11}\end{pmatrix}
=\frac{1}{3}\begin{pmatrix}8191&8188\\-2047&-2044\end{pmatrix}.$$
检验：$A^{11}$ 的迹为 $\dfrac{8191-2044}{3}=2049=1+2^{11}$，行列式为 $\dfrac{18432}{9}=2048=2^{11}$，与相似于 $\operatorname{diag}(1,2^{11})$ 一致。`,
      exp: String.raw`相似分解把高次幂变成对角矩阵的高次幂：$A=P\Lambda P^{-1}\Rightarrow A^k=P\Lambda^kP^{-1}$，中间乘积只需算一次矩阵乘法。`,
      rubric: [
        {text: String.raw`写出 $A^{11}=P\Lambda^{11}P^{-1}$ 并求出 $P^{-1}$，2分`, score: 2},
        {text: String.raw`完成中间计算，2分`, score: 2},
        {text: String.raw`结果矩阵正确，2分`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q22',
      point: ['第2章 矩阵及其运算', '矩阵多项式与相似对角化'],
      type: 'calc',
      score: 6,
      q: String.raw`22. 设 $AP=P\Lambda$，其中
$$P=\begin{pmatrix}1&1&1\\1&0&-2\\1&-1&1\end{pmatrix},\ \Lambda=\begin{pmatrix}-1&&\\&1&\\&&5\end{pmatrix},\text{求 }\varphi(A)=A^8(5E-6A+A^2).$$`,
      ans: String.raw`由 $AP=P\Lambda$ 得 $A=P\Lambda P^{-1}$。设 $\varphi(x)=x^8(5-6x+x^2)=x^8(x-1)(x-5)$，则
$$\varphi(A)=P\varphi(\Lambda)P^{-1}.$$
在 $\Lambda$ 的对角元上计算：
$$\varphi(-1)=1\times(-2)\times(-6)=12,\qquad \varphi(1)=0,\qquad \varphi(5)=0,$$
故 $\varphi(\Lambda)=\operatorname{diag}(12,0,0)$。于是
$$\varphi(A)=12\,\boldsymbol{p}_1\boldsymbol{q}_1^{\mathrm{T}},$$
其中 $\boldsymbol{p}_1=(1,1,1)^{\mathrm{T}}$ 是 $P$ 的第 $1$ 列，$\boldsymbol{q}_1^{\mathrm{T}}=\left(\tfrac{1}{3},\tfrac{1}{3},\tfrac{1}{3}\right)$ 是 $P^{-1}$ 的第 $1$ 行（由 $\boldsymbol{q}_1^{\mathrm{T}}P=(1,0,0)$ 解得）。所以
$$\varphi(A)=12\cdot\frac{1}{3}\begin{pmatrix}1\\1\\1\end{pmatrix}(1,1,1)=4\begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix}.$$`,
      exp: String.raw`矩阵多项式跟相似分解相容：先算 $\varphi(\Lambda)$，结果只有第一个对角元非零，代回只涉及 $P$ 的第一列与 $P^{-1}$ 的第一行。`,
      rubric: [
        {text: String.raw`写出 $\varphi(A)=P\varphi(\Lambda)P^{-1}$，1分`, score: 1},
        {text: String.raw`算出 $\varphi(\Lambda)=\operatorname{diag}(12,0,0)$，2分`, score: 2},
        {text: String.raw`求出 $P^{-1}$ 第一行并完成外积，2分`, score: 2},
        {text: String.raw`结果正确，1分`, score: 1}
      ]
    },
    {
      id: 'ch2-1-q23',
      point: ['第2章 矩阵及其运算', '伴随矩阵的逆'],
      type: 'calc',
      score: 5,
      q: String.raw`23. 设矩阵 $A$ 可逆，证明其伴随矩阵 $A^*$ 也可逆，且 $(A^*)^{-1}=(A^{-1})^*$.`,
      ans: String.raw`由 $A$ 可逆知 $|A|\ne0$，而 $|A^*|=|A|^{n-1}\ne0$，所以 $A^*$ 可逆。
由 $A^*=|A|A^{-1}$ 两边取逆：
$$(A^*)^{-1}=\left(|A|A^{-1}\right)^{-1}=\frac{1}{|A|}A.$$
又 $(A^{-1})^*=|A^{-1}|(A^{-1})^{-1}=\dfrac{1}{|A|}A$。两式相等，故 $(A^*)^{-1}=(A^{-1})^*$。`,
      exp: String.raw`利用核心关系 $A^*=|A|A^{-1}$ 与 $|A^{-1}|=1/|A|$，从两侧分别把逆算出来比较。`,
      rubric: [
        {text: String.raw`说明 $|A^*|\ne0$ 从而 $A^*$ 可逆，2分`, score: 2},
        {text: String.raw`算出 $(A^*)^{-1}=\frac{1}{|A|}A$，1分`, score: 1},
        {text: String.raw`算出 $(A^{-1})^*=\frac{1}{|A|}A$ 并比较，2分`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q24',
      point: ['第2章 矩阵及其运算', '伴随矩阵的行列式'],
      type: 'calc',
      score: 6,
      q: String.raw`24. 设 $n$ 阶矩阵 $A$ 的伴随矩阵为 $A^*$，证明：
(1) 若 $|A|=0$，则 $|A^*|=0$；
(2) $|A^*|=|A|^{n-1}$.`,
      ans: String.raw`由 $AA^*=|A|E$。
(1) 若 $|A|=0$，则 $AA^*=O$。若 $|A^*|\ne0$，则 $A^*$ 可逆，两边右乘 $(A^*)^{-1}$ 得 $A=O$，于是 $A^*=O$，与 $|A^*|\ne0$ 矛盾。故 $|A^*|=0$。
(2) 对 $AA^*=|A|E$ 两边取行列式：
$$|A|\,|A^*|=|A|^n.$$
当 $|A|\ne0$ 时，两边除以 $|A|$ 得 $|A^*|=|A|^{n-1}$；当 $|A|=0$ 时，左边 $|A||A^*|=0$，右边 $|A|^{n-1}=0$（$n\ge2$；$n=1$ 时 $A^*=(1)$ 也满足 $|A^*|=1=|A|^0$），故等式仍成立。`,
      exp: String.raw`一切从 $AA^*=|A|E$ 出发：零行列式的情形用反证法，一般情形直接两边取行列式。`,
      rubric: [
        {text: String.raw`(1) 用反证法说明 $|A^*|=0$，3分`, score: 3},
        {text: String.raw`(2) 对 $AA^*=|A|E$ 取行列式得 $|A||A^*|=|A|^n$，2分`, score: 2},
        {text: String.raw`(2) 分 $|A|\ne0$ 与 $|A|=0$ 讨论并完成，1分`, score: 1}
      ]
    },
    {
      id: 'ch2-1-q25',
      point: ['第2章 矩阵及其运算', '上三角矩阵乘法'],
      type: 'calc',
      score: 4,
      q: String.raw`25. 计算
$$\begin{pmatrix}1&2&1&0\\0&1&0&1\\0&0&2&1\\0&0&0&3\end{pmatrix}\begin{pmatrix}1&0&3&1\\0&1&2&-1\\0&0&-2&3\\0&0&0&-3\end{pmatrix}.$$`,
      ans: String.raw`两个矩阵都是上三角矩阵，乘积仍为上三角矩阵，逐元素按“行乘列”计算：
$$(1,1):1,\ (1,2):2,\ (1,3):3+4-2=5,\ (1,4):1-2+3=2,$$
$$(2,2):1,\ (2,3):2,\ (2,4):-1-3=-4,\ (3,3):-4,\ (3,4):6-3=3,\ (4,4):-9.$$
所以
$$\begin{pmatrix}1&2&5&2\\0&1&2&-4\\0&0&-4&3\\0&0&0&-9\end{pmatrix}.$$`,
      exp: String.raw`利用上三角结构，只需算 $i\le j$ 的元素，对角元直接是两边对角元之积。`,
      rubric: [
        {text: String.raw`非对角元 $(1,3),(1,4),(2,4),(3,4)$ 正确，2分`, score: 2},
        {text: String.raw`对角元及其他元素正确，2分`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q26',
      point: ['第2章 矩阵及其运算', '分块矩阵的幂与行列式'],
      type: 'calc',
      score: 6,
      q: String.raw`26. 设 $A=\begin{pmatrix}3&4&0&0\\4&-3&0&0\\0&0&2&0\\0&0&2&2\end{pmatrix}$，求 $|A^8|$ 及 $A^4$.`,
      ans: String.raw`把 $A$ 分块为 $A=\begin{pmatrix}B&O\\O&C\end{pmatrix}$，其中 $B=\begin{pmatrix}3&4\\4&-3\end{pmatrix}$，$C=\begin{pmatrix}2&0\\2&2\end{pmatrix}$。
$|A|=|B|\,|C|=(-9-16)\times4=-100$，所以
$$|A^8|=|A|^8=(-100)^8=10^{16}.$$
又 $B^2=\begin{pmatrix}25&0\\0&25\end{pmatrix}=25E$，故 $B^4=625E$；写 $C=2E+N$，$N=\begin{pmatrix}0&0\\2&0\end{pmatrix}$，$N^2=O$，则
$$C^4=16E+4\cdot8N=\begin{pmatrix}16&0\\64&16\end{pmatrix}.$$
于是
$$A^4=\begin{pmatrix}625&0&0&0\\0&625&0&0\\0&0&16&0\\0&0&64&16\end{pmatrix}.$$`,
      exp: String.raw`准对角矩阵的幂与行列式按块独立计算；$B$ 满足 $B^2=25E$，$C$ 是数量矩阵加幂零矩阵，用二项式定理。`,
      rubric: [
        {text: String.raw`分块并算出 $|A|=-100$，2分`, score: 2},
        {text: String.raw`得出 $|A^8|=10^{16}$，1分`, score: 1},
        {text: String.raw`算出 $B^4=625E$，1分`, score: 1},
        {text: String.raw`算出 $C^4$ 并拼出 $A^4$，2分`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q27',
      point: ['第2章 矩阵及其运算', '分块矩阵求逆'],
      type: 'calc',
      score: 4,
      q: String.raw`27. 设 $n$ 阶矩阵 $A$ 及 $s$ 阶矩阵 $B$ 都可逆，求 $\begin{pmatrix}O&A\\B&O\end{pmatrix}^{-1}$.`,
      ans: String.raw`设所求逆矩阵为 $\begin{pmatrix}X_{s\times s}&Y_{s\times n}\\Z_{n\times s}&W_{n\times n}\end{pmatrix}$，则
$$\begin{pmatrix}O&A\\B&O\end{pmatrix}\begin{pmatrix}X&Y\\Z&W\end{pmatrix}=\begin{pmatrix}AZ&AW\\BX&BY\end{pmatrix}=\begin{pmatrix}E_s&O\\O&E_n\end{pmatrix}.$$
由 $AZ=E_s$、$AW=O$、$BX=O$、$BY=E_n$ 及 $A,B$ 可逆得 $Z=A^{-1}$，$W=O$，$X=O$，$Y=B^{-1}$。故
$$\begin{pmatrix}O&A\\B&O\end{pmatrix}^{-1}=\begin{pmatrix}O&B^{-1}\\A^{-1}&O\end{pmatrix}.$$`,
      exp: String.raw`按分块乘法设出逆矩阵，比较各块；副对角块求逆时两个块要交换位置。`,
      rubric: [
        {text: String.raw`按分块乘法列出四个方程，2分`, score: 2},
        {text: String.raw`解出各块并写出结论，2分`, score: 2}
      ]
    },
    {
      id: 'ch2-1-q28',
      point: ['第2章 矩阵及其运算', '分块矩阵与四阶矩阵求逆'],
      type: 'calc',
      score: 8,
      q: String.raw`28. 求下列矩阵的逆矩阵：
$$(1)\ \begin{pmatrix}5&2&0&0\\2&1&0&0\\0&0&8&3\\0&0&5&2\end{pmatrix};\qquad (2)\ \begin{pmatrix}0&0&\frac{1}{5}\\2&1&0\\4&3&0\end{pmatrix}.$$`,
      ans: String.raw`(1) 这是准对角矩阵，两个对角块的逆分别为
$$\begin{pmatrix}5&2\\2&1\end{pmatrix}^{-1}=\begin{pmatrix}1&-2\\-2&5\end{pmatrix},\qquad \begin{pmatrix}8&3\\5&2\end{pmatrix}^{-1}=\begin{pmatrix}2&-3\\-5&8\end{pmatrix},$$
故原矩阵的逆为
$$\begin{pmatrix}1&-2&0&0\\-2&5&0&0\\0&0&2&-3\\0&0&-5&8\end{pmatrix}.$$
(2) 记 $A=\begin{pmatrix}O&\frac{1}{5}\\C&O\end{pmatrix}$，其中 $C=\begin{pmatrix}2&1\\4&3\end{pmatrix}$，$|C|=2$，$C^{-1}=\dfrac{1}{2}\begin{pmatrix}3&-1\\-4&2\end{pmatrix}$。按分块求逆公式（位置互换、各自取逆）得
$$A^{-1}=\begin{pmatrix}O&C^{-1}\\\left(\frac{1}{5}\right)^{-1}&O\end{pmatrix}
=\begin{pmatrix}0&3/2&-1/2\\0&-2&1\\5&0&0\end{pmatrix}
=\frac{1}{2}\begin{pmatrix}0&3&-1\\0&-4&2\\10&0&0\end{pmatrix}.$$`,
      exp: String.raw`准对角矩阵分块取逆；副对角分块矩阵求逆要交换两块的位置再分别取逆。`,
      rubric: [
        {text: String.raw`(1) 两个二阶块的逆正确，2分`, score: 2},
        {text: String.raw`(1) 拼成四阶逆矩阵，2分`, score: 2},
        {text: String.raw`(2) 按副对角分块公式写出结构，2分`, score: 2},
        {text: String.raw`(2) 结果正确，2分`, score: 2}
      ]
    }
  ]
};
