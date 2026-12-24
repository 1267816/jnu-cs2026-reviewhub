/* 高等数学第4章 习题4-3 分部积分法。（24题）。 */
export default {
  id: 'ch4-3',
  name: '习题4-3 分部积分法',
  questions: [
    {
      id: 'ch4-3-q1',
      point: ['第4章 不定积分', '分部积分（幂函数与三角函数）'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int x\sin x\mathrm{d}x$.`,
      ans: String.raw`$-x\cos x+\sin x+C$.`,
      exp: String.raw`取 $u=x$、$\mathrm{d}v=\sin x\,\mathrm{d}x$，分部积分一次后再积。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-3-q2',
      point: ['第4章 不定积分', '分部积分（对数函数）'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int\ln x\mathrm{d}x$.`,
      ans: String.raw`$x(\ln x-1)+C$.`,
      exp: String.raw`取 $u=\ln x$、$\mathrm{d}v=\mathrm{d}x$，分部积分后化为有理函数积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-3-q3',
      point: ['第4章 不定积分', '分部积分（反三角函数）'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int\arcsin x\mathrm{d}x$.`,
      ans: String.raw`$x\arcsin x+\sqrt{1-x^2}+C$.`,
      exp: String.raw`取 $u=\arcsin x$、$\mathrm{d}v=\mathrm{d}x$，分部积分消去反三角。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-3-q4',
      point: ['第4章 不定积分', '分部积分（幂函数与指数函数）'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int x\mathrm{e}^{-x}\mathrm{d}x$.`,
      ans: String.raw`$-\mathrm{e}^{-x}(x+1)+C$.`,
      exp: String.raw`取 $u=x$、$\mathrm{d}v=e^{-x}\mathrm{d}x$，分部积分一次。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-3-q5',
      point: ['第4章 不定积分', '分部积分（幂函数与对数函数）'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int x^2\ln x\mathrm{d}x$.`,
      ans: String.raw`$\dfrac{1}{3}x^3\ln x-\dfrac{1}{9}x^3+C$.`,
      exp: String.raw`取 $u=\ln x$、$\mathrm{d}v=x^2\mathrm{d}x$，分部积分降幂。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-3-q6',
      point: ['第4章 不定积分', '分部积分（指数函数与三角函数）'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\mathrm{e}^{-x}\cos x\mathrm{d}x$.`,
      ans: String.raw`$\dfrac{\mathrm{e}^{-x}}{2}(\sin x-\cos x)+C$.`,
      exp: String.raw`取 $u$ 为指数或三角函数，分部两次后移项解出积分；注意符号与系数。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-3-q7',
      point: ['第4章 不定积分', '分部积分（指数函数与三角函数）'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\mathrm{e}^{-2x}\sin\frac{x}{2}\mathrm{d}x$.`,
      ans: String.raw`$-\dfrac{2}{17}\mathrm{e}^{-2x}\left(\cos\dfrac{x}{2}+4\sin\dfrac{x}{2}\right)+C$.`,
      exp: String.raw`取 $u$ 为指数或三角函数，分部两次后移项解出积分；注意符号与系数。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-3-q8',
      point: ['第4章 不定积分', '分部积分（幂函数与三角函数）'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int x\cos\frac{x}{2}\mathrm{d}x$.`,
      ans: String.raw`$2x\sin\dfrac{x}{2}+4\cos\dfrac{x}{2}+C$.`,
      exp: String.raw`取 $u=x$、$\mathrm{d}v=\cos\dfrac{x}{2}\mathrm{d}x$，分部积分一次。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-3-q9',
      point: ['第4章 不定积分', '分部积分（幂函数与反三角函数）'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int x^2\arctan x\mathrm{d}x$.`,
      ans: String.raw`$\dfrac{1}{3}x^3\arctan x-\dfrac{1}{6}x^2+\dfrac{1}{6}\ln(1+x^2)+C$.`,
      exp: String.raw`取 $u=\arctan x$、$\mathrm{d}v=x^2\mathrm{d}x$，分部积分后化为有理函数积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-3-q10',
      point: ['第4章 不定积分', '分部积分（先恒等变形）'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int x\tan^2 x\mathrm{d}x$.`,
      ans: String.raw`$-\dfrac{1}{2}x^2+x\tan x+\ln|\cos x|+C$.`,
      exp: String.raw`先用 $\tan^2x=\sec^2x-1$ 拆项，再对 $x\sec^2x$ 分部积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-3-q11',
      point: ['第4章 不定积分', '分部积分（幂函数与三角函数）'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int x^2\cos x\mathrm{d}x$.`,
      ans: String.raw`$x^2\sin x+2x\cos x-2\sin x+C$.`,
      exp: String.raw`取 $u=x^2$、$\mathrm{d}v=\cos x\,\mathrm{d}x$，分部两次降幂。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-3-q12',
      point: ['第4章 不定积分', '分部积分（幂函数与指数函数）'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int t\mathrm{e}^{-2t}\mathrm{d}t$.`,
      ans: String.raw`$-\dfrac{\mathrm{e}^{-2t}}{2}\left(t+\dfrac{1}{2}\right)+C$.`,
      exp: String.raw`取 $u=t$、$\mathrm{d}v=e^{-2t}\mathrm{d}t$，分部积分一次。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-3-q13',
      point: ['第4章 不定积分', '分部积分（对数函数）'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int\ln^2 x\mathrm{d}x$.`,
      ans: String.raw`$x\ln^2x-2x\ln x+2x+C$.`,
      exp: String.raw`取 $u=\ln^2x$、$\mathrm{d}v=\mathrm{d}x$，分部后化为 $\int\ln x\,\mathrm{d}x$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-3-q14',
      point: ['第4章 不定积分', '分部积分（先积化和差）'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int x\sin x\cos x\mathrm{d}x$.`,
      ans: String.raw`$-\dfrac{1}{4}x\cos2x+\dfrac{1}{8}\sin2x+C$.`,
      exp: String.raw`先用 $\sin x\cos x=\dfrac12\sin2x$ 化简，再取 $u=x$ 分部积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-3-q15',
      point: ['第4章 不定积分', '分部积分（先降幂）'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int x^2\cos^2\frac{x}{2}\mathrm{d}x$.`,
      ans: String.raw`$\dfrac{x^3}{6}+\dfrac{1}{2}x^2\sin x+x\cos x-\sin x+C$.`,
      exp: String.raw`先用 $\cos^2\dfrac{x}{2}=\dfrac{1+\cos x}{2}$ 降幂，再取 $u=x^2$ 分部积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-3-q16',
      point: ['第4章 不定积分', '分部积分（幂函数与对数函数）'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int x\ln(x-1)\mathrm{d}x$.`,
      ans: String.raw`$\dfrac{1}{2}(x^2-1)\ln(x-1)-\dfrac{1}{4}x^2-\dfrac{1}{2}x+C$.`,
      exp: String.raw`取 $u=\ln(x-1)$、$\mathrm{d}v=x\,\mathrm{d}x$，分部积分后化为有理分式。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-3-q17',
      point: ['第4章 不定积分', '分部积分（幂函数与三角函数）'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int(x^2-1)\sin 2x\mathrm{d}x$.`,
      ans: String.raw`$-\dfrac{1}{2}\left(x^2-\dfrac{3}{2}\right)\cos2x+\dfrac{x}{2}\sin2x+C$.`,
      exp: String.raw`取 $u=x^2-1$、$\mathrm{d}v=\sin2x\,\mathrm{d}x$，分部两次降幂。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-3-q18',
      point: ['第4章 不定积分', '换元后分部积分'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\ln^3 x}{x^2}\mathrm{d}x$.`,
      ans: String.raw`$-\dfrac{1}{x}\left(\ln^3x+3\ln^2x+6\ln x+6\right)+C$.`,
      exp: String.raw`令 $t=\ln x$，化为 $\int t^3e^{-t}\mathrm{d}t$ 再分部积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-3-q19',
      point: ['第4章 不定积分', '换元后分部积分'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\mathrm{e}^{\sqrt{x}}\mathrm{d}x$.`,
      ans: String.raw`$3\mathrm{e}^{\sqrt[3]{x}}\left(\sqrt[3]{x^2}-2\sqrt[3]{x}+2\right)+C$.`,
      exp: String.raw`令 $t=\sqrt{x}$，$x=t^2$，化为 $\int2te^t\mathrm{d}t$ 后分部积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-3-q20',
      point: ['第4章 不定积分', '换元后分部积分（积分回代）'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int\cos\ln x\mathrm{d}x$.`,
      ans: String.raw`$\dfrac{x}{2}(\cos\ln x+\sin\ln x)+C$.`,
      exp: String.raw`令 $t=\ln x$，化为 $\int e^t\cos t\,\mathrm{d}t$，两次分部后移项解出。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-3-q21',
      point: ['第4章 不定积分', '分部积分（反三角函数）'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int(\arcsin x)^2\mathrm{d}x$.`,
      ans: String.raw`$x(\arcsin x)^2+2\sqrt{1-x^2}\arcsin x-2x+C$.`,
      exp: String.raw`取 $u=(\arcsin x)^2$、$\mathrm{d}v=\mathrm{d}x$，分部后用 $\int\dfrac{\arcsin x}{\sqrt{1-x^2}}\mathrm{d}x$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-3-q22',
      point: ['第4章 不定积分', '分部积分（先降幂）'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int\mathrm{e}^x\sin^2 x\mathrm{d}x$.`,
      ans: String.raw`$\dfrac{1}{2}\mathrm{e}^x-\dfrac{1}{5}\mathrm{e}^x\sin2x-\dfrac{1}{10}\mathrm{e}^x\cos2x+C$.`,
      exp: String.raw`用 $\sin^2x=\dfrac{1-\cos2x}{2}$ 拆成两项，再分别分部积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-3-q23',
      point: ['第4章 不定积分', '分部积分（幂函数与对数函数）'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int x\ln^2 x\mathrm{d}x$.`,
      ans: String.raw`$\dfrac{1}{2}x^2\left(\ln^2x-\ln x+\dfrac{1}{2}\right)+C$.`,
      exp: String.raw`取 $u=\ln^2x$、$\mathrm{d}v=x\,\mathrm{d}x$，分部两次化为基本积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-3-q24',
      point: ['第4章 不定积分', '换元后分部积分'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\mathrm{e}^{\sqrt{3x+9}}\mathrm{d}x$.`,
      ans: String.raw`$\dfrac{2}{3}\left(\sqrt{3x+9}-1\right)\mathrm{e}^{\sqrt{3x+9}}+C$.`,
      exp: String.raw`令 $t=\sqrt{3x+9}$，化为 $\int\dfrac{2t}{3}e^t\mathrm{d}t$ 后分部积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    }
  ]
};
