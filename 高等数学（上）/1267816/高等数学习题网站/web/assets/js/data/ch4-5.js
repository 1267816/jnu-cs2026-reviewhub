/* 高等数学第4章 习题4-5 积分表的使用。（25题）。 */
export default {
  id: 'ch4-5',
  name: '习题4-5 积分表的使用',
  questions: [
    {
      id: 'ch4-5-q1',
      point: ['第4章 不定积分', '查积分表（含二次根式型）'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{\sqrt{4x^2-9}}$.`,
      ans: String.raw`$\dfrac{1}{2}\ln\left|2x+\sqrt{4x^2-9}\right|+C$.`,
      exp: String.raw`配方化成标准形式，查积分表中 $\int\dfrac{\mathrm{d}x}{\sqrt{X}}$ 或 $\int\dfrac{\mathrm{d}x}{X}$ 的公式。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-5-q2',
      point: ['第4章 不定积分', '查积分表（含二次根式型）'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\frac{1}{x^2+2x+5}\mathrm{d}x$.`,
      ans: String.raw`$\dfrac{1}{2}\arctan\dfrac{x+1}{2}+C$.`,
      exp: String.raw`配方化成标准形式，查积分表中 $\int\dfrac{\mathrm{d}x}{\sqrt{X}}$ 或 $\int\dfrac{\mathrm{d}x}{X}$ 的公式。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-5-q3',
      point: ['第4章 不定积分', '查积分表（含二次根式型）'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{\sqrt{5-4x+x^2}}$.`,
      ans: String.raw`$\ln\left[(x-2)+\sqrt{5-4x+x^2}\right]+C$.`,
      exp: String.raw`配方化成标准形式，查积分表中 $\int\dfrac{\mathrm{d}x}{\sqrt{X}}$ 或 $\int\dfrac{\mathrm{d}x}{X}$ 的公式。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-5-q4',
      point: ['第4章 不定积分', '查积分表（含二次根式型）'],
      type: 'calc',
      score: 6,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\sqrt{2x^2+9}\mathrm{d}x$.`,
      ans: String.raw`$\dfrac{x}{2}\sqrt{2x^2+9}+\dfrac{9\sqrt{2}}{4}\ln(\sqrt{2}x+\sqrt{2x^2+9})+C$.`,
      exp: String.raw`提出系数后配方，套用积分表中 $\int\sqrt{X}\,\mathrm{d}x$ 的公式。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-5-q5',
      point: ['第4章 不定积分', '查积分表（含二次根式型）'],
      type: 'calc',
      score: 6,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\sqrt{3x^2-2}\mathrm{d}x$.`,
      ans: String.raw`$\dfrac{x}{2}\sqrt{3x^2-2}-\dfrac{\sqrt{3}}{3}\ln\left|\sqrt{3}x+\sqrt{3x^2-2}\right|+C$.`,
      exp: String.raw`提出系数后配方，套用积分表中 $\int\sqrt{X}\,\mathrm{d}x$ 的公式。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-5-q6',
      point: ['第4章 不定积分', '查积分表（指数三角与反三角型）'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\mathrm{e}^{2x}\cos x\mathrm{d}x$.`,
      ans: String.raw`$\dfrac{\mathrm{e}^{2x}}{5}(\sin x+2\cos x)+C$.`,
      exp: String.raw`直接套用积分表中 $\int e^{ax}\cos bx\,\mathrm{d}x$、$\int x\arcsin x\,\mathrm{d}x$ 等公式，注意回代。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-5-q7',
      point: ['第4章 不定积分', '查积分表（指数三角与反三角型）'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int x\arcsin\frac{x}{2}\mathrm{d}x$.`,
      ans: String.raw`$\left(\dfrac{x^2}{2}-1\right)\arcsin\dfrac{x}{2}+\dfrac{x}{4}\sqrt{4-x^2}+C$.`,
      exp: String.raw`直接套用积分表中 $\int e^{ax}\cos bx\,\mathrm{d}x$、$\int x\arcsin x\,\mathrm{d}x$ 等公式，注意回代。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-5-q8',
      point: ['第4章 不定积分', '查积分表（有理式递推型）'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{(x^2+9)^2}$.`,
      ans: String.raw`$\dfrac{x}{18(9+x^2)}+\dfrac{1}{54}\arctan\dfrac{x}{3}+C$.`,
      exp: String.raw`套用积分表中 $\int\dfrac{\mathrm{d}x}{(x^2+a^2)^2}$ 的递推公式，或分部积分降幂。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-5-q9',
      point: ['第4章 不定积分', '查积分表（三角函数幂型）'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{\sin^3 x}$.`,
      ans: String.raw`$-\dfrac{1}{2}\dfrac{\cos x}{\sin^2x}+\dfrac{1}{2}\ln\left|\tan\dfrac{x}{2}\right|+C$.`,
      exp: String.raw`套用积分表中 $\int\csc^3x\,\mathrm{d}x$ 的公式，或分部积分建立递推。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-5-q10',
      point: ['第4章 不定积分', '查积分表（指数与三角函数）'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\mathrm{e}^{-2x}\sin 3x\mathrm{d}x$.`,
      ans: String.raw`$-\dfrac{\mathrm{e}^{-2x}}{13}(2\sin3x+3\cos3x)+C$.`,
      exp: String.raw`套用积分表中 $\int e^{ax}\sin bx\,\mathrm{d}x$ 的公式。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-5-q11',
      point: ['第4章 不定积分', '积化和差与积分表'],
      type: 'calc',
      score: 6,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\sin 3x\sin 5x\mathrm{d}x$.`,
      ans: String.raw`$-\dfrac{\sin8x}{16}+\dfrac{\sin2x}{4}+C$.`,
      exp: String.raw`用 $\sin3x\sin5x=\dfrac12(\cos2x-\cos8x)$ 化简后积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-5-q12',
      point: ['第4章 不定积分', '查积分表（对数幂递推型）'],
      type: 'calc',
      score: 6,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\ln^3 x\mathrm{d}x$.`,
      ans: String.raw`$x\ln^3x-3x\ln^2x+6x\ln x-6x+C$.`,
      exp: String.raw`套用积分表中 $\int\ln^nx\,\mathrm{d}x$ 的递推公式，逐步降幂。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-5-q13',
      point: ['第4章 不定积分', '查积分表（有理式型）'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\frac{1}{x^2(1-x)}\mathrm{d}x$.`,
      ans: String.raw`$-\dfrac{1}{x}-\ln\left|\dfrac{1-x}{x}\right|+C$.`,
      exp: String.raw`把 $\dfrac1{x^2(1-x)}$ 分解为部分分式，或套用积分表相应公式。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-5-q14',
      point: ['第4章 不定积分', '查积分表（含根式型）'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\frac{\sqrt{x-1}}{x}\mathrm{d}x$.`,
      ans: String.raw`$2\sqrt{x-1}-2\arctan\sqrt{x-1}+C$.`,
      exp: String.raw`令 $t=\sqrt{x-1}$ 化为有理函数，或套用积分表中 $\int\dfrac{\sqrt{x-1}}{x}\mathrm{d}x$ 的公式。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-5-q15',
      point: ['第4章 不定积分', '查积分表（有理式递推型）'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\frac{1}{(1+x^2)^2}\mathrm{d}x$.`,
      ans: String.raw`$\dfrac{x}{2(1+x^2)}+\dfrac{1}{2}\arctan x+C$.`,
      exp: String.raw`套用积分表中 $\int\dfrac{\mathrm{d}x}{(1+x^2)^2}$ 的递推公式。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-5-q16',
      point: ['第4章 不定积分', '查积分表（含根式型）'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\frac{1}{x\sqrt{x^2-1}}\mathrm{d}x$.`,
      ans: String.raw`$\arccos\dfrac{1}{|x|}+C$.`,
      exp: String.raw`套用积分表中 $\int\dfrac{\mathrm{d}x}{x\sqrt{x^2-1}}$ 的公式（或令 $x=\sec t$）。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-5-q17',
      point: ['第4章 不定积分', '查积分表（有理式型）'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\frac{x}{(2+3x)^2}\mathrm{d}x$.`,
      ans: String.raw`$\dfrac{1}{9}\left(\ln|2+3x|+\dfrac{2}{2+3x}\right)+C$.`,
      exp: String.raw`令 $t=2+3x$ 后拆分，或套用积分表中 $\int\dfrac{x}{(a+bx)^2}\mathrm{d}x$ 的公式。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-5-q18',
      point: ['第4章 不定积分', '查积分表（三角函数高次幂）'],
      type: 'calc',
      score: 6,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\cos^6 x\mathrm{d}x$.`,
      ans: String.raw`$\dfrac{\cos^5x\sin x}{6}+\dfrac{5\cos^3x\sin x}{24}+\dfrac{5}{32}(2x+\sin2x)+C$.`,
      exp: String.raw`用降幂公式或积分表中 $\int\cos^nx\,\mathrm{d}x$ 的递推公式逐步降次。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-5-q19',
      point: ['第4章 不定积分', '查积分表（含根式型）'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int x^2\sqrt{x^2-2}\mathrm{d}x$.`,
      ans: String.raw`$\dfrac{x(x^2-1)\sqrt{x^2-2}}{4}-\dfrac{1}{2}\ln\left|x+\sqrt{x^2-2}\right|+C$.`,
      exp: String.raw`套用积分表中 $\int x^2\sqrt{x^2-a^2}\,\mathrm{d}x$ 的公式，必要时用 $x=a\sec t$。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-5-q20',
      point: ['第4章 不定积分', '查积分表（三角有理式型）'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\frac{1}{2+5\cos x}\mathrm{d}x$.`,
      ans: String.raw`$\dfrac{1}{\sqrt{21}}\ln\left|\dfrac{\sqrt{3}\tan\dfrac{x}{2}+\sqrt{7}}{\sqrt{3}\tan\dfrac{x}{2}-\sqrt{7}}\right|+C$.`,
      exp: String.raw`套用积分表中 $\int\dfrac{\mathrm{d}x}{a+b\cos x}$ 的公式（万能代换或半角代换）。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-5-q21',
      point: ['第4章 不定积分', '查积分表（含根式型）'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{x^2\sqrt{2x-1}}$.`,
      ans: String.raw`$\dfrac{\sqrt{2x-1}}{x}+2\arctan\sqrt{2x-1}+C$.`,
      exp: String.raw`令 $t=\sqrt{2x-1}$ 化为有理函数，或套用积分表中 $\int\dfrac{\mathrm{d}x}{x^2\sqrt{ax+b}}$ 的公式。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-5-q22',
      point: ['第4章 不定积分', '查积分表（含根式型）'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\sqrt{\frac{1-x}{1+x}}\mathrm{d}x$.`,
      ans: String.raw`$\arcsin x+\sqrt{1-x^2}+C$.`,
      exp: String.raw`先有理化根式或令 $t=\sqrt{\dfrac{1-x}{1+x}}$，再套用相应公式。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-5-q23',
      point: ['第4章 不定积分', '查积分表（有理式型）'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\frac{x+5}{x^2-2x-1}\mathrm{d}x$.`,
      ans: String.raw`$\dfrac{1}{2}\ln|x^2-2x-1|+\dfrac{3}{\sqrt{2}}\ln\left|\dfrac{x-1-\sqrt{2}}{x-1+\sqrt{2}}\right|+C$.`,
      exp: String.raw`分母配方后拆成 $\dfrac{(x-1)+6}{(x-1)^2-2}$，套积分表公式或用部分分式。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-5-q24',
      point: ['第4章 不定积分', '查积分表（含根式型）'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\frac{x\mathrm{d}x}{\sqrt{1+x-x^2}}$.`,
      ans: String.raw`$-\sqrt{1+x-x^2}+\dfrac{1}{2}\arcsin\dfrac{2x-1}{\sqrt{5}}+C$.`,
      exp: String.raw`配方 $1+x-x^2=\dfrac54-(x-\frac12)^2$，令 $t=x-\frac12$ 后套积分表公式。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-5-q25',
      point: ['第4章 不定积分', '查积分表（有理式型）'],
      type: 'calc',
      score: 8,
      q: String.raw`利用积分表计算下列不定积分：
$\displaystyle\int\frac{x^4}{25+4x^2}\mathrm{d}x$.`,
      ans: String.raw`$\dfrac{1}{12}x^3-\dfrac{25}{16}x+\dfrac{125}{32}\arctan\dfrac{2x}{5}+C$.`,
      exp: String.raw`先做多项式除法化为多项式加 $\dfrac{A}{25+4x^2}$，再套积分表公式。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    }
  ]
};
