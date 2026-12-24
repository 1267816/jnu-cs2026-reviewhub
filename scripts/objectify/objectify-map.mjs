/* 由教材课后习题就地改造成的客观题映射（保留原id、考点与思路提示）。 */
export default {
  gs: {
    'ch1-2-q2': {
      type: 'tf', score: 2,
      q: String.raw`判断：无界数列一定发散。`, ans: true
    },
    'ch1-4-q1': {
      type: 'tf', score: 2,
      q: String.raw`判断：两个无穷小的商一定是无穷小。`, ans: false
    },
    'ch1-4-q6': {
      type: 'tf', score: 2,
      q: String.raw`判断：函数 $y=x\cos x$ 在 $(-\infty,+\infty)$ 内是无界函数。`, ans: true
    },
    'ch1-7-q1': {
      type: 'choice', score: 2,
      q: String.raw`当 $x\to0$ 时，$2x-x^2$ 与 $x^2-x^3$ 相比，哪一个是高阶无穷小？`,
      opts: [String.raw`$2x-x^2$`, String.raw`$x^2-x^3$`, String.raw`两者同阶但非等价`, String.raw`两者等价`],
      ans: 'B'
    },
    'ch1-7-q3': {
      type: 'choice', score: 2,
      q: String.raw`当 $x\to1$ 时，$1-x$ 与 $1-x^3$ 的关系是（　）。`,
      opts: [String.raw`同阶且等价`, String.raw`同阶但不等价`, String.raw`等价但不同阶`, String.raw`既不同阶也不等价`],
      ans: 'B'
    },
    'ch2-1-q10': {
      type: 'fill', score: 2,
      q: String.raw`已知物体的运动规律为 $s=t^3$ m，则物体在 $t=2$ s 时的速度为______m/s。`,
      ans: String.raw`$12$`
    },
    'ch2-1-q14': {
      type: 'fill', score: 2,
      q: String.raw`曲线 $y=\mathrm{e}^x$ 在点 $(0,1)$ 处的切线方程为______。`,
      ans: String.raw`$x-y+1=0$`
    },
    'ch2-1-q15': {
      type: 'fill', score: 2,
      q: String.raw`在抛物线 $y=x^2$ 上，切线平行于过 $x_1=1$ 与 $x_2=3$ 两点割线的点为______。`,
      ans: String.raw`$(2,4)$`
    },
    'ch2-3-q2': {
      type: 'fill', score: 2,
      q: String.raw`设 $f(x)=(x+10)^6$，则 $f'''(2)=$______。`,
      ans: String.raw`$207360$`
    },
    'ch2-6-q2': {
      type: 'fill', score: 2,
      q: String.raw`设 $f(x)=x(x+1)(x+2)\cdots(x+n)$（$n\geqslant2$），则 $f'(0)=$______。`,
      ans: String.raw`$n!$`
    },
    'ch2-6-q17': {
      type: 'fill', score: 2,
      q: String.raw`利用函数的微分代替函数的增量，$\sqrt[3]{1.02}\approx$______。`,
      ans: String.raw`$1.007$`
    },
    'ch3-4-q1': {
      type: 'choice', score: 2,
      q: String.raw`函数 $f(x)=\arctan x-x$ 在 $(-\infty,+\infty)$ 内的单调性是（　）。`,
      opts: [String.raw`单调增加`, String.raw`单调减少`, String.raw`先增后减`, String.raw`先减后增`],
      ans: 'B'
    },
    'ch3-4-q2': {
      type: 'choice', score: 2,
      q: String.raw`函数 $f(x)=x+\cos x$ 在 $(-\infty,+\infty)$ 内的单调性是（　）。`,
      opts: [String.raw`单调增加`, String.raw`单调减少`, String.raw`先增后减`, String.raw`先减后增`],
      ans: 'A'
    },
    'ch3-4-q7': {
      type: 'tf', score: 2,
      q: String.raw`判断：单调函数的导函数必为单调函数。`, ans: false
    },
    'ch3-5-q7': {
      type: 'fill', score: 2,
      q: String.raw`函数 $y=2x^3-6x^2-18x-7\ (1\leqslant x\leqslant4)$ 在 $[1,4]$ 上的最大值为______。`,
      ans: String.raw`$-29$`
    },
    'ch3-5-q18': {
      type: 'fill', score: 2,
      q: String.raw`制作一个背包的成本为 $40$ 元，售出价为 $x$ 元时售出数 $n=\dfrac{a}{x-40}+b(80-x)$（$a,b>0$），带来最大利润的售出价为______元。`,
      ans: String.raw`$60$`
    },
    'ch3-9-q4': {
      type: 'fill', score: 2,
      q: String.raw`设 $\lim\limits_{x\to\infty}f'(x)=k$，则 $\lim\limits_{x\to\infty}[f(x+a)-f(x)]=$______。`,
      ans: String.raw`$ka$`
    },
    'ch5-2-q2': {
      type: 'fill', score: 2,
      q: String.raw`由 $x=\displaystyle\int_0^t\sin u\mathrm{d}u,\ y=\int_0^t\cos u\mathrm{d}u$ 所确定的函数对 $x$ 的导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=$______。`,
      ans: String.raw`$\cot t$`
    },
    'ch5-2-q3': {
      type: 'fill', score: 2,
      q: String.raw`由 $\displaystyle\int_0^y \mathrm{e}^t\mathrm{d}t+\int_0^x\cos t\mathrm{d}t=0$ 所确定的隐函数对 $x$ 的导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=$______。`,
      ans: String.raw`$-\mathrm{e}^{-y}\cos x$`
    },
    'ch5-2-q4': {
      type: 'fill', score: 2,
      q: String.raw`函数 $I(x)=\displaystyle\int_0^x t\mathrm{e}^{-t^2}\mathrm{d}t$ 的极值点 $x=$______。`,
      ans: String.raw`$0$`
    },
    'ch5-2-q15': {
      type: 'fill', score: 2,
      q: String.raw`设 $F(x)=\displaystyle\int_0^x\dfrac{\sin t}{t}\mathrm{d}t$，则 $F'(0)=$______。`,
      ans: String.raw`$1$`
    },
    'ch5-4-q4': {
      type: 'fill', score: 2,
      q: String.raw`计算反常积分 $\displaystyle\int_0^1\ln x\mathrm{d}x=$______。`,
      ans: String.raw`$-1$`
    },
    'ch6-1-q20': {
      type: 'fill', score: 2,
      q: String.raw`曲线 $y=\sin x\ (0\leqslant x\leqslant\pi)$ 与 $x$ 轴所围图形绕 $y$ 轴旋转所得旋转体的体积为______。`,
      ans: String.raw`$2\pi^2$`
    },
    'ch6-1-q25': {
      type: 'fill', score: 2,
      q: String.raw`星形线 $x=a\cos^3 t,\ y=a\sin^3 t$ 的全长为______。`,
      ans: String.raw`$6a$`
    },
    'ch6-1-q28': {
      type: 'fill', score: 2,
      q: String.raw`对数螺线 $\rho=\mathrm{e}^{a\theta}$ 相应于 $0\leqslant\theta\leqslant\varphi$ 的一段弧长为______。`,
      ans: String.raw`$\dfrac{\sqrt{1+a^2}}{a}\left(\mathrm{e}^{a\varphi}-1\right)$`
    },
    'ch6-1-q30': {
      type: 'fill', score: 2,
      q: String.raw`心形线 $\rho=a(1+\cos\theta)$ 的全长为______。`,
      ans: String.raw`$8a$`
    },
    'ch6-2-q1': {
      type: 'fill', score: 2,
      q: String.raw`弹簧在拉伸过程中需要的力 $F=ks$（$k$ 为比例常数），将弹簧由原长拉伸 $6\ \mathrm{cm}$ 所作的功为______$\ \mathrm{J}$。`,
      ans: String.raw`$0.18k$`
    },
    'ch6-3-q3': {
      type: 'fill', score: 2,
      q: String.raw`一金属棒长 $3\ \mathrm{m}$，离左端 $x\ \mathrm{m}$ 处线密度 $\rho(x)=\dfrac{1}{\sqrt{x+1}}\ \mathrm{kg/m}$，$[0,x]$ 一段质量为全棒一半时 $x=$______。`,
      ans: String.raw`$\dfrac{5}{4}$`
    },
    'ch6-3-q8': {
      type: 'fill', score: 2,
      q: String.raw`由曲线 $y=x^{\frac32}$、直线 $x=4$ 及 $x$ 轴所围图形绕 $y$ 轴旋转而成的旋转体体积为______。`,
      ans: String.raw`$\dfrac{512}{7}\pi$`
    },
    'ch7-1-q6': {
      type: 'fill', score: 2,
      q: String.raw`某种气体的压强 $p$ 对温度 $T$ 的变化率与压强成正比、与温度的平方成反比（比例系数 $k$），用微分方程表示为______。`,
      ans: String.raw`$\dfrac{\mathrm{d}p}{\mathrm{d}T}=k\dfrac{p}{T^2}$`
    },
    'ch1-1-q8': {
      type: 'tf', score: 2,
      q: String.raw`判断：函数 $y=x\cos x$ 是周期函数。`, ans: false
    },
    'ch2-6-q1': {
      type: 'choice', score: 2,
      q: String.raw`$f(x)$ 在点 $x_0$ 可导是 $f(x)$ 在点 $x_0$ 连续的（　）。`,
      opts: [String.raw`充分而不必要条件`, String.raw`必要而不充分条件`, String.raw`充分必要条件`, String.raw`既不充分也不必要条件`],
      ans: 'A'
    },
    'ch3-7-q3': {
      type: 'fill', score: 2,
      q: String.raw`抛物线 $y=x^2-4x+3$ 在其顶点处的曲率为______。`,
      ans: String.raw`$2$`
    },
    'ch5-3-q2': {
      type: 'tf', score: 2,
      q: String.raw`判断：设 $f(x)$ 在 $[a,b]$ 上连续，则 $\displaystyle\int_a^b f(x)\mathrm{d}x=\int_a^b f(a+b-x)\mathrm{d}x$。`, ans: true
    },
    'ch1-z-q1': {
      type: 'choice', score: 2,
      q: String.raw`数列 $\{x_n\}$ 有界是数列 $\{x_n\}$ 收敛的（　）。`,
      opts: [String.raw`充分而不必要条件`, String.raw`必要而不充分条件`, String.raw`充分必要条件`, String.raw`既不充分也不必要条件`],
      ans: 'B'
    },
    'ch1-2-q1': {
      type: 'choice', score: 2,
      q: String.raw`下列数列中发散的是（　）。`,
      opts: [String.raw`$\left\{\dfrac{1}{2^n}\right\}$`, String.raw`$\left\{(-1)^n\dfrac{1}{n}\right\}$`, String.raw`$\{n(-1)^n\}$`, String.raw`$\left\{2+\dfrac{1}{n^2}\right\}$`],
      ans: 'C'
    },
    'ch1-4-q8': {
      type: 'choice', score: 2,
      q: String.raw`函数 $f(x)=\dfrac{4}{2-x^2}$ 的图形的铅直渐近线是（　）。`,
      opts: [String.raw`$x=\pm\sqrt{2}$`, String.raw`$x=\sqrt{2}$`, String.raw`$x=0$`, String.raw`无铅直渐近线`],
      ans: 'A'
    },
    'ch3-7-q1': {
      type: 'choice', score: 2,
      q: String.raw`椭圆 $4x^2+y^2=4$ 在点 $(0,2)$ 处的曲率为（　）。`,
      opts: [String.raw`$2$`, String.raw`$1$`, String.raw`$\dfrac{1}{2}$`, String.raw`$4$`],
      ans: 'A'
    },
    'ch6-1-q18': {
      type: 'choice', score: 2,
      q: String.raw`底面是半径为 $R$ 的圆，垂直于底面上一条固定直径的所有截面都是等边三角形的立体体积为（　）。`,
      opts: [String.raw`$\dfrac{4\sqrt{3}}{3}R^3$`, String.raw`$\dfrac{2\sqrt{3}}{3}R^3$`, String.raw`$\dfrac{4}{3}\pi R^3$`, String.raw`$\sqrt{3}R^3$`],
      ans: 'A'
    }
  },
  xd: {
    'ch1-1-q1': {
      type: 'fill', score: 2,
      q: String.raw`利用对角线法则计算三阶行列式 $\begin{vmatrix}2&0&1\\1&-4&-1\\-1&8&3\end{vmatrix}=$______。`,
      ans: String.raw`$-4$`
    },
    'ch1-1-q2': {
      type: 'fill', score: 2,
      q: String.raw`排列 $4\ 1\ 3\ 2$ 的逆序数为______。`,
      ans: String.raw`$4$`
    },
    'ch1-1-q7': {
      type: 'choice', score: 2,
      q: String.raw`设 $n$ 阶行列式 $D=\det(a_{ij})$，将其行序与列序同时颠倒得到 $D_3$，则 $D_3$ 与 $D$ 的关系是（　）。`,
      opts: [String.raw`$D_3=D$`, String.raw`$D_3=-D$`, String.raw`$D_3=(-1)^{\frac{n(n-1)}{2}}D$`, String.raw`$D_3=(-1)^{n}D$`],
      ans: 'A'
    },
    'ch1-1-q9': {
      type: 'fill', score: 2,
      q: String.raw`设 $D=\begin{vmatrix}3&1&-1&2\\-5&1&3&-4\\2&0&1&-1\\1&-5&3&-3\end{vmatrix}$，其 $(i,j)$ 元的代数余子式记作 $A_{ij}$，则 $A_{31}+3A_{32}-2A_{33}+2A_{34}=$______。`,
      ans: String.raw`$24$`
    },
    'ch1-2-q1': {
      type: 'fill', score: 2,
      q: String.raw`计算行列式 $\begin{vmatrix}1823&823&23&3\\1549&549&49&9\\1667&667&67&7\\1986&986&86&6\end{vmatrix}=$______。`,
      ans: String.raw`$-4\times10^{7}$`
    },
    'ch1-2-q2': {
      type: 'fill', score: 2,
      q: String.raw`计算四阶行列式 $\begin{vmatrix}1+a&1&1&1\\1&1-a&1&1\\1&1&1+b&1\\1&1&1&1-b\end{vmatrix}=$______。`,
      ans: String.raw`$a^2b^2$`
    },
    'ch1-2-q3': {
      type: 'fill', score: 2,
      q: String.raw`满足方程 $\begin{vmatrix}1&x&y&z\\x&1&0&0\\y&0&1&0\\z&0&0&1\end{vmatrix}=1$ 的实数解为______。`,
      ans: String.raw`$x=y=z=0$`
    },
    'ch2-1-q1': {
      type: 'fill', score: 2,
      q: String.raw`计算乘积 $(1,2,3)\begin{pmatrix}3\\2\\1\end{pmatrix}=$______。`,
      ans: String.raw`$10$`
    },
    'ch2-1-q4': {
      type: 'choice', score: 2,
      q: String.raw`设 $A=\begin{pmatrix}1&2\\1&3\end{pmatrix}$，$B=\begin{pmatrix}1&0\\1&2\end{pmatrix}$，下列等式成立的是（　）。`,
      opts: [String.raw`$AB=BA$`, String.raw`$(A+B)^2=A^2+2AB+B^2$`, String.raw`$(A+B)(A-B)=A^2-B^2$`, String.raw`以上都不成立`],
      ans: 'D'
    },
    'ch2-1-q8': {
      type: 'tf', score: 2,
      q: String.raw`判断：设 $A,B$ 都是 $n$ 阶对称矩阵，则 $AB$ 是对称矩阵的充分必要条件是 $AB=BA$。`, ans: true
    },
    'ch2-1-q16': {
      type: 'fill', score: 2,
      q: String.raw`设 $A$ 为 $3$ 阶矩阵，$|A|=\dfrac{1}{2}$，则 $|(2A)^{-1}-5A^*|=$______。`,
      ans: String.raw`$-16$`
    },
    'ch2-1-q23': {
      type: 'tf', score: 2,
      q: String.raw`判断：若矩阵 $A$ 可逆，则 $(A^*)^{-1}=(A^{-1})^*$。`, ans: true
    },
    'ch2-1-q24': {
      type: 'tf', score: 2,
      q: String.raw`判断：对 $n$ 阶矩阵 $A$ 的伴随矩阵 $A^*$，恒有 $|A^*|=|A|^{n-1}$。`, ans: true
    },
    'ch2-1-q25': {
      type: 'fill', score: 2,
      q: String.raw`计算 $\begin{pmatrix}1&2&1&0\\0&1&0&1\\0&0&2&1\\0&0&0&3\end{pmatrix}\begin{pmatrix}1&0&3&1\\0&1&2&-1\\0&0&-2&3\\0&0&0&-3\end{pmatrix}=$______。`,
      ans: String.raw`$\begin{pmatrix}1&2&5&2\\0&1&2&-4\\0&0&-4&3\\0&0&0&-9\end{pmatrix}$`
    },
    'ch2-1-q26': {
      type: 'fill', score: 2,
      q: String.raw`设 $A=\begin{pmatrix}3&4&0&0\\4&-3&0&0\\0&0&2&0\\0&0&2&2\end{pmatrix}$，则 $|A^8|=$______。`,
      ans: String.raw`$10^{16}$`
    },
    'ch3-1-q5': {
      type: 'fill', score: 2,
      q: String.raw`用初等行变换解线性方程组 $\begin{cases}x_1+x_2+x_3=2,\\x_1+2x_2+4x_3=3,\\x_1+3x_2+9x_3=5,\end{cases}$ 其解为______。`,
      ans: String.raw`$x_1=2,\ x_2=-\dfrac{1}{2},\ x_3=\dfrac{1}{2}$`
    },
    'ch3-1-q8': {
      type: 'fill', score: 2,
      q: String.raw`从矩阵 $\boldsymbol{A}$ 中划去一行得到矩阵 $\boldsymbol{B}$，则二者秩的关系为______。`,
      ans: String.raw`$R(\boldsymbol{A})-1\leqslant R(\boldsymbol{B})\leqslant R(\boldsymbol{A})$`
    },
    'ch3-1-q11': {
      type: 'tf', score: 2,
      q: String.raw`判断：同型矩阵 $\boldsymbol{A},\boldsymbol{B}$ 等价的充分必要条件是 $R(\boldsymbol{A})=R(\boldsymbol{B})$。`, ans: true
    },
    'ch3-1-q12': {
      type: 'choice', score: 2,
      q: String.raw`设 $\boldsymbol{A}=\begin{pmatrix}1&-2&3k\\-1&2k&-3\\k&-2&3\end{pmatrix}$，使 $R(\boldsymbol{A})=1$ 的 $k$ 值为（　）。`,
      opts: [String.raw`$1$`, String.raw`$-2$`, String.raw`$0$`, String.raw`$3$`],
      ans: 'A'
    },
    'ch3-1-q20': {
      type: 'tf', score: 2,
      q: String.raw`判断：$R(\boldsymbol{A})=1$ 的充分必要条件是存在非零列向量 $\boldsymbol{a}$ 与非零行向量 $\boldsymbol{b}^{\mathrm{T}}$，使 $\boldsymbol{A}=\boldsymbol{ab}^{\mathrm{T}}$。`, ans: true
    },
    'ch3-1-q22': {
      type: 'tf', score: 2,
      q: String.raw`判断：设 $\boldsymbol{A}$ 为 $m\times n$ 矩阵，方程 $\boldsymbol{AX}=\boldsymbol{E}_m$ 有解的充分必要条件是 $R(\boldsymbol{A})=m$。`, ans: true
    },
    'ch4-1-q4': {
      type: 'choice', score: 2,
      q: String.raw`使向量组 $\boldsymbol{a}_1=(a,1,1)^{\mathrm{T}},\ \boldsymbol{a}_2=(1,a,-1)^{\mathrm{T}},\ \boldsymbol{a}_3=(1,-1,a)^{\mathrm{T}}$ 线性相关的 $a$ 为（　）。`,
      opts: [String.raw`$a=-1$`, String.raw`$a=2$`, String.raw`$a=-1$ 或 $a=2$`, String.raw`$a=1$`],
      ans: 'C'
    },
    'ch4-1-q7': {
      type: 'tf', score: 2,
      q: String.raw`判断：若 $\boldsymbol{a}_1,\boldsymbol{a}_2$ 线性相关，$\boldsymbol{b}_1,\boldsymbol{b}_2$ 也线性相关，则 $\boldsymbol{a}_1+\boldsymbol{b}_1,\boldsymbol{a}_2+\boldsymbol{b}_2$ 必线性相关。`, ans: false
    },
    'ch4-1-q9': {
      type: 'tf', score: 2,
      q: String.raw`判断：设 $\boldsymbol{b}_1=\boldsymbol{a}_1+\boldsymbol{a}_2,\ \boldsymbol{b}_2=\boldsymbol{a}_2+\boldsymbol{a}_3,\ \boldsymbol{b}_3=\boldsymbol{a}_3+\boldsymbol{a}_4,\ \boldsymbol{b}_4=\boldsymbol{a}_4+\boldsymbol{a}_1$，则 $\boldsymbol{b}_1,\boldsymbol{b}_2,\boldsymbol{b}_3,\boldsymbol{b}_4$ 恒线性相关。`, ans: true
    },
    'ch4-1-q10': {
      type: 'tf', score: 2,
      q: String.raw`判断：若 $\boldsymbol{a}_1,\boldsymbol{a}_2,\cdots,\boldsymbol{a}_r$ 线性无关，$\boldsymbol{b}_i=\boldsymbol{a}_1+\cdots+\boldsymbol{a}_i$，则 $\boldsymbol{b}_1,\boldsymbol{b}_2,\cdots,\boldsymbol{b}_r$ 也线性无关。`, ans: true
    },
    'ch4-1-q11': {
      type: 'tf', score: 2,
      q: String.raw`判断：若 $\boldsymbol{a}_1,\boldsymbol{a}_2,\boldsymbol{a}_3$ 线性无关，$\boldsymbol{b}_1=\boldsymbol{a}_1-\boldsymbol{a}_2,\ \boldsymbol{b}_2=2\boldsymbol{a}_2+\boldsymbol{a}_3,\ \boldsymbol{b}_3=\boldsymbol{a}_1+\boldsymbol{a}_2+\boldsymbol{a}_3$，则 $\boldsymbol{b}_1,\boldsymbol{b}_2,\boldsymbol{b}_3$ 线性相关。`, ans: true
    },
    'ch4-1-q15': {
      type: 'fill', score: 2,
      q: String.raw`设向量组 $\boldsymbol{a}_1=(a,3,1)^{\mathrm{T}},\ \boldsymbol{a}_2=(2,b,3)^{\mathrm{T}},\ \boldsymbol{a}_3=(1,2,1)^{\mathrm{T}},\ \boldsymbol{a}_4=(2,3,1)^{\mathrm{T}}$ 的秩为 $2$，则 $a,b$ 满足______。`,
      ans: String.raw`$a=2$ 且 $b=5$`
    },
    'ch4-1-q25': {
      type: 'tf', score: 2,
      q: String.raw`判断：若 $n$ 阶矩阵 $\boldsymbol{A}$ 满足 $\boldsymbol{A}^2=\boldsymbol{A}$，则 $R(\boldsymbol{A})+R(\boldsymbol{A}-\boldsymbol{E})=n$。`, ans: true
    },
    'ch5-1-q3': {
      type: 'tf', score: 2,
      q: String.raw`判断：矩阵 $\begin{pmatrix}1&-\dfrac{1}{2}&\dfrac{1}{3}\\-\dfrac{1}{2}&1&\dfrac{1}{2}\\\dfrac{1}{3}&\dfrac{1}{2}&-1\end{pmatrix}$ 是正交矩阵。`, ans: false
    },
    'ch5-1-q7': {
      type: 'tf', score: 2,
      q: String.raw`判断：设 $A$ 为 $n$ 阶矩阵，则 $A^{\mathrm{T}}$ 与 $A$ 的特征值相同。`, ans: true
    },
    'ch5-1-q9': {
      type: 'tf', score: 2,
      q: String.raw`判断：若矩阵 $A$ 满足 $A^2-3A+2E=O$，则 $A$ 的特征值只能取 $1$ 或 $2$。`, ans: true
    },
    'ch5-1-q10': {
      type: 'tf', score: 2,
      q: String.raw`判断：若 $A$ 为正交矩阵且 $|A|=-1$，则 $\lambda=-1$ 是 $A$ 的特征值。`, ans: true
    },
    'ch5-1-q12': {
      type: 'fill', score: 2,
      q: String.raw`已知 $3$ 阶矩阵 $A$ 的特征值为 $1,2,3$，则 $|A^*-5A^2+7A|=$______。`,
      ans: String.raw`$18$`
    },
    'ch5-1-q13': {
      type: 'fill', score: 2,
      q: String.raw`已知 $3$ 阶矩阵 $A$ 的特征值为 $1,2,-3$，则 $|A^*+3A+2E|=$______。`,
      ans: String.raw`$25$`
    },
    'ch5-1-q14': {
      type: 'tf', score: 2,
      q: String.raw`判断：设 $A,B$ 都是 $n$ 阶矩阵且 $A$ 可逆，则 $AB$ 与 $BA$ 相似。`, ans: true
    },
    'ch5-1-q15': {
      type: 'choice', score: 2,
      q: String.raw`设矩阵 $A=\begin{pmatrix}2&0&1\\3&1&x\\4&0&5\end{pmatrix}$ 可相似对角化，则 $x=$（　）。`,
      opts: [String.raw`$3$`, String.raw`$-3$`, String.raw`$0$`, String.raw`$4$`],
      ans: 'A'
    },
    'ch5-1-q24': {
      type: 'fill', score: 2,
      q: String.raw`设 $\boldsymbol{a}\neq\boldsymbol{0}$，$A=\boldsymbol{aa}^{\mathrm{T}}$，则 $A$ 的非零特征值为______。`,
      ans: String.raw`$\boldsymbol{a}^{\mathrm{T}}\boldsymbol{a}$`
    },
    'ch5-1-q30': {
      type: 'tf', score: 2,
      q: String.raw`判断：二次型 $f=\boldsymbol{x}^{\mathrm{T}}A\boldsymbol{x}$ 在 $\|\boldsymbol{x}\|=1$ 时的最大值为矩阵 $A$ 的最大特征值。`, ans: true
    },
    'ch5-1-q32': {
      type: 'choice', score: 2,
      q: String.raw`设 $f=x_1^2+x_2^2+5x_3^2+2ax_1x_2-2x_1x_3+4x_2x_3$ 为正定二次型，则 $a$ 的取值范围是（　）。`,
      opts: [String.raw`$-\dfrac{4}{5}<a<0$`, String.raw`$0<a<\dfrac{4}{5}$`, String.raw`$-1<a<1$`, String.raw`$a>0$`],
      ans: 'A'
    },
    'ch5-1-q34': {
      type: 'tf', score: 2,
      q: String.raw`判断：对称矩阵 $A$ 为正定的充分必要条件是存在可逆矩阵 $U$ 使 $A=U^{\mathrm{T}}U$。`, ans: true
    },
    'ch6-1-q2': {
      type: 'tf', score: 2,
      q: String.raw`判断：与向量 $(0,0,1)^{\mathrm{T}}$ 不平行的全体 $3$ 维数组向量，对于数组向量的加法和数乘运算不构成线性空间。`, ans: true
    },
    'ch6-1-q4': {
      type: 'fill', score: 2,
      q: String.raw`在 $\mathbb{R}^{3}$ 中，向量 $\boldsymbol{\alpha}=(7,3,1)^{\mathrm{T}}$ 在基 $\boldsymbol{\alpha}_1=(1,3,5)^{\mathrm{T}},\ \boldsymbol{\alpha}_2=(6,3,2)^{\mathrm{T}},\ \boldsymbol{\alpha}_3=(3,1,0)^{\mathrm{T}}$ 中的坐标为______。`,
      ans: String.raw`$(1,-2,6)^{\mathrm{T}}$`
    },
    'ch1-1-q4': {
      type: 'choice', score: 2,
      q: String.raw`计算四阶行列式 $\begin{vmatrix}4&1&2&4\\1&2&0&2\\10&5&2&0\\0&1&1&7\end{vmatrix}=$（　）。`,
      opts: [String.raw`$0$`, String.raw`$1$`, String.raw`$-1$`, String.raw`$2$`],
      ans: 'A'
    },
    'ch2-1-q9': {
      type: 'choice', score: 2,
      q: String.raw`矩阵 $\begin{pmatrix}1&2\\2&5\end{pmatrix}$ 的逆矩阵为（　）。`,
      opts: [String.raw`$\begin{pmatrix}5&-2\\-2&1\end{pmatrix}$`, String.raw`$\begin{pmatrix}5&2\\2&1\end{pmatrix}$`, String.raw`$\begin{pmatrix}1&-2\\-2&5\end{pmatrix}$`, String.raw`$\begin{pmatrix}-5&2\\2&-1\end{pmatrix}$`],
      ans: 'A'
    },
    'ch3-1-q10': {
      type: 'choice', score: 2,
      q: String.raw`矩阵 $\begin{pmatrix}3&1&0&2\\1&-1&2&-1\\1&3&-4&4\end{pmatrix}$ 的秩为（　）。`,
      opts: [String.raw`$2$`, String.raw`$1$`, String.raw`$3$`, String.raw`$0$`],
      ans: 'A'
    },
    'ch4-1-q3': {
      type: 'choice', score: 2,
      q: String.raw`向量组 $\begin{pmatrix}-1\\3\\1\end{pmatrix},\ \begin{pmatrix}2\\1\\0\end{pmatrix},\ \begin{pmatrix}1\\4\\1\end{pmatrix}$ 的线性相关性为（　）。`,
      opts: [String.raw`线性相关`, String.raw`线性无关`, String.raw`仅前两个向量线性相关`, String.raw`无法判定`],
      ans: 'A'
    },
    'ch5-1-q33': {
      type: 'choice', score: 2,
      q: String.raw`二次型 $f=-2x_1^2-6x_2^2-4x_3^2+2x_1x_2+2x_1x_3$ 是（　）。`,
      opts: [String.raw`负定`, String.raw`正定`, String.raw`不定`, String.raw`半正定`],
      ans: 'A'
    },
    'ch5-1-q16': {
      type: 'tf', score: 2,
      q: String.raw`判断：已知 $\boldsymbol{p}=(1,1,-1)^{\mathrm{T}}$ 是 $A=\begin{pmatrix}2&-1&2\\5&a&3\\-1&b&-2\end{pmatrix}$ 的特征向量，则 $A$ 不能相似于对角阵。`, ans: true
    }
  }
};
