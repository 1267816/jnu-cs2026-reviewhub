/* 高等数学第7章 习题7-6 高阶线性微分方程。（8题）。 */
export default {
  id: 'ch7-6',
  name: '习题7-6 高阶线性微分方程',
  questions: [
    {
      id: 'ch7-6-q1',
      point: ['第7章 微分方程', '函数组的线性无关性（朗斯基行列式）'],
      type: 'calc',
      score: 10,
      q: String.raw`下列函数组在其定义区间内哪些是线性无关的？
(1) $x,x^2$；　　　　(2) $x,2x$；
(3) $\mathrm{e}^{2x},3\mathrm{e}^{2x}$；　　　　(4) $\mathrm{e}^{-x},\mathrm{e}^{x}$；
(5) $\cos 2x,\sin 2x$；　　　　(6) $\mathrm{e}^{x^2},x\mathrm{e}^{x^2}$；
(7) $\sin 2x,\cos x\sin x$；　　　　(8) $\mathrm{e}^{x}\cos 2x,\mathrm{e}^{x}\sin 2x$；
(9) $\ln x,x\ln x$；　　　　(10) $\mathrm{e}^{ax},\mathrm{e}^{bx}\ (a\neq b)$.`,
      ans: String.raw`对于两个函数构成的函数组，如果两个函数的比为常数，则它们是线性相关的，否则就线性无关，因此本题中除了
(2) $\dfrac x{2x}=\dfrac12$；　(3) $\dfrac{\mathrm{e}^{2x}}{3\mathrm{e}^{2x}}=\dfrac13$；　(7) $\dfrac{\sin 2x}{\cos x\sin x}=2$，
即(2)(3)(7)中的函数组线性相关外，其余的 $7$ 个函数组中两函数之比不是常数，从而线性无关.`,
      exp: String.raw`计算朗斯基行列式 $W$，恒不为零则线性无关；恒为零时需进一步讨论。`,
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
      id: 'ch7-6-q2',
      point: ['第7章 微分方程', '验证解并写通解'],
      type: 'calc',
      score: 8,
      q: String.raw`验证 $y_1=\cos\omega x$ 及 $y_2=\sin\omega x$ 都是方程 $y''+\omega^2y=0$ 的解，并写出该方程的通解.`,
      ans: String.raw`由 $y_1=\cos\omega x$，得 $y_1'=-\omega\sin\omega x,y_1''=-\omega^2\cos\omega x$；由 $y_2=\sin\omega x$，得 $y_2'=\omega\cos\omega x,y_2''=-\omega^2\sin\omega x$；可见
$$y_i''+\omega^2y_i=0\ (i=1,2),$$
故 $y_1$ 与 $y_2$ 都是方程 $y''+\omega^2y=0$ 的解.
又因 $\dfrac{y_1}{y_2}=\cot\omega x\neq$ 常数，故 $y_1$ 与 $y_2$ 线性无关. 于是方程的通解为
$$y=C_1y_1+C_2y_2=C_1\cos\omega x+C_2\sin\omega x.$$`,
      exp: String.raw`求导代入方程验证两个解，再由线性无关（比值或朗斯基行列式）写 $y=C_1y_1+C_2y_2$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch7-6-q3',
      point: ['第7章 微分方程', '验证解并写通解'],
      type: 'calc',
      score: 8,
      q: String.raw`验证 $y_1=\mathrm{e}^{x^2}$ 及 $y_2=x\mathrm{e}^{x^2}$ 都是方程 $y''-4xy'+(4x^2-2)y=0$ 的解，并写出该方程的通解.`,
      ans: String.raw`由 $y_1=\mathrm{e}^{x^2}$，得 $y_1'=2x\mathrm{e}^{x^2},y_1''=(2+4x^2)\mathrm{e}^{x^2}$；由 $y_2=x\mathrm{e}^{x^2}$，得 $y_2'=(1+2x^2)\mathrm{e}^{x^2},y_2''=(6x+4x^3)\mathrm{e}^{x^2}$. 因
$$y_1''-4xy_1'+(4x^2-2)y_1=(2+4x^2)\mathrm{e}^{x^2}-4x\cdot2x\mathrm{e}^{x^2}+(4x^2-2)\mathrm{e}^{x^2}=0,$$
$$y_2''-4xy_2'+(4x^2-2)y_2=(6x+4x^3)\mathrm{e}^{x^2}-4x(1+2x^2)\mathrm{e}^{x^2}+(4x^2-2)x\mathrm{e}^{x^2}=0,$$
故 $y_1$ 与 $y_2$ 都是方程的解.
又因 $\dfrac{y_2}{y_1}=x\neq$ 常数，故 $y_1$ 与 $y_2$ 线性无关，于是方程的通解为
$$y=C_1y_1+C_2y_2=(C_1+C_2x)\mathrm{e}^{x^2}.$$`,
      exp: String.raw`求导代入方程验证两个解，再由线性无关（比值或朗斯基行列式）写 $y=C_1y_1+C_2y_2$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch7-6-q4',
      point: ['第7章 微分方程', '通解结构（齐次通解加非齐次特解）'],
      type: 'calc',
      score: 10,
      q: String.raw`验证：
(1) $y=C_1\mathrm{e}^x+C_2\mathrm{e}^{2x}+\dfrac{1}{12}\mathrm{e}^{5x}$（$C_1,C_2$ 是任意常数）是方程 $y''-3y'+2y=\mathrm{e}^{5x}$ 的通解；
(2) $y=C_1\cos 3x+C_2\sin 3x+\dfrac{1}{32}(4x\cos x+\sin x)$（$C_1,C_2$ 是任意常数）是方程 $y''+9y=x\cos x$ 的通解；
(3) $y=C_1x^2+C_2x^2\ln x$（$C_1,C_2$ 是任意常数）是方程 $x^2y''-3xy'+4y=0$ 的通解；
(4) $y=C_1x^5+\dfrac{C_2}{x}-\dfrac{x^2}{9}\ln x$（$C_1,C_2$ 是任意常数）是方程 $x^2y''-3xy'-5y=x^2\ln x$ 的通解；
(5) $y=\dfrac{1}{x}(C_1\mathrm{e}^x+C_2\mathrm{e}^{-x})+\dfrac{\mathrm{e}^x}{2}$（$C_1,C_2$ 是任意常数）是方程 $xy''+2y'-xy=\mathrm{e}^x$ 的通解；
(6) $y=C_1\mathrm{e}^x+C_2\mathrm{e}^{-x}+C_3\cos x+C_4\sin x-x^2$（$C_1,C_2,C_3,C_4$ 是任意常数）是方程 $y^{(4)}-y=x^2$ 的通解.`,
      ans: String.raw`(1) 记 $y_1=\mathrm{e}^x,y_2=\mathrm{e}^{2x},y^*=\dfrac1{12}\mathrm{e}^{5x}$，则
$$y_1''-3y_1'+2y_1=\mathrm{e}^x-3\mathrm{e}^x+2\mathrm{e}^x=0,$$
$$y_2''-3y_2'+2y_2=4\mathrm{e}^{2x}-6\mathrm{e}^{2x}+2\mathrm{e}^{2x}=0.$$
故 $y_1$ 与 $y_2$ 是原方程对应的齐次方程的解，易见 $y_1$ 与 $y_2$ 是线性无关的.
又因
$$y^{*''}-3y^{*'}+2y^*=\frac{25}{12}\mathrm{e}^{5x}-\frac{15}{12}\mathrm{e}^{5x}+\frac2{12}\mathrm{e}^{5x}=\mathrm{e}^{5x},$$
故 $y^*$ 是原方程的一个特解，所以
$$y=C_1y_1+C_2y_2+y^*=C_1\mathrm{e}^x+C_2\mathrm{e}^{2x}+\frac1{12}\mathrm{e}^{5x}$$
是原方程的通解.
(2) 记 $y_1=\cos 3x,y_2=\sin 3x,y^*=\dfrac1{32}(4x\cos x+\sin x)$. 因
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
是原方程的通解.
(3) 记 $y_1=x^2,y_2=x^2\ln x$，则
$$y_1'=2x,\quad y_1''=2;\quad y_2'=2x\ln x+x,\quad y_2''=2\ln x+3.$$
$$x^2y_1''-3xy_1'+4y_1=x^2\cdot2-3x\cdot2x+4x^2=0,$$
$$x^2y_2''-3xy_2'+4y_2=x^2(2\ln x+3)-3x(2x\ln x+x)+4x^2\ln x=0,$$
故 $y_1$ 与 $y_2$ 是方程的解，易见 $y_1$ 与 $y_2$ 线性无关，所以
$$y=C_1y_1+C_2y_2=C_1x^2+C_2x^2\ln x$$
是方程的通解.
(4) 记 $y_1=x^5,y_2=\dfrac1x,y^*=-\dfrac19x^2\ln x$，则
$$x^2y_1''-3xy_1'-5y_1=x^2\cdot20x^3-3x\cdot5x^4-5x^5=0,$$
$$x^2y_2''-3xy_2'-5y_2=x^2\left(\frac2{x^3}\right)-3x\left(-\frac1{x^2}\right)-\frac5x=0,$$
故 $y_1$ 与 $y_2$ 是原方程对应的齐次方程的解，易见它们是线性无关的. 又因
$$x^2y^{*''}-3xy^{*'}-5y^*=x^2\cdot\frac{2\ln x+3}{9}-3x\frac{2x\ln x+x}{9}-5\cdot\frac{x^2\ln x}{9}$$
$$=x^2\ln x,$$
故 $y^*$ 是原方程的一个特解. 所以
$$y=C_1y_1+C_2y_2+y^*=C_1x^5+C_2\frac1x-\frac19x^2\ln x$$
是原方程的通解.
(5) 记 $y_1=\dfrac{\mathrm{e}^x}{x},y_2=\dfrac{\mathrm{e}^{-x}}{x},y^*=\dfrac{\mathrm{e}^x}{2}$，则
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
是原方程的通解.
(6) 令 $y_1=\mathrm{e}^x,y_2=\mathrm{e}^{-x},y_3=\cos x,y_4=\sin x$，易见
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
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 2},
        {text: String.raw`第(2)小题正确`, score: 2},
        {text: String.raw`第(3)小题正确`, score: 2},
        {text: String.raw`第(4)小题正确`, score: 2},
        {text: String.raw`第(5)小题正确`, score: 1},
        {text: String.raw`第(6)小题正确`, score: 1}
      ]
    },
    {
      id: 'ch7-6-q5',
      point: ['第7章 微分方程', '已知一个解求通解（降阶法与常数变易）'],
      type: 'calc',
      score: 8,
      q: String.raw`已知 $y_1(x)=\mathrm{e}^x$ 是齐次线性方程
$$(2x-1)y''-(2x+1)y'+2y=0$$
的一个解，求此方程的通解.`,
      ans: String.raw`设 $y_2(x)=y_1u=\mathrm{e}^xu$ 是方程的解，则 $y_2'=\mathrm{e}^x(u+u'),y_2''=\mathrm{e}^x(u+2u'+u'')$，代入方程并整理，得
$$\mathrm{e}^x[(2x-1)u''+(2x-3)u']=0,$$
即
$$(2x-1)u''+(2x-3)u'=0,$$
令 $u'=p$，则 $u''=p'$，且上式成为
$$(2x-1)p'+(2x-3)p=0.$$
分离变量后积分
$$\int\frac{\mathrm{d}p}{p}=-\int\frac{2x-3}{2x-1}\mathrm{d}x$$
得
$$\ln|p|=-x+\ln|2x-1|+\ln C,$$
取 $C=1$，即 $p=(2x-1)\mathrm{e}^{-x}$. 再积分得
$$u=\int(2x-1)\mathrm{e}^{-x}\mathrm{d}x=-\left[(2x-1)\mathrm{e}^{-x}+2\mathrm{e}^{-x}+C_0\right],$$
取 $C_0=0$，即 $u=-(2x+1)\mathrm{e}^{-x}$，故
$$y_2=\mathrm{e}^xu=-(2x+1).$$
$y_2$ 与 $y_1$ 线性无关，故原方程的通解为
$$y=C_1(2x+1)+C_2\mathrm{e}^x.$$
\*6. 已知 $y_1(x)=x$ 是齐次线性方程 $x^2y''-2xy'+2y=0$ 的一个解，求非齐次线性方程 $x^2y''-2xy'+2y=2x^3$ 的通解.`,
      exp: String.raw`设 $y_2=u(x)y_1$ 代入化为一阶方程求 $u$；非齐次用常数变易法或直接观察特解。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch7-6-q6',
      point: ['第7章 微分方程', '已知一个解求通解（降阶法与常数变易）'],
      type: 'calc',
      score: 8,
      q: String.raw`已知 $y_1(x)=x$ 是齐次线性方程 $x^2y''-2xy'+2y=0$ 的一个解，求非齐次线性方程 $x^2y''-2xy'+2y=2x^3$ 的通解.`,
      ans: String.raw`设 $y_2=y_1u=xu$ 是非齐次线性方程的解，则 $y_2'=u+xu',y_2''=2u'+xu''$，代入方程并整理，得
$$u''=0.$$
不妨取 $u=x$，则 $y_2=y_1u=x^2$，且 $y_2$ 与 $y_1$ 线性无关.
将非齐次方程化为标准形
$$y''-\frac2xy'+\frac2{x^2}y=2x,$$
则它的通解为
$$y=C_1y_1+C_2y_2-y_1\int\frac{y_2f}{W}\mathrm{d}x+y_2\int\frac{y_1f}{W}\mathrm{d}x,$$
其中 $f=2x,W=\begin{vmatrix}y_1&y_2\\y_1'&y_2'\end{vmatrix}=\begin{vmatrix}x&x^2\\1&2x\end{vmatrix}=x^2$.
故
$$y=C_1x+C_2x^2-x\int\frac{2x^3}{x^2}\mathrm{d}x+x^2\int\frac{2x^2}{x^2}\mathrm{d}x$$
$$=C_1x+C_2x^2+x^3.$$
\*7. 已知齐次线性方程 $y''+y=0$ 的通解为 $Y(x)=C_1\cos x+C_2\sin x$，求非齐次线性方程 $y''+y=\sec x$ 的通解.`,
      exp: String.raw`设 $y_2=u(x)y_1$ 代入化为一阶方程求 $u$；非齐次用常数变易法或直接观察特解。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch7-6-q7',
      point: ['第7章 微分方程', '已知一个解求通解（降阶法与常数变易）'],
      type: 'calc',
      score: 8,
      q: String.raw`已知齐次线性方程 $y''+y=0$ 的通解为 $Y(x)=C_1\cos x+C_2\sin x$，求非齐次线性方程 $y''+y=\sec x$ 的通解.`,
      ans: String.raw`由题设知，$y_1=\cos x$ 与 $y_2=\sin x$ 都是齐次方程 $y''+y=0$ 的解，且 $y_1$ 与 $y_2$
线性无关，则非齐次方程 $y''+y=\sec x$ 的通解为
$$y=C_1\cos x+C_2\sin x-y_1\int\frac{y_2f}{W}\mathrm{d}x+y_2\int\frac{y_1f}{W}\mathrm{d}x,$$
其中
$$f=\sec x,\quad W=\begin{vmatrix}y_1&y_2\\y_1'&y_2'\end{vmatrix}=\begin{vmatrix}\cos x&\sin x\\-\sin x&\cos x\end{vmatrix}=1.$$
故
$$y=C_1\cos x+C_2\sin x-\cos x\int\frac{\sin x}{\cos x}\mathrm{d}x+\sin x\int\frac{\cos x}{\cos x}\mathrm{d}x$$
$$=C_1\cos x+C_2\sin x+\cos x\ln|\cos x|+x\sin x.$$
\*8. 已知齐次线性方程 $x^2y''-xy'+y=0$ 的通解为 $Y(x)=C_1x+C_2x\ln|x|$，求非齐次线性方程 $x^2y''-xy'+y=x$ 的通解.`,
      exp: String.raw`设 $y_2=u(x)y_1$ 代入化为一阶方程求 $u$；非齐次用常数变易法或直接观察特解。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch7-6-q8',
      point: ['第7章 微分方程', '已知一个解求通解（降阶法与常数变易）'],
      type: 'calc',
      score: 8,
      q: String.raw`已知齐次线性方程 $x^2y''-xy'+y=0$ 的通解为 $Y(x)=C_1x+C_2x\ln|x|$，求非齐次线性方程 $x^2y''-xy'+y=x$ 的通解.`,
      ans: String.raw`由题设知 $y_1=x$ 与 $y_2=x\ln|x|$ 都是齐次方程的解，$y_1$ 与 $y_2$ 显然是线性无关的. 将非齐次方程化为标准形 $y''-\dfrac1x y'+\dfrac1{x^2}y=\dfrac1x$，则方程的通解为
$$y=C_1y_1+C_2y_2-y_1\int\frac{y_2f}{W}\mathrm{d}x+y_2\int\frac{y_1f}{W}\mathrm{d}x,$$
其中
$$f=\frac1x,\quad W=\begin{vmatrix}y_1&y_2\\y_1'&y_2'\end{vmatrix}=\begin{vmatrix}x&x\ln|x|\\1&\ln|x|+1\end{vmatrix}=x.$$
因
$$\int\frac{y_2f}{W}\mathrm{d}x=\int\frac{\ln|x|}{x}\mathrm{d}x=\frac12\ln^2|x|,$$
$$\int\frac{y_1f}{W}\mathrm{d}x=\int\frac1x\mathrm{d}x=\ln|x|,$$
故非齐次方程的通解为
$$y=C_1x+C_2x\ln|x|-x\cdot\frac12\ln^2|x|+x\ln|x|\cdot\ln|x|$$
$$=C_1x+C_2x\ln|x|+\frac x2\ln^2|x|.$$`,
      exp: String.raw`设 $y_2=u(x)y_1$ 代入化为一阶方程求 $u$；非齐次用常数变易法或直接观察特解。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    }
  ]
};
