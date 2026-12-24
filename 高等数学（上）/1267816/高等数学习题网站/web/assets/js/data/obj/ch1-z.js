/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch1-z',
  name: '总习题一',
  questions: [
    {
      id: 'o-ch1-z-q1',
      src: 'ch1-z-q1',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'choice',
      score: 2,
      q: String.raw`数列 $\{x_n\}$ 有界是数列 $\{x_n\}$ 收敛的（　）。`,
      opts: [String.raw`充分而不必要条件`, String.raw`必要而不充分条件`, String.raw`充分必要条件`, String.raw`既不充分也不必要条件`],
      ans: 'B',
      exp: String.raw`判断“$A$ 是 $B$ 的什么条件”：$B\Rightarrow A$ 则 $A$ 必要，$A\Rightarrow B$ 则 $A$ 充分。收敛 $\Rightarrow$ 有界，反之不成立；极限存在 $\Rightarrow$ 局部有界，反之不成立；无穷大 $\Rightarrow$ 局部无界，反之不成立。`,
      rubric: []
    },
    {
      id: 'o-ch1-z-q3a',
      src: 'ch1-z-q3a',
      point: ['第1章 函数与极限', '函数极限与无穷小'],
      type: 'choice',
      score: 4,
      q: String.raw`设 $f(x)=2^x+3^x-2$，则当 $x\to0$ 时，有（　）。`,
      opts: [
        String.raw`$f(x)$ 与 $x$ 是等价无穷小`,
        String.raw`$f(x)$ 与 $x$ 同阶但非等价无穷小`,
        String.raw`$f(x)$ 是比 $x$ 高阶的无穷小`,
        String.raw`$f(x)$ 是比 $x$ 低阶的无穷小`
      ],
      ans: 'B',
      exp: String.raw`$\lim\limits_{x\to0}\dfrac{2^x+3^x-2}{x}=\lim\limits_{x\to0}\dfrac{2^x-1}{x}+\lim\limits_{x\to0}\dfrac{3^x-1}{x}=\ln2+\ln3=\ln6\ne1$，是非零常数，所以同阶但非等价。`,
      rubric: [
        {text: '选出正确选项得4分，错选、多选、不选不得分', score: 4}
      ]
    },
    {
      id: 'o-ch1-z-q3b',
      src: 'ch1-z-q3b',
      point: ['第1章 函数与极限', '连续与间断'],
      type: 'choice',
      score: 4,
      q: String.raw`设 $f(x)=\dfrac{e^{\frac{1}{x}}-1}{e^{\frac{1}{x}}+1}$，则 $x=0$ 是 $f(x)$ 的（　）。`,
      opts: [
        '可去间断点',
        '跳跃间断点',
        '第二类间断点',
        '连续点'
      ],
      ans: 'B',
      exp: String.raw`$x\to0^+$ 时 $e^{\frac{1}{x}}\to+\infty$，$f(x)\to1$；$x\to0^-$ 时 $e^{\frac{1}{x}}\to0$，$f(x)\to-1$。左右极限存在但不相等，是跳跃间断点。`,
      rubric: [
        {text: '选出正确选项得4分，错选、多选、不选不得分', score: 4}
      ]
    }
  ]
};
