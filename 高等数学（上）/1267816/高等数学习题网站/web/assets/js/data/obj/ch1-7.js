/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch1-7',
  name: '习题 1-7 无穷小的比较',
  questions: [
    {
      id: 'o-ch1-7-q1',
      src: 'ch1-7-q1',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'choice',
      score: 2,
      q: String.raw`当 $x\to0$ 时，$2x-x^2$ 与 $x^2-x^3$ 相比，哪一个是高阶无穷小？`,
      opts: [String.raw`$2x-x^2$`, String.raw`$x^2-x^3$`, String.raw`两者同阶但非等价`, String.raw`两者等价`],
      ans: 'B',
      exp: String.raw`求两者之比的极限，极限为 $0$ 则分子是分母的高阶无穷小。`,
      rubric: []
    },
    {
      id: 'o-ch1-7-q2',
      src: 'ch1-7-q2',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'choice',
      score: 3,
      q: String.raw`当 $x\to0$ 时，$(1-\cos x)^2$ 与 $\sin^2x$ 相比（　）。`,
      opts: [String.raw`前者是比后者高阶的无穷小`, String.raw`后者是比前者高阶的无穷小`, String.raw`两者同阶但不等价`, String.raw`两者等价`],
      ans: 'A',
      exp: String.raw`用等价无穷小代换 $\dfrac{1-\cos x}{x^2/2}\to1$ 与 $\dfrac{\sin x}{x}\to1$，再求比值极限。`,
      rubric: []
    },
    {
      id: 'o-ch1-7-q3',
      src: 'ch1-7-q3',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'choice',
      score: 2,
      q: String.raw`当 $x\to1$ 时，$1-x$ 与 $1-x^3$ 的关系是（　）。`,
      opts: [String.raw`同阶且等价`, String.raw`同阶但不等价`, String.raw`等价但不同阶`, String.raw`既不同阶也不等价`],
      ans: 'B',
      exp: String.raw`同阶看比值极限是否为非零常数，等价看比值极限是否为 $1$；先因式分解再约分。`,
      rubric: []
    }
  ]
};
