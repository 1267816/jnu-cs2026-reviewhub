/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch1-9',
  name: '习题 1-9 连续函数的运算与初等函数的连续性',
  questions: [
    {
      id: 'o-ch1-9-q1',
      src: 'ch1-9-q1',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'fill',
      score: 2,
      q: String.raw`设 $f(x)=\dfrac{x^3+3x^2-x-3}{x^2+x-6}$，则 $\lim\limits_{x\to0}f(x)=$______。`,
      ans: String.raw`$\dfrac{1}{2}$`,
      exp: String.raw`初等函数在定义区间内连续，间断点就是分母为零的点；求极限前先约去公因式 $(x+3)$。`,
      rubric: []
    },
    {
      id: 'o-ch1-9-q6',
      src: 'ch1-9-q6',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'fill',
      score: 2,
      q: String.raw`设 $f(x)=\begin{cases}e^x,&x<0,\\a+x,&x\ge0.\end{cases}$ 若 $f(x)$ 在 $(-\infty,+\infty)$ 内连续，则 $a=$______。`,
      ans: String.raw`$1$`,
      exp: String.raw`分段点处连续 $\iff$ 左极限 $=$ 右极限 $=$ 函数值。`,
      rubric: []
    }
  ]
};
