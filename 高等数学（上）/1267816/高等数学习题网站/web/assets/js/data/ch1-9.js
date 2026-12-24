/* 高等数学（上）第1章 习题 1-9 连续函数的运算与初等函数的连续性（6题）。 */
export default {
  id: 'ch1-9',
  name: '习题 1-9 连续函数的运算与初等函数的连续性',
  questions: [
    {
      id: 'ch1-9-q1',
      point: ['第1章 函数与极限', '有理函数的连续区间与极限'],
      type: 'calc',
      score: 6,
      q: String.raw`1. 求函数 $f(x)=\dfrac{x^3+3x^2-x-3}{x^2+x-6}$ 的连续区间，并求极限 $\lim\limits_{x\to0}f(x)$，$\lim\limits_{x\to-3}f(x)$ 及 $\lim\limits_{x\to2}f(x)$。`,
      ans: String.raw`分母 $x^2+x-6=(x+3)(x-2)$，函数在 $x=-3$ 与 $x=2$ 处无定义，其余点处由初等函数的连续性知连续。所以连续区间为 $(-\infty,-3)$、$(-3,2)$、$(2,+\infty)$。
又
$$f(x)=\frac{(x+3)(x^2-1)}{(x+3)(x-2)}=\frac{x^2-1}{x-2}\quad(x\ne-3,2),$$
所以
$$\lim_{x\to0}f(x)=\frac{0-1}{0-2}=\frac{1}{2},\quad \lim_{x\to-3}f(x)=\frac{9-1}{-3-2}=-\frac{8}{5}.$$
当 $x\to2$ 时分子 $x^2-1\to3\ne0$，分母 $x-2\to0$，所以 $\lim\limits_{x\to2}f(x)=\infty$。`,
      exp: String.raw`初等函数在定义区间内连续，间断点就是分母为零的点；求极限前先约去公因式 $(x+3)$。`,
      rubric: [
        {text: String.raw`求出连续区间 $(-\infty,-3)$、$(-3,2)$、$(2,+\infty)$，2分`, score: 2},
        {text: String.raw`约分化简为 $\dfrac{x^2-1}{x-2}$，1分`, score: 1},
        {text: String.raw`$\lim\limits_{x\to0}f(x)=\dfrac{1}{2}$，1分`, score: 1},
        {text: String.raw`$\lim\limits_{x\to-3}f(x)=-\dfrac{8}{5}$，1分`, score: 1},
        {text: String.raw`$\lim\limits_{x\to2}f(x)=\infty$，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-9-q2',
      point: ['第1章 函数与极限', '连续函数的max/min运算'],
      type: 'calc',
      score: 5,
      q: String.raw`2. 设函数 $f(x)$ 与 $g(x)$ 在点 $x_0$ 连续，证明函数
$$\varphi(x)=\max\{f(x),g(x)\},\quad \psi(x)=\min\{f(x),g(x)\}$$
在点 $x_0$ 也连续。`,
      ans: String.raw`因为
$$\varphi(x)=\max\{f(x),g(x)\}=\frac{1}{2}\left[f(x)+g(x)+|f(x)-g(x)|\right],$$
$$\psi(x)=\min\{f(x),g(x)\}=\frac{1}{2}\left[f(x)+g(x)-|f(x)-g(x)|\right].$$
$f,g$ 在 $x_0$ 连续，所以 $f+g$ 与 $f-g$ 在 $x_0$ 连续；又 $|f-g|$ 在 $x_0$ 连续（连续函数的绝对值仍连续），由连续函数的和、差及数乘仍连续，得 $\varphi(x)$、$\psi(x)$ 在 $x_0$ 也连续。`,
      exp: String.raw`把 $\max$、$\min$ 用 $\dfrac{u+v\pm|u-v|}{2}$ 表示，再用连续函数的四则运算与绝对值运算。`,
      rubric: [
        {text: String.raw`写出 $\max$ 的表达式 $\dfrac{1}{2}[f+g+|f-g|]$，1.5分`, score: 1.5},
        {text: String.raw`写出 $\min$ 的表达式 $\dfrac{1}{2}[f+g-|f-g|]$，1.5分`, score: 1.5},
        {text: String.raw`说明 $f+g$、$f-g$、$|f-g|$ 连续并得出结论，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-9-q3',
      point: ['第1章 函数与极限', '复合函数的极限与连续性'],
      type: 'calc',
      score: 8,
      q: String.raw`3. 求下列极限：
(1) $\lim\limits_{x\to0}\sqrt{x^2-2x+5}$；
(2) $\lim\limits_{\alpha\to\frac{\pi}{4}}(\sin2\alpha)^3$；
(3) $\lim\limits_{x\to\frac{\pi}{6}}\ln(2\cos2x)$；
(4) $\lim\limits_{x\to0}\dfrac{\sqrt{x+1}-1}{x}$；
(5) $\lim\limits_{x\to1}\dfrac{\sqrt{5x-4}-\sqrt{x}}{x-1}$；
(6) $\lim\limits_{x\to\alpha}\dfrac{\sin x-\sin\alpha}{x-\alpha}$；
(7) $\lim\limits_{x\to+\infty}(\sqrt{x^2+x}-\sqrt{x^2-x})$；
(8) $\lim\limits_{x\to0}\dfrac{\left(1-\frac{1}{2}x^2\right)^{\frac{2}{3}}-1}{x\ln(1+x)}$。`,
      ans: String.raw`(1) 由复合函数连续性，$\lim\limits_{x\to0}\sqrt{x^2-2x+5}=\sqrt{0-0+5}=\sqrt5$。
(2) $\lim\limits_{\alpha\to\frac{\pi}{4}}(\sin2\alpha)^3=\left(\sin\dfrac{\pi}{2}\right)^3=1$。
(3) $\lim\limits_{x\to\frac{\pi}{6}}\ln(2\cos2x)=\ln\left(2\cos\dfrac{\pi}{3}\right)=\ln1=0$。
(4) 分子有理化：$\lim\limits_{x\to0}\dfrac{\sqrt{x+1}-1}{x}=\lim\limits_{x\to0}\dfrac{x}{x(\sqrt{x+1}+1)}=\lim\limits_{x\to0}\dfrac{1}{\sqrt{x+1}+1}=\dfrac{1}{2}$。
(5) 分子有理化：
$$\lim_{x\to1}\frac{\sqrt{5x-4}-\sqrt{x}}{x-1}=\lim_{x\to1}\frac{4(x-1)}{(x-1)(\sqrt{5x-4}+\sqrt{x})}=\lim_{x\to1}\frac{4}{\sqrt{5x-4}+\sqrt{x}}=2.$$
(6) 用和差化积：
$$\lim_{x\to\alpha}\frac{2\sin\frac{x-\alpha}{2}\cos\frac{x+\alpha}{2}}{x-\alpha}=\lim_{x\to\alpha}\frac{\sin\frac{x-\alpha}{2}}{\frac{x-\alpha}{2}}\cdot\lim_{x\to\alpha}\cos\frac{x+\alpha}{2}=\cos\alpha.$$
(7) 分子有理化：
$$\lim_{x\to+\infty}\frac{(x^2+x)-(x^2-x)}{\sqrt{x^2+x}+\sqrt{x^2-x}}=\lim_{x\to+\infty}\frac{2x}{\sqrt{x^2+x}+\sqrt{x^2-x}}=\lim_{x\to+\infty}\frac{2}{\sqrt{1+\frac{1}{x}}+\sqrt{1-\frac{1}{x}}}=1.$$
(8) 当 $x\to0$ 时，$\left(1-\dfrac{1}{2}x^2\right)^{\frac{2}{3}}-1\sim\dfrac{2}{3}\cdot\left(-\dfrac{1}{2}x^2\right)=-\dfrac{1}{3}x^2$，$\ln(1+x)\sim x$，所以原式 $=\lim\limits_{x\to0}\dfrac{-\frac{1}{3}x^2}{x\cdot x}=-\dfrac{1}{3}$。`,
      exp: String.raw`先判断类型：能直接代入的用连续性；$\dfrac{0}{0}$ 型用有理化、和差化积或等价无穷小。`,
      rubric: [
        {text: String.raw`(1) 极限为 $\sqrt5$，1分`, score: 1},
        {text: String.raw`(2) 极限为 $1$，1分`, score: 1},
        {text: String.raw`(3) 极限为 $0$，1分`, score: 1},
        {text: String.raw`(4) 有理化得 $\dfrac{1}{2}$，1分`, score: 1},
        {text: String.raw`(5) 有理化得 $2$，1分`, score: 1},
        {text: String.raw`(6) 和差化积得 $\cos\alpha$，1分`, score: 1},
        {text: String.raw`(7) 有理化得 $1$，1分`, score: 1},
        {text: String.raw`(8) 用等价无穷小得 $-\dfrac{1}{3}$，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-9-q4',
      point: ['第1章 函数与极限', '初等函数的极限'],
      type: 'calc',
      score: 8,
      q: String.raw`4. 求下列极限：
(1) $\lim\limits_{x\to\infty}e^{\frac{1}{x}}$；
(2) $\lim\limits_{x\to0}\ln\dfrac{\sin x}{x}$；
(3) $\lim\limits_{x\to\infty}\left(1+\dfrac{1}{x}\right)^{\frac{x}{2}}$；
(4) $\lim\limits_{x\to0}(1+3\tan^2x)^{\cot^2x}$；
(5) $\lim\limits_{x\to\infty}\left(\dfrac{3+x}{6+x}\right)^{\frac{x-1}{2}}$；
(6) $\lim\limits_{x\to0}\dfrac{\sqrt{1+\tan x}-\sqrt{1+\sin x}}{x\sqrt{1+\sin^2x}-x}$；
(7) $\lim\limits_{x\to e}\dfrac{\ln x-1}{x-e}$；
(8) $\lim\limits_{x\to0}\dfrac{e^{3x}-e^{2x}-e^x+1}{\sqrt[3]{(1-x)(1+x)}-1}$。`,
      ans: String.raw`(1) 由 $e^u$ 的连续性，$\lim\limits_{x\to\infty}e^{\frac{1}{x}}=e^{0}=1$。
(2) $\lim\limits_{x\to0}\ln\dfrac{\sin x}{x}=\ln1=0$。
(3) $\lim\limits_{x\to\infty}\left(1+\dfrac{1}{x}\right)^{\frac{x}{2}}=\left[\lim\limits_{x\to\infty}\left(1+\dfrac{1}{x}\right)^{x}\right]^{\frac{1}{2}}=e^{\frac{1}{2}}=\sqrt{e}$。
(4) $\lim\limits_{x\to0}(1+3\tan^2x)^{\cot^2x}=\lim\limits_{x\to0}\left[(1+3\tan^2x)^{\frac{1}{3\tan^2x}}\right]^{3}=e^{3}$。
(5) 令 $u=\dfrac{3}{6+x}\to0$，则 $\dfrac{3+x}{6+x}=1-\dfrac{3}{6+x}$，
$$\lim_{x\to\infty}\left(1-\frac{3}{6+x}\right)^{\frac{x-1}{2}}=\lim_{x\to\infty}\left[\left(1-\frac{3}{6+x}\right)^{-\frac{6+x}{3}}\right]^{-\frac{3(x-1)}{2(6+x)}}=e^{-\frac{3}{2}}.$$
(6) 分子有理化：
$$\lim_{x\to0}\frac{\tan x-\sin x}{x(\sqrt{1+\sin^2x}-1)(\sqrt{1+\tan x}+\sqrt{1+\sin x})}.$$
其中 $\tan x-\sin x\sim\dfrac{x^3}{2}$，$\sqrt{1+\sin^2x}-1\sim\dfrac{x^2}{2}$，$\sqrt{1+\tan x}+\sqrt{1+\sin x}\to2$，所以原式 $=\lim\limits_{x\to0}\dfrac{\frac{1}{2}x^3}{x\cdot\frac{1}{2}x^2\cdot2}=\dfrac{1}{2}$。
(7) 令 $t=x-e$，则 $x=e+t$，
$$\lim_{x\to e}\frac{\ln x-1}{x-e}=\lim_{t\to0}\frac{\ln\left(1+\frac{t}{e}\right)}{t}=\frac{1}{e}\lim_{t\to0}\ln\left(1+\frac{t}{e}\right)^{\frac{e}{t}}=\frac{1}{e}.$$
(8) 分子分解因式：$e^{3x}-e^{2x}-e^x+1=(e^{2x}-1)(e^x-1)\sim2x\cdot x=2x^2$；
分母 $\sqrt[3]{1-x^2}-1\sim-\dfrac{1}{3}x^2$。所以原式 $=\lim\limits_{x\to0}\dfrac{2x^2}{-\frac{1}{3}x^2}=-6$。`,
      exp: String.raw`幂指函数化为 $e^{\lim}$ 或凑 $(1+\Box)^{1/\Box}$；根式先有理化；$e^{f(x)}-1\sim f(x)$、$\ln(1+\Box)\sim\Box$、$(1+\Box)^a-1\sim a\Box$ 是常用等价无穷小。`,
      rubric: [
        {text: String.raw`(1) 极限为 $1$，1分`, score: 1},
        {text: String.raw`(2) 极限为 $0$，1分`, score: 1},
        {text: String.raw`(3) 极限为 $\sqrt{e}$，1分`, score: 1},
        {text: String.raw`(4) 极限为 $e^3$，1分`, score: 1},
        {text: String.raw`(5) 极限为 $e^{-\frac{3}{2}}$，1分`, score: 1},
        {text: String.raw`(6) 有理化并用等价无穷小得 $\dfrac{1}{2}$，1分`, score: 1},
        {text: String.raw`(7) 换元得 $\dfrac{1}{e}$，1分`, score: 1},
        {text: String.raw`(8) 因式分解与等价无穷小得 $-6$，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-9-q5',
      point: ['第1章 函数与极限', '连续函数运算性质的辨析'],
      type: 'calc',
      score: 6,
      q: String.raw`5. 设 $f(x)$ 在 $\mathbf{R}$ 上连续，且 $f(x)\ne0$，$\varphi(x)$ 在 $\mathbf{R}$ 上有定义，且有间断点，则下列陈述中，哪些是对的，哪些是错的？如果是对的，试说明理由；如果是错的，试给出一个反例。
(1) $\varphi[f(x)]$ 必有间断点；
(2) $[\varphi(x)]^2$ 必有间断点；
(3) $f[\varphi(x)]$ 未必有间断点；
(4) $\dfrac{\varphi(x)}{f(x)}$ 必有间断点。`,
      ans: String.raw`(1) 错。例如 $\varphi(x)=\mathrm{sgn}\,x$，$f(x)=e^x$，则 $\varphi[f(x)]=1$ 在 $\mathbf{R}$ 上处处连续。
(2) 错。例如 $\varphi(x)=\begin{cases}1,&x\in\mathbf{Q},\\-1,&x\in\mathbf{R}\setminus\mathbf{Q},\end{cases}$ 处处有间断点，但 $[\varphi(x)]^2=1$ 处处连续。
(3) 对。例如取 $\varphi(x)$ 同(2)，$f(x)=|x|+1$，则 $f[\varphi(x)]=2$ 在 $\mathbf{R}$ 上处处连续。
(4) 对。若 $\dfrac{\varphi(x)}{f(x)}$ 在 $\mathbf{R}$ 上处处连续，则 $\varphi(x)=\dfrac{\varphi(x)}{f(x)}\cdot f(x)$ 也在 $\mathbf{R}$ 上处处连续，与已知 $\varphi(x)$ 有间断点矛盾。`,
      exp: String.raw`复合函数的连续性需要“内层连续、外层在对应点连续”两个条件；反例可从符号函数、狄利克雷型函数构造。`,
      rubric: [
        {text: String.raw`(1) 判断错误并给出反例，1分`, score: 1},
        {text: String.raw`(2) 判断错误并给出反例，1分`, score: 1},
        {text: String.raw`(3) 判断正确并给出例子，2分`, score: 2},
        {text: String.raw`(4) 判断正确并用反证法说明，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-9-q6',
      point: ['第1章 函数与极限', '分段函数连续性求参数'],
      type: 'calc',
      score: 4,
      q: String.raw`6. 设函数
$$f(x)=\begin{cases}e^x,&x<0,\\a+x,&x\ge0.\end{cases}$$
应当怎样选择数 $a$，才能使得 $f(x)$ 成为在 $(-\infty,+\infty)$ 内的连续函数。`,
      ans: String.raw`在 $(-\infty,0)$ 与 $(0,+\infty)$ 内 $f(x)$ 是初等函数，连续，所以只需使 $f(x)$ 在 $x=0$ 处连续。
$$\lim_{x\to0^-}f(x)=\lim_{x\to0^-}e^x=1,\quad \lim_{x\to0^+}f(x)=\lim_{x\to0^+}(a+x)=a,\quad f(0)=a.$$
要连续须 $a=1$。所以取 $a=1$ 时，$f(x)$ 在 $(-\infty,+\infty)$ 内连续。`,
      exp: String.raw`分段点处连续 $\iff$ 左极限 $=$ 右极限 $=$ 函数值。`,
      rubric: [
        {text: String.raw`说明只需考察 $x=0$ 处，1分`, score: 1},
        {text: String.raw`求出左极限为 $1$、右极限与函数值为 $a$，2分`, score: 2},
        {text: String.raw`得出 $a=1$，1分`, score: 1}
      ]
    }
  ]
};
