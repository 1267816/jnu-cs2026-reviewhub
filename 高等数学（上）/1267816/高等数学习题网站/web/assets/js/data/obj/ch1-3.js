/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch1-3',
  name: '习题 1-3 函数的极限',
  questions: [
    {
      id: 'o-ch1-3-q4',
      src: 'ch1-3-q4',
      point: ['第1章 函数与极限', '极限运算与重要极限'],
      type: 'choice',
      score: 3,
      q: String.raw`关于 $f(x)=\dfrac{x}{x}$ 与 $\varphi(x)=\dfrac{|x|}{x}$ 当 $x\to0$ 时的极限，正确的是（　）。`,
      opts: [String.raw`两者的极限都存在且相等`, String.raw`$\lim\limits_{x\to0}f(x)=1$，$\lim\limits_{x\to0}\varphi(x)$ 不存在`, String.raw`$\lim\limits_{x\to0}\varphi(x)=1$，$\lim\limits_{x\to0}f(x)$ 不存在`, String.raw`两者的极限都不存在`],
      ans: 'B',
      exp: String.raw`先去绝对值，再分别求左右极限；左右极限相等则极限存在且等于该值。`,
      rubric: []
    },
    {
      id: 'o-ch1-3-q7',
      src: 'ch1-3-q7',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'fill',
      score: 2,
      q: String.raw`当 $x\to2$ 时 $y=x^2\to4$，取 $\delta=$______，可使当 $|x-2|<\delta$ 时 $|y-4|<0.001$。`,
      ans: String.raw`$0.0002$`,
      exp: String.raw`先限定 $|x-2|<1$ 把 $|x+2|$ 放大成 $5$，再解 $5|x-2|<0.001$。`,
      rubric: []
    },
    {
      id: 'o-ch1-3-q8',
      src: 'ch1-3-q8',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'fill',
      score: 2,
      q: String.raw`当 $x\to\infty$ 时 $y=\dfrac{x^2-1}{x^2+3}\to1$，取 $X=$______，可使当 $|x|>X$ 时 $|y-1|<0.01$。`,
      ans: String.raw`$20$`,
      exp: String.raw`把分式差化简后放大为 $\dfrac{4}{x^2}$，再解不等式。`,
      rubric: []
    }
  ]
};
