/* 高等数学第7章 习题7-9 欧拉方程（8题）。 */
export default {
  id: 'ch7-9',
  name: '习题7-9 欧拉方程',
  questions: [
    {
      id: 'ch7-9-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列欧拉方程的通解：
$x^2y''+xy'-y=0$；`,
      ans: String.raw`令 $x=\mathrm{e}^t$，记 $\mathrm{D}=\dfrac{\mathrm{d}}{\mathrm{d}t}$，则原方程化为
$$[\mathrm{D}(\mathrm{D}-1)+\mathrm{D}-1]y=0,$$
特征方程为 $r(r-1)+r-1=0$，即 $r^2-1=0$，有特征根 $r_{1,2}=\pm1$，故方程(1)有通解
$$y=C_1\mathrm{e}^t+C_2\mathrm{e}^{-t},$$
即原方程的通解为 $y=C_1x+\dfrac{C_2}{x}$.`,
      exp: String.raw`令 $x=e^t$（$t=\ln x$），记 $D=\dfrac{\mathrm{d}}{\mathrm{d}t}$，将 $x^ky^{(k)}$ 化为 $D(D-1)\cdots(D-k+1)y$，求出通解后代回 $t=\ln x$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch7-9-q2',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列欧拉方程的通解：
$y''-\dfrac{y'}{x}+\dfrac{y}{x^2}=\dfrac{2}{x}$；`,
      ans: String.raw`原方程可改写成 $x^2y''-xy'+y=2x$. 令 $x=\mathrm{e}^t$，记 $\mathrm{D}=\dfrac{\mathrm{d}}{\mathrm{d}t}$，则方程化为
$$[\mathrm{D}(\mathrm{D}-1)-\mathrm{D}+1]y=2\mathrm{e}^t.$$
方程(2)对应的齐次方程的特征方程为 $r(r-1)-r+1=0$，即 $r^2-2r+1=0$，有特征根 $r_{1,2}=1$. 故方程(2)对应的齐次方程的通解为
$$Y=\mathrm{e}^t(C_1+C_2t).$$
因 $f(t)=2\mathrm{e}^t,\lambda=1$ 是特征(二重)根. 设 $y^*=At^2\mathrm{e}^t$，则
$$\mathrm{D}y=A(t^2+2t)\mathrm{e}^t,\mathrm{D}^2y=A(t^2+4t+2)\mathrm{e}^t,$$
代入方程(2)中可得 $A=1$，即 $y^*=t^2\mathrm{e}^t$，故方程(2)的通解为
$$y=\mathrm{e}^t(C_1+C_2t)+t^2\mathrm{e}^t,$$
即原方程的通解为
$$y=x(C_1+C_2\ln x)+x\ln^2x.$$`,
      exp: String.raw`令 $x=e^t$（$t=\ln x$），记 $D=\dfrac{\mathrm{d}}{\mathrm{d}t}$，将 $x^ky^{(k)}$ 化为 $D(D-1)\cdots(D-k+1)y$，求出通解后代回 $t=\ln x$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch7-9-q3',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列欧拉方程的通解：
$x^3y'''+3x^2y''-2xy'+2y=0$；`,
      ans: String.raw`令 $x=\mathrm{e}^t$，记 $\mathrm{D}=\dfrac{\mathrm{d}}{\mathrm{d}t}$，则方程可化为
$$[\mathrm{D}(\mathrm{D}-1)(\mathrm{D}-2)+3\mathrm{D}(\mathrm{D}-1)-2\mathrm{D}+2]y=0.$$
其特征方程为 $r(r-1)(r-2)+3r(r-1)-2r+2=0$，即 $(r-1)^2(r+2)=0$，有根 $r_{1,2}=1,r_3=-2$. 故方程(3)的通解为
$$y=\mathrm{e}^t(C_1+C_2t)+C_3\mathrm{e}^{-2t},$$
即原方程的通解为
$$y=x(C_1+C_2\ln x)+\frac{C_3}{x^2}.$$`,
      exp: String.raw`令 $x=e^t$（$t=\ln x$），记 $D=\dfrac{\mathrm{d}}{\mathrm{d}t}$，将 $x^ky^{(k)}$ 化为 $D(D-1)\cdots(D-k+1)y$，求出通解后代回 $t=\ln x$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch7-9-q4',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列欧拉方程的通解：
$x^2y''-2xy'+2y=\ln^2x-2\ln x$；`,
      ans: String.raw`令 $x=\mathrm{e}^t$，记 $\mathrm{D}=\dfrac{\mathrm{d}}{\mathrm{d}t}$，则方程可化为 $[\mathrm{D}(\mathrm{D}-1)-2\mathrm{D}+2]y=t^2-2t$，即
$$(\mathrm{D}^2-3\mathrm{D}+2)y=t^2-2t,$$
方程(4)对应的齐次方程的特征方程为 $r^2-3r+2=0$，有根 $r_1=1,r_2=2$，故齐次方程的通解为
$$Y=C_1\mathrm{e}^t+C_2\mathrm{e}^{2t}.$$
因 $f(t)=t^2-2t,\lambda=0$ 不是特征方程的根，故可令 $y^*=At^2+Bt+C$ 是(4)的特解，代
入方程(4)，比较系数得 $A=B=\dfrac12,C=\dfrac14$，即
$$y^*=\frac12t^2+\frac12t+\frac14.$$
于是方程(4)的通解为
$$y=C_1\mathrm{e}^t+C_2\mathrm{e}^{2t}+\frac12t^2+\frac12t+\frac14,$$
即原方程的通解为
$$y=C_1x+C_2x^2+\frac12\ln^2x+\frac12\ln x+\frac14.$$`,
      exp: String.raw`令 $x=e^t$（$t=\ln x$），记 $D=\dfrac{\mathrm{d}}{\mathrm{d}t}$，将 $x^ky^{(k)}$ 化为 $D(D-1)\cdots(D-k+1)y$，求出通解后代回 $t=\ln x$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch7-9-q5',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列欧拉方程的通解：
$x^2y''+xy'-4y=x^3$；`,
      ans: String.raw`令 $x=\mathrm{e}^t$，记 $\mathrm{D}=\dfrac{\mathrm{d}}{\mathrm{d}t}$，则方程可化为 $[\mathrm{D}(\mathrm{D}-1)+\mathrm{D}-4]y=\mathrm{e}^{3t}$，即
$$(\mathrm{D}^2-4)y=\mathrm{e}^{3t},$$
方程(5)对应的齐次方程的特征方程为 $r^2-4=0$，有根 $r_{1,2}=\pm2$，故齐次方程的通解为
$$Y=C_1\mathrm{e}^{2t}+C_2\mathrm{e}^{-2t}=C_1x^2+\frac{C_2}{x^2}.$$
因 $f(t)=\mathrm{e}^{3t},\lambda=3$ 不是特征方程的根，故可令 $y^*=A\mathrm{e}^{3t}$ 是方程(5)的特解，即 $y^*=Ax^3$ 是原方程的特解，代入原方程 $x^2y''+xy'-4y=x^3$ 中，得 $A=\dfrac15$，即 $y^*=\dfrac15x^3$. 故原方程的通解为
$$y=Y+y^*=C_1x^2+\frac{C_2}{x^2}+\frac15x^3.$$`,
      exp: String.raw`令 $x=e^t$（$t=\ln x$），记 $D=\dfrac{\mathrm{d}}{\mathrm{d}t}$，将 $x^ky^{(k)}$ 化为 $D(D-1)\cdots(D-k+1)y$，求出通解后代回 $t=\ln x$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch7-9-q6',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列欧拉方程的通解：
$x^2y''-xy'+4y=x\sin(\ln x)$；`,
      ans: String.raw`令 $x=\mathrm{e}^t$，记 $\mathrm{D}=\dfrac{\mathrm{d}}{\mathrm{d}y}$，则原方程化为 $[\mathrm{D}(\mathrm{D}-1)-\mathrm{D}+4]y=\mathrm{e}^t\sin t$，即
$$(\mathrm{D}^2-2\mathrm{D}+4)y=\mathrm{e}^t\sin t.$$
方程(6)对应的齐次方程的特征方程为 $r^2-2r+4=0$，有根 $r_{1,2}=1\pm\sqrt3\mathrm{i}$，故齐次方程的通解为
$$Y=\mathrm{e}^t[C_1\cos(\sqrt3t)+C_2\sin(\sqrt3t)].$$
因 $f(x)=\mathrm{e}^t\sin t,\lambda+\mathrm{i}\omega=1+\mathrm{i}$ 不是特征方程的根，故可令 $y^*=\mathrm{e}^t(A\cos t+B\sin t)$ 是方程(6)的特解，代入方程(6)并比较系数，可得 $A=0,B=\dfrac12$，即
$$y^*=\frac{\mathrm{e}^t}2\sin t,$$
于是方程(6)的通解为
$$y=\mathrm{e}^t[C_1\cos(\sqrt3t)+C_2\sin(\sqrt3t)]+\frac{\mathrm{e}^t}2\sin t,$$
即原方程的通解为
$$y=x[C_1\cos(\sqrt3\ln x)+C_2\sin(\sqrt3\ln x)]+\frac x2\sin(\ln x).$$`,
      exp: String.raw`令 $x=e^t$（$t=\ln x$），记 $D=\dfrac{\mathrm{d}}{\mathrm{d}t}$，将 $x^ky^{(k)}$ 化为 $D(D-1)\cdots(D-k+1)y$，求出通解后代回 $t=\ln x$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch7-9-q7',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列欧拉方程的通解：
$x^2y''-3xy'+4y=x+x^2\ln x$；`,
      ans: String.raw`令 $x=\mathrm{e}^t$，记 $\mathrm{D}=\dfrac{\mathrm{d}}{\mathrm{d}y}$，则原方程可化为 $[\mathrm{D}(\mathrm{D}-1)-3\mathrm{D}+4]y=\mathrm{e}^t+t\mathrm{e}^{2t}$，即
$$(\mathrm{D}^2-4\mathrm{D}+4)y=\mathrm{e}^t+t\mathrm{e}^{2t}.$$
方程(7)对应的齐次方程的特征方程为 $r^2-4r+4=0$，有根 $r_{1,2}=2$，故齐次方程的通解为
$$Y=\mathrm{e}^{2t}(C_1+C_2t).$$
因 $\lambda=1$ 不是特征方程的根，故方程 $(\mathrm{D}^2-4\mathrm{D}+4)y=\mathrm{e}^t$ 的特解 $y_1^*=A\mathrm{e}^t$；而 $\lambda=2$ 是特征方程的(二重)根，故方程 $(\mathrm{D}^2-4\mathrm{D}+4)y=t\mathrm{e}^{2t}$ 的特解可令作 $y_2^*=t^2\mathrm{e}^{2t}(Bt+C)$. 由叠加原理，可令 $y^*=y_1^*+y_2^*=A\mathrm{e}^t+(Bt^3+Ct^2)\mathrm{e}^{2t}$ 是方程(7)的特解，代入方程(7)，得
$$A\mathrm{e}^t+(6Bt+2C)\mathrm{e}^{2t}=\mathrm{e}^t+t\mathrm{e}^{2t}.$$
比较系数，得 $A=1,B=\dfrac16,C=0$，即
$$y^*=\mathrm{e}^t+\frac{t^3}6\mathrm{e}^{2t}.$$
于是方程(7)的通解为
$$y=\mathrm{e}^{2t}(C_1+C_2t)+\mathrm{e}^t+\frac{t^3}6\mathrm{e}^{2t},$$
即原方程的通解为
$$y=x^2(C_1+C_2\ln x)+x+\frac{x^2}6\ln^3x.$$`,
      exp: String.raw`令 $x=e^t$（$t=\ln x$），记 $D=\dfrac{\mathrm{d}}{\mathrm{d}t}$，将 $x^ky^{(k)}$ 化为 $D(D-1)\cdots(D-k+1)y$，求出通解后代回 $t=\ln x$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch7-9-q8',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列欧拉方程的通解：
$x^3y'''+2xy'-2y=x^2\ln x+3x$`,
      ans: String.raw`令 $x=\mathrm{e}^t$，记 $\mathrm{D}=\dfrac{\mathrm{d}}{\mathrm{d}t}$，则 $x^3y'''=\mathrm{D}(\mathrm{D}-1)(\mathrm{D}-2)y$，$xy'=\mathrm{D}y$，原方程化为
$$\mathrm{D}(\mathrm{D}-1)(\mathrm{D}-2)y+2\mathrm{D}y-2y=t\mathrm{e}^{2t}+3\mathrm{e}^t,$$
即
$$(\mathrm{D}^3-3\mathrm{D}^2+4\mathrm{D}-2)y=t\mathrm{e}^{2t}+3\mathrm{e}^t.$$
特征方程 $r^3-3r^2+4r-2=(r-1)(r^2-2r+2)=0$，根为 $r_1=1,r_{2,3}=1\pm\mathrm{i}$，故齐次方程的通解为
$$Y=\mathrm{e}^t(C_1+C_2\cos t+C_3\sin t).$$
对右端的 $t\mathrm{e}^{2t}$，因 $2$ 不是特征根，令 $y_1=(At+B)\mathrm{e}^{2t}$，代入得 $(2At+4A+2B)\mathrm{e}^{2t}=t\mathrm{e}^{2t}$，解得 $A=\dfrac{1}{2},B=-1$，即 $y_1=\left(\dfrac{t}{2}-1\right)\mathrm{e}^{2t}$；
对右端的 $3\mathrm{e}^t$，因 $1$ 是单根，令 $y_2=Kt\mathrm{e}^t$，代入得 $K\mathrm{e}^t=3\mathrm{e}^t$，解得 $K=3$，即 $y_2=3t\mathrm{e}^t$.
由叠加原理并代回 $t=\ln x$，原方程的通解为
$$y=x(C_1+C_2\cos\ln x+C_3\sin\ln x)+x^2\left(\dfrac{1}{2}\ln x-1\right)+3x\ln x.$$`,
      exp: String.raw`令 $x=e^t$（$t=\ln x$），记 $D=\dfrac{\mathrm{d}}{\mathrm{d}t}$，将 $x^ky^{(k)}$ 化为 $D(D-1)\cdots(D-k+1)y$，求出通解后代回 $t=\ln x$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    }
  ]
};
