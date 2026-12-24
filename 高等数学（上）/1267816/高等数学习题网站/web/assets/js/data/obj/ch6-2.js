/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch6-2',
  name: '习题6-3 定积分在物理学上的应用',
  questions: [
    {
      id: 'o-ch6-2-q1',
      src: 'ch6-2-q1',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'choice',
      score: 2,
      q: String.raw`弹簧在拉伸过程中需要的力 $F=ks$（$k$ 为比例常数），将弹簧由原长拉伸 $6\ \mathrm{cm}$ 所作的功为______$\ \mathrm{J}$。`,
      opts: [String.raw`$(2,4)$`, String.raw`$2\pi^2$`, String.raw`$0.18k$`, String.raw`$\dfrac{v_0}{g}$`],
      ans: 'C',
      exp: String.raw`取位移（或深度）微元，写微元功 $\mathrm{d}W=F(s)\mathrm{d}s$，积分并代入已知量。`,
      rubric: []
    },
    {
      id: 'o-ch6-2-q3-s1',
      src: 'ch6-2-q3',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`证明：把质量为 $m$ 的物体从地球表面升高到 $h$ 处所作的功是
$$W=\frac{mgRh}{R+h},$$
其中 $g$ 是重力加速度，$R$ 是地球的半径
______`,
      ans: String.raw`质量为 $m$ 的物体与地球中心相距 $x$ 时，引力为 $F=G\dfrac{mM}{x^2}$，根据条件 $mg=G\dfrac{mM}{R^2}$，因此有 $G=\dfrac{R^2g}{M}$，从而作的功为
$$W=\int_R^{R+h}\frac{mgR^2}{x^2}\mathrm{d}x=mgR^2\left(\frac1R-\frac1{R+h}\right)=\frac{mgRh}{R+h}.$$`,
      exp: String.raw`取位移（或深度）微元，写微元功 $\mathrm{d}W=F(s)\mathrm{d}s$，积分并代入已知量。`,
      rubric: []
    },
    {
      id: 'o-ch6-2-q3-s2',
      src: 'ch6-2-q3',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`一颗人造地球卫星的质量为 $173\ \mathrm{kg}$，在高于地面 $630\ \mathrm{km}$ 处进入轨道. 问把这颗卫星从地面送到 $630\ \mathrm{km}$ 的高空处，克服地球引力要作多少功？已知 $g=9.8\ \mathrm{m/s^2}$，地球半径 $R=6\,370\ \mathrm{km}$.
______`,
      ans: String.raw`作的功为 $W=\dfrac{mgRh}{R+h}=971973\approx9.72\times10^5\ (\mathrm{kJ})$.`,
      exp: String.raw`取位移（或深度）微元，写微元功 $\mathrm{d}W=F(s)\mathrm{d}s$，积分并代入已知量。`,
      rubric: []
    }
  ]
};
