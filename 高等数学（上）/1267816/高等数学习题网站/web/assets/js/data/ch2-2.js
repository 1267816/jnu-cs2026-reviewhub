/* 高等数学第2章 习题2-2 函数的求导法则。（7题）。 */
export default {
  id: 'ch2-2',
  name: '习题2-2 函数的求导法则',
  questions: [
    {
      id: 'ch2-2-q1',
      point: ['第2章 导数与微分', '余切、余割导数公式推导'],
      type: 'calc',
      score: 8,
      q: String.raw`推导余切函数及余割函数的导数公式：$(\cot x)'=-\csc^2 x,\quad(\csc x)'=-\csc x\cot x.$`,
      ans: String.raw`$(\cot x)'=\left(\dfrac{\cos x}{\sin x}\right)'=\dfrac{-\sin x\sin x-\cos x\cos x}{\sin^2 x}=-\dfrac{1}{\sin^2 x}=-\csc^2 x.$
$(\csc x)'=\left(\dfrac{1}{\sin x}\right)'=\dfrac{-\cos x}{\sin^2 x}=-\csc x\cot x.$`,
      exp: String.raw`化为 $\cot x=\dfrac{\cos x}{\sin x}$、$\csc x=\dfrac{1}{\sin x}$，用商的求导法则。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-2-q2',
      point: ['第2章 导数与微分', '基本初等函数求导法则'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数的导数：
(1) $y=x^3+\dfrac{7}{x^4}-\dfrac{2}{x}+12$；　(2) $y=5x^3-2^x+3\mathrm{e}^x$；
(3) $y=2\tan x+\sec x-1$；　(4) $y=\sin x\cos x$；
(5) $y=x^2\ln x$；　(6) $y=3\mathrm{e}^x\cos x$；
(7) $y=\dfrac{\ln x}{x}$；　(8) $y=\dfrac{\mathrm{e}^x}{x^2}+\ln 3$；
(9) $y=x^2\ln x\cos x$；　(10) $s=\dfrac{1+\sin t}{1+\cos t}$.`,
      ans: String.raw`(1) $y'=3x^2-\dfrac{28}{x^5}+\dfrac{2}{x^2}$.
(2) $y'=15x^2-2^x\ln 2+3\mathrm{e}^x$.
(3) $y'=2\sec^2 x+\sec x\tan x=\sec x(2\sec x+\tan x)$.
(4) $y'=\left(\dfrac{1}{2}\sin 2x\right)'=\dfrac{1}{2}\cdot 2\cos 2x=\cos 2x$.
(5) $y'=2x\ln x+x^2\cdot\dfrac{1}{x}=x(2\ln x+1)$.
(6) $y'=3\mathrm{e}^x\cos x-3\mathrm{e}^x\sin x=3\mathrm{e}^x(\cos x-\sin x)$.
(7) $y'=\dfrac{\frac{1}{x}\cdot x-\ln x}{x^2}=\dfrac{1-\ln x}{x^2}$.
(8) $y'=\dfrac{\mathrm{e}^x\cdot x^2-2x\mathrm{e}^x}{x^4}=\dfrac{\mathrm{e}^x(x-2)}{x^3}$.
(9) $y'=2x\ln x\cos x+x^2\cdot\dfrac{1}{x}\cos x+x^2\ln x(-\sin x)$
$=2x\ln x\cos x+x\cos x-x^2\ln x\sin x$.
(10) $s'=\dfrac{\cos t(1+\cos t)-(1+\sin t)(-\sin t)}{(1+\cos t)^2}=\dfrac{1+\sin t+\cos t}{(1+\cos t)^2}$.`,
      exp: String.raw`逐项用幂函数、指数函数、三角函数求导公式，注意系数与符号。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 1},
        {text: String.raw`第(2)小题正确`, score: 1},
        {text: String.raw`第(3)小题正确`, score: 1},
        {text: String.raw`第(4)小题正确`, score: 1},
        {text: String.raw`第(5)小题正确`, score: 1},
        {text: String.raw`第(6)小题正确`, score: 1},
        {text: String.raw`第(7)小题正确`, score: 1},
        {text: String.raw`第(8)小题正确`, score: 1},
        {text: String.raw`第(9)小题正确`, score: 1},
        {text: String.raw`第(10)小题正确`, score: 1}
      ]
    },
    {
      id: 'ch2-2-q3',
      point: ['第2章 导数与微分', '求函数在给定点的导数'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数在给定点处的导数：
(1) $y=\sin x-\cos x$，求 $y'|_{x=\frac{\pi}{6}}$ 和 $y'|_{x=\frac{\pi}{4}}$；
(2) $\rho=\theta\sin\theta+\dfrac{1}{2}\cos\theta$，求 $\left.\dfrac{\mathrm{d}\rho}{\mathrm{d}\theta}\right|_{\theta=\frac{\pi}{4}}$；
(3) $f(x)=\dfrac{3}{5-x}+\dfrac{x^2}{5}$，求 $f'(0)$ 和 $f'(2)$.`,
      ans: String.raw`(1) $y'=\cos x+\sin x, y'|_{x=\frac{\pi}{6}}=\cos\dfrac{\pi}{6}+\sin\dfrac{\pi}{6}=\dfrac{\sqrt{3}+1}{2}$，
$y'|_{x=\frac{\pi}{4}}=\cos\dfrac{\pi}{4}+\sin\dfrac{\pi}{4}=\sqrt{2}$.
(2) $\dfrac{\mathrm{d}\rho}{\mathrm{d}\theta}=\sin\theta+\theta\cos\theta+\dfrac{1}{2}(-\sin\theta)=\dfrac{1}{2}\sin\theta+\theta\cos\theta$，
$\left.\dfrac{\mathrm{d}\rho}{\mathrm{d}\theta}\right|_{\theta=\frac{\pi}{4}}=\dfrac{1}{2}\sin\dfrac{\pi}{4}+\dfrac{\pi}{4}\cos\dfrac{\pi}{4}=\dfrac{\sqrt{2}}{4}\left(1+\dfrac{\pi}{2}\right)$.
(3) $f'(x)=\dfrac{3}{(5-x)^2}+\dfrac{2}{5}x$, $f'(0)=\dfrac{3}{25}$, $f'(2)=\dfrac{1}{3}+\dfrac{4}{5}=\dfrac{17}{15}$.`,
      exp: String.raw`先求导函数，再代入给定点，注意特殊角的三角函数值。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 4},
        {text: String.raw`第(2)小题正确`, score: 3},
        {text: String.raw`第(3)小题正确`, score: 3}
      ]
    },
    {
      id: 'ch2-2-q4',
      point: ['第2章 导数与微分', '导数在运动学中的应用'],
      type: 'calc',
      score: 10,
      q: String.raw`以初速 $v_0$ 竖直上抛的物体，其上升高度 $s$ 与时间 $t$ 的关系是 $s=v_0t-\dfrac{1}{2}gt^2$. 求：
(1) 该物体的速度 $v(t)$；(2) 该物体达到最高点的时刻.`,
      ans: String.raw`(1) $v(t)=\dfrac{\mathrm{d}s}{\mathrm{d}t}=v_0-gt$.
(2) 物体达到最高点的时刻 $v=0$，即 $v_0-gt=0$，故 $t=\dfrac{v_0}{g}$.`,
      exp: String.raw`对位移函数求导得速度，令速度为零求到达最高点的时刻。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch2-2-q5',
      point: ['第2章 导数与微分', '切线与法线方程'],
      type: 'calc',
      score: 6,
      q: String.raw`求曲线 $y=2\sin x+x^2$ 上横坐标为 $x=0$ 的点处的切线方程和法线方程.`,
      ans: String.raw`$y'=2\cos x+2x, y'|_{x=0}=2, y|_{x=0}=0$，
因此曲线在点 $(0,0)$ 处的切线方程为
$y-0=2(x-0)$，
即 $2x-y=0$，法线方程为
$y-0=-\dfrac{1}{2}(x-0)$，
即 $x+2y=0$.`,
      exp: String.raw`求导得斜率，代入横坐标得切点，写点斜式切线，法线斜率取负倒数。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch2-2-q6',
      point: ['第2章 导数与微分', '复合函数求导（一次复合）'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数的导数：
(1) $y=(2x+5)^4$；　(2) $y=\cos(4-3x)$；
(3) $y=\mathrm{e}^{-3x^2}$；　(4) $y=\ln(1+x^2)$；
(5) $y=\sin^2 x$；　(6) $y=\sqrt{a^2-x^2}$；
(7) $y=\tan x^2$；　(8) $y=\arctan(\mathrm{e}^x)$；
(9) $y=(\arcsin x)^2$；　(10) $y=\ln\cos x$.`,
      ans: String.raw`(1) $y'=4(2x+5)^3\cdot2=8(2x+5)^3$.
(2) $y'=-\sin(4-3x)(-3)=3\sin(4-3x)$.
(3) $y'=\mathrm{e}^{-3x^2}\cdot(-6x)=-6x\mathrm{e}^{-3x^2}$.
(4) $y'=\dfrac{1}{1+x^2}\cdot2x=\dfrac{2x}{1+x^2}$.
(5) $y'=2\sin x\cos x=\sin 2x$.
(6) $y'=\dfrac{1}{2\sqrt{a^2-x^2}}(-2x)=-\dfrac{x}{\sqrt{a^2-x^2}}$.
(7) $y'=\sec^2 x^2\cdot2x=2x\sec^2 x^2$.
(8) $y'=\dfrac{1}{1+(\mathrm{e}^x)^2}\cdot\mathrm{e}^x=\dfrac{\mathrm{e}^x}{1+\mathrm{e}^{2x}}$.
(9) $y'=2\arcsin x\cdot\dfrac{1}{\sqrt{1-x^2}}=\dfrac{2}{\sqrt{1-x^2}}\arcsin x$.
(10) $y'=\dfrac{1}{\cos x}(-\sin x)=-\tan x$.`,
      exp: String.raw`从外到内逐层求导再相乘，注意内层函数的导数。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 1},
        {text: String.raw`第(2)小题正确`, score: 1},
        {text: String.raw`第(3)小题正确`, score: 1},
        {text: String.raw`第(4)小题正确`, score: 1},
        {text: String.raw`第(5)小题正确`, score: 1},
        {text: String.raw`第(6)小题正确`, score: 1},
        {text: String.raw`第(7)小题正确`, score: 1},
        {text: String.raw`第(8)小题正确`, score: 1},
        {text: String.raw`第(9)小题正确`, score: 1},
        {text: String.raw`第(10)小题正确`, score: 1}
      ]
    },
    {
      id: 'ch2-2-q7',
      point: ['第2章 导数与微分', '复合函数求导（反三角与指数三角）'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数的导数：
(1) $y=\arcsin(1-2x)$；　(2) $y=\dfrac{1}{\sqrt{1-x^2}}$；
(3) $y=\mathrm{e}^{-\frac{x}{2}}\cos 3x$；　(4) $y=\arccos\dfrac{1}{x}$；
(5) $y=\dfrac{1-\ln x}{1+\ln x}$；　(6) $y=\dfrac{\sin 2x}{x}$；
(7) $y=\arcsin\sqrt{x}$；　(8) $y=\ln(x+\sqrt{a^2+x^2})$；
(9) $y=\ln(\sec x+\tan x)$；　(10) $y=\ln(\csc x-\cot x)$.`,
      ans: String.raw`(1) $y'=\dfrac{1}{\sqrt{1-(1-2x)^2}}\cdot(-2)=-\dfrac{1}{\sqrt{x-x^2}}$.
(2) $y'=\dfrac{-\frac{(-2x)}{2\sqrt{1-x^2}}}{(\sqrt{1-x^2})^2}=\dfrac{x}{\sqrt{(1-x^2)^3}}$.
(3) $y'=-\dfrac{1}{2}\mathrm{e}^{-\frac{x}{2}}\cos 3x-3\mathrm{e}^{-\frac{x}{2}}\sin 3x$
$=-\dfrac{1}{2}\mathrm{e}^{-\frac{x}{2}}(\cos 3x+6\sin 3x)$.
(4) $y'=-\dfrac{1}{\sqrt{1-\left(\frac{1}{x}\right)^2}}\cdot\left(-\dfrac{1}{x^2}\right)=\dfrac{|x|}{x^2\sqrt{x^2-1}}$.
(5) $y'=\dfrac{-\frac{1}{x}(1+\ln x)-(1-\ln x)\cdot\frac{1}{x}}{(1+\ln x)^2}=-\dfrac{2}{x(1+\ln x)^2}$.
(6) $y'=\dfrac{2x\cos 2x-\sin 2x}{x^2}$.
(7) $y'=\dfrac{1}{\sqrt{1-(\sqrt{x})^2}}\cdot\dfrac{1}{2\sqrt{x}}=\dfrac{1}{2\sqrt{x-x^2}}$.
(8) $y'=\dfrac{1}{x+\sqrt{a^2+x^2}}\left(1+\dfrac{2x}{2\sqrt{a^2+x^2}}\right)=\dfrac{1}{x+\sqrt{a^2+x^2}}\cdot\dfrac{x+\sqrt{a^2+x^2}}{\sqrt{a^2+x^2}}$
$=\dfrac{1}{\sqrt{a^2+x^2}}$.
(9) $y'=\dfrac{1}{\sec x+\tan x}(\sec x\tan x+\sec^2 x)=\sec x$.
(10) $y'=\dfrac{1}{\csc x-\cot x}(-\csc x\cot x+\csc^2 x)=\csc x$.`,
      exp: String.raw`识别外层与内层函数，反三角函数套求导公式，指数与三角函数组合用链式法则。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 1},
        {text: String.raw`第(2)小题正确`, score: 1},
        {text: String.raw`第(3)小题正确`, score: 1},
        {text: String.raw`第(4)小题正确`, score: 1},
        {text: String.raw`第(5)小题正确`, score: 1},
        {text: String.raw`第(6)小题正确`, score: 1},
        {text: String.raw`第(7)小题正确`, score: 1},
        {text: String.raw`第(8)小题正确`, score: 1},
        {text: String.raw`第(9)小题正确`, score: 1},
        {text: String.raw`第(10)小题正确`, score: 1}
      ]
    },
    {
      id: 'ch2-2-q8',
      point: ['第2章 导数与微分', '复合函数求导（多层复合）'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数的导数：
(1) $y=\left(\arcsin\dfrac{x}{2}\right)^2$；　(2) $y=\ln\tan\dfrac{x}{2}$；
(3) $y=\sqrt{1+\ln^2 x}$；　(4) $y=\mathrm{e}^{\arctan\sqrt{x}}$；
(5) $y=\sin^n x\cos nx$；　(6) $y=\arctan\dfrac{x+1}{x-1}$；
(7) $y=\dfrac{\arcsin x}{\arccos x}$；　(8) $y=\ln\ln x$；
(9) $y=\dfrac{\sqrt{1+x}-\sqrt{1-x}}{\sqrt{1+x}+\sqrt{1-x}}$；　(10) $y=\arcsin\sqrt{\dfrac{1-x}{1+x}}$.`,
      ans: String.raw`(1) $y'=2\arcsin\dfrac{x}{2}\cdot\dfrac{1}{\sqrt{1-\left(\frac{x}{2}\right)^2}}\cdot\dfrac{1}{2}=\dfrac{2\arcsin\frac{x}{2}}{\sqrt{4-x^2}}$.
(2) $y'=\dfrac{1}{\tan\frac{x}{2}}\sec^2\dfrac{x}{2}\cdot\dfrac{1}{2}=\dfrac{1}{2\sin\frac{x}{2}\cos\frac{x}{2}}=\dfrac{1}{\sin x}=\csc x$.
(3) $y'=\dfrac{1}{2\sqrt{1+\ln^2 x}}\cdot2\ln x\cdot\dfrac{1}{x}=\dfrac{\ln x}{x\sqrt{1+\ln^2 x}}$.
(4) $y'=\mathrm{e}^{\arctan\sqrt{x}}\cdot\dfrac{1}{1+(\sqrt{x})^2}\cdot\dfrac{1}{2\sqrt{x}}=\dfrac{1}{2\sqrt{x}(1+x)}\mathrm{e}^{\arctan\sqrt{x}}$.
(5) $y'=n\sin^{n-1}x\cos x\cos nx+\sin^n x(-\sin nx)\cdot n$
$=n\sin^{n-1}x(\cos x\cos nx-\sin x\sin nx)$
$=n\sin^{n-1}x\cos(n+1)x$.
(6) $y'=\dfrac{1}{1+\left(\dfrac{x+1}{x-1}\right)^2}\cdot\dfrac{(x-1)-(x+1)}{(x-1)^2}=\dfrac{-2}{(x-1)^2+(x+1)^2}$
$=-\dfrac{1}{1+x^2}$.
(7) $$y'=\frac{\frac{1}{\sqrt{1-x^2}}\arccos x-\arcsin x\left(-\frac{1}{\sqrt{1-x^2}}\right)}{(\arccos x)^2}$$
$$=\frac{\arccos x+\arcsin x}{\sqrt{1-x^2}(\arccos x)^2}=\frac{\pi}{2\sqrt{1-x^2}(\arccos x)^2}.$$
(8) $y'=\dfrac{1}{\ln\ln x}\cdot\dfrac{1}{\ln x}\cdot\dfrac{1}{x}=\dfrac{1}{x\ln x\ln\ln x}$.
(9) $$y'=\frac{\left(\frac{1}{2\sqrt{1+x}}+\frac{1}{2\sqrt{1-x}}\right)\left(\sqrt{1+x}+\sqrt{1-x}\right)-\left(\sqrt{1+x}-\sqrt{1-x}\right)\left(\frac{1}{2\sqrt{1+x}}-\frac{1}{2\sqrt{1-x}}\right)}{\left(\sqrt{1+x}+\sqrt{1-x}\right)^2}$$
$$=\frac{1}{2}\frac{\frac{1}{\sqrt{1+x}\sqrt{1-x}}\left(\sqrt{1+x}+\sqrt{1-x}\right)^2+\frac{1}{\sqrt{1+x}\sqrt{1-x}}\left(\sqrt{1+x}-\sqrt{1-x}\right)^2}{2+2\sqrt{1-x^2}}$$
$$=\frac{1}{4}\frac{2+2}{\left(1+\sqrt{1-x^2}\right)\sqrt{1-x^2}}=\frac{1-\sqrt{1-x^2}}{x^2\sqrt{1-x^2}}.$$
(10) $$y'=\frac{1}{\sqrt{1-\left(\sqrt{\frac{1-x}{1+x}}\right)^2}}\cdot\frac{1}{2\sqrt{\frac{1-x}{1+x}}}\cdot\frac{-(1+x)-(1-x)}{(1+x)^2}$$
$$=-\frac{1}{\sqrt{1-\frac{1-x}{1+x}}}\cdot\frac{1}{\sqrt{\frac{1-x}{1+x}}}\cdot\frac{1}{(1+x)^2}$$
$$=-\frac{1}{\sqrt{2x(1+x)}\sqrt{1-x}}=-\frac{1}{(1+x)\sqrt{2x(1-x)}}.$$`,
      exp: String.raw`由外向内逐层求导，每层乘以内层导数，注意平方与复合结构的层次。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 1},
        {text: String.raw`第(2)小题正确`, score: 1},
        {text: String.raw`第(3)小题正确`, score: 1},
        {text: String.raw`第(4)小题正确`, score: 1},
        {text: String.raw`第(5)小题正确`, score: 1},
        {text: String.raw`第(6)小题正确`, score: 1},
        {text: String.raw`第(7)小题正确`, score: 1},
        {text: String.raw`第(8)小题正确`, score: 1},
        {text: String.raw`第(9)小题正确`, score: 1},
        {text: String.raw`第(10)小题正确`, score: 1}
      ]
    },
    {
      id: 'ch2-2-q9',
      point: ['第2章 导数与微分', '抽象函数的复合求导'],
      type: 'calc',
      score: 8,
      q: String.raw`设函数 $f(x)$ 和 $g(x)$ 可导，且 $f^2(x)+g^2(x)\neq0$，试求函数 $y=\sqrt{f^2(x)+g^2(x)}$ 的导数.`,
      ans: String.raw`$y'=\dfrac{1}{2\sqrt{f^2(x)+g^2(x)}}[2f(x)f'(x)+2g(x)g'(x)]$
$=\dfrac{f(x)f'(x)+g(x)g'(x)}{\sqrt{f^2(x)+g^2(x)}}$.`,
      exp: String.raw`把 $f^2(x)+g^2(x)$ 看作整体用链式法则，再整理化简。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-2-q10',
      point: ['第2章 导数与微分', '抽象函数求导'],
      type: 'calc',
      score: 10,
      q: String.raw`设 $f(x)$ 可导，求下列函数的导数 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$：
(1) $y=f(x^2)$；　(2) $y=f(\sin^2 x)+f(\cos^2 x)$.`,
      ans: String.raw`(1) $y'=f'(x^2)2x=2xf'(x^2)$.
(2) $y'=f'(\sin^2 x)2\sin x\cos x+f'(\cos^2 x)2\cos x(-\sin x)$
$=\sin 2x[f'(\sin^2 x)-f'(\cos^2 x)]$.`,
      exp: String.raw`把 $f(\cdot)$ 看作复合函数，先对外层求导再乘内层函数的导数。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch2-2-q11',
      point: ['第2章 导数与微分', '乘积与复合求导综合'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数的导数：
(1) $y=\mathrm{e}^{-x}(x^2-2x+3)$；　(2) $y=\sin^2 x\cdot\sin(x^2)$；
(3) $y=\left(\arctan\dfrac{x}{2}\right)^2$；　(4) $y=\dfrac{\ln x}{x^n}$；
(5) $y=\dfrac{\mathrm{e}^t-\mathrm{e}^{-t}}{\mathrm{e}^t+\mathrm{e}^{-t}}$；　(6) $y=\ln\cos\dfrac{1}{x}$；
(7) $y=\mathrm{e}^{-\sin^2\frac{1}{x}}$；　(8) $y=\sqrt{x+\sqrt{x}}$；
(9) $y=x\arcsin\dfrac{x}{2}+\sqrt{4-x^2}$；　(10) $y=\arcsin\dfrac{2t}{1+t^2}$.`,
      ans: String.raw`(1) $y'=-\mathrm{e}^{-x}(x^2-2x+3)+\mathrm{e}^{-x}(2x-2)=\mathrm{e}^{-x}(-x^2+4x-5)$.
(2) $y'=2\sin x\cos x\cdot\sin(x^2)+\sin^2 x\cos(x^2)\cdot2x$
$=\sin 2x\sin(x^2)+2x\sin^2 x\cos(x^2)$.
(3) $y'=2\arctan\dfrac{x}{2}\cdot\dfrac{1}{1+\left(\dfrac{x}{2}\right)^2}\cdot\dfrac{1}{2}=\dfrac{4}{4+x^2}\arctan\dfrac{x}{2}$.
(4) $y'=\dfrac{\dfrac{1}{x}x^n-nx^{n-1}\ln x}{x^{2n}}=\dfrac{1-n\ln x}{x^{n+1}}$.
(5) $y'=\dfrac{(\mathrm{e}^t+\mathrm{e}^{-t})(\mathrm{e}^t+\mathrm{e}^{-t})-(\mathrm{e}^t-\mathrm{e}^{-t})(\mathrm{e}^t-\mathrm{e}^{-t})}{(\mathrm{e}^t+\mathrm{e}^{-t})^2}$
$=\dfrac{4}{(\mathrm{e}^t+\mathrm{e}^{-t})^2}$.
或 $y'=(\mathrm{th}\ t)'=\dfrac{1}{\mathrm{ch}^2 t}$.
(6) $y'=\dfrac{1}{\cos\frac{1}{x}}\left(-\sin\dfrac{1}{x}\right)\cdot\left(-\dfrac{1}{x^2}\right)=\dfrac{1}{x^2}\tan\dfrac{1}{x}$.
(7) $y'=\mathrm{e}^{-\sin^2\frac{1}{x}}\left(-2\sin\dfrac{1}{x}\cos\dfrac{1}{x}\right)\cdot\left(-\dfrac{1}{x^2}\right)=\dfrac{1}{x^2}\sin\dfrac{2}{x}\mathrm{e}^{-\sin^2\frac{1}{x}}$.
(8) $y'=\dfrac{1}{2\sqrt{x+\sqrt{x}}}\left(1+\dfrac{1}{2\sqrt{x}}\right)=\dfrac{2\sqrt{x}+1}{4\sqrt{x}\sqrt{x+\sqrt{x}}}$.
(9) $$y'=\arcsin\frac{x}{2}+x\cdot\frac{1}{\sqrt{1-\left(\frac{x}{2}\right)^2}}\cdot\frac{1}{2}+\frac{-2x}{2\sqrt{4-x^2}}$$
$$=\arcsin\frac{x}{2}+\frac{x}{\sqrt{4-x^2}}-\frac{x}{\sqrt{4-x^2}}=\arcsin\frac{x}{2}.$$
(10) $$y'=\frac{1}{\sqrt{1-\left(\frac{2t}{1+t^2}\right)^2}}\cdot\frac{2(1+t^2)-2t\cdot2t}{(1+t^2)^2}$$
$$=\frac{1+t^2}{\sqrt{(1-t^2)^2}}\cdot\frac{2(1-t^2)}{(1+t^2)^2}=\frac{2(1-t^2)}{|1-t^2|(1+t^2)}$$
$$=\begin{cases}\dfrac{2}{1+t^2}, & |t|<1,\\[4pt]-\dfrac{2}{1+t^2}, & |t|>1.\end{cases}$$`,
      exp: String.raw`乘积用 $(uv)'=u'v+uv'$，每一因子按需用链式法则，最后提取公因式。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 1},
        {text: String.raw`第(2)小题正确`, score: 1},
        {text: String.raw`第(3)小题正确`, score: 1},
        {text: String.raw`第(4)小题正确`, score: 1},
        {text: String.raw`第(5)小题正确`, score: 1},
        {text: String.raw`第(6)小题正确`, score: 1},
        {text: String.raw`第(7)小题正确`, score: 1},
        {text: String.raw`第(8)小题正确`, score: 1},
        {text: String.raw`第(9)小题正确`, score: 1},
        {text: String.raw`第(10)小题正确`, score: 1}
      ]
    },
    {
      id: 'ch2-2-q12',
      point: ['第2章 导数与微分', '双曲函数求导'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列函数的导数：
(1) $y=\mathrm{ch}(\mathrm{sh}\ x)$；　(2) $y=\mathrm{sh}\ x\cdot\mathrm{e}^{\mathrm{ch}\ x}$；
(3) $y=\mathrm{th}(\ln x)$；　(4) $y=\mathrm{sh}^3 x+\mathrm{ch}^2 x$；
(5) $y=\mathrm{th}(1-x^2)$；　(6) $y=\mathrm{arsh}(x^2+1)$；
(7) $y=\mathrm{arch}(\mathrm{e}^{2x})$；　(8) $y=\arctan(\mathrm{th}\ x)$；
(9) $y=\ln\mathrm{ch}\ x+\dfrac{1}{2\mathrm{ch}^2 x}$；　(10) $y=\mathrm{ch}^2\left(\dfrac{x-1}{x+1}\right)$.`,
      ans: String.raw`(1) $y'=\mathrm{sh}(\mathrm{sh}\ x)\cdot\mathrm{ch}\ x=\mathrm{ch}\ x\mathrm{sh}(\mathrm{sh}\ x)$.
(2) $y'=\mathrm{ch}\ x\mathrm{e}^{\mathrm{ch}\ x}+\mathrm{sh}\ x\mathrm{e}^{\mathrm{ch}\ x}\mathrm{sh}\ x=\mathrm{e}^{\mathrm{ch}\ x}(\mathrm{ch}\ x+\mathrm{sh}^2 x)$.
(3) $y'=\dfrac{1}{\mathrm{ch}^2(\ln x)}\cdot\dfrac{1}{x}=\dfrac{1}{x\mathrm{ch}^2(\ln x)}$.
(4) $y'=3\mathrm{sh}^2 x\mathrm{ch}\ x+2\mathrm{ch}\ x\mathrm{sh}\ x=\mathrm{sh}\ x\mathrm{ch}\ x(3\mathrm{sh}\ x+2)$.
(5) $y'=\dfrac{1}{\mathrm{ch}^2(1-x^2)}\cdot(-2x)=-\dfrac{2x}{\mathrm{ch}^2(1-x^2)}$.
(6) $y'=\dfrac{1}{\sqrt{1+(x^2+1)^2}}\cdot2x=\dfrac{2x}{\sqrt{x^4+2x^2+2}}$.
(7) $y'=\dfrac{1}{\sqrt{(\mathrm{e}^{2x})^2-1}}\cdot\mathrm{e}^{2x}\cdot2=\dfrac{2\mathrm{e}^{2x}}{\sqrt{\mathrm{e}^{4x}-1}}$.
(8) $y'=\dfrac{1}{1+(\mathrm{th}\ x)^2}\cdot\dfrac{1}{\mathrm{ch}^2 x}=\dfrac{1}{1+\dfrac{\mathrm{sh}^2 x}{\mathrm{ch}^2 x}}\cdot\dfrac{1}{\mathrm{ch}^2 x}=\dfrac{1}{\mathrm{ch}^2 x+\mathrm{sh}^2 x}$
$=\dfrac{1}{1+2\mathrm{sh}^2 x}$.
(9) $y'=\dfrac{1}{\mathrm{ch}\ x}\mathrm{sh}\ x-\dfrac{1}{(2\mathrm{ch}^2 x)^2}\cdot4\mathrm{ch}\ x\mathrm{sh}\ x=\dfrac{\mathrm{sh}\ x}{\mathrm{ch}\ x}-\dfrac{\mathrm{sh}\ x}{\mathrm{ch}^3 x}$
$=\dfrac{\mathrm{sh}\ x(\mathrm{ch}^2 x-1)}{\mathrm{ch}^3 x}=\dfrac{\mathrm{sh}^3 x}{\mathrm{ch}^3 x}=\mathrm{th}^3 x$.
(10) $y'=2\mathrm{ch}\left(\dfrac{x-1}{x+1}\right)\mathrm{sh}\left(\dfrac{x-1}{x+1}\right)\cdot\dfrac{x+1-(x-1)}{(x+1)^2}$
$=\dfrac{2}{(x+1)^2}\mathrm{sh}\left(2\cdot\dfrac{x-1}{x+1}\right)$.`,
      exp: String.raw`用 $\mathrm{sh}'x=\mathrm{ch}\,x$、$\mathrm{ch}'x=\mathrm{sh}\,x$，结合乘积与复合求导。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 1},
        {text: String.raw`第(2)小题正确`, score: 1},
        {text: String.raw`第(3)小题正确`, score: 1},
        {text: String.raw`第(4)小题正确`, score: 1},
        {text: String.raw`第(5)小题正确`, score: 1},
        {text: String.raw`第(6)小题正确`, score: 1},
        {text: String.raw`第(7)小题正确`, score: 1},
        {text: String.raw`第(8)小题正确`, score: 1},
        {text: String.raw`第(9)小题正确`, score: 1},
        {text: String.raw`第(10)小题正确`, score: 1}
      ]
    },
    {
      id: 'ch2-2-q13',
      point: ['第2章 导数与微分', '可导与连续函数的乘积可导性'],
      type: 'calc',
      score: 8,
      q: String.raw`设函数 $f(x)$ 和 $g(x)$ 均在点 $x_0$ 的某一邻域内有定义，$f(x)$ 在 $x_0$ 处可导，$f(x_0)=0$，$g(x)$ 在 $x_0$ 处连续，试讨论 $f(x)g(x)$ 在 $x_0$ 处的可导性.`,
      ans: String.raw`由 $f(x)$ 在 $x_0$ 处可导，且 $f(x_0)=0$，则有
$$f'(x_0)=\lim_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}=\lim_{x\to x_0}\frac{f(x)}{x-x_0};$$
由 $g(x)$ 在 $x_0$ 处连续，则有 $\lim\limits_{x\to x_0}g(x)=g(x_0)$，故
$$\lim_{x\to x_0}\frac{f(x)g(x)-f(x_0)g(x_0)}{x-x_0}=\lim_{x\to x_0}\frac{f(x)}{x-x_0}g(x)=f'(x_0)g(x_0),$$
即 $f(x)g(x)$ 在 $x_0$ 处可导，其导数为 $f'(x_0)g(x_0)$.`,
      exp: String.raw`用导数定义考察 $f(x)g(x)$ 在 $x_0$ 处的差商，利用 $f(x_0)=0$ 与 $g$ 连续求极限。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch2-2-q14',
      point: ['第2章 导数与微分', '函数方程确定的函数求导'],
      type: 'calc',
      score: 10,
      q: String.raw`设函数 $f(x)$ 满足下列条件：
(1) $f(x+y)=f(x)\cdot f(y)$，对一切 $x,y\in\mathbf{R}$；
(2) $f(x)=1+xg(x)$，而 $\lim\limits_{x\to0}g(x)=1$.
试证明 $f(x)$ 在 $\mathbf{R}$ 上处处可导，且 $f'(x)=f(x)$.`,
      ans: String.raw`由(2)知 $f(0)=1$，故
$$f'(x)=\lim_{\Delta x\to0}\frac{f(x+\Delta x)-f(x)}{\Delta x}=\lim_{\Delta x\to0}\frac{f(x)f(\Delta x)-f(x)}{\Delta x}$$
$$=\lim_{\Delta x\to0}\left[f(x)\cdot\frac{f(\Delta x)-1}{\Delta x}\right]=\lim_{\Delta x\to0}\left[f(x)\cdot\frac{\Delta x g(\Delta x)}{\Delta x}\right]$$
$$=\lim_{\Delta x\to0}[f(x)g(\Delta x)]=f(x)\cdot1=f(x).$$`,
      exp: String.raw`由 $f(x+y)=f(x)f(y)$ 与 $f(x)=1+xg(x)$ 先求 $f(0)$，再用导数定义求 $f'(x)$ 或对 $x$ 求导。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    }
  ]
};
