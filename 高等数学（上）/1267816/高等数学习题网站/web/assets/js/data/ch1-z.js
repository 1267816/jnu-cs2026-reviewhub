/* 高等数学（上）第1章 总习题一（15题，其中第3题拆成两道选择题）。 */
export default {
  id: 'ch1-z',
  name: '总习题一',
  questions: [
    {
      id: 'ch1-z-q1',
      point: ['第1章 函数与极限', '充分必要条件（极限与有界）'],
      type: 'calc',
      score: 8,
      q: String.raw`*1. 在“充分”“必要”和“充分必要”三者中选择一个正确的填入下列空格内：
(1) 数列 $\{x_n\}$ 有界是数列 $\{x_n\}$ 收敛的______条件，数列 $\{x_n\}$ 收敛是数列 $\{x_n\}$ 有界的______条件；
(2) $f(x)$ 在 $x_0$ 的某一去心邻域内有界是 $\lim\limits_{x\to x_0}f(x)$ 存在的______条件，$\lim\limits_{x\to x_0}f(x)$ 存在是 $f(x)$ 在 $x_0$ 的某一去心邻域内有界的______条件；
(3) $f(x)$ 在 $x_0$ 的某一去心邻域内无界是 $\lim\limits_{x\to x_0}f(x)=\infty$ 的______条件，$\lim\limits_{x\to x_0}f(x)=\infty$ 是 $f(x)$ 在 $x_0$ 的某一去心邻域内无界的______条件；
(4) $f(x)$ 当 $x\to x_0$ 时的右极限 $f(x_0^+)$ 及左极限 $f(x_0^-)$ 都存在且相等是 $\lim\limits_{x\to x_0}f(x)$ 存在的______条件。`,
      ans: String.raw`(1) 必要，充分。
(2) 必要，充分。
(3) 必要，充分。
(4) 充分必要。`,
      exp: String.raw`判断“$A$ 是 $B$ 的什么条件”：$B\Rightarrow A$ 则 $A$ 必要，$A\Rightarrow B$ 则 $A$ 充分。收敛 $\Rightarrow$ 有界，反之不成立；极限存在 $\Rightarrow$ 局部有界，反之不成立；无穷大 $\Rightarrow$ 局部无界，反之不成立。`,
      rubric: [
        {text: String.raw`(1) 必要、充分，每空1分`, score: 2},
        {text: String.raw`(2) 必要、充分，每空1分`, score: 2},
        {text: String.raw`(3) 必要、充分，每空1分`, score: 2},
        {text: String.raw`(4) 充分必要，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-z-q2',
      point: ['第1章 函数与极限', '连续函数求参数与重要极限'],
      type: 'calc',
      score: 4,
      q: String.raw`*2. 已知函数
$$f(x)=\begin{cases}(\cos x)^{-x^2},&0<|x|<\dfrac{\pi}{2},\\a,&x=0\end{cases}$$
在 $x=0$ 连续，则 $a=$______。`,
      ans: String.raw`由连续性，$a=f(0)=\lim\limits_{x\to0}f(x)$。写成指数形式：
$$\lim_{x\to0}(\cos x)^{-x^2}=\exp\left(\lim_{x\to0}-x^2\ln\cos x\right).$$
当 $x\to0$ 时 $\ln\cos x=\ln[1+(\cos x-1)]\sim\cos x-1\sim-\dfrac{x^2}{2}$，所以
$$-x^2\ln\cos x\sim-x^2\cdot\left(-\frac{x^2}{2}\right)=\frac{x^4}{2}\to0.$$
故 $a=e^0=1$。`,
      exp: String.raw`幂指函数取对数求极限；$\ln\cos x\sim-\dfrac{x^2}{2}$。`,
      rubric: [
        {text: String.raw`写出 $a=\lim\limits_{x\to0}(\cos x)^{-x^2}$ 并化为指数形式，1分`, score: 1},
        {text: String.raw`用 $\ln\cos x\sim-\dfrac{x^2}{2}$ 算出指数极限为 $0$，2分`, score: 2},
        {text: String.raw`得出 $a=1$，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-z-q3a',
      point: ['第1章 函数与极限', '无穷小阶的比较'],
      type: 'choice',
      score: 4,
      q: String.raw`*3(1). 设 $f(x)=2^x+3^x-2$，则当 $x\to0$ 时，有（　）。`,
      opts: [
        String.raw`$f(x)$ 与 $x$ 是等价无穷小`,
        String.raw`$f(x)$ 与 $x$ 同阶但非等价无穷小`,
        String.raw`$f(x)$ 是比 $x$ 高阶的无穷小`,
        String.raw`$f(x)$ 是比 $x$ 低阶的无穷小`
      ],
      ans: 'B',
      exp: String.raw`$\lim\limits_{x\to0}\dfrac{2^x+3^x-2}{x}=\lim\limits_{x\to0}\dfrac{2^x-1}{x}+\lim\limits_{x\to0}\dfrac{3^x-1}{x}=\ln2+\ln3=\ln6\ne1$，是非零常数，所以同阶但非等价。`,
      rubric: [
        {text: '选出正确选项得4分，错选、多选、不选不得分', score: 4}
      ]
    },
    {
      id: 'ch1-z-q3b',
      point: ['第1章 函数与极限', '间断点类型的判定'],
      type: 'choice',
      score: 4,
      q: String.raw`*3(2). 设 $f(x)=\dfrac{e^{\frac{1}{x}}-1}{e^{\frac{1}{x}}+1}$，则 $x=0$ 是 $f(x)$ 的（　）。`,
      opts: [
        '可去间断点',
        '跳跃间断点',
        '第二类间断点',
        '连续点'
      ],
      ans: 'B',
      exp: String.raw`$x\to0^+$ 时 $e^{\frac{1}{x}}\to+\infty$，$f(x)\to1$；$x\to0^-$ 时 $e^{\frac{1}{x}}\to0$，$f(x)\to-1$。左右极限存在但不相等，是跳跃间断点。`,
      rubric: [
        {text: '选出正确选项得4分，错选、多选、不选不得分', score: 4}
      ]
    },
    {
      id: 'ch1-z-q4',
      point: ['第1章 函数与极限', '抽象函数定义域（指数、对数、反三角、三角）'],
      type: 'calc',
      score: 6,
      q: String.raw`*4. 设 $f(x)$ 的定义域是 $[0,1]$，求下列函数的定义域：
(1) $f(e^x)$；
(2) $f(\ln x)$；
(3) $f(\arctan x)$；
(4) $f(\cos x)$。`,
      ans: String.raw`(1) 由 $0\le e^x\le1$ 得 $x\le0$，定义域为 $(-\infty,0]$。
(2) 由 $0\le\ln x\le1$ 得 $1\le x\le e$，定义域为 $[1,e]$。
(3) 由 $0\le\arctan x\le1$ 得 $0\le x\le\tan1$，定义域为 $[0,\tan1]$。
(4) 由 $0\le\cos x\le1$ 得 $2n\pi-\dfrac{\pi}{2}\le x\le2n\pi+\dfrac{\pi}{2}\ (n\in\mathbf{Z})$，定义域为 $\bigcup_{n\in\mathbf{Z}}\left[2n\pi-\dfrac{\pi}{2},2n\pi+\dfrac{\pi}{2}\right]$。`,
      exp: String.raw`令内层函数的值落在 $[0,1]$ 内解不等式；注意 $\arctan x$ 的单调区间与 $\cos x$ 的周期性。`,
      rubric: [
        {text: String.raw`(1) $(-\infty,0]$，1.5分`, score: 1.5},
        {text: String.raw`(2) $[1,e]$，1.5分`, score: 1.5},
        {text: String.raw`(3) $[0,\tan1]$，1.5分`, score: 1.5},
        {text: String.raw`(4) $\bigcup_{n\in\mathbf{Z}}\left[2n\pi-\dfrac{\pi}{2},2n\pi+\dfrac{\pi}{2}\right]$，1.5分`, score: 1.5}
      ]
    },
    {
      id: 'ch1-z-q5',
      point: ['第1章 函数与极限', '分段函数的复合'],
      type: 'calc',
      score: 6,
      q: String.raw`*5. 设
$$f(x)=\begin{cases}0,&x\le0,\\x,&x>0,\end{cases}\quad g(x)=\begin{cases}0,&x\le0,\\-x^2,&x>0,\end{cases}$$
求 $f[f(x)]$，$g[g(x)]$，$f[g(x)]$，$g[f(x)]$。`,
      ans: String.raw`由定义，$f(x)\ge0$，$g(x)\le0$ 对一切 $x\in\mathbf{R}$ 成立。
$f[f(x)]=\begin{cases}0,&f(x)\le0,\\f(x),&f(x)>0,\end{cases}$ 而 $f(x)\ge0$，所以 $f[f(x)]=f(x)$。
$g[g(x)]=\begin{cases}0,&g(x)\le0,\\-g^2(x),&g(x)>0,\end{cases}$ 而 $g(x)\le0$，所以 $g[g(x)]=0$。
$f[g(x)]=\begin{cases}0,&g(x)\le0,\\g(x),&g(x)>0,\end{cases}$ 而 $g(x)\le0$，所以 $f[g(x)]=0$。
$g[f(x)]=\begin{cases}0,&f(x)\le0,\\-f^2(x),&f(x)>0,\end{cases}$：当 $x\le0$ 时 $f(x)=0$，值为 $0=g(x)$；当 $x>0$ 时 $f(x)=x>0$，值为 $-x^2=g(x)$。所以 $g[f(x)]=g(x)$。`,
      exp: String.raw`先判断内层函数的值域落在哪一段，再代入外层；注意 $f$ 的值恒非负、$g$ 的值恒非正。`,
      rubric: [
        {text: String.raw`$f[f(x)]=f(x)$，1.5分`, score: 1.5},
        {text: String.raw`$g[g(x)]=0$，1.5分`, score: 1.5},
        {text: String.raw`$f[g(x)]=0$，1.5分`, score: 1.5},
        {text: String.raw`$g[f(x)]=g(x)$，1.5分`, score: 1.5}
      ]
    },
    {
      id: 'ch1-z-q6',
      point: ['第1章 函数与极限', '三角函数图像变换'],
      type: 'calc',
      score: 6,
      q: String.raw`*6. 利用 $y=\sin x$ 的图形作出下列函数的图形：
(1) $y=|\sin x|$；
(2) $y=\sin|x|$；
(3) $y=2\sin\dfrac{x}{2}$。`,
      ans: String.raw`(1) 把 $y=\sin x$ 的图形在 $x$ 轴下方的部分关于 $x$ 轴翻折到上方，$x$ 轴上方的部分不变，得到周期为 $\pi$、值域为 $[0,1]$ 的一串拱形。
(2) 因为 $\sin|-x|=\sin|x|$ 是偶函数，先画出 $y=\sin x$ 在 $x\ge0$ 的部分，再关于 $y$ 轴对称地翻到 $x<0$ 一侧，得到关于 $y$ 轴对称的波浪形。
(3) 把 $y=\sin x$ 的振幅放大为 $2$、周期由 $2\pi$ 放大为 $4\pi$，即横坐标伸长到原来的 $2$ 倍、纵坐标伸长到原来的 $2$ 倍。`,
      exp: String.raw`(1) 绝对值把负值翻正；(2) 自变量取绝对值得到偶函数，保留右侧再对称；(3) $y=A\sin\omega x$ 的振幅为 $|A|$、周期为 $\dfrac{2\pi}{|\omega|}$。`,
      rubric: [
        {text: String.raw`(1) 说明“$x$ 轴下方翻折到上方”并画出正确图形，2分`, score: 2},
        {text: String.raw`(2) 说明偶函数对称性并画出正确图形，2分`, score: 2},
        {text: String.raw`(3) 说明振幅与周期变化并画出正确图形，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-z-q7',
      point: ['第1章 函数与极限', '函数建模：圆锥体积'],
      type: 'calc',
      score: 6,
      q: String.raw`7. 把半径为 $R$ 的一圆形铁片，自圆心处剪去圆心角为 $\alpha$ 的一扇形后围成一无底圆锥。试建立这圆锥的体积 $V$ 与角 $\alpha$ 间的函数关系。`,
      ans: String.raw`剩下的扇形弧长为 $(2\pi-\alpha)R$，围成圆锥后成为底面周长，设底面半径为 $r$，则
$$2\pi r=(2\pi-\alpha)R,\quad r=\frac{(2\pi-\alpha)R}{2\pi}.$$
圆锥母线长为 $R$，高
$$h=\sqrt{R^2-r^2}=\sqrt{R^2-\frac{(2\pi-\alpha)^2R^2}{4\pi^2}}=\frac{\sqrt{4\pi\alpha-\alpha^2}}{2\pi}R.$$
所以体积
$$V=\frac{1}{3}\pi r^2h=\frac{1}{3}\pi\cdot\frac{(2\pi-\alpha)^2R^2}{4\pi^2}\cdot\frac{\sqrt{4\pi\alpha-\alpha^2}}{2\pi}R=\frac{R^3}{24\pi^2}(2\pi-\alpha)^2\sqrt{4\pi\alpha-\alpha^2},$$
定义域为 $0<\alpha<2\pi$。`,
      exp: String.raw`剪去扇形后剩余弧长等于底面周长，母线等于圆半径，再用 $h=\sqrt{R^2-r^2}$ 和 $V=\dfrac{1}{3}\pi r^2h$。`,
      rubric: [
        {text: String.raw`由弧长等于底面周长求出 $r=\dfrac{(2\pi-\alpha)R}{2\pi}$，2分`, score: 2},
        {text: String.raw`求出高 $h=\dfrac{\sqrt{4\pi\alpha-\alpha^2}}{2\pi}R$，2分`, score: 2},
        {text: String.raw`写出体积表达式并注明 $0<\alpha<2\pi$，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-z-q8',
      point: ['第1章 函数与极限', '用ε-δ定义证明函数极限'],
      type: 'calc',
      score: 4,
      q: String.raw`*8. 根据函数极限的定义证明 $\lim\limits_{x\to3}\dfrac{x^2-x-6}{x-3}=5$。`,
      ans: String.raw`当 $x\ne3$ 时，
$$\left|\frac{x^2-x-6}{x-3}-5\right|=\left|\frac{(x-3)(x+2)}{x-3}-5\right|=|x+2-5|=|x-3|.$$
对任意 $\varepsilon>0$，取 $\delta=\varepsilon$，当 $0<|x-3|<\delta$ 时 $\left|\dfrac{x^2-x-6}{x-3}-5\right|<\varepsilon$，所以极限为 $5$。`,
      exp: String.raw`约去 $(x-3)$ 后化简为 $|x-3|$，取 $\delta=\varepsilon$。`,
      rubric: [
        {text: String.raw`约分化简得 $|x-3|$，2分`, score: 2},
        {text: String.raw`取 $\delta=\varepsilon$ 并完成证明，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-z-q9',
      point: ['第1章 函数与极限', '极限综合计算（有理化、重要极限、无穷小替换）'],
      type: 'calc',
      score: 10,
      q: String.raw`9. 求下列极限：
(1) $\lim\limits_{x\to1}\dfrac{x^2-x+1}{(x-1)^2}$；
(2) $\lim\limits_{x\to+\infty}x(\sqrt{x^2+1}-x)$；
(3) $\lim\limits_{x\to\infty}\left(\dfrac{2x+3}{2x+1}\right)^{x+1}$；
(4) $\lim\limits_{x\to0}\dfrac{\tan x-\sin x}{x^3}$；
(5) $\lim\limits_{x\to0}\left(\dfrac{a^x+b^x+c^x}{3}\right)^{\frac{1}{x}}\ (a>0,b>0,c>0)$；
(6) $\lim\limits_{x\to\frac{\pi}{2}}(\sin x)^{\tan x}$；
(7) $\lim\limits_{x\to a}\dfrac{\ln x-\ln a}{x-a}\ (a>0)$；
(8) $\lim\limits_{x\to0}\dfrac{x\tan x}{\sqrt{1-x^2}-1}$。`,
      ans: String.raw`(1) 分子趋于 $1$，分母趋于 $0^+$，所以极限为 $\infty$。
(2) 有理化：$\lim\limits_{x\to+\infty}\dfrac{x}{\sqrt{x^2+1}+x}=\lim\limits_{x\to+\infty}\dfrac{1}{\sqrt{1+\frac{1}{x^2}}+1}=\dfrac{1}{2}$。
(3) $\left(\dfrac{2x+3}{2x+1}\right)^{x+1}=\left(1+\dfrac{1}{x+\frac{1}{2}}\right)^{x+1}=\left[\left(1+\dfrac{1}{x+\frac{1}{2}}\right)^{x+\frac{1}{2}}\right]^{\frac{x+1}{x+\frac{1}{2}}}$，底数部分趋于 $e$，指数趋于 $1$，所以极限为 $e$。
(4) $\tan x-\sin x=\sin x\cdot\dfrac{1-\cos x}{\cos x}\sim\dfrac{x^3}{2}$，所以原式 $=\dfrac{1}{2}$。
(5) 记 $L=\lim\limits_{x\to0}\left(\dfrac{a^x+b^x+c^x}{3}\right)^{\frac{1}{x}}$，取对数：
$$\ln L=\lim_{x\to0}\frac{1}{x}\ln\left(1+\frac{a^x+b^x+c^x-3}{3}\right)=\lim_{x\to0}\frac{1}{3}\left(\frac{a^x-1}{x}+\frac{b^x-1}{x}+\frac{c^x-1}{x}\right)=\frac{\ln a+\ln b+\ln c}{3},$$
所以 $L=(abc)^{\frac{1}{3}}$。
(6) 令 $t=x-\dfrac{\pi}{2}$，则 $\sin x=\cos t$，$\tan x=-\cot t$，当 $t\to0$ 时 $\ln\cos t\sim-\dfrac{t^2}{2}$，所以
$$\lim_{x\to\frac{\pi}{2}}\tan x\ln\sin x=\lim_{t\to0}(-\cot t)\ln\cos t=\lim_{t\to0}\frac{-\cos t}{\sin t}\cdot\left(-\frac{t^2}{2}\right)=0,$$
故原式 $=e^0=1$。
(7) 令 $x=a+t$，则
$$\lim_{x\to a}\frac{\ln x-\ln a}{x-a}=\lim_{t\to0}\frac{\ln\left(1+\frac{t}{a}\right)}{t}=\frac{1}{a}\lim_{t\to0}\ln\left(1+\frac{t}{a}\right)^{\frac{a}{t}}=\frac{1}{a}.$$
(8) 当 $x\to0$ 时 $x\tan x\sim x^2$，$\sqrt{1-x^2}-1\sim-\dfrac{x^2}{2}$，所以原式 $=\lim\limits_{x\to0}\dfrac{x^2}{-\frac{1}{2}x^2}=-2$。`,
      exp: String.raw`(1) 先判断类型；(2) 根式有理化；(3)(5)(6) 幂指函数取对数或凑第二个重要极限；(4)(8) 等价无穷小；(7) 换元后凑 $\ln(1+\Box)/\Box$。`,
      rubric: [
        {text: String.raw`(1) $\infty$，1分`, score: 1},
        {text: String.raw`(2) $\dfrac{1}{2}$，1分`, score: 1},
        {text: String.raw`(3) $e$，1分`, score: 1},
        {text: String.raw`(4) $\dfrac{1}{2}$，1分`, score: 1},
        {text: String.raw`(5) $(abc)^{\frac{1}{3}}$（取对数或凑重要极限），2分`, score: 2},
        {text: String.raw`(6) $1$，2分`, score: 2},
        {text: String.raw`(7) $\dfrac{1}{a}$，1分`, score: 1},
        {text: String.raw`(8) $-2$，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-z-q10',
      point: ['第1章 函数与极限', '分段函数连续性求参数'],
      type: 'calc',
      score: 4,
      q: String.raw`10. 设
$$f(x)=\begin{cases}x\sin\dfrac{1}{x},&x>0,\\a+x^2,&x\le0.\end{cases}$$
要使 $f(x)$ 在 $(-\infty,+\infty)$ 内连续，应当怎样选择数 $a$？`,
      ans: String.raw`在 $(-\infty,0)$ 与 $(0,+\infty)$ 内 $f(x)$ 连续，只需使 $x=0$ 处连续。
$$\lim_{x\to0^+}f(x)=\lim_{x\to0^+}x\sin\frac{1}{x}=0,\quad \lim_{x\to0^-}f(x)=\lim_{x\to0^-}(a+x^2)=a,\quad f(0)=a.$$
要连续须 $a=0$。所以取 $a=0$ 时 $f(x)$ 在 $(-\infty,+\infty)$ 内连续。`,
      exp: String.raw`分段点连续条件：左极限 $=$ 右极限 $=$ 函数值；$x\sin\dfrac{1}{x}$ 是无穷小乘有界量。`,
      rubric: [
        {text: String.raw`求右极限 $\lim\limits_{x\to0^+}x\sin\dfrac{1}{x}=0$，1.5分`, score: 1.5},
        {text: String.raw`求左极限与函数值均为 $a$，1.5分`, score: 1.5},
        {text: String.raw`得出 $a=0$，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-z-q11',
      point: ['第1章 函数与极限', '含极限的函数间断点分类'],
      type: 'calc',
      score: 5,
      q: String.raw`11. 设
$$f(x)=\lim\limits_{n\to\infty}\frac{1+x}{1+x^{2n}},$$
求 $f(x)$ 的间断点，并说明间断点所属类型。`,
      ans: String.raw`当 $|x|<1$ 时 $x^{2n}\to0$，$f(x)=1+x$；
当 $|x|>1$ 时 $x^{2n}\to+\infty$，$f(x)=0$；
当 $x=-1$ 时分子为 $0$，$f(-1)=0$；
当 $x=1$ 时 $f(1)=\dfrac{2}{2}=1$。
所以
$$f(x)=\begin{cases}1+x,&|x|<1,\\0,&|x|>1\text{ 或 }x=-1,\\1,&x=1.\end{cases}$$
$x=-1$ 处：左极限 $0$，右极限 $\lim\limits_{x\to-1^+}(1+x)=0$，且 $f(-1)=0$，连续。
$x=1$ 处：左极限 $\lim\limits_{x\to1^-}(1+x)=2$，右极限 $0$，左右极限不等，所以 $x=1$ 是跳跃间断点（第一类）。`,
      exp: String.raw`先按 $|x|<1$、$|x|>1$、$x=\pm1$ 求出 $f(x)$ 的表达式，再检查分段点。`,
      rubric: [
        {text: String.raw`正确求出分段表达式（含 $x=\pm1$ 的取值），2分`, score: 2},
        {text: String.raw`说明 $x=-1$ 处连续，1分`, score: 1},
        {text: String.raw`$x=1$ 处左右极限为 $2$ 与 $0$，判断为跳跃间断点，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-z-q12',
      point: ['第1章 函数与极限', '夹逼准则证明n项和极限'],
      type: 'calc',
      score: 4,
      q: String.raw`12. 证明
$$\lim_{n\to\infty}\left(\frac{1}{\sqrt{n^2+1}}+\frac{1}{\sqrt{n^2+2}}+\cdots+\frac{1}{\sqrt{n^2+n}}\right)=1.$$`,
      ans: String.raw`括号内 $n$ 项中，最大项为 $\dfrac{1}{\sqrt{n^2+1}}$，最小项为 $\dfrac{1}{\sqrt{n^2+n}}$，所以
$$\frac{n}{\sqrt{n^2+n}}<\frac{1}{\sqrt{n^2+1}}+\frac{1}{\sqrt{n^2+2}}+\cdots+\frac{1}{\sqrt{n^2+n}}<\frac{n}{\sqrt{n^2+1}}<1.$$
而
$$\lim_{n\to\infty}\frac{n}{\sqrt{n^2+n}}=\lim_{n\to\infty}\frac{1}{\sqrt{1+\frac{1}{n}}}=1,\quad \lim_{n\to\infty}1=1,$$
由夹逼准则，原极限为 $1$。`,
      exp: String.raw`$n$ 项和用夹逼准则：用最小项乘 $n$ 作下界，用 $1$ 作上界。`,
      rubric: [
        {text: String.raw`写出下界 $\dfrac{n}{\sqrt{n^2+n}}$ 与上界 $1$，2分`, score: 2},
        {text: String.raw`说明下界极限为 $1$，用夹逼准则得出结论，2分`, score: 2}
      ]
    },
    {
      id: 'ch1-z-q13',
      point: ['第1章 函数与极限', '零点定理证明方程有根'],
      type: 'calc',
      score: 4,
      q: String.raw`13. 证明方程 $\sin x+x+1=0$ 在开区间 $\left(-\dfrac{\pi}{2},\dfrac{\pi}{2}\right)$ 内至少有一个根。`,
      ans: String.raw`设 $f(x)=\sin x+x+1$，则 $f(x)$ 在 $\left[-\dfrac{\pi}{2},\dfrac{\pi}{2}\right]$ 上连续，且
$$f\left(-\frac{\pi}{2}\right)=-1-\frac{\pi}{2}+1=-\frac{\pi}{2}<0,\quad f\left(\frac{\pi}{2}\right)=1+\frac{\pi}{2}+1=\frac{\pi}{2}+2>0.$$
由零点定理，存在 $\xi\in\left(-\dfrac{\pi}{2},\dfrac{\pi}{2}\right)$ 使 $f(\xi)=0$，即 $\sin\xi+\xi+1=0$，所以方程在开区间内至少有一个根。`,
      exp: String.raw`设 $f(x)=\sin x+x+1$，验证区间两端异号后用零点定理。`,
      rubric: [
        {text: String.raw`设 $f(x)=\sin x+x+1$ 并说明连续，1分`, score: 1},
        {text: String.raw`算出 $f\left(-\dfrac{\pi}{2}\right)=-\dfrac{\pi}{2}<0$，$f\left(\dfrac{\pi}{2}\right)=\dfrac{\pi}{2}+2>0$，2分`, score: 2},
        {text: String.raw`用零点定理得出结论，1分`, score: 1}
      ]
    },
    {
      id: 'ch1-z-q14',
      point: ['第1章 函数与极限', '斜渐近线的求法与证明'],
      type: 'calc',
      score: 8,
      q: String.raw`14. 如果存在直线 $L:y=kx+b$，使得当 $x\to\infty$（或 $x\to+\infty$，$x\to-\infty$）时，曲线 $y=f(x)$ 上的动点 $M(x,y)$ 到直线 $L$ 的距离 $d(M,L)\to0$，则称 $L$ 为曲线 $y=f(x)$ 的渐近线。当直线 $L$ 的斜率 $k\ne0$ 时，称 $L$ 为斜渐近线。
(1) 证明：直线 $L:y=kx+b$ 为曲线 $y=f(x)$ 的渐近线的充分必要条件是
$$k=\lim_{x\to\infty}\frac{f(x)}{x},\quad b=\lim_{x\to\infty}[f(x)-kx]$$
（极限过程也可换为 $x\to+\infty$ 或 $x\to-\infty$）。
(2) 求曲线 $y=(2x-1)e^{\frac{1}{x}}$ 的斜渐近线。`,
      ans: String.raw`(1) 只证 $x\to+\infty$ 的情形，其余类似。
必要性：设 $L:y=kx+b$ 是曲线 $y=f(x)$ 当 $x\to+\infty$ 时的渐近线，则 $d(M,L)\to0$。点 $M(x,f(x))$ 到直线 $kx-y+b=0$ 的距离为
$$d=\frac{|f(x)-(kx+b)|}{\sqrt{1+k^2}},$$
所以 $d\to0$ 等价于 $\lim\limits_{x\to+\infty}[f(x)-kx-b]=0$。于是
$$\lim_{x\to+\infty}[f(x)-kx]=\lim_{x\to+\infty}\{[f(x)-kx-b]+b\}=b,$$
$$\lim_{x\to+\infty}\frac{f(x)}{x}=\lim_{x\to+\infty}\left\{\frac{1}{x}[f(x)-kx]+k\right\}=k.$$
充分性：若上述两式成立，则 $b=\lim\limits_{x\to+\infty}[f(x)-kx]$，即 $\lim\limits_{x\to+\infty}[f(x)-kx-b]=0$，从而 $d=\dfrac{|f(x)-kx-b|}{\sqrt{1+k^2}}\to0$，所以 $L$ 是渐近线。$k=0$ 时上述推导同样适用，得到水平渐近线。
(2) 对 $f(x)=(2x-1)e^{\frac{1}{x}}$，
$$k=\lim_{x\to\infty}\frac{f(x)}{x}=\lim_{x\to\infty}\left(2-\frac{1}{x}\right)e^{\frac{1}{x}}=2.$$
$$b=\lim_{x\to\infty}[f(x)-2x]=\lim_{x\to\infty}\left[(2x-1)e^{\frac{1}{x}}-2x\right]=\lim_{x\to\infty}2x\left(e^{\frac{1}{x}}-1\right)-\lim_{x\to\infty}e^{\frac{1}{x}}.$$
令 $u=\dfrac{1}{x}$，则 $2x\left(e^{\frac{1}{x}}-1\right)=2\cdot\dfrac{e^u-1}{u}\to2$，又 $e^{\frac{1}{x}}\to1$，所以 $b=2-1=1$。
故斜渐近线为 $y=2x+1$。`,
      exp: String.raw`距离趋于 $0$ 等价于 $|f(x)-(kx+b)|\to0$；必要性通过“减 $b$ 再除以 $x$”分别求出 $k,b$，充分性反过来。`,
      rubric: [
        {text: String.raw`(1) 必要性：由 $d\to0$ 得 $f(x)-kx-b\to0$，再分别求出 $b$ 与 $k$，3分`, score: 3},
        {text: String.raw`(1) 充分性：由两式推出 $d\to0$，并说明 $k=0$ 也成立，2分`, score: 2},
        {text: String.raw`(2) 求出 $k=2$，1分`, score: 1},
        {text: String.raw`(2) 求出 $b=1$（含换元求极限），1.5分`, score: 1.5},
        {text: String.raw`(2) 写出斜渐近线 $y=2x+1$，0.5分`, score: 0.5}
      ]
    }
  ]
};
