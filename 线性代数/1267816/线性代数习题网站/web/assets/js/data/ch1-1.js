/* 线性代数第1章 习题一（9题）。 */
export default {
  id: 'ch1-1',
  name: '习题一 行列式',
  questions: [
    {
      id: 'ch1-1-q1',
      point: ['第1章 行列式', '三阶行列式的对角线法则'],
      type: 'fill',
      score: 2,
      q: String.raw`利用对角线法则计算三阶行列式 $\begin{vmatrix}2&0&1\\1&-4&-1\\-1&8&3\end{vmatrix}=$______。`,
      ans: String.raw`$-4$`,
      exp: String.raw`三阶行列式的对角线法则：$a_{11}a_{22}a_{33}+a_{12}a_{23}a_{31}+a_{13}a_{21}a_{32}-a_{13}a_{22}a_{31}-a_{12}a_{21}a_{33}-a_{11}a_{23}a_{32}$。`,
      rubric: []
    },
    {
      id: 'ch1-1-q2',
      point: ['第1章 行列式', '排列的逆序数'],
      type: 'fill',
      score: 2,
      q: String.raw`排列 $4\ 1\ 3\ 2$ 的逆序数为______。`,
      ans: String.raw`$4$`,
      exp: String.raw`一个元素的逆序数等于它前面比它大的数的个数，总逆序数为各元素逆序数之和。`,
      rubric: []
    },
    {
      id: 'ch1-1-q3',
      point: ['第1章 行列式', '四阶行列式的项与排列符号'],
      type: 'choice',
      score: 3,
      q: String.raw`四阶行列式中含有因子 $a_{11}a_{23}$ 的项是（　）。`,
      opts: [String.raw`$-a_{11}a_{23}a_{32}a_{44}$`, String.raw`$a_{11}a_{23}a_{34}a_{42}$`, String.raw`$-a_{11}a_{23}a_{32}a_{44}$ 与 $a_{11}a_{23}a_{34}a_{42}$`, String.raw`$a_{11}a_{23}a_{32}a_{44}$ 与 $-a_{11}a_{23}a_{34}a_{42}$`],
      ans: 'C',
      exp: String.raw`确定剩余行、列后枚举取法，再用列标排列的逆序数定符号。`,
      rubric: []
    },
    {
      id: 'ch1-1-q4',
      point: ['第1章 行列式', '用行列式性质化简计算'],
      type: 'choice',
      score: 2,
      q: String.raw`计算四阶行列式 $\begin{vmatrix}4&1&2&4\\1&2&0&2\\10&5&2&0\\0&1&1&7\end{vmatrix}=$（　）。`,
      opts: [String.raw`$0$`, String.raw`$1$`, String.raw`$-1$`, String.raw`$2$`],
      ans: 'A',
      exp: String.raw`用行（列）变换把行列式化为上三角形或出现成比例的行（列）；提出公因子、交换两行要变号。`,
      rubric: []
    },
    {
      id: 'ch1-1-q5',
      point: ['第1章 行列式', '行列式方程与范德蒙德行列式'],
      type: 'calc',
      score: 8,
      q: String.raw`5. 求解下列方程：
(1) $\begin{vmatrix}x+1&2&-1\\2&x+1&1\\-1&1&x+1\end{vmatrix}=0$；
(2) $\begin{vmatrix}1&1&1&1\\x&a&b&c\\x^2&a^2&b^2&c^2\\x^3&a^3&b^3&c^3\end{vmatrix}=0$，其中 $a,b,c$ 互不相等。`,
      ans: String.raw`(1) 把第 $2$ 行加到第 $1$ 行，提出公因子 $x+3$：
$$(x+3)\begin{vmatrix}1&1&0\\2&x+1&1\\-1&1&x+1\end{vmatrix}.$$
再作 $c_2-c_1$，按第 $1$ 行展开：
$$(x+3)\begin{vmatrix}x-1&1\\2&x+1\end{vmatrix}=(x+3)(x^2-3).$$
令其为零，得 $x_1=-3$，$x_2=\sqrt3$，$x_3=-\sqrt3$。
(2) 左式是 $4$ 阶范德蒙德行列式，其值为
$$(x-a)(x-b)(x-c)(a-b)(a-c)(b-c).$$
因为 $a,b,c$ 互不相等，$a-b,a-c,b-c$ 都不为零，所以 $x=a$ 或 $x=b$ 或 $x=c$。`,
      exp: String.raw`(1) 三行之和相同，先相加提公因子再降阶；(2) 直接套用范德蒙德行列式公式。`,
      rubric: [
        {text: String.raw`(1) 提出 $x+3$ 并化为 $(x+3)(x^2-3)$，2分`, score: 2},
        {text: String.raw`(1) 求出 $x=-3,\pm\sqrt3$，2分`, score: 2},
        {text: String.raw`(2) 写出范德蒙德行列式结果，2分`, score: 2},
        {text: String.raw`(2) 由 $a,b,c$ 互不相等得 $x=a,b,c$，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-1-q6',
      point: ['第1章 行列式', '行列式恒等式的证明'],
      type: 'calc',
      score: 15,
      q: String.raw`6. 证明：
(1) $\begin{vmatrix}a^2&ab&b^2\\2a&a+b&2b\\1&1&1\end{vmatrix}=(a-b)^3$；
(2) $\begin{vmatrix}ax+by&ay+bz&az+bx\\ay+bz&az+bx&ax+by\\az+bx&ax+by&ay+bz\end{vmatrix}=(a^3+b^3)\begin{vmatrix}x&y&z\\y&z&x\\z&x&y\end{vmatrix}$；
(3) $\begin{vmatrix}a^2&(a+1)^2&(a+2)^2&(a+3)^2\\b^2&(b+1)^2&(b+2)^2&(b+3)^2\\c^2&(c+1)^2&(c+2)^2&(c+3)^2\\d^2&(d+1)^2&(d+2)^2&(d+3)^2\end{vmatrix}=0$；
(4) $\begin{vmatrix}1&1&1&1\\a&b&c&d\\a^2&b^2&c^2&d^2\\a^4&b^4&c^4&d^4\end{vmatrix}=(a-b)(a-c)(a-d)(b-c)(b-d)(c-d)(a+b+c+d)$；
(5) $\begin{vmatrix}x&-1&0&0\\0&x&-1&0\\0&0&x&-1\\a_0&a_1&a_2&a_3\end{vmatrix}=a_3x^3+a_2x^2+a_1x+a_0$。`,
      ans: String.raw`(1) 作 $c_1-c_3$、$c_2-c_3$，第 $3$ 行变为 $(0,0,1)$，按第 $3$ 行展开：
$$D=\begin{vmatrix}a^2-b^2&ab-b^2\\2(a-b)&a-b\end{vmatrix}=(a-b)^2(a+b)-2b(a-b)^2=(a-b)^3.$$
(2) 按第 $1$ 列把左式拆成 $aD_1+bD_2$。
对 $D_1$（第 $1$ 列是 $x,y,z$），作 $c_3-bc_1$ 得第 $3$ 列 $a(z,x,y)$，再作 $c_2-bc_3$ 得第 $2$ 列 $a(y,z,x)$，所以 $D_1=a^2D_0$，其中 $D_0=\begin{vmatrix}x&y&z\\y&z&x\\z&x&y\end{vmatrix}$。
对 $D_2$（第 $1$ 列是 $y,z,x$），作 $c_2-ac_1$ 得第 $2$ 列 $b(z,x,y)$，再作 $c_3-ac_2$ 得第 $3$ 列 $b(x,y,z)$，所以 $D_2=b^2\begin{vmatrix}y&z&x\\z&x&y\\x&y&z\end{vmatrix}=b^2D_0$（三行循环置换不改变行列式）。
故左式 $=a\cdot a^2D_0+b\cdot b^2D_0=(a^3+b^3)D_0$。
(3) 作列变换 $c_4-c_3$、$c_3-c_2$、$c_2-c_1$，各列变为一次差；再作 $c_4-c_3$、$c_3-c_2$，最后两列都成为 $(2,2,2,2)^{\mathrm{T}}$，两列成比例，所以行列式为 $0$。
(4) 作 $r_4-a^2r_3$、$r_3-ar_2$、$r_2-ar_1$，再按第 $1$ 列展开并分别从第 $2,3,4$ 列提出 $(b-a),(c-a),(d-a)$：
$$D=(b-a)(c-a)(d-a)\begin{vmatrix}1&1&1\\b&c&d\\b^2(b+a)&c^2(c+a)&d^2(d+a)\end{vmatrix}.$$
再作 $r_3-b(b+a)r_2$、$r_2-br_1$，第 $2,3$ 行分别出现公因子 $(c-b),(d-b)$：
$$D=(b-a)(c-a)(d-a)(c-b)(d-b)\left[d(d+a+b)-c(c+a+b)\right].$$
而 $d(d+a+b)-c(c+a+b)=(d-c)(a+b+c+d)$，所以
$$D=(b-a)(c-a)(d-a)(c-b)(d-b)(d-c)(a+b+c+d),$$
与右式相等（两边六个差因子的符号恰好相同）。
(5) 按第 $1$ 列展开：第 $1$ 行元素 $x$ 的代数余子式是同样形式的 $3$ 阶行列式（把 $a_0,a_1,a_2,a_3$ 换成 $a_1,a_2,a_3$），第 $4$ 行元素 $a_0$ 的代数余子式为 $(-1)^{4+1}\begin{vmatrix}-1&0&0\\x&-1&0\\0&x&-1\end{vmatrix}=(-1)\cdot(-1)=1$。记 $D_k$ 为同形式 $k$ 阶行列式，则 $D_4=xD_3+a_0$，同理 $D_3=xD_2+a_1$，$D_2=xD_1+a_2$，而 $D_1=a_3$。逐次代入得 $D_4=a_3x^3+a_2x^2+a_1x+a_0$。`,
      exp: String.raw`(1)(3) 用列差把行列式化简；(2) 按列拆分后分别提公因子，注意循环置换不改变行列式；(4) 仿照范德蒙德行列式的降阶方法；(5) 按第 $1$ 列递推展开。`,
      rubric: [
        {text: String.raw`(1) 正确作列变换并化简为 $(a-b)^3$，3分`, score: 3},
        {text: String.raw`(2) 按第 $1$ 列拆成 $aD_1+bD_2$，1分`, score: 1},
        {text: String.raw`(2) 分别算出 $D_1=a^2D_0$、$D_2=b^2D_0$ 并合并，2分`, score: 2},
        {text: String.raw`(3) 两次列差后得到两列相同，结论为 $0$，3分`, score: 3},
        {text: String.raw`(4) 化出三阶行列式并提取 $(b-a)(c-a)(d-a)$，2分`, score: 2},
        {text: String.raw`(4) 继续提取 $(c-b)(d-b)$ 并算出最后一个因子 $(d-c)(a+b+c+d)$，1分`, score: 1},
        {text: String.raw`(5) 按第 $1$ 列展开得到递推关系 $D_4=xD_3+a_0$ 并完成，3分`, score: 3}
      ]
    },
    {
      id: 'ch1-1-q7',
      point: ['第1章 行列式', '行列式翻转与旋转的符号规律'],
      type: 'choice',
      score: 2,
      q: String.raw`设 $n$ 阶行列式 $D=\det(a_{ij})$，将其行序与列序同时颠倒得到 $D_3$，则 $D_3$ 与 $D$ 的关系是（　）。`,
      opts: [String.raw`$D_3=D$`, String.raw`$D_3=-D$`, String.raw`$D_3=(-1)^{\frac{n(n-1)}{2}}D$`, String.raw`$D_3=(-1)^{n}D$`],
      ans: 'A',
      exp: String.raw`数清把顺序完全颠倒需要多少次相邻对换；$D^{\mathrm{T}}=D$。`,
      rubric: []
    },
    {
      id: 'ch1-1-q8',
      point: ['第1章 行列式', '递推法与加边法计算n阶行列式'],
      type: 'calc',
      score: 21,
      q: String.raw`8. 计算下列各行列式（$D_k$ 为 $k$ 阶行列式）：
(1) $D_n=\begin{vmatrix}a&&&1\\&\ddots&&\\&&\ddots&\\1&&&a\end{vmatrix}$，其中对角线上元素都是 $a$，未写出的元素都是 $0$；
(2) $D_n=\begin{vmatrix}x&a&\cdots&a\\a&x&\cdots&a\\\vdots&\vdots&&\vdots\\a&a&\cdots&x\end{vmatrix}$；
(3) $D_{n+1}=\begin{vmatrix}a^n&(a-1)^n&\cdots&(a-n)^n\\a^{n-1}&(a-1)^{n-1}&\cdots&(a-n)^{n-1}\\\vdots&\vdots&&\vdots\\a&a-1&\cdots&a-n\\1&1&\cdots&1\end{vmatrix}$；
(4) $D_{2n}=\begin{vmatrix}a_n&&&&&b_n\\&\ddots&&&&\cdot^{\cdot^{\cdot}}&\\&&a_1&b_1&&&\\&&c_1&d_1&&&\\&\cdot^{\cdot^{\cdot}}&&&&\ddots&\\c_n&&&&&&d_n\end{vmatrix}$，其中未写出的元素都是 $0$；
(5) $D_n=\begin{vmatrix}1+a_1&a_1&\cdots&a_1\\a_2&1+a_2&\cdots&a_2\\\vdots&\vdots&&\vdots\\a_n&a_n&\cdots&1+a_n\end{vmatrix}$；
(6) $D_n=\det(a_{ij})$，其中 $a_{ij}=|i-j|$；
(7) $D_n=\begin{vmatrix}1+a_1&1&\cdots&1\\1&1+a_2&\cdots&1\\\vdots&\vdots&&\vdots\\1&1&\cdots&1+a_n\end{vmatrix}$，其中 $a_1a_2\cdots a_n\ne0$。`,
      ans: String.raw`(1) 当 $n\ge3$ 时，第 $2$ 行只有 $(2,2)$ 元为 $a$，按第 $2$ 行展开得 $D_n=aD_{n-1}$，反复递推得 $D_n=a^{n-2}D_2=a^{n-2}(a^2-1)$。$n=2$ 时 $D_2=a^2-1$，公式仍成立。所以 $D_n=a^{n-2}(a^2-1)$。
(2) 把第 $2,3,\cdots,n$ 行都加到第 $1$ 行，第 $1$ 行每列都等于 $x+(n-1)a$，提出公因子：
$$D_n=[x+(n-1)a]\begin{vmatrix}1&1&\cdots&1\\a&x&\cdots&a\\\vdots&\vdots&&\vdots\\a&a&\cdots&x\end{vmatrix}.$$
再作 $r_i-ar_1\ (i=2,\cdots,n)$，化为上三角行列式，对角线元素为 $1,x-a,\cdots,x-a$，所以
$$D_n=[x+(n-1)a](x-a)^{n-1}.$$
(3) 把行序与列序同时颠倒（行列式值不变），各列依次变为 $a-n,a-n+1,\cdots,a$，成为范德蒙德行列式：
$$D_{n+1}=\prod_{1\le i<j\le n+1}\left[(a-n+j-1)-(a-n+i-1)\right]=\prod_{1\le i<j\le n+1}(j-i)=1!\,2!\cdots n!.$$
(4) 取第 $1$ 行与第 $2n$ 行作拉普拉斯展开。这两行只在第 $1,2n$ 列有非零元素，二阶子式为 $\begin{vmatrix}a_n&b_n\\c_n&d_n\end{vmatrix}=a_nd_n-b_nc_n$，其代数余子式符号为 $(-1)^{1+2n+1+2n}=1$，余子式正是 $D_{2(n-1)}$。所以
$$D_{2n}=(a_nd_n-b_nc_n)D_{2(n-1)}.$$
由 $D_2=a_1d_1-b_1c_1$ 递推得
$$D_{2n}=\prod_{k=1}^{n}(a_kd_k-b_kc_k).$$
(5) 把第 $2,3,\cdots,n$ 行都加到第 $1$ 行，第 $1$ 行每列都等于 $1+a_1+\cdots+a_n$，提出后得
$$D_n=(1+a_1+\cdots+a_n)\begin{vmatrix}1&1&\cdots&1\\a_2&1+a_2&\cdots&a_2\\\vdots&\vdots&&\vdots\\a_n&a_n&\cdots&1+a_n\end{vmatrix}.$$
再作 $r_i-a_i r_1\ (i=2,\cdots,n)$，第 $i$ 行变为只有第 $i$ 列为 $1$，其余为 $0$，行列式为 $1$。所以
$$D_n=1+a_1+a_2+\cdots+a_n.$$
(6) 从最后一行起，每行减去上一行（$r_i-r_{i-1}$，$i=n,n-1,\cdots,2$），得
$$D_n=\begin{vmatrix}0&1&2&\cdots&n-1\\1&-1&-1&\cdots&-1\\1&1&-1&\cdots&-1\\\vdots&\vdots&\vdots&&\vdots\\1&1&1&\cdots&-1\end{vmatrix}.$$
再作 $c_j-c_1\ (j=2,\cdots,n)$，然后对第 $3,\cdots,n$ 行作 $r_i-r_2$，得
$$D_n=-\det M,\quad M=\begin{vmatrix}1&2&\cdots&n-1\\2&0&\cdots&0\\2&2&\cdots&0\\\vdots&\vdots&\ddots&\vdots\\2&2&\cdots&2\end{vmatrix}_{(n-1)\text{阶}},$$
其中 $M$ 的第 $1$ 行是 $1,2,\cdots,n-1$，第 $i$ 行（$i\ge3$）前 $i-2$ 个元素为 $2$、其余为 $0$。按最后一列展开得 $\det M=(-1)^{n}(n-1)2^{n-2}$，所以
$$D_n=(-1)^{n-1}(n-1)2^{n-2}.$$
(7) 作 $r_i-r_1\ (i=2,\cdots,n)$，得
$$D_n=\begin{vmatrix}1+a_1&1&\cdots&1\\-a_1&a_2&&\\\vdots&&\ddots&\\-a_1&&&a_n\end{vmatrix}.$$
再作 $c_1+\dfrac{a_1}{a_i}c_i\ (i=2,\cdots,n)$，第 $1$ 列除 $(1,1)$ 元外全变为 $0$，$(1,1)$ 元为
$$b=1+a_1+a_1\sum_{i=2}^{n}\frac{1}{a_i}=a_1\left(1+\sum_{i=1}^{n}\frac{1}{a_i}\right).$$
右下方为对角阵 $\mathrm{diag}(a_2,\cdots,a_n)$，所以
$$D_n=ba_2\cdots a_n=a_1a_2\cdots a_n\left(1+\sum_{i=1}^{n}\frac{1}{a_i}\right).$$`,
      exp: String.raw`(1)(5)(7) 先制造相同行（列）再提公因子，然后化为三角形；(2) 各行之和相同；(3) 颠倒行列次序化为范德蒙德行列式；(4) 用拉普拉斯展开建立递推；(6) 先作行差再作列差，化为一个特殊的下三角型行列式。`,
      rubric: [
        {text: String.raw`(1) 递推得 $D_n=a^{n-2}(a^2-1)$，3分`, score: 3},
        {text: String.raw`(2) 各行加到第 $1$ 行提出 $x+(n-1)a$，化为三角形得 $(x-a)^{n-1}$，3分`, score: 3},
        {text: String.raw`(3) 颠倒行列次序化为范德蒙德行列式并算出 $1!2!\cdots n!$，3分`, score: 3},
        {text: String.raw`(4) 用拉普拉斯展开得递推 $D_{2n}=(a_nd_n-b_nc_n)D_{2(n-1)}$，并写出连乘积，3分`, score: 3},
        {text: String.raw`(5) 提出 $1+\sum a_i$ 后化出单位三角阵，结果 $1+\sum a_i$，3分`, score: 3},
        {text: String.raw`(6) 行差、列差化简后算出 $(-1)^{n-1}(n-1)2^{n-2}$，3分`, score: 3},
        {text: String.raw`(7) 提出 $a_1\cdots a_n$ 后化为三角形，结果 $a_1\cdots a_n\left(1+\sum\dfrac{1}{a_i}\right)$，3分`, score: 3}
      ]
    },
    {
      id: 'ch1-1-q9',
      point: ['第1章 行列式', '代数余子式的线性组合'],
      type: 'fill',
      score: 2,
      q: String.raw`设 $D=\begin{vmatrix}3&1&-1&2\\-5&1&3&-4\\2&0&1&-1\\1&-5&3&-3\end{vmatrix}$，其 $(i,j)$ 元的代数余子式记作 $A_{ij}$，则 $A_{31}+3A_{32}-2A_{33}+2A_{34}=$______。`,
      ans: String.raw`$24$`,
      exp: String.raw`按某行展开的逆用：组合系数 $1,3,-2,2$ 替换第 $3$ 行后作行列式，再计算该行列式。`,
      rubric: []
    }
  ]
};
