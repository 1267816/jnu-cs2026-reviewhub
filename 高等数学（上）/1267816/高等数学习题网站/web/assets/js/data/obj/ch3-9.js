/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch3-9',
  name: '总习题三',
  questions: [
    {
      id: 'o-ch3-9-q2',
      src: 'ch3-9-q2',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'choice',
      score: 3,
      q: String.raw`设在 $[0,1]$ 上 $f''(x)>0$，则（　）。`,
      opts: [String.raw`$f'(1)>f'(0)>f(1)-f(0)$`, String.raw`$f'(1)>f(1)-f(0)>f'(0)$`, String.raw`$f(1)-f(0)>f'(1)>f'(0)$`, String.raw`$f'(1)>f(0)-f(1)>f'(0)$`],
      ans: 'B',
      exp: String.raw`由 $f''>0$ 知 $f'$ 单调增，再用拉格朗日中值定理比较 $f(1)-f(0)$ 与 $f'(0),f'(1)$。`,
      rubric: []
    },
    {
      id: 'o-ch3-9-q3',
      src: 'ch3-9-q3',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：$f(x)=|x|$ 在 $[-1,1]$ 上连续、在 $(-1,1)$ 内除 $x=0$ 外处处可导，且存在 $\xi\in(-1,1)$ 使 $f(1)-f(-1)=f'(\xi)\cdot2$。`,
      ans: false,
      exp: String.raw`取在分段点不可导的分段函数（如折线），说明不存在满足结论的 $\xi$。`,
      rubric: []
    },
    {
      id: 'o-ch3-9-q4',
      src: 'ch3-9-q4',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'choice',
      score: 2,
      q: String.raw`设 $\lim\limits_{x\to\infty}f'(x)=k$，则 $\lim\limits_{x\to\infty}[f(x+a)-f(x)]=$______。`,
      opts: [String.raw`$-1$`, String.raw`$ka$`, String.raw`$12$`, String.raw`$17$`],
      ans: 'B',
      exp: String.raw`由 $f'(x)\to k$ 用拉格朗日中值定理或洛必达法则求差商极限 $\lim[f(x+a)-f(x)]$。`,
      rubric: []
    },
    {
      id: 'o-ch3-9-q10-s1',
      src: 'ch3-9-q10',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'choice',
      score: 3,
      q: String.raw`求下列极限：
$\lim\limits_{x\to1}\dfrac{x-x^x}{1-x+\ln x}$
（　）`,
      opts: [String.raw`$-29$`, String.raw`$x_0$`, String.raw`$$=2.$$`, String.raw`$17$`],
      ans: 'C',
      exp: String.raw`取对数化为 $\dfrac00$ 或 $\dfrac\infty\infty$，用洛必达法则或等价无穷小。`,
      rubric: []
    },
    {
      id: 'o-ch3-9-q10-s2',
      src: 'ch3-9-q10',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列极限：
$\lim\limits_{x\to0}\left[\dfrac{1}{\ln(1+x)}-\dfrac{1}{x}\right]$
______`,
      ans: String.raw`$\lim\limits_{x\to0}\left[\dfrac{1}{\ln(1+x)}-\dfrac{1}{x}\right]=\lim\limits_{x\to0}\dfrac{x-\ln(1+x)}{x\ln(1+x)}$
$$=\lim_{x\to0}\frac{x-\ln(1+x)}{x^2}=\lim_{x\to0}\frac{1-\dfrac{1}{1+x}}{2x}=\lim_{x\to0}\frac{1}{2(1+x)}=\frac{1}{2}.$$`,
      exp: String.raw`取对数化为 $\dfrac00$ 或 $\dfrac\infty\infty$，用洛必达法则或等价无穷小。`,
      rubric: []
    },
    {
      id: 'o-ch3-9-q10-s3',
      src: 'ch3-9-q10',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'choice',
      score: 3,
      q: String.raw`求下列极限：
$\lim\limits_{x\to+\infty}\left(\dfrac{2}{\pi}\arctan x\right)^x$
（　）`,
      opts: [String.raw`$\lim\limits_{x\to+\infty}\left(\dfrac{2}{\pi}\arctan x\right)^x=\mathrm{e}^{-\frac{2}{\pi}}$`, String.raw`$$|\arctan a-\arctan b|=\frac{1}{1+\xi^2}|a-b|\leqslant|a-b|.$$`, String.raw`$\dfrac{1}{2}(x^n+y^n)>\left(\dfrac{x+y}{2}\right)^n\quad(x>0,y>0,x\neq y,n>1)$`, String.raw`$$y^{(2m+1)}(0)=-2m(2m-1)y^{(2m-1)}(0)=(-1)(2m)!.$$`],
      ans: 'A',
      exp: String.raw`取对数化为 $\dfrac00$ 或 $\dfrac\infty\infty$，用洛必达法则或等价无穷小。`,
      rubric: []
    },
    {
      id: 'o-ch3-9-q10-s4',
      src: 'ch3-9-q10',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列极限：
$\lim\limits_{x\to\infty}\left[\left(a_1^{\frac{1}{x}}+a_2^{\frac{1}{x}}+\cdots+a_n^{\frac{1}{x}}\right)/n\right]^{nx}$（其中 $a_1,a_2,\cdots,a_n>0$）
______`,
      ans: String.raw`$\lim\limits_{x\to+\infty}\left[\left(a_1^{\frac{1}{x}}+a_2^{\frac{1}{x}}+\cdots+a_n^{\frac{1}{x}}\right)/n\right]^{nx}=\mathrm{e}^{\lim\limits_{x\to+\infty}nx\left[\ln\left(a_1^{\frac{1}{x}}+a_2^{\frac{1}{x}}+\cdots+a_n^{\frac{1}{x}}\right)-\ln n\right]}$，
而
$$\lim_{x\to+\infty}nx\left[\ln\left(a_1^{\frac{1}{x}}+a_2^{\frac{1}{x}}+\cdots+a_n^{\frac{1}{x}}\right)-\ln n\right]$$
$$=n\lim_{x\to+\infty}\frac{\ln\left(a_1^{\frac{1}{x}}+a_2^{\frac{1}{x}}+\cdots+a_n^{\frac{1}{x}}\right)-\ln n}{\frac{1}{x}}$$
$$=n\lim_{x\to+\infty}\frac{\dfrac{1}{a_1^{\frac{1}{x}}+a_2^{\frac{1}{x}}+\cdots+a_n^{\frac{1}{x}}}\left[a_1^{\frac{1}{x}}\ln a_1+a_2^{\frac{1}{x}}\ln a_2+\cdots+a_n^{\frac{1}{x}}\ln a_n\right]\left(\dfrac{1}{x}\right)'}{\left(\dfrac{1}{x}\right)'}$$
$$=n\cdot\frac{1}{n}(\ln a_1+\ln a_2+\cdots+\ln a_n)=\ln(a_1a_2\cdots a_n),$$
故 $\lim\limits_{x\to+\infty}\left[\left(a_1^{\frac{1}{x}}+a_2^{\frac{1}{x}}+\cdots+a_n^{\frac{1}{x}}\right)/n\right]^{nx}=a_1a_2\cdots a_n$.`,
      exp: String.raw`取对数化为 $\dfrac00$ 或 $\dfrac\infty\infty$，用洛必达法则或等价无穷小。`,
      rubric: []
    },
    {
      id: 'o-ch3-9-q11-s1',
      src: 'ch3-9-q11',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'choice',
      score: 3,
      q: String.raw`求下列函数在指定点 $x_0$ 处具有指定阶数及余项的泰勒公式：
$f(x)=x^3\ln x,x_0=1,n=4$，拉格朗日余项
（　）`,
      opts: [String.raw`$1$`, String.raw`$2$`, String.raw`$x$`, String.raw`$17$`],
      ans: 'C',
      exp: String.raw`按题意求导展开到指定阶，拉格朗日余项写含 $\xi$ 的余项，佩亚诺余项写 $o((x-x_0)^n)$。`,
      rubric: []
    },
    {
      id: 'o-ch3-9-q11-s2',
      src: 'ch3-9-q11',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列函数在指定点 $x_0$ 处具有指定阶数及余项的泰勒公式：
$f(x)=\arctan x,x_0=0,n=3$，佩亚诺余项
______`,
      ans: String.raw`$f(0)=0,f'(x)=\dfrac{1}{1+x^2},f'(0)=1;f''(x)=-\dfrac{2x}{(1+x^2)^2},f''(0)=0;f'''(x)=-\dfrac{2(1-3x^2)}{(1+x^2)^3},f'''(0)=-2$;
因此，
$$\arctan x=x-\frac{x^2}{3}+o(x^4).$$
注：也可用下列方法求 $y=\arctan x$ 在 $x=0$ 处的导数.
对 $y'=\dfrac{1}{1+x^2}$，即 $(1+x^2)y'=1$，求 $n$ 阶导数：
$$(1+x^2)y^{(n+1)}+2nxy^{(n)}+n(n-1)y^{(n-1)}=0,$$
令 $x=0$ 得
$$y^{(n+1)}(0)=-n(n-1)y^{(n-1)}(0),$$
由 $y''(0)=0,y'(0)=1$ 得
$$y^{(2m)}(0)=0,$$
$$y^{(2m+1)}(0)=-2m(2m-1)y^{(2m-1)}(0)=(-1)(2m)!.$$`,
      exp: String.raw`按题意求导展开到指定阶，拉格朗日余项写含 $\xi$ 的余项，佩亚诺余项写 $o((x-x_0)^n)$。`,
      rubric: []
    },
    {
      id: 'o-ch3-9-q11-s3',
      src: 'ch3-9-q11',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'choice',
      score: 3,
      q: String.raw`求下列函数在指定点 $x_0$ 处具有指定阶数及余项的泰勒公式：
$f(x)=\mathrm{e}^{\sin x},x_0=0,n=3$，佩亚诺余项
（　）`,
      opts: [String.raw`$$\mathrm{e}^{\sin x}=1+\left(x-\frac{1}{6}x^3\right)+\frac{1}{2}x^2+\frac{1}{6}x^3+o(x^3)=1+x+\frac{1}{2}x^2+o(x^3).$$`, String.raw`$$=\lim_{x\to0}\frac{x-\ln(1+x)}{x^2}=\lim_{x\to0}\frac{1-\dfrac{1}{1+x}}{2x}=\lim_{x\to0}\frac{1}{2(1+x)}=\frac{1}{2}.$$`, String.raw`$\lim\limits_{x\to+\infty}\left[\left(a_1^{\frac{1}{x}}+a_2^{\frac{1}{x}}+\cdots+a_n^{\frac{1}{x}}\right)/n\right]^{nx}=a_1a_2\cdots a_n$`, String.raw`$$=\lim_{x\to\infty}\left[x-x+\frac{1}{2}+\frac{o\left(\frac{1}{x^2}\right)}{\frac{1}{x^2}}\right]=\frac{1}{2}.$$`],
      ans: 'A',
      exp: String.raw`按题意求导展开到指定阶，拉格朗日余项写含 $\xi$ 的余项，佩亚诺余项写 $o((x-x_0)^n)$。`,
      rubric: []
    },
    {
      id: 'o-ch3-9-q11-s4',
      src: 'ch3-9-q11',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`求下列函数在指定点 $x_0$ 处具有指定阶数及余项的泰勒公式：
$f(x)=\ln\cos x,x_0=0,n=6$，佩亚诺余项
______`,
      ans: String.raw`$\ln\cos x=\ln[1+(\cos x-1)]=\cos x-1-\dfrac{1}{2}(\cos x-1)^2+\dfrac{1}{3}(\cos x-1)^3+o(x^6)$，又，$\cos x-1=-\dfrac{1}{2}x^2+\dfrac{1}{4!}x^4-\dfrac{1}{6!}x^6+o(x^7)$，因此，
$$\ln\cos x=\left(-\frac{1}{2}x^2+\frac{1}{24}x^4-\frac{1}{720}x^6\right)-\frac{1}{2}\left(\frac{1}{4}x^4-\frac{1}{24}x^6\right)+\frac{1}{3}\left(-\frac{1}{8}x^6\right)+o(x^6)$$
$$=-\frac{1}{2}x^2-\frac{1}{12}x^4-\frac{1}{45}x^6+o(x^6).$$`,
      exp: String.raw`按题意求导展开到指定阶，拉格朗日余项写含 $\xi$ 的余项，佩亚诺余项写 $o((x-x_0)^n)$。`,
      rubric: []
    },
    {
      id: 'o-ch3-9-q12-s1',
      src: 'ch3-9-q12',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 3,
      q: String.raw`证明下列不等式：
当 $0<x_1<x_2<\dfrac{\pi}{2}$ 时，$\dfrac{\tan x_2}{\tan x_1}>\dfrac{x_2}{x_1}$
（　）`,
      opts: [String.raw`$$\ln(1+x)>\frac{\arctan x}{1+x}.$$`, String.raw`$\ln^2 b-\ln^2 a>\dfrac{4}{\mathrm{e}^2}(b-a)$`, String.raw`$$\frac{\tan x_2}{\tan x_1}>\frac{x_2}{x_1}.$$`, String.raw`$$\tan x>x+\frac{1}{3}x^3\quad\left(0<x<\frac{\pi}{2}\right).$$`],
      ans: 'C',
      exp: String.raw`移项构造辅助函数求导判单调，或对差式用拉格朗日中值定理。`,
      rubric: []
    },
    {
      id: 'o-ch3-9-q12-s2',
      src: 'ch3-9-q12',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`证明下列不等式：
当 $x>0$ 时，$\ln(1+x)>\dfrac{\arctan x}{1+x}$
______`,
      ans: String.raw`取函数 $f(x)=(1+x)\ln(1+x)-\arctan x\ (x>0)$.
当 $x>0$ 时，
$$f'(x)=\ln(1+x)+1-\frac{1}{1+x^2}>0,$$
故 $f(x)$ 在 $(0,+\infty)$ 内单调增加，因此，当 $x>0$ 时，
$$f(x)>f(0),$$
即 $(1+x)\ln(1+x)-\arctan x>0$，亦即
$$\ln(1+x)>\frac{\arctan x}{1+x}.$$`,
      exp: String.raw`移项构造辅助函数求导判单调，或对差式用拉格朗日中值定理。`,
      rubric: []
    },
    {
      id: 'o-ch3-9-q12-s3',
      src: 'ch3-9-q12',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 3,
      q: String.raw`证明下列不等式：
当 $\mathrm{e}<a<b<\mathrm{e}^2$ 时，$\ln^2 b-\ln^2 a>\dfrac{4}{\mathrm{e}^2}(b-a)$
（　）`,
      opts: [String.raw`$\ln^2 b-\ln^2 a>\dfrac{4}{\mathrm{e}^2}(b-a)$`, String.raw`$$\frac{\tan x_2}{\tan x_1}>\frac{x_2}{x_1}.$$`, String.raw`$$\ln(1+x)>\frac{\arctan x}{1+x}.$$`, String.raw`$$\tan x>x+\frac{1}{3}x^3\quad\left(0<x<\frac{\pi}{2}\right).$$`],
      ans: 'A',
      exp: String.raw`移项构造辅助函数求导判单调，或对差式用拉格朗日中值定理。`,
      rubric: []
    }
  ]
};
