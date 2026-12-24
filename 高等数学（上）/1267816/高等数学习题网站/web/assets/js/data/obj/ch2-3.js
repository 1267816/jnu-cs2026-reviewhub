/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch2-3',
  name: '习题2-3 高阶导数',
  questions: [
    {
      id: 'o-ch2-3-q1',
      src: 'ch2-3-q1',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 2,
      q: String.raw`设 $y=2x^2+\ln x$，则 $y''=$______。`,
      opts: [String.raw`$4-\dfrac{1}{x^2}$`, String.raw`$x-y+1=0$`, String.raw`$207360$`, String.raw`$(2,4)$`],
      ans: 'A',
      exp: String.raw`先求一阶导数，再对结果求导，注意乘积、指数、三角函数的导数符号。`,
      rubric: []
    },
    {
      id: 'o-ch2-3-q2',
      src: 'ch2-3-q2',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 2,
      q: String.raw`设 $f(x)=(x+10)^6$，则 $f'''(2)=$______。`,
      opts: [String.raw`$(2,4)$`, String.raw`$207360$`, String.raw`$4-\dfrac{1}{x^2}$`, String.raw`$\dfrac{v_0}{g}$`],
      ans: 'B',
      exp: String.raw`逐次求导到三阶，再代入 $x=2$。`,
      rubric: []
    },
    {
      id: 'o-ch2-3-q3-s1',
      src: 'ch2-3-q3',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`设 $f''(x)$ 存在，求下列函数的二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：
$y=f(x^2)$
______`,
      ans: String.raw`$y'=f'(x^2)\cdot2x=2xf'(x^2)$,
$$y''=2f'(x^2)+2xf''(x^2)\cdot2x$$
$$=2f'(x^2)+4x^2f''(x^2).$$`,
      exp: String.raw`一阶用复合求导，二阶再对一阶结果求导，注意乘积法则。`,
      rubric: []
    },
    {
      id: 'o-ch2-3-q3-s2',
      src: 'ch2-3-q3',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 5,
      q: String.raw`设 $f''(x)$ 存在，求下列函数的二阶导数 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}$：
$y=\ln[f(x)]$.
（　）`,
      opts: [String.raw`$$y''=-\frac{3}{2}\cdot(1-x^2)^{-\frac{5}{2}}\cdot(-2x)=\frac{3x}{(1-x^2)^{5/2}}.$$`, String.raw`$y'=-\mathrm{e}^{-x}(x^2-2x+3)+\mathrm{e}^{-x}(2x-2)=\mathrm{e}^{-x}(-x^2+4x-5)$`, String.raw`$y'=\dfrac{f'(x)}{f(x)}, y''=\dfrac{f''(x)f(x)-f'^2(x)}{f^2(x)}$`, String.raw`$y'=\dfrac{1}{2\sqrt{a^2-x^2}}(-2x)=-\dfrac{x}{\sqrt{a^2-x^2}}$`],
      ans: 'C',
      exp: String.raw`一阶用复合求导，二阶再对一阶结果求导，注意乘积法则。`,
      rubric: []
    },
    {
      id: 'o-ch2-3-q4-s1',
      src: 'ch2-3-q4',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 5,
      q: String.raw`试从 $\dfrac{\mathrm{d}x}{\mathrm{d}y}=\dfrac{1}{y'}$ 导出：
$\dfrac{\mathrm{d}^2x}{\mathrm{d}y^2}=\dfrac{-y''}{(y')^3}$
______`,
      ans: String.raw`$\dfrac{\mathrm{d}^2x}{\mathrm{d}y^2}=\dfrac{\mathrm{d}}{\mathrm{d}y}\left(\dfrac{\mathrm{d}x}{\mathrm{d}y}\right)=\dfrac{\mathrm{d}}{\mathrm{d}x}\left(\dfrac{1}{y'}\right)\dfrac{\mathrm{d}x}{\mathrm{d}y}=-\dfrac{y''}{(y')^2}\cdot\dfrac{1}{y'}=-\dfrac{y''}{(y')^3}$`,
      exp: String.raw`由 $\dfrac{\mathrm{d}x}{\mathrm{d}y}=\dfrac1{y'}$，再对 $y$ 求导时用 $\dfrac{\mathrm{d}}{\mathrm{d}y}=\dfrac1{y'}\dfrac{\mathrm{d}}{\mathrm{d}x}$。`,
      rubric: []
    },
    {
      id: 'o-ch2-3-q4-s2',
      src: 'ch2-3-q4',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 5,
      q: String.raw`试从 $\dfrac{\mathrm{d}x}{\mathrm{d}y}=\dfrac{1}{y'}$ 导出：
$\dfrac{\mathrm{d}^3x}{\mathrm{d}y^3}=\dfrac{3(y'')^2-y'y'''}{(y')^5}$.
（　）`,
      opts: [String.raw`$$=\frac{3(y'')^2-y'y'''}{(y')^5}.$$`, String.raw`$$=\frac{2\cdot(-1)^n n!}{(1+x)^{n+1}}.$$`, String.raw`$=-\dfrac{1}{2}\mathrm{e}^{-\frac{x}{2}}(\cos 3x+6\sin 3x)$`, String.raw`$=2x\ln x\cos x+x\cos x-x^2\ln x\sin x$`],
      ans: 'A',
      exp: String.raw`由 $\dfrac{\mathrm{d}x}{\mathrm{d}y}=\dfrac1{y'}$，再对 $y$ 求导时用 $\dfrac{\mathrm{d}}{\mathrm{d}y}=\dfrac1{y'}\dfrac{\mathrm{d}}{\mathrm{d}x}$。`,
      rubric: []
    },
    {
      id: 'o-ch2-3-q7',
      src: 'ch2-3-q7',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 3,
      q: String.raw`质点沿 $x$ 轴运动的速度为 $\dfrac{\mathrm{d}x}{\mathrm{d}t}=f(x)$，则其加速度为（　）。`,
      opts: [String.raw`$f'(x)f(x)$`, String.raw`$f'(x)$`, String.raw`$f(x)$`, String.raw`$f''(x)f(x)$`],
      ans: 'A',
      exp: String.raw`由 $v=\dfrac{\mathrm{d}x}{\mathrm{d}t}=f(x)$，用链式法则 $a=\dfrac{\mathrm{d}v}{\mathrm{d}x}\cdot\dfrac{\mathrm{d}x}{\mathrm{d}t}$。`,
      rubric: []
    },
    {
      id: 'o-ch2-3-q10-s1',
      src: 'ch2-3-q10',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`求下列函数所指定的阶的导数：
$y=\mathrm{e}^x\cos x$，求 $y^{(4)}$
______`,
      ans: String.raw`利用莱布尼茨公式 $(uv)^{(n)}=\sum\limits_{k=0}^{n}C_n^k u^{(n-k)}v^{(k)}$，其中，$C_n^k=\dfrac{n(n-1)(n-2)\cdots(n-k+1)}{k!}$.
$$\left(\mathrm{e}^x\cos x\right)^{(4)}=\left(\mathrm{e}^x\right)^{(4)}\cos x+4\left(\mathrm{e}^x\right)'''(\cos x)'+\frac{4\cdot3}{2!}\left(\mathrm{e}^x\right)''(\cos x)''+$$
$$\frac{4\cdot3\cdot2}{3!}\left(\mathrm{e}^x\right)'(\cos x)'''+\mathrm{e}^x(\cos x)^{(4)}$$
$$=\mathrm{e}^x\cos x-4\mathrm{e}^x\sin x+6\mathrm{e}^x(-\cos x)+4\mathrm{e}^x\sin x+\mathrm{e}^x\cos x$$
$$=-4\mathrm{e}^x\cos x.$$`,
      exp: String.raw`用莱布尼茨公式或先求几阶找规律；$x^2\cdot 2^x$ 对 $x^2$ 用莱布尼茨公式。`,
      rubric: []
    },
    {
      id: 'o-ch2-3-q10-s2',
      src: 'ch2-3-q10',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 5,
      q: String.raw`求下列函数所指定的阶的导数：
$y=x^2\sin 2x$，求 $y^{(50)}$.
（　）`,
      opts: [String.raw`$y'=\dfrac{1}{\sec x+\tan x}(\sec x\tan x+\sec^2 x)=\sec x$`, String.raw`$$y^{(n)}=\frac{(-1)^{n-2}(n-2)!}{x^{n-1}}\quad(n\geqslant2).$$`, String.raw`$$=2^{50}\left(-x^2\sin 2x+50x\cos 2x+\frac{1\ 225}{2}\sin 2x\right).$$`, String.raw`$=\dfrac{\mathrm{sh}\ x(\mathrm{ch}^2 x-1)}{\mathrm{ch}^3 x}=\dfrac{\mathrm{sh}^3 x}{\mathrm{ch}^3 x}=\mathrm{th}^3 x$`],
      ans: 'C',
      exp: String.raw`用莱布尼茨公式或先求几阶找规律；$x^2\cdot 2^x$ 对 $x^2$ 用莱布尼茨公式。`,
      rubric: []
    },
    {
      id: 'o-ch2-3-q11-s1',
      src: 'ch2-3-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列函数的 $n$ 阶导数的一般表达式：
$y=x^n+a_1x^{n-1}+a_2x^{n-2}+\cdots+a_{n-1}x+a_n$（$a_1,a_2,\cdots,a_n$ 都是常数）
______`,
      ans: String.raw`$y'=nx^{n-1}+a_1(n-1)x^{n-2}+a_2(n-2)x^{n-3}+\cdots+a_{n-1}$,
$$y''=n(n-1)x^{n-2}+a_1(n-1)(n-2)x^{n-3}+\cdots+a_{n-2},$$
$$\cdots\cdots$$
$$y^{(n)}=n(n-1)(n-2)\cdots3\cdot2\cdot1=n!.$$`,
      exp: String.raw`逐阶求导找规律，归纳写出 $y^{(n)}$；多项式、指数、三角乘幂分别处理。`,
      rubric: []
    },
    {
      id: 'o-ch2-3-q11-s2',
      src: 'ch2-3-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 3,
      q: String.raw`求下列函数的 $n$ 阶导数的一般表达式：
$y=\sin^2 x$
（　）`,
      opts: [String.raw`$$=-2^{n-1}\cos\left(2x+\frac{n\pi}{2}\right).$$`, String.raw`$y'=\dfrac{2x\cos 2x-\sin 2x}{x^2}$`, String.raw`$y'=f'(x^2)2x=2xf'(x^2)$`, String.raw`$$=2f'(x^2)+4x^2f''(x^2).$$`],
      ans: 'A',
      exp: String.raw`逐阶求导找规律，归纳写出 $y^{(n)}$；多项式、指数、三角乘幂分别处理。`,
      rubric: []
    },
    {
      id: 'o-ch2-3-q11-s3',
      src: 'ch2-3-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列函数的 $n$ 阶导数的一般表达式：
$y=x\ln x$
______`,
      ans: String.raw`$y'=\ln x+x\cdot\dfrac{1}{x}=\ln x+1, y''=\dfrac{1}{x}$,
$$y^{(n)}=\frac{(-1)^{n-2}(n-2)!}{x^{n-1}}\quad(n\geqslant2).$$`,
      exp: String.raw`逐阶求导找规律，归纳写出 $y^{(n)}$；多项式、指数、三角乘幂分别处理。`,
      rubric: []
    },
    {
      id: 'o-ch2-3-q11-s4',
      src: 'ch2-3-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 3,
      q: String.raw`求下列函数的 $n$ 阶导数的一般表达式：
$y=x\mathrm{e}^x$.
（　）`,
      opts: [String.raw`$$=\sin x\cdot\ln\tan x.$$`, String.raw`$=\dfrac{1}{1+2\mathrm{sh}^2 x}$`, String.raw`$y^{(n)}=(n+x)\mathrm{e}^x$`, String.raw`$$=-4\mathrm{e}^x\cos x.$$`],
      ans: 'C',
      exp: String.raw`逐阶求导找规律，归纳写出 $y^{(n)}$；多项式、指数、三角乘幂分别处理。`,
      rubric: []
    }
  ]
};
