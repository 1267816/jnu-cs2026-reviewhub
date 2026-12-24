/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch1-9',
  name: '习题 1-9 连续函数的运算与初等函数的连续性',
  questions: [
    {
      id: 'o-ch1-9-q1',
      src: 'ch1-9-q1',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'choice',
      score: 2,
      q: String.raw`设 $f(x)=\dfrac{x^3+3x^2-x-3}{x^2+x-6}$，则 $\lim\limits_{x\to0}f(x)=$______。`,
      opts: [String.raw`$-29$`, String.raw`$\dfrac{1}{2}$`, String.raw`$\dfrac{3}{4}$`, String.raw`$\dfrac{5}{4}$`],
      ans: 'B',
      exp: String.raw`初等函数在定义区间内连续，间断点就是分母为零的点；求极限前先约去公因式 $(x+3)$。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q3-s1',
      src: 'ch1-9-q3',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'choice',
      score: 1,
      q: String.raw`3. 求下列极限：
$\lim\limits_{x\to0}\sqrt{x^2-2x+5}$
（　）`,
      opts: [String.raw`$\lim\limits_{x\to\frac{\pi}{6}}\ln(2\cos2x)=\ln\left(2\cos\dfrac{\pi}{3}\right)=\ln1=0$`, String.raw`$\lim\limits_{\alpha\to\frac{\pi}{4}}(\sin2\alpha)^3=\left(\sin\dfrac{\pi}{2}\right)^3=1$`, String.raw`$\lim\limits_{x\to0}\sqrt{x^2-2x+5}=\sqrt{0-0+5}=\sqrt5$`, String.raw`$=\lim\limits_{x\to0}\dfrac{-\frac{1}{3}x^2}{x\cdot x}=-\dfrac{1}{3}$`],
      ans: 'C',
      exp: String.raw`先判断类型：能直接代入的用连续性；$\dfrac{0}{0}$ 型用有理化、和差化积或等价无穷小。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q3-s2',
      src: 'ch1-9-q3',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`3. 求下列极限：
$\lim\limits_{\alpha\to\frac{\pi}{4}}(\sin2\alpha)^3$
______`,
      ans: String.raw`$\lim\limits_{\alpha\to\frac{\pi}{4}}(\sin2\alpha)^3=\left(\sin\dfrac{\pi}{2}\right)^3=1$。`,
      exp: String.raw`先判断类型：能直接代入的用连续性；$\dfrac{0}{0}$ 型用有理化、和差化积或等价无穷小。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q3-s3',
      src: 'ch1-9-q3',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'choice',
      score: 1,
      q: String.raw`3. 求下列极限：
$\lim\limits_{x\to\frac{\pi}{6}}\ln(2\cos2x)$
（　）`,
      opts: [String.raw`$\lim\limits_{x\to\frac{\pi}{6}}\ln(2\cos2x)=\ln\left(2\cos\dfrac{\pi}{3}\right)=\ln1=0$`, String.raw`$\lim\limits_{x\to0}\sqrt{x^2-2x+5}=\sqrt{0-0+5}=\sqrt5$`, String.raw`$\lim\limits_{\alpha\to\frac{\pi}{4}}(\sin2\alpha)^3=\left(\sin\dfrac{\pi}{2}\right)^3=1$`, String.raw`$=\lim\limits_{x\to0}\dfrac{-\frac{1}{3}x^2}{x\cdot x}=-\dfrac{1}{3}$`],
      ans: 'A',
      exp: String.raw`先判断类型：能直接代入的用连续性；$\dfrac{0}{0}$ 型用有理化、和差化积或等价无穷小。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q3-s4',
      src: 'ch1-9-q3',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`3. 求下列极限：
$\lim\limits_{x\to0}\dfrac{\sqrt{x+1}-1}{x}$
______`,
      ans: String.raw`分子有理化：$\lim\limits_{x\to0}\dfrac{\sqrt{x+1}-1}{x}=\lim\limits_{x\to0}\dfrac{x}{x(\sqrt{x+1}+1)}=\lim\limits_{x\to0}\dfrac{1}{\sqrt{x+1}+1}=\dfrac{1}{2}$。`,
      exp: String.raw`先判断类型：能直接代入的用连续性；$\dfrac{0}{0}$ 型用有理化、和差化积或等价无穷小。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q3-s5',
      src: 'ch1-9-q3',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'choice',
      score: 1,
      q: String.raw`3. 求下列极限：
$\lim\limits_{x\to1}\dfrac{\sqrt{5x-4}-\sqrt{x}}{x-1}$
（　）`,
      opts: [String.raw`$\lim\limits_{x\to0}\dfrac{\sqrt{x+1}-1}{x}=\lim\limits_{x\to0}\dfrac{x}{x(\sqrt{x+1}+1)}=\lim\limits_{x\to0}\dfrac{1}{\sqrt{x+1}+1}=\dfrac{1}{2}$`, String.raw`$$\lim_{x\to\alpha}\frac{2\sin\frac{x-\alpha}{2}\cos\frac{x+\alpha}{2}}{x-\alpha}=\lim_{x\to\alpha}\frac{\sin\frac{x-\alpha}{2}}{\frac{x-\alpha}{2}}\cdot\lim_{x\to\alpha}\cos\frac{x+\alpha}{2}=\cos\alpha.$$`, String.raw`$$\lim_{x\to1}\frac{\sqrt{5x-4}-\sqrt{x}}{x-1}=\lim_{x\to1}\frac{4(x-1)}{(x-1)(\sqrt{5x-4}+\sqrt{x})}=\lim_{x\to1}\frac{4}{\sqrt{5x-4}+\sqrt{x}}=2.$$`, String.raw`$$\lim_{x\to+\infty}\frac{(x^2+x)-(x^2-x)}{\sqrt{x^2+x}+\sqrt{x^2-x}}=\lim_{x\to+\infty}\frac{2x}{\sqrt{x^2+x}+\sqrt{x^2-x}}=\lim_{x\to+\infty}\frac{2}{\sqrt{1+\frac{1}{x}}+\sqrt{1-\frac{1}{x}}}=1.$$`],
      ans: 'C',
      exp: String.raw`先判断类型：能直接代入的用连续性；$\dfrac{0}{0}$ 型用有理化、和差化积或等价无穷小。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q3-s6',
      src: 'ch1-9-q3',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`3. 求下列极限：
$\lim\limits_{x\to\alpha}\dfrac{\sin x-\sin\alpha}{x-\alpha}$
______`,
      ans: String.raw`用和差化积：
$$\lim_{x\to\alpha}\frac{2\sin\frac{x-\alpha}{2}\cos\frac{x+\alpha}{2}}{x-\alpha}=\lim_{x\to\alpha}\frac{\sin\frac{x-\alpha}{2}}{\frac{x-\alpha}{2}}\cdot\lim_{x\to\alpha}\cos\frac{x+\alpha}{2}=\cos\alpha.$$`,
      exp: String.raw`先判断类型：能直接代入的用连续性；$\dfrac{0}{0}$ 型用有理化、和差化积或等价无穷小。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q3-s7',
      src: 'ch1-9-q3',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'choice',
      score: 1,
      q: String.raw`3. 求下列极限：
$\lim\limits_{x\to+\infty}(\sqrt{x^2+x}-\sqrt{x^2-x})$
（　）`,
      opts: [String.raw`$$\lim_{x\to+\infty}\frac{(x^2+x)-(x^2-x)}{\sqrt{x^2+x}+\sqrt{x^2-x}}=\lim_{x\to+\infty}\frac{2x}{\sqrt{x^2+x}+\sqrt{x^2-x}}=\lim_{x\to+\infty}\frac{2}{\sqrt{1+\frac{1}{x}}+\sqrt{1-\frac{1}{x}}}=1.$$`, String.raw`$$\lim_{x\to\alpha}\frac{2\sin\frac{x-\alpha}{2}\cos\frac{x+\alpha}{2}}{x-\alpha}=\lim_{x\to\alpha}\frac{\sin\frac{x-\alpha}{2}}{\frac{x-\alpha}{2}}\cdot\lim_{x\to\alpha}\cos\frac{x+\alpha}{2}=\cos\alpha.$$`, String.raw`$$\lim_{x\to1}\frac{\sqrt{5x-4}-\sqrt{x}}{x-1}=\lim_{x\to1}\frac{4(x-1)}{(x-1)(\sqrt{5x-4}+\sqrt{x})}=\lim_{x\to1}\frac{4}{\sqrt{5x-4}+\sqrt{x}}=2.$$`, String.raw`$\lim\limits_{x\to0}\dfrac{\sqrt{x+1}-1}{x}=\lim\limits_{x\to0}\dfrac{x}{x(\sqrt{x+1}+1)}=\lim\limits_{x\to0}\dfrac{1}{\sqrt{x+1}+1}=\dfrac{1}{2}$`],
      ans: 'A',
      exp: String.raw`先判断类型：能直接代入的用连续性；$\dfrac{0}{0}$ 型用有理化、和差化积或等价无穷小。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q3-s8',
      src: 'ch1-9-q3',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`3. 求下列极限：
$\lim\limits_{x\to0}\dfrac{\left(1-\frac{1}{2}x^2\right)^{\frac{2}{3}}-1}{x\ln(1+x)}$
______`,
      ans: String.raw`当 $x\to0$ 时，$\left(1-\dfrac{1}{2}x^2\right)^{\frac{2}{3}}-1\sim\dfrac{2}{3}\cdot\left(-\dfrac{1}{2}x^2\right)=-\dfrac{1}{3}x^2$，$\ln(1+x)\sim x$，所以原式 $=\lim\limits_{x\to0}\dfrac{-\frac{1}{3}x^2}{x\cdot x}=-\dfrac{1}{3}$。`,
      exp: String.raw`先判断类型：能直接代入的用连续性；$\dfrac{0}{0}$ 型用有理化、和差化积或等价无穷小。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q4-s1',
      src: 'ch1-9-q4',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 1,
      q: String.raw`4. 求下列极限：
$\lim\limits_{x\to\infty}e^{\frac{1}{x}}$
（　）`,
      opts: [String.raw`$\lim\limits_{x\to0}\ln\dfrac{\sin x}{x}=\ln1=0$`, String.raw`$y=\dfrac{1}{3}\arcsin\dfrac{x}{2},\ x\in[-2,2]$`, String.raw`$\lim\limits_{x\to\infty}e^{\frac{1}{x}}=e^{0}=1$`, String.raw`$y=\log_2\dfrac{x}{1-x},\ x\in(0,1)$`],
      ans: 'C',
      exp: String.raw`幂指函数化为 $e^{\lim}$ 或凑 $(1+\Box)^{1/\Box}$；根式先有理化；$e^{f(x)}-1\sim f(x)$、$\ln(1+\Box)\sim\Box$、$(1+\Box)^a-1\sim a\Box$ 是常用等价无穷小。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q4-s2',
      src: 'ch1-9-q4',
      point: ['第1章 函数与极限', '函数'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`4. 求下列极限：
$\lim\limits_{x\to0}\ln\dfrac{\sin x}{x}$
______`,
      ans: String.raw`$\lim\limits_{x\to0}\ln\dfrac{\sin x}{x}=\ln1=0$。`,
      exp: String.raw`幂指函数化为 $e^{\lim}$ 或凑 $(1+\Box)^{1/\Box}$；根式先有理化；$e^{f(x)}-1\sim f(x)$、$\ln(1+\Box)\sim\Box$、$(1+\Box)^a-1\sim a\Box$ 是常用等价无穷小。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q4-s3',
      src: 'ch1-9-q4',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 1,
      q: String.raw`4. 求下列极限：
$\lim\limits_{x\to\infty}\left(1+\dfrac{1}{x}\right)^{\frac{x}{2}}$
（　）`,
      opts: [String.raw`$\lim\limits_{x\to\infty}\left(1+\dfrac{1}{x}\right)^{\frac{x}{2}}=\left[\lim\limits_{x\to\infty}\left(1+\dfrac{1}{x}\right)^{x}\right]^{\frac{1}{2}}=e^{\frac{1}{2}}=\sqrt{e}$`, String.raw`$$\lim_{x\to e}\frac{\ln x-1}{x-e}=\lim_{t\to0}\frac{\ln\left(1+\frac{t}{e}\right)}{t}=\frac{1}{e}\lim_{t\to0}\ln\left(1+\frac{t}{e}\right)^{\frac{e}{t}}=\frac{1}{e}.$$`, String.raw`$\lim\limits_{x\to0}(1+3\tan^2x)^{\cot^2x}=\lim\limits_{x\to0}\left[(1+3\tan^2x)^{\frac{1}{3\tan^2x}}\right]^{3}=e^{3}$`, String.raw`$$\lim_{x\to\infty}\left(1-\frac{3}{6+x}\right)^{\frac{x-1}{2}}=\lim_{x\to\infty}\left[\left(1-\frac{3}{6+x}\right)^{-\frac{6+x}{3}}\right]^{-\frac{3(x-1)}{2(6+x)}}=e^{-\frac{3}{2}}.$$`],
      ans: 'A',
      exp: String.raw`幂指函数化为 $e^{\lim}$ 或凑 $(1+\Box)^{1/\Box}$；根式先有理化；$e^{f(x)}-1\sim f(x)$、$\ln(1+\Box)\sim\Box$、$(1+\Box)^a-1\sim a\Box$ 是常用等价无穷小。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q4-s4',
      src: 'ch1-9-q4',
      point: ['第1章 函数与极限', '函数'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`4. 求下列极限：
$\lim\limits_{x\to0}(1+3\tan^2x)^{\cot^2x}$
______`,
      ans: String.raw`$\lim\limits_{x\to0}(1+3\tan^2x)^{\cot^2x}=\lim\limits_{x\to0}\left[(1+3\tan^2x)^{\frac{1}{3\tan^2x}}\right]^{3}=e^{3}$。`,
      exp: String.raw`幂指函数化为 $e^{\lim}$ 或凑 $(1+\Box)^{1/\Box}$；根式先有理化；$e^{f(x)}-1\sim f(x)$、$\ln(1+\Box)\sim\Box$、$(1+\Box)^a-1\sim a\Box$ 是常用等价无穷小。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q4-s5',
      src: 'ch1-9-q4',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 1,
      q: String.raw`4. 求下列极限：
$\lim\limits_{x\to\infty}\left(\dfrac{3+x}{6+x}\right)^{\frac{x-1}{2}}$
（　）`,
      opts: [String.raw`$\lim\limits_{x\to0}(1+3\tan^2x)^{\cot^2x}=\lim\limits_{x\to0}\left[(1+3\tan^2x)^{\frac{1}{3\tan^2x}}\right]^{3}=e^{3}$`, String.raw`$\lim\limits_{x\to\infty}\left(1+\dfrac{1}{x}\right)^{\frac{x}{2}}=\left[\lim\limits_{x\to\infty}\left(1+\dfrac{1}{x}\right)^{x}\right]^{\frac{1}{2}}=e^{\frac{1}{2}}=\sqrt{e}$`, String.raw`$$\lim_{x\to\infty}\left(1-\frac{3}{6+x}\right)^{\frac{x-1}{2}}=\lim_{x\to\infty}\left[\left(1-\frac{3}{6+x}\right)^{-\frac{6+x}{3}}\right]^{-\frac{3(x-1)}{2(6+x)}}=e^{-\frac{3}{2}}.$$`, String.raw`$$\lim_{x\to e}\frac{\ln x-1}{x-e}=\lim_{t\to0}\frac{\ln\left(1+\frac{t}{e}\right)}{t}=\frac{1}{e}\lim_{t\to0}\ln\left(1+\frac{t}{e}\right)^{\frac{e}{t}}=\frac{1}{e}.$$`],
      ans: 'C',
      exp: String.raw`幂指函数化为 $e^{\lim}$ 或凑 $(1+\Box)^{1/\Box}$；根式先有理化；$e^{f(x)}-1\sim f(x)$、$\ln(1+\Box)\sim\Box$、$(1+\Box)^a-1\sim a\Box$ 是常用等价无穷小。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q4-s6',
      src: 'ch1-9-q4',
      point: ['第1章 函数与极限', '函数'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`4. 求下列极限：
$\lim\limits_{x\to0}\dfrac{\sqrt{1+\tan x}-\sqrt{1+\sin x}}{x\sqrt{1+\sin^2x}-x}$
______`,
      ans: String.raw`分子有理化：
$$\lim_{x\to0}\frac{\tan x-\sin x}{x(\sqrt{1+\sin^2x}-1)(\sqrt{1+\tan x}+\sqrt{1+\sin x})}.$$
其中 $\tan x-\sin x\sim\dfrac{x^3}{2}$，$\sqrt{1+\sin^2x}-1\sim\dfrac{x^2}{2}$，$\sqrt{1+\tan x}+\sqrt{1+\sin x}\to2$，所以原式 $=\lim\limits_{x\to0}\dfrac{\frac{1}{2}x^3}{x\cdot\frac{1}{2}x^2\cdot2}=\dfrac{1}{2}$。`,
      exp: String.raw`幂指函数化为 $e^{\lim}$ 或凑 $(1+\Box)^{1/\Box}$；根式先有理化；$e^{f(x)}-1\sim f(x)$、$\ln(1+\Box)\sim\Box$、$(1+\Box)^a-1\sim a\Box$ 是常用等价无穷小。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q4-s7',
      src: 'ch1-9-q4',
      point: ['第1章 函数与极限', '函数'],
      type: 'choice',
      score: 1,
      q: String.raw`4. 求下列极限：
$\lim\limits_{x\to e}\dfrac{\ln x-1}{x-e}$
（　）`,
      opts: [String.raw`$$\lim_{x\to e}\frac{\ln x-1}{x-e}=\lim_{t\to0}\frac{\ln\left(1+\frac{t}{e}\right)}{t}=\frac{1}{e}\lim_{t\to0}\ln\left(1+\frac{t}{e}\right)^{\frac{e}{t}}=\frac{1}{e}.$$`, String.raw`$\lim\limits_{x\to\infty}\left(1+\dfrac{1}{x}\right)^{\frac{x}{2}}=\left[\lim\limits_{x\to\infty}\left(1+\dfrac{1}{x}\right)^{x}\right]^{\frac{1}{2}}=e^{\frac{1}{2}}=\sqrt{e}$`, String.raw`$\lim\limits_{x\to0}(1+3\tan^2x)^{\cot^2x}=\lim\limits_{x\to0}\left[(1+3\tan^2x)^{\frac{1}{3\tan^2x}}\right]^{3}=e^{3}$`, String.raw`$$\lim_{x\to\infty}\left(1-\frac{3}{6+x}\right)^{\frac{x-1}{2}}=\lim_{x\to\infty}\left[\left(1-\frac{3}{6+x}\right)^{-\frac{6+x}{3}}\right]^{-\frac{3(x-1)}{2(6+x)}}=e^{-\frac{3}{2}}.$$`],
      ans: 'A',
      exp: String.raw`幂指函数化为 $e^{\lim}$ 或凑 $(1+\Box)^{1/\Box}$；根式先有理化；$e^{f(x)}-1\sim f(x)$、$\ln(1+\Box)\sim\Box$、$(1+\Box)^a-1\sim a\Box$ 是常用等价无穷小。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q4-s8',
      src: 'ch1-9-q4',
      point: ['第1章 函数与极限', '函数'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`4. 求下列极限：
$\lim\limits_{x\to0}\dfrac{e^{3x}-e^{2x}-e^x+1}{\sqrt[3]{(1-x)(1+x)}-1}$
______`,
      ans: String.raw`分子分解因式：$e^{3x}-e^{2x}-e^x+1=(e^{2x}-1)(e^x-1)\sim2x\cdot x=2x^2$；
分母 $\sqrt[3]{1-x^2}-1\sim-\dfrac{1}{3}x^2$。所以原式 $=\lim\limits_{x\to0}\dfrac{2x^2}{-\frac{1}{3}x^2}=-6$。`,
      exp: String.raw`幂指函数化为 $e^{\lim}$ 或凑 $(1+\Box)^{1/\Box}$；根式先有理化；$e^{f(x)}-1\sim f(x)$、$\ln(1+\Box)\sim\Box$、$(1+\Box)^a-1\sim a\Box$ 是常用等价无穷小。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q5-s1',
      src: 'ch1-9-q5',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'tf',
      score: 2,
      q: String.raw`5. 设 $f(x)$ 在 $\mathbf{R}$ 上连续，且 $f(x)\ne0$，$\varphi(x)$ 在 $\mathbf{R}$ 上有定义，且有间断点，则下列陈述中，哪些是对的，哪些是错的？如果是对的，试说明理由；如果是错的，试给出一个反例。
$\varphi[f(x)]$ 必有间断点（判断对错）`,
      ans: false,
      exp: String.raw`复合函数的连续性需要“内层连续、外层在对应点连续”两个条件；反例可从符号函数、狄利克雷型函数构造。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q5-s2',
      src: 'ch1-9-q5',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'tf',
      score: 2,
      q: String.raw`5. 设 $f(x)$ 在 $\mathbf{R}$ 上连续，且 $f(x)\ne0$，$\varphi(x)$ 在 $\mathbf{R}$ 上有定义，且有间断点，则下列陈述中，哪些是对的，哪些是错的？如果是对的，试说明理由；如果是错的，试给出一个反例。
$[\varphi(x)]^2$ 必有间断点（判断对错）`,
      ans: false,
      exp: String.raw`复合函数的连续性需要“内层连续、外层在对应点连续”两个条件；反例可从符号函数、狄利克雷型函数构造。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q5-s3',
      src: 'ch1-9-q5',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'tf',
      score: 2,
      q: String.raw`5. 设 $f(x)$ 在 $\mathbf{R}$ 上连续，且 $f(x)\ne0$，$\varphi(x)$ 在 $\mathbf{R}$ 上有定义，且有间断点，则下列陈述中，哪些是对的，哪些是错的？如果是对的，试说明理由；如果是错的，试给出一个反例。
$f[\varphi(x)]$ 未必有间断点（判断对错）`,
      ans: true,
      exp: String.raw`复合函数的连续性需要“内层连续、外层在对应点连续”两个条件；反例可从符号函数、狄利克雷型函数构造。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q5-s4',
      src: 'ch1-9-q5',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'tf',
      score: 2,
      q: String.raw`5. 设 $f(x)$ 在 $\mathbf{R}$ 上连续，且 $f(x)\ne0$，$\varphi(x)$ 在 $\mathbf{R}$ 上有定义，且有间断点，则下列陈述中，哪些是对的，哪些是错的？如果是对的，试说明理由；如果是错的，试给出一个反例。
$\dfrac{\varphi(x)}{f(x)}$ 必有间断点（判断对错）`,
      ans: true,
      exp: String.raw`复合函数的连续性需要“内层连续、外层在对应点连续”两个条件；反例可从符号函数、狄利克雷型函数构造。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q6',
      src: 'ch1-9-q6',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'choice',
      score: 2,
      q: String.raw`设 $f(x)=\begin{cases}e^x,&x<0,\\a+x,&x\ge0.\end{cases}$ 若 $f(x)$ 在 $(-\infty,+\infty)$ 内连续，则 $a=$______。`,
      opts: [String.raw`$0$`, String.raw`$2$`, String.raw`$1$`, String.raw`$-1$`],
      ans: 'C',
      exp: String.raw`分段点处连续 $\iff$ 左极限 $=$ 右极限 $=$ 函数值。`,
      rubric: []
    }
  ]
};
