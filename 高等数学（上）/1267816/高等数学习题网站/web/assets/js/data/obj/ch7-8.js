/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch7-8',
  name: '习题7-8 常系数非齐次线性微分方程',
  questions: [
    {
      id: 'o-ch7-8-q1-s1',
      src: 'ch7-8-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$2y''+y'-y=2\mathrm{e}^x$
______`,
      ans: String.raw`由 $2r^2+r-1=0$，解得 $r_1=\dfrac12,r^2=-1$. 故对应的齐次方程的通解为
$$Y=C_1\mathrm{e}^{\frac x2}+C_2\mathrm{e}^{-x}.$$
因 $f(x)=2\mathrm{e}^x,\lambda=1$ 不是特征方程的根，故可设 $y^*=a\mathrm{e}^x$ 是原方程的一个特解，代入原方程得
$$2a\mathrm{e}^x+a\mathrm{e}^x-a\mathrm{e}^x=2\mathrm{e}^x.$$
消去 $\mathrm{e}^x$，有 $a=1$，即
$$y^*=\mathrm{e}^x.$$
故原方程的通解为
$$y=Y+y^*=C_1\mathrm{e}^{\frac x2}+C_2\mathrm{e}^{-x}+\mathrm{e}^x.$$`,
      exp: String.raw`先求对应齐次方程通解，再按自由项形式设特解（$e^{\lambda x}P_m(x)$ 或 $e^{\alpha x}[P\cos\beta x+Q\sin\beta x]$），用待定系数法。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q1-s2',
      src: 'ch7-8-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y''+a^2y=\mathrm{e}^x$
______`,
      ans: String.raw`由 $r^2+a^2=0$，解得 $r_{1,2}=\pm a\mathrm{i}$. 故对应的齐次方程的通解为
$$Y=C_1\cos ax+C_2\sin ax.$$
因 $f(x)=\mathrm{e}^x,\lambda=1$ 不是特征方程的根，故设 $y^*=b\mathrm{e}^x$ 是原方程的一个特解，代入方程得
$$b\mathrm{e}^x+a^2b\mathrm{e}^x=\mathrm{e}^x,$$
消去 $\mathrm{e}^x$，有 $b=\dfrac1{1+a^2}$，即 $y^*=\dfrac{\mathrm{e}^x}{1+a^2}$. 故原方程的通解为
$$y=Y+y^*=C_1\cos ax+C_2\sin ax+\frac{\mathrm{e}^x}{1+a^2}.$$`,
      exp: String.raw`先求对应齐次方程通解，再按自由项形式设特解（$e^{\lambda x}P_m(x)$ 或 $e^{\alpha x}[P\cos\beta x+Q\sin\beta x]$），用待定系数法。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q1-s3',
      src: 'ch7-8-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$2y''+5y'=5x^2-2x-1$
______`,
      ans: String.raw`由 $2r^2+5r=0$，解得 $r_1=0,r_2=-\dfrac52$，故对应的齐次方程的通解为
$$Y=C_1+C_2\mathrm{e}^{-\frac52x}.$$
因 $f(x)=5x^2-2x-1,\lambda=0$ 是特征方程的单根，故设 $y^*=x(b_0x^2+b_1x+b_2)$ 是原方程的一个特解，代入方程并整理，得
$$15b_0x^2+(12b_0+10b_1)x+4b_1+5b_2=5x^2-2x-1.$$
比较系数得 $b_0=\dfrac13,b_1=-\dfrac35,b_2=\dfrac7{25}$，即
$$y^*=\frac13x^3-\frac35x^2+\frac7{25}x.$$
故原方程的通解为
$$y=Y+y^*=C_1+C_2\mathrm{e}^{-\frac52x}+\frac13x^3-\frac35x^2+\frac7{25}x.$$`,
      exp: String.raw`先求对应齐次方程通解，再按自由项形式设特解（$e^{\lambda x}P_m(x)$ 或 $e^{\alpha x}[P\cos\beta x+Q\sin\beta x]$），用待定系数法。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q1-s4',
      src: 'ch7-8-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y''+3y'+2y=3x\mathrm{e}^{-x}$
______`,
      ans: String.raw`由 $r^2+3r+2=0$ 解得 $r_1=-1,r_2=-2$，故对应的齐次方程的通解为
$$Y=C_1\mathrm{e}^{-x}+C_2\mathrm{e}^{-2x}.$$
因 $f(x)=3x\mathrm{e}^{-x},\lambda=-1$ 是特征方程的单根，故可设
$$y^*=x\mathrm{e}^{-x}(ax+b)=\mathrm{e}^{-x}(ax^2+bx)$$
是原方程的一个特解，代入方程并消去 $\mathrm{e}^{-x}$，得
$$2ax+(2a+b)=3x.$$
比较系数，得 $a=\dfrac32,b=-3$，即
$$y^*=\mathrm{e}^{-x}\left(\frac32x^2-3x\right).$$
故原方程的通解为
$$y=Y+y^*=C_1\mathrm{e}^{-x}+C_2\mathrm{e}^{-2x}+\mathrm{e}^{-x}\left(\frac32x^2-3x\right).$$`,
      exp: String.raw`先求对应齐次方程通解，再按自由项形式设特解（$e^{\lambda x}P_m(x)$ 或 $e^{\alpha x}[P\cos\beta x+Q\sin\beta x]$），用待定系数法。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q1-s5',
      src: 'ch7-8-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y''-2y'+5y=\mathrm{e}^x\sin 2x$
______`,
      ans: String.raw`由 $r^2-2r+5=0$，解得 $r_{1,2}=1\pm2\mathrm{i}$，故对应的齐次方程的通解为
$$Y=\mathrm{e}^x(C_1\cos 2x+C_2\sin 2x).$$
因 $f(x)=\mathrm{e}^x\sin 2x=\mathrm{e}^x(0\cdot\cos 2x+1\cdot\sin 2x),\lambda+\mathrm{i}\omega=1+2\mathrm{i}$ 是特征方程的单根，故可设
$$y^*=x\mathrm{e}^x(a\cos 2x+b\sin 2x)$$
是原方程的一个特解，代入方程并消去 $\mathrm{e}^x$，得
$$4b\cos 2x-4a\sin 2x=\sin 2x.$$
比较系数，得 $a=-\dfrac14,b=0$，即
$$y^*=x\mathrm{e}^x\left(-\frac14\cos 2x\right)=-\frac14x\mathrm{e}^x\cos 2x.$$
故原方程的通解为
$$y=Y+y^*=\mathrm{e}^x(C_1\cos 2x+C_2\sin 2x)-\frac14x\mathrm{e}^x\cos 2x.$$`,
      exp: String.raw`先求对应齐次方程通解，再按自由项形式设特解（$e^{\lambda x}P_m(x)$ 或 $e^{\alpha x}[P\cos\beta x+Q\sin\beta x]$），用待定系数法。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q1-s6',
      src: 'ch7-8-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y''-6y'+9y=(x+1)\mathrm{e}^{3x}$
______`,
      ans: String.raw`由 $r^2-6r+9=0$ 得 $r_{1,2}=3$，故对应的齐次方程的通解为
$$Y=\mathrm{e}^{3x}(C_1+C_2x).$$
因 $f(x)=\mathrm{e}^{3x}(x+1),\lambda=3$ 是特征方程的（二重）根，故可设
$$y^*=\mathrm{e}^{3x}(ax+b)x^2$$
是原方程的一个特解，代入方程并消去 $\mathrm{e}^{3x}$，得
$$6ax+2b=x+1.$$
比较系数，得 $a=\dfrac16,b=\dfrac12$，即
$$y^*=\mathrm{e}^{3x}\left(\frac16+\frac12x\right)x^2.$$
故原方程的通解为
$$y=Y+y^*=\mathrm{e}^{3x}(C_1+C_2x)+\mathrm{e}^{3x}\left(\frac16x+\frac12\right)x^2.$$`,
      exp: String.raw`先求对应齐次方程通解，再按自由项形式设特解（$e^{\lambda x}P_m(x)$ 或 $e^{\alpha x}[P\cos\beta x+Q\sin\beta x]$），用待定系数法。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q1-s7',
      src: 'ch7-8-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y''+5y'+4y=3-2x$
______`,
      ans: String.raw`由 $r^2+5r+4=0$ 解得 $r_1=-1,r_2=-4$，故对应的齐次方程的通解为
$$Y=C_1\mathrm{e}^{-x}+C_2\mathrm{e}^{-4x}.$$
因 $f(x)=3-2x,\lambda=0$ 不是特征方程的根，故可设
$$y^*=ax+b$$
是原方程的一个特解，代入方程，得
$$4ax+5a+4b=-2x+3.$$
比较系数得 $a=-\dfrac12,b=\dfrac{11}{8}$，即
$$y^*=-\frac12x+\frac{11}{8}.$$
故原方程的通解为
$$y=Y+y^*=C_1\mathrm{e}^{-x}+C_2\mathrm{e}^{-4x}-\frac12x+\frac{11}{8}.$$`,
      exp: String.raw`先求对应齐次方程通解，再按自由项形式设特解（$e^{\lambda x}P_m(x)$ 或 $e^{\alpha x}[P\cos\beta x+Q\sin\beta x]$），用待定系数法。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q1-s8',
      src: 'ch7-8-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y''+4y=x\cos x$
______`,
      ans: String.raw`由 $r^2+4=0$ 解得 $r_{1,2}=\pm2\mathrm{i}$，故对应的齐次方程的通解为
$$Y=C_1\cos 2x+C_2\sin 2x.$$
因 $f(x)=x\cos x,\lambda+\mathrm{i}\omega=\mathrm{i}$ 不是特征方程的根，故可设
$$y^*=(ax+b)\cos x+(cx+d)\sin x$$
是原方程的一个特解，代入方程，得
$$(3ax+3b+2c)\cos x+(3cx+3d-2a)\sin x=x\cos x.$$
比较系数有
$$\begin{cases}3a=1,\\3b+2c=0,\\3c=0,\\3d-2a=0,\end{cases}$$
解得
$$\begin{cases}a=\dfrac13,\\b=0,\\c=0,\\d=\dfrac29,\end{cases}$$
即 $y^*=\dfrac13x\cos x+\dfrac29\sin x$. 故原方程的通解为
$$y=Y+y^*=C_1\cos 2x+C_2\sin 2x+\frac13x\cos x+\frac29\sin x.$$`,
      exp: String.raw`先求对应齐次方程通解，再按自由项形式设特解（$e^{\lambda x}P_m(x)$ 或 $e^{\alpha x}[P\cos\beta x+Q\sin\beta x]$），用待定系数法。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q1-s9',
      src: 'ch7-8-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y''+y=\mathrm{e}^x+\cos x$
______`,
      ans: String.raw`由 $r^2+1=0$ 解得 $r_{1,2}=\pm\mathrm{i}$，故对应的齐次方程的通解为
$$Y=C_1\cos x+C_2\sin x.$$
因 $f(x)=\mathrm{e}^x+\cos x$，对应于方程 $y''+y=\mathrm{e}^x$，可设特解 $y_1^*=A\mathrm{e}^x$；对应于方程 $y''+y=\cos x$（$\lambda+\mathrm{i}\omega=\mathrm{i}$ 是特征方程的根）可设特解 $y_2^*=x(B\cos x+C\sin x)$，故由叠加原理，设
$$y^*=A\mathrm{e}^x+x(B\cos x+C\sin x)$$
是原方程的一个特解，代入方程，得
$$2A\mathrm{e}^x+2C\cos x-2B\sin x=\mathrm{e}^x+\cos x.$$
比较系数，得 $A=\dfrac12,B=0,C=\dfrac12$，即
$$y^*=\frac12\mathrm{e}^x+\frac12x\sin x.$$
故原方程的通解为
$$y=Y+y^*=C_1\cos x+C_2\sin x+\frac12\mathrm{e}^x+\frac12x\sin x.$$`,
      exp: String.raw`先求对应齐次方程通解，再按自由项形式设特解（$e^{\lambda x}P_m(x)$ 或 $e^{\alpha x}[P\cos\beta x+Q\sin\beta x]$），用待定系数法。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q1-s10',
      src: 'ch7-8-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列各微分方程的通解：
$y''-y=\sin^2x$.
______`,
      ans: String.raw`由 $r^2-1=0$ 解得 $r_{1,2}=\pm1$，故对应的齐次方程的通解为
$$Y=C_1\mathrm{e}^x+C_2\mathrm{e}^{-x}.$$
因 $f(x)=\sin^2x=\dfrac12-\dfrac12\cos 2x$，对应于方程 $y''-y=\dfrac12$，可设特解 $y_1^*=A$；对应于方程 $y''-y=-\dfrac12\cos 2x$，可设特解 $y_2^*=B\cos 2x+C\sin 2x$，故由叠加原理，设
$$y^*=A+B\cos 2x+C\sin 2x$$
是原方程的一个特解，代入方程，得
$$-A-5B\cos 2x-5C\sin 2x=\frac12-\frac12\cos 2x.$$
比较系数得 $A=-\dfrac12,B=\dfrac1{10},C=0$，即
$$y^*=-\frac12+\frac1{10}\cos 2x.$$
故原方程的通解为
$$y=Y+y^*=C_1\mathrm{e}^x+C_2\mathrm{e}^{-x}-\frac12+\frac1{10}\cos 2x.$$`,
      exp: String.raw`先求对应齐次方程通解，再按自由项形式设特解（$e^{\lambda x}P_m(x)$ 或 $e^{\alpha x}[P\cos\beta x+Q\sin\beta x]$），用待定系数法。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q2-s1',
      src: 'ch7-8-q2',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列各微分方程满足已给初值条件的特解：
$y''+y+\sin 2x=0,\ y|_{x=\pi}=1,\ y'|_{x=\pi}=1$
______`,
      ans: String.raw`由 $r^2+1=0$ 解得 $r_{1,2}=\pm\mathrm{i}$，故对应的齐次方程的通解为
$$Y=C_1\cos x+C_2\sin x.$$
因 $f(x)=-\sin 2x=\mathrm{e}^{0x}(0\cdot\cos 2x-\sin 2x),\lambda+\mathrm{i}\omega=2\mathrm{i}$ 不是特征方程的根，故可设
$$y^*=A\cos 2x+B\sin 2x$$
是原方程的一个特解，代入方程得
$$-3A\cos 2x-3B\sin 2x=-\sin 2x.$$
比较系数得 $A=0,B=\dfrac13$，即
$$y^*=\frac13\sin 2x.$$
故原方程的通解为
$$y=C_1\cos x+C_2\sin x+\frac13\sin 2x.$$
且有
$$y'=-C_1\sin x+C_2\cos x+\frac23\cos 2x.$$
代入初值条件 $x=\pi,y=1,y'=1$，有
$$\begin{cases}-C_1=1,\\-C_2+\dfrac23=1,\end{cases}$$
解得 $C_1=-1,C_2=-\dfrac13$，故所求特解为
$$y=-\cos x-\frac13\sin x+\frac13\sin 2x.$$`,
      exp: String.raw`先求对应齐次方程通解，再按自由项形式设特解（$e^{\lambda x}P_m(x)$ 或 $e^{\alpha x}[P\cos\beta x+Q\sin\beta x]$），用待定系数法。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q2-s2',
      src: 'ch7-8-q2',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列各微分方程满足已给初值条件的特解：
$y''-3y'+2y=5,\ y|_{x=0}=1,\ y'|_{x=0}=2$
______`,
      ans: String.raw`由 $r^2-3r+2=0$ 解得 $r_1=1,r_2=2$，故对应的齐次方程的通解为
$$Y=C_1\mathrm{e}^x+C_2\mathrm{e}^{2x}.$$
因 $f(x)=5,\lambda=0$ 不是特征方程的根，故可设 $y^*=A$ 是原方程的一个特解，代入方程得 $A=\dfrac52$，即 $y^*=\dfrac52$. 于是原方程的通解为
$$y=C_1\mathrm{e}^x+C_2\mathrm{e}^{2x}+\frac52,$$
且有 $y'=C_1\mathrm{e}^x+2C_2\mathrm{e}^{2x}$. 代入初值条件 $x=0,y=1,y'=2$，有
$$\begin{cases}C_1+C_2+\dfrac52=1,\\C_1+2C_2=2,\end{cases}$$
解得 $C_1=-5,C_2=\dfrac72$，故所求特解为
$$y=-5\mathrm{e}^x+\frac72\mathrm{e}^{2x}+\frac52.$$`,
      exp: String.raw`先求对应齐次方程通解，再按自由项形式设特解（$e^{\lambda x}P_m(x)$ 或 $e^{\alpha x}[P\cos\beta x+Q\sin\beta x]$），用待定系数法。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q2-s3',
      src: 'ch7-8-q2',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列各微分方程满足已给初值条件的特解：
$y''-10y'+9y=\mathrm{e}^{2x},\ y|_{x=0}=\dfrac{6}{7},\ y'|_{x=0}=\dfrac{33}{7}$
______`,
      ans: String.raw`由 $r^2-10r+9=0$ 解得 $r_1=1,r_2=9$，故对应的齐次方程的通解为
$$Y=C_1\mathrm{e}^x+C_2\mathrm{e}^{9x}.$$
因 $f(x)=\mathrm{e}^{2x},\lambda=2$ 不是特征方程的根，故可设 $y^*=A\mathrm{e}^{2x}$ 是原方程的一个特解，代入方程并消去 $\mathrm{e}^{2x}$，得 $A=-\dfrac17$，即 $y^*=-\dfrac17\mathrm{e}^{2x}$. 于是原方程的通解为
$$y=C_1\mathrm{e}^x+C_2\mathrm{e}^{9x}-\frac17\mathrm{e}^{2x},$$
且有
$$y'=C_1\mathrm{e}^x+9C_2\mathrm{e}^{9x}-\frac27\mathrm{e}^{2x}.$$
代入初值条件 $x=0,y=\dfrac67,y'=\dfrac{33}{7}$，有
$$\begin{cases}C_1+C_2-\dfrac17=\dfrac67,\\C_1+9C_2-\dfrac27=\dfrac{33}{7},\end{cases}$$
解得 $C_1=\dfrac12,C_2=\dfrac12$，故所求特解为
$$y=\frac12\mathrm{e}^x+\frac12\mathrm{e}^{9x}-\frac17\mathrm{e}^{2x}.$$`,
      exp: String.raw`先求对应齐次方程通解，再按自由项形式设特解（$e^{\lambda x}P_m(x)$ 或 $e^{\alpha x}[P\cos\beta x+Q\sin\beta x]$），用待定系数法。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q2-s4',
      src: 'ch7-8-q2',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列各微分方程满足已给初值条件的特解：
$y''-y=4x\mathrm{e}^x,\ y|_{x=0}=0,\ y'|_{x=0}=1$
______`,
      ans: String.raw`由 $r^2-1=0$ 得特征根 $r_{1,2}=\pm1$，故对应的齐次方程的通解为
$$y=C_1\mathrm{e}^x+C_2\mathrm{e}^{-x}.$$
因 $f(x)=4x\mathrm{e}^x,\lambda=1$ 是特征方程的单根，故可设 $y^*=x\mathrm{e}^x(Ax+B)=\mathrm{e}^x(Ax^2+Bx)$ 是原方程的一个特解，代入方程并消去 $\mathrm{e}^x$，得
$$4Ax+2A+2B=4x.$$
比较系数得 $A=1,B=-1$，即
$$y^*=\mathrm{e}^x(x^2-x).$$
于是原方程的通解为
$$y=C_1\mathrm{e}^x+C_2\mathrm{e}^{-x}+\mathrm{e}^x(x^2-x),$$
即
$$y=\mathrm{e}^x(x^2-x+C_1)+C_2\mathrm{e}^{-x}.$$
且有
$$y'=\mathrm{e}^x(x^2+x-1+C_1)-C_2\mathrm{e}^{-x}.$$
代入初值条件 $x=0,y=0,y'=1$，有
$$\begin{cases}C_1+C_2=0,\\C_1-C_2-1=1,\end{cases}$$
解得 $C_1=1,C_2=-1$，故所求特解为
$$y=\mathrm{e}^x(x^2-x+1)-\mathrm{e}^{-x}.$$`,
      exp: String.raw`先求对应齐次方程通解，再按自由项形式设特解（$e^{\lambda x}P_m(x)$ 或 $e^{\alpha x}[P\cos\beta x+Q\sin\beta x]$），用待定系数法。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q2-s5',
      src: 'ch7-8-q2',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列各微分方程满足已给初值条件的特解：
$y''-4y'=5,\ y|_{x=0}=1,\ y'|_{x=0}=0$.
______`,
      ans: String.raw`由 $r^2-4r=0$，解得 $r_1=0,r_2=4$，故对应的齐次方程的通解为
$$Y=C_1+C_2\mathrm{e}^{4x}.$$
因 $f(x)=5=5\cdot\mathrm{e}^{0x},\lambda=0$ 是特征方程的单根，故可设 $y^*=Ax$ 是原方程的一个特解，代入方程得 $A=-\dfrac54$，即
$$y^*=-\frac54x.$$
于是原方程的通解为
$$y=C_1+C_2\mathrm{e}^{4x}-\frac54x,$$
且有
$$y'=4C_2\mathrm{e}^{4x}-\frac54.$$
代入初值条件 $x=0,y=1,y'=0$，有
$$\begin{cases}C_1+C_2=1,\\4C_2-\dfrac54=0,\end{cases}$$
解得 $C_1=\dfrac{11}{16},C_2=\dfrac5{16}$，故所求特解为
$$y=\frac{11}{16}+\frac5{16}\mathrm{e}^{4x}-\frac54x.$$`,
      exp: String.raw`先求对应齐次方程通解，再按自由项形式设特解（$e^{\lambda x}P_m(x)$ 或 $e^{\alpha x}[P\cos\beta x+Q\sin\beta x]$），用待定系数法。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q5-s1',
      src: 'ch7-8-q5',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`一链条悬挂在一钉子上，起动时一端离开钉子 $8\ \mathrm{m}$ 另一端离开钉子 $12\ \mathrm{m}$，分别在以下两种情况下求链条滑下来所需要的时间：
若不计钉子对链条所产生的摩擦力
______`,
      ans: String.raw`若不计摩擦力，则运动过程中的链条所受力的大小为 $[x-(20-x)]\rho g$，按牛顿定律，有
$$20\rho x''=[x-(20-x)]\rho g,$$
即
$$x''-\frac g{10}x=-g.$$
且有初值条件
$$x\big|_{t=0}=12,x'\big|_{t=0}=0.$$
由特征方程 $r^2-\dfrac g{10}=0$，解得 $r_{1,2}=\pm\sqrt{\dfrac g{10}}$，又将 $x^*=A$ 代入方程，得 $A=10$，即 $x^*=10$. 求得方程通解
$$x=C_1\mathrm{e}^{\sqrt{\frac g{10}}t}+C_2\mathrm{e}^{-\sqrt{\frac g{10}}t}+10,$$
代入初值条件 $t=0,x=12,x'=0$，得 $C_1=C_2=1$，故
$$x=\mathrm{e}^{\sqrt{\frac g{10}}t}+\mathrm{e}^{-\sqrt{\frac g{10}}t}+10,$$
或
$$x=2\mathrm{ch}\left(\sqrt{\frac g{10}}t\right)+10.$$
取 $x=20$，得 $\mathrm{e}^{\sqrt{\frac g{10}}t}+\mathrm{e}^{-\sqrt{\frac g{10}}t}=10$，或 $\mathrm{ch}\left(\sqrt{\frac g{10}}t\right)=5$，即
$$t=\sqrt{\frac{10}{g}}\ln(5+2\sqrt6)(\mathrm{s}),$$
或
$$t=\sqrt{\frac{10}{g}}\mathrm{arch}\,5(\mathrm{s}).$$`,
      exp: String.raw`列方程或求导化为微分方程，确定特解形式，结合初始条件求解。`,
      rubric: []
    },
    {
      id: 'o-ch7-8-q5-s2',
      src: 'ch7-8-q5',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`一链条悬挂在一钉子上，起动时一端离开钉子 $8\ \mathrm{m}$ 另一端离开钉子 $12\ \mathrm{m}$，分别在以下两种情况下求链条滑下来所需要的时间：
若摩擦力的大小等于 $1\ \mathrm{m}$ 长的链条所受重力的大小.
______`,
      ans: String.raw`摩擦力为 $1\ \mathrm{m}$ 长链条的重量即为 $\rho g$，则运动过程中的链条所受力的大小为 $[x-(20-x)]\rho g-\rho g$，按牛顿定律，有
$$20\rho x''=[x-(20-x)]\rho g-\rho g,$$
即
$$x''-\frac g{10}x=-\frac{21}{10}g,$$
且有初值条件
$$x\big|_{t=0}=12,x'\big|_{t=0}=0.$$
满足该条件的特解为
$$x=\frac34\left(\mathrm{e}^{\sqrt{\frac g{10}}t}+\mathrm{e}^{-\sqrt{\frac g{10}}t}\right)+\frac{21}2,$$
或
$$x=\frac32\mathrm{ch}\left(\sqrt{\frac g{10}}t\right)+\frac{21}2.$$
取 $x=20$，得 $\mathrm{e}^{\sqrt{\frac g{10}}t}+\mathrm{e}^{-\sqrt{\frac g{10}}t}=\dfrac{38}3$，或 $\mathrm{ch}\left(\sqrt{\frac g{10}}t\right)=\dfrac{19}3$，即
$$t=\sqrt{\frac{10}{g}}\ln\left(\frac{19}{3}+\frac43\sqrt{22}\right)(\mathrm{s}),$$
或
$$t=\sqrt{\frac{10}{g}}\mathrm{arch}\,\frac{19}3(\mathrm{s}).$$`,
      exp: String.raw`列方程或求导化为微分方程，确定特解形式，结合初始条件求解。`,
      rubric: []
    }
  ]
};
