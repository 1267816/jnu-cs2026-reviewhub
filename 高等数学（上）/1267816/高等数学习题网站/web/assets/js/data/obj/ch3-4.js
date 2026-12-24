/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch3-4',
  name: '习题3-4 函数的单调性与曲线的凹凸性',
  questions: [
    {
      id: 'o-ch3-4-q1',
      src: 'ch3-4-q1',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 2,
      q: String.raw`函数 $f(x)=\arctan x-x$ 在 $(-\infty,+\infty)$ 内的单调性是（　）。`,
      opts: [String.raw`单调增加`, String.raw`单调减少`, String.raw`先增后减`, String.raw`先减后增`],
      ans: 'B',
      exp: String.raw`求导，解 $f'(x)>0$ 与 $f'(x)<0$ 得单调区间。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q2',
      src: 'ch3-4-q2',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'choice',
      score: 2,
      q: String.raw`函数 $f(x)=x+\cos x$ 在 $(-\infty,+\infty)$ 内的单调性是（　）。`,
      opts: [String.raw`单调增加`, String.raw`单调减少`, String.raw`先增后减`, String.raw`先减后增`],
      ans: 'A',
      exp: String.raw`求导，解 $f'(x)>0$ 与 $f'(x)<0$ 得单调区间。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q7',
      src: 'ch3-4-q7',
      point: ['第3章 微分中值定理与导数的应用', '单调性、极值与最值'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：单调函数的导函数必为单调函数。`,
      ans: false,
      exp: String.raw`求导说明 $f'(x)=1+\cos x\ge0$ 但 $f'(x)$ 不单调，由此否定。`,
      rubric: []
    },
    {
      id: 'o-ch3-4-q16',
      src: 'ch3-4-q16',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若 $f(x)$ 在 $x_0$ 某邻域内三阶连续可导，$f''(x_0)=0$ 且 $f'''(x_0)\ne0$，则 $(x_0,f(x_0))$ 是曲线的拐点。`,
      ans: true,
      exp: String.raw`由 $f''(x_0)=0$、$f'''(x_0)\ne0$ 知 $f''$ 在 $x_0$ 两侧变号，故为拐点。`,
      rubric: []
    }
  ]
};
