/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch1-2',
  name: '补充题 1.1–1.6',
  questions: [
    {
      id: 'o-ch1-2-q1',
      src: 'ch1-2-q1',
      point: ['第1章 行列式', '行列式计算'],
      type: 'choice',
      score: 2,
      q: String.raw`计算行列式 $\begin{vmatrix}1823&823&23&3\\1549&549&49&9\\1667&667&67&7\\1986&986&86&6\end{vmatrix}=$______。`,
      opts: [String.raw`$x=y=z=0$`, String.raw`$a^2b^2$`, String.raw`$10^{16}$`, String.raw`$-4\times10^{7}$`],
      ans: 'D',
      exp: String.raw`先观察相邻两列之差是否为常数向量，提出公因子后降为三阶行列式。`,
      rubric: []
    },
    {
      id: 'o-ch1-2-q2',
      src: 'ch1-2-q2',
      point: ['第1章 行列式', '行列式计算'],
      type: 'choice',
      score: 2,
      q: String.raw`计算四阶行列式 $\begin{vmatrix}1+a&1&1&1\\1&1-a&1&1\\1&1&1+b&1\\1&1&1&1-b\end{vmatrix}=$______。`,
      opts: [String.raw`$a^2b^2$`, String.raw`$-4\times10^{7}$`, String.raw`$10^{16}$`, String.raw`$x=y=z=0$`],
      ans: 'A',
      exp: String.raw`用列差分离出因子 $a$ 与 $b$，再把矩阵化为容易展开的稀疏形式。`,
      rubric: []
    },
    {
      id: 'o-ch1-2-q3',
      src: 'ch1-2-q3',
      point: ['第1章 行列式', '行列式计算'],
      type: 'choice',
      score: 2,
      q: String.raw`满足方程 $\begin{vmatrix}1&x&y&z\\x&1&0&0\\y&0&1&0\\z&0&0&1\end{vmatrix}=1$ 的实数解为______。`,
      opts: [String.raw`$-4\times10^{7}$`, String.raw`$x=y=z=0$`, String.raw`$a^2b^2$`, String.raw`$10^{16}$`],
      ans: 'B',
      exp: String.raw`按含未知量最多的第 $1$ 行展开，其余三个代数余子式都只有一个非零元。`,
      rubric: []
    }
  ]
};
