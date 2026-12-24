/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch7-11',
  name: '总习题七',
  questions: [
    {
      id: 'o-ch7-11-q1-s1',
      src: 'ch7-11-q1',
      point: ['第7章 微分方程', '微分方程综合应用'],
      type: 'fill',
      score: 3,
      q: String.raw`填空：
$xy'''+2x^2y'^2+x^3y=x^4+1$ 是____阶微分方程
______`,
      ans: String.raw`3.`,
      exp: String.raw`阶为最高阶导数的阶数；通解中独立任意常数的个数等于阶数；初值问题与积分方程可求导转化。`,
      rubric: []
    },
    {
      id: 'o-ch7-11-q1-s2',
      src: 'ch7-11-q1',
      point: ['第7章 微分方程', '微分方程综合应用'],
      type: 'choice',
      score: 3,
      q: String.raw`填空：
一阶线性微分方程 $y'+P(x)y=Q(x)$ 的通解为________.
（　）`,
      opts: [String.raw`$2\sqrt{x}-4\sqrt[4]{x}+4\ln(\sqrt[4]{x}+1)+C$`, String.raw`$\dfrac{\mathrm{d}y}{\mathrm{d}x}=\dfrac{\dfrac{\mathrm{d}y}{\mathrm{d}t}}{\dfrac{\mathrm{d}x}{\mathrm{d}t}}=\dfrac{3bt^2}{2at}=\dfrac{3b}{2a}t$`, String.raw`$y=\mathrm{e}^{-\int P(x)\mathrm{d}x}\left(\int Q(x)\mathrm{e}^{\int P(x)\mathrm{d}x}\mathrm{d}x+C\right)$`, String.raw`$\int\dfrac{\mathrm{d}x}{1+\cos 2x}=\int\dfrac{\sec^2x}{2}\mathrm{d}x=\dfrac{\tan x}{2}+C$`],
      ans: 'C',
      exp: String.raw`阶为最高阶导数的阶数；通解中独立任意常数的个数等于阶数；初值问题与积分方程可求导转化。`,
      rubric: []
    },
    {
      id: 'o-ch7-11-q1-s3',
      src: 'ch7-11-q1',
      point: ['第7章 微分方程', '微分方程综合应用'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`填空：
与积分方程 $y=\displaystyle\int_{x_0}^{x}f(x,y)\mathrm{d}x$ 等价的微分方程初值问题是________________.
______`,
      ans: String.raw`$y'=f(x,y),y|_{x=x_0}=0$.
注　1° 方程 $y=\displaystyle\int_{x_0}^x f(x,y)\mathrm{d}x$ 的积分上限 $x$ 是积分方程的变量，它是与 $y$ 相对应的；而积分表达式中 $f(x,y)\mathrm{d}x$ 中的 $x$ 是积分变量，不能将它与积分上限相混淆，故积分方程应理解为 $y=\displaystyle\int_{x_0}^x f(t,y)\mathrm{d}t$.
2° 由于积分方程 $y=\displaystyle\int_{x_0}^x f(t,y)\mathrm{d}t$ 确定了隐函数 $y=y(x)$，因此积分方程中的 $y$ 取 $y=y(x)$ 后，有恒等式
$$y(x)=\int_{x_0}^x f[t,y(t)]\mathrm{d}t.$$
于是上式两端对 $x$ 求导，就得 $y'(x)=f[x,y(x)]$，即 $y'=f(x,y)$. 显然，当 $x=x_0$ 时，$y=\displaystyle\int_{x_0}^{x_0} f(x,y)\mathrm{d}x=0$，即 $y|_{x=x_0}=0$.`,
      exp: String.raw`阶为最高阶导数的阶数；通解中独立任意常数的个数等于阶数；初值问题与积分方程可求导转化。`,
      rubric: []
    },
    {
      id: 'o-ch7-11-q1-s4',
      src: 'ch7-11-q1',
      point: ['第7章 微分方程', '微分方程综合应用'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`填空：
已知 $y=1,y=x,y=x^2$ 是某二阶非齐次线性微分方程的三个解，则该方程的通解为________________.
______`,
      ans: String.raw`$y=C_1(x-1)+C_2(x^2-1)+1$.
因为由叠加原理知 $x-1$ 与 $x^2-1$ 是非齐次方程对应的齐次方程的解，且它们是线性无关的，于是根据线性方程通解结构得出以上结论.`,
      exp: String.raw`阶为最高阶导数的阶数；通解中独立任意常数的个数等于阶数；初值问题与积分方程可求导转化。`,
      rubric: []
    },
    {
      id: 'o-ch7-11-q2',
      src: 'ch7-11-q2',
      point: ['第7章 微分方程', '线性微分方程解的结构'],
      type: 'choice',
      score: 3,
      q: String.raw`设非齐次线性微分方程 $y'+P(x)y=Q(x)$ 有两个不同的解 $y_1(x),y_2(x)$，$C$ 为任意常数，则该方程的通解是（　）。`,
      opts: [String.raw`$C[y_1(x)-y_2(x)]$`, String.raw`$y_1(x)+C[y_1(x)-y_2(x)]$`, String.raw`$C[y_1(x)+y_2(x)]$`, String.raw`$y_1(x)+C[y_1(x)+y_2(x)]$`],
      ans: 'B',
      exp: String.raw`利用非齐次解与齐次解的关系：两解之差为齐次解，非齐次通解为特解加齐次通解。`,
      rubric: []
    },
    {
      id: 'o-ch7-11-q3-s1',
      src: 'ch7-11-q3',
      point: ['第7章 微分方程', '微分方程综合应用'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`求以下各式所表示的函数为通解的微分方程：
$(x+C)^2+y^2=1$（其中 $C$ 为任意常数）
______`,
      ans: String.raw`将 $(x+C)^2+y^2=1$ 两端关于 $x$ 求导，得
$$x+C+yy'=0,$$
即有
$$C=-x-yy',$$
将其代入 $(x+C)^2+y^2=1$ 中，得
$$y^2(1+y'^2)=1.$$`,
      exp: String.raw`对通解求导消去任意常数，得到相应阶数的微分方程。`,
      rubric: []
    },
    {
      id: 'o-ch7-11-q3-s2',
      src: 'ch7-11-q3',
      point: ['第7章 微分方程', '微分方程综合应用'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`求以下各式所表示的函数为通解的微分方程：
$y=C_1\mathrm{e}^x+C_2\mathrm{e}^{2x}$（其中 $C_1,C_2$ 为任意常数）.
______`,
      ans: String.raw`将 $y=C_1\mathrm{e}^x+C_2\mathrm{e}^{2x}$ 关于 $x$ 求二次导数，得
$$\begin{cases}y'=C_1\mathrm{e}^x+2C_2\mathrm{e}^{2x},\\ y''=C_1\mathrm{e}^x+4C_2\mathrm{e}^{2x}.\end{cases}$$
把以上两式看成是以 $C_1$ 与 $C_2$ 为未知量的线性方程组，解得
$$C_1=(2y'-y'')\mathrm{e}^{-x},\quad C_2=\frac12(y''-y')\mathrm{e}^{-2x},$$
代入 $y=C_1\mathrm{e}^x+C_2\mathrm{e}^{2x}$ 中，得
$$y=(2y'-y'')+\frac12(y''-y'),$$
即 $y''-3y'+2y=0$.`,
      exp: String.raw`对通解求导消去任意常数，得到相应阶数的微分方程。`,
      rubric: []
    },
    {
      id: 'o-ch7-11-q11-s1',
      src: 'ch7-11-q11',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`求下列欧拉方程的通解：
$x^2y''+3xy'+y=0$
______`,
      ans: String.raw`令 $x=\mathrm{e}^t$，即 $t=\ln x$，并记 $\mathrm{D}=\dfrac{\mathrm{d}}{\mathrm{d}t}$，则原方程可化为
$$[\mathrm{D}(\mathrm{D}-1)+3\mathrm{D}+1]y=0,$$
即 $(\mathrm{D}^2+2\mathrm{D}+1)y=0$.
该方程的特征方程为 $r^2+2r+1=0$，有根 $r_{1,2}=-1$，于是该方程的通解为
$$y=(C_1+C_2t)\mathrm{e}^{-t},$$
故原方程的通解为
$$y=\frac{C_1+C_2\ln x}{x}.$$`,
      exp: String.raw`令 $x=e^t$ 化为常系数方程求解后回代。`,
      rubric: []
    },
    {
      id: 'o-ch7-11-q11-s2',
      src: 'ch7-11-q11',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`求下列欧拉方程的通解：
$x^2y''-4xy'+6y=x$.
______`,
      ans: String.raw`令 $x=\mathrm{e}^t$，即 $t=\ln x$，并记 $\mathrm{D}=\dfrac{\mathrm{d}}{\mathrm{d}t}$，则原方程可化为
$$[\mathrm{D}(\mathrm{D}-1)-4\mathrm{D}+6]y=\mathrm{e}^t,$$
即 $(\mathrm{D}^2-5\mathrm{D}+6)y=\mathrm{e}^t$.
该方程对应齐次方程的特征方程为 $r^2-5r+6=0$，有根 $r_1=2,r_2=3$. 故齐次方程的通解为
$$Y=C_1\mathrm{e}^{2t}+C_2\mathrm{e}^{3t}.$$
因 $f(t)=\mathrm{e}^t,\lambda=1$ 不是特征方程的根，故可令 $y^*=A\mathrm{e}^t$ 是非齐次方程的特解. 代入 $(\mathrm{D}^2-5\mathrm{D}+6)y=\mathrm{e}^t$ 中并消去 $\mathrm{e}^t$，得 $A=\dfrac12$，即
$$y^*=\frac12\mathrm{e}^t.$$
于是得
$$y=C_1\mathrm{e}^{2t}+C_2\mathrm{e}^{3t}+\frac12\mathrm{e}^t,$$
即原方程的通解为
$$y=C_1x^2+C_2x^3+\frac x2.$$`,
      exp: String.raw`令 $x=e^t$ 化为常系数方程求解后回代。`,
      rubric: []
    },
    {
      id: 'o-ch7-11-q12-s1',
      src: 'ch7-11-q12',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`求下列常系数线性微分方程组的通解：
$\begin{cases}\dfrac{\mathrm{d}x}{\mathrm{d}t}+2\dfrac{\mathrm{d}y}{\mathrm{d}t}+y=0,\\ 3\dfrac{\mathrm{d}x}{\mathrm{d}t}+2x+4\dfrac{\mathrm{d}y}{\mathrm{d}t}+3y=t;\end{cases}$
______`,
      ans: String.raw`记 $\mathrm{D}=\dfrac{\mathrm{d}}{\mathrm{d}t}$，方程组可表示为
$$\begin{cases}\mathrm{D}x+(2\mathrm{D}+1)y=0,&①\\ (3\mathrm{D}+2)x+(4\mathrm{D}+3)y=t.&②\end{cases}$$
则有
$$\begin{vmatrix}\mathrm{D}&2\mathrm{D}+1\\ 3\mathrm{D}+2&4\mathrm{D}+3\end{vmatrix}x=\begin{vmatrix}0&2\mathrm{D}+1\\ t&4\mathrm{D}+3\end{vmatrix},$$
即
$$(2\mathrm{D}^2+4\mathrm{D}+2)x=-t-2.$$
方程③对应齐次方程的特征方程为 $2r^2+4r+2=0$，有根 $r_{1,2}=-1$. 因 $f(t)=-t-2$，故令 $x^*=At+B$ 是③的特解，代入③中，即得 $A=\dfrac12,B=0$. 故方程③有通解
$$x=(C_1+C_2t)\mathrm{e}^{-t}+\frac12t.$$
又由②$-2\times$①可得
$$y=-(\mathrm{D}+1)x+t$$
$$=-(C_1+C_2+C_2t)\mathrm{e}^{-t}-\frac12,$$
故方程组的通解为
$$\begin{cases}x=(C_1+C_2t)\mathrm{e}^{-t}+\dfrac12t,\\ y=-(C_1+C_2+C_2t)\mathrm{e}^{-t}-\dfrac12.\end{cases}$$`,
      exp: String.raw`消元化为高阶方程，或用矩阵特征值法求通解。`,
      rubric: []
    },
    {
      id: 'o-ch7-11-q12-s2',
      src: 'ch7-11-q12',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`求下列常系数线性微分方程组的通解：
$\begin{cases}\dfrac{\mathrm{d}^2x}{\mathrm{d}t^2}+2\dfrac{\mathrm{d}x}{\mathrm{d}t}+x+\dfrac{\mathrm{d}y}{\mathrm{d}t}+y=0,\\ \dfrac{\mathrm{d}x}{\mathrm{d}t}+x+\dfrac{\mathrm{d}^2y}{\mathrm{d}t^2}+2\dfrac{\mathrm{d}y}{\mathrm{d}t}+y=\mathrm{e}^t.\end{cases}$
______`,
      ans: String.raw`记 $\mathrm{D}=\dfrac{\mathrm{d}}{\mathrm{d}t}$，方程组可表示为
$$\begin{cases}(\mathrm{D}^2+2\mathrm{D}+1)x+(\mathrm{D}+1)y=0,\\ (\mathrm{D}+1)x+(\mathrm{D}^2+2\mathrm{D}+1)y=\mathrm{e}^t,\end{cases}$$
即
$$\begin{cases}(\mathrm{D}+1)^2x+(\mathrm{D}+1)y=0,&①\\ (\mathrm{D}+1)x+(\mathrm{D}+1)^2y=\mathrm{e}^t.&②\end{cases}$$
则有
$$\begin{vmatrix}(\mathrm{D}+1)^2&\mathrm{D}+1\\ \mathrm{D}+1&(\mathrm{D}+1)^2\end{vmatrix}x=\begin{vmatrix}0&\mathrm{D}+1\\ \mathrm{e}^t&(\mathrm{D}+1)^2\end{vmatrix}.$$
即
$$(\mathrm{D}^3+3\mathrm{D}^2+2\mathrm{D})x=-\mathrm{e}^t,$$
方程③对应齐次方程的特征方程为 $r(r^2+3r+2)=0$，有根 $r_1=0,r_2=-1,r_3=-2$. 而 $f(t)=-\mathrm{e}^t,\lambda=1$ 不是特征方程的根，故令 $x^*=A\mathrm{e}^t$ 是方程③的特解，代入③中并消去 $\mathrm{e}^t$，可得 $A=-\dfrac16$，即 $x^*=-\dfrac16\mathrm{e}^t$，于是方程③的通解为
$$x=C_1+C_2\mathrm{e}^{-t}+C_3\mathrm{e}^{-2t}-\frac16\mathrm{e}^t.$$
又由方程①得
$$\begin{aligned}
(\mathrm{D}+1)y&=-(\mathrm{D}+1)^2x=-\mathrm{D}^2x-2\mathrm{D}x-x\\
&=-C_1-C_3\mathrm{e}^{-2t}+\frac23\mathrm{e}^t,
\end{aligned}$$
即 $y'+y=-C_1-C_3\mathrm{e}^{-2t}+\dfrac23\mathrm{e}^t$，可解得
$$\begin{aligned}
y&=\mathrm{e}^{-\int\mathrm{d}t}\left[\int\left(-C_1-C_3\mathrm{e}^{-2t}+\frac23\mathrm{e}^t\right)\mathrm{e}^{\int\mathrm{d}t}\mathrm{d}t+C_4\right]\\
&=\mathrm{e}^{-t}\left[\int\left(-C_1\mathrm{e}^t-C_3\mathrm{e}^{-t}+\frac23\mathrm{e}^{2t}\right)\mathrm{d}t+C_4\right]\\
&=-C_1+C_3\mathrm{e}^{-2t}+\frac13\mathrm{e}^t+C_4\mathrm{e}^{-t}.
\end{aligned}$$
故方程组的通解为
$$\begin{cases}
x=C_1+C_2\mathrm{e}^{-t}+C_3\mathrm{e}^{-2t}-\dfrac16\mathrm{e}^t,\\[3pt]
y=C_4\mathrm{e}^{-t}-C_1+C_3\mathrm{e}^{-2t}+\dfrac13\mathrm{e}^t.
\end{cases}$$`,
      exp: String.raw`消元化为高阶方程，或用矩阵特征值法求通解。`,
      rubric: []
    }
  ]
};
