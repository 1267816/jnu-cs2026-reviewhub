/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch1-1',
  name: '习题一 行列式',
  questions: [
    {
      id: 'o-ch1-1-q1',
      src: 'ch1-1-q1',
      point: ['第1章 行列式', '行列式计算'],
      type: 'choice',
      score: 2,
      q: String.raw`利用对角线法则计算三阶行列式 $\begin{vmatrix}2&0&1\\1&-4&-1\\-1&8&3\end{vmatrix}=$______。`,
      opts: [String.raw`$-4$`, String.raw`$-2$`, String.raw`$10$`, String.raw`$18$`],
      ans: 'A',
      exp: String.raw`三阶行列式的对角线法则：$a_{11}a_{22}a_{33}+a_{12}a_{23}a_{31}+a_{13}a_{21}a_{32}-a_{13}a_{22}a_{31}-a_{12}a_{21}a_{33}-a_{11}a_{23}a_{32}$。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q2',
      src: 'ch1-1-q2',
      point: ['第1章 行列式', '行列式概念与性质'],
      type: 'choice',
      score: 2,
      q: String.raw`排列 $4\ 1\ 3\ 2$ 的逆序数为______。`,
      opts: [String.raw`$-2$`, String.raw`$4$`, String.raw`$-4$`, String.raw`$10$`],
      ans: 'B',
      exp: String.raw`一个元素的逆序数等于它前面比它大的数的个数，总逆序数为各元素逆序数之和。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q3',
      src: 'ch1-1-q3',
      point: ['第1章 行列式', '行列式概念与性质'],
      type: 'choice',
      score: 3,
      q: String.raw`四阶行列式中含有因子 $a_{11}a_{23}$ 的项是（　）。`,
      opts: [String.raw`$-a_{11}a_{23}a_{32}a_{44}$`, String.raw`$a_{11}a_{23}a_{34}a_{42}$`, String.raw`$-a_{11}a_{23}a_{32}a_{44}$ 与 $a_{11}a_{23}a_{34}a_{42}$`, String.raw`$a_{11}a_{23}a_{32}a_{44}$ 与 $-a_{11}a_{23}a_{34}a_{42}$`],
      ans: 'C',
      exp: String.raw`确定剩余行、列后枚举取法，再用列标排列的逆序数定符号。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q4',
      src: 'ch1-1-q4',
      point: ['第1章 行列式', '行列式计算'],
      type: 'choice',
      score: 2,
      q: String.raw`计算四阶行列式 $\begin{vmatrix}4&1&2&4\\1&2&0&2\\10&5&2&0\\0&1&1&7\end{vmatrix}=$（　）。`,
      opts: [String.raw`$0$`, String.raw`$1$`, String.raw`$-1$`, String.raw`$2$`],
      ans: 'A',
      exp: String.raw`用行（列）变换把行列式化为上三角形或出现成比例的行（列）；提出公因子、交换两行要变号。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q5-s1',
      src: 'ch1-1-q5',
      point: ['第1章 行列式', '行列式计算'],
      type: 'choice',
      score: 4,
      q: String.raw`5. 求解下列方程：
$\begin{vmatrix}x+1&2&-1\\2&x+1&1\\-1&1&x+1\end{vmatrix}=0$
（　）`,
      opts: [String.raw`$x_3=-\sqrt3$`, String.raw`$-4\times10^{7}$`, String.raw`$x=y=z=0$`, String.raw`$a^2b^2$`],
      ans: 'A',
      exp: String.raw`(1) 三行之和相同，先相加提公因子再降阶；(2) 直接套用范德蒙德行列式公式。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q5-s2',
      src: 'ch1-1-q5',
      point: ['第1章 行列式', '行列式计算'],
      type: 'fill',
      auto: false,
      score: 4,
      q: String.raw`5. 求解下列方程：
$\begin{vmatrix}1&1&1&1\\x&a&b&c\\x^2&a^2&b^2&c^2\\x^3&a^3&b^3&c^3\end{vmatrix}=0$，其中 $a,b,c$ 互不相等
______`,
      ans: String.raw`左式是 $4$ 阶范德蒙德行列式，其值为
$$(x-a)(x-b)(x-c)(a-b)(a-c)(b-c).$$
因为 $a,b,c$ 互不相等，$a-b,a-c,b-c$ 都不为零，所以 $x=a$ 或 $x=b$ 或 $x=c$。`,
      exp: String.raw`(1) 三行之和相同，先相加提公因子再降阶；(2) 直接套用范德蒙德行列式公式。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q6-s1',
      src: 'ch1-1-q6',
      point: ['第1章 行列式', '行列式概念与性质'],
      type: 'choice',
      score: 3,
      q: String.raw`6. 证明：
$\begin{vmatrix}a^2&ab&b^2\\2a&a+b&2b\\1&1&1\end{vmatrix}=(a-b)^3$
（　）`,
      opts: [String.raw`$$D_n=ba_2\cdots a_n=a_1a_2\cdots a_n\left(1+\sum_{i=1}^{n}\frac{1}{a_i}\right).$$`, String.raw`$$D=(b-a)(c-a)(d-a)(c-b)(d-b)(d-c)(a+b+c+d),$$`, String.raw`$$D=\begin{vmatrix}a^2-b^2&ab-b^2\\2(a-b)&a-b\end{vmatrix}=(a-b)^2(a+b)-2b(a-b)^2=(a-b)^3.$$`, String.raw`$$D_{n+1}=\prod_{1\le i<j\le n+1}\left[(a-n+j-1)-(a-n+i-1)\right]=\prod_{1\le i<j\le n+1}(j-i)=1!\,2!\cdots n!.$$`],
      ans: 'C',
      exp: String.raw`(1)(3) 用列差把行列式化简；(2) 按列拆分后分别提公因子，注意循环置换不改变行列式；(4) 仿照范德蒙德行列式的降阶方法；(5) 按第 $1$ 列递推展开。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q6-s2',
      src: 'ch1-1-q6',
      point: ['第1章 行列式', '行列式概念与性质'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`6. 证明：
$\begin{vmatrix}ax+by&ay+bz&az+bx\\ay+bz&az+bx&ax+by\\az+bx&ax+by&ay+bz\end{vmatrix}=(a^3+b^3)\begin{vmatrix}x&y&z\\y&z&x\\z&x&y\end{vmatrix}$
______`,
      ans: String.raw`按第 $1$ 列把左式拆成 $aD_1+bD_2$。
对 $D_1$（第 $1$ 列是 $x,y,z$），作 $c_3-bc_1$ 得第 $3$ 列 $a(z,x,y)$，再作 $c_2-bc_3$ 得第 $2$ 列 $a(y,z,x)$，所以 $D_1=a^2D_0$，其中 $D_0=\begin{vmatrix}x&y&z\\y&z&x\\z&x&y\end{vmatrix}$。
对 $D_2$（第 $1$ 列是 $y,z,x$），作 $c_2-ac_1$ 得第 $2$ 列 $b(z,x,y)$，再作 $c_3-ac_2$ 得第 $3$ 列 $b(x,y,z)$，所以 $D_2=b^2\begin{vmatrix}y&z&x\\z&x&y\\x&y&z\end{vmatrix}=b^2D_0$（三行循环置换不改变行列式）。
故左式 $=a\cdot a^2D_0+b\cdot b^2D_0=(a^3+b^3)D_0$。`,
      exp: String.raw`(1)(3) 用列差把行列式化简；(2) 按列拆分后分别提公因子，注意循环置换不改变行列式；(4) 仿照范德蒙德行列式的降阶方法；(5) 按第 $1$ 列递推展开。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q6-s3',
      src: 'ch1-1-q6',
      point: ['第1章 行列式', '行列式概念与性质'],
      type: 'choice',
      score: 3,
      q: String.raw`6. 证明：
$\begin{vmatrix}a^2&(a+1)^2&(a+2)^2&(a+3)^2\\b^2&(b+1)^2&(b+2)^2&(b+3)^2\\c^2&(c+1)^2&(c+2)^2&(c+3)^2\\d^2&(d+1)^2&(d+2)^2&(d+3)^2\end{vmatrix}=0$
（　）`,
      opts: [String.raw`$0$`, String.raw`$4$`, String.raw`$-4$`, String.raw`$24$`],
      ans: 'A',
      exp: String.raw`(1)(3) 用列差把行列式化简；(2) 按列拆分后分别提公因子，注意循环置换不改变行列式；(4) 仿照范德蒙德行列式的降阶方法；(5) 按第 $1$ 列递推展开。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q6-s4',
      src: 'ch1-1-q6',
      point: ['第1章 行列式', '行列式概念与性质'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`6. 证明：
$\begin{vmatrix}1&1&1&1\\a&b&c&d\\a^2&b^2&c^2&d^2\\a^4&b^4&c^4&d^4\end{vmatrix}=(a-b)(a-c)(a-d)(b-c)(b-d)(c-d)(a+b+c+d)$
______`,
      ans: String.raw`作 $r_4-a^2r_3$、$r_3-ar_2$、$r_2-ar_1$，再按第 $1$ 列展开并分别从第 $2,3,4$ 列提出 $(b-a),(c-a),(d-a)$：
$$D=(b-a)(c-a)(d-a)\begin{vmatrix}1&1&1\\b&c&d\\b^2(b+a)&c^2(c+a)&d^2(d+a)\end{vmatrix}.$$
再作 $r_3-b(b+a)r_2$、$r_2-br_1$，第 $2,3$ 行分别出现公因子 $(c-b),(d-b)$：
$$D=(b-a)(c-a)(d-a)(c-b)(d-b)\left[d(d+a+b)-c(c+a+b)\right].$$
而 $d(d+a+b)-c(c+a+b)=(d-c)(a+b+c+d)$，所以
$$D=(b-a)(c-a)(d-a)(c-b)(d-b)(d-c)(a+b+c+d),$$
与右式相等（两边六个差因子的符号恰好相同）。`,
      exp: String.raw`(1)(3) 用列差把行列式化简；(2) 按列拆分后分别提公因子，注意循环置换不改变行列式；(4) 仿照范德蒙德行列式的降阶方法；(5) 按第 $1$ 列递推展开。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q6-s5',
      src: 'ch1-1-q6',
      point: ['第1章 行列式', '行列式概念与性质'],
      type: 'choice',
      score: 3,
      q: String.raw`6. 证明：
$\begin{vmatrix}x&-1&0&0\\0&x&-1&0\\0&0&x&-1\\a_0&a_1&a_2&a_3\end{vmatrix}=a_3x^3+a_2x^2+a_1x+a_0$
（　）`,
      opts: [String.raw`$$D_n=1+a_1+a_2+\cdots+a_n.$$`, String.raw`$$D_n=[x+(n-1)a](x-a)^{n-1}.$$`, String.raw`$D_4=a_3x^3+a_2x^2+a_1x+a_0$`, String.raw`$$D_n=(-1)^{n-1}(n-1)2^{n-2}.$$`],
      ans: 'C',
      exp: String.raw`(1)(3) 用列差把行列式化简；(2) 按列拆分后分别提公因子，注意循环置换不改变行列式；(4) 仿照范德蒙德行列式的降阶方法；(5) 按第 $1$ 列递推展开。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q7',
      src: 'ch1-1-q7',
      point: ['第1章 行列式', '行列式概念与性质'],
      type: 'choice',
      score: 2,
      q: String.raw`设 $n$ 阶行列式 $D=\det(a_{ij})$，将其行序与列序同时颠倒得到 $D_3$，则 $D_3$ 与 $D$ 的关系是（　）。`,
      opts: [String.raw`$D_3=D$`, String.raw`$D_3=-D$`, String.raw`$D_3=(-1)^{\frac{n(n-1)}{2}}D$`, String.raw`$D_3=(-1)^{n}D$`],
      ans: 'A',
      exp: String.raw`数清把顺序完全颠倒需要多少次相邻对换；$D^{\mathrm{T}}=D$。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q8-s1',
      src: 'ch1-1-q8',
      point: ['第1章 行列式', '行列式计算'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`8. 计算下列各行列式（$D_k$ 为 $k$ 阶行列式）：
$D_n=\begin{vmatrix}a&&&1\\&\ddots&&\\&&\ddots&\\1&&&a\end{vmatrix}$，其中对角线上元素都是 $a$，未写出的元素都是 $0$
______`,
      ans: String.raw`当 $n\ge3$ 时，第 $2$ 行只有 $(2,2)$ 元为 $a$，按第 $2$ 行展开得 $D_n=aD_{n-1}$，反复递推得 $D_n=a^{n-2}D_2=a^{n-2}(a^2-1)$。$n=2$ 时 $D_2=a^2-1$，公式仍成立。所以 $D_n=a^{n-2}(a^2-1)$。`,
      exp: String.raw`(1)(5)(7) 先制造相同行（列）再提公因子，然后化为三角形；(2) 各行之和相同；(3) 颠倒行列次序化为范德蒙德行列式；(4) 用拉普拉斯展开建立递推；(6) 先作行差再作列差，化为一个特殊的下三角型行列式。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q8-s2',
      src: 'ch1-1-q8',
      point: ['第1章 行列式', '行列式计算'],
      type: 'choice',
      score: 3,
      q: String.raw`8. 计算下列各行列式（$D_k$ 为 $k$ 阶行列式）：
$D_n=\begin{vmatrix}x&a&\cdots&a\\a&x&\cdots&a\\\vdots&\vdots&&\vdots\\a&a&\cdots&x\end{vmatrix}$
（　）`,
      opts: [String.raw`$$D_n=[x+(n-1)a](x-a)^{n-1}.$$`, String.raw`$$D_n=(-1)^{n-1}(n-1)2^{n-2}.$$`, String.raw`$$D_n=1+a_1+a_2+\cdots+a_n.$$`, String.raw`$$D_{2n}=\prod_{k=1}^{n}(a_kd_k-b_kc_k).$$`],
      ans: 'A',
      exp: String.raw`(1)(5)(7) 先制造相同行（列）再提公因子，然后化为三角形；(2) 各行之和相同；(3) 颠倒行列次序化为范德蒙德行列式；(4) 用拉普拉斯展开建立递推；(6) 先作行差再作列差，化为一个特殊的下三角型行列式。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q8-s3',
      src: 'ch1-1-q8',
      point: ['第1章 行列式', '行列式计算'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`8. 计算下列各行列式（$D_k$ 为 $k$ 阶行列式）：
$D_{n+1}=\begin{vmatrix}a^n&(a-1)^n&\cdots&(a-n)^n\\a^{n-1}&(a-1)^{n-1}&\cdots&(a-n)^{n-1}\\\vdots&\vdots&&\vdots\\a&a-1&\cdots&a-n\\1&1&\cdots&1\end{vmatrix}$
______`,
      ans: String.raw`把行序与列序同时颠倒（行列式值不变），各列依次变为 $a-n,a-n+1,\cdots,a$，成为范德蒙德行列式：
$$D_{n+1}=\prod_{1\le i<j\le n+1}\left[(a-n+j-1)-(a-n+i-1)\right]=\prod_{1\le i<j\le n+1}(j-i)=1!\,2!\cdots n!.$$`,
      exp: String.raw`(1)(5)(7) 先制造相同行（列）再提公因子，然后化为三角形；(2) 各行之和相同；(3) 颠倒行列次序化为范德蒙德行列式；(4) 用拉普拉斯展开建立递推；(6) 先作行差再作列差，化为一个特殊的下三角型行列式。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q8-s4',
      src: 'ch1-1-q8',
      point: ['第1章 行列式', '行列式计算'],
      type: 'choice',
      score: 3,
      q: String.raw`8. 计算下列各行列式（$D_k$ 为 $k$ 阶行列式）：
$D_{2n}=\begin{vmatrix}a_n&&&&&b_n\\&\ddots&&&&\cdot^{\cdot^{\cdot}}&\\&&a_1&b_1&&&\\&&c_1&d_1&&&\\&\cdot^{\cdot^{\cdot}}&&&&\ddots&\\c_n&&&&&&d_n\end{vmatrix}$，其中未写出的元素都是 $0$
（　）`,
      opts: [String.raw`$$D_n=1+a_1+a_2+\cdots+a_n.$$`, String.raw`$$D_n=[x+(n-1)a](x-a)^{n-1}.$$`, String.raw`$$D_{2n}=\prod_{k=1}^{n}(a_kd_k-b_kc_k).$$`, String.raw`$$D_n=(-1)^{n-1}(n-1)2^{n-2}.$$`],
      ans: 'C',
      exp: String.raw`(1)(5)(7) 先制造相同行（列）再提公因子，然后化为三角形；(2) 各行之和相同；(3) 颠倒行列次序化为范德蒙德行列式；(4) 用拉普拉斯展开建立递推；(6) 先作行差再作列差，化为一个特殊的下三角型行列式。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q8-s5',
      src: 'ch1-1-q8',
      point: ['第1章 行列式', '行列式计算'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`8. 计算下列各行列式（$D_k$ 为 $k$ 阶行列式）：
$D_n=\begin{vmatrix}1+a_1&a_1&\cdots&a_1\\a_2&1+a_2&\cdots&a_2\\\vdots&\vdots&&\vdots\\a_n&a_n&\cdots&1+a_n\end{vmatrix}$
______`,
      ans: String.raw`把第 $2,3,\cdots,n$ 行都加到第 $1$ 行，第 $1$ 行每列都等于 $1+a_1+\cdots+a_n$，提出后得
$$D_n=(1+a_1+\cdots+a_n)\begin{vmatrix}1&1&\cdots&1\\a_2&1+a_2&\cdots&a_2\\\vdots&\vdots&&\vdots\\a_n&a_n&\cdots&1+a_n\end{vmatrix}.$$
再作 $r_i-a_i r_1\ (i=2,\cdots,n)$，第 $i$ 行变为只有第 $i$ 列为 $1$，其余为 $0$，行列式为 $1$。所以
$$D_n=1+a_1+a_2+\cdots+a_n.$$`,
      exp: String.raw`(1)(5)(7) 先制造相同行（列）再提公因子，然后化为三角形；(2) 各行之和相同；(3) 颠倒行列次序化为范德蒙德行列式；(4) 用拉普拉斯展开建立递推；(6) 先作行差再作列差，化为一个特殊的下三角型行列式。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q8-s6',
      src: 'ch1-1-q8',
      point: ['第1章 行列式', '行列式计算'],
      type: 'choice',
      score: 3,
      q: String.raw`8. 计算下列各行列式（$D_k$ 为 $k$ 阶行列式）：
$D_n=\det(a_{ij})$，其中 $a_{ij}=|i-j|$
（　）`,
      opts: [String.raw`$$D_n=(-1)^{n-1}(n-1)2^{n-2}.$$`, String.raw`$$D_n=[x+(n-1)a](x-a)^{n-1}.$$`, String.raw`$$D_n=1+a_1+a_2+\cdots+a_n.$$`, String.raw`$D_n=a^{n-2}(a^2-1)$`],
      ans: 'A',
      exp: String.raw`(1)(5)(7) 先制造相同行（列）再提公因子，然后化为三角形；(2) 各行之和相同；(3) 颠倒行列次序化为范德蒙德行列式；(4) 用拉普拉斯展开建立递推；(6) 先作行差再作列差，化为一个特殊的下三角型行列式。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q8-s7',
      src: 'ch1-1-q8',
      point: ['第1章 行列式', '行列式计算'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`8. 计算下列各行列式（$D_k$ 为 $k$ 阶行列式）：
$D_n=\begin{vmatrix}1+a_1&1&\cdots&1\\1&1+a_2&\cdots&1\\\vdots&\vdots&&\vdots\\1&1&\cdots&1+a_n\end{vmatrix}$，其中 $a_1a_2\cdots a_n\ne0$
______`,
      ans: String.raw`作 $r_i-r_1\ (i=2,\cdots,n)$，得
$$D_n=\begin{vmatrix}1+a_1&1&\cdots&1\\-a_1&a_2&&\\\vdots&&\ddots&\\-a_1&&&a_n\end{vmatrix}.$$
再作 $c_1+\dfrac{a_1}{a_i}c_i\ (i=2,\cdots,n)$，第 $1$ 列除 $(1,1)$ 元外全变为 $0$，$(1,1)$ 元为
$$b=1+a_1+a_1\sum_{i=2}^{n}\frac{1}{a_i}=a_1\left(1+\sum_{i=1}^{n}\frac{1}{a_i}\right).$$
右下方为对角阵 $\mathrm{diag}(a_2,\cdots,a_n)$，所以
$$D_n=ba_2\cdots a_n=a_1a_2\cdots a_n\left(1+\sum_{i=1}^{n}\frac{1}{a_i}\right).$$`,
      exp: String.raw`(1)(5)(7) 先制造相同行（列）再提公因子，然后化为三角形；(2) 各行之和相同；(3) 颠倒行列次序化为范德蒙德行列式；(4) 用拉普拉斯展开建立递推；(6) 先作行差再作列差，化为一个特殊的下三角型行列式。`,
      rubric: []
    },
    {
      id: 'o-ch1-1-q9',
      src: 'ch1-1-q9',
      point: ['第1章 行列式', '行列式计算'],
      type: 'choice',
      score: 2,
      q: String.raw`设 $D=\begin{vmatrix}3&1&-1&2\\-5&1&3&-4\\2&0&1&-1\\1&-5&3&-3\end{vmatrix}$，其 $(i,j)$ 元的代数余子式记作 $A_{ij}$，则 $A_{31}+3A_{32}-2A_{33}+2A_{34}=$______。`,
      opts: [String.raw`$-2$`, String.raw`$-4$`, String.raw`$24$`, String.raw`$10$`],
      ans: 'C',
      exp: String.raw`按某行展开的逆用：组合系数 $1,3,-2,2$ 替换第 $3$ 行后作行列式，再计算该行列式。`,
      rubric: []
    }
  ]
};
