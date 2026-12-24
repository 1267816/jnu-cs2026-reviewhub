/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch4-1',
  name: '习题4-1 不定积分的概念与性质',
  questions: [
    {
      id: 'o-ch4-1-q1-s1',
      src: 'ch4-1-q1',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      score: 2,
      q: String.raw`利用求导运算验证下列等式：
$\displaystyle\int\frac{1}{\sqrt{x^2+1}}\mathrm{d}x=\ln(x+\sqrt{x^2+1})+C$
______`,
      ans: String.raw`$\dfrac{\mathrm{d}}{\mathrm{d}x}\left[\ln\left(x+\sqrt{x^2+1}\right)+C\right]=\dfrac{1}{x+\sqrt{x^2+1}}\cdot\left(1+\dfrac{x}{\sqrt{x^2+1}}\right)=\dfrac{1}{\sqrt{x^2+1}}$`,
      exp: String.raw`对右边求导，验证等于被积函数。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q1-s2',
      src: 'ch4-1-q1',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 2,
      q: String.raw`利用求导运算验证下列等式：
$\displaystyle\int\frac{1}{x^2\sqrt{x^2-1}}\mathrm{d}x=\frac{\sqrt{x^2-1}}{x}+C$
（　）`,
      opts: [String.raw`$\dfrac{\mathrm{d}}{\mathrm{d}x}\left[\ln\left(x+\sqrt{x^2+1}\right)+C\right]=\dfrac{1}{x+\sqrt{x^2+1}}\cdot\left(1+\dfrac{x}{\sqrt{x^2+1}}\right)=\dfrac{1}{\sqrt{x^2+1}}$`, String.raw`$\int\dfrac{\mathrm{d}h}{\sqrt{2gh}}=\dfrac{1}{\sqrt{2g}}\int h^{-\frac{1}{2}}\mathrm{d}h=\dfrac{1}{\sqrt{2g}}\times2\sqrt{h}+C=\sqrt{\dfrac{2h}{g}}+C$`, String.raw`$\dfrac{\mathrm{d}}{\mathrm{d}x}\left(\dfrac{\sqrt{x^2-1}}{x}+C\right)=\dfrac{\dfrac{x}{\sqrt{x^2-1}}\cdot x-\sqrt{x^2-1}}{x^2}=\dfrac{1}{x^2\sqrt{x^2-1}}$`, String.raw`$\displaystyle\int\frac{\sin x\cos x}{1+\sin^4x}\mathrm{d}x=\frac{1}{2}\int\frac{\mathrm{d}(\sin^2x)}{1+\sin^4x}=\frac{\arctan(\sin^2x)}{2}+C.$`],
      ans: 'C',
      exp: String.raw`对右边求导，验证等于被积函数。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q1-s3',
      src: 'ch4-1-q1',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      score: 2,
      q: String.raw`利用求导运算验证下列等式：
$\displaystyle\int\frac{2x}{(x^2+1)(x+1)^2}\mathrm{d}x=\arctan x+\frac{1}{x+1}+C$
______`,
      ans: String.raw`$\dfrac{\mathrm{d}}{\mathrm{d}x}\left(\arctan x+\dfrac{1}{x+1}+C\right)=\dfrac{1}{x^2+1}-\dfrac{1}{(x+1)^2}=\dfrac{2x}{(x^2+1)(x+1)^2}$`,
      exp: String.raw`对右边求导，验证等于被积函数。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q1-s4',
      src: 'ch4-1-q1',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 2,
      q: String.raw`利用求导运算验证下列等式：
$\int\sec x\mathrm{d}x=\ln|\tan x+\sec x|+C$
（　）`,
      opts: [String.raw`$\dfrac{\mathrm{d}}{\mathrm{d}x}\left(\ln|\tan x+\sec x|+C\right)=\dfrac{1}{\tan x+\sec x}\cdot(\sec^2x+\sec x\tan x)=\sec x$`, String.raw`$$\int\frac{\sqrt{1+\cos x}}{\sin x}\mathrm{d}x=\sqrt{2}\ln\left(\left|\csc\frac{x}{2}\right|-\left|\cot\frac{x}{2}\right|\right)+C.$$`, String.raw`$$=x\ln^2(x+\sqrt{1+x^2})-2\sqrt{1+x^2}\ln(x+\sqrt{1+x^2})+2x+C.$$`, String.raw`$\int(x^2-3x+2)\mathrm{d}x=\int x^2\mathrm{d}x-3\int x\mathrm{d}x+2\int\mathrm{d}x=\dfrac{x^3}{3}-\dfrac{3}{2}x^2+2x+C$`],
      ans: 'A',
      exp: String.raw`对右边求导，验证等于被积函数。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q1-s5',
      src: 'ch4-1-q1',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 2,
      q: String.raw`利用求导运算验证下列等式：
$\int x\cos x\mathrm{d}x=x\sin x+\cos x+C$
（　）`,
      opts: [String.raw`$-\sqrt{1+x-x^2}+\dfrac{1}{2}\arcsin\dfrac{2x-1}{\sqrt{5}}+C$`, String.raw`$\int\cot^2x\mathrm{d}x=\int\csc^2x\mathrm{d}x-\int\mathrm{d}x=-\cot x-x+C$`, String.raw`$\dfrac{\mathrm{d}}{\mathrm{d}x}(x\sin x+\cos x+C)=\sin x+x\cos x-\sin x=x\cos x$`, String.raw`$2\sqrt{x}-4\sqrt[4]{x}+4\ln(\sqrt[4]{x}+1)+C$`],
      ans: 'C',
      exp: String.raw`对右边求导，验证等于被积函数。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q1-s6',
      src: 'ch4-1-q1',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      score: 2,
      q: String.raw`利用求导运算验证下列等式：
$\int\mathrm{e}^x\sin x\mathrm{d}x=\frac{1}{2}\mathrm{e}^x(\sin x-\cos x)+C$
______`,
      ans: String.raw`$\dfrac{\mathrm{d}}{\mathrm{d}x}\left[\dfrac{1}{2}\mathrm{e}^x(\sin x-\cos x)+C\right]=\dfrac{1}{2}\mathrm{e}^x(\sin x-\cos x)+\dfrac{1}{2}\mathrm{e}^x(\cos x+\sin x)=\mathrm{e}^x\sin x$`,
      exp: String.raw`对右边求导，验证等于被积函数。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s1',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{x^2}$
（　）`,
      opts: [String.raw`$\int\cos^2\dfrac{x}{2}\mathrm{d}x=\int\dfrac{1+\cos x}{2}\mathrm{d}x=\dfrac{x+\sin x}{2}+C$`, String.raw`$$=-\frac{1}{3}\sqrt{1-x^2}(2+x^2)\arccos x-\frac{1}{9}x(6+x^2)+C.$$`, String.raw`$\int\dfrac{\mathrm{d}x}{x^2}=\int x^{-2}\mathrm{d}x=\dfrac{1}{-2+1}x^{-2+1}+C=-\dfrac{1}{x}+C$`, String.raw`$$=-\sqrt{a^2-x^2}+2a\arctan\sqrt{\frac{a+x}{a-x}}+C.$$`],
      ans: 'C',
      exp: String.raw`把被积函数化为幂函数或基本初等函数形式，再用基本积分公式。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s2',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列不定积分：
$\int x\sqrt{x}\mathrm{d}x$
______`,
      ans: String.raw`$\int x\sqrt{x}\mathrm{d}x=\int x^{\frac{3}{2}}\mathrm{d}x=\dfrac{1}{\frac{3}{2}+1}x^{\frac{3}{2}+1}+C=\dfrac{2}{5}x^{\frac{5}{2}}+C$`,
      exp: String.raw`把被积函数化为幂函数或基本初等函数形式，再用基本积分公式。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s3',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{\sqrt{x}}$
（　）`,
      opts: [String.raw`$\int\dfrac{\mathrm{d}x}{\sqrt{x}}=\int x^{-\frac{1}{2}}\mathrm{d}x=\dfrac{1}{-\frac{1}{2}+1}x^{-\frac{1}{2}+1}+C=2\sqrt{x}+C$`, String.raw`$$=x\ln^2(x+\sqrt{1+x^2})-2\sqrt{1+x^2}\ln(x+\sqrt{1+x^2})+2x+C.$$`, String.raw`$\int(x^2-3x+2)\mathrm{d}x=\int x^2\mathrm{d}x-3\int x\mathrm{d}x+2\int\mathrm{d}x=\dfrac{x^3}{3}-\dfrac{3}{2}x^2+2x+C$`, String.raw`$$\int\frac{\sqrt{1+\cos x}}{\sin x}\mathrm{d}x=\sqrt{2}\ln\left(\left|\csc\frac{x}{2}\right|-\left|\cot\frac{x}{2}\right|\right)+C.$$`],
      ans: 'A',
      exp: String.raw`把被积函数化为幂函数或基本初等函数形式，再用基本积分公式。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s4',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列不定积分：
$\int x^2\sqrt[3]{x}\mathrm{d}x$
______`,
      ans: String.raw`$\int x^2\sqrt[3]{x}\mathrm{d}x=\int x^{\frac{7}{3}}\mathrm{d}x=\dfrac{1}{\frac{7}{3}+1}x^{\frac{7}{3}+1}+C=\dfrac{3}{10}x^{\frac{10}{3}}+C$`,
      exp: String.raw`把被积函数化为幂函数或基本初等函数形式，再用基本积分公式。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s5',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{x^2\sqrt{x}}$
（　）`,
      opts: [String.raw`$\int\mathrm{e}^x\left(1-\dfrac{\mathrm{e}^{-x}}{\sqrt{x}}\right)\mathrm{d}x=\int\mathrm{e}^x\mathrm{d}x-\int x^{-\frac{1}{2}}\mathrm{d}x=\mathrm{e}^x-2x^{\frac{1}{2}}+C$`, String.raw`$$=\frac{1}{6a^3}\ln\left|\frac{a^3+u}{a^3-u}\right|+C=\frac{1}{6a^3}\ln\left|\frac{a^3+x^3}{a^3-x^3}\right|+C.$$`, String.raw`$\int\dfrac{\mathrm{d}x}{x^2\sqrt{x}}=\int x^{-\frac{5}{2}}\mathrm{d}x=\dfrac{1}{-\frac{5}{2}+1}x^{-\frac{5}{2}+1}+C=-\dfrac{2}{3}x^{-\frac{3}{2}}+C$`, String.raw`$$=-\frac{\cos\left(x+\frac{\pi}{4}\right)}{\sqrt{2}}-\frac{1}{2\sqrt{2}}\ln\left|\csc\left(x+\frac{\pi}{4}\right)-\cot\left(x+\frac{\pi}{4}\right)\right|+C.$$`],
      ans: 'C',
      exp: String.raw`把被积函数化为幂函数或基本初等函数形式，再用基本积分公式。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s6',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列不定积分：
$\int\sqrt[m]{x^n}\mathrm{d}x$
______`,
      ans: String.raw`$\int\sqrt[m]{x^n}\mathrm{d}x=\dfrac{1}{\frac{n}{m}+1}x^{\frac{n}{m}+1}+C=\dfrac{m}{m+n}x^{\frac{m+n}{m}}+C$`,
      exp: String.raw`把被积函数化为幂函数或基本初等函数形式，再用基本积分公式。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s7',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分：
$\int 5x^3\mathrm{d}x$
（　）`,
      opts: [String.raw`$\dfrac{1}{12}x^3-\dfrac{25}{16}x+\dfrac{125}{32}\arctan\dfrac{2x}{5}+C$`, String.raw`$\dfrac{1}{2}\mathrm{e}^x-\dfrac{1}{5}\mathrm{e}^x\sin2x-\dfrac{1}{10}\mathrm{e}^x\cos2x+C$`, String.raw`$-\dfrac{1}{2}\dfrac{\cos x}{\sin^2x}+\dfrac{1}{2}\ln\left|\tan\dfrac{x}{2}\right|+C$`, String.raw`$\int 5x^3\mathrm{d}x=\dfrac{5}{3+1}x^{3+1}+C=\dfrac{5}{4}x^4+C$`],
      ans: 'D',
      exp: String.raw`把被积函数化为幂函数或基本初等函数形式，再用基本积分公式。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s8',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分：
$\int(x^2-3x+2)\mathrm{d}x$
（　）`,
      opts: [String.raw`$\int(x^2-3x+2)\mathrm{d}x=\int x^2\mathrm{d}x-3\int x\mathrm{d}x+2\int\mathrm{d}x=\dfrac{x^3}{3}-\dfrac{3}{2}x^2+2x+C$`, String.raw`$$=x\ln^2(x+\sqrt{1+x^2})-2\sqrt{1+x^2}\ln(x+\sqrt{1+x^2})+2x+C.$$`, String.raw`$\int\dfrac{\mathrm{d}x}{\sqrt{x}}=\int x^{-\frac{1}{2}}\mathrm{d}x=\dfrac{1}{-\frac{1}{2}+1}x^{-\frac{1}{2}+1}+C=2\sqrt{x}+C$`, String.raw`$$\int\frac{\sqrt{1+\cos x}}{\sin x}\mathrm{d}x=\sqrt{2}\ln\left(\left|\csc\frac{x}{2}\right|-\left|\cot\frac{x}{2}\right|\right)+C.$$`],
      ans: 'A',
      exp: String.raw`把被积函数化为幂函数或基本初等函数形式，再用基本积分公式。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s9',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}h}{\sqrt{2gh}}$（$g$ 是常数）
______`,
      ans: String.raw`$\int\dfrac{\mathrm{d}h}{\sqrt{2gh}}=\dfrac{1}{\sqrt{2g}}\int h^{-\frac{1}{2}}\mathrm{d}h=\dfrac{1}{\sqrt{2g}}\times2\sqrt{h}+C=\sqrt{\dfrac{2h}{g}}+C$`,
      exp: String.raw`把被积函数化为幂函数或基本初等函数形式，再用基本积分公式。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s10',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分：
$\int(x^2+1)^2\mathrm{d}x$
（　）`,
      opts: [String.raw`$$=(x-\sec x)\mathrm{e}^{\sin x}+C.$$`, String.raw`$$=\ln x(\ln\ln x-1)+C.$$`, String.raw`$=\dfrac{x^5}{5}+\dfrac{2}{3}x^3+x+C$`, String.raw`$$=\sec x-\tan x+x+C.$$`],
      ans: 'C',
      exp: String.raw`把被积函数化为幂函数或基本初等函数形式，再用基本积分公式。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s11',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列不定积分：
$\int(\sqrt{x}+1)(\sqrt{x^3}-1)\mathrm{d}x$
______`,
      ans: String.raw`$\int(\sqrt{x}+1)(\sqrt{x^3}-1)\mathrm{d}x=\int\left(x^2+x^{\frac{3}{2}}-x^{\frac{1}{2}}-1\right)\mathrm{d}x$
$=\int x^2\mathrm{d}x+\int x^{\frac{3}{2}}\mathrm{d}x-\int x^{\frac{1}{2}}\mathrm{d}x-\int\mathrm{d}x$
$=\dfrac{x^3}{3}+\dfrac{2}{5}x^{\frac{5}{2}}-\dfrac{2}{3}x^{\frac{3}{2}}-x+C$.`,
      exp: String.raw`把被积函数化为幂函数或基本初等函数形式，再用基本积分公式。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s12',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{(1-x)^2}{\sqrt{x}}\mathrm{d}x$
（　）`,
      opts: [String.raw`$=\dfrac{2}{5}x^{\frac{5}{2}}-\dfrac{4}{3}x^{\frac{3}{2}}+2x^{\frac{1}{2}}+C$`, String.raw`$$=\frac{\arctan x^4}{8}+\frac{x^4}{8(1+x^8)}+C.$$`, String.raw`$=\dfrac{x^3}{3}+\dfrac{2}{5}x^{\frac{5}{2}}-\dfrac{2}{3}x^{\frac{3}{2}}-x+C$`, String.raw`$$=(1+x)\arctan\sqrt{x}-\sqrt{x}+C.$$`],
      ans: 'A',
      exp: String.raw`把被积函数化为幂函数或基本初等函数形式，再用基本积分公式。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s13',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列不定积分：
$\displaystyle\int\left(2\mathrm{e}^x+\frac{3}{x}\right)\mathrm{d}x$
______`,
      ans: String.raw`$\int\left(2\mathrm{e}^x+\dfrac{3}{x}\right)\mathrm{d}x=2\int\mathrm{e}^x\mathrm{d}x+3\int\dfrac{\mathrm{d}x}{x}=2\mathrm{e}^x+3\ln|x|+C$`,
      exp: String.raw`把被积函数化为幂函数或基本初等函数形式，再用基本积分公式。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s14',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分：
$\displaystyle\int\left(\frac{3}{1+x^2}-\frac{2}{\sqrt{1-x^2}}\right)\mathrm{d}x$
（　）`,
      opts: [String.raw`$$=\arctan(\mathrm{e}^x-\mathrm{e}^{-x})+C.$$`, String.raw`$$=\frac{1}{3}\tan^3x-\tan x+x+C.$$`, String.raw`$=3\arctan x-2\arcsin x+C$`, String.raw`$f(x)=\dfrac{1}{2}\ln(1+2\ln x)+1$`],
      ans: 'C',
      exp: String.raw`把被积函数化为幂函数或基本初等函数形式，再用基本积分公式。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s15',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列不定积分：
$\int\mathrm{e}^x\left(1-\frac{\mathrm{e}^{-x}}{\sqrt{x}}\right)\mathrm{d}x$
______`,
      ans: String.raw`$\int\mathrm{e}^x\left(1-\dfrac{\mathrm{e}^{-x}}{\sqrt{x}}\right)\mathrm{d}x=\int\mathrm{e}^x\mathrm{d}x-\int x^{-\frac{1}{2}}\mathrm{d}x=\mathrm{e}^x-2x^{\frac{1}{2}}+C$`,
      exp: String.raw`把被积函数化为幂函数或基本初等函数形式，再用基本积分公式。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s16',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分：
$\int 3^x\mathrm{e}^x\mathrm{d}x$
（　）`,
      opts: [String.raw`$\int 3^x\mathrm{e}^x\mathrm{d}x=\int(3\mathrm{e})^x\mathrm{d}x=\dfrac{(3\mathrm{e})^x}{\ln(3\mathrm{e})}+C=\dfrac{3^x\mathrm{e}^x}{\ln 3+1}+C$`, String.raw`$$=x\ln^2(x+\sqrt{1+x^2})-2\sqrt{1+x^2}\ln(x+\sqrt{1+x^2})+2x+C.$$`, String.raw`$\int(x^2-3x+2)\mathrm{d}x=\int x^2\mathrm{d}x-3\int x\mathrm{d}x+2\int\mathrm{d}x=\dfrac{x^3}{3}-\dfrac{3}{2}x^2+2x+C$`, String.raw`$\int\dfrac{\mathrm{d}x}{\sqrt{x}}=\int x^{-\frac{1}{2}}\mathrm{d}x=\dfrac{1}{-\frac{1}{2}+1}x^{-\frac{1}{2}+1}+C=2\sqrt{x}+C$`],
      ans: 'A',
      exp: String.raw`把被积函数化为幂函数或基本初等函数形式，再用基本积分公式。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s17',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{2\cdot3^x-5\cdot2^x}{3^x}\mathrm{d}x$
______`,
      ans: String.raw`$\int\dfrac{2\cdot3^x-5\cdot2^x}{3^x}\mathrm{d}x=2\int\mathrm{d}x-5\int\left(\dfrac{2}{3}\right)^x\mathrm{d}x=2x-\dfrac{5}{\ln\frac{2}{3}}\left(\dfrac{2}{3}\right)^x+C$
$=2x-\dfrac{5}{\ln 2-\ln 3}\left(\dfrac{2}{3}\right)^x+C$.`,
      exp: String.raw`把被积函数化为幂函数或基本初等函数形式，再用基本积分公式。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s18',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分：
$\int\sec x(\sec x-\tan x)\mathrm{d}x$
（　）`,
      opts: [String.raw`$$=x\tan\frac{x}{2}+C.$$`, String.raw`$y=\dfrac{1}{3}(x-2)^3$`, String.raw`$=\tan x-\sec x+C$`, String.raw`$s(3)=27\ (\mathrm{m})$`],
      ans: 'C',
      exp: String.raw`把被积函数化为幂函数或基本初等函数形式，再用基本积分公式。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s19',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列不定积分：
$\int\cos^2\frac{x}{2}\mathrm{d}x$
______`,
      ans: String.raw`$\int\cos^2\dfrac{x}{2}\mathrm{d}x=\int\dfrac{1+\cos x}{2}\mathrm{d}x=\dfrac{x+\sin x}{2}+C$`,
      exp: String.raw`把被积函数化为幂函数或基本初等函数形式，再用基本积分公式。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s20',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\mathrm{d}x}{1+\cos 2x}$
（　）`,
      opts: [String.raw`$\int\dfrac{\mathrm{d}x}{1+\cos 2x}=\int\dfrac{\sec^2x}{2}\mathrm{d}x=\dfrac{\tan x}{2}+C$`, String.raw`$2\sqrt{x}-4\sqrt[4]{x}+4\ln(\sqrt[4]{x}+1)+C$`, String.raw`$\dfrac{1}{\sqrt{5}}\arctan\dfrac{3\tan\dfrac{x}{2}+1}{\sqrt{5}}+C$`, String.raw`$\dfrac{2}{\sqrt{3}}\arctan\dfrac{2\tan\dfrac{x}{2}+1}{\sqrt{3}}+C$`],
      ans: 'A',
      exp: String.raw`把被积函数化为幂函数或基本初等函数形式，再用基本积分公式。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s21',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\cos 2x}{\cos x-\sin x}\mathrm{d}x$
（　）`,
      opts: [String.raw`$\int\dfrac{\cos 2x}{\cos x-\sin x}\mathrm{d}x=\int\dfrac{\cos^2x-\sin^2x}{\cos x-\sin x}\mathrm{d}x=\sin x-\cos x+C$`, String.raw`$$\int\mathrm{e}^{ax}\cos bx\mathrm{d}x=\begin{cases}\dfrac{\sin bx}{b}+C, & b\neq0,\\[4pt] x+C, & b=0.\end{cases}$$`, String.raw`$\dfrac{\mathrm{d}}{\mathrm{d}x}\left(\arctan x+\dfrac{1}{x+1}+C\right)=\dfrac{1}{x^2+1}-\dfrac{1}{(x+1)^2}=\dfrac{2x}{(x^2+1)(x+1)^2}$`, String.raw`$\dfrac{\mathrm{d}}{\mathrm{d}x}\left[\dfrac{1}{2}\mathrm{e}^x(\sin x-\cos x)+C\right]=\dfrac{1}{2}\mathrm{e}^x(\sin x-\cos x)+\dfrac{1}{2}\mathrm{e}^x(\cos x+\sin x)=\mathrm{e}^x\sin x$`],
      ans: 'A',
      exp: String.raw`把被积函数化为幂函数或基本初等函数形式，再用基本积分公式。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s22',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{\cos 2x}{\cos^2 x\sin^2 x}\mathrm{d}x$
______`,
      ans: String.raw`$\int\dfrac{\cos 2x}{\cos^2x\sin^2x}\mathrm{d}x=\int\dfrac{\cos^2x-\sin^2x}{\cos^2x\sin^2x}\mathrm{d}x=\int\left(\csc^2x-\sec^2x\right)\mathrm{d}x$
$=\int\csc^2x\mathrm{d}x-\int\sec^2x\mathrm{d}x=-(\cot x+\tan x)+C$.`,
      exp: String.raw`把被积函数化为幂函数或基本初等函数形式，再用基本积分公式。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s23',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分：
$\int\cot^2 x\mathrm{d}x$
（　）`,
      opts: [String.raw`$-\sqrt{1+x-x^2}+\dfrac{1}{2}\arcsin\dfrac{2x-1}{\sqrt{5}}+C$`, String.raw`$\int\cot^2x\mathrm{d}x=\int\csc^2x\mathrm{d}x-\int\mathrm{d}x=-\cot x-x+C$`, String.raw`$2\sqrt{x}-4\sqrt[4]{x}+4\ln(\sqrt[4]{x}+1)+C$`, String.raw`$\dfrac{\mathrm{d}}{\mathrm{d}x}(x\sin x+\cos x+C)=\sin x+x\cos x-\sin x=x\cos x$`],
      ans: 'B',
      exp: String.raw`把被积函数化为幂函数或基本初等函数形式，再用基本积分公式。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s24',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分：
$\int\cos\theta(\tan\theta+\sec\theta)\mathrm{d}\theta$
（　）`,
      opts: [String.raw`$$\int\frac{\mathrm{d}x}{\sqrt{1+\mathrm{e}^x}}=\int\frac{2\mathrm{d}u}{u^2-1}=\ln\left|\frac{u-1}{u+1}\right|+C=\ln\frac{\sqrt{1+\mathrm{e}^x}-1}{\sqrt{1+\mathrm{e}^x}+1}+C.$$`, String.raw`$\dfrac{\mathrm{d}}{\mathrm{d}x}\left[\ln\left(x+\sqrt{x^2+1}\right)+C\right]=\dfrac{1}{x+\sqrt{x^2+1}}\cdot\left(1+\dfrac{x}{\sqrt{x^2+1}}\right)=\dfrac{1}{\sqrt{x^2+1}}$`, String.raw`$\int\cos\theta(\tan\theta+\sec\theta)\mathrm{d}\theta=\int\sin\theta\mathrm{d}\theta+\int\mathrm{d}\theta=-\cos\theta+\theta+C$`, String.raw`$\dfrac{\mathrm{d}}{\mathrm{d}x}\left(\dfrac{\sqrt{x^2-1}}{x}+C\right)=\dfrac{\dfrac{x}{\sqrt{x^2-1}}\cdot x-\sqrt{x^2-1}}{x^2}=\dfrac{1}{x^2\sqrt{x^2-1}}$`],
      ans: 'C',
      exp: String.raw`把被积函数化为幂函数或基本初等函数形式，再用基本积分公式。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s25',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{x^2}{x^2+1}\mathrm{d}x$
______`,
      ans: String.raw`$\int\dfrac{x^2}{x^2+1}\mathrm{d}x=\int\mathrm{d}x-\int\dfrac{1}{x^2+1}\mathrm{d}x=x-\arctan x+C$`,
      exp: String.raw`把被积函数化为幂函数或基本初等函数形式，再用基本积分公式。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q2-s26',
      src: 'ch4-1-q2',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分：
$\displaystyle\int\frac{3x^4+2x^2}{x^2+1}\mathrm{d}x$
（　）`,
      opts: [String.raw`$\int\dfrac{3x^4+2x^2}{x^2+1}\mathrm{d}x=\int 3x^2\mathrm{d}x-\int\mathrm{d}x+\int\dfrac{1}{x^2+1}\mathrm{d}x=x^3-x+\arctan x+C$`, String.raw`$\displaystyle\int\frac{\sin x\cos x}{1+\sin^4x}\mathrm{d}x=\frac{1}{2}\int\frac{\mathrm{d}(\sin^2x)}{1+\sin^4x}=\frac{\arctan(\sin^2x)}{2}+C.$`, String.raw`$\dfrac{\mathrm{d}}{\mathrm{d}x}\left[\dfrac{1}{2}\mathrm{e}^x(\sin x-\cos x)+C\right]=\dfrac{1}{2}\mathrm{e}^x(\sin x-\cos x)+\dfrac{1}{2}\mathrm{e}^x(\cos x+\sin x)=\mathrm{e}^x\sin x$`, String.raw`$\int\dfrac{\cos 2x}{\cos x-\sin x}\mathrm{d}x=\int\dfrac{\cos^2x-\sin^2x}{\cos x-\sin x}\mathrm{d}x=\sin x-\cos x+C$`],
      ans: 'A',
      exp: String.raw`把被积函数化为幂函数或基本初等函数形式，再用基本积分公式。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q3-s1',
      src: 'ch4-1-q3',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`含有未知函数的导数的方程称为微分方程，例如方程 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=f(x)$，其中 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$ 为未知函数的导数，$f(x)$ 为已知函数。如果将函数 $y=\varphi(x)$ 代入微分方程，使微分方程成为恒等式，那么函数 $y=\varphi(x)$ 就称为该微分方程的解。求下列微分方程满足所给条件的解：
$\dfrac{\mathrm{d}y}{\mathrm{d}x}=(x-2)^2$，$y\big|_{x=2}=0$
______`,
      ans: String.raw`$$y=\int(x-2)^2\mathrm{d}x=\frac{1}{3}(x-2)^3+C,$$
由 $\left.y\right|_{x=2}=0$，得 $C=0$，于是所求的解为 $y=\dfrac{1}{3}(x-2)^3$.`,
      exp: String.raw`原函数族相差常数；把所给函数求导验证满足方程。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q3-s2',
      src: 'ch4-1-q3',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 5,
      q: String.raw`含有未知函数的导数的方程称为微分方程，例如方程 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=f(x)$，其中 $\dfrac{\mathrm{d}y}{\mathrm{d}x}$ 为未知函数的导数，$f(x)$ 为已知函数。如果将函数 $y=\varphi(x)$ 代入微分方程，使微分方程成为恒等式，那么函数 $y=\varphi(x)$ 就称为该微分方程的解。求下列微分方程满足所给条件的解：
$\dfrac{\mathrm{d}^2x}{\mathrm{d}t^2}=\dfrac{2}{t^3}$，$\dfrac{\mathrm{d}x}{\mathrm{d}t}\bigg|_{t=1}=1$，$x\big|_{t=1}=1$
（　）`,
      opts: [String.raw`$s(3)=27\ (\mathrm{m})$`, String.raw`$$=x\tan\frac{x}{2}+C.$$`, String.raw`$x=\dfrac{1}{t}+2t-2$`, String.raw`$=\tan x-\sec x+C$`],
      ans: 'C',
      exp: String.raw`原函数族相差常数；把所给函数求导验证满足方程。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q4-s1',
      src: 'ch4-1-q4',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`汽车以 20 m/s 的速度在直道上行驶，刹车后匀减速行驶了 50 m 停住，求刹车加速度。可执行下列步骤：
求微分方程 $\dfrac{\mathrm{d}^2s}{\mathrm{d}t^2}=-k$ 满足条件 $\dfrac{\mathrm{d}s}{\mathrm{d}t}\bigg|_{t=0}=20$ 及 $s\big|_{t=0}=0$ 的解
______`,
      ans: String.raw`$\dfrac{\mathrm{d}s}{\mathrm{d}t}=\displaystyle\int -k\mathrm{d}t=-kt+C_1,$
由 $\left.\dfrac{\mathrm{d}s}{\mathrm{d}t}\right|_{t=0}=20$，得 $C_1=20$，故
$$\frac{\mathrm{d}s}{\mathrm{d}t}=-kt+20,$$
$$s=\int(-kt+20)\mathrm{d}t=-\frac{1}{2}kt^2+20t+C_2,$$
由 $\left.s\right|_{t=0}=0$，得 $C_2=0$，于是所求的解为
$$s=-\frac{1}{2}kt^2+20t.$$`,
      exp: String.raw`由 $s''=-k$ 两次积分，用初始条件定常数，再由滑行 $50\ \mathrm{m}$ 时速度为零求 $k$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q4-s2',
      src: 'ch4-1-q4',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 3,
      q: String.raw`汽车以 20 m/s 的速度在直道上行驶，刹车后匀减速行驶了 50 m 停住，求刹车加速度。可执行下列步骤：
求使 $\dfrac{\mathrm{d}s}{\mathrm{d}t}=0$ 的 $t$ 值及相应的 $s$ 值
（　）`,
      opts: [String.raw`$t=\dfrac{20}{k}$`, String.raw`$-4\ \mathrm{m/s^2}$`, String.raw`$x>0$`, String.raw`$s(3)=27\ (\mathrm{m})$`],
      ans: 'A',
      exp: String.raw`由 $s''=-k$ 两次积分，用初始条件定常数，再由滑行 $50\ \mathrm{m}$ 时速度为零求 $k$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q4-s3',
      src: 'ch4-1-q4',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 3,
      q: String.raw`汽车以 20 m/s 的速度在直道上行驶，刹车后匀减速行驶了 50 m 停住，求刹车加速度。可执行下列步骤：
求使 $s=50$ 的 $k$ 值
______`,
      ans: String.raw`根据题意，当 $t=\dfrac{20}{k}$ 时，$s=50$，即
$$-\frac{1}{2}k\left(\frac{20}{k}\right)^2+\frac{400}{k}=50,$$
解得 $k=4$，即得刹车加速度为 $-4\ \mathrm{m/s^2}$.`,
      exp: String.raw`由 $s''=-k$ 两次积分，用初始条件定常数，再由滑行 $50\ \mathrm{m}$ 时速度为零求 $k$。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q6-s1',
      src: 'ch4-1-q6',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'choice',
      score: 5,
      q: String.raw`一物体由静止开始运动，经 $t$ s 后的速度是 $3t^2$ m/s，问
在 3 s 后物体离开出发点的距离是多少？
（　）`,
      opts: [String.raw`$x=\dfrac{1}{t}+2t-2$`, String.raw`$$=x\tan\frac{x}{2}+C.$$`, String.raw`$s(3)=27\ (\mathrm{m})$`, String.raw`$=\tan x-\sec x+C$`],
      ans: 'C',
      exp: String.raw`由 $v=\dfrac{\mathrm{d}s}{\mathrm{d}t}=3t^2$ 积分得 $s=t^3$，再解方程。`,
      rubric: []
    },
    {
      id: 'o-ch4-1-q6-s2',
      src: 'ch4-1-q6',
      point: ['第4章 不定积分', '不定积分概念与性质'],
      type: 'fill',
      auto: false,
      score: 5,
      q: String.raw`一物体由静止开始运动，经 $t$ s 后的速度是 $3t^2$ m/s，问
物体走完 360 m 需要多少时间？
______`,
      ans: String.raw`由 $t^3=360$，得 $t=\sqrt[3]{360}\approx7.11\ (\mathrm{s})$.`,
      exp: String.raw`由 $v=\dfrac{\mathrm{d}s}{\mathrm{d}t}=3t^2$ 积分得 $s=t^3$，再解方程。`,
      rubric: []
    }
  ]
};
