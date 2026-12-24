/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch6-1',
  name: '习题六 线性空间与线性变换',
  questions: [
    {
      id: 'o-ch6-1-q1-s1',
      src: 'ch6-1-q1',
      point: ['第6章 线性空间与线性变换', '线性空间与基'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`验证：
2 阶矩阵的全体 $S_1$
______`,
      ans: String.raw`显然 $S_1$ 对于矩阵的加法和数乘是封闭的，并且满足线性运算的八条规律，由定义，$S_1$ 对于矩阵的加法和数乘构成线性空间. 在 $S_1$ 中取向量组
$$\pi_1:\boldsymbol{E}_{11}=\begin{pmatrix}1&0\\0&0\end{pmatrix},\boldsymbol{E}_{12}=\begin{pmatrix}0&1\\0&0\end{pmatrix},\boldsymbol{E}_{21}=\begin{pmatrix}0&0\\1&0\end{pmatrix},\boldsymbol{E}_{22}=\begin{pmatrix}0&0\\0&1\end{pmatrix}.$$
那么向量组 $\pi_1$ 线性无关. 事实上，若有
$$\lambda_{11}\boldsymbol{E}_{11}+\lambda_{12}\boldsymbol{E}_{12}+\lambda_{21}\boldsymbol{E}_{21}+\lambda_{22}\boldsymbol{E}_{22}=\boldsymbol{0}$$
$$\Rightarrow\begin{pmatrix}\lambda_{11}&\lambda_{12}\\\lambda_{21}&\lambda_{22}\end{pmatrix}=\boldsymbol{O}\Rightarrow\lambda_{ij}=0,i=1,2;j=1,2;$$
另一方面，对于任意 $\boldsymbol{A}=\begin{pmatrix}a_{11}&a_{12}\\a_{21}&a_{22}\end{pmatrix}\in S_1$，
$$\boldsymbol{A}=a_{11}\boldsymbol{E}_{11}+a_{12}\boldsymbol{E}_{12}+a_{21}\boldsymbol{E}_{21}+a_{22}\boldsymbol{E}_{22},$$
即 $\boldsymbol{A}$ 可由 $\pi_1$ 线性表示. 综上，向量组 $\pi_1$ 是 $S_1$ 的一个基（从而 $S_1$ 的维数为 $4$）.`,
      exp: String.raw`逐条验证加法与数乘的封闭性及八条运算律；不构成线性空间时举出反例说明某条不成立。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q1-s2',
      src: 'ch6-1-q1',
      point: ['第6章 线性空间与线性变换', '线性空间与基'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`验证：
主对角线上的元素之和等于 0 的 2 阶矩阵的全体 $S_2$
______`,
      ans: String.raw`显然 $S_2$ 中矩阵的加法和数乘满足线性运算的八条规律. 又，
$$\forall\boldsymbol{A}=\begin{pmatrix}a&b\\c&-a\end{pmatrix},\boldsymbol{B}=\begin{pmatrix}x&y\\z&-x\end{pmatrix}\in S_2,\forall\lambda\in\mathbb{R},$$
(i) $\boldsymbol{A}+\boldsymbol{B}=\begin{pmatrix}a+x&b+y\\c+z&-(a+x)\end{pmatrix}\in S_2$，故 $S_2$ 对加法封闭；
(ii) $\lambda\boldsymbol{A}=\begin{pmatrix}\lambda a&\lambda b\\\lambda c&-\lambda a\end{pmatrix}\in S_2$，故 $S_2$ 对数乘封闭，由上可知 $S_2$ 对上述线性运算构成线性空间.
取向量组
$$\pi_2:\widetilde{\boldsymbol{E}_{11}}=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\boldsymbol{E}_{12}=\begin{pmatrix}0&1\\0&0\end{pmatrix},\boldsymbol{E}_{21}=\begin{pmatrix}0&0\\1&0\end{pmatrix},$$
与 (1) 类似，可证向量组 $\pi_2$ 线性无关，且
$\forall\boldsymbol{A}=\begin{pmatrix}a&b\\c&-a\end{pmatrix}\in S_2,\boldsymbol{A}$ 可由 $\pi_2$ 线性表示为
$$\boldsymbol{A}=a\widetilde{\boldsymbol{E}_{11}}+b\boldsymbol{E}_{12}+c\boldsymbol{E}_{21}.$$
于是向量组 $\pi_2$ 是 $S_2$ 的一个基（因而其维数为 $3$）.`,
      exp: String.raw`逐条验证加法与数乘的封闭性及八条运算律；不构成线性空间时举出反例说明某条不成立。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q1-s3',
      src: 'ch6-1-q1',
      point: ['第6章 线性空间与线性变换', '线性空间与基'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`验证：
2 阶对称矩阵的全体 $S_3$,
对于矩阵的加法和数乘运算构成线性空间,并写出各个空间的一个基.
______`,
      ans: String.raw`因为对称矩阵的和与数乘仍是对称矩阵，即 $S_3$ 对于矩阵加法和数乘是封闭的，与 (2) 同理，$S_3$ 对于上述线性运算构成线性空间.
取向量组
$$\pi_3:\boldsymbol{E}_{11}=\begin{pmatrix}1&0\\0&0\end{pmatrix},\widetilde{\boldsymbol{E}_{12}}=\begin{pmatrix}0&1\\1&0\end{pmatrix},\boldsymbol{E}_{22}=\begin{pmatrix}0&0\\0&1\end{pmatrix},$$
那么 (i) 向量组 $\pi_3$ 线性无关，事实上，若有
$$\lambda_{11}\boldsymbol{E}_{11}+\lambda_{12}\widetilde{\boldsymbol{E}_{12}}+\lambda_{22}\boldsymbol{E}_{22}=\boldsymbol{0}$$
$$\Rightarrow\begin{pmatrix}\lambda_{11}&\lambda_{12}\\\lambda_{12}&\lambda_{22}\end{pmatrix}=\boldsymbol{O}\Rightarrow\lambda_{11}=\lambda_{12}=\lambda_{22}=0;$$
(ii) $\forall\boldsymbol{A}=\begin{pmatrix}a&b\\b&d\end{pmatrix}\in S_3$，则 $\boldsymbol{A}$ 可由 $\pi_3$ 线性表示为
$$\boldsymbol{A}=a\boldsymbol{E}_{11}+b\widetilde{\boldsymbol{E}_{12}}+d\boldsymbol{E}_{22},$$
故向量组 $\pi_3$ 是 $S_3$ 的一个基（从而它的维数为 $3$）.`,
      exp: String.raw`逐条验证加法与数乘的封闭性及八条运算律；不构成线性空间时举出反例说明某条不成立。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q2',
      src: 'ch6-1-q2',
      point: ['第6章 线性空间与线性变换', '线性空间与基'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：与向量 $(0,0,1)^{\mathrm{T}}$ 不平行的全体 $3$ 维数组向量，对于数组向量的加法和数乘运算不构成线性空间。`,
      ans: true,
      exp: String.raw`逐条验证加法与数乘的封闭性及八条运算律；不构成线性空间时举出反例说明某条不成立。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q3-s1',
      src: 'ch6-1-q3',
      point: ['第6章 线性空间与线性变换', '线性空间与基'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`在线性空间 $P[x]_{3}$ 中,下列向量组是否为一个基?
Ⅰ: $1+x, x+x^{2}, 1+x^{3}, 2+2x+x^{2}+x^{3}$
______`,
      ans: String.raw`设 $k_1(1+x)+k_2(x+x^2)+k_3(1+x^3)+k_4(2+2x+x^2+x^3)=\boldsymbol{0}$
得 $(k_1+k_3+2k_4)+(k_1+k_2+2k_4)x+(k_2+k_3+k_4)x^2+(k_3+k_4)x^3=0$. 因 $1,x,x^2,x^3$ 线性无关，故上式中它们的系数均为 $0$，即有关于未知数 $k_1,k_2,k_3,k_4$ 的齐次方程，其系数矩阵
$$\begin{pmatrix}1&0&1&2\\1&1&0&2\\0&1&1&1\\0&0&1&1\end{pmatrix}\overset{r}{\sim}\begin{pmatrix}1&0&1&2\\0&1&-1&0\\0&0&1&1\\0&0&0&0\end{pmatrix}$$
知其秩为 $3$，故齐次方程有非零解，从而向量组 $\mathrm{I}$ 线性相关，不是基；`,
      exp: String.raw`把多项式按基展开为系数向量，判断向量组是否线性无关（即对应坐标向量组的秩是否为 $4$）。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q3-s2',
      src: 'ch6-1-q3',
      point: ['第6章 线性空间与线性变换', '线性空间与基'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`在线性空间 $P[x]_{3}$ 中,下列向量组是否为一个基?
Ⅱ: $-1+x, 1-x^{2}, -2+2x+x^{2}, x^{3}$.
______`,
      ans: String.raw`类似地，对于向量组 $\mathrm{II}$，设
$$k_1(-1+x)+k_2(1-x^2)+k_3(-2+2x+x^2)+k_4x^3=\boldsymbol{0},$$
因 $1,x,x^2,x^3$ 线性无关可得齐次线性方程
$$\begin{cases}-k_1+k_2-2k_3=0,\\k_1+2k_3=0,\\-k_2+k_3=0,\\k_4=0,\end{cases}\text{即}\ \begin{pmatrix}-1&1&-2&0\\1&0&2&0\\0&-1&1&0\\0&0&0&1\end{pmatrix}\begin{pmatrix}k_1\\k_2\\k_3\\k_4\end{pmatrix}=\begin{pmatrix}0\\0\\0\\0\end{pmatrix},$$
它的系数矩阵秩为 $4$，故只有零解，从而向量组 $\mathrm{II}$ 线性无关，且含 $4$ 个向量，故是 $P[x]_3$ 的一个基.`,
      exp: String.raw`把多项式按基展开为系数向量，判断向量组是否线性无关（即对应坐标向量组的秩是否为 $4$）。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q4',
      src: 'ch6-1-q4',
      point: ['第6章 线性空间与线性变换', '线性空间与基'],
      type: 'choice',
      score: 2,
      q: String.raw`在 $\mathbb{R}^{3}$ 中，向量 $\boldsymbol{\alpha}=(7,3,1)^{\mathrm{T}}$ 在基 $\boldsymbol{\alpha}_1=(1,3,5)^{\mathrm{T}},\ \boldsymbol{\alpha}_2=(6,3,2)^{\mathrm{T}},\ \boldsymbol{\alpha}_3=(3,1,0)^{\mathrm{T}}$ 中的坐标为______。`,
      opts: [String.raw`$(1,-2,6)^{\mathrm{T}}$`, String.raw`$-4\times10^{7}$`, String.raw`$x=y=z=0$`, String.raw`$a^2b^2$`],
      ans: 'A',
      exp: String.raw`由旧基线性表示新基得过渡矩阵 $P$，坐标关系为 $x=Px'$，解线性方程组求坐标。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q6-s1',
      src: 'ch6-1-q6',
      point: ['第6章 线性空间与线性变换', '线性空间与基'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`在 $\mathbb{R}^{4}$ 中取两个基
$$\begin{aligned}
&\begin{cases}
e_{1}=(1,0,0,0)^{\mathrm{T}},\\
e_{2}=(0,1,0,0)^{\mathrm{T}},\\
e_{3}=(0,0,1,0)^{\mathrm{T}},\\
e_{4}=(0,0,0,1)^{\mathrm{T}},
\end{cases}
&&
\begin{cases}
\boldsymbol{\alpha}_{1}=(2,1,-1,1)^{\mathrm{T}},\\
\boldsymbol{\alpha}_{2}=(0,3,1,0)^{\mathrm{T}},\\
\boldsymbol{\alpha}_{3}=(5,3,2,1)^{\mathrm{T}},\\
\boldsymbol{\alpha}_{4}=(6,6,1,3)^{\mathrm{T}}.
\end{cases}
\end{aligned}$$
求由前一个基到后一个基的过渡矩阵
______`,
      ans: String.raw`显然有
$$(\boldsymbol{\alpha}_1,\boldsymbol{\alpha}_2,\boldsymbol{\alpha}_3,\boldsymbol{\alpha}_4)=(\boldsymbol{e}_1,\boldsymbol{e}_2,\boldsymbol{e}_3,\boldsymbol{e}_4)\begin{pmatrix}2&0&5&6\\1&3&3&6\\-1&1&2&1\\1&0&1&3\end{pmatrix},$$
所以过渡矩阵为
$$\boldsymbol{P}=\begin{pmatrix}2&0&5&6\\1&3&3&6\\-1&1&2&1\\1&0&1&3\end{pmatrix}.$$`,
      exp: String.raw`由旧基线性表示新基得过渡矩阵 $P$，坐标关系为 $x=Px'$，解线性方程组求坐标。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q6-s2',
      src: 'ch6-1-q6',
      point: ['第6章 线性空间与线性变换', '线性空间与基'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`在 $\mathbb{R}^{4}$ 中取两个基
$$\begin{aligned}
&\begin{cases}
e_{1}=(1,0,0,0)^{\mathrm{T}},\\
e_{2}=(0,1,0,0)^{\mathrm{T}},\\
e_{3}=(0,0,1,0)^{\mathrm{T}},\\
e_{4}=(0,0,0,1)^{\mathrm{T}},
\end{cases}
&&
\begin{cases}
\boldsymbol{\alpha}_{1}=(2,1,-1,1)^{\mathrm{T}},\\
\boldsymbol{\alpha}_{2}=(0,3,1,0)^{\mathrm{T}},\\
\boldsymbol{\alpha}_{3}=(5,3,2,1)^{\mathrm{T}},\\
\boldsymbol{\alpha}_{4}=(6,6,1,3)^{\mathrm{T}}.
\end{cases}
\end{aligned}$$
求向量 $(x_{1},x_{2},x_{3},x_{4})^{\mathrm{T}}$ 在后一个基中的坐标
______`,
      ans: String.raw`设向量在后一个基 $\{\boldsymbol{\alpha}_i\}$ 下的坐标为 $(x_1',x_2',x_3',x_4')^{\mathrm{T}}$，则由坐标变换公式，有
$$\begin{pmatrix}x_1'\\x_2'\\x_3'\\x_4'\end{pmatrix}=\boldsymbol{P}^{-1}\begin{pmatrix}x_1\\x_2\\x_3\\x_4\end{pmatrix}=\frac{1}{27}\begin{pmatrix}12&9&-27&-33\\1&12&-9&-23\\9&0&0&-18\\-7&-3&9&26\end{pmatrix}\begin{pmatrix}x_1\\x_2\\x_3\\x_4\end{pmatrix}.$$`,
      exp: String.raw`由旧基线性表示新基得过渡矩阵 $P$，坐标关系为 $x=Px'$，解线性方程组求坐标。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q6-s3',
      src: 'ch6-1-q6',
      point: ['第6章 线性空间与线性变换', '线性空间与基'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`在 $\mathbb{R}^{4}$ 中取两个基
$$\begin{aligned}
&\begin{cases}
e_{1}=(1,0,0,0)^{\mathrm{T}},\\
e_{2}=(0,1,0,0)^{\mathrm{T}},\\
e_{3}=(0,0,1,0)^{\mathrm{T}},\\
e_{4}=(0,0,0,1)^{\mathrm{T}},
\end{cases}
&&
\begin{cases}
\boldsymbol{\alpha}_{1}=(2,1,-1,1)^{\mathrm{T}},\\
\boldsymbol{\alpha}_{2}=(0,3,1,0)^{\mathrm{T}},\\
\boldsymbol{\alpha}_{3}=(5,3,2,1)^{\mathrm{T}},\\
\boldsymbol{\alpha}_{4}=(6,6,1,3)^{\mathrm{T}}.
\end{cases}
\end{aligned}$$
求在两个基中有相同坐标的向量.
______`,
      ans: String.raw`设向量 $\boldsymbol{y}$ 在两个基下有相同的坐标 $(y_1,y_2,y_3,y_4)^{\mathrm{T}}$，由坐标变换公式，并仍记坐标向量 $(y_1,y_2,y_3,y_4)^{\mathrm{T}}$ 为 $\boldsymbol{y}$，则
$$\boldsymbol{y}=\boldsymbol{P}^{-1}\boldsymbol{y},$$
即 $(\boldsymbol{P}-\boldsymbol{E})\boldsymbol{y}=\boldsymbol{0}$. 易求得此齐次线性方程系数矩阵的秩 $R(\boldsymbol{P}-\boldsymbol{E})=3$，从而解空间的维数等于 $1$，且 $\boldsymbol{\xi}=(1,1,1,-1)^{\mathrm{T}}$ 为它的一个基础解系. 故所求向量为
$$k(1,1,1,-1)^{\mathrm{T}},k\ \text{为任意常数}.$$`,
      exp: String.raw`由旧基线性表示新基得过渡矩阵 $P$，坐标关系为 $x=Px'$，解线性方程组求坐标。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q8',
      src: 'ch6-1-q8',
      point: ['第6章 线性空间与线性变换', '线性变换及其矩阵'],
      type: 'choice',
      score: 3,
      q: String.raw`平面上线性变换 $T\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}-1&0\\0&1\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}$ 的几何意义是（　）。`,
      opts: [String.raw`关于 $y$ 轴反射`, String.raw`关于 $x$ 轴反射`, String.raw`向 $y$ 轴投影`, String.raw`关于直线 $y=x$ 反射`],
      ans: 'A',
      exp: String.raw`写出变换对基向量的作用，判断是否为投影、反射、旋转等；验证线性变换满足 $T(kA+lB)=kT(A)+lT(B)$。`,
      rubric: []
    }
  ]
};
