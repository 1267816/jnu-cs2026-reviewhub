/* 高等数学第6章 习题6-3 定积分在物理学上的应用。（12题）。 */
export default {
  id: 'ch6-2',
  name: '习题6-3 定积分在物理学上的应用',
  questions: [
    {
      id: 'ch6-2-q1',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'calc',
      score: 8,
      q: String.raw`由实验知道，弹簧在拉伸过程中，需要的力 $F$（单位：$\mathrm{N}$）与伸长量 $s$（单位：$\mathrm{cm}$）成正比，即
$$F=ks$$
（$k$ 是比例常数）. 如果把弹簧由原长拉伸 $6\ \mathrm{cm}$，计算所作的功.`,
      ans: String.raw`$W=\displaystyle\int_0^6ks\mathrm{d}s=18k\ (\mathrm{N\cdot cm})=0.18k\ (\mathrm{J})$.`,
      exp: String.raw`取位移（或深度）微元，写微元功 $\mathrm{d}W=F(s)\mathrm{d}s$，积分并代入已知量。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch6-2-q2',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'calc',
      score: 8,
      q: String.raw`直径为 $20\ \mathrm{cm}$、高为 $80\ \mathrm{cm}$ 的圆筒内充满压强为 $10\ \mathrm{N/cm^2}$ 的蒸汽. 设温度保持不变，要使蒸汽体积缩小一半，问需要作多少功？`,
      ans: String.raw`由条件 $pV=k$ 为常数，故 $k=10\cdot100^2\cdot\pi\cdot0.1^2\cdot0.8=800\pi$. 设圆筒内高度减少 $h\ \mathrm{m}$ 时蒸汽的压强为 $p(h)\ \mathrm{N/m^2}$，则 $p(h)=\dfrac{k}{V}=\dfrac{800\pi}{(0.8-h)S}$，压力为 $P=p(h)S=\dfrac{800\pi}{0.8-h}$，因此作的功为
$$W=\int_0^{0.4}\frac{800\pi}{0.8-h}\mathrm{d}h=800\pi\left[-\ln(0.8-h)\right]_0^{0.4}=800\pi\ln2\approx1742\ (\mathrm{J}).$$`,
      exp: String.raw`取位移（或深度）微元，写微元功 $\mathrm{d}W=F(s)\mathrm{d}s$，积分并代入已知量。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch6-2-q3',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'calc',
      score: 10,
      q: String.raw`(1)证明：把质量为 $m$ 的物体从地球表面升高到 $h$ 处所作的功是
$$W=\frac{mgRh}{R+h},$$
其中 $g$ 是重力加速度，$R$ 是地球的半径；
(2)一颗人造地球卫星的质量为 $173\ \mathrm{kg}$，在高于地面 $630\ \mathrm{km}$ 处进入轨道. 问把这颗卫星从地面送到 $630\ \mathrm{km}$ 的高空处，克服地球引力要作多少功？已知 $g=9.8\ \mathrm{m/s^2}$，地球半径 $R=6\,370\ \mathrm{km}$.`,
      ans: String.raw`(1) 质量为 $m$ 的物体与地球中心相距 $x$ 时，引力为 $F=G\dfrac{mM}{x^2}$，根据条件 $mg=G\dfrac{mM}{R^2}$，因此有 $G=\dfrac{R^2g}{M}$，从而作的功为
$$W=\int_R^{R+h}\frac{mgR^2}{x^2}\mathrm{d}x=mgR^2\left(\frac1R-\frac1{R+h}\right)=\frac{mgRh}{R+h}.$$
(2) 作的功为 $W=\dfrac{mgRh}{R+h}=971973\approx9.72\times10^5\ (\mathrm{kJ})$.`,
      exp: String.raw`取位移（或深度）微元，写微元功 $\mathrm{d}W=F(s)\mathrm{d}s$，积分并代入已知量。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch6-2-q4',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'calc',
      score: 8,
      q: String.raw`一物体按规律 $x=ct^3$ 做直线运动，介质的阻力与速度的平方成正比. 计算物体由 $x=0$ 移至 $x=a$ 时，克服介质阻力所作的功.`,
      ans: String.raw`速度为 $v=\dfrac{\mathrm{d}x}{\mathrm{d}t}=3ct^2$，阻力为 $R=kv^2=9kc^2t^4$，由此得到
$$\mathrm{d}W=R\mathrm{d}x=27kc^3t^6\mathrm{d}t.$$
设当 $t=T$ 时，$x=a$，得 $T=\left(\dfrac ac\right)^{\frac13}$，故
$$W=\int_0^T27kc^3t^6\mathrm{d}t=\frac{27kc^3}{7}T^7=\frac{27}{7}kc^{\frac23}a^{\frac73}.$$`,
      exp: String.raw`取位移（或深度）微元，写微元功 $\mathrm{d}W=F(s)\mathrm{d}s$，积分并代入已知量。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch6-2-q5',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'calc',
      score: 8,
      q: String.raw`用铁锤将一铁钉击入木板，设木板对铁钉的阻力与铁钉击入木板的深度成正比，在击第一次时，将铁钉击入木板 $1\ \mathrm{cm}$. 如果铁锤每次锤击铁钉所作的功相等，问锤击第二次时，铁钉又击入木板多少？`,
      ans: String.raw`设木板对铁钉的阻力为 $R$，则铁钉击入木板的深度为 $h$ 时的阻力为
$$R=kh,$$
其中 $k$ 为常数.
铁锤击第一次时所作的功为
$$W_1=\int_0^1R\mathrm{d}h=\int_0^1kh\mathrm{d}h=\frac k2.$$
设锤击第二次时，铁钉又击入 $h_0\ \mathrm{cm}$，则锤击第二次所作的功为
$$W_2=\int_1^{1+h_0}R\mathrm{d}h=\int_1^{1+h_0}kh\mathrm{d}h=\frac k2\left[(1+h_0)^2-1\right],$$
由条件 $W_1=W_2$ 得 $h_0=\sqrt2-1$.`,
      exp: String.raw`取位移（或深度）微元，写微元功 $\mathrm{d}W=F(s)\mathrm{d}s$，积分并代入已知量。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch6-2-q6',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'calc',
      score: 8,
      q: String.raw`设一圆锥形贮水池，深 $15\ \mathrm{m}$，口径 $20\ \mathrm{m}$，盛满水，今以泵将水吸尽，问要作多少功？`,
      ans: String.raw`以高度 $h$ 为积分变量，变化范围为 $[0,15]$，对该区间内任一小区间 $[h,$
$h+\mathrm{d}h]$，体积为 $\pi\left(\dfrac{10}{15}h\right)^2\mathrm{d}h$，记 $\gamma$ 为水的密度，则作功为
$$W=\int_0^{15}\frac49\pi\gamma gh^2(15-h)\mathrm{d}h=1875\pi\gamma g$$
$$\approx5.76975\times10^7(\mathrm{J}).$$`,
      exp: String.raw`取位移（或深度）微元，写微元功 $\mathrm{d}W=F(s)\mathrm{d}s$，积分并代入已知量。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch6-2-q7',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'calc',
      score: 6,
      q: String.raw`有一闸门，它的形状和尺寸如图6-32所示，水面超过门顶 $2\ \mathrm{m}$. 求闸门上所受的水压力.`,
      ans: String.raw`设水深 $x$ m 的地方压强为 $p(x)$，则
$$p(x)=1\,000gx,$$
取 $x$ 为积分变量，则 $x$ 的变化范围为 $[2,5]$，对该区间内任一小区间 $[x,x+\mathrm{d}x]$，压力为
$$\mathrm{d}F=p(x)\mathrm{d}S=2p(x)\mathrm{d}x=2\,000gx\mathrm{d}x,$$
因此闸门上所受的水压力为
$$F=\int_2^5 2\,000gx\mathrm{d}x=1\,000g\left[x^2\right]_2^5=21\,000g\ (\mathrm{N})\approx205.8\ (\mathrm{kN}).$$`,
      exp: String.raw`取深度微元 $\mathrm{d}h$，微元压力 $\mathrm{d}P=\rho gh\cdot l(h)\mathrm{d}h$，积分求总压力。`,
      fig: 'assets/img/fig6-32.png',
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch6-2-q8',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'calc',
      score: 6,
      q: String.raw`洒水车上的水箱是一个横放的椭圆柱体，尺寸如图6-33所示. 当水箱装满水时，计算水箱的一个端面所受的压力.`,
      ans: String.raw`以侧面的椭圆长轴为 $x$ 轴，短轴为 $y$ 轴设立坐标系，则该椭圆的方程为
$$x^2+\frac{y^2}{0.75^2}=1,$$
取 $y$ 为积分变量，则 $y$ 的变化范围为 $[-0.75,0.75]$，对该区间内任一小区间 $[y,y+\mathrm{d}y]$，该小区间相应的水深为 $0.75-y$，相应面积为
$$\mathrm{d}S=2\sqrt{1-\frac{y^2}{0.75^2}}\mathrm{d}y,$$
得到该小区间相应的压力
$$\mathrm{d}F=1\,000g(0.75-y)\mathrm{d}S=2\,000g(0.75-y)\sqrt{1-\frac{y^2}{0.75^2}}\mathrm{d}y,$$
因此压力为
$$F=\int_{-0.75}^{0.75}2\,000g(0.75-y)\sqrt{1-\frac{y^2}{0.75^2}}\mathrm{d}y\approx17\,318\ (\mathrm{N})\approx17.3\ (\mathrm{kN}).$$`,
      exp: String.raw`取深度微元 $\mathrm{d}h$，微元压力 $\mathrm{d}P=\rho gh\cdot l(h)\mathrm{d}h$，积分求总压力。`,
      fig: 'assets/img/fig6-33.png',
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch6-2-q9',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'calc',
      score: 8,
      q: String.raw`有一等腰梯形闸门，它的两条底边各长 $10\ \mathrm{m}$ 和 $6\ \mathrm{m}$，高为 $20\ \mathrm{m}$. 较长的底边与水面相齐. 计算闸门的一侧所受的水压力.`,
      ans: String.raw`如图6－18建立坐标系，则过 $A,B$ 两点的直线方程为 $y=10x-50$. 取 $y$ 为积分变量，$y$ 的变化范围为 $[-20,0]$，对应小区间 $[y,y+\mathrm{d}y]$ 的面积近似值为 $2x\mathrm{d}y=\left(\dfrac{y}{5}+10\right)\mathrm{d}y$，$\gamma$ 表示水的密度，因此水压力为
$$P=\int_{-20}^0\left(\frac{y}{5}+10\right)(-y)\gamma g\mathrm{d}y=1.4373\times10^7\ (\mathrm{N})=14\,373\ (\mathrm{kN}).$$`,
      exp: String.raw`取深度微元 $\mathrm{d}h$，微元压力 $\mathrm{d}P=\rho gh\cdot l(h)\mathrm{d}h$，积分求总压力。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch6-2-q10',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'calc',
      score: 8,
      q: String.raw`一底为 $8\ \mathrm{cm}$、高为 $6\ \mathrm{cm}$ 的等腰三角形片，铅直地沉没在水中，顶在上，底在下且与水面平行，而顶离水面 $3\ \mathrm{m}$，试求它每面所受的压力.`,
      ans: String.raw`如图6－19建立坐标系，取三角形顶点为原点，取积分变量为 $x$，则 $x$ 的变化范围为 $[0,0.06]$，易知 $B$ 的坐标为 $(0.06,0.04)$，因此 $OB$ 的方程为 $y=\dfrac23x$，故对应小区间 $[x,x+\mathrm{d}x]$ 的面积近似值为
$$\mathrm{d}S=2\cdot\frac23x\cdot\mathrm{d}x=\frac43x\mathrm{d}x.$$
记 $\gamma$ 为水的密度，则在 $x$ 处的水压强为
$$p=\gamma g(x+0.03)=1\,000g(x+0.03),$$
故压力为
$$F=\int_0^{0.06}1\,000g(x+0.03)\cdot\frac43x\mathrm{d}x=0.168g\approx1.65\ (\mathrm{N}).$$`,
      exp: String.raw`取深度微元 $\mathrm{d}h$，微元压力 $\mathrm{d}P=\rho gh\cdot l(h)\mathrm{d}h$，积分求总压力。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch6-2-q11',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'calc',
      score: 8,
      q: String.raw`设有一长度为 $l$、线密度为 $\mu$ 的均匀细直棒，在与棒的一端垂直距离为 $a$ 单位处有一质量为 $m$ 的质点 $M$，试求这细棒对质点 $M$ 的引力.`,
      ans: String.raw`如图6－20设立坐标系，取 $y$ 为积分变量，则 $y$ 的变化范围为 $[0,l]$，对应小区间 $[y,y+\mathrm{d}y]$ 与质点 $M$ 的引力的大小的近似值为
$$\mathrm{d}F=G\frac{m\mu\mathrm{d}x}{r^2},$$
其中 $r=\sqrt{a^2+x^2}$，把该力分解，得到 $x$ 轴、$y$ 轴方向的分量分别为
$$\mathrm{d}F_x=-\frac{a}{r}\mathrm{d}F=-G\frac{am\mu}{(a^2+x^2)^{3/2}}\mathrm{d}x,$$
$$\mathrm{d}F_y=\frac{x}{r}\mathrm{d}F=G\frac{m\mu x}{(a^2+x^2)^{3/2}}\mathrm{d}x,$$
因此
$$F_x=\int_0^l-G\frac{am\mu}{(a^2+x^2)^{3/2}}\mathrm{d}x\xlongequal{x=a\tan t}-G\frac{m\mu}{a}\int_0^{\arctan\frac la}\cos t\mathrm{d}t=-\frac{Gm\mu l}{a\sqrt{a^2+l^2}},$$
$$F_y=\int_0^lG\frac{m\mu x}{(a^2+x^2)^{3/2}}\mathrm{d}x=\left[-G\frac{m\mu}{(a^2+x^2)^{1/2}}\right]_0^l=m\mu G\left(\frac1a-\frac{1}{\sqrt{a^2+l^2}}\right).$$`,
      exp: String.raw`取微元 $\mathrm{d}m$，由万有引力定律写微元引力，沿对称方向分解后积分，注意对称性抵消。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch6-2-q12',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'calc',
      score: 8,
      q: String.raw`设有一半径为 $R$、中心角为 $\varphi$ 的圆弧形细棒，其线密度为常数 $\mu$. 在圆心处有一质量为 $m$ 的质点 $M$. 试求这细棒对质点 $M$ 的引力.`,
      ans: String.raw`如图6－21建立坐标系，则相应小区间 $[\theta,\theta+\mathrm{d}\theta]$ 的弧长为 $R\mathrm{d}\theta$，根据对称性可知所求的铅直方向引力分量为零，水平方向的引力分量为
$$F_x=\int_{-\frac{\varphi}{2}}^{\frac{\varphi}{2}}\cos\theta\frac{Gm\mu R\mathrm{d}\theta}{R^2}=\frac{2Gm\mu}{R}\sin\frac{\varphi}{2}.$$
故所求引力的大小为 $\dfrac{2Gm\mu}{R}\sin\dfrac{\varphi}{2}$，方向为 $M$ 指向圆弧的中心.`,
      exp: String.raw`取微元 $\mathrm{d}m$，由万有引力定律写微元引力，沿对称方向分解后积分，注意对称性抵消。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    }
  ]
};
