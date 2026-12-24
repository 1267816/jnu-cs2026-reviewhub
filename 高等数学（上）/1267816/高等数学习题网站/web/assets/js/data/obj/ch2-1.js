/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch2-1',
  name: '习题2-1 导数概念',
  questions: [
    {
      id: 'o-ch2-1-q6',
      src: 'ch2-1-q6',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 3,
      q: String.raw`设 $f'(x_0)$ 存在，下列极限中表示 $2f'(x_0)$ 的是（　）。`,
      opts: [String.raw`$\lim\limits_{\Delta x\to0}\dfrac{f(x_0-\Delta x)-f(x_0)}{\Delta x}$`, String.raw`$\lim\limits_{h\to0}\dfrac{f(x_0+h)-f(x_0)}{h}$`, String.raw`$\lim\limits_{h\to0}\dfrac{f(x_0+h)-f(x_0-h)}{h}$`, String.raw`$\lim\limits_{x\to0}\dfrac{f(x)}{x}$（其中 $f(0)=0$，$f'(0)$ 存在）`],
      ans: 'C',
      exp: String.raw`把极限变形为 $\dfrac{f(x_0+\Delta x)-f(x_0)}{\Delta x}$ 的倍数，注意自变量增量的符号与系数。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q10',
      src: 'ch2-1-q10',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'fill',
      score: 2,
      q: String.raw`已知物体的运动规律为 $s=t^3$ m，则物体在 $t=2$ s 时的速度为______m/s。`,
      ans: String.raw`$12$`,
      exp: String.raw`路程对时间的导数就是瞬时速度，先求导再代入 $t=2$。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q11',
      src: 'ch2-1-q11',
      point: ['第2章 导数与微分', '导数运算与高阶导数'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若 $f(x)$ 为偶函数且 $f'(0)$ 存在，则 $f'(0)=0$。`,
      ans: true,
      exp: String.raw`由 $f'(0)=\lim\limits_{\Delta x\to0}\dfrac{f(\Delta x)-f(0)}{\Delta x}$，利用偶函数 $f(-\Delta x)=f(\Delta x)$ 与 $f'(0)$ 存在，比较 $\Delta x\to0^+$ 与 $0^-$ 的极限。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q12',
      src: 'ch2-1-q12',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 3,
      q: String.raw`曲线 $y=\sin x$ 在 $x=\dfrac{2\pi}{3}$ 处的切线斜率为（　）。`,
      opts: [String.raw`$-\dfrac{1}{2}$`, String.raw`$\dfrac{1}{2}$`, String.raw`$-1$`, String.raw`$\dfrac{\sqrt{3}}{2}$`],
      ans: 'A',
      exp: String.raw`切线斜率就是导数值，先求导再代入给定横坐标。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q14',
      src: 'ch2-1-q14',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'fill',
      score: 2,
      q: String.raw`曲线 $y=\mathrm{e}^x$ 在点 $(0,1)$ 处的切线方程为______。`,
      ans: String.raw`$x-y+1=0$`,
      exp: String.raw`求导得切线斜率，用点斜式写切线方程，法线斜率取负倒数；平行切线令两处斜率相等。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q15',
      src: 'ch2-1-q15',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'fill',
      score: 2,
      q: String.raw`在抛物线 $y=x^2$ 上，切线平行于过 $x_1=1$ 与 $x_2=3$ 两点割线的点为______。`,
      ans: String.raw`$(2,4)$`,
      exp: String.raw`求导得切线斜率，用点斜式写切线方程，法线斜率取负倒数；平行切线令两处斜率相等。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q16',
      src: 'ch2-1-q16',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 3,
      q: String.raw`关于 $y=|\sin x|$ 与 $y=\begin{cases}x^2\sin\dfrac{1}{x},&x\ne0,\\0,&x=0\end{cases}$ 在 $x=0$ 处的连续性与可导性，正确的是（　）。`,
      opts: [String.raw`两者都连续且可导`, String.raw`前者连续不可导，后者连续且可导`, String.raw`前者连续且可导，后者连续不可导`, String.raw`两者都连续但都不可导`],
      ans: 'B',
      exp: String.raw`分段点先看左右极限判断连续性，再分别按定义求左右导数；左右导数存在且相等才可导。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q17',
      src: 'ch2-1-q17',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 3,
      q: String.raw`设 $f(x)=\begin{cases}x^2,&x\leqslant1,\\ax+b,&x>1.\end{cases}$ 若 $f(x)$ 在 $x=1$ 处连续且可导，则 $(a,b)=$（　）。`,
      opts: [String.raw`$(2,-1)$`, String.raw`$(1,0)$`, String.raw`$(2,1)$`, String.raw`$(-2,1)$`],
      ans: 'A',
      exp: String.raw`分段点先看左右极限判断连续性，再分别按定义求左右导数；左右导数存在且相等才可导。`,
      rubric: []
    },
    {
      id: 'o-ch2-1-q18',
      src: 'ch2-1-q18',
      point: ['第2章 导数与微分', '导数概念与可导性'],
      type: 'choice',
      score: 3,
      q: String.raw`设 $f(x)=\begin{cases}-x,&x<0,\\x^2,&x\geqslant0.\end{cases}$ 关于 $f'_-(0),f'_+(0)$ 及 $f'(0)$ 正确的是（　）。`,
      opts: [String.raw`$f'_-(0)=-1,\ f'_+(0)=0$，$f'(0)$ 不存在`, String.raw`$f'_-(0)=0,\ f'_+(0)=-1$，$f'(0)$ 不存在`, String.raw`$f'_-(0)=1,\ f'_+(0)=0$，$f'(0)=0$`, String.raw`$f'_-(0)=f'_+(0)=-1$，$f'(0)=-1$`],
      ans: 'A',
      exp: String.raw`分段点先看左右极限判断连续性，再分别按定义求左右导数；左右导数存在且相等才可导。`,
      rubric: []
    }
  ]
};
