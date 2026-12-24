/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch5-4',
  name: '习题5-4 反常积分',
  questions: [
    {
      id: 'o-ch5-4-q2',
      src: 'ch5-4-q2',
      point: ['第5章 定积分', '反常积分'],
      type: 'choice',
      score: 2,
      q: String.raw`反常积分 $\displaystyle\int_2^{+\infty}\frac{\mathrm{d}x}{x(\ln x)^k}$ 收敛的充要条件是______。`,
      opts: [String.raw`$k>1$`, String.raw`$-29$`, String.raw`$\dfrac{1}{2}$`, String.raw`$\dfrac{3}{4}$`],
      ans: 'A',
      exp: String.raw`令 $u=\ln x$，化为 $\displaystyle\int_{\ln 2}^{+\infty}\frac{\mathrm{d}u}{u^k}$，由 $p$ 积分判敛得 $k>1$。`,
      rubric: []
    },
    {
      id: 'o-ch5-4-q4',
      src: 'ch5-4-q4',
      point: ['第5章 定积分', '反常积分'],
      type: 'choice',
      score: 2,
      q: String.raw`计算反常积分 $\displaystyle\int_0^1\ln x\mathrm{d}x=$______。`,
      opts: [String.raw`$12$`, String.raw`$-1$`, String.raw`$17$`, String.raw`$20$`],
      ans: 'B',
      exp: String.raw`找出瑕点，写成极限形式，用换元或分部积分后求极限。`,
      rubric: []
    }
  ]
};
