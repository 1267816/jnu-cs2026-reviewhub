/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch6-2',
  name: '习题6-3 定积分在物理学上的应用',
  questions: [
    {
      id: 'o-ch6-2-q1',
      src: 'ch6-2-q1',
      point: ['第6章 定积分的应用', '定积分的物理应用'],
      type: 'fill',
      score: 2,
      q: String.raw`弹簧在拉伸过程中需要的力 $F=ks$（$k$ 为比例常数），将弹簧由原长拉伸 $6\ \mathrm{cm}$ 所作的功为______$\ \mathrm{J}$。`,
      ans: String.raw`$0.18k$`,
      exp: String.raw`取位移（或深度）微元，写微元功 $\mathrm{d}W=F(s)\mathrm{d}s$，积分并代入已知量。`,
      rubric: []
    }
  ]
};
