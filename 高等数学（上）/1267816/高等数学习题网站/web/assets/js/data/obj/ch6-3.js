/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch6-3',
  name: '总习题六',
  questions: [
    {
      id: 'o-ch6-3-q1-s1',
      src: 'ch6-3-q1',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`填空：
曲线 $y=x^5-5x^4+6x$ 与 $x$ 轴所围成的图形的面积 $A=$ ______
______`,
      ans: String.raw`令 $x^3-5x^2+6x=0$，解得 $x=0,2,3$.
当 $0\leqslant x\leqslant2$ 时，$y\geqslant0$；当 $2\leqslant x\leqslant3$ 时，$y\leqslant0$. 故
$$A=\int_0^2(x^3-5x^2+6x)\mathrm{d}x-\int_2^3(x^3-5x^2+6x)\mathrm{d}x$$
$$=\left[\frac14x^4-\frac53x^3+3x^2\right]_0^2-\left[\frac14x^4-\frac53x^3+3x^2\right]_2^3=\frac{37}{12}.$$`,
      exp: String.raw`用定积分求面积和弧长公式，先确定积分区间与被积式。`,
      rubric: []
    },
    {
      id: 'o-ch6-3-q1-s2',
      src: 'ch6-3-q1',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      score: 5,
      q: String.raw`填空：
曲线 $y=\dfrac{\sqrt{x}}{3}(3-x)$ 上相应于 $1\leqslant x\leqslant3$ 的一段弧的长度 $s=$ ______.
______`,
      ans: String.raw`$s=\displaystyle\int_1^3\sqrt{1+y'^2}\mathrm{d}x=\int_1^3\frac{1+x}{2\sqrt{x}}\mathrm{d}x=\left[\sqrt{x}+\frac13x^{\frac32}\right]_1^3=2\sqrt3-\frac43$`,
      exp: String.raw`用定积分求面积和弧长公式，先确定积分区间与被积式。`,
      rubric: []
    },
    {
      id: 'o-ch6-3-q2',
      src: 'ch6-3-q2',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'choice',
      score: 3,
      q: String.raw`设在 $[a,b]$ 上 $f(x)>0,\ f'(x)>0,\ f''(x)<0$，记 $A_1=\displaystyle\int_a^b f(x)\mathrm{d}x,\ A_2=f(a)(b-a),\ A_3=\dfrac{1}{2}[f(a)+f(b)](b-a)$，则（　）。`,
      opts: [String.raw`$A_1<A_2<A_3$`, String.raw`$A_2<A_1<A_3$`, String.raw`$A_3<A_1<A_2$`, String.raw`$A_2<A_3<A_1$`],
      ans: 'D',
      exp: String.raw`按物理模型写微元积分并比较各选项。`,
      rubric: [],
      fig: 'assets/img/fig6-34.png'
    },
    {
      id: 'o-ch6-3-q3',
      src: 'ch6-3-q3',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'choice',
      score: 2,
      q: String.raw`一金属棒长 $3\ \mathrm{m}$，离左端 $x\ \mathrm{m}$ 处线密度 $\rho(x)=\dfrac{1}{\sqrt{x+1}}\ \mathrm{kg/m}$，$[0,x]$ 一段质量为全棒一半时 $x=$______。`,
      opts: [String.raw`$-29$`, String.raw`$\dfrac{1}{2}$`, String.raw`$\dfrac{3}{4}$`, String.raw`$\dfrac{5}{4}$`],
      ans: 'D',
      exp: String.raw`由线密度积分求质量，或由面积关系列方程求未知曲线。`,
      rubric: []
    },
    {
      id: 'o-ch6-3-q7-s1',
      src: 'ch6-3-q7',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`过坐标原点作曲线 $y=\ln x$ 的切线，该切线与曲线 $y=\ln x$ 及 $x$ 轴围成平面图形 $D$.
求平面图形 $D$ 的面积 $A$
______`,
      ans: String.raw`设切点的横坐标为 $x_0$，则曲线 $y=\ln x$ 在点 $(x_0,\ln x_0)$ 处的切线方程是
$$y=\ln x_0+\frac1{x_0}(x-x_0).$$
由该切线过原点知 $y=\ln x_0-1=0$，从而 $x_0=e$，所以该切线的方程是
$$y=\frac1ex.$$
平面图形 $D$ 的面积
$$A=\int_0^1(e^y-ey)\mathrm{d}y=\frac12e-1.$$`,
      exp: String.raw`参数方程用 $V=\pi\int y^2x'\mathrm{d}t$；绕非坐标轴旋转用微元法或换元。`,
      rubric: []
    },
    {
      id: 'o-ch6-3-q7-s2',
      src: 'ch6-3-q7',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`过坐标原点作曲线 $y=\ln x$ 的切线，该切线与曲线 $y=\ln x$ 及 $x$ 轴围成平面图形 $D$.
求平面图形 $D$ 绕直线 $x=\mathrm{e}$ 旋转一周所得旋转体的体积 $V$.
______`,
      ans: String.raw`切线 $y=\dfrac xe$ 与 $x$ 轴及直线 $x=e$ 所围成的三角形绕直线 $x=e$ 旋转所得的圆锥体的体积为
$$V_1=\frac13\pi e^2.$$
曲线 $y=\ln x$ 与 $x$ 轴及直线 $x=e$ 所围成的图形绕直线 $x=e$ 旋转所得的旋转体的体积为
$$V_2=\int_0^1\pi(e-e^y)^2\mathrm{d}y=\frac\pi2(-e^2+4e-1),$$
因此，所求旋转体的体积为
$$V=V_1-V_2=\frac\pi6(5e^2-12e+3).$$`,
      exp: String.raw`参数方程用 $V=\pi\int y^2x'\mathrm{d}t$；绕非坐标轴旋转用微元法或换元。`,
      rubric: []
    },
    {
      id: 'o-ch6-3-q8',
      src: 'ch6-3-q8',
      point: ['第6章 定积分的应用', '定积分的几何应用'],
      type: 'choice',
      score: 2,
      q: String.raw`由曲线 $y=x^{\frac32}$、直线 $x=4$ 及 $x$ 轴所围图形绕 $y$ 轴旋转而成的旋转体体积为______。`,
      opts: [String.raw`$\dfrac{512}{7}\pi$`, String.raw`$4-\dfrac{1}{x^2}$`, String.raw`$x-y+1=0$`, String.raw`$0.0002$`],
      ans: 'A',
      exp: String.raw`参数方程用 $V=\pi\int y^2x'\mathrm{d}t$；绕非坐标轴旋转用微元法或换元。`,
      rubric: []
    },
    {
      id: 'o-ch6-3-q14-s1',
      src: 'ch6-3-q14',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`某建筑工程打地基时，需用汽锤将桩打进土层. 汽锤每次击打，都要克服土层对桩的阻力作功. 设土层对桩的阻力的大小与桩被打进地下的深度成正比（比例系数为 $k,k>0$）. 汽锤第一次击打将桩打进地下 $a\ \mathrm{m}$. 根据设计方案，要求汽锤每次击打桩时所作的功与前一次击打时所作的功之比为常数 $r$（$0<r<1$）. 问
汽锤击打桩 3 次后，可将桩打进地下多深？
______`,
      ans: String.raw`设第 $n$ 次击打后，桩被打进地下 $x_n$，第 $n$ 次击打时，汽锤克服阻力所作的功为 $W_n(n\in\mathbf{N}^*)$. 由题设，当桩被打进地下的深度为 $x$ 时，土层对桩的阻力的大小为 $kx$，所以
$$W_1=\int_0^{x_1}kx\mathrm{d}x=\frac k2x_1^2=\frac k2a^2,$$
$$W_2=\int_{x_1}^{x_2}kx\mathrm{d}x=\frac k2(x_2^2-x_1^2)=\frac k2(x_2^2-a^2).$$
由 $W_2=rW_1$，可得
$$x_2^2-a^2=ra^2,$$
即 $x_2^2=(1+r)a^2$.
$$W_3=\int_{x_2}^{x_3}kx\mathrm{d}x=\frac k2(x_3^2-x_2^2)=\frac k2\left[x_3^2-(1+r)a^2\right],$$
由 $W_3=rW_2=r^2W_1$，可得
$$x_3^2-(1+r)a^2=r^2a^2,$$
从而
$$x_3=\sqrt{1+r+r^2}a\ \mathrm{m}.$$
即汽锤击打桩3次后，可将桩打进地下 $\sqrt{1+r+r^2}a$ m.`,
      exp: String.raw`取微元，写微元功、压力或引力，注意坐标选取与积分限。`,
      rubric: []
    },
    {
      id: 'o-ch6-3-q14-s2',
      src: 'ch6-3-q14',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`某建筑工程打地基时，需用汽锤将桩打进土层. 汽锤每次击打，都要克服土层对桩的阻力作功. 设土层对桩的阻力的大小与桩被打进地下的深度成正比（比例系数为 $k,k>0$）. 汽锤第一次击打将桩打进地下 $a\ \mathrm{m}$. 根据设计方案，要求汽锤每次击打桩时所作的功与前一次击打时所作的功之比为常数 $r$（$0<r<1$）. 问
若击打次数不限，则汽锤至多能将桩打进地下多深？
______`,
      ans: String.raw`$W_n=\displaystyle\int_{x_{n-1}}^{x_n}kx\mathrm{d}x=\frac k2(x_n^2-x_{n-1}^2)$，由 $W_n=rW_{n-1}$，可得
$$x_n^2-x_{n-1}^2=r(x_{n-1}^2-x_{n-2}^2),$$
由(1)知 $x_2^2-x_1^2=ra^2$，因此 $x_n^2-x_{n-1}^2=r^{n-1}a^2$，从而由归纳法，可得
$$x_n=\sqrt{1+r+\cdots+r^{n-1}}a,$$
故
$$\lim_{n\to\infty}x_n=\lim_{n\to\infty}a\sqrt{\frac{1-r^n}{1-r}}=\frac{a}{\sqrt{1-r}},$$
即若击打次数不限，汽锤至多能将桩打进地下 $\dfrac{a}{\sqrt{1-r}}$ m.`,
      exp: String.raw`取微元，写微元功、压力或引力，注意坐标选取与积分限。`,
      rubric: []
    }
  ]
};
