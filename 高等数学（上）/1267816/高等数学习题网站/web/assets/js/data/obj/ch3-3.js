/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch3-3',
  name: '习题3-3 泰勒公式',
  questions: [
    {
      id: 'o-ch3-3-q6',
      src: 'ch3-3-q6',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'choice',
      score: 3,
      q: String.raw`$f(x)=\tan x$ 带佩亚诺余项的 3 阶麦克劳林公式为（　）。`,
      opts: [String.raw`$x+\dfrac{x^3}{3}+o(x^3)$`, String.raw`$x-\dfrac{x^3}{3}+o(x^3)$`, String.raw`$x+\dfrac{x^3}{6}+o(x^3)$`, String.raw`$x+x^3+o(x^3)$`],
      ans: 'A',
      exp: String.raw`用已知展开式运算到 $x^n$ 项，余项写 $o(x^n)$。`,
      rubric: []
    },
    {
      id: 'o-ch3-3-q9-s1',
      src: 'ch3-3-q9',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`应用 3 阶泰勒公式求下列各数的近似值，并估计误差：
$\sqrt[3]{30}$
______`,
      ans: String.raw`因为
$$\begin{aligned}
f(x)&=\sqrt[3]{1+x}=(1+x)^{\frac{1}{3}}\\
&\approx1+\frac{1}{3}x+\frac{\frac{1}{3}\left(\frac{1}{3}-1\right)}{2!}x^2+\frac{\frac{1}{3}\left(\frac{1}{3}-1\right)\left(\frac{1}{3}-2\right)}{3!}x^3\\
&=1+\frac{1}{3}x-\frac{1}{9}x^2+\frac{5}{81}x^3,\\
R_3(x)&=\frac{\frac{1}{3}\left(\frac{1}{3}-1\right)\left(\frac{1}{3}-2\right)\left(\frac{1}{3}-3\right)}{4!}(1+\xi)^{\frac{1}{3}-4}x^4,
\end{aligned}$$
其中 $\xi$ 介于 $0$ 与 $x$ 之间. 故
$$\sqrt[3]{30}=\sqrt[3]{27+3}=3\sqrt[3]{1+\frac{1}{9}}\approx3\left[1+\frac{1}{3}\cdot\frac{1}{9}-\frac{1}{9}\left(\frac{1}{9}\right)^2+\frac{5}{81}\left(\frac{1}{9}\right)^3\right]\approx3.10724.$$
误差
$$|R_3|=3\cdot\left|\frac{\frac{1}{3}\left(\frac{1}{3}-1\right)\left(\frac{1}{3}-2\right)\left(\frac{1}{3}-3\right)}{4!}(1+\xi)^{\frac{1}{3}-4}\left(\frac{1}{9}\right)^4\right|,$$
$\xi$ 介于 $0$ 与 $\dfrac{1}{9}$ 之间，即 $0<\xi<\dfrac{1}{9}$，因此
$$|R_3|=\left|\frac{80}{4!\cdot3^{11}}\right|\approx1.88\times10^{-5}.$$`,
      exp: String.raw`选展开点并确定 $\Delta x$，用三阶泰勒多项式计算，再用余项估计误差。`,
      rubric: []
    },
    {
      id: 'o-ch3-3-q9-s2',
      src: 'ch3-3-q9',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'choice',
      score: 5,
      q: String.raw`应用 3 阶泰勒公式求下列各数的近似值，并估计误差：
$\sin18^\circ$
（　）`,
      opts: [String.raw`$$|R_3|=\left|\frac{80}{4!\cdot3^{11}}\right|\approx1.88\times10^{-5}.$$`, String.raw`$$\frac{1}{2}(\mathrm{e}^x+\mathrm{e}^y)>\mathrm{e}^{\frac{x+y}{2}}\quad(x\neq y).$$`, String.raw`$|R_3|\leqslant\dfrac{1}{4!}\left(\dfrac{\pi}{10}\right)^4\approx1.3\times10^{-4}$`, String.raw`$$x\ln x+y\ln y>(x+y)\ln\frac{x+y}{2}\quad(x\neq y).$$`],
      ans: 'C',
      exp: String.raw`选展开点并确定 $\Delta x$，用三阶泰勒多项式计算，再用余项估计误差。`,
      rubric: []
    },
    {
      id: 'o-ch3-3-q10-s1',
      src: 'ch3-3-q10',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`利用泰勒公式求下列极限：
$\lim\limits_{x\to+\infty}\left(\sqrt[3]{x^3+3x^2}-\sqrt[4]{x^4-2x^3}\right)$
______`,
      ans: String.raw`$$\lim_{x\to+\infty}\left(\sqrt[3]{x^3+3x^2}-\sqrt[4]{x^4-2x^3}\right)$$
$$=\lim_{x\to+\infty}x\left[\left(1+\frac{3}{x}\right)^{\frac{1}{3}}-\left(1-\frac{2}{x}\right)^{\frac{1}{4}}\right]$$
$$=\lim_{x\to+\infty}x\left[1+\frac{1}{3}\cdot\frac{3}{x}+o\left(\frac{1}{x}\right)-1+\frac{1}{4}\cdot\frac{2}{x}+o\left(\frac{1}{x}\right)\right]$$
$$=\lim_{x\to+\infty}\left[\frac{3}{2}+\frac{o\left(\frac{1}{x}\right)}{\frac{1}{x}}\right]=\frac{3}{2}.$$`,
      exp: String.raw`将各函数展开到足够阶数使分子分母同阶，再取极限。`,
      rubric: []
    },
    {
      id: 'o-ch3-3-q10-s2',
      src: 'ch3-3-q10',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'choice',
      score: 3,
      q: String.raw`利用泰勒公式求下列极限：
$\lim\limits_{x\to0}\dfrac{\cos x-\mathrm{e}^{-\frac{x^2}{2}}}{x^2[x+\ln(1-x)]}$
（　）`,
      opts: [String.raw`$$=\lim_{x\to0}\frac{\left(\frac{1}{4!}-\frac{1}{8}\right)x^4+o(x^4)}{-\frac{1}{2}x^4+o(x^4)}=\lim_{x\to0}\frac{-\frac{1}{12}+\frac{o(x^4)}{x^4}}{-\frac{1}{2}+\frac{o(x^4)}{x^4}}=\frac{-\frac{1}{12}}{-\frac{1}{2}}=\frac{1}{6}.$$`, String.raw`$$=\lim_{x\to0}\frac{\frac{1}{8}x^4+o(x^4)}{-\frac{3}{2}x^4+o(x^4)}=\lim_{x\to0}\frac{\frac{1}{8}+\frac{o(x^4)}{x^4}}{-\frac{3}{2}+\frac{o(x^4)}{x^4}}=\frac{\frac{1}{8}}{-\frac{3}{2}}=-\frac{1}{12}.$$`, String.raw`$\lim\limits_{x\to+\infty}\left[\left(a_1^{\frac{1}{x}}+a_2^{\frac{1}{x}}+\cdots+a_n^{\frac{1}{x}}\right)/n\right]^{nx}=a_1a_2\cdots a_n$`, String.raw`$$=\lim_{x\to0}\frac{x-\ln(1+x)}{x^2}=\lim_{x\to0}\frac{1-\dfrac{1}{1+x}}{2x}=\lim_{x\to0}\frac{1}{2(1+x)}=\frac{1}{2}.$$`],
      ans: 'A',
      exp: String.raw`将各函数展开到足够阶数使分子分母同阶，再取极限。`,
      rubric: []
    },
    {
      id: 'o-ch3-3-q10-s3',
      src: 'ch3-3-q10',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`利用泰勒公式求下列极限：
$\lim\limits_{x\to0}\dfrac{1+\frac{1}{2}x^2-\sqrt{1+x^2}}{(\cos x-\mathrm{e}^{x^2})\sin x^2}$
______`,
      ans: String.raw`$\lim\limits_{x\to0}\dfrac{1+\frac{1}{2}x^2-\sqrt{1+x^2}}{(\cos x-\mathrm{e}^{x^2})\sin x^2}$
$$=\lim_{x\to0}\frac{1+\frac{1}{2}x^2-\left(1+\frac{1}{2}x^2-\frac{1}{8}x^4+o(x^4)\right)}{\left[1-\frac{1}{2}x^2+o(x^2)-1-x^2+o(x^2)\right]\left[x^2+o(x^2)\right]}$$
$$=\lim_{x\to0}\frac{\frac{1}{8}x^4+o(x^4)}{-\frac{3}{2}x^4+o(x^4)}=\lim_{x\to0}\frac{\frac{1}{8}+\frac{o(x^4)}{x^4}}{-\frac{3}{2}+\frac{o(x^4)}{x^4}}=\frac{\frac{1}{8}}{-\frac{3}{2}}=-\frac{1}{12}.$$`,
      exp: String.raw`将各函数展开到足够阶数使分子分母同阶，再取极限。`,
      rubric: []
    },
    {
      id: 'o-ch3-3-q10-s4',
      src: 'ch3-3-q10',
      point: ['第3章 微分中值定理与导数的应用', '洛必达法则与泰勒公式'],
      type: 'choice',
      score: 3,
      q: String.raw`利用泰勒公式求下列极限：
$\lim\limits_{x\to\infty}\left[x-x^2\ln\left(1+\dfrac{1}{x}\right)\right]$
（　）`,
      opts: [String.raw`$$y^{(2m+1)}(0)=-2m(2m-1)y^{(2m-1)}(0)=(-1)(2m)!.$$`, String.raw`$$|\arctan a-\arctan b|=\frac{1}{1+\xi^2}|a-b|\leqslant|a-b|.$$`, String.raw`$$=\lim_{x\to\infty}\left[x-x+\frac{1}{2}+\frac{o\left(\frac{1}{x^2}\right)}{\frac{1}{x^2}}\right]=\frac{1}{2}.$$`, String.raw`$\dfrac{1}{2}(x^n+y^n)>\left(\dfrac{x+y}{2}\right)^n\quad(x>0,y>0,x\neq y,n>1)$`],
      ans: 'C',
      exp: String.raw`将各函数展开到足够阶数使分子分母同阶，再取极限。`,
      rubric: []
    }
  ]
};
