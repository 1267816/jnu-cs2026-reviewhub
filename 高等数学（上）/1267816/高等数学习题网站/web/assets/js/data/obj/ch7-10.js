/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch7-10',
  name: '习题7-10 常系数线性微分方程组解法举例',
  questions: [
    {
      id: 'o-ch7-10-q1-s1',
      src: 'ch7-10-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程组的通解：
$\begin{cases}\dfrac{\mathrm{d}y}{\mathrm{d}x}=z,\\ \dfrac{\mathrm{d}z}{\mathrm{d}x}=y;\end{cases}$
______`,
      ans: String.raw`将
$$\begin{cases}\dfrac{\mathrm{d}y}{\mathrm{d}x}=z,&①\\ \dfrac{\mathrm{d}z}{\mathrm{d}x}=y.&②\end{cases}$$
中①式的两端关于 $x$ 求导，得 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=\dfrac{\mathrm{d}z}{\mathrm{d}x}$，代入②式得 $\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=y$，即
$$\frac{\mathrm{d}^2y}{\mathrm{d}x^2}-y=0.$$
由它的特征方程 $r^2-1=0$，解得 $r_{1,2}=\pm1$. 于是得
$$y=C_1\mathrm{e}^x+C_2\mathrm{e}^{-x}.$$
从而由①，得
$$z=\frac{\mathrm{d}y}{\mathrm{d}x}=C_1\mathrm{e}^x-C_2\mathrm{e}^{-x}.$$
故方程组的通解为
$$\begin{cases}y=C_1\mathrm{e}^x+C_2\mathrm{e}^{-x},\\ z=C_1\mathrm{e}^x-C_2\mathrm{e}^{-x}.\end{cases}$$`,
      exp: String.raw`由方程组消元导出一个高阶常系数方程，或写成矩阵形式求特征值与特征向量，再求通解或特解。`,
      rubric: []
    },
    {
      id: 'o-ch7-10-q1-s2',
      src: 'ch7-10-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程组的通解：
$\begin{cases}\dfrac{\mathrm{d}^2x}{\mathrm{d}t^2}=y,\\ \dfrac{\mathrm{d}^2y}{\mathrm{d}t^2}=x;\end{cases}$
______`,
      ans: String.raw`将
$$\begin{cases}\dfrac{\mathrm{d}^2x}{\mathrm{d}t^2}=y,&①\\ \dfrac{\mathrm{d}^2y}{\mathrm{d}t^2}=x.&②\end{cases}$$
中①式两端关于 $t$ 求二阶导数，得 $\dfrac{\mathrm{d}^4x}{\mathrm{d}t^4}=\dfrac{\mathrm{d}^2y}{\mathrm{d}t^2}$，代入②式得 $\dfrac{\mathrm{d}^4x}{\mathrm{d}t^4}=x$，即
$$\frac{\mathrm{d}^4x}{\mathrm{d}t^4}-x=0.$$
由它的特征方程 $r^4-1=0$，解得 $r_{1,2}=\pm1,r_{3,4}=\pm\mathrm{i}$. 于是得
$$x=C_1\mathrm{e}^t+C_2\mathrm{e}^{-t}+C_3\cos t+C_4\sin t.$$
再由①，得
$$y=\frac{\mathrm{d}^2x}{\mathrm{d}t^2}=C_1\mathrm{e}^t+C_2\mathrm{e}^{-t}-C_3\cos t-C_4\sin t.$$
故方程组的通解为
$$\begin{cases}x=C_1\mathrm{e}^t+C_2\mathrm{e}^{-t}+C_3\cos t+C_4\sin t,\\ y=C_1\mathrm{e}^t+C_2\mathrm{e}^{-t}-C_3\cos t-C_4\sin t.\end{cases}$$`,
      exp: String.raw`由方程组消元导出一个高阶常系数方程，或写成矩阵形式求特征值与特征向量，再求通解或特解。`,
      rubric: []
    },
    {
      id: 'o-ch7-10-q1-s3',
      src: 'ch7-10-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程组的通解：
$\begin{cases}\dfrac{\mathrm{d}x}{\mathrm{d}t}+\dfrac{\mathrm{d}y}{\mathrm{d}t}=-x+y+3,\\ \dfrac{\mathrm{d}x}{\mathrm{d}t}-\dfrac{\mathrm{d}y}{\mathrm{d}t}=x+y-3;\end{cases}$
______`,
      ans: String.raw`将
$$\begin{cases}x'+y'=-x+y+3,&①\\ x'-y'=x+y-3.&②\end{cases}$$
的①+②得
$$x'=y,$$
代入①式，得 $x'+x''=-x+x'+3$，即
$$x''+x=3.$$
由它对应的齐次方程的特征方程 $r^2+1=0$，解得 $r_{1,2}=\pm\mathrm{i}$，且易见 $x^*=3$ 是④的特解，于是
$$x=C_1\cos t+C_2\sin t+3.$$
由③得
$$y=x'=-C_1\sin t+C_2\cos t,$$
故方程组的通解为
$$\begin{cases}x=C_1\cos t+C_2\sin t+3,\\ y=-C_1\sin t+C_2\cos t.\end{cases}$$`,
      exp: String.raw`由方程组消元导出一个高阶常系数方程，或写成矩阵形式求特征值与特征向量，再求通解或特解。`,
      rubric: []
    },
    {
      id: 'o-ch7-10-q1-s4',
      src: 'ch7-10-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程组的通解：
$\begin{cases}\dfrac{\mathrm{d}x}{\mathrm{d}t}+5x+y=\mathrm{e}^t,\\ \dfrac{\mathrm{d}y}{\mathrm{d}t}-x-3y=\mathrm{e}^{2t};\end{cases}$
______`,
      ans: String.raw`记 $\mathrm{D}=\dfrac{\mathrm{d}}{\mathrm{d}t}$，则方程组可表示为
$$\begin{cases}(\mathrm{D}+5)x+y=\mathrm{e}^t,&①\\ -x+(\mathrm{D}-3)y=\mathrm{e}^{2t}.&②\end{cases}$$
记 $\Delta=\begin{vmatrix}\mathrm{D}+5&1\\ -1&\mathrm{D}-3\end{vmatrix}$，$\Delta_x=\begin{vmatrix}\mathrm{e}^t&1\\ \mathrm{e}^{2t}&\mathrm{D}-3\end{vmatrix}$，则有 $\Delta x=\Delta_x$，即
$$(\mathrm{D}^2+2\mathrm{D}-14)x=-2\mathrm{e}^t-\mathrm{e}^{2t}.$$
由其对应的齐次方程的特征方程 $r^2+2r-14=0$，解得 $r_{1,2}=-1\pm\sqrt{15}$，并令 $x^*=A\mathrm{e}^t+B\mathrm{e}^{2t}$ 是方程③的特解，代入③并比较系数，得
$$x^*=\frac2{11}\mathrm{e}^t+\frac16\mathrm{e}^{2t},$$
于是得
$$x=C_1\mathrm{e}^{(-1+\sqrt{15})t}+C_2\mathrm{e}^{(-1-\sqrt{15})t}+\frac2{11}\mathrm{e}^t+\frac16\mathrm{e}^{2t},$$
并由①得
$$y=\mathrm{e}^t-(\mathrm{D}+5)x,$$
即
$$y=(-4-\sqrt{15})C_1\mathrm{e}^{(-1+\sqrt{15})t}-(4-\sqrt{15})C_2\mathrm{e}^{(-1-\sqrt{15})t}-\frac1{11}\mathrm{e}^t-\frac76\mathrm{e}^{2t}.$$`,
      exp: String.raw`由方程组消元导出一个高阶常系数方程，或写成矩阵形式求特征值与特征向量，再求通解或特解。`,
      rubric: []
    },
    {
      id: 'o-ch7-10-q1-s5',
      src: 'ch7-10-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程组的通解：
$\begin{cases}\dfrac{\mathrm{d}x}{\mathrm{d}t}+2x+\dfrac{\mathrm{d}y}{\mathrm{d}t}+y=t,\\ 5x+\dfrac{\mathrm{d}y}{\mathrm{d}t}+3y=t^2;\end{cases}$
______`,
      ans: String.raw`记 $\mathrm{D}=\dfrac{\mathrm{d}}{\mathrm{d}t}$，方程组可表示为
$$\begin{cases}(\mathrm{D}+2)x+(\mathrm{D}+1)y=t,&①\\ 5x+(\mathrm{D}+3)y=t^2.&②\end{cases}$$
则有
$$\begin{vmatrix}\mathrm{D}+2&\mathrm{D}+1\\ 5&\mathrm{D}+3\end{vmatrix}y=\begin{vmatrix}\mathrm{D}+2&t\\ 5&t^2\end{vmatrix},$$
即
$$(\mathrm{D}^2+1)y=2t^2-3t.$$
③所对应的齐次方程的特征方程的根为 $r_{1,2}=\pm\mathrm{i}$，令 $y^*=At^2+Bt+C$，代入③并比较系数，可得 $A=2,B=-3,C=-4$. 于是
$$y=C_1\cos t+C_2\sin t+2t^2-3t-4.$$
再由②得 $x=\dfrac15[t^2-(\mathrm{D}+3)y]$，即
$$x=-\frac{3C_1+C_2}5\cos t+\frac{C_1-3C_2}5\sin t-t^2+t+3.$$`,
      exp: String.raw`由方程组消元导出一个高阶常系数方程，或写成矩阵形式求特征值与特征向量，再求通解或特解。`,
      rubric: []
    },
    {
      id: 'o-ch7-10-q1-s6',
      src: 'ch7-10-q1',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程组的通解：
$\begin{cases}\dfrac{\mathrm{d}x}{\mathrm{d}t}-3x+2\dfrac{\mathrm{d}y}{\mathrm{d}t}+4y=2\sin t,\\ 2\dfrac{\mathrm{d}x}{\mathrm{d}t}+2x+\dfrac{\mathrm{d}y}{\mathrm{d}t}-y=\cos t.\end{cases}$
说明　求解线性微分方程组一般采用“消去法”：
1° 从方程组中消去一些未知函数及其各阶导数，得到只含一个未知函数的线性微分方程，然后求出该线性微分方程的通解，本题的(1)(2)(3)题采用这种方法求解；对于学过“线性代数”的读者，可以记 $\mathrm{D}=\dfrac{\mathrm{d}}{\mathrm{d}t}$ 将微分方程组写成代数线性方程组的形式，然后用类似于克拉默法则的方法，消去一些未知函数而获得一个未知函数的微分方程，本题的(4)(5)(6)题采用这种方法来解.
2° 当用“消去法”求得一个未知函数的通解后，求另一未知函数的通解时，一般不必再积分，否则会出现新的任意常数.
______`,
      ans: String.raw`记 $\mathrm{D}=\dfrac{\mathrm{d}}{\mathrm{d}t}$，方程组可表示为
$$\begin{cases}(\mathrm{D}-3)x+(2\mathrm{D}+4)y=2\sin t,&①\\ (2\mathrm{D}+2)x+(\mathrm{D}-1)y=\cos t,&②\end{cases}$$
则有
$$\begin{vmatrix}\mathrm{D}-3&2\mathrm{D}+4\\ 2\mathrm{D}+2&\mathrm{D}-1\end{vmatrix}x=\begin{vmatrix}2\sin t&2\mathrm{D}+4\\ \cos t&\mathrm{D}-1\end{vmatrix},$$
即
$$(3\mathrm{D}^2+16\mathrm{D}+5)x=2\cos t.$$
③所对应的齐次方程的特征方程为 $3r^2+16r+5=0$，有根 $r_1=-5,r_2=-\dfrac13$. 令③的特解 $x^*=A\cos t+B\sin t$，代入③并比较系数，可得 $A=\dfrac1{65},B=\dfrac8{65}$. 于是
$$x=C_1\mathrm{e}^{-5t}+C_2\mathrm{e}^{-\frac13t}+\frac1{65}\cos t+\frac8{65}\sin t.$$
再由①$-2\times$②，得
$$-(3\mathrm{D}+7)x+6y=2\sin t-2\cos t,$$
即
$$y=\frac16[2\sin t-2\cos t+(3\mathrm{D}+7)x]$$
$$=-\frac43C_1\mathrm{e}^{-5t}+C_2\mathrm{e}^{-\frac13t}+\frac{61\sin t-33\cos t}{130}.$$`,
      exp: String.raw`由方程组消元导出一个高阶常系数方程，或写成矩阵形式求特征值与特征向量，再求通解或特解。`,
      rubric: []
    },
    {
      id: 'o-ch7-10-q2-s1',
      src: 'ch7-10-q2',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程组满足所给初值条件的特解：
$\begin{cases}\dfrac{\mathrm{d}x}{\mathrm{d}t}=y,x|_{t=0}=0,\\ \dfrac{\mathrm{d}y}{\mathrm{d}t}=-x,y|_{t=0}=1;\end{cases}$
______`,
      ans: String.raw`记 $\mathrm{D}=\dfrac{\mathrm{d}}{\mathrm{d}t}$，原方程组即为
$$\begin{cases}\mathrm{D}x-y=0,&①\\ x+\mathrm{D}y=0.&②\end{cases}$$
则有
$$\begin{vmatrix}\mathrm{D}&-1\\ 1&\mathrm{D}\end{vmatrix}x=0,$$
即
$$(\mathrm{D}^2+1)x=0.$$
由③的特征方程 $r^2+1=0$，解得 $r_{1,2}=\pm\mathrm{i}$，于是
$$x=C_1\cos t+C_2\sin t.$$
代入初值条件 $t=0,x=0$，得 $C_1=0$. 故 $x=C_2\sin t$. 又由①得
$$y=\mathrm{D}x=C_2\cos t,$$
代入初值条件 $t=0,y=1$，得 $C_2=1$. 故方程组的特解为
$$\begin{cases}x=\sin t,\\ y=\cos t.\end{cases}$$`,
      exp: String.raw`由方程组消元导出一个高阶常系数方程，或写成矩阵形式求特征值与特征向量，再求通解或特解。`,
      rubric: []
    },
    {
      id: 'o-ch7-10-q2-s2',
      src: 'ch7-10-q2',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程组满足所给初值条件的特解：
$\begin{cases}\dfrac{\mathrm{d}^2x}{\mathrm{d}t^2}+2\dfrac{\mathrm{d}y}{\mathrm{d}t}-x=0,x|_{t=0}=1,\\ \dfrac{\mathrm{d}y}{\mathrm{d}t}+y=0,y|_{t=0}=0;\end{cases}$
______`,
      ans: String.raw`记 $\mathrm{D}=\dfrac{\mathrm{d}}{\mathrm{d}t}$，原方程组即为
$$\begin{cases}(\mathrm{D}^2-1)x+2\mathrm{D}y=0,&①\\ \mathrm{D}x+y=0.&②\end{cases}$$
则有
$$\begin{vmatrix}\mathrm{D}^2-1&2\mathrm{D}\\ \mathrm{D}&1\end{vmatrix}x=0,$$
即
$$(\mathrm{D}^2+1)x=0.$$
由③的特征方程 $r^2+1=0$，解得 $r_{1,2}=\pm\mathrm{i}$，于是
$$x=C_1\cos t+C_2\sin t.$$
代入初值条件 $t=0,x=1$，得 $C_1=1$，即 $x=\cos t+C_2\sin t$. 又由②得
$$y=-\mathrm{D}x=\sin t-C_2\cos t.$$
代入初值条件 $t=0,y=0$，得 $C_2=0$. 故方程组的特解为
$$\begin{cases}x=\cos t,\\ y=\sin t.\end{cases}$$`,
      exp: String.raw`由方程组消元导出一个高阶常系数方程，或写成矩阵形式求特征值与特征向量，再求通解或特解。`,
      rubric: []
    },
    {
      id: 'o-ch7-10-q2-s3',
      src: 'ch7-10-q2',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程组满足所给初值条件的特解：
$\begin{cases}\dfrac{\mathrm{d}x}{\mathrm{d}t}+3x-y=0,x|_{t=0}=1,\\ \dfrac{\mathrm{d}y}{\mathrm{d}t}-8x+y=0,y|_{t=0}=4;\end{cases}$
______`,
      ans: String.raw`记 $\mathrm{D}=\dfrac{\mathrm{d}}{\mathrm{d}t}$，方程组即为
$$\begin{cases}(\mathrm{D}+3)x-y=0,&①\\ -8x+(\mathrm{D}+1)y=0.&②\end{cases}$$
则有
$$\begin{vmatrix}\mathrm{D}+3&-1\\ -8&\mathrm{D}+1\end{vmatrix}x=0,$$
即
$$(\mathrm{D}^2+4\mathrm{D}-5)x=0.$$
由③的特征方程 $r^2+4r-5=0$ 解得 $r_1=1,r_2=-5$. 于是
$$x=C_1\mathrm{e}^t+C_2\mathrm{e}^{-5t}.$$
又由①得
$$y=(\mathrm{D}+3)x=4C_1\mathrm{e}^t-2C_2\mathrm{e}^{-5t}.$$
代入初值条件 $t=0,x=1,y=4$，就有
$$\begin{cases}C_1+C_2=1,\\ 4C_1-2C_2=4,\end{cases}$$
解得 $C_1=1,C_2=0$. 故方程组的特解为
$$\begin{cases}x=\mathrm{e}^t,\\ y=4\mathrm{e}^t.\end{cases}$$`,
      exp: String.raw`由方程组消元导出一个高阶常系数方程，或写成矩阵形式求特征值与特征向量，再求通解或特解。`,
      rubric: []
    },
    {
      id: 'o-ch7-10-q2-s4',
      src: 'ch7-10-q2',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程组满足所给初值条件的特解：
$\begin{cases}2\dfrac{\mathrm{d}x}{\mathrm{d}t}-4x+\dfrac{\mathrm{d}y}{\mathrm{d}t}-y=\mathrm{e}^t,x|_{t=0}=\dfrac32,\\ \dfrac{\mathrm{d}x}{\mathrm{d}t}+3x+y=0,y|_{t=0}=0;\end{cases}$
______`,
      ans: String.raw`记 $\mathrm{D}=\dfrac{\mathrm{d}}{\mathrm{d}t}$，方程组即为
$$\begin{cases}(2\mathrm{D}-4)x+(\mathrm{D}-1)y=\mathrm{e}^t,&①\\ (\mathrm{D}+3)x+y=0.&②\end{cases}$$
则有
$$\begin{vmatrix}2\mathrm{D}-4&\mathrm{D}-1\\ \mathrm{D}+3&1\end{vmatrix}x=\begin{vmatrix}\mathrm{e}^t&\mathrm{D}-1\\ 0&1\end{vmatrix},$$
即
$$(\mathrm{D}^2+1)x=-\mathrm{e}^t.$$
由方程③对应的齐次方程的特征方程 $r^2+1=0$ 解得
$r_{1,2}=\pm\mathrm{i}$.
令 $x^*=A\mathrm{e}^t$，代入方程③并比较系数得 $A=-\dfrac12$，即 $x^*=-\dfrac12\mathrm{e}^t$. 于是
$$x=C_1\cos t+C_2\sin t-\frac12\mathrm{e}^t.$$
又由②得
$$y=-(\mathrm{D}+3)x=(C_1-3C_2)\sin t-(3C_1+C_2)\cos t+2\mathrm{e}^t.$$
代入初值条件 $t=0,x=\dfrac32,y=0$，就有
$$\begin{cases}C_1-\dfrac12=\dfrac32,\\ -3C_1-C_2+2=0,\end{cases}$$
解得 $C_1=2,C_2=-4$. 故方程组的特解为
$$\begin{cases}x=2\cos t-4\sin t-\dfrac12\mathrm{e}^t,\\ y=14\sin t-2\cos t+2\mathrm{e}^t.\end{cases}$$`,
      exp: String.raw`由方程组消元导出一个高阶常系数方程，或写成矩阵形式求特征值与特征向量，再求通解或特解。`,
      rubric: []
    },
    {
      id: 'o-ch7-10-q2-s5',
      src: 'ch7-10-q2',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程组满足所给初值条件的特解：
$\begin{cases}\dfrac{\mathrm{d}x}{\mathrm{d}t}+2x-\dfrac{\mathrm{d}y}{\mathrm{d}t}=10\cos t,x|_{t=0}=2,\\ \dfrac{\mathrm{d}x}{\mathrm{d}t}+\dfrac{\mathrm{d}y}{\mathrm{d}t}+2y=4\mathrm{e}^{-2t},y|_{t=0}=0;\end{cases}$
______`,
      ans: String.raw`记 $\mathrm{D}=\dfrac{\mathrm{d}}{\mathrm{d}t}$，方程组即为
$$\begin{cases}(\mathrm{D}+2)x-\mathrm{D}y=10\cos t,&①\\ \mathrm{D}x+(\mathrm{D}+2)y=4\mathrm{e}^{-2t}.&②\end{cases}$$
则有
$$\begin{vmatrix}\mathrm{D}+2&-\mathrm{D}\\ \mathrm{D}&\mathrm{D}+2\end{vmatrix}y=\begin{vmatrix}\mathrm{D}+2&10\cos t\\ \mathrm{D}&4\mathrm{e}^{-2t}\end{vmatrix},$$
即
$$(\mathrm{D}^2+2\mathrm{D}+2)y=5\sin t.$$
由方程③对应的齐次方程的特征方程 $r^2+2r+2=0$，解得 $r_{1,2}=-1\pm\mathrm{i}$. 令 $y^*=A\cos t+B\sin t$，代入方程③并比较系数，得 $A=-2,B=1$. 于是
$$y=\mathrm{e}^{-t}(C_1\cos t+C_2\sin t)-2\cos t+\sin t.$$
又由①$-$②得
$$x=5\cos t-2\mathrm{e}^{-2t}+(\mathrm{D}+1)y$$
$$=\mathrm{e}^{-t}(C_2\cos t-C_1\sin t)+4\cos t+3\sin t-2\mathrm{e}^{-2t}.$$
代入初值条件 $t=0,x=2,y=0$，有
$$\begin{cases}C_2+4-2=2,\\ C_1-2=0,\end{cases}$$
解得 $C_1=2,C_2=0$. 故方程组的特解为
$$\begin{cases}x=4\cos t+3\sin t-2\mathrm{e}^{-2t}-2\mathrm{e}^{-t}\sin t,\\ y=2\cos t+\sin t+2\mathrm{e}^{-t}\cos t.\end{cases}$$`,
      exp: String.raw`由方程组消元导出一个高阶常系数方程，或写成矩阵形式求特征值与特征向量，再求通解或特解。`,
      rubric: []
    },
    {
      id: 'o-ch7-10-q2-s6',
      src: 'ch7-10-q2',
      point: ['第7章 微分方程', '常系数线性微分方程与欧拉方程'],
      type: 'fill',
      auto: false,
      score: 2,
      q: String.raw`求下列微分方程组满足所给初值条件的特解：
$\begin{cases}\dfrac{\mathrm{d}x}{\mathrm{d}t}-x+\dfrac{\mathrm{d}y}{\mathrm{d}t}+3y=\mathrm{e}^{-t}-1,x|_{t=0}=\dfrac{48}{49},\\ \dfrac{\mathrm{d}x}{\mathrm{d}t}+2x+\dfrac{\mathrm{d}y}{\mathrm{d}t}+y=\mathrm{e}^{2t}+t,y|_{t=0}=\dfrac{95}{98}.\end{cases}$
______`,
      ans: String.raw`记 $\mathrm{D}=\dfrac{\mathrm{d}}{\mathrm{d}t}$，方程组即为
$$\begin{cases}(\mathrm{D}-1)x+(\mathrm{D}+3)y=\mathrm{e}^{-t}-1,&①\\ (\mathrm{D}+2)x+(\mathrm{D}+1)y=\mathrm{e}^{2t}+t.&②\end{cases}$$
则有
$$\begin{vmatrix}\mathrm{D}-1&\mathrm{D}+3\\ \mathrm{D}+2&\mathrm{D}+1\end{vmatrix}x=\begin{vmatrix}\mathrm{e}^{-t}-1&\mathrm{D}+3\\ \mathrm{e}^{2t}+t&\mathrm{D}+1\end{vmatrix},$$
即
$$(5\mathrm{D}+7)x=5\mathrm{e}^{2t}+3t+2.$$
亦即
$$\mathrm{D}x+\frac75x=\mathrm{e}^{2t}+\frac35t+\frac25.$$
由一阶线性方程的通解公式，得
$$x=\mathrm{e}^{-\frac75t}\left[\int\left(\mathrm{e}^{2t}+\frac35t+\frac25\right)\mathrm{e}^{\frac75t}\mathrm{d}t+C\right]$$
$$=C\mathrm{e}^{-\frac75t}+\frac5{17}\mathrm{e}^{2t}+\frac37t-\frac1{49}.$$
代入初值条件 $t=0,x=\dfrac{48}{49}$，得 $C=\dfrac{12}{17}$. 于是
$$x=\frac{12}{17}\mathrm{e}^{-\frac75t}+\frac5{17}\mathrm{e}^{2t}+\frac37t-\frac1{49}.$$
由①$-$②得
$$y=\frac32x+\frac12(\mathrm{e}^{-t}-\mathrm{e}^{2t}-t-1)$$
$$=\frac{18}{17}\mathrm{e}^{-\frac75t}-\frac1{17}\mathrm{e}^{2t}+\frac12\mathrm{e}^{-t}+\frac17t-\frac{26}{49}.$$`,
      exp: String.raw`由方程组消元导出一个高阶常系数方程，或写成矩阵形式求特征值与特征向量，再求通解或特解。`,
      rubric: []
    }
  ]
};
