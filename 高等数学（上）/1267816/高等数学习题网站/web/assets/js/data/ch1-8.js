/* 高等数学（上）第1章 习题 1-8 函数的连续性与间断点（8题）。 */
export default {
  id: 'ch1-8',
  name: '习题 1-8 函数的连续性与间断点',
  questions: [
    {
      id: 'ch1-8-q1',
      point: ['第1章 函数与极限', '由图像识别间断点与可去间断点'],
      type: 'calc',
      score: 6,
      fig: 'assets/img/ch1-fig1-11.png',
      q: String.raw`1. 设 $y=f(x)$ 的图形如图 1-11 所示，试指出 $f(x)$ 的全部间断点，并对可去间断点补充或修改函数值的定义，使它成为连续点。`,
      ans: String.raw`由图形可知，$f(x)$ 的全部间断点为 $x=-1,0,1,2$。
$x=0$ 处，左极限为 $-1$，右极限为 $0$，左右极限不等，是跳跃间断点（第一类）。
$x=-1$ 处，$\lim\limits_{x\to-1}f(x)=0$，而 $f(-1)$ 无定义，是可去间断点，补充定义 $f(-1)=0$ 后连续。
$x=1$ 处，$\lim\limits_{x\to1}f(x)=2$，而 $f(1)=1$，是可去间断点，修改定义为 $f(1)=2$ 后连续。
$x=2$ 处，$\lim\limits_{x\to2}f(x)=0$，而 $f(2)$ 无定义，是可去间断点，补充定义 $f(2)=0$ 后连续。`,
      exp: String.raw`可去间断点：极限存在但函数无定义或函数值不等于极限；跳跃间断点：左右极限存在但不相等。`,
      rubric: [
        {text: String.raw`指出全部间断点 $x=-1,0,1,2$，2分`, score: 2},
        {text: String.raw`判断 $x=0$ 为跳跃间断点（左右极限 $-1$ 与 $0$），1分`, score: 1},
        {text: String.raw`判断 $-1,1,2$ 为可去间断点并求出极限值 $0,2,0$，1.5分`, score: 1.5},
        {text: String.raw`给出补充或修改定义：$f(-1)=0$，$f(1)=2$，$f(2)=0$，1.5分`, score: 1.5}
      ]
    },
    {
      id: 'ch1-8-q2',
      point: ['第1章 函数与极限', '分段函数的连续性'],
      type: 'calc',
      score: 6,
      q: String.raw`2. 研究下列函数的连续性，并画出函数的图形：
(1) $f(x)=\begin{cases}x^2,&0\le x\le1,\\2-x,&1<x\le2;\end{cases}$
(2) $f(x)=\begin{cases}x,&-1\le x\le1,\\1,&x<-1\text{ 或 }x>1.\end{cases}$`,
      ans: String.raw`(1) 在 $[0,1)$ 与 $(1,2]$ 内 $f(x)$ 分别与初等函数 $x^2$、$2-x$ 相同，连续。在 $x=1$ 处，
$$\lim_{x\to1^-}f(x)=1,\quad \lim_{x\to1^+}f(x)=1,\quad f(1)=1,$$
左右极限相等且等于函数值，所以在 $x=1$ 处连续。因此 $f(x)$ 在 $[0,2]$ 上连续。图形为：$[0,1]$ 上是抛物线 $y=x^2$ 的一段，$(1,2]$ 上是直线 $y=2-x$ 的一段，两段在 $(1,1)$ 处相接。
(2) 在 $(-\infty,-1)$ 与 $(1,+\infty)$ 内 $f(x)=1$ 连续，在 $[-1,1]$ 内 $f(x)=x$ 连续。在 $x=-1$ 处，
$$\lim_{x\to-1^-}f(x)=1,\quad \lim_{x\to-1^+}f(x)=-1,\quad f(-1)=-1,$$
左右极限不等，$x=-1$ 是跳跃间断点，但 $f$ 在 $x=-1$ 处右连续。在 $x=1$ 处，
$$\lim_{x\to1^-}f(x)=1,\quad \lim_{x\to1^+}f(x)=1,\quad f(1)=1,$$
连续。图形为：$x<-1$ 与 $x>1$ 时是水平线 $y=1$；$[-1,1]$ 上是线段 $y=x$，端点为 $(-1,-1)$ 与 $(1,1)$；在 $x=-1$ 处水平线与线段断开（跳跃），在 $x=1$ 处相接。`,
      exp: String.raw`分段函数在分段点处分别求左右极限，只有左极限、右极限、函数值三者相等才连续；其余区间内是初等函数，直接连续。`,
      rubric: [
        {text: String.raw`(1) 判断在 $[0,1)$、$(1,2]$ 内连续，1分；验证 $x=1$ 处左右极限均为 $1$ 且连续，1分`, score: 2},
        {text: String.raw`(1) 图形正确（两段在 $(1,1)$ 相接），1分`, score: 1},
        {text: String.raw`(2) 判断区间内连续，1分；验证 $x=-1$ 处左右极限不等为跳跃间断点、$x=1$ 处连续，1分`, score: 2},
        {text: String.raw`(2) 图形正确（含 $(-1,-1)$ 实点与水平线），1分`, score: 1}
      ]
    },
    {
      id: 'ch1-8-q3',
      point: ['第1章 函数与极限', '间断点分类与可去间断点补充定义'],
      type: 'calc',
      score: 8,
      q: String.raw`3. 下列函数在指出的点处间断，说明这些间断点属于哪一类。如果是可去间断点，那么补充或改变函数的定义使它连续：
(1) $y=\dfrac{x^2-1}{x^2-3x+2}$，$x=1,x=2$；
(2) $y=\dfrac{x}{\tan x}$，$x=k\pi$，$x=k\pi+\dfrac{\pi}{2}\ (k=0,\pm1,\pm2,\cdots)$；
(3) $y=\cos^2\dfrac{1}{x}$，$x=0$；
(4) $y=\begin{cases}x-1,&x\le1,\\3-x,&x>1,\end{cases}$ $x=1$。`,
      ans: String.raw`(1) $x=1$ 处，$\lim\limits_{x\to1}\dfrac{(x-1)(x+1)}{(x-2)(x-1)}=\lim\limits_{x\to1}\dfrac{x+1}{x-2}=-2$，极限存在但 $f(1)$ 无定义，是可去间断点。补充定义 $f(1)=-2$ 后连续。
$x=2$ 处，分母趋于 $0$ 而分子趋于 $3\ne0$，$\lim\limits_{x\to2}f(x)=\infty$，是第二类间断点（无穷间断点）。
(2) $x=0$ 处，$\lim\limits_{x\to0}\dfrac{x}{\tan x}=\lim\limits_{x\to0}\dfrac{x}{x}=1$，是可去间断点，补充定义 $f(0)=1$ 后连续。
$x=k\pi\ (k=\pm1,\pm2,\cdots)$ 处，$\tan x\to0$ 而 $x\to k\pi\ne0$，$\lim\limits_{x\to k\pi}\dfrac{x}{\tan x}=\infty$，是无穷间断点（第二类）。
$x=k\pi+\dfrac{\pi}{2}\ (k\in\mathbf{Z})$ 处，$\tan x\to\infty$，$\lim\limits_{x\to k\pi+\frac{\pi}{2}}\dfrac{x}{\tan x}=0$，是可去间断点，补充定义 $f\left(k\pi+\dfrac{\pi}{2}\right)=0$ 后连续。
(3) $x=0$ 处，当 $x\to0^+$ 与 $x\to0^-$ 时 $\dfrac{1}{x}\to\pm\infty$，$\cos^2\dfrac{1}{x}$ 在 $0$ 与 $1$ 之间无限次振荡，极限不存在，是第二类间断点（振荡间断点）。
(4) 左极限 $\lim\limits_{x\to1^-}(x-1)=0$，右极限 $\lim\limits_{x\to1^+}(3-x)=2$，左右极限存在但不相等，是跳跃间断点（第一类）。`,
      exp: String.raw`先求该点处的左右极限：极限存在但函数无定义或值不等则为可去；左右极限存在不等为跳跃；极限为无穷或振荡为第二类。`,
      rubric: [
        {text: String.raw`(1) $x=1$ 为可去间断点并补充 $f(1)=-2$，1.5分；$x=2$ 为无穷间断点，0.5分`, score: 2},
        {text: String.raw`(2) $x=0$ 为可去并补充 $f(0)=1$，1分；$x=k\pi\ (k\ne0)$ 为无穷间断点，1分；$x=k\pi+\dfrac{\pi}{2}$ 为可去并补充 $f=0$，1分`, score: 3},
        {text: String.raw`(3) 判断为第二类（振荡）间断点，1.5分`, score: 1.5},
        {text: String.raw`(4) 求出左右极限 $0$ 与 $2$ 并判断为跳跃间断点，1.5分`, score: 1.5}
      ]
    },
    {
      id: 'ch1-8-q4',
      point: ['第1章 函数与极限', '含极限的分段函数连续性'],
      type: 'calc',
      score: 5,
      q: String.raw`4. 讨论函数 $f(x)=\lim\limits_{n\to\infty}\dfrac{1-x^{2n}}{1+x^{2n}}x$ 的连续性，若有间断点，则判别其类型。`,
      ans: String.raw`按 $|x|$ 与 $1$ 的大小分类：
当 $|x|<1$ 时 $x^{2n}\to0$，$f(x)=x$；
当 $|x|=1$ 时 $x^{2n}=1$，$f(x)=0$；
当 $|x|>1$ 时 $x^{2n}\to+\infty$，$f(x)=-x$。
所以
$$f(x)=\begin{cases}-x,&|x|>1,\\0,&|x|=1,\\x,&|x|<1.\end{cases}$$
在 $x=-1$ 处，$\lim\limits_{x\to-1^-}(-x)=1$，$\lim\limits_{x\to-1^+}x=-1$，左右极限不等，是跳跃间断点。
在 $x=1$ 处，$\lim\limits_{x\to1^-}x=1$，$\lim\limits_{x\to1^+}(-x)=-1$，左右极限不等，是跳跃间断点。
在 $(-\infty,-1)$、$(-1,1)$、$(1,+\infty)$ 内函数为一次函数，连续。`,
      exp: String.raw`先对 $x^{2n}$ 的极限按 $|x|<1$、$|x|=1$、$|x|>1$ 分类求出 $f(x)$ 的分段表达式，再检查分段点。`,
      rubric: [
        {text: String.raw`正确求出分段表达式（三段），2分`, score: 2},
        {text: String.raw`$x=-1$ 处左右极限 $1$ 与 $-1$，判断为跳跃间断点，1.5分`, score: 1.5},
        {text: String.raw`$x=1$ 处左右极限 $1$ 与 $-1$，判断为跳跃间断点，1.5分`, score: 1.5}
      ]
    },
    {
      id: 'ch1-8-q5',
      point: ['第1章 函数与极限', '连续函数性质的辨析'],
      type: 'calc',
      score: 4,
      q: String.raw`5. 下列陈述中，哪些是对的，哪些是错的？如果是对的，说明理由；如果是错的，试给出一个反例。
(1) 如果函数 $f(x)$ 在 $a$ 连续，那么 $|f(x)|$ 也在 $a$ 连续；
(2) 如果函数 $|f(x)|$ 在 $a$ 连续，那么 $f(x)$ 也在 $a$ 连续。`,
      ans: String.raw`(1) 对。因为 $\big||f(x)|-|f(a)|\big|\le|f(x)-f(a)|$，由 $f(x)$ 在 $a$ 连续得 $|f(x)-f(a)|\to0$，从而 $\big||f(x)|-|f(a)|\big|\to0$，所以 $|f(x)|$ 在 $a$ 连续。
(2) 错。例如
$$f(x)=\begin{cases}1,&x\ge0,\\-1,&x<0,\end{cases}$$
则 $|f(x)|=1$ 在 $x=0$ 处连续，但 $f(x)$ 在 $x=0$ 处左右极限为 $-1$ 与 $1$，不连续。`,
      exp: String.raw`(1) 用不等式 $\big||u|-|v|\big|\le|u-v|$；(2) 取符号函数型的反例。`,
      rubric: [
        {text: String.raw`(1) 判断正确并用不等式证明，2分`, score: 2},
        {text: String.raw`(2) 判断错误并给出反例，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-8-q6',
      point: ['第1章 函数与极限', '连续函数的局部保号性'],
      type: 'calc',
      score: 4,
      q: String.raw`*6. 证明：若函数 $f(x)$ 在点 $x_0$ 连续且 $f(x_0)\ne0$，则存在 $x_0$ 的某一邻域 $U(x_0)$，当 $x\in U(x_0)$ 时，$f(x)\ne0$。`,
      ans: String.raw`不妨设 $f(x_0)>0$（$f(x_0)<0$ 的情形同理）。因为 $f(x)$ 在 $x_0$ 连续，取 $\varepsilon=\dfrac{1}{2}f(x_0)>0$，存在 $\delta>0$，当 $|x-x_0|<\delta$ 时
$$|f(x)-f(x_0)|<\frac{1}{2}f(x_0),$$
从而
$$f(x)>f(x_0)-\frac{1}{2}f(x_0)=\frac{1}{2}f(x_0)>0.$$
所以当 $x\in U(x_0,\delta)$ 时 $f(x)\ne0$。当 $f(x_0)<0$ 时取 $\varepsilon=-\dfrac{1}{2}f(x_0)$，同理可得 $f(x)<\dfrac{1}{2}f(x_0)<0$。`,
      exp: String.raw`连续函数的局部保号性：取 $\varepsilon=\dfrac{|f(x_0)|}{2}$，邻域内函数值保持与 $f(x_0)$ 同号。`,
      rubric: [
        {text: String.raw`取 $\varepsilon=\dfrac{1}{2}f(x_0)$ 并写出连续的定义式，2分`, score: 2},
        {text: String.raw`推出 $f(x)>\dfrac{1}{2}f(x_0)>0$（或 $f(x_0)<0$ 的对应情形），2分`, score: 2}
      ]
    },
    {
      id: 'ch1-8-q7',
      point: ['第1章 函数与极限', '狄利克雷型函数的连续性'],
      type: 'calc',
      score: 5,
      q: String.raw`*7. 设
$$f(x)=\begin{cases}x,&x\in\mathbf{Q},\\0,&x\in\mathbf{R}\setminus\mathbf{Q},\end{cases}$$
证明：(1) $f(x)$ 在 $x=0$ 连续；(2) $f(x)$ 在非零的 $x$ 处都不连续。`,
      ans: String.raw`(1) 对任意 $\varepsilon>0$，取 $\delta=\varepsilon$，当 $|x-0|<\delta$ 时，无论 $x$ 是有理数还是无理数，都有
$$|f(x)-f(0)|=|f(x)|\le|x|<\varepsilon,$$
所以 $\lim\limits_{x\to0}f(x)=f(0)=0$，$f(x)$ 在 $x=0$ 连续。
(2) 设 $x_0=r\ne0$ 为有理数，则 $f(r)=r$。取有理数列 $r_n\to r\ (r_n\ne r)$，则 $f(r_n)=r_n\to r$；取无理数列 $s_n\to r$，则 $f(s_n)=0\to0$。两个子列的函数值极限不同（$r\ne0$），所以 $\lim\limits_{x\to r}f(x)$ 不存在，$f$ 在 $r$ 处不连续。
设 $x_0=s\ne0$ 为无理数，则 $f(s)=0$。取无理数列 $s_n\to s$，$f(s_n)=0\to0$；取有理数列 $r_n\to s$，$f(r_n)=r_n\to s\ne0$。两个子列的函数值极限不同，所以 $\lim\limits_{x\to s}f(x)$ 不存在，$f$ 在 $s$ 处不连续。`,
      exp: String.raw`连续要证极限等于函数值；不连续用“函数极限与数列极限的关系”，分别沿有理点和无理点趋近，得到不同的极限。`,
      rubric: [
        {text: String.raw`(1) 取 $\delta=\varepsilon$ 并用 $|f(x)|\le|x|$ 完成证明，2分`, score: 2},
        {text: String.raw`(2) 有理点处用两列子列说明极限不存在，1.5分`, score: 1.5},
        {text: String.raw`(2) 无理点处用两列子列说明极限不存在，1.5分`, score: 1.5}
      ]
    },
    {
      id: 'ch1-8-q8',
      point: ['第1章 函数与极限', '构造无穷间断点函数'],
      type: 'calc',
      score: 4,
      q: String.raw`*8. 试举出具有以下性质的函数 $f(x)$ 的例子：
$x=0,\pm1,\pm2,\pm\dfrac{1}{2},\cdots,\pm n,\pm\dfrac{1}{n},\cdots$ 是 $f(x)$ 的所有间断点，且它们都是无穷间断点。`,
      ans: String.raw`例如
$$f(x)=\cot(\pi x)+\cot\frac{\pi}{x}.$$
$\cot(\pi x)$ 在 $x=0,\pm1,\pm2,\cdots$ 处无定义且为无穷间断点；$\cot\dfrac{\pi}{x}$ 在 $\dfrac{\pi}{x}=k\pi$，即 $x=\pm\dfrac{1}{k}\ (k=1,2,\cdots)$ 处无定义且为无穷间断点。这两组点合起来恰好是题中给出的全部点，其余点处两个余切函数都连续，所以这些点就是 $f(x)$ 的全部间断点，且都是无穷间断点。`,
      exp: String.raw`用 $\cot(\pi x)$ 制造整数间断点，用 $\cot\dfrac{\pi}{x}$ 制造倒数间断点。`,
      rubric: [
        {text: String.raw`构造出形如 $\cot(\pi x)+\cot\dfrac{\pi}{x}$ 的函数，2分`, score: 2},
        {text: String.raw`说明整数点与倒数点分别来自哪一项，且都是无穷间断点，2分`, score: 2}
      ]
    }
  ]
};
