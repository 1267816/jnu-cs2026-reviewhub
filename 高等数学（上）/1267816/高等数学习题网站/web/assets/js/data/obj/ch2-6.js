/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch2-6',
  name: '总习题二',
  questions: [
    {
      id: 'o-ch2-6-q1',
      src: 'ch2-6-q1',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 2,
      q: String.raw`$f(x)$ 在点 $x_0$ 可导是 $f(x)$ 在点 $x_0$ 连续的（　）。`,
      opts: [String.raw`充分而不必要条件`, String.raw`必要而不充分条件`, String.raw`充分必要条件`, String.raw`既不充分也不必要条件`],
      ans: 'A',
      exp: String.raw`可导必连续，连续不一定可导；结合具体条件判断充分、必要或充分必要。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q2',
      src: 'ch2-6-q2',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 2,
      q: String.raw`设 $f(x)=x(x+1)(x+2)\cdots(x+n)$（$n\geqslant2$），则 $f'(0)=$______。`,
      opts: [String.raw`$n!$`, String.raw`$12$`, String.raw`$(2,4)$`, String.raw`$\dfrac{v_0}{g}$`],
      ans: 'A',
      exp: String.raw`用乘积求导公式或导数定义，注意含因子 $x$ 时在 $x=0$ 处的值。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q3',
      src: 'ch2-6-q3',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 3,
      q: String.raw`设 $f(x)$ 在 $x=a$ 的某邻域内有定义，则 $f(x)$ 在 $x=a$ 处可导的一个充分条件是（　）。`,
      opts: [String.raw`$\lim\limits_{h\to+\infty}h\left[f\left(a+\dfrac{1}{h}\right)-f(a)\right]$ 存在`, String.raw`$\lim\limits_{h\to0}\dfrac{f(a+2h)-f(a+h)}{h}$ 存在`, String.raw`$\lim\limits_{h\to0}\dfrac{f(a+h)-f(a-h)}{2h}$ 存在`, String.raw`$\lim\limits_{h\to0}\dfrac{f(a)-f(a-h)}{h}$ 存在`],
      ans: 'D',
      exp: String.raw`用导数定义判断哪个极限能推出 $\lim\limits_{h\to0}\dfrac{f(a+h)-f(a)}{h}$ 存在。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q6-s1',
      src: 'ch2-6-q6',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`求下列函数 $f(x)$ 的 $f'_+(0)$ 及 $f'_-(0)$，又 $f'(0)$ 是否存在：
$f(x)=\begin{cases}
\sin x, & x<0,\\
\ln(1+x), & x\geqslant0;
\end{cases}$
______`,
      ans: String.raw`$f'_-(0)=\lim\limits_{x\to0^-}\dfrac{f(x)-f(0)}{x-0}=\lim\limits_{x\to0^-}\dfrac{\sin x}{x}=1$，
$f'_+(0)=\lim\limits_{x\to0^+}\dfrac{f(x)-f(0)}{x-0}=\lim\limits_{x\to0^+}\dfrac{\ln(1+x)}{x}=1$.
由 $f'_-(0)=f'_+(0)=1$ 知 $f'(0)=f'_-(0)=f'_+(0)=1$.`,
      exp: String.raw`分别按定义求左右导数，再判断是否相等。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q6-s2',
      src: 'ch2-6-q6',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 5,
      q: String.raw`求下列函数 $f(x)$ 的 $f'_+(0)$ 及 $f'_-(0)$，又 $f'(0)$ 是否存在：
$f(x)=\begin{cases}
\dfrac{x}{1+\mathrm{e}^{\frac{1}{x}}}, & x\neq0,\\
0, & x=0.
\end{cases}$
（　）`,
      opts: [String.raw`$f'(0)$`, String.raw`$\dfrac{v_0}{g}$`, String.raw`$207360$`, String.raw`$4-\dfrac{1}{x^2}$`],
      ans: 'A',
      exp: String.raw`分别按定义求左右导数，再判断是否相等。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q8-s1',
      src: 'ch2-6-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 2,
      q: String.raw`求下列函数的导数：
$y=\arcsin(\sin x)$
（　）`,
      opts: [String.raw`$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{\mathrm{d}y}{\mathrm{d}t}}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{3bt^2}{2at}=\dfrac{3b}{2a}t$`, String.raw`$y'=\dfrac{1}{\sqrt{1-\sin^2 x}}\cos x=\dfrac{\cos x}{|\cos x|}$`, String.raw`$y'=\dfrac{1}{\sec x+\tan x}(\sec x\tan x+\sec^2 x)=\sec x$`, String.raw`$y'=\dfrac{1}{\csc x-\cot x}(-\csc x\cot x+\csc^2 x)=\csc x$`],
      ans: 'B',
      exp: String.raw`综合使用复合、对数、反三角求导；二阶与高阶导数逐次求或找规律。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q8-s2',
      src: 'ch2-6-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 2,
      q: String.raw`求下列函数的导数：
$y=\arctan\dfrac{1+x}{1-x}$
______`,
      ans: String.raw`$y'=\dfrac{1}{1+\left(\dfrac{1+x}{1-x}\right)^2}\cdot\dfrac{(1-x)+(1+x)}{(1-x)^2}=\dfrac{1}{1+x^2}$`,
      exp: String.raw`综合使用复合、对数、反三角求导；二阶与高阶导数逐次求或找规律。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q8-s3',
      src: 'ch2-6-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 2,
      q: String.raw`求下列函数的导数：
$y=\ln\tan\dfrac{x}{2}-\cos x\cdot\ln\tan x$
（　）`,
      opts: [String.raw`$=\dfrac{1}{1+2\mathrm{sh}^2 x}$`, String.raw`$y^{(n)}=(n+x)\mathrm{e}^x$`, String.raw`$$=\sin x\cdot\ln\tan x.$$`, String.raw`$$=-4\mathrm{e}^x\cos x.$$`],
      ans: 'C',
      exp: String.raw`综合使用复合、对数、反三角求导；二阶与高阶导数逐次求或找规律。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q8-s4',
      src: 'ch2-6-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 2,
      q: String.raw`求下列函数的导数：
$y=\ln\left(\mathrm{e}^x+\sqrt{1+\mathrm{e}^{2x}}\right)$
______`,
      ans: String.raw`$y'=\dfrac{1}{\mathrm{e}^x+\sqrt{1+\mathrm{e}^{2x}}}\left(\mathrm{e}^x+\dfrac{2\mathrm{e}^{2x}}{2\sqrt{1+\mathrm{e}^{2x}}}\right)=\dfrac{\mathrm{e}^x}{\sqrt{1+\mathrm{e}^{2x}}}$`,
      exp: String.raw`综合使用复合、对数、反三角求导；二阶与高阶导数逐次求或找规律。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q8-s5',
      src: 'ch2-6-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 2,
      q: String.raw`求下列函数的导数：
$y=x^{\frac{1}{x}}$（$x>0$）
（　）`,
      opts: [String.raw`$$y'=x^{\frac{1}{x}-2}(1-\ln x).$$`, String.raw`$=\dfrac{1}{\sqrt{a^2+x^2}}$`, String.raw`$=n\sin^{n-1}x\cos(n+1)x$`, String.raw`$f'(2)=\dfrac{1}{3}+\dfrac{4}{5}=\dfrac{17}{15}$`],
      ans: 'A',
      exp: String.raw`综合使用复合、对数、反三角求导；二阶与高阶导数逐次求或找规律。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q9-s1',
      src: 'ch2-6-q9',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`求下列函数的二阶导数：
$y=\cos^2 x\cdot\ln x$
______`,
      ans: String.raw`$y'=2\cos x(-\sin x)\ln x+\cos^2 x\cdot\dfrac{1}{x}=-\sin 2x\cdot\ln x+\dfrac{\cos^2 x}{x}$.
$$y''=-2\cos 2x\cdot\ln x-\sin 2x\cdot\frac{1}{x}+\frac{2\cos x(-\sin x)\cdot x-\cos^2 x}{x^2}$$
$$=-2\cos 2x\cdot\ln x-\frac{2\sin 2x}{x}-\frac{\cos^2 x}{x^2}.$$`,
      exp: String.raw`综合使用复合、对数、反三角求导；二阶与高阶导数逐次求或找规律。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q9-s2',
      src: 'ch2-6-q9',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 5,
      q: String.raw`求下列函数的二阶导数：
$y=\dfrac{x}{\sqrt{1-x^2}}$
（　）`,
      opts: [String.raw`$y'=-\mathrm{e}^{-x}(x^2-2x+3)+\mathrm{e}^{-x}(2x-2)=\mathrm{e}^{-x}(-x^2+4x-5)$`, String.raw`$y'=\dfrac{1}{2\sqrt{a^2-x^2}}(-2x)=-\dfrac{x}{\sqrt{a^2-x^2}}$`, String.raw`$$y''=-\frac{3}{2}\cdot(1-x^2)^{-\frac{5}{2}}\cdot(-2x)=\frac{3x}{(1-x^2)^{5/2}}.$$`, String.raw`$y'=\dfrac{1}{\sqrt{1-(1-2x)^2}}\cdot(-2)=-\dfrac{1}{\sqrt{x-x^2}}$`],
      ans: 'C',
      exp: String.raw`综合使用复合、对数、反三角求导；二阶与高阶导数逐次求或找规律。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q10-s1',
      src: 'ch2-6-q10',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`求下列函数的 $n$ 阶导数：
$y=\sqrt[m]{1+x}$
______`,
      ans: String.raw`$y'=\dfrac{1}{m}(1+x)^{\frac{1}{m}-1},y''=\dfrac{1}{m}\left(\dfrac{1}{m}-1\right)(1+x)^{\frac{1}{m}-2},\cdots$，
$$y^{(n)}=\frac{1}{m}\left(\frac{1}{m}-1\right)\cdots\left(\frac{1}{m}-n+1\right)(1+x)^{\frac{1}{m}-n}.$$`,
      exp: String.raw`综合使用复合、对数、反三角求导；二阶与高阶导数逐次求或找规律。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q10-s2',
      src: 'ch2-6-q10',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 5,
      q: String.raw`求下列函数的 $n$ 阶导数：
$y=\dfrac{1-x}{1+x}$
（　）`,
      opts: [String.raw`$$=\frac{2\cdot(-1)^n n!}{(1+x)^{n+1}}.$$`, String.raw`$$=\frac{3(y'')^2-y'y'''}{(y')^5}.$$`, String.raw`$=-\dfrac{1}{2}\mathrm{e}^{-\frac{x}{2}}(\cos 3x+6\sin 3x)$`, String.raw`$=2x\ln x\cos x+x\cos x-x^2\ln x\sin x$`],
      ans: 'A',
      exp: String.raw`综合使用复合、对数、反三角求导；二阶与高阶导数逐次求或找规律。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q12-s1',
      src: 'ch2-6-q12',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`求下列由参数方程所确定的函数的一阶导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$ 及二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：
$\begin{cases}x=a\cos^3\theta,\\[2pt]y=a\sin^3\theta;\end{cases}$
______`,
      ans: String.raw`$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{\mathrm{d}y}{\mathrm{d}\theta}}{\dfrac{\mathrm{d}x}{\mathrm{d}\theta}}=\dfrac{3a\sin^2\theta\cos\theta}{3a\cos^2\theta(-\sin\theta)}=-\tan\theta$，
$$\frac{\mathrm{d}^2y}{\mathrm{d}x^2}=\frac{\dfrac{\mathrm{d}}{\mathrm{d}\theta}\left(\dfrac{\mathrm{d}y}{\mathrm{d}x}\right)}{\dfrac{\mathrm{d}x}{\mathrm{d}\theta}}=\frac{-\sec^2\theta}{-3a\cos^2\theta\sin\theta}=\frac{1}{3a}\sec^4\theta\csc\theta.$$`,
      exp: String.raw`用参数方程一阶、二阶导数公式；求切线先定切点与斜率。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q12-s2',
      src: 'ch2-6-q12',
      point: ['第2章 导数与微分', '隐函数与参数方程求导'],
      type: 'choice',
      score: 5,
      q: String.raw`求下列由参数方程所确定的函数的一阶导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$ 及二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：
$\begin{cases}x=\ln\sqrt{1+t^2},\\[2pt]y=\arctan t.\end{cases}$
（　）`,
      opts: [String.raw`$\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{\dfrac{\mathrm{d}}{\mathrm{d}t}\left(\dfrac{\mathrm{d}y}{\mathrm{d}x}\right)}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{-\dfrac{b}{a}\left(-\csc^2t\right)}{-a\sin t}=\dfrac{-b}{a^2\sin^3t}$`, String.raw`$$=\frac{\mathrm{e}^yy'+\mathrm{e}^{2y}}{(1-x\mathrm{e}^y)^2}=\frac{\mathrm{e}^{2y}(2-x\mathrm{e}^y)}{(1-x\mathrm{e}^y)^3}.$$`, String.raw`$$\frac{\mathrm{d}^2y}{\mathrm{d}x^2}=\frac{\dfrac{\mathrm{d}}{\mathrm{d}t}\left(\dfrac{\mathrm{d}y}{\mathrm{d}x}\right)}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\frac{-\dfrac{1}{t^2}}{\dfrac{t}{1+t^2}}=-\frac{1+t^2}{t^3}.$$`, String.raw`$\dfrac{\mathrm{d}^3y}{\mathrm{d}x^3}=\dfrac{-\dfrac{1}{4}\left(-\dfrac{3}{t^4}-\dfrac{3}{t^2}\right)}{-2t}=-\dfrac{3}{8t^5}\left(1+t^2\right)$`],
      ans: 'C',
      exp: String.raw`用参数方程一阶、二阶导数公式；求切线先定切点与斜率。`,
      rubric: []
    },
    {
      id: 'o-ch2-6-q17',
      src: 'ch2-6-q17',
      point: ['第2章 导数与微分', '微分与近似计算'],
      type: 'choice',
      score: 2,
      q: String.raw`利用函数的微分代替函数的增量，$\sqrt[3]{1.02}\approx$______。`,
      opts: [String.raw`$4-\dfrac{1}{x^2}$`, String.raw`$x-y+1=0$`, String.raw`$1.007$`, String.raw`$207360$`],
      ans: 'C',
      exp: String.raw`用 $\sqrt[3]{1+x}\approx1+\dfrac{x}{3}$，取 $x=0.02$。`,
      rubric: []
    }
  ]
};
