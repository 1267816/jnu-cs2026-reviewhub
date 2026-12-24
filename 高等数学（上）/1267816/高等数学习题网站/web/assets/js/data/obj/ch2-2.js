/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch2-2',
  name: '习题2-2 函数的求导法则',
  questions: [
    {
      id: 'o-ch2-2-q2-s1',
      src: 'ch2-2-q2',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=x^3+\dfrac{7}{x^4}-\dfrac{2}{x}+12$
（　）`,
      opts: [String.raw`$y'=3x^2-\dfrac{28}{x^5}+\dfrac{2}{x^2}$`, String.raw`$y'=15x^2-2^x\ln 2+3\mathrm{e}^x$`, String.raw`$y'=2\sec^2 x+\sec x\tan x=\sec x(2\sec x+\tan x)$`, String.raw`$y'=\left(\dfrac{1}{2}\sin 2x\right)'=\dfrac{1}{2}\cdot 2\cos 2x=\cos 2x$`],
      ans: 'A',
      exp: String.raw`逐项用幂函数、指数函数、三角函数求导公式，注意系数与符号。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q2-s2',
      src: 'ch2-2-q2',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=5x^3-2^x+3\mathrm{e}^x$
（　）`,
      opts: [String.raw`$y'=2\sec^2 x+\sec x\tan x=\sec x(2\sec x+\tan x)$`, String.raw`$y'=15x^2-2^x\ln 2+3\mathrm{e}^x$`, String.raw`$y'=\left(\dfrac{1}{2}\sin 2x\right)'=\dfrac{1}{2}\cdot 2\cos 2x=\cos 2x$`, String.raw`$y'=2x\ln x+x^2\cdot\dfrac{1}{x}=x(2\ln x+1)$`],
      ans: 'B',
      exp: String.raw`逐项用幂函数、指数函数、三角函数求导公式，注意系数与符号。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q2-s3',
      src: 'ch2-2-q2',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=2\tan x+\sec x-1$
（　）`,
      opts: [String.raw`$y'=\left(\dfrac{1}{2}\sin 2x\right)'=\dfrac{1}{2}\cdot 2\cos 2x=\cos 2x$`, String.raw`$y'=2x\ln x+x^2\cdot\dfrac{1}{x}=x(2\ln x+1)$`, String.raw`$y'=2\sec^2 x+\sec x\tan x=\sec x(2\sec x+\tan x)$`, String.raw`$y'=3\mathrm{e}^x\cos x-3\mathrm{e}^x\sin x=3\mathrm{e}^x(\cos x-\sin x)$`],
      ans: 'C',
      exp: String.raw`逐项用幂函数、指数函数、三角函数求导公式，注意系数与符号。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q2-s4',
      src: 'ch2-2-q2',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\sin x\cos x$
（　）`,
      opts: [String.raw`$y'=2x\ln x+x^2\cdot\dfrac{1}{x}=x(2\ln x+1)$`, String.raw`$y'=3\mathrm{e}^x\cos x-3\mathrm{e}^x\sin x=3\mathrm{e}^x(\cos x-\sin x)$`, String.raw`$y'=\dfrac{\frac{1}{x}\cdot x-\ln x}{x^2}=\dfrac{1-\ln x}{x^2}$`, String.raw`$y'=\left(\dfrac{1}{2}\sin 2x\right)'=\dfrac{1}{2}\cdot 2\cos 2x=\cos 2x$`],
      ans: 'D',
      exp: String.raw`逐项用幂函数、指数函数、三角函数求导公式，注意系数与符号。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q2-s5',
      src: 'ch2-2-q2',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=x^2\ln x$
（　）`,
      opts: [String.raw`$y'=2x\ln x+x^2\cdot\dfrac{1}{x}=x(2\ln x+1)$`, String.raw`$y'=3\mathrm{e}^x\cos x-3\mathrm{e}^x\sin x=3\mathrm{e}^x(\cos x-\sin x)$`, String.raw`$y'=\dfrac{\frac{1}{x}\cdot x-\ln x}{x^2}=\dfrac{1-\ln x}{x^2}$`, String.raw`$y'=\dfrac{\mathrm{e}^x\cdot x^2-2x\mathrm{e}^x}{x^4}=\dfrac{\mathrm{e}^x(x-2)}{x^3}$`],
      ans: 'A',
      exp: String.raw`逐项用幂函数、指数函数、三角函数求导公式，注意系数与符号。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q2-s6',
      src: 'ch2-2-q2',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=3\mathrm{e}^x\cos x$
（　）`,
      opts: [String.raw`$y'=\dfrac{\frac{1}{x}\cdot x-\ln x}{x^2}=\dfrac{1-\ln x}{x^2}$`, String.raw`$y'=3\mathrm{e}^x\cos x-3\mathrm{e}^x\sin x=3\mathrm{e}^x(\cos x-\sin x)$`, String.raw`$y'=\dfrac{\mathrm{e}^x\cdot x^2-2x\mathrm{e}^x}{x^4}=\dfrac{\mathrm{e}^x(x-2)}{x^3}$`, String.raw`$y'=3x^2-\dfrac{28}{x^5}+\dfrac{2}{x^2}$`],
      ans: 'B',
      exp: String.raw`逐项用幂函数、指数函数、三角函数求导公式，注意系数与符号。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q2-s7',
      src: 'ch2-2-q2',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\dfrac{\ln x}{x}$
（　）`,
      opts: [String.raw`$y'=\dfrac{\mathrm{e}^x\cdot x^2-2x\mathrm{e}^x}{x^4}=\dfrac{\mathrm{e}^x(x-2)}{x^3}$`, String.raw`$y'=3x^2-\dfrac{28}{x^5}+\dfrac{2}{x^2}$`, String.raw`$y'=\dfrac{\frac{1}{x}\cdot x-\ln x}{x^2}=\dfrac{1-\ln x}{x^2}$`, String.raw`$y'=15x^2-2^x\ln 2+3\mathrm{e}^x$`],
      ans: 'C',
      exp: String.raw`逐项用幂函数、指数函数、三角函数求导公式，注意系数与符号。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q2-s8',
      src: 'ch2-2-q2',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\dfrac{\mathrm{e}^x}{x^2}+\ln 3$
（　）`,
      opts: [String.raw`$y'=3x^2-\dfrac{28}{x^5}+\dfrac{2}{x^2}$`, String.raw`$y'=15x^2-2^x\ln 2+3\mathrm{e}^x$`, String.raw`$y'=2\sec^2 x+\sec x\tan x=\sec x(2\sec x+\tan x)$`, String.raw`$y'=\dfrac{\mathrm{e}^x\cdot x^2-2x\mathrm{e}^x}{x^4}=\dfrac{\mathrm{e}^x(x-2)}{x^3}$`],
      ans: 'D',
      exp: String.raw`逐项用幂函数、指数函数、三角函数求导公式，注意系数与符号。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q2-s9',
      src: 'ch2-2-q2',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列函数的导数：
$y=x^2\ln x\cos x$
______`,
      ans: String.raw`$y'=2x\ln x\cos x+x^2\cdot\dfrac{1}{x}\cos x+x^2\ln x(-\sin x)$
$=2x\ln x\cos x+x\cos x-x^2\ln x\sin x$.`,
      exp: String.raw`逐项用幂函数、指数函数、三角函数求导公式，注意系数与符号。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q2-s10',
      src: 'ch2-2-q2',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$s=\dfrac{1+\sin t}{1+\cos t}$.
（　）`,
      opts: [String.raw`$$=\frac{\arccos x+\arcsin x}{\sqrt{1-x^2}(\arccos x)^2}=\frac{\pi}{2\sqrt{1-x^2}(\arccos x)^2}.$$`, String.raw`$$=\frac{1}{4}\frac{2+2}{\left(1+\sqrt{1-x^2}\right)\sqrt{1-x^2}}=\frac{1-\sqrt{1-x^2}}{x^2\sqrt{1-x^2}}.$$`, String.raw`$s'=\dfrac{\cos t(1+\cos t)-(1+\sin t)(-\sin t)}{(1+\cos t)^2}=\dfrac{1+\sin t+\cos t}{(1+\cos t)^2}$`, String.raw`$y'=\dfrac{1}{2\sqrt{x+\sqrt{x}}}\left(1+\dfrac{1}{2\sqrt{x}}\right)=\dfrac{2\sqrt{x}+1}{4\sqrt{x}\sqrt{x+\sqrt{x}}}$`],
      ans: 'C',
      exp: String.raw`逐项用幂函数、指数函数、三角函数求导公式，注意系数与符号。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q3-s1',
      src: 'ch2-2-q3',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列函数在给定点处的导数：
$y=\sin x-\cos x$，求 $y'|_{x=\frac{\pi}{6}}$ 和 $y'|_{x=\frac{\pi}{4}}$
______`,
      ans: String.raw`$y'=\cos x+\sin x, y'|_{x=\frac{\pi}{6}}=\cos\dfrac{\pi}{6}+\sin\dfrac{\pi}{6}=\dfrac{\sqrt{3}+1}{2}$，
$y'|_{x=\frac{\pi}{4}}=\cos\dfrac{\pi}{4}+\sin\dfrac{\pi}{4}=\sqrt{2}$.`,
      exp: String.raw`先求导函数，再代入给定点，注意特殊角的三角函数值。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q3-s2',
      src: 'ch2-2-q3',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 3,
      q: String.raw`求下列函数在给定点处的导数：
$\rho=\theta\sin\theta+\dfrac{1}{2}\cos\theta$，求 $\left.\dfrac{\mathrm{d}\rho}{\mathrm{d}\theta}\right|_{\theta=\frac{\pi}{4}}$
（　）`,
      opts: [String.raw`$\left.\dfrac{\mathrm{d}\rho}{\mathrm{d}\theta}\right|_{\theta=\frac{\pi}{4}}=\dfrac{1}{2}\sin\dfrac{\pi}{4}+\dfrac{\pi}{4}\cos\dfrac{\pi}{4}=\dfrac{\sqrt{2}}{4}\left(1+\dfrac{\pi}{2}\right)$`, String.raw`$y'=\dfrac{1}{\mathrm{e}^x+\sqrt{1+\mathrm{e}^{2x}}}\left(\mathrm{e}^x+\dfrac{2\mathrm{e}^{2x}}{2\sqrt{1+\mathrm{e}^{2x}}}\right)=\dfrac{\mathrm{e}^x}{\sqrt{1+\mathrm{e}^{2x}}}$`, String.raw`$\dfrac{\mathrm{d}^2x}{\mathrm{d}y^2}=\dfrac{\mathrm{d}}{\mathrm{d}y}\left(\dfrac{\mathrm{d}x}{\mathrm{d}y}\right)=\dfrac{\mathrm{d}}{\mathrm{d}x}\left(\dfrac{1}{y'}\right)\dfrac{\mathrm{d}x}{\mathrm{d}y}=-\dfrac{y''}{(y')^2}\cdot\dfrac{1}{y'}=-\dfrac{y''}{(y')^3}$`, String.raw`$y'=2\arcsin\dfrac{x}{2}\cdot\dfrac{1}{\sqrt{1-\left(\frac{x}{2}\right)^2}}\cdot\dfrac{1}{2}=\dfrac{2\arcsin\frac{x}{2}}{\sqrt{4-x^2}}$`],
      ans: 'A',
      exp: String.raw`先求导函数，再代入给定点，注意特殊角的三角函数值。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q3-s3',
      src: 'ch2-2-q3',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列函数在给定点处的导数：
$f(x)=\dfrac{3}{5-x}+\dfrac{x^2}{5}$，求 $f'(0)$ 和 $f'(2)$.
______`,
      ans: String.raw`$f'(x)=\dfrac{3}{(5-x)^2}+\dfrac{2}{5}x$, $f'(0)=\dfrac{3}{25}$, $f'(2)=\dfrac{1}{3}+\dfrac{4}{5}=\dfrac{17}{15}$.`,
      exp: String.raw`先求导函数，再代入给定点，注意特殊角的三角函数值。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q4',
      src: 'ch2-2-q4',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 2,
      q: String.raw`以初速 $v_0$ 竖直上抛的物体，上升高度 $s=v_0t-\dfrac{1}{2}gt^2$，则达到最高点的时刻为______。`,
      opts: [String.raw`$(2,4)$`, String.raw`$207360$`, String.raw`$\dfrac{v_0}{g}$`, String.raw`$4-\dfrac{1}{x^2}$`],
      ans: 'C',
      exp: String.raw`对位移函数求导得速度，令速度为零求到达最高点的时刻。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q5',
      src: 'ch2-2-q5',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 3,
      q: String.raw`曲线 $y=2\sin x+x^2$ 在 $x=0$ 对应点处的切线方程为（　）。`,
      opts: [String.raw`$2x-y=0$`, String.raw`$x+2y=0$`, String.raw`$y-2x=0$`, String.raw`$x-2y=0$`],
      ans: 'A',
      exp: String.raw`求导得斜率，代入横坐标得切点，写点斜式切线，法线斜率取负倒数。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q6-s1',
      src: 'ch2-2-q6',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=(2x+5)^4$
（　）`,
      opts: [String.raw`$y'=4(2x+5)^3\cdot2=8(2x+5)^3$`, String.raw`$y'=-\sin(4-3x)(-3)=3\sin(4-3x)$`, String.raw`$y'=\mathrm{e}^{-3x^2}\cdot(-6x)=-6x\mathrm{e}^{-3x^2}$`, String.raw`$y'=\dfrac{1}{1+x^2}\cdot2x=\dfrac{2x}{1+x^2}$`],
      ans: 'A',
      exp: String.raw`从外到内逐层求导再相乘，注意内层函数的导数。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q6-s2',
      src: 'ch2-2-q6',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\cos(4-3x)$
（　）`,
      opts: [String.raw`$y'=\mathrm{e}^{-3x^2}\cdot(-6x)=-6x\mathrm{e}^{-3x^2}$`, String.raw`$y'=-\sin(4-3x)(-3)=3\sin(4-3x)$`, String.raw`$y'=\dfrac{1}{1+x^2}\cdot2x=\dfrac{2x}{1+x^2}$`, String.raw`$y'=2\sin x\cos x=\sin 2x$`],
      ans: 'B',
      exp: String.raw`从外到内逐层求导再相乘，注意内层函数的导数。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q6-s3',
      src: 'ch2-2-q6',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\mathrm{e}^{-3x^2}$
（　）`,
      opts: [String.raw`$y'=\dfrac{1}{1+x^2}\cdot2x=\dfrac{2x}{1+x^2}$`, String.raw`$y'=2\sin x\cos x=\sin 2x$`, String.raw`$y'=\mathrm{e}^{-3x^2}\cdot(-6x)=-6x\mathrm{e}^{-3x^2}$`, String.raw`$y'=\sec^2 x^2\cdot2x=2x\sec^2 x^2$`],
      ans: 'C',
      exp: String.raw`从外到内逐层求导再相乘，注意内层函数的导数。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q6-s4',
      src: 'ch2-2-q6',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\ln(1+x^2)$
（　）`,
      opts: [String.raw`$y'=2\sin x\cos x=\sin 2x$`, String.raw`$y'=\sec^2 x^2\cdot2x=2x\sec^2 x^2$`, String.raw`$y'=\dfrac{1}{1+(\mathrm{e}^x)^2}\cdot\mathrm{e}^x=\dfrac{\mathrm{e}^x}{1+\mathrm{e}^{2x}}$`, String.raw`$y'=\dfrac{1}{1+x^2}\cdot2x=\dfrac{2x}{1+x^2}$`],
      ans: 'D',
      exp: String.raw`从外到内逐层求导再相乘，注意内层函数的导数。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q6-s5',
      src: 'ch2-2-q6',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\sin^2 x$
（　）`,
      opts: [String.raw`$y'=2\sin x\cos x=\sin 2x$`, String.raw`$y'=\sec^2 x^2\cdot2x=2x\sec^2 x^2$`, String.raw`$y'=\dfrac{1}{1+(\mathrm{e}^x)^2}\cdot\mathrm{e}^x=\dfrac{\mathrm{e}^x}{1+\mathrm{e}^{2x}}$`, String.raw`$y'=\dfrac{1}{\cos x}(-\sin x)=-\tan x$`],
      ans: 'A',
      exp: String.raw`从外到内逐层求导再相乘，注意内层函数的导数。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q6-s6',
      src: 'ch2-2-q6',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\sqrt{a^2-x^2}$
（　）`,
      opts: [String.raw`$$y''=-\frac{3}{2}\cdot(1-x^2)^{-\frac{5}{2}}\cdot(-2x)=\frac{3x}{(1-x^2)^{5/2}}.$$`, String.raw`$y'=-\mathrm{e}^{-x}(x^2-2x+3)+\mathrm{e}^{-x}(2x-2)=\mathrm{e}^{-x}(-x^2+4x-5)$`, String.raw`$y'=\dfrac{1}{2\sqrt{a^2-x^2}}(-2x)=-\dfrac{x}{\sqrt{a^2-x^2}}$`, String.raw`$y'=\dfrac{1}{\sqrt{1-(1-2x)^2}}\cdot(-2)=-\dfrac{1}{\sqrt{x-x^2}}$`],
      ans: 'C',
      exp: String.raw`从外到内逐层求导再相乘，注意内层函数的导数。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q6-s7',
      src: 'ch2-2-q6',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\tan x^2$
（　）`,
      opts: [String.raw`$y'=\dfrac{1}{1+(\mathrm{e}^x)^2}\cdot\mathrm{e}^x=\dfrac{\mathrm{e}^x}{1+\mathrm{e}^{2x}}$`, String.raw`$y'=\sec^2 x^2\cdot2x=2x\sec^2 x^2$`, String.raw`$y'=\dfrac{1}{\cos x}(-\sin x)=-\tan x$`, String.raw`$y'=4(2x+5)^3\cdot2=8(2x+5)^3$`],
      ans: 'B',
      exp: String.raw`从外到内逐层求导再相乘，注意内层函数的导数。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q6-s8',
      src: 'ch2-2-q6',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\arctan(\mathrm{e}^x)$
（　）`,
      opts: [String.raw`$y'=\dfrac{1}{\cos x}(-\sin x)=-\tan x$`, String.raw`$y'=4(2x+5)^3\cdot2=8(2x+5)^3$`, String.raw`$y'=\dfrac{1}{1+(\mathrm{e}^x)^2}\cdot\mathrm{e}^x=\dfrac{\mathrm{e}^x}{1+\mathrm{e}^{2x}}$`, String.raw`$y'=-\sin(4-3x)(-3)=3\sin(4-3x)$`],
      ans: 'C',
      exp: String.raw`从外到内逐层求导再相乘，注意内层函数的导数。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q6-s9',
      src: 'ch2-2-q6',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=(\arcsin x)^2$
______`,
      ans: String.raw`$y'=2\arcsin x\cdot\dfrac{1}{\sqrt{1-x^2}}=\dfrac{2}{\sqrt{1-x^2}}\arcsin x$`,
      exp: String.raw`从外到内逐层求导再相乘，注意内层函数的导数。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q6-s10',
      src: 'ch2-2-q6',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\ln\cos x$.
（　）`,
      opts: [String.raw`$y'=4(2x+5)^3\cdot2=8(2x+5)^3$`, String.raw`$y'=-\sin(4-3x)(-3)=3\sin(4-3x)$`, String.raw`$y'=\mathrm{e}^{-3x^2}\cdot(-6x)=-6x\mathrm{e}^{-3x^2}$`, String.raw`$y'=\dfrac{1}{\cos x}(-\sin x)=-\tan x$`],
      ans: 'D',
      exp: String.raw`从外到内逐层求导再相乘，注意内层函数的导数。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q7-s1',
      src: 'ch2-2-q7',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\arcsin(1-2x)$
（　）`,
      opts: [String.raw`$y'=\dfrac{1}{\sqrt{1-(1-2x)^2}}\cdot(-2)=-\dfrac{1}{\sqrt{x-x^2}}$`, String.raw`$$y''=-\frac{3}{2}\cdot(1-x^2)^{-\frac{5}{2}}\cdot(-2x)=\frac{3x}{(1-x^2)^{5/2}}.$$`, String.raw`$y'=-\mathrm{e}^{-x}(x^2-2x+3)+\mathrm{e}^{-x}(2x-2)=\mathrm{e}^{-x}(-x^2+4x-5)$`, String.raw`$y'=\dfrac{1}{2\sqrt{a^2-x^2}}(-2x)=-\dfrac{x}{\sqrt{a^2-x^2}}$`],
      ans: 'A',
      exp: String.raw`识别外层与内层函数，反三角函数套求导公式，指数与三角函数组合用链式法则。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q7-s2',
      src: 'ch2-2-q7',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\dfrac{1}{\sqrt{1-x^2}}$
______`,
      ans: String.raw`$y'=\dfrac{-\frac{(-2x)}{2\sqrt{1-x^2}}}{(\sqrt{1-x^2})^2}=\dfrac{x}{\sqrt{(1-x^2)^3}}$`,
      exp: String.raw`识别外层与内层函数，反三角函数套求导公式，指数与三角函数组合用链式法则。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q7-s3',
      src: 'ch2-2-q7',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\mathrm{e}^{-\frac{x}{2}}\cos 3x$
（　）`,
      opts: [String.raw`$$=\frac{2\cdot(-1)^n n!}{(1+x)^{n+1}}.$$`, String.raw`$$=\frac{3(y'')^2-y'y'''}{(y')^5}.$$`, String.raw`$=-\dfrac{1}{2}\mathrm{e}^{-\frac{x}{2}}(\cos 3x+6\sin 3x)$`, String.raw`$$=2f'(x^2)+4x^2f''(x^2).$$`],
      ans: 'C',
      exp: String.raw`识别外层与内层函数，反三角函数套求导公式，指数与三角函数组合用链式法则。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q7-s4',
      src: 'ch2-2-q7',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\arccos\dfrac{1}{x}$
______`,
      ans: String.raw`$y'=-\dfrac{1}{\sqrt{1-\left(\frac{1}{x}\right)^2}}\cdot\left(-\dfrac{1}{x^2}\right)=\dfrac{|x|}{x^2\sqrt{x^2-1}}$`,
      exp: String.raw`识别外层与内层函数，反三角函数套求导公式，指数与三角函数组合用链式法则。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q7-s5',
      src: 'ch2-2-q7',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\dfrac{1-\ln x}{1+\ln x}$
（　）`,
      opts: [String.raw`$y'=\dfrac{-\frac{1}{x}(1+\ln x)-(1-\ln x)\cdot\frac{1}{x}}{(1+\ln x)^2}=-\dfrac{2}{x(1+\ln x)^2}$`, String.raw`$y'=y\left(\ln\dfrac{x}{1+x}+\dfrac{1}{1+x}\right)=\left(\dfrac{x}{1+x}\right)^x\left(\ln\dfrac{x}{1+x}+\dfrac{1}{1+x}\right)$`, String.raw`$$=\arcsin\frac{x}{2}+\frac{x}{\sqrt{4-x^2}}-\frac{x}{\sqrt{4-x^2}}=\arcsin\frac{x}{2}.$$`, String.raw`$y'=-\dfrac{1}{\sqrt{1-\left(\frac{1}{x}\right)^2}}\cdot\left(-\dfrac{1}{x^2}\right)=\dfrac{|x|}{x^2\sqrt{x^2-1}}$`],
      ans: 'A',
      exp: String.raw`识别外层与内层函数，反三角函数套求导公式，指数与三角函数组合用链式法则。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q7-s6',
      src: 'ch2-2-q7',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\dfrac{\sin 2x}{x}$
（　）`,
      opts: [String.raw`$y'=f'(x^2)2x=2xf'(x^2)$`, String.raw`$\mathrm{d}y=y'\mathrm{d}x=\left(-\dfrac{1}{x^2}+\dfrac{1}{\sqrt{x}}\right)\mathrm{d}x$`, String.raw`$y'=\dfrac{1}{\ln\ln x}\cdot\dfrac{1}{\ln x}\cdot\dfrac{1}{x}=\dfrac{1}{x\ln x\ln\ln x}$`, String.raw`$y'=\dfrac{2x\cos 2x-\sin 2x}{x^2}$`],
      ans: 'D',
      exp: String.raw`识别外层与内层函数，反三角函数套求导公式，指数与三角函数组合用链式法则。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q7-s7',
      src: 'ch2-2-q7',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\arcsin\sqrt{x}$
______`,
      ans: String.raw`$y'=\dfrac{1}{\sqrt{1-(\sqrt{x})^2}}\cdot\dfrac{1}{2\sqrt{x}}=\dfrac{1}{2\sqrt{x-x^2}}$`,
      exp: String.raw`识别外层与内层函数，反三角函数套求导公式，指数与三角函数组合用链式法则。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q7-s8',
      src: 'ch2-2-q7',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\ln(x+\sqrt{a^2+x^2})$
（　）`,
      opts: [String.raw`$$y'=x^{\frac{1}{x}-2}(1-\ln x).$$`, String.raw`$=n\sin^{n-1}x\cos(n+1)x$`, String.raw`$=\dfrac{1}{\sqrt{a^2+x^2}}$`, String.raw`$f'(2)=\dfrac{1}{3}+\dfrac{4}{5}=\dfrac{17}{15}$`],
      ans: 'C',
      exp: String.raw`识别外层与内层函数，反三角函数套求导公式，指数与三角函数组合用链式法则。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q7-s9',
      src: 'ch2-2-q7',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\ln(\sec x+\tan x)$
（　）`,
      opts: [String.raw`$y'=\dfrac{1}{\sec x+\tan x}(\sec x\tan x+\sec^2 x)=\sec x$`, String.raw`$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{\mathrm{d}y}{\mathrm{d}t}}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{3bt^2}{2at}=\dfrac{3b}{2a}t$`, String.raw`$y'=\dfrac{1}{\csc x-\cot x}(-\csc x\cot x+\csc^2 x)=\csc x$`, String.raw`$y'=\dfrac{1}{\sqrt{1-\sin^2 x}}\cos x=\dfrac{\cos x}{|\cos x|}$`],
      ans: 'A',
      exp: String.raw`识别外层与内层函数，反三角函数套求导公式，指数与三角函数组合用链式法则。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q7-s10',
      src: 'ch2-2-q7',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\ln(\csc x-\cot x)$.
（　）`,
      opts: [String.raw`$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{\mathrm{d}y}{\mathrm{d}t}}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{3bt^2}{2at}=\dfrac{3b}{2a}t$`, String.raw`$y'=\dfrac{1}{\csc x-\cot x}(-\csc x\cot x+\csc^2 x)=\csc x$`, String.raw`$y'=\dfrac{1}{\sec x+\tan x}(\sec x\tan x+\sec^2 x)=\sec x$`, String.raw`$y'=\dfrac{1}{\sqrt{1-\sin^2 x}}\cos x=\dfrac{\cos x}{|\cos x|}$`],
      ans: 'B',
      exp: String.raw`识别外层与内层函数，反三角函数套求导公式，指数与三角函数组合用链式法则。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q8-s1',
      src: 'ch2-2-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\left(\arcsin\dfrac{x}{2}\right)^2$
______`,
      ans: String.raw`$y'=2\arcsin\dfrac{x}{2}\cdot\dfrac{1}{\sqrt{1-\left(\frac{x}{2}\right)^2}}\cdot\dfrac{1}{2}=\dfrac{2\arcsin\frac{x}{2}}{\sqrt{4-x^2}}$`,
      exp: String.raw`由外向内逐层求导，每层乘以内层导数，注意平方与复合结构的层次。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q8-s2',
      src: 'ch2-2-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\ln\tan\dfrac{x}{2}$
（　）`,
      opts: [String.raw`$y'=\dfrac{1}{\tan\frac{x}{2}}\sec^2\dfrac{x}{2}\cdot\dfrac{1}{2}=\dfrac{1}{2\sin\frac{x}{2}\cos\frac{x}{2}}=\dfrac{1}{\sin x}=\csc x$`, String.raw`$y'=\dfrac{1}{1+\left(\dfrac{1+x}{1-x}\right)^2}\cdot\dfrac{(1-x)+(1+x)}{(1-x)^2}=\dfrac{1}{1+x^2}$`, String.raw`$y'=-\dfrac{1}{\sqrt{1-\left(\frac{1}{x}\right)^2}}\cdot\left(-\dfrac{1}{x^2}\right)=\dfrac{|x|}{x^2\sqrt{x^2-1}}$`, String.raw`$y'=\dfrac{-\frac{1}{x}(1+\ln x)-(1-\ln x)\cdot\frac{1}{x}}{(1+\ln x)^2}=-\dfrac{2}{x(1+\ln x)^2}$`],
      ans: 'A',
      exp: String.raw`由外向内逐层求导，每层乘以内层导数，注意平方与复合结构的层次。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q8-s3',
      src: 'ch2-2-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\sqrt{1+\ln^2 x}$
______`,
      ans: String.raw`$y'=\dfrac{1}{2\sqrt{1+\ln^2 x}}\cdot2\ln x\cdot\dfrac{1}{x}=\dfrac{\ln x}{x\sqrt{1+\ln^2 x}}$`,
      exp: String.raw`由外向内逐层求导，每层乘以内层导数，注意平方与复合结构的层次。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q8-s4',
      src: 'ch2-2-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\mathrm{e}^{\arctan\sqrt{x}}$
（　）`,
      opts: [String.raw`$y'=y\left[\dfrac{1}{5(x-5)}-\dfrac{2x}{25(x^2+2)}\right]=\sqrt[5]{\dfrac{x-5}{\sqrt[5]{x^2+2}}}\left[\dfrac{1}{5(x-5)}-\dfrac{2x}{25(x^2+2)}\right]$`, String.raw`$$=\frac{\arccos x+\arcsin x}{\sqrt{1-x^2}(\arccos x)^2}=\frac{\pi}{2\sqrt{1-x^2}(\arccos x)^2}.$$`, String.raw`$y'=\mathrm{e}^{\arctan\sqrt{x}}\cdot\dfrac{1}{1+(\sqrt{x})^2}\cdot\dfrac{1}{2\sqrt{x}}=\dfrac{1}{2\sqrt{x}(1+x)}\mathrm{e}^{\arctan\sqrt{x}}$`, String.raw`$s'=\dfrac{\cos t(1+\cos t)-(1+\sin t)(-\sin t)}{(1+\cos t)^2}=\dfrac{1+\sin t+\cos t}{(1+\cos t)^2}$`],
      ans: 'C',
      exp: String.raw`由外向内逐层求导，每层乘以内层导数，注意平方与复合结构的层次。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q8-s5',
      src: 'ch2-2-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\sin^n x\cos nx$
______`,
      ans: String.raw`$y'=n\sin^{n-1}x\cos x\cos nx+\sin^n x(-\sin nx)\cdot n$
$=n\sin^{n-1}x(\cos x\cos nx-\sin x\sin nx)$
$=n\sin^{n-1}x\cos(n+1)x$.`,
      exp: String.raw`由外向内逐层求导，每层乘以内层导数，注意平方与复合结构的层次。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q8-s6',
      src: 'ch2-2-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\arctan\dfrac{x+1}{x-1}$
（　）`,
      opts: [String.raw`$=-\dfrac{1}{1+x^2}$`, String.raw`$$=-4\mathrm{e}^x\cos x.$$`, String.raw`$$=\sin x\cdot\ln\tan x.$$`, String.raw`$=\dfrac{1}{1+2\mathrm{sh}^2 x}$`],
      ans: 'A',
      exp: String.raw`由外向内逐层求导，每层乘以内层导数，注意平方与复合结构的层次。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q8-s7',
      src: 'ch2-2-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\dfrac{\arcsin x}{\arccos x}$
______`,
      ans: String.raw`$$y'=\frac{\frac{1}{\sqrt{1-x^2}}\arccos x-\arcsin x\left(-\frac{1}{\sqrt{1-x^2}}\right)}{(\arccos x)^2}$$
$$=\frac{\arccos x+\arcsin x}{\sqrt{1-x^2}(\arccos x)^2}=\frac{\pi}{2\sqrt{1-x^2}(\arccos x)^2}.$$`,
      exp: String.raw`由外向内逐层求导，每层乘以内层导数，注意平方与复合结构的层次。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q8-s8',
      src: 'ch2-2-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\ln\ln x$
（　）`,
      opts: [String.raw`$\mathrm{d}y=y'\mathrm{d}x=\left(-\dfrac{1}{x^2}+\dfrac{1}{\sqrt{x}}\right)\mathrm{d}x$`, String.raw`$y'=\dfrac{1}{\sqrt{1-\sin^2 x}}\cos x=\dfrac{\cos x}{|\cos x|}$`, String.raw`$y'=\dfrac{1}{\ln\ln x}\cdot\dfrac{1}{\ln x}\cdot\dfrac{1}{x}=\dfrac{1}{x\ln x\ln\ln x}$`, String.raw`$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{\mathrm{d}y}{\mathrm{d}t}}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{3bt^2}{2at}=\dfrac{3b}{2a}t$`],
      ans: 'C',
      exp: String.raw`由外向内逐层求导，每层乘以内层导数，注意平方与复合结构的层次。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q8-s9',
      src: 'ch2-2-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\dfrac{\sqrt{1+x}-\sqrt{1-x}}{\sqrt{1+x}+\sqrt{1-x}}$
（　）`,
      opts: [String.raw`$y'=\dfrac{1}{2\sqrt{x+\sqrt{x}}}\left(1+\dfrac{1}{2\sqrt{x}}\right)=\dfrac{2\sqrt{x}+1}{4\sqrt{x}\sqrt{x+\sqrt{x}}}$`, String.raw`$$=\frac{\arccos x+\arcsin x}{\sqrt{1-x^2}(\arccos x)^2}=\frac{\pi}{2\sqrt{1-x^2}(\arccos x)^2}.$$`, String.raw`$$=\frac{1}{4}\frac{2+2}{\left(1+\sqrt{1-x^2}\right)\sqrt{1-x^2}}=\frac{1-\sqrt{1-x^2}}{x^2\sqrt{1-x^2}}.$$`, String.raw`$s'=\dfrac{\cos t(1+\cos t)-(1+\sin t)(-\sin t)}{(1+\cos t)^2}=\dfrac{1+\sin t+\cos t}{(1+\cos t)^2}$`],
      ans: 'C',
      exp: String.raw`由外向内逐层求导，每层乘以内层导数，注意平方与复合结构的层次。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q8-s10',
      src: 'ch2-2-q8',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\arcsin\sqrt{\dfrac{1-x}{1+x}}$.
______`,
      ans: String.raw`$$y'=\frac{1}{\sqrt{1-\left(\sqrt{\frac{1-x}{1+x}}\right)^2}}\cdot\frac{1}{2\sqrt{\frac{1-x}{1+x}}}\cdot\frac{-(1+x)-(1-x)}{(1+x)^2}$$
$$=-\frac{1}{\sqrt{1-\frac{1-x}{1+x}}}\cdot\frac{1}{\sqrt{\frac{1-x}{1+x}}}\cdot\frac{1}{(1+x)^2}$$
$$=-\frac{1}{\sqrt{2x(1+x)}\sqrt{1-x}}=-\frac{1}{(1+x)\sqrt{2x(1-x)}}.$$`,
      exp: String.raw`由外向内逐层求导，每层乘以内层导数，注意平方与复合结构的层次。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q10-s1',
      src: 'ch2-2-q10',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 5,
      q: String.raw`设 $f(x)$ 可导，求下列函数的导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$：
$y=f(x^2)$
（　）`,
      opts: [String.raw`$y'=\dfrac{2x\cos 2x-\sin 2x}{x^2}$`, String.raw`$\mathrm{d}y=y'\mathrm{d}x=\left(-\dfrac{1}{x^2}+\dfrac{1}{\sqrt{x}}\right)\mathrm{d}x$`, String.raw`$y'=\dfrac{1}{\ln\ln x}\cdot\dfrac{1}{\ln x}\cdot\dfrac{1}{x}=\dfrac{1}{x\ln x\ln\ln x}$`, String.raw`$y'=f'(x^2)2x=2xf'(x^2)$`],
      ans: 'D',
      exp: String.raw`把 $f(\cdot)$ 看作复合函数，先对外层求导再乘内层函数的导数。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q10-s2',
      src: 'ch2-2-q10',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 5,
      q: String.raw`设 $f(x)$ 可导，求下列函数的导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$：
$y=f(\sin^2 x)+f(\cos^2 x)$.
（　）`,
      opts: [String.raw`$=\sin 2x[f'(\sin^2 x)-f'(\cos^2 x)]$`, String.raw`$=\dfrac{2}{(x+1)^2}\mathrm{sh}\left(2\cdot\dfrac{x-1}{x+1}\right)$`, String.raw`$=2x\ln x\cos x+x\cos x-x^2\ln x\sin x$`, String.raw`$=\sin 2x\sin(x^2)+2x\sin^2 x\cos(x^2)$`],
      ans: 'A',
      exp: String.raw`把 $f(\cdot)$ 看作复合函数，先对外层求导再乘内层函数的导数。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q11-s1',
      src: 'ch2-2-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\mathrm{e}^{-x}(x^2-2x+3)$
______`,
      ans: String.raw`$y'=-\mathrm{e}^{-x}(x^2-2x+3)+\mathrm{e}^{-x}(2x-2)=\mathrm{e}^{-x}(-x^2+4x-5)$`,
      exp: String.raw`乘积用 $(uv)'=u'v+uv'$，每一因子按需用链式法则，最后提取公因式。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q11-s2',
      src: 'ch2-2-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\sin^2 x\cdot\sin(x^2)$
（　）`,
      opts: [String.raw`$$y^{(n)}=n(n-1)(n-2)\cdots3\cdot2\cdot1=n!.$$`, String.raw`$y'=\dfrac{1}{\ln\ln x}\cdot\dfrac{1}{\ln x}\cdot\dfrac{1}{x}=\dfrac{1}{x\ln x\ln\ln x}$`, String.raw`$=\sin 2x\sin(x^2)+2x\sin^2 x\cos(x^2)$`, String.raw`$y'=y\left[\dfrac{1}{2(x+2)}-\dfrac{4}{3-x}-\dfrac{5}{1+x}\right]$`],
      ans: 'C',
      exp: String.raw`乘积用 $(uv)'=u'v+uv'$，每一因子按需用链式法则，最后提取公因式。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q11-s3',
      src: 'ch2-2-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\left(\arctan\dfrac{x}{2}\right)^2$
______`,
      ans: String.raw`$y'=2\arctan\dfrac{x}{2}\cdot\dfrac{1}{1+\left(\dfrac{x}{2}\right)^2}\cdot\dfrac{1}{2}=\dfrac{4}{4+x^2}\arctan\dfrac{x}{2}$`,
      exp: String.raw`乘积用 $(uv)'=u'v+uv'$，每一因子按需用链式法则，最后提取公因式。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q11-s4',
      src: 'ch2-2-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\dfrac{\ln x}{x^n}$
（　）`,
      opts: [String.raw`$y'=\dfrac{\dfrac{1}{x}x^n-nx^{n-1}\ln x}{x^{2n}}=\dfrac{1-n\ln x}{x^{n+1}}$`, String.raw`$$y^{(n)}=\frac{1}{m}\left(\frac{1}{m}-1\right)\cdots\left(\frac{1}{m}-n+1\right)(1+x)^{\frac{1}{m}-n}.$$`, String.raw`$y'=\dfrac{1}{\cos\frac{1}{x}}\left(-\sin\dfrac{1}{x}\right)\cdot\left(-\dfrac{1}{x^2}\right)=\dfrac{1}{x^2}\tan\dfrac{1}{x}$`, String.raw`$y'=\dfrac{1}{\mathrm{ch}^2(1-x^2)}\cdot(-2x)=-\dfrac{2x}{\mathrm{ch}^2(1-x^2)}$`],
      ans: 'A',
      exp: String.raw`乘积用 $(uv)'=u'v+uv'$，每一因子按需用链式法则，最后提取公因式。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q11-s5',
      src: 'ch2-2-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\dfrac{\mathrm{e}^t-\mathrm{e}^{-t}}{\mathrm{e}^t+\mathrm{e}^{-t}}$
______`,
      ans: String.raw`$y'=\dfrac{(\mathrm{e}^t+\mathrm{e}^{-t})(\mathrm{e}^t+\mathrm{e}^{-t})-(\mathrm{e}^t-\mathrm{e}^{-t})(\mathrm{e}^t-\mathrm{e}^{-t})}{(\mathrm{e}^t+\mathrm{e}^{-t})^2}$
$=\dfrac{4}{(\mathrm{e}^t+\mathrm{e}^{-t})^2}$.
或 $y'=(\mathrm{th}\ t)'=\dfrac{1}{\mathrm{ch}^2 t}$.`,
      exp: String.raw`乘积用 $(uv)'=u'v+uv'$，每一因子按需用链式法则，最后提取公因式。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q11-s6',
      src: 'ch2-2-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\ln\cos\dfrac{1}{x}$
（　）`,
      opts: [String.raw`$$y^{(n)}=\frac{1}{m}\left(\frac{1}{m}-1\right)\cdots\left(\frac{1}{m}-n+1\right)(1+x)^{\frac{1}{m}-n}.$$`, String.raw`$y'=\dfrac{\dfrac{1}{x}x^n-nx^{n-1}\ln x}{x^{2n}}=\dfrac{1-n\ln x}{x^{n+1}}$`, String.raw`$y'=\dfrac{1}{\cos\frac{1}{x}}\left(-\sin\dfrac{1}{x}\right)\cdot\left(-\dfrac{1}{x^2}\right)=\dfrac{1}{x^2}\tan\dfrac{1}{x}$`, String.raw`$y'=\dfrac{1}{\mathrm{ch}^2(1-x^2)}\cdot(-2x)=-\dfrac{2x}{\mathrm{ch}^2(1-x^2)}$`],
      ans: 'C',
      exp: String.raw`乘积用 $(uv)'=u'v+uv'$，每一因子按需用链式法则，最后提取公因式。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q11-s7',
      src: 'ch2-2-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\mathrm{e}^{-\sin^2\frac{1}{x}}$
______`,
      ans: String.raw`$y'=\mathrm{e}^{-\sin^2\frac{1}{x}}\left(-2\sin\dfrac{1}{x}\cos\dfrac{1}{x}\right)\cdot\left(-\dfrac{1}{x^2}\right)=\dfrac{1}{x^2}\sin\dfrac{2}{x}\mathrm{e}^{-\sin^2\frac{1}{x}}$`,
      exp: String.raw`乘积用 $(uv)'=u'v+uv'$，每一因子按需用链式法则，最后提取公因式。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q11-s8',
      src: 'ch2-2-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\sqrt{x+\sqrt{x}}$
（　）`,
      opts: [String.raw`$y'=\dfrac{1}{2\sqrt{x+\sqrt{x}}}\left(1+\dfrac{1}{2\sqrt{x}}\right)=\dfrac{2\sqrt{x}+1}{4\sqrt{x}\sqrt{x+\sqrt{x}}}$`, String.raw`$$=\frac{1}{4}\frac{2+2}{\left(1+\sqrt{1-x^2}\right)\sqrt{1-x^2}}=\frac{1-\sqrt{1-x^2}}{x^2\sqrt{1-x^2}}.$$`, String.raw`$$=\frac{\arccos x+\arcsin x}{\sqrt{1-x^2}(\arccos x)^2}=\frac{\pi}{2\sqrt{1-x^2}(\arccos x)^2}.$$`, String.raw`$s'=\dfrac{\cos t(1+\cos t)-(1+\sin t)(-\sin t)}{(1+\cos t)^2}=\dfrac{1+\sin t+\cos t}{(1+\cos t)^2}$`],
      ans: 'A',
      exp: String.raw`乘积用 $(uv)'=u'v+uv'$，每一因子按需用链式法则，最后提取公因式。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q11-s9',
      src: 'ch2-2-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列函数的导数：
$y=x\arcsin\dfrac{x}{2}+\sqrt{4-x^2}$
______`,
      ans: String.raw`$$y'=\arcsin\frac{x}{2}+x\cdot\frac{1}{\sqrt{1-\left(\frac{x}{2}\right)^2}}\cdot\frac{1}{2}+\frac{-2x}{2\sqrt{4-x^2}}$$
$$=\arcsin\frac{x}{2}+\frac{x}{\sqrt{4-x^2}}-\frac{x}{\sqrt{4-x^2}}=\arcsin\frac{x}{2}.$$`,
      exp: String.raw`乘积用 $(uv)'=u'v+uv'$，每一因子按需用链式法则，最后提取公因式。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q11-s10',
      src: 'ch2-2-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\arcsin\dfrac{2t}{1+t^2}$.
（　）`,
      opts: [String.raw`$y'=\mathrm{e}^{-\sin^2\frac{1}{x}}\left(-2\sin\dfrac{1}{x}\cos\dfrac{1}{x}\right)\cdot\left(-\dfrac{1}{x^2}\right)=\dfrac{1}{x^2}\sin\dfrac{2}{x}\mathrm{e}^{-\sin^2\frac{1}{x}}$`, String.raw`$\dfrac{\mathrm{d}^2x}{\mathrm{d}y^2}=\dfrac{\mathrm{d}}{\mathrm{d}y}\left(\dfrac{\mathrm{d}x}{\mathrm{d}y}\right)=\dfrac{\mathrm{d}}{\mathrm{d}x}\left(\dfrac{1}{y'}\right)\dfrac{\mathrm{d}x}{\mathrm{d}y}=-\dfrac{y''}{(y')^2}\cdot\dfrac{1}{y'}=-\dfrac{y''}{(y')^3}$`, String.raw`$$=\begin{cases}\dfrac{2}{1+t^2}, & |t|<1,\\[4pt]-\dfrac{2}{1+t^2}, & |t|>1.\end{cases}$$`, String.raw`$y'=\dfrac{-\frac{(-2x)}{2\sqrt{1-x^2}}}{(\sqrt{1-x^2})^2}=\dfrac{x}{\sqrt{(1-x^2)^3}}$`],
      ans: 'C',
      exp: String.raw`乘积用 $(uv)'=u'v+uv'$，每一因子按需用链式法则，最后提取公因式。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q12-s1',
      src: 'ch2-2-q12',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\mathrm{ch}(\mathrm{sh}\ x)$
（　）`,
      opts: [String.raw`$y'=\mathrm{sh}(\mathrm{sh}\ x)\cdot\mathrm{ch}\ x=\mathrm{ch}\ x\mathrm{sh}(\mathrm{sh}\ x)$`, String.raw`$y'=\mathrm{ch}\ x\mathrm{e}^{\mathrm{ch}\ x}+\mathrm{sh}\ x\mathrm{e}^{\mathrm{ch}\ x}\mathrm{sh}\ x=\mathrm{e}^{\mathrm{ch}\ x}(\mathrm{ch}\ x+\mathrm{sh}^2 x)$`, String.raw`$y'=\dfrac{1}{\mathrm{ch}^2(\ln x)}\cdot\dfrac{1}{x}=\dfrac{1}{x\mathrm{ch}^2(\ln x)}$`, String.raw`$y'=3\mathrm{sh}^2 x\mathrm{ch}\ x+2\mathrm{ch}\ x\mathrm{sh}\ x=\mathrm{sh}\ x\mathrm{ch}\ x(3\mathrm{sh}\ x+2)$`],
      ans: 'A',
      exp: String.raw`用 $\mathrm{sh}'x=\mathrm{ch}\,x$、$\mathrm{ch}'x=\mathrm{sh}\,x$，结合乘积与复合求导。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q12-s2',
      src: 'ch2-2-q12',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\mathrm{sh}\ x\cdot\mathrm{e}^{\mathrm{ch}\ x}$
（　）`,
      opts: [String.raw`$y'=\dfrac{1}{\mathrm{ch}^2(\ln x)}\cdot\dfrac{1}{x}=\dfrac{1}{x\mathrm{ch}^2(\ln x)}$`, String.raw`$y'=\mathrm{ch}\ x\mathrm{e}^{\mathrm{ch}\ x}+\mathrm{sh}\ x\mathrm{e}^{\mathrm{ch}\ x}\mathrm{sh}\ x=\mathrm{e}^{\mathrm{ch}\ x}(\mathrm{ch}\ x+\mathrm{sh}^2 x)$`, String.raw`$y'=3\mathrm{sh}^2 x\mathrm{ch}\ x+2\mathrm{ch}\ x\mathrm{sh}\ x=\mathrm{sh}\ x\mathrm{ch}\ x(3\mathrm{sh}\ x+2)$`, String.raw`$y'=\mathrm{sh}(\mathrm{sh}\ x)\cdot\mathrm{ch}\ x=\mathrm{ch}\ x\mathrm{sh}(\mathrm{sh}\ x)$`],
      ans: 'B',
      exp: String.raw`用 $\mathrm{sh}'x=\mathrm{ch}\,x$、$\mathrm{ch}'x=\mathrm{sh}\,x$，结合乘积与复合求导。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q12-s3',
      src: 'ch2-2-q12',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\mathrm{th}(\ln x)$
（　）`,
      opts: [String.raw`$y'=3\mathrm{sh}^2 x\mathrm{ch}\ x+2\mathrm{ch}\ x\mathrm{sh}\ x=\mathrm{sh}\ x\mathrm{ch}\ x(3\mathrm{sh}\ x+2)$`, String.raw`$y'=\mathrm{sh}(\mathrm{sh}\ x)\cdot\mathrm{ch}\ x=\mathrm{ch}\ x\mathrm{sh}(\mathrm{sh}\ x)$`, String.raw`$y'=\dfrac{1}{\mathrm{ch}^2(\ln x)}\cdot\dfrac{1}{x}=\dfrac{1}{x\mathrm{ch}^2(\ln x)}$`, String.raw`$y'=\mathrm{ch}\ x\mathrm{e}^{\mathrm{ch}\ x}+\mathrm{sh}\ x\mathrm{e}^{\mathrm{ch}\ x}\mathrm{sh}\ x=\mathrm{e}^{\mathrm{ch}\ x}(\mathrm{ch}\ x+\mathrm{sh}^2 x)$`],
      ans: 'C',
      exp: String.raw`用 $\mathrm{sh}'x=\mathrm{ch}\,x$、$\mathrm{ch}'x=\mathrm{sh}\,x$，结合乘积与复合求导。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q12-s4',
      src: 'ch2-2-q12',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\mathrm{sh}^3 x+\mathrm{ch}^2 x$
（　）`,
      opts: [String.raw`$y'=\mathrm{sh}(\mathrm{sh}\ x)\cdot\mathrm{ch}\ x=\mathrm{ch}\ x\mathrm{sh}(\mathrm{sh}\ x)$`, String.raw`$y'=\mathrm{ch}\ x\mathrm{e}^{\mathrm{ch}\ x}+\mathrm{sh}\ x\mathrm{e}^{\mathrm{ch}\ x}\mathrm{sh}\ x=\mathrm{e}^{\mathrm{ch}\ x}(\mathrm{ch}\ x+\mathrm{sh}^2 x)$`, String.raw`$y'=\dfrac{1}{\mathrm{ch}^2(\ln x)}\cdot\dfrac{1}{x}=\dfrac{1}{x\mathrm{ch}^2(\ln x)}$`, String.raw`$y'=3\mathrm{sh}^2 x\mathrm{ch}\ x+2\mathrm{ch}\ x\mathrm{sh}\ x=\mathrm{sh}\ x\mathrm{ch}\ x(3\mathrm{sh}\ x+2)$`],
      ans: 'D',
      exp: String.raw`用 $\mathrm{sh}'x=\mathrm{ch}\,x$、$\mathrm{ch}'x=\mathrm{sh}\,x$，结合乘积与复合求导。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q12-s5',
      src: 'ch2-2-q12',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\mathrm{th}(1-x^2)$
______`,
      ans: String.raw`$y'=\dfrac{1}{\mathrm{ch}^2(1-x^2)}\cdot(-2x)=-\dfrac{2x}{\mathrm{ch}^2(1-x^2)}$`,
      exp: String.raw`用 $\mathrm{sh}'x=\mathrm{ch}\,x$、$\mathrm{ch}'x=\mathrm{sh}\,x$，结合乘积与复合求导。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q12-s6',
      src: 'ch2-2-q12',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\mathrm{arsh}(x^2+1)$
（　）`,
      opts: [String.raw`$y'=\dfrac{1}{\sqrt{1+(x^2+1)^2}}\cdot2x=\dfrac{2x}{\sqrt{x^4+2x^2+2}}$`, String.raw`$y'=2\arcsin x\cdot\dfrac{1}{\sqrt{1-x^2}}=\dfrac{2}{\sqrt{1-x^2}}\arcsin x$`, String.raw`$y'=\dfrac{1}{2\sqrt{1+\ln^2 x}}\cdot2\ln x\cdot\dfrac{1}{x}=\dfrac{\ln x}{x\sqrt{1+\ln^2 x}}$`, String.raw`$y'=\dfrac{1}{2}\sqrt{x\sin x\sqrt{1-\mathrm{e}^x}}\left[\dfrac{1}{x}+\cot x-\dfrac{\mathrm{e}^x}{2(1-\mathrm{e}^x)}\right]$`],
      ans: 'A',
      exp: String.raw`用 $\mathrm{sh}'x=\mathrm{ch}\,x$、$\mathrm{ch}'x=\mathrm{sh}\,x$，结合乘积与复合求导。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q12-s7',
      src: 'ch2-2-q12',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\mathrm{arch}(\mathrm{e}^{2x})$
______`,
      ans: String.raw`$y'=\dfrac{1}{\sqrt{(\mathrm{e}^{2x})^2-1}}\cdot\mathrm{e}^{2x}\cdot2=\dfrac{2\mathrm{e}^{2x}}{\sqrt{\mathrm{e}^{4x}-1}}$`,
      exp: String.raw`用 $\mathrm{sh}'x=\mathrm{ch}\,x$、$\mathrm{ch}'x=\mathrm{sh}\,x$，结合乘积与复合求导。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q12-s8',
      src: 'ch2-2-q12',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\arctan(\mathrm{th}\ x)$
（　）`,
      opts: [String.raw`$$=\sin x\cdot\ln\tan x.$$`, String.raw`$y^{(n)}=(n+x)\mathrm{e}^x$`, String.raw`$=\dfrac{1}{1+2\mathrm{sh}^2 x}$`, String.raw`$$=-4\mathrm{e}^x\cos x.$$`],
      ans: 'C',
      exp: String.raw`用 $\mathrm{sh}'x=\mathrm{ch}\,x$、$\mathrm{ch}'x=\mathrm{sh}\,x$，结合乘积与复合求导。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q12-s9',
      src: 'ch2-2-q12',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\ln\mathrm{ch}\ x+\dfrac{1}{2\mathrm{ch}^2 x}$
______`,
      ans: String.raw`$y'=\dfrac{1}{\mathrm{ch}\ x}\mathrm{sh}\ x-\dfrac{1}{(2\mathrm{ch}^2 x)^2}\cdot4\mathrm{ch}\ x\mathrm{sh}\ x=\dfrac{\mathrm{sh}\ x}{\mathrm{ch}\ x}-\dfrac{\mathrm{sh}\ x}{\mathrm{ch}^3 x}$
$=\dfrac{\mathrm{sh}\ x(\mathrm{ch}^2 x-1)}{\mathrm{ch}^3 x}=\dfrac{\mathrm{sh}^3 x}{\mathrm{ch}^3 x}=\mathrm{th}^3 x$.`,
      exp: String.raw`用 $\mathrm{sh}'x=\mathrm{ch}\,x$、$\mathrm{ch}'x=\mathrm{sh}\,x$，结合乘积与复合求导。`,
      rubric: []
    },
    {
      id: 'o-ch2-2-q12-s10',
      src: 'ch2-2-q12',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列函数的导数：
$y=\mathrm{ch}^2\left(\dfrac{x-1}{x+1}\right)$.
（　）`,
      opts: [String.raw`$=\dfrac{2}{(x+1)^2}\mathrm{sh}\left(2\cdot\dfrac{x-1}{x+1}\right)$`, String.raw`$=\sin 2x[f'(\sin^2 x)-f'(\cos^2 x)]$`, String.raw`$=2x\ln x\cos x+x\cos x-x^2\ln x\sin x$`, String.raw`$=\sin 2x\sin(x^2)+2x\sin^2 x\cos(x^2)$`],
      ans: 'A',
      exp: String.raw`用 $\mathrm{sh}'x=\mathrm{ch}\,x$、$\mathrm{ch}'x=\mathrm{sh}\,x$，结合乘积与复合求导。`,
      rubric: []
    }
  ]
};
