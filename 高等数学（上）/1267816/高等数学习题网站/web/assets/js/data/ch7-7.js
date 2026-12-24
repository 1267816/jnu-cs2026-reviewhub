/* 高等数学第7章 习题7-7 常系数齐次线性微分方程。（5题）。 */
export default {
  id: 'ch7-7',
  name: '习题7-7 常系数齐次线性微分方程',
  questions: [
    {
      id: 'ch7-7-q1',
      point: ['第7章 微分方程', '常系数齐次线性微分方程的通解与特解'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列微分方程的通解：
(1) $y''+y'-2y=0$；　　　　(2) $y''-4y'=0$；
(3) $y''+y=0$；　　　　　　(4) $y''+6y'+13y=0$；
(5) $4\dfrac{\mathrm{d}^2x}{\mathrm{d}t^2}-20\dfrac{\mathrm{d}x}{\mathrm{d}t}+25x=0$；　　　　(6) $y''-4y'+5y=0$；
(7) $y^{(4)}-y=0$；　　　　(8) $y^{(4)}+2y''+y=0$；
(9) $y^{(4)}-2y'''+y''=0$；　　　　(10) $y^{(4)}+5y''-36y=0$.`,
      ans: String.raw`(1) $y=C_1\mathrm{e}^x+C_2\mathrm{e}^{-2x}$；　(2) $y=C_1+C_2\mathrm{e}^{4x}$；
(3) $y=C_1\cos x+C_2\sin x$；　(4) $y=\mathrm{e}^{-3x}(C_1\cos 2x+C_2\sin 2x)$；
(5) $x=(C_1+C_2x)\mathrm{e}^{\frac x2}$；　(6) $y=\mathrm{e}^{2x}(C_1\cos x+C_2\sin x)$；
(7) $y=C_1\mathrm{e}^x+C_2\mathrm{e}^{2x}+C_3\cos x+C_4\sin x$；
(8) $y=(C_1+C_2x)\cos x+(C_3+C_4x)\sin x$；
(9) $y=C_1+C_2x+(C_3+C_4x)\mathrm{e}^x$；
(10) $y=C_1\mathrm{e}^{2x}+C_2\mathrm{e}^{-2x}+C_3\cos 3x+C_4\sin 3x$.`,
      exp: String.raw`写特征方程，按特征根（相异实根、重根、共轭复根）写通解，再代初值定常数。`,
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
      id: 'ch7-7-q2',
      point: ['第7章 微分方程', '常系数齐次线性微分方程的通解与特解'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列微分方程满足所给初值条件的特解：
(1) $y''-4y'+3y=0,\ y|_{x=0}=6,\ y'|_{x=0}=10$；
(2) $4y''+4y'+y=0,\ y|_{x=0}=2,\ y'|_{x=0}=0$；
(3) $y''-3y'-4y=0,\ y|_{x=0}=0,\ y'|_{x=0}=-5$；
(4) $y''+4y'+29y=0,\ y|_{x=0}=0,\ y'|_{x=0}=15$；
(5) $y''+25y=0,\ y|_{x=0}=2,\ y'|_{x=0}=5$；
(6) $y''-4y'+13y=0,\ y|_{x=0}=0,\ y'|_{x=0}=3$.`,
      ans: String.raw`(1) $y=4\mathrm{e}^x+2\mathrm{e}^{3x}$；　(2) $y=(2+x)\mathrm{e}^{-\frac x2}$；　(3) $y=\mathrm{e}^{-x}-\mathrm{e}^{4x}$；
(4) $y=3\mathrm{e}^{-2x}\sin 5x$；　(5) $y=2\cos 5x+\sin 5x$；　(6) $y=\mathrm{e}^{2x}\sin 3x$.`,
      exp: String.raw`写特征方程，按特征根（相异实根、重根、共轭复根）写通解，再代初值定常数。`,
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
      id: 'ch7-7-q3',
      point: ['第7章 微分方程', '常系数齐次线性方程的应用'],
      type: 'calc',
      score: 8,
      q: String.raw`一个单位质量的质点在数轴上运动，开始时质点在原点 $O$ 处且速度为 $v_0$，在运动过程中，它受到一个力的作用，这个力的大小与质点到原点的距离成正比（比例系数 $k_1>0$）而方向与初速度一致. 又介质的阻力与速度成正比（比例系数 $k_2>0$）. 求反映这质点的运动规律的函数.`,
      ans: String.raw`$x=\dfrac{v_0}{\sqrt{k_2^2+4k_1}}\left(1-\mathrm{e}^{-\sqrt{k_2^2+4k_1}\,t}\right)\mathrm{e}^{\left(-\frac{k_2}{2}+\frac{\sqrt{k_2^2+4k_1}}{2}\right)t}$.`,
      exp: String.raw`由受力分析或电路定律列方程，写特征方程求通解，用初值定常数；注意固有频率与周期关系。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch7-7-q4',
      point: ['第7章 微分方程', '常系数齐次线性方程的应用'],
      type: 'calc',
      score: 8,
      q: String.raw`在图7-13所示的电路中先将开关 $S$ 拨向 $A$，达到稳定状态后再将开关 $S$ 拨向 $B$，求电压 $u_c(t)$ 及电流 $i(t)$. 已知 $E=20\ \mathrm{V}, C=0.5\times10^{-6}\ \mathrm{F}, L=0.1\ \mathrm{H}, R=2\,000\ \Omega$.`,
      ans: String.raw`$u_c(t)=\dfrac{10}{9}\left(19\mathrm{e}^{-10^3t}-\mathrm{e}^{-1.9\times10^4t}\right)$ V；　$i(t)=\dfrac{19}{18}\times10^{-2}\left(-\mathrm{e}^{-10^3t}+\mathrm{e}^{-1.9\times10^4t}\right)$ A.`,
      exp: String.raw`由受力分析或电路定律列方程，写特征方程求通解，用初值定常数；注意固有频率与周期关系。`,
      fig: 'assets/img/fig7-13.png',
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch7-7-q5',
      point: ['第7章 微分方程', '常系数齐次线性方程的应用'],
      type: 'calc',
      score: 8,
      q: String.raw`设圆柱形浮筒的底面直径为 $0.5\ \mathrm{m}$，将它铅直放在水中，当稍向下压后突然放开，浮筒在水中上下振动的周期为 $2\ \mathrm{s}$，求浮筒的质量.`,
      ans: String.raw`设浮筒质量为 $m$，底面积 $S=\pi\left(\dfrac{0.5}{2}\right)^2=\dfrac{\pi}{16}\ \mathrm{m}^2$，水的密度 $\rho=1000\ \mathrm{kg/m^3}$，$g=9.8\ \mathrm{m/s^2}$.
浮筒静止时重力与浮力平衡；设稍向下压后偏离平衡位置的位移为 $x$（向下为正），则浮筒所受合力为
$$F=mg-\rho gS(h+x)=-\rho gSx,$$
故浮筒作简谐振动，角频率 $\omega=\sqrt{\dfrac{\rho gS}{m}}$，周期 $T=\dfrac{2\pi}{\omega}=2\pi\sqrt{\dfrac{m}{\rho gS}}$.
由 $T=2\ \mathrm{s}$ 得
$$m=\dfrac{\rho gST^2}{4\pi^2}=\dfrac{1000\times9.8\times\frac{\pi}{16}\times4}{4\pi^2}=\dfrac{1000\times9.8}{16\pi}\approx195\ (\mathrm{kg}).$$
即浮筒的质量约为 $195\ \mathrm{kg}$.`,
      exp: String.raw`由受力分析或电路定律列方程，写特征方程求通解，用初值定常数；注意固有频率与周期关系。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    }
  ]
};
