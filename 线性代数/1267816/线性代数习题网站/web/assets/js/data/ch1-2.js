/* 线性代数第1章 补充题 1.1–1.6（6题）。 */
export default {
  id: 'ch1-2',
  name: '补充题 1.1–1.6',
  questions: [
    {
      id: 'ch1-2-q1',
      point: ['第1章 行列式', '列差提出公因子计算行列式'],
      type: 'calc',
      score: 6,
      q: String.raw`1.1　计算行列式
$$D=\begin{vmatrix}1823&823&23&3\\1549&549&49&9\\1667&667&67&7\\1986&986&86&6\end{vmatrix}.$$`,
      ans: String.raw`作列变换：$c_1-c_2$ 得 $1000(1,1,1,1)^{\mathrm{T}}$，$c_2-c_3$ 得 $100(8,5,6,9)^{\mathrm{T}}$，$c_3-c_4$ 得 $20(1,2,3,4)^{\mathrm{T}}$，所以
$$D=1000\times100\times20\begin{vmatrix}1&8&1&3\\1&5&2&9\\1&6&3&7\\1&9&4&6\end{vmatrix}.$$
对右边行列式作 $r_2-r_1$、$r_3-r_1$、$r_4-r_1$，再按第 $1$ 列展开：
$$D=2\times10^6\begin{vmatrix}-3&1&6\\-2&2&4\\1&3&3\end{vmatrix}.$$
计算三阶行列式：
$$-3(6-12)-1(-6-4)+6(-6-2)=18+10-48=-20.$$
所以 $D=2\times10^6\times(-20)=-4\times10^7$。`,
      exp: String.raw`先观察相邻两列之差是否为常数向量，提出公因子后降为三阶行列式。`,
      rubric: [
        {text: String.raw`通过列差提出 $1000\times100\times20$ 并写出对应四阶行列式，3分`, score: 3},
        {text: String.raw`化为三阶行列式并算出 $-20$，2分`, score: 2},
        {text: String.raw`得出 $D=-4\times10^7$，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-2-q2',
      point: ['第1章 行列式', '列变换与降阶计算行列式'],
      type: 'calc',
      score: 6,
      q: String.raw`1.2　计算四阶行列式
$$D=\begin{vmatrix}1+a&1&1&1\\1&1-a&1&1\\1&1&1+b&1\\1&1&1&1-b\end{vmatrix}.$$`,
      ans: String.raw`作 $c_2-c_1$ 与 $c_4-c_3$：
$$c_2-c_1=\begin{pmatrix}-a\\-a\\0\\0\end{pmatrix},\quad c_4-c_3=\begin{pmatrix}0\\0\\-b\\-b\end{pmatrix},$$
提出公因子后
$$D=ab\begin{vmatrix}1+a&1&1&0\\1&1&1&0\\1&0&1+b&1\\1&0&1&1\end{vmatrix}.$$
再作 $c_1-c_2$ 与 $c_3-c_2-c_4$：
$$D=ab\begin{vmatrix}a&1&0&0\\0&1&0&0\\1&0&b&1\\1&0&0&1\end{vmatrix}.$$
按第 $3$ 列展开，得 $D=ab\cdot b\cdot\begin{vmatrix}a&1&0\\0&1&0\\1&0&1\end{vmatrix}=ab\cdot b\cdot a=a^2b^2$。`,
      exp: String.raw`用列差分离出因子 $a$ 与 $b$，再把矩阵化为容易展开的稀疏形式。`,
      rubric: [
        {text: String.raw`作列差提出 $ab$ 并写出化简后的行列式，2分`, score: 2},
        {text: String.raw`继续作列变换化为稀疏形式，2分`, score: 2},
        {text: String.raw`展开算出 $D=a^2b^2$，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-2-q3',
      point: ['第1章 行列式', '按行展开解行列式方程'],
      type: 'calc',
      score: 5,
      q: String.raw`1.3　求满足下列方程的实数 $x,y,z$：
$$\begin{vmatrix}1&x&y&z\\x&1&0&0\\y&0&1&0\\z&0&0&1\end{vmatrix}=1.$$`,
      ans: String.raw`按第 $1$ 行展开：
$$D=1\cdot1-x\cdot x+y\cdot(-y)-z\cdot z=1-x^2-y^2-z^2.$$
由 $1-x^2-y^2-z^2=1$ 得 $x^2+y^2+z^2=0$。因为 $x,y,z$ 为实数，所以 $x=y=z=0$。`,
      exp: String.raw`按含未知量最多的第 $1$ 行展开，其余三个代数余子式都只有一个非零元。`,
      rubric: [
        {text: String.raw`按第 $1$ 行展开得到 $1-x^2-y^2-z^2$，3分`, score: 3},
        {text: String.raw`化为 $x^2+y^2+z^2=0$ 并得出 $x=y=z=0$，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-2-q4',
      point: ['第1章 行列式', '按最后一行展开与递推公式'],
      type: 'calc',
      score: 7,
      q: String.raw`1.4　计算 $n$ 阶行列式
$$D_n=\begin{vmatrix}a_0&-1&&&\\b_1&a_1&-1&&\\&\vdots&&\ddots&\\&&&a_{n-2}&-1\\b_{n-1}&&&a_{n-1}\end{vmatrix}\quad(\text{未标明元素均为零}).$$`,
      ans: String.raw`按最后一行展开。$(n,1)$ 元 $b_{n-1}$ 的代数余子式为 $(-1)^{n+1}$ 乘以划去第 $n$ 行第 $1$ 列后所得上三角行列式，该上三角行列式对角线上有 $n-1$ 个 $-1$，值为 $(-1)^{n-1}$，所以这一项为 $b_{n-1}$。
$(n,n)$ 元 $a_{n-1}$ 的代数余子式为 $(-1)^{n+n}D_{n-1}=D_{n-1}$，所以
$$D_n=a_{n-1}D_{n-1}+b_{n-1}.$$
反复使用此递推式，并注意 $D_1=a_0$：
$$D_n=a_{n-1}(a_{n-2}D_{n-2}+b_{n-2})+b_{n-1}=\cdots=a_0a_1\cdots a_{n-1}+b_1a_2\cdots a_{n-1}+\cdots+b_{n-2}a_{n-1}+b_{n-1}.$$`,
      exp: String.raw`按最后一行展开得到递推关系 $D_n=a_{n-1}D_{n-1}+b_{n-1}$，再逐项展开。`,
      rubric: [
        {text: String.raw`按最后一行展开，说明 $b_{n-1}$ 的代数余子式值为 $1$，2分`, score: 2},
        {text: String.raw`得到递推关系 $D_n=a_{n-1}D_{n-1}+b_{n-1}$，2分`, score: 2},
        {text: String.raw`由 $D_1=a_0$ 逐次展开得到最终结果，3分`, score: 3}
      ]
    },
    {
      id: 'ch1-2-q5',
      point: ['第1章 行列式', '加边法计算n阶行列式'],
      type: 'calc',
      score: 7,
      q: String.raw`1.5　计算 $n$ 阶行列式
$$D_n=\begin{vmatrix}1+a_1^2&a_1a_2&\cdots&a_1a_n\\a_2a_1&1+a_2^2&\cdots&a_2a_n\\\vdots&\vdots&&\vdots\\a_na_1&a_na_2&\cdots&1+a_n^2\end{vmatrix}.$$`,
      ans: String.raw`作 $r_i-\dfrac{a_i}{a_1}r_1\ (i=2,\cdots,n)$。第 $i$ 行第 $j$ 列元素变为
$$\delta_{ij}+a_ia_j-\frac{a_i}{a_1}(a_1a_j)=\delta_{ij}-\frac{a_i}{a_1}\delta_{1j},$$
所以第 $i$ 行成为 $\left(-\dfrac{a_i}{a_1},0,\cdots,1,\cdots,0\right)$（$1$ 在第 $i$ 列），第 $1$ 行不变。
再作 $c_1+\displaystyle\sum_{j=2}^{n}\frac{a_j}{a_1}c_j$：第 $i$ 行（$i\ge2$）第 $1$ 列元素变为 $-\dfrac{a_i}{a_1}+\dfrac{a_i}{a_1}\cdot1=0$；第 $1$ 行第 $1$ 列元素变为
$$1+a_1^2+\sum_{j=2}^{n}\frac{a_j}{a_1}\cdot a_1a_j=1+\sum_{j=1}^{n}a_j^2.$$
此时行列式等于对角线元素 $1+\sum a_j^2$ 与后面 $n-1$ 个单位 $1$ 的乘积，所以
$$D_n=1+\sum_{i=1}^{n}a_i^2.$$`,
      exp: String.raw`第 $i$ 行减去第 $1$ 行的 $a_i/a_1$ 倍，把右下角化为单位阵；再作列变换把第 $1$ 列下方消为零。`,
      rubric: [
        {text: String.raw`作行变换 $r_i-\dfrac{a_i}{a_1}r_1$ 并正确写出第 $i$ 行，3分`, score: 3},
        {text: String.raw`作列变换把第 $1$ 列下方消为零，并算出 $(1,1)$ 元为 $1+\sum a_i^2$，2分`, score: 2},
        {text: String.raw`得出 $D_n=1+\sum a_i^2$，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-2-q6',
      point: ['第1章 行列式', '行列式定义与最高次项'],
      type: 'calc',
      score: 6,
      q: String.raw`1.6　已知多项式
$$f(x)=\begin{vmatrix}x+1&2&x-3&2\\1&2x+2&7&5\\3x+1&3&3x+3&8\\1&8&0&4x+4\end{vmatrix},$$
求 $f(x)$ 的最高次项。`,
      ans: String.raw`把每行写成“一次项系数行 $\times x$ + 常数行”：
$$L_1=(1,0,1,0),\ L_2=(0,2,0,0),\ L_3=(3,0,3,0),\ L_4=(0,0,0,4),$$
$$C_1=(1,2,-3,2),\ C_2=(1,2,7,5),\ C_3=(1,3,3,8),\ C_4=(1,8,0,4).$$
行列式对每一行都是线性的，所以 $f(x)$ 是 $x$ 的多项式，次数不超过 $4$。
$x^4$ 的系数为 $\det(L_1,L_2,L_3,L_4)$，由于 $L_1=(1,0,1,0)$ 与 $L_3=3(1,0,1,0)$ 成比例，该行列式为 $0$，故四次项为 $0$。
$x^3$ 的系数等于把其中一行换成常数行、其余三行取 $L_i$ 所得四个行列式之和。其中把 $L_2$ 换成 $C_2$ 时，第 $1,3$ 行仍成比例，行列式为 $0$；把 $L_4$ 换成 $C_4$ 时同理为 $0$。另两个为
$$\det(C_1,L_2,L_3,L_4)=4\begin{vmatrix}1&2&-3\\0&2&0\\3&0&3\end{vmatrix}=4\times24=96,$$
$$\det(L_1,L_2,C_3,L_4)=4\begin{vmatrix}1&0&1\\0&2&0\\1&3&3\end{vmatrix}=4\times4=16.$$
所以 $x^3$ 的系数为 $96+16=112$，$f(x)$ 的最高次项为 $112x^3$。`,
      exp: String.raw`把每行按“最高次项”和“常数项”拆开，利用行列式对行的线性性质分别求 $x^4$、$x^3$ 的系数。`,
      rubric: [
        {text: String.raw`写出各行的最高次项行 $L_i$ 与常数行 $C_i$，1分`, score: 1},
        {text: String.raw`说明 $x^4$ 系数为 $0$（第 $1,3$ 行成比例），1分`, score: 1},
        {text: String.raw`写出 $x^3$ 系数是四个行列式之和，并指出其中两个为 $0$，2分`, score: 2},
        {text: String.raw`算出 $96$ 与 $16$，得到最高次项 $112x^3$，2分`, score: 2}
      ]
    }
  ]
};
