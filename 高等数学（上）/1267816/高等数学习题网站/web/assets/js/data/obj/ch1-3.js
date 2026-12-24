/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch1-3',
  name: '习题 1-3 函数的极限',
  questions: [
    {
      id: 'o-ch1-3-q1-s1',
      src: 'ch1-3-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 2,
      q: String.raw`对图 1-8 所示的函数 $f(x)$，求下列极限，如极限不存在，说明理由。
$\lim\limits_{x\to-2}f(x)$
（　）`,
      opts: [String.raw`$\lim\limits_{x\to-1}f(x)=-1$`, String.raw`$\lim\limits_{x\to0^+}x\left[\dfrac{1}{x}\right]=1$`, String.raw`$\lim\limits_{x\to-2}f(x)=0$`, String.raw`$\lim\limits_{x\to0}f(x)$`],
      ans: 'C',
      exp: String.raw`从图形读出左右极限；左右极限存在且相等，极限才存在，与函数在该点是否有定义无关。`,
      rubric: [],
      fig: 'assets/img/ch1-fig1-8.png'
    },
    {
      id: 'o-ch1-3-q1-s2',
      src: 'ch1-3-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`对图 1-8 所示的函数 $f(x)$，求下列极限，如极限不存在，说明理由。
$\lim\limits_{x\to-1}f(x)$
______`,
      ans: String.raw`当 $x$ 从两侧趋于 $-1$ 时，函数图形都趋近于点 $(-1,-1)$，所以 $\lim\limits_{x\to-1}f(x)=-1$。`,
      exp: String.raw`从图形读出左右极限；左右极限存在且相等，极限才存在，与函数在该点是否有定义无关。`,
      rubric: [],
      fig: 'assets/img/ch1-fig1-8.png'
    },
    {
      id: 'o-ch1-3-q1-s3',
      src: 'ch1-3-q1',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 2,
      q: String.raw`对图 1-8 所示的函数 $f(x)$，求下列极限，如极限不存在，说明理由。
$\lim\limits_{x\to0}f(x)$
（　）`,
      opts: [String.raw`$\lim\limits_{x\to0}f(x)$`, String.raw`$\lim\limits_{x\to-2}f(x)=0$`, String.raw`$\lim\limits_{x\to-1}f(x)=-1$`, String.raw`$\dfrac{4+5}{2-3}=-9$`],
      ans: 'A',
      exp: String.raw`从图形读出左右极限；左右极限存在且相等，极限才存在，与函数在该点是否有定义无关。`,
      rubric: [],
      fig: 'assets/img/ch1-fig1-8.png'
    },
    {
      id: 'o-ch1-3-q2-s1',
      src: 'ch1-3-q2',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'tf',
      score: 1,
      q: String.raw`对图 1-9 所示的函数 $f(x)$，下列陈述中哪些是对的，哪些是错的？
$\lim\limits_{x\to0}f(x)$ 不存在（判断对错）`,
      ans: false,
      exp: String.raw`逐条对照图形：先看左右两侧是否趋近同一高度，再注意 $x_0$ 处函数值不影响极限。`,
      rubric: [],
      fig: 'assets/img/ch1-fig1-9.png'
    },
    {
      id: 'o-ch1-3-q2-s2',
      src: 'ch1-3-q2',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'tf',
      score: 1,
      q: String.raw`对图 1-9 所示的函数 $f(x)$，下列陈述中哪些是对的，哪些是错的？
$\lim\limits_{x\to0}f(x)=0$（判断对错）`,
      ans: true,
      exp: String.raw`逐条对照图形：先看左右两侧是否趋近同一高度，再注意 $x_0$ 处函数值不影响极限。`,
      rubric: [],
      fig: 'assets/img/ch1-fig1-9.png'
    },
    {
      id: 'o-ch1-3-q2-s3',
      src: 'ch1-3-q2',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'tf',
      score: 1,
      q: String.raw`对图 1-9 所示的函数 $f(x)$，下列陈述中哪些是对的，哪些是错的？
$\lim\limits_{x\to0}f(x)=1$（判断对错）`,
      ans: false,
      exp: String.raw`逐条对照图形：先看左右两侧是否趋近同一高度，再注意 $x_0$ 处函数值不影响极限。`,
      rubric: [],
      fig: 'assets/img/ch1-fig1-9.png'
    },
    {
      id: 'o-ch1-3-q2-s4',
      src: 'ch1-3-q2',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'tf',
      score: 1,
      q: String.raw`对图 1-9 所示的函数 $f(x)$，下列陈述中哪些是对的，哪些是错的？
$\lim\limits_{x\to1}f(x)=0$（判断对错）`,
      ans: false,
      exp: String.raw`逐条对照图形：先看左右两侧是否趋近同一高度，再注意 $x_0$ 处函数值不影响极限。`,
      rubric: [],
      fig: 'assets/img/ch1-fig1-9.png'
    },
    {
      id: 'o-ch1-3-q2-s5',
      src: 'ch1-3-q2',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'tf',
      score: 1,
      q: String.raw`对图 1-9 所示的函数 $f(x)$，下列陈述中哪些是对的，哪些是错的？
$\lim\limits_{x\to1}f(x)$ 不存在（判断对错）`,
      ans: true,
      exp: String.raw`逐条对照图形：先看左右两侧是否趋近同一高度，再注意 $x_0$ 处函数值不影响极限。`,
      rubric: [],
      fig: 'assets/img/ch1-fig1-9.png'
    },
    {
      id: 'o-ch1-3-q2-s6',
      src: 'ch1-3-q2',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'tf',
      score: 1,
      q: String.raw`对图 1-9 所示的函数 $f(x)$，下列陈述中哪些是对的，哪些是错的？
对每个 $x_0\in(-1,1)$，$\lim\limits_{x\to x_0}f(x)$ 存在（判断对错）`,
      ans: true,
      exp: String.raw`逐条对照图形：先看左右两侧是否趋近同一高度，再注意 $x_0$ 处函数值不影响极限。`,
      rubric: [],
      fig: 'assets/img/ch1-fig1-9.png'
    },
    {
      id: 'o-ch1-3-q3-s1',
      src: 'ch1-3-q3',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'tf',
      score: 1,
      q: String.raw`对图 1-10 所示的函数，下列陈述中哪些是对的，哪些是错的？
$\lim\limits_{x\to-1^+}f(x)=1$（判断对错）`,
      ans: true,
      exp: String.raw`单侧极限只看对应一侧；端点处若一侧无定义，则该侧极限不存在。`,
      rubric: [],
      fig: 'assets/img/ch1-fig1-10.png'
    },
    {
      id: 'o-ch1-3-q3-s2',
      src: 'ch1-3-q3',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'tf',
      score: 1,
      q: String.raw`对图 1-10 所示的函数，下列陈述中哪些是对的，哪些是错的？
$\lim\limits_{x\to-1^-}f(x)$ 不存在（判断对错）`,
      ans: true,
      exp: String.raw`单侧极限只看对应一侧；端点处若一侧无定义，则该侧极限不存在。`,
      rubric: [],
      fig: 'assets/img/ch1-fig1-10.png'
    },
    {
      id: 'o-ch1-3-q3-s3',
      src: 'ch1-3-q3',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'tf',
      score: 1,
      q: String.raw`对图 1-10 所示的函数，下列陈述中哪些是对的，哪些是错的？
$\lim\limits_{x\to0}f(x)=0$（判断对错）`,
      ans: true,
      exp: String.raw`单侧极限只看对应一侧；端点处若一侧无定义，则该侧极限不存在。`,
      rubric: [],
      fig: 'assets/img/ch1-fig1-10.png'
    },
    {
      id: 'o-ch1-3-q3-s4',
      src: 'ch1-3-q3',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'tf',
      score: 1,
      q: String.raw`对图 1-10 所示的函数，下列陈述中哪些是对的，哪些是错的？
$\lim\limits_{x\to0}f(x)=1$（判断对错）`,
      ans: false,
      exp: String.raw`单侧极限只看对应一侧；端点处若一侧无定义，则该侧极限不存在。`,
      rubric: [],
      fig: 'assets/img/ch1-fig1-10.png'
    },
    {
      id: 'o-ch1-3-q3-s5',
      src: 'ch1-3-q3',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'tf',
      score: 1,
      q: String.raw`对图 1-10 所示的函数，下列陈述中哪些是对的，哪些是错的？
$\lim\limits_{x\to1^-}f(x)=1$（判断对错）`,
      ans: true,
      exp: String.raw`单侧极限只看对应一侧；端点处若一侧无定义，则该侧极限不存在。`,
      rubric: [],
      fig: 'assets/img/ch1-fig1-10.png'
    },
    {
      id: 'o-ch1-3-q3-s6',
      src: 'ch1-3-q3',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'tf',
      score: 1,
      q: String.raw`对图 1-10 所示的函数，下列陈述中哪些是对的，哪些是错的？
$\lim\limits_{x\to1^+}f(x)=0$（判断对错）`,
      ans: true,
      exp: String.raw`单侧极限只看对应一侧；端点处若一侧无定义，则该侧极限不存在。`,
      rubric: [],
      fig: 'assets/img/ch1-fig1-10.png'
    },
    {
      id: 'o-ch1-3-q3-s7',
      src: 'ch1-3-q3',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'tf',
      score: 1,
      q: String.raw`对图 1-10 所示的函数，下列陈述中哪些是对的，哪些是错的？
$\lim\limits_{x\to2^-}f(x)=0$（判断对错）`,
      ans: true,
      exp: String.raw`单侧极限只看对应一侧；端点处若一侧无定义，则该侧极限不存在。`,
      rubric: [],
      fig: 'assets/img/ch1-fig1-10.png'
    },
    {
      id: 'o-ch1-3-q3-s8',
      src: 'ch1-3-q3',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'tf',
      score: 1,
      q: String.raw`对图 1-10 所示的函数，下列陈述中哪些是对的，哪些是错的？
$\lim\limits_{x\to2}f(x)=0$（判断对错）`,
      ans: false,
      exp: String.raw`单侧极限只看对应一侧；端点处若一侧无定义，则该侧极限不存在。`,
      rubric: [],
      fig: 'assets/img/ch1-fig1-10.png'
    },
    {
      id: 'o-ch1-3-q4',
      src: 'ch1-3-q4',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 3,
      q: String.raw`关于 $f(x)=\dfrac{x}{x}$ 与 $\varphi(x)=\dfrac{|x|}{x}$ 当 $x\to0$ 时的极限，正确的是（　）。`,
      opts: [String.raw`两者的极限都存在且相等`, String.raw`$\lim\limits_{x\to0}f(x)=1$，$\lim\limits_{x\to0}\varphi(x)$ 不存在`, String.raw`$\lim\limits_{x\to0}\varphi(x)=1$，$\lim\limits_{x\to0}f(x)$ 不存在`, String.raw`两者的极限都不存在`],
      ans: 'B',
      exp: String.raw`先去绝对值，再分别求左右极限；左右极限相等则极限存在且等于该值。`,
      rubric: []
    },
    {
      id: 'o-ch1-3-q5-s1',
      src: 'ch1-3-q5',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`*5. 根据函数极限的定义证明：
$\lim\limits_{x\to3}(3x-1)=8$
______`,
      ans: String.raw`$|(3x-1)-8|=3|x-3|$。对任意 $\varepsilon>0$，取 $\delta=\dfrac{\varepsilon}{3}$，当 $0<|x-3|<\delta$ 时 $|(3x-1)-8|<3\cdot\dfrac{\varepsilon}{3}=\varepsilon$，故极限为 $8$。`,
      exp: String.raw`把 $|f(x)-A|$ 化简成 $k|x-x_0|$ 的形式，再取 $\delta=\varepsilon/k$。`,
      rubric: []
    },
    {
      id: 'o-ch1-3-q5-s2',
      src: 'ch1-3-q5',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'choice',
      score: 2,
      q: String.raw`*5. 根据函数极限的定义证明：
$\lim\limits_{x\to2}(5x+2)=12$
（　）`,
      opts: [String.raw`$-4$`, String.raw`$20$`, String.raw`$12$`, String.raw`$0$`],
      ans: 'C',
      exp: String.raw`把 $|f(x)-A|$ 化简成 $k|x-x_0|$ 的形式，再取 $\delta=\varepsilon/k$。`,
      rubric: []
    },
    {
      id: 'o-ch1-3-q5-s3',
      src: 'ch1-3-q5',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`*5. 根据函数极限的定义证明：
$\lim\limits_{x\to-2}\dfrac{x^2-4}{x+2}=-4$
______`,
      ans: String.raw`当 $x\ne-2$ 时，
$$\left|\frac{x^2-4}{x+2}-(-4)\right|=|x-2+4|=|x+2|.$$
对任意 $\varepsilon>0$，取 $\delta=\varepsilon$，当 $0<|x-(-2)|<\delta$ 时 $\left|\dfrac{x^2-4}{x+2}+4\right|<\varepsilon$，故极限为 $-4$。`,
      exp: String.raw`把 $|f(x)-A|$ 化简成 $k|x-x_0|$ 的形式，再取 $\delta=\varepsilon/k$。`,
      rubric: []
    },
    {
      id: 'o-ch1-3-q5-s4',
      src: 'ch1-3-q5',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'choice',
      score: 2,
      q: String.raw`*5. 根据函数极限的定义证明：
$\lim\limits_{x\to-\frac{1}{2}}\dfrac{1-4x^2}{2x+1}=2$
（　）`,
      opts: [String.raw`$2$`, String.raw`$0$`, String.raw`$8$`, String.raw`$-4$`],
      ans: 'A',
      exp: String.raw`把 $|f(x)-A|$ 化简成 $k|x-x_0|$ 的形式，再取 $\delta=\varepsilon/k$。`,
      rubric: []
    },
    {
      id: 'o-ch1-3-q6-s1',
      src: 'ch1-3-q6',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`*6. 根据函数极限的定义证明：
$\lim\limits_{x\to\infty}\dfrac{1+x^3}{2x^3}=\dfrac{1}{2}$
______`,
      ans: String.raw`因为
$$\left|\frac{1+x^3}{2x^3}-\frac{1}{2}\right|=\frac{1}{2|x|^3},$$
对任意 $\varepsilon>0$，要使 $\dfrac{1}{2|x|^3}<\varepsilon$，只要 $|x|>\dfrac{1}{\sqrt[3]{2\varepsilon}}$。取 $X=\dfrac{1}{\sqrt[3]{2\varepsilon}}$，当 $|x|>X$ 时不等式成立，故极限为 $\dfrac{1}{2}$。`,
      exp: String.raw`$x\to\infty$ 型用 $|x|>X$ 控制；第(2)题用 $|\sin x|\le1$ 放大。`,
      rubric: []
    },
    {
      id: 'o-ch1-3-q6-s2',
      src: 'ch1-3-q6',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'choice',
      score: 2,
      q: String.raw`*6. 根据函数极限的定义证明：
$\lim\limits_{x\to+\infty}\dfrac{\sin x}{\sqrt{x}}=0$
（　）`,
      opts: [String.raw`$2$`, String.raw`$8$`, String.raw`$0$`, String.raw`$-4$`],
      ans: 'C',
      exp: String.raw`$x\to\infty$ 型用 $|x|>X$ 控制；第(2)题用 $|\sin x|\le1$ 放大。`,
      rubric: []
    },
    {
      id: 'o-ch1-3-q7',
      src: 'ch1-3-q7',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'choice',
      score: 2,
      q: String.raw`当 $x\to2$ 时 $y=x^2\to4$，取 $\delta=$______，可使当 $|x-2|<\delta$ 时 $|y-4|<0.001$。`,
      opts: [String.raw`$207360$`, String.raw`$0.0002$`, String.raw`$(2,4)$`, String.raw`$0.18k$`],
      ans: 'B',
      exp: String.raw`先限定 $|x-2|<1$ 把 $|x+2|$ 放大成 $5$，再解 $5|x-2|<0.001$。`,
      rubric: []
    },
    {
      id: 'o-ch1-3-q8',
      src: 'ch1-3-q8',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'choice',
      score: 2,
      q: String.raw`当 $x\to\infty$ 时 $y=\dfrac{x^2-1}{x^2+3}\to1$，取 $X=$______，可使当 $|x|>X$ 时 $|y-1|<0.01$。`,
      opts: [String.raw`$-1$`, String.raw`$12$`, String.raw`$20$`, String.raw`$17$`],
      ans: 'C',
      exp: String.raw`把分式差化简后放大为 $\dfrac{4}{x^2}$，再解不等式。`,
      rubric: []
    }
  ]
};
