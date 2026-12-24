/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch7-6',
  name: '习题7-6 高阶线性微分方程',
  questions: [
    {
      id: 'o-ch7-6-q1',
      src: 'ch7-6-q1',
      point: ['第7章 微分方程', '线性微分方程解的结构'],
      type: 'choice',
      score: 3,
      q: String.raw`下列函数组在其定义区间内线性相关的是（　）。`,
      opts: [String.raw`$x,\ x^2$`, String.raw`$x,\ 2x$`, String.raw`$\mathrm{e}^{-x},\ \mathrm{e}^{x}$`, String.raw`$\cos 2x,\ \sin 2x$`],
      ans: 'B',
      exp: String.raw`计算朗斯基行列式 $W$，恒不为零则线性无关；恒为零时需进一步讨论。`,
      rubric: []
    },
    {
      id: 'o-ch7-6-q4-s1',
      src: 'ch7-6-q4',
      point: ['第7章 微分方程', '线性微分方程解的结构'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`验证：
$y=C_1\mathrm{e}^x+C_2\mathrm{e}^{2x}+\dfrac{1}{12}\mathrm{e}^{5x}$（$C_1,C_2$ 是任意常数）是方程 $y''-3y'+2y=\mathrm{e}^{5x}$ 的通解
______`,
      ans: String.raw`记 $y_1=\mathrm{e}^x,y_2=\mathrm{e}^{2x},y^*=\dfrac1{12}\mathrm{e}^{5x}$，则
$$y_1''-3y_1'+2y_1=\mathrm{e}^x-3\mathrm{e}^x+2\mathrm{e}^x=0,$$
$$y_2''-3y_2'+2y_2=4\mathrm{e}^{2x}-6\mathrm{e}^{2x}+2\mathrm{e}^{2x}=0.$$
故 $y_1$ 与 $y_2$ 是原方程对应的齐次方程的解，易见 $y_1$ 与 $y_2$ 是线性无关的.
又因
$$y^{*''}-3y^{*'}+2y^*=\frac{25}{12}\mathrm{e}^{5x}-\frac{15}{12}\mathrm{e}^{5x}+\frac2{12}\mathrm{e}^{5x}=\mathrm{e}^{5x},$$
故 $y^*$ 是原方程的一个特解，所以
$$y=C_1y_1+C_2y_2+y^*=C_1\mathrm{e}^x+C_2\mathrm{e}^{2x}+\frac1{12}\mathrm{e}^{5x}$$
是原方程的通解.`,
      exp: String.raw`分别验证 $y_1,y_2$ 是齐次方程的解且线性无关，再验证 $y^*$ 是非齐次方程的特解。`,
      rubric: []
    },
    {
      id: 'o-ch7-6-q4-s2',
      src: 'ch7-6-q4',
      point: ['第7章 微分方程', '线性微分方程解的结构'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`验证：
$y=C_1\cos 3x+C_2\sin 3x+\dfrac{1}{32}(4x\cos x+\sin x)$（$C_1,C_2$ 是任意常数）是方程 $y''+9y=x\cos x$ 的通解
______`,
      ans: String.raw`记 $y_1=\cos 3x,y_2=\sin 3x,y^*=\dfrac1{32}(4x\cos x+\sin x)$. 因
$$y_1''+9y_1=-9\cos 3x+9\cos 3x=0,$$
$$y_2''+9y_2=-9\sin 3x+9\sin 3x=0,$$
故 $y_1$ 与 $y_2$ 是原方程对应的齐次方程的解，易见它们是线性无关的.
又因
$$y^{*'}=\frac1{32}(4\cos x-4x\sin x+\cos x)=\frac1{32}(5\cos x-4x\sin x),$$
$$y^{*''}=\frac1{32}(-5\sin x-4\sin x-4x\cos x)=\frac1{32}(-4x\cos x-9\sin x),$$
有
$$y^{*''}+9y^*=\frac1{32}(-4x\cos x-9\sin x)+\frac9{32}(4x\cos x+\sin x)=x\cos x.$$
故 $y^*$ 是原方程的一个特解. 所以
$$y=C_1y_1+C_2y_2+y^*=C_1\cos 3x+C_2\sin 3x+\frac1{32}(4x\cos x+\sin x)$$
是原方程的通解.`,
      exp: String.raw`分别验证 $y_1,y_2$ 是齐次方程的解且线性无关，再验证 $y^*$ 是非齐次方程的特解。`,
      rubric: []
    },
    {
      id: 'o-ch7-6-q4-s3',
      src: 'ch7-6-q4',
      point: ['第7章 微分方程', '线性微分方程解的结构'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`验证：
$y=C_1x^2+C_2x^2\ln x$（$C_1,C_2$ 是任意常数）是方程 $x^2y''-3xy'+4y=0$ 的通解
______`,
      ans: String.raw`记 $y_1=x^2,y_2=x^2\ln x$，则
$$y_1'=2x,\quad y_1''=2;\quad y_2'=2x\ln x+x,\quad y_2''=2\ln x+3.$$
$$x^2y_1''-3xy_1'+4y_1=x^2\cdot2-3x\cdot2x+4x^2=0,$$
$$x^2y_2''-3xy_2'+4y_2=x^2(2\ln x+3)-3x(2x\ln x+x)+4x^2\ln x=0,$$
故 $y_1$ 与 $y_2$ 是方程的解，易见 $y_1$ 与 $y_2$ 线性无关，所以
$$y=C_1y_1+C_2y_2=C_1x^2+C_2x^2\ln x$$
是方程的通解.`,
      exp: String.raw`分别验证 $y_1,y_2$ 是齐次方程的解且线性无关，再验证 $y^*$ 是非齐次方程的特解。`,
      rubric: []
    },
    {
      id: 'o-ch7-6-q4-s4',
      src: 'ch7-6-q4',
      point: ['第7章 微分方程', '线性微分方程解的结构'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`验证：
$y=C_1x^5+\dfrac{C_2}{x}-\dfrac{x^2}{9}\ln x$（$C_1,C_2$ 是任意常数）是方程 $x^2y''-3xy'-5y=x^2\ln x$ 的通解
______`,
      ans: String.raw`记 $y_1=x^5,y_2=\dfrac1x,y^*=-\dfrac19x^2\ln x$，则
$$x^2y_1''-3xy_1'-5y_1=x^2\cdot20x^3-3x\cdot5x^4-5x^5=0,$$
$$x^2y_2''-3xy_2'-5y_2=x^2\left(\frac2{x^3}\right)-3x\left(-\frac1{x^2}\right)-\frac5x=0,$$
故 $y_1$ 与 $y_2$ 是原方程对应的齐次方程的解，易见它们是线性无关的. 又因
$$x^2y^{*''}-3xy^{*'}-5y^*=x^2\cdot\frac{2\ln x+3}{9}-3x\frac{2x\ln x+x}{9}-5\cdot\frac{x^2\ln x}{9}$$
$$=x^2\ln x,$$
故 $y^*$ 是原方程的一个特解. 所以
$$y=C_1y_1+C_2y_2+y^*=C_1x^5+C_2\frac1x-\frac19x^2\ln x$$
是原方程的通解.`,
      exp: String.raw`分别验证 $y_1,y_2$ 是齐次方程的解且线性无关，再验证 $y^*$ 是非齐次方程的特解。`,
      rubric: []
    },
    {
      id: 'o-ch7-6-q4-s5',
      src: 'ch7-6-q4',
      point: ['第7章 微分方程', '线性微分方程解的结构'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`验证：
$y=\dfrac{1}{x}(C_1\mathrm{e}^x+C_2\mathrm{e}^{-x})+\dfrac{\mathrm{e}^x}{2}$（$C_1,C_2$ 是任意常数）是方程 $xy''+2y'-xy=\mathrm{e}^x$ 的通解
______`,
      ans: String.raw`记 $y_1=\dfrac{\mathrm{e}^x}{x},y_2=\dfrac{\mathrm{e}^{-x}}{x},y^*=\dfrac{\mathrm{e}^x}{2}$，则
$$y_1'=\left(\frac1x-\frac1{x^2}\right)\mathrm{e}^x,\quad y_1''=\left(\frac1x-\frac2{x^2}+\frac2{x^3}\right)\mathrm{e}^x,$$
$$y_2'=\left(-\frac1x-\frac1{x^2}\right)\mathrm{e}^{-x},\quad y_2''=\left(\frac1x+\frac2{x^2}+\frac2{x^3}\right)\mathrm{e}^{-x},$$
且
$$xy_1''+2y_1'-xy_1=x\left(\frac1x-\frac2{x^2}+\frac2{x^3}\right)\mathrm{e}^x+2\left(\frac1x-\frac1{x^2}\right)\mathrm{e}^x-x\cdot\frac{\mathrm{e}^x}{x}=0,$$
$$xy_2''+2y_2'-xy_2=x\left(\frac1x+\frac2{x^2}+\frac2{x^3}\right)\mathrm{e}^{-x}+2\left(-\frac1x-\frac1{x^2}\right)\mathrm{e}^{-x}-x\cdot\frac{\mathrm{e}^{-x}}{x}=0,$$
故 $y_1$ 与 $y_2$ 是原方程对应的齐次方程的解，易见它们是线性无关的.
又因 $y^{*'}=y^{*''}=\dfrac{\mathrm{e}^x}{2}$，且
$$xy^{*''}+2y^{*'}-xy^*=x\cdot\frac{\mathrm{e}^x}{2}+\mathrm{e}^x-x\cdot\frac{\mathrm{e}^x}{2}=\mathrm{e}^x,$$
故 $y^*$ 是原方程的一个特解. 所以
$$y=C_1y_1+C_2y_2+y^*=\frac{C_1\mathrm{e}^x+C_2\mathrm{e}^{-x}}x+\frac{\mathrm{e}^x}2$$
是原方程的通解.`,
      exp: String.raw`分别验证 $y_1,y_2$ 是齐次方程的解且线性无关，再验证 $y^*$ 是非齐次方程的特解。`,
      rubric: []
    },
    {
      id: 'o-ch7-6-q4-s6',
      src: 'ch7-6-q4',
      point: ['第7章 微分方程', '线性微分方程解的结构'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`验证：
$y=C_1\mathrm{e}^x+C_2\mathrm{e}^{-x}+C_3\cos x+C_4\sin x-x^2$（$C_1,C_2,C_3,C_4$ 是任意常数）是方程 $y^{(4)}-y=x^2$ 的通解.
______`,
      ans: String.raw`令 $y_1=\mathrm{e}^x,y_2=\mathrm{e}^{-x},y_3=\cos x,y_4=\sin x$，易见
$$y_i^{(4)}=y_i,\quad i=1,2,3,4.$$
故 $y_i\ (i=1,2,3,4)$ 是原方程对应的齐次方程 $y^{(4)}-y=0$ 的解.
下面说明 $y_i\ (i=1,2,3,4)$ 在它们的定义域 $\mathbf{R}$ 中是线性无关的. 令
$$k_1\mathrm{e}^x+k_2\mathrm{e}^{-x}+k_3\cos x+k_4\sin x=0,$$
分别取 $x=0,\dfrac\pi2,-\dfrac\pi2,\pi$，则有
$$\begin{cases}k_1+k_2+k_3+0=0,\\\mathrm{e}^{\frac\pi2}k_1+\mathrm{e}^{-\frac\pi2}k_2+0+k_4=0,\\\mathrm{e}^{-\frac\pi2}k_1+\mathrm{e}^{\frac\pi2}k_2+0-k_4=0,\\\mathrm{e}^{\pi}k_1+\mathrm{e}^{-\pi}k_2-k_3+0=0.\end{cases}$$
根据线性代数的知识，经计算，上述齐次线性方程组的系数行列式
$$\begin{vmatrix}1&1&1&0\\\mathrm{e}^{\frac\pi2}&\mathrm{e}^{-\frac\pi2}&0&1\\\mathrm{e}^{-\frac\pi2}&\mathrm{e}^{\frac\pi2}&0&-1\\\mathrm{e}^{\pi}&\mathrm{e}^{-\pi}&-1&0\end{vmatrix}\neq0,$$
故齐次线性方程组仅有零解 $k_1=0,k_2=0,k_3=0,k_4=0$. 这说明 $y_1,y_2,y_3,y_4$ 是线性无关的.
又令 $y^*=-x^2$，则 $y^{*(4)}=0$，且 $y^{*(4)}-y^*=0-(-x^2)=x^2$，故 $y^*$ 是原方程的一个特解. 所以
$$y=C_1y_1+C_2y_2+C_3y_3+C_4y_4+y^*$$
$$=C_1\mathrm{e}^x+C_2\mathrm{e}^{-x}+C_3\cos x+C_4\sin x+x^2$$
是原方程的通解.
\*5. 已知 $y_1(x)=\mathrm{e}^x$ 是齐次线性方程
$$(2x-1)y''-(2x+1)y'+2y=0$$
的一个解，求此方程的通解.`,
      exp: String.raw`分别验证 $y_1,y_2$ 是齐次方程的解且线性无关，再验证 $y^*$ 是非齐次方程的特解。`,
      rubric: []
    }
  ]
};
