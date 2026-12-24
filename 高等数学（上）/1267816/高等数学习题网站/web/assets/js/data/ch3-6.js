/* 高等数学第3章 习题3-6 函数图形的描绘。（5题）。 */
export default {
  id: 'ch3-6',
  name: '习题3-6 函数图形的描绘',
  questions: [
    {
      id: 'ch3-6-q1',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'calc',
      score: 6,
      q: String.raw`描绘下列函数的图形：
$y=\dfrac{1}{5}(x^4-6x^2+8x+7)$；`,
      ans: String.raw`在 $(-\infty,-2]$ 内单调减少,在 $[-2,+\infty)$ 内单调增加；在 $(-\infty,-1],[1,+\infty)$ 内是凹的,在 $[-1,1]$ 上是凸的；拐点 $\left(-1,-\dfrac{6}{5}\right),(1,2)$.`,
      exp: String.raw`求定义域、奇偶性、$f'$ 与 $f''$ 的零点、单调凹凸区间、渐近线与极值拐点，列表描图。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-6-q2',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'calc',
      score: 6,
      q: String.raw`描绘下列函数的图形：
$y=\dfrac{x}{1+x^2}$；`,
      ans: String.raw`对称于原点；在 $(-\infty,-1],[1,+\infty)$ 内单调减少,在 $[-1,1]$ 上单调增加；在 $(-\infty,-\sqrt{3}],[0,\sqrt{3}]$ 上是凸的,在 $[-\sqrt{3},0],[\sqrt{3},+\infty)$ 内是凹的；拐点
$\left(-\sqrt{3},-\dfrac{\sqrt{3}}{4}\right),(0,0),\left(\sqrt{3},\dfrac{\sqrt{3}}{4}\right)$；水平渐近线 $y=0$.`,
      exp: String.raw`求定义域、奇偶性、$f'$ 与 $f''$ 的零点、单调凹凸区间、渐近线与极值拐点，列表描图。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-6-q3',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'calc',
      score: 6,
      q: String.raw`描绘下列函数的图形：
$y=\mathrm{e}^{-(x-1)^2}$；`,
      ans: String.raw`在 $(-\infty,1]$ 内单调增加,在 $[1,+\infty)$ 内单调减少；在 $\left(-\infty,1-\dfrac{\sqrt{2}}{2}\right]$，
$\left[1+\dfrac{\sqrt{2}}{2},+\infty\right)$ 内是凹的,在 $\left[1-\dfrac{\sqrt{2}}{2},1+\dfrac{\sqrt{2}}{2}\right]$ 上是凸的；拐点 $\left(1-\dfrac{\sqrt{2}}{2},\dfrac{1}{\sqrt{\mathrm{e}}}\right),\left(1+\dfrac{\sqrt{2}}{2},\right.$
$\left.\dfrac{1}{\sqrt{\mathrm{e}}}\right)$；水平渐近线 $y=0$.`,
      exp: String.raw`求定义域、奇偶性、$f'$ 与 $f''$ 的零点、单调凹凸区间、渐近线与极值拐点，列表描图。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-6-q4',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'calc',
      score: 6,
      q: String.raw`描绘下列函数的图形：
$y=x^2+\dfrac{1}{x}$；`,
      ans: String.raw`在 $(-\infty,0),\left(0,\dfrac{\sqrt[3]{4}}{2}\right]$ 内单调减少,在 $\left[\dfrac{\sqrt[3]{4}}{2},+\infty\right)$ 内单调增加；在 $(-\infty,-1]$,
$(0,+\infty)$ 内是凹的,在 $[-1,0)$ 内是凸的；拐点 $(-1,0)$；铅直渐近线 $x=0$.`,
      exp: String.raw`求定义域、奇偶性、$f'$ 与 $f''$ 的零点、单调凹凸区间、渐近线与极值拐点，列表描图。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch3-6-q5',
      point: ['第3章 微分中值定理与导数的应用', '函数图形与曲率'],
      type: 'calc',
      score: 6,
      q: String.raw`描绘下列函数的图形：
$y=\dfrac{\cos x}{\cos 2x}$.`,
      ans: String.raw`定义域为 $x\neq\left(\dfrac{k}{2}+\dfrac{1}{4}\right)\pi\ (k\in\mathbf{Z})$；周期为 $2\pi$；图形对称于 $y$ 轴；在 $[0,\pi]$
部分：在 $\left[0,\dfrac{\pi}{4}\right),\left(\dfrac{\pi}{4},\dfrac{3\pi}{4}\right),\left(\dfrac{3\pi}{4},\pi\right]$ 内单调增加；在 $\left[0,\dfrac{\pi}{4}\right)$ 内是凹的,在
$\left(\dfrac{\pi}{4},\dfrac{\pi}{2}\right]$ 内是凸的,在 $\left[\dfrac{\pi}{2},\dfrac{3\pi}{4}\right)$ 内是凹的,在 $\left(\dfrac{3\pi}{4},\pi\right]$ 内是凸的；拐点 $\left(\dfrac{\pi}{2},0\right)$；铅直
渐近线 $x=\dfrac{\pi}{4},x=\dfrac{3\pi}{4}$.`,
      exp: String.raw`求定义域、奇偶性、$f'$ 与 $f''$ 的零点、单调凹凸区间、渐近线与极值拐点，列表描图。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    }
  ]
};
