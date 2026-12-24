/* 高等数学第4章 习题4-4 有理函数的积分。（24题）。 */
export default {
  id: 'ch4-4',
  name: '习题4-4 有理函数的积分',
  questions: [
    {
      id: 'ch4-4-q1',
      point: ['第4章 不定积分', '假分式化为多项式与真分式'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{x^3}{x+3}\mathrm{d}x$.`,
      ans: String.raw`$\dfrac{1}{3}x^3-\dfrac{3}{2}x^2+9x-27\ln|x+3|+C$.`,
      exp: String.raw`先做多项式除法化为多项式加真分式，再将真分式拆项积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-4-q2',
      point: ['第4章 不定积分', '有理函数的部分分式分解'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{2x+3}{x^2+3x-10}\mathrm{d}x$.`,
      ans: String.raw`$\ln|x-2|+\ln|x+5|+C$.`,
      exp: String.raw`分母因式分解为 $(x+5)(x-2)$，设 $\dfrac{A}{x+5}+\dfrac{B}{x-2}$，待定系数后积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-4-q3',
      point: ['第4章 不定积分', '配方法与部分分式'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{x+1}{x^2-2x+5}\mathrm{d}x$.`,
      ans: String.raw`$\dfrac{1}{2}\ln(x^2-2x+5)+\arctan\dfrac{x-1}{2}+C$.`,
      exp: String.raw`分母配方为 $(x-1)^2+4$，分子凑成 $2(x-1)+2$ 后拆项积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-4-q4',
      point: ['第4章 不定积分', '有理函数的部分分式分解'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{x(x^2+1)}$.`,
      ans: String.raw`$\ln|x|-\dfrac{1}{2}\ln(x^2+1)+C$.`,
      exp: String.raw`设 $\dfrac1{x(x^2+1)}=\dfrac{A}{x}+\dfrac{Bx+C}{x^2+1}$，待定系数后积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-4-q5',
      point: ['第4章 不定积分', '有理函数的部分分式分解'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{3}{x^3+1}\mathrm{d}x$.`,
      ans: String.raw`$\ln|x+1|-\dfrac{1}{2}\ln(x^2-x+1)+\sqrt{3}\arctan\dfrac{2x-1}{\sqrt{3}}+C$.`,
      exp: String.raw`分母 $x^3+1=(x+1)(x^2-x+1)$，设部分分式后待定系数积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-4-q6',
      point: ['第4章 不定积分', '重因式的部分分式分解'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{x^2+1}{(x+1)^2(x-1)}\mathrm{d}x$.`,
      ans: String.raw`$\dfrac{1}{x+1}+\dfrac{1}{2}\ln|x^2-1|+C$.`,
      exp: String.raw`分母含 $(x+1)^2$，设 $\dfrac{A}{x+1}+\dfrac{B}{(x+1)^2}+\dfrac{C}{x-1}$，待定系数积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-4-q7',
      point: ['第4章 不定积分', '有理函数的部分分式分解'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{x\mathrm{d}x}{(x+1)(x+2)(x+3)}$.`,
      ans: String.raw`$2\ln|x+2|-\dfrac{1}{2}\ln|x+1|-\dfrac{3}{2}\ln|x+3|+C$.`,
      exp: String.raw`分母为三个不同一次因式之积，设三个部分分式，待定系数积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-4-q8',
      point: ['第4章 不定积分', '假分式化为多项式与真分式'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{x^5+x^4-8}{x^3-x}\mathrm{d}x$.`,
      ans: String.raw`$\dfrac{1}{3}x^3+\dfrac{1}{2}x^2+x+8\ln|x|-4\ln|x+1|-3\ln|x-1|+C$.`,
      exp: String.raw`分子次数高于分母，先做多项式除法，再把余下的真分式部分分式展开。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-4-q9',
      point: ['第4章 不定积分', '有理函数的部分分式分解'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{(x^2+1)(x^2+x)}$.`,
      ans: String.raw`$\ln|x|-\dfrac{1}{2}\ln|x+1|-\dfrac{1}{4}\ln(x^2+1)-\dfrac{1}{2}\arctan x+C$.`,
      exp: String.raw`分母 $x(x+1)(x^2+1)$，设部分分式后待定系数积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-4-q10',
      point: ['第4章 不定积分', '有理函数的部分分式分解'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{1}{x^4-1}\mathrm{d}x$.`,
      ans: String.raw`$\dfrac{1}{4}\ln\left|\dfrac{x-1}{x+1}\right|-\dfrac{1}{2}\arctan x+C$.`,
      exp: String.raw`分母 $x^4-1=(x-1)(x+1)(x^2+1)$，设部分分式后待定系数积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-4-q11',
      point: ['第4章 不定积分', '含不可约二次因式的部分分式'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{(x^2+1)(x^2+x+1)}$.`,
      ans: String.raw`$-\dfrac{1}{2}\ln\dfrac{x^2+1}{x^2+x+1}+\dfrac{\sqrt{3}}{3}\arctan\dfrac{2x+1}{\sqrt{3}}+C$.`,
      exp: String.raw`分母含 $(x^2+1)(x^2+x+1)$，设 $\dfrac{Ax+B}{x^2+1}+\dfrac{Cx+D}{x^2+x+1}$ 后待定系数积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-4-q12',
      point: ['第4章 不定积分', '二次因式平方的部分分式'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{(x+1)^2}{(x^2+1)^2}\mathrm{d}x$.`,
      ans: String.raw`$\arctan x-\dfrac{1}{x^2+1}+C$.`,
      exp: String.raw`分母为 $(x^2+1)^2$，分子拆项后配合 $x=\tan t$ 或递推公式积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-4-q13',
      point: ['第4章 不定积分', '二次因式平方的部分分式'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{-x^2-2}{(x^2+x+1)^2}\mathrm{d}x$.`,
      ans: String.raw`$-\dfrac{x+1}{x^2+x+1}-\dfrac{4}{\sqrt{3}}\arctan\dfrac{2x+1}{\sqrt{3}}+C$.`,
      exp: String.raw`分母配方为 $(x+\frac12)^2+\frac34$ 的平方，拆分后用三角代换或递推公式。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-4-q14',
      point: ['第4章 不定积分', '三角函数有理式积分（凑 $	an x$）'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{3+\sin^2 x}$.`,
      ans: String.raw`$\dfrac{1}{2\sqrt{3}}\arctan\dfrac{2\tan x}{\sqrt{3}}+C$.`,
      exp: String.raw`分子分母同除 $\cos^2x$，令 $t=\tan x$ 化为有理函数积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-4-q15',
      point: ['第4章 不定积分', '三角函数有理式积分（万能代换）'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{3+\cos x}$.`,
      ans: String.raw`$\dfrac{1}{\sqrt{2}}\arctan\dfrac{\tan\dfrac{x}{2}}{\sqrt{2}}+C$.`,
      exp: String.raw`令 $t=\tan\dfrac{x}{2}$，$\mathrm{d}x=\dfrac{2\mathrm{d}t}{1+t^2}$，化为有理函数积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-4-q16',
      point: ['第4章 不定积分', '三角函数有理式积分（万能代换）'],
      type: 'calc',
      score: 6,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{2+\sin x}$.`,
      ans: String.raw`$\dfrac{2}{\sqrt{3}}\arctan\dfrac{2\tan\dfrac{x}{2}+1}{\sqrt{3}}+C$.`,
      exp: String.raw`令 $t=\tan\dfrac{x}{2}$，$\sin x=\dfrac{2t}{1+t^2}$，化为有理函数积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 4},
        {text: String.raw`最终结果正确`, score: 2}
      ]
    },
    {
      id: 'ch4-4-q17',
      point: ['第4章 不定积分', '三角函数有理式积分（万能代换）'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{1+\sin x+\cos x}$.`,
      ans: String.raw`$\ln\left|1+\tan\dfrac{x}{2}\right|+C$.`,
      exp: String.raw`令 $t=\tan\dfrac{x}{2}$，$\sin x=\dfrac{2t}{1+t^2}$、$\cos x=\dfrac{1-t^2}{1+t^2}$ 化为有理函数积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-4-q18',
      point: ['第4章 不定积分', '三角函数有理式积分（万能代换）'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{2\sin x-\cos x+5}$.`,
      ans: String.raw`$\dfrac{1}{\sqrt{5}}\arctan\dfrac{3\tan\dfrac{x}{2}+1}{\sqrt{5}}+C$.`,
      exp: String.raw`令 $t=\tan\dfrac{x}{2}$，化为有理函数后配方积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-4-q19',
      point: ['第4章 不定积分', '简单无理函数积分（根式代换）'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{1+\sqrt[3]{x+1}}$.`,
      ans: String.raw`$\dfrac{3}{2}\sqrt[3]{(1+x)^2}-3\sqrt[3]{x+1}+3\ln\left|1+\sqrt[3]{1+x}\right|+C$.`,
      exp: String.raw`令 $t=\sqrt[3]{x+1}$，$x=t^3-1$，化为有理函数积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-4-q20',
      point: ['第4章 不定积分', '简单无理函数积分（根式代换）'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{(\sqrt{x})^3-1}{\sqrt{x}+1}\mathrm{d}x$.`,
      ans: String.raw`$\dfrac{1}{2}x^2-\dfrac{2}{3}\sqrt{x^3}+x-4\sqrt{x}+4\ln(\sqrt{x}+1)+C$.`,
      exp: String.raw`令 $t=\sqrt{x}$，$x=t^2$，化为有理函数积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-4-q21',
      point: ['第4章 不定积分', '简单无理函数积分（根式代换）'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\sqrt{x+1}-1}{\sqrt{x+1}+1}\mathrm{d}x$.`,
      ans: String.raw`$x-4\sqrt{x+1}+4\ln(\sqrt{1+x}+1)+C$.`,
      exp: String.raw`令 $t=\sqrt{x+1}$，$x=t^2-1$，化为有理函数积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-4-q22',
      point: ['第4章 不定积分', '简单无理函数积分（公根代换）'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{\sqrt{x}+\sqrt[4]{x}}$.`,
      ans: String.raw`$2\sqrt{x}-4\sqrt[4]{x}+4\ln(\sqrt[4]{x}+1)+C$.`,
      exp: String.raw`令 $t=\sqrt[4]{x}$，则 $\sqrt{x}=t^2$，化为有理函数积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-4-q23',
      point: ['第4章 不定积分', '简单无理函数积分（三角代换）'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\sqrt{\frac{1-x}{1+x}}\frac{\mathrm{d}x}{x}$.`,
      ans: String.raw`$\ln\left|\dfrac{\sqrt{1-x}-\sqrt{1+x}}{\sqrt{1-x}+\sqrt{1+x}}\right|+2\arctan\sqrt{\dfrac{1-x}{1+x}}+C$ 或 $\ln\dfrac{1-\sqrt{1-x^2}}{|x|}-\arcsin x+C$.`,
      exp: String.raw`令 $x=\cos t$ 或作有理化代换，先消去根式再积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-4-q24',
      point: ['第4章 不定积分', '简单无理函数积分（分式根式代换）'],
      type: 'calc',
      score: 8,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{\sqrt[3]{(x+1)^2(x-1)^4}}$.`,
      ans: String.raw`$-\dfrac{3}{2}\sqrt[3]{\dfrac{x+1}{x-1}}+C$.`,
      exp: String.raw`把根式写成分数指数，令 $t=\left(\dfrac{x-1}{x+1}\right)^{1/3}$ 化为有理函数积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    }
  ]
};
