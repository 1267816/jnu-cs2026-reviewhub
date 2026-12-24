/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch4-2',
  name: '习题4-2 换元积分法',
  questions: [
    {
      id: 'o-ch4-2-q2-s1',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\mathrm{e}^{5t}\mathrm{d}t$
（　）`,
      opts: [String.raw`$$\int \mathrm{e}^{5t}\mathrm{d}t=\frac{1}{5}\int \mathrm{e}^{u}\mathrm{d}u=\frac{1}{5}\mathrm{e}^{u}+C=\frac{1}{5}\mathrm{e}^{5t}+C.$$`, String.raw`$$=\frac{1}{2}\ln(x^2+2x+3)-\sqrt2\arctan\frac{x+1}{\sqrt2}+C.$$`, String.raw`$\dfrac{1}{3}x^3+\dfrac{1}{2}x^2+x+8\ln|x|-4\ln|x+1|-3\ln|x-1|+C$`, String.raw`$\displaystyle=\frac{1}{a}(-\cos ax)-b\mathrm{e}^{\frac{x}{b}}+C=-\frac{\cos ax}{a}-b\mathrm{e}^{\frac{x}{b}}+C.$`],
      ans: 'A',
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s2',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int(3-2x)^3\mathrm{d}x$
______`,
      ans: String.raw`令 $u=3-2x$，由第一类换元法得
$$\int (3-2x)^3\mathrm{d}x=-\frac{1}{2}\int u^3\mathrm{d}u=-\frac{u^4}{8}+C=-\frac{(3-2x)^4}{8}+C.$$`,
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s3',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\frac{\mathrm{d}x}{1-2x}$
（　）`,
      opts: [String.raw`$$\int (3-2x)^3\mathrm{d}x=-\frac{1}{2}\int u^3\mathrm{d}u=-\frac{u^4}{8}+C=-\frac{(3-2x)^4}{8}+C.$$`, String.raw`$\dfrac{3}{2}\sqrt[3]{(1+x)^2}-3\sqrt[3]{x+1}+3\ln\left|1+\sqrt[3]{1+x}\right|+C$`, String.raw`$$\int\frac{\mathrm{d}x}{1-2x}=-\frac{1}{2}\int\frac{\mathrm{d}u}{u}=-\frac{1}{2}\ln|u|+C=-\frac{1}{2}\ln|1-2x|+C.$$`, String.raw`$\int\dfrac{1+\ln x}{(x\ln x)^2}\mathrm{d}x=\int\dfrac{\mathrm{d}(x\ln x)}{(x\ln x)^2}=-\dfrac{1}{x\ln x}+C.$`],
      ans: 'C',
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s4',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\frac{\mathrm{d}x}{\sqrt[3]{2-3x}}$
______`,
      ans: String.raw`$\displaystyle\int\frac{\mathrm{d}x}{\sqrt[3]{2-3x}}=\int-\frac{1}{3}(2-3x)^{-\frac{1}{3}}\mathrm{d}(2-3x)$
$\displaystyle=-\frac{1}{3}\cdot\frac{3}{2}(2-3x)^{\frac{2}{3}}+C=-\frac{1}{2}(2-3x)^{\frac{2}{3}}+C.$`,
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s5',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\left(\sin ax-\mathrm{e}^{\frac{x}{b}}\right)\mathrm{d}x$
（　）`,
      opts: [String.raw`$\displaystyle=\frac{1}{a}(-\cos ax)-b\mathrm{e}^{\frac{x}{b}}+C=-\frac{\cos ax}{a}-b\mathrm{e}^{\frac{x}{b}}+C.$`, String.raw`$$\int \mathrm{e}^{5t}\mathrm{d}t=\frac{1}{5}\int \mathrm{e}^{u}\mathrm{d}u=\frac{1}{5}\mathrm{e}^{u}+C=\frac{1}{5}\mathrm{e}^{5t}+C.$$`, String.raw`$\displaystyle=-\frac{1}{3}\cdot\frac{3}{2}(2-3x)^{\frac{2}{3}}+C=-\frac{1}{2}(2-3x)^{\frac{2}{3}}+C.$`, String.raw`$$=\frac{1}{2}\ln(x^2+2x+3)-\sqrt2\arctan\frac{x+1}{\sqrt2}+C.$$`],
      ans: 'A',
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s6',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\frac{\sin\sqrt{t}}{\sqrt{t}}\mathrm{d}t$
______`,
      ans: String.raw`$\displaystyle\int\frac{\sin\sqrt{t}}{\sqrt{t}}\mathrm{d}t=2\int\sin\sqrt{t}\mathrm{d}\sqrt{t}=-2\cos\sqrt{t}+C.$`,
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s7',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int x\mathrm{e}^{-x^2}\mathrm{d}x$
（　）`,
      opts: [String.raw`$$=t-\frac{\sin t}{1+\cos t}+C=\arcsin x-\frac{x}{1+\sqrt{1-x^2}}+C.$$`, String.raw`$\dfrac{1}{2}x^2-\dfrac{2}{3}\sqrt{x^3}+x-4\sqrt{x}+4\ln(\sqrt{x}+1)+C$`, String.raw`$\displaystyle\int x\mathrm{e}^{-x^2}\mathrm{d}x=-\frac{1}{2}\int \mathrm{e}^{-x^2}\mathrm{d}(-x^2)=-\frac{1}{2}\mathrm{e}^{-x^2}+C.$`, String.raw`$-\dfrac{x+1}{x^2+x+1}-\dfrac{4}{\sqrt{3}}\arctan\dfrac{2x+1}{\sqrt{3}}+C$`],
      ans: 'C',
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s8',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int x\cos(x^2)\mathrm{d}x$
______`,
      ans: String.raw`$\displaystyle\int x\cos(x^2)\mathrm{d}x=\frac{1}{2}\int\cos(x^2)\mathrm{d}(x^2)=\frac{1}{2}\sin(x^2)+C.$`,
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s9',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\frac{x}{\sqrt{2-3x^2}}\mathrm{d}x$
（　）`,
      opts: [String.raw`$$=-\frac{1}{6}\cdot2\left(2-3x^2\right)^{\frac{1}{2}}+C=-\frac{\sqrt{2-3x^2}}{3}+C.$$`, String.raw`$$=\frac{1}{2}\ln(x^2+2x+3)-\sqrt2\arctan\frac{x+1}{\sqrt2}+C.$$`, String.raw`$\dfrac{1}{3}x^3+\dfrac{1}{2}x^2+x+8\ln|x|-4\ln|x+1|-3\ln|x-1|+C$`, String.raw`$\ln|x|-\dfrac{1}{2}\ln|x+1|-\dfrac{1}{4}\ln(x^2+1)-\dfrac{1}{2}\arctan x+C$`],
      ans: 'A',
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s10',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\frac{3x^3}{1-x^4}\mathrm{d}x$
______`,
      ans: String.raw`$\int\dfrac{3x^3}{1-x^4}\mathrm{d}x=-\dfrac{3}{4}\int\dfrac{1}{1-x^4}\mathrm{d}(1-x^4)=-\dfrac{3}{4}\ln|1-x^4|+C.$`,
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s11',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\frac{x+1}{x^2+2x+5}\mathrm{d}x$
（　）`,
      opts: [String.raw`$\int\dfrac{x^3}{9+x^2}\mathrm{d}x=\int x\mathrm{d}x-\dfrac{9}{2}\int\dfrac{\mathrm{d}(9+x^2)}{9+x^2}=\dfrac{x^2}{2}-\dfrac{9}{2}\ln(9+x^2)+C.$`, String.raw`$\int\dfrac{\mathrm{d}x}{(\arcsin x)^2\sqrt{1-x^2}}=\int\dfrac{\mathrm{d}(\arcsin x)}{(\arcsin x)^2}=-\dfrac{1}{\arcsin x}+C.$`, String.raw`$\int\dfrac{x+1}{x^2+2x+5}\mathrm{d}x=\dfrac{1}{2}\int\dfrac{\mathrm{d}(x^2+2x+5)}{x^2+2x+5}=\dfrac{1}{2}\ln(x^2+2x+5)+C.$`, String.raw`$$\int\frac{x^3+1}{(x^2+1)^2}\mathrm{d}x=\frac{1+x}{2(1+x^2)}+\frac{1}{2}\ln(1+x^2)+\frac{1}{2}\arctan x+C.$$`],
      ans: 'C',
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s12',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\cos^2(\omega t+\varphi)\sin(\omega t+\varphi)\mathrm{d}t$
______`,
      ans: String.raw`$\int\cos^2(\omega t+\varphi)\sin(\omega t+\varphi)\mathrm{d}t=-\dfrac{1}{\omega}\int\cos^2(\omega t+\varphi)\mathrm{d}[\cos(\omega t+\varphi)]$
$$=-\frac{1}{3\omega}\cos^3(\omega t+\varphi)+C.$$`,
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s13',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\frac{\sin x}{\cos^3 x}\mathrm{d}x$
（　）`,
      opts: [String.raw`$\int\dfrac{\sin x}{\cos^3x}\mathrm{d}x=-\int\dfrac{1}{\cos^3x}\mathrm{d}(\cos x)=\dfrac{1}{2\cos^2x}+C.$`, String.raw`$-\dfrac{x+1}{x^2+x+1}-\dfrac{4}{\sqrt{3}}\arctan\dfrac{2x+1}{\sqrt{3}}+C$`, String.raw`$\displaystyle\int x\cos(x^2)\mathrm{d}x=\frac{1}{2}\int\cos(x^2)\mathrm{d}(x^2)=\frac{1}{2}\sin(x^2)+C.$`, String.raw`$\int\cos^3x\mathrm{d}x=\int(1-\sin^2x)\mathrm{d}(\sin x)=\sin x-\dfrac{1}{3}\sin^3x+C.$`],
      ans: 'A',
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s14',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\frac{\sin x+\cos x}{\sqrt[3]{\sin x-\cos x}}\mathrm{d}x$
______`,
      ans: String.raw`$\int\dfrac{\sin x+\cos x}{\sqrt[3]{\sin x-\cos x}}\mathrm{d}x=\int\dfrac{\mathrm{d}(\sin x-\cos x)}{\sqrt[3]{\sin x-\cos x}}=\dfrac{3}{2}(\sin x-\cos x)^{\frac{2}{3}}+C.$`,
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s15',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\tan^{10}x\cdot\sec^2 x\mathrm{d}x$
（　）`,
      opts: [String.raw`$$\int (3-2x)^3\mathrm{d}x=-\frac{1}{2}\int u^3\mathrm{d}u=-\frac{u^4}{8}+C=-\frac{(3-2x)^4}{8}+C.$$`, String.raw`$$\int\frac{\mathrm{d}x}{1-2x}=-\frac{1}{2}\int\frac{\mathrm{d}u}{u}=-\frac{1}{2}\ln|u|+C=-\frac{1}{2}\ln|1-2x|+C.$$`, String.raw`$\int\tan^{10}x\cdot\sec^2x\mathrm{d}x=\int\tan^{10}x\mathrm{d}(\tan x)=\dfrac{1}{11}\tan^{11}x+C.$`, String.raw`$\dfrac{3}{2}\sqrt[3]{(1+x)^2}-3\sqrt[3]{x+1}+3\ln\left|1+\sqrt[3]{1+x}\right|+C$`],
      ans: 'C',
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s16',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\frac{\mathrm{d}x}{x\ln x\ln\ln x}$
______`,
      ans: String.raw`$\int\dfrac{\mathrm{d}x}{x\ln x\ln\ln x}=\int\dfrac{\mathrm{d}(\ln x)}{\ln x\ln\ln x}=\int\dfrac{\mathrm{d}(\ln\ln x)}{\ln\ln x}=\ln|\ln\ln x|+C.$`,
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s17',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\frac{\mathrm{d}x}{(\arcsin x)^2\sqrt{1-x^2}}$
（　）`,
      opts: [String.raw`$\int\dfrac{\mathrm{d}x}{(\arcsin x)^2\sqrt{1-x^2}}=\int\dfrac{\mathrm{d}(\arcsin x)}{(\arcsin x)^2}=-\dfrac{1}{\arcsin x}+C.$`, String.raw`$\int\dfrac{x+1}{x^2+2x+5}\mathrm{d}x=\dfrac{1}{2}\int\dfrac{\mathrm{d}(x^2+2x+5)}{x^2+2x+5}=\dfrac{1}{2}\ln(x^2+2x+5)+C.$`, String.raw`$\int\dfrac{x^3}{9+x^2}\mathrm{d}x=\int x\mathrm{d}x-\dfrac{9}{2}\int\dfrac{\mathrm{d}(9+x^2)}{9+x^2}=\dfrac{x^2}{2}-\dfrac{9}{2}\ln(9+x^2)+C.$`, String.raw`$$\int\frac{x^3+1}{(x^2+1)^2}\mathrm{d}x=\frac{1+x}{2(1+x^2)}+\frac{1}{2}\ln(1+x^2)+\frac{1}{2}\arctan x+C.$$`],
      ans: 'A',
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s18',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\frac{10^{2\arccos x}}{\sqrt{1-x^2}}\mathrm{d}x$.
______`,
      ans: String.raw`$\int\dfrac{10^{2\arccos x}}{\sqrt{1-x^2}}\mathrm{d}x=\int-10^{2\arccos x}\mathrm{d}(\arccos x)=-\dfrac{10^{2\arccos x}}{2\ln 10}+C.$`,
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s19',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\tan\sqrt{1+x^2}\cdot\frac{x\mathrm{d}x}{\sqrt{1+x^2}}$
（　）`,
      opts: [String.raw`$$=-\frac{1}{24}\sin 12x+\frac{1}{4}\sin 2x+C.$$`, String.raw`$$=\frac{2}{3}\ln|x-2|+\frac{1}{3}\ln|x+1|+C.$$`, String.raw`$$=-\ln\left|\cos\sqrt{1+x^2}\right|+C.$$`, String.raw`$2\mathrm{e}^{\sqrt{x}}\left(\sqrt{x}-1\right)+C$`],
      ans: 'C',
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s20',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\frac{\arctan\sqrt{x}}{\sqrt{x}(1+x)}\mathrm{d}x$
______`,
      ans: String.raw`$\int\dfrac{\arctan\sqrt{x}}{\sqrt{x}(1+x)}\mathrm{d}x=\int\dfrac{2\arctan\sqrt{x}}{1+x}\mathrm{d}\sqrt{x}=\int2\arctan\sqrt{x}\mathrm{d}(\arctan\sqrt{x})$
$$=(\arctan\sqrt{x})^2+C.$$`,
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s21',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\frac{1+\ln x}{(x\ln x)^2}\mathrm{d}x$
（　）`,
      opts: [String.raw`$\int\dfrac{1+\ln x}{(x\ln x)^2}\mathrm{d}x=\int\dfrac{\mathrm{d}(x\ln x)}{(x\ln x)^2}=-\dfrac{1}{x\ln x}+C.$`, String.raw`$$\int (3-2x)^3\mathrm{d}x=-\frac{1}{2}\int u^3\mathrm{d}u=-\frac{u^4}{8}+C=-\frac{(3-2x)^4}{8}+C.$$`, String.raw`$$\int\frac{\mathrm{d}x}{1-2x}=-\frac{1}{2}\int\frac{\mathrm{d}u}{u}=-\frac{1}{2}\ln|u|+C=-\frac{1}{2}\ln|1-2x|+C.$$`, String.raw`$\dfrac{3}{2}\sqrt[3]{(1+x)^2}-3\sqrt[3]{x+1}+3\ln\left|1+\sqrt[3]{1+x}\right|+C$`],
      ans: 'A',
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s22',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\frac{\mathrm{d}x}{\sin x\cos x}$
______`,
      ans: String.raw`$\int\dfrac{\mathrm{d}x}{\sin x\cos x}=\int\csc 2x\mathrm{d}(2x)=\ln|\csc 2x-\cot 2x|+C=\ln|\tan x|+C.$`,
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s23',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\frac{\ln\tan x}{\cos x\sin x}\mathrm{d}x$
（　）`,
      opts: [String.raw`$\ln\left|1+\tan\dfrac{x}{2}\right|+C$`, String.raw`$\ln|x-2|+\ln|x+5|+C$`, String.raw`$$=\frac{(\ln\tan x)^2}{2}+C.$$`, String.raw`$\arctan x-\dfrac{1}{x^2+1}+C$`],
      ans: 'C',
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s24',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\cos^3 x\mathrm{d}x$
______`,
      ans: String.raw`$\int\cos^3x\mathrm{d}x=\int(1-\sin^2x)\mathrm{d}(\sin x)=\sin x-\dfrac{1}{3}\sin^3x+C.$`,
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s25',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\cos^2(\omega t+\varphi)\mathrm{d}t$
（　）`,
      opts: [String.raw`$\int\cos^2(\omega t+\varphi)\mathrm{d}t=\int\dfrac{\cos 2(\omega t+\varphi)+1}{2}\mathrm{d}t=\dfrac{\sin 2(\omega t+\varphi)}{4\omega}+\dfrac{t}{2}+C.$`, String.raw`$\int\dfrac{\mathrm{d}x}{2x^2-1}=\dfrac{1}{2}\int\left(\dfrac{1}{\sqrt{2}x-1}-\dfrac{1}{\sqrt{2}x+1}\right)\mathrm{d}x=\dfrac{1}{2\sqrt{2}}\ln\left|\dfrac{\sqrt{2}x-1}{\sqrt{2}x+1}\right|+C.$`, String.raw`$\int\dfrac{\sin x+\cos x}{\sqrt[3]{\sin x-\cos x}}\mathrm{d}x=\int\dfrac{\mathrm{d}(\sin x-\cos x)}{\sqrt[3]{\sin x-\cos x}}=\dfrac{3}{2}(\sin x-\cos x)^{\frac{2}{3}}+C.$`, String.raw`$\int\dfrac{\mathrm{d}x}{1+\sqrt{2x}}\stackrel{x=\frac{u^2}{2}}{=}\int\dfrac{u\mathrm{d}u}{1+u}=u-\ln(1+u)+C=\sqrt{2x}-\ln(1+\sqrt{2x})+C.$`],
      ans: 'A',
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s26',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\sin 2x\cos 3x\mathrm{d}x$
______`,
      ans: String.raw`$\int\sin 2x\cos 3x\mathrm{d}x=\int\dfrac{1}{2}(\sin 5x-\sin x)\mathrm{d}x=-\dfrac{1}{10}\cos 5x+\dfrac{1}{2}\cos x+C.$`,
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s27',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\cos x\cos\frac{x}{2}\mathrm{d}x$
（　）`,
      opts: [String.raw`$$=(\arctan\sqrt{x})^2+C.$$`, String.raw`$$=\frac{1}{3}\ln\left|\frac{x-2}{x+1}\right|+C.$$`, String.raw`$$=\frac{1}{3}\sin\frac{3}{2}x+\sin\frac{1}{2}x+C.$$`, String.raw`$\dfrac{1}{x+1}+\dfrac{1}{2}\ln|x^2-1|+C$`],
      ans: 'C',
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s28',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\sin 5x\sin 7x\mathrm{d}x$
______`,
      ans: String.raw`$\int\sin 5x\sin 7x\mathrm{d}x=\int-\dfrac{1}{2}(\cos 12x-\cos 2x)\mathrm{d}x$
$$=-\frac{1}{24}\sin 12x+\frac{1}{4}\sin 2x+C.$$`,
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s29',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\tan^3 x\sec x\mathrm{d}x$
（　）`,
      opts: [String.raw`$\int\tan^3x\sec x\mathrm{d}x=\int(\sec^2x-1)\mathrm{d}(\sec x)=\dfrac{1}{3}\sec^3x-\sec x+C.$`, String.raw`$$\int\frac{\mathrm{d}x}{x+\sqrt{1-x^2}}=\frac{1}{2}\left(\arcsin x+\ln\left|x+\sqrt{1-x^2}\right|\right)+C.$$`, String.raw`$-\dfrac{1}{2}\ln\dfrac{x^2+1}{x^2+x+1}+\dfrac{\sqrt{3}}{3}\arctan\dfrac{2x+1}{\sqrt{3}}+C$`, String.raw`$$\int (3-2x)^3\mathrm{d}x=-\frac{1}{2}\int u^3\mathrm{d}u=-\frac{u^4}{8}+C=-\frac{(3-2x)^4}{8}+C.$$`],
      ans: 'A',
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s30',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\frac{\mathrm{d}x}{\mathrm{e}^x+\mathrm{e}^{-x}}$
______`,
      ans: String.raw`$\int\dfrac{\mathrm{d}x}{\mathrm{e}^x+\mathrm{e}^{-x}}=\int\dfrac{\mathrm{e}^x\mathrm{d}x}{\mathrm{e}^{2x}+1}=\int\dfrac{\mathrm{d}(\mathrm{e}^x)}{\mathrm{e}^{2x}+1}=\arctan(\mathrm{e}^x)+C.$`,
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s31',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\frac{1-x}{\sqrt{9-4x^2}}\mathrm{d}x$
（　）`,
      opts: [String.raw`$$=-\frac{1}{3\omega}\cos^3(\omega t+\varphi)+C.$$`, String.raw`$$\int\frac{\mathrm{d}x}{x\sqrt{x^2-1}}=-\arcsin\frac{1}{|x|}+C.$$`, String.raw`$$=\frac{\arcsin\frac{2x}{3}}{2}+\frac{\sqrt{9-4x^2}}{4}+C.$$`, String.raw`$\dfrac{1}{\sqrt{2}}\arctan\dfrac{\tan\dfrac{x}{2}}{\sqrt{2}}+C$`],
      ans: 'C',
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s32',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\frac{x^3}{9+x^2}\mathrm{d}x$
______`,
      ans: String.raw`$\int\dfrac{x^3}{9+x^2}\mathrm{d}x=\int x\mathrm{d}x-\dfrac{9}{2}\int\dfrac{\mathrm{d}(9+x^2)}{9+x^2}=\dfrac{x^2}{2}-\dfrac{9}{2}\ln(9+x^2)+C.$`,
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s33',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\frac{\mathrm{d}x}{2x^2-1}$
（　）`,
      opts: [String.raw`$\int\dfrac{\mathrm{d}x}{2x^2-1}=\dfrac{1}{2}\int\left(\dfrac{1}{\sqrt{2}x-1}-\dfrac{1}{\sqrt{2}x+1}\right)\mathrm{d}x=\dfrac{1}{2\sqrt{2}}\ln\left|\dfrac{\sqrt{2}x-1}{\sqrt{2}x+1}\right|+C.$`, String.raw`$\int\dfrac{\sin x+\cos x}{\sqrt[3]{\sin x-\cos x}}\mathrm{d}x=\int\dfrac{\mathrm{d}(\sin x-\cos x)}{\sqrt[3]{\sin x-\cos x}}=\dfrac{3}{2}(\sin x-\cos x)^{\frac{2}{3}}+C.$`, String.raw`$\int\cos^2(\omega t+\varphi)\mathrm{d}t=\int\dfrac{\cos 2(\omega t+\varphi)+1}{2}\mathrm{d}t=\dfrac{\sin 2(\omega t+\varphi)}{4\omega}+\dfrac{t}{2}+C.$`, String.raw`$\int\dfrac{\mathrm{d}x}{1+\sqrt{2x}}\stackrel{x=\frac{u^2}{2}}{=}\int\dfrac{u\mathrm{d}u}{1+u}=u-\ln(1+u)+C=\sqrt{2x}-\ln(1+\sqrt{2x})+C.$`],
      ans: 'A',
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s34',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\frac{\mathrm{d}x}{(x+1)(x-2)}$
______`,
      ans: String.raw`$\int\dfrac{\mathrm{d}x}{(x+1)(x-2)}=\int\dfrac{1}{3}\left(\dfrac{1}{x-2}-\dfrac{1}{x+1}\right)\mathrm{d}x$
$$=\frac{1}{3}\ln\left|\frac{x-2}{x+1}\right|+C.$$`,
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s35',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\frac{x}{x^2-x-2}\mathrm{d}x$
（　）`,
      opts: [String.raw`$$=-\frac{1}{24}\sin 12x+\frac{1}{4}\sin 2x+C.$$`, String.raw`$$=-\ln\left|\cos\sqrt{1+x^2}\right|+C.$$`, String.raw`$$=\frac{2}{3}\ln|x-2|+\frac{1}{3}\ln|x+1|+C.$$`, String.raw`$-\dfrac{3}{2}\sqrt[3]{\dfrac{x+1}{x-1}}+C$`],
      ans: 'C',
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s36',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\frac{x^2\mathrm{d}x}{\sqrt{a^2-x^2}}$（$a>0$）
______`,
      ans: String.raw`设 $x=a\sin u\left(-\dfrac{\pi}{2}<u<\dfrac{\pi}{2}\right)$，则 $\sqrt{a^2-x^2}=a\cos u$，$\mathrm{d}x=a\cos u\mathrm{d}u$，于是
$$\int\frac{x^2\mathrm{d}x}{\sqrt{a^2-x^2}}=\int a^2\sin^2u\mathrm{d}u=a^2\int\frac{1-\cos 2u}{2}\mathrm{d}u$$
$$=\frac{a^2}{2}\left(u-\frac{\sin 2u}{2}\right)+C$$
$$=\frac{a^2}{2}\arcsin\frac{x}{a}-\frac{x\sqrt{a^2-x^2}}{2}+C.$$`,
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s37',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\frac{\mathrm{d}x}{x\sqrt{x^2-1}}$
（　）`,
      opts: [String.raw`$$\int\frac{\mathrm{d}x}{x\sqrt{x^2-1}}=-\arcsin\frac{1}{|x|}+C.$$`, String.raw`$$=-\frac{1}{3\omega}\cos^3(\omega t+\varphi)+C.$$`, String.raw`$$=\frac{\arcsin\frac{2x}{3}}{2}+\frac{\sqrt{9-4x^2}}{4}+C.$$`, String.raw`$\dfrac{1}{\sqrt{5}}\arctan\dfrac{3\tan\dfrac{x}{2}+1}{\sqrt{5}}+C$`],
      ans: 'A',
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s38',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\frac{\mathrm{d}x}{\sqrt{(x^2+1)^3}}$
______`,
      ans: String.raw`设 $x=\tan u\left(-\dfrac{\pi}{2}<u<\dfrac{\pi}{2}\right)$，则 $\sqrt{x^2+1}=\sec u,\mathrm{d}x=\sec^2u\mathrm{d}u$，于是
$$\int\frac{\mathrm{d}x}{\sqrt{(x^2+1)^3}}=\int\cos u\mathrm{d}u=\sin u+C=\frac{x}{\sqrt{1+x^2}}+C.$$`,
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s39',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\frac{\sqrt{x^2-9}}{x}\mathrm{d}x$
（　）`,
      opts: [String.raw`$-\dfrac{x+1}{x^2+x+1}-\dfrac{4}{\sqrt{3}}\arctan\dfrac{2x+1}{\sqrt{3}}+C$`, String.raw`$$=t-\frac{\sin t}{1+\cos t}+C=\arcsin x-\frac{x}{1+\sqrt{1-x^2}}+C.$$`, String.raw`$\int\dfrac{\sqrt{x^2-9}}{x}\mathrm{d}x=\sqrt{x^2-9}-3\arccos\dfrac{3}{|x|}+C.$`, String.raw`$\dfrac{1}{2}x^2-\dfrac{2}{3}\sqrt{x^3}+x-4\sqrt{x}+4\ln(\sqrt{x}+1)+C$`],
      ans: 'C',
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s40',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'fill',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\frac{\mathrm{d}x}{1+\sqrt{2x}}$
______`,
      ans: String.raw`$\int\dfrac{\mathrm{d}x}{1+\sqrt{2x}}\stackrel{x=\frac{u^2}{2}}{=}\int\dfrac{u\mathrm{d}u}{1+u}=u-\ln(1+u)+C=\sqrt{2x}-\ln(1+\sqrt{2x})+C.$`,
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s41',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\frac{\mathrm{d}x}{1+\sqrt{1-x^2}}$
（　）`,
      opts: [String.raw`$$=t-\frac{\sin t}{1+\cos t}+C=\arcsin x-\frac{x}{1+\sqrt{1-x^2}}+C.$$`, String.raw`$\dfrac{1}{2}x^2-\dfrac{2}{3}\sqrt{x^3}+x-4\sqrt{x}+4\ln(\sqrt{x}+1)+C$`, String.raw`$\displaystyle\int x\mathrm{e}^{-x^2}\mathrm{d}x=-\frac{1}{2}\int \mathrm{e}^{-x^2}\mathrm{d}(-x^2)=-\frac{1}{2}\mathrm{e}^{-x^2}+C.$`, String.raw`$-\dfrac{x+1}{x^2+x+1}-\dfrac{4}{\sqrt{3}}\arctan\dfrac{2x+1}{\sqrt{3}}+C$`],
      ans: 'A',
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s42',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\frac{\mathrm{d}x}{x+\sqrt{1-x^2}}$
______`,
      ans: String.raw`设 $x=\sin t\left(-\dfrac{\pi}{4}<t<\dfrac{\pi}{2}\right)$，则 $\sqrt{1-x^2}=\cos t,\mathrm{d}x=\cos t\mathrm{d}t$，于是
$$\int\frac{\mathrm{d}x}{x+\sqrt{1-x^2}}=\int\frac{\cos t\mathrm{d}t}{\sin t+\cos t},$$
记 $I_1=\displaystyle\int\dfrac{\cos t\mathrm{d}t}{\sin t+\cos t},I_2=\displaystyle\int\dfrac{\sin t\mathrm{d}t}{\sin t+\cos t}$，利用
$$I_1+I_2=\int\mathrm{d}t=t+C,$$
$$I_1-I_2=\int\frac{\cos t-\sin t}{\sin t+\cos t}\mathrm{d}t=\int\frac{\mathrm{d}(\sin t+\cos t)}{\sin t+\cos t}=\ln|\sin t+\cos t|+C,$$
求得
$$I_1=\int\frac{\cos t\mathrm{d}t}{\sin t+\cos t}=\frac{1}{2}\left(t+\ln|\sin t+\cos t|\right)+C,$$
即求得在 $\left(-\dfrac{\sqrt2}{2},1\right)$ 内，有
$$\int\frac{\mathrm{d}x}{x+\sqrt{1-x^2}}=\frac{1}{2}\left(\arcsin x+\ln\left|x+\sqrt{1-x^2}\right|\right)+C;$$
再设 $x=\sin t\left(-\dfrac{\pi}{2}<t<-\dfrac{\pi}{4}\right)$，重复上面的过程，可得在 $\left(-1,-\dfrac{\sqrt2}{2}\right)$ 内有与上面不定积分形式相同的结果. 从而在 $\left(-1,-\dfrac{\sqrt2}{2}\right)$ 或 $\left(-\dfrac{\sqrt2}{2},1\right)$ 内，有
$$\int\frac{\mathrm{d}x}{x+\sqrt{1-x^2}}=\frac{1}{2}\left(\arcsin x+\ln\left|x+\sqrt{1-x^2}\right|\right)+C.$$`,
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s43',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'choice',
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\frac{x-1}{x^2+2x+3}\mathrm{d}x$
（　）`,
      opts: [String.raw`$\dfrac{1}{3}x^3+\dfrac{1}{2}x^2+x+8\ln|x|-4\ln|x+1|-3\ln|x-1|+C$`, String.raw`$\ln|x|-\dfrac{1}{2}\ln|x+1|-\dfrac{1}{4}\ln(x^2+1)-\dfrac{1}{2}\arctan x+C$`, String.raw`$$=\frac{1}{2}\ln(x^2+2x+3)-\sqrt2\arctan\frac{x+1}{\sqrt2}+C.$$`, String.raw`$$\int \mathrm{e}^{5t}\mathrm{d}t=\frac{1}{5}\int \mathrm{e}^{u}\mathrm{d}u=\frac{1}{5}\mathrm{e}^{u}+C=\frac{1}{5}\mathrm{e}^{5t}+C.$$`],
      ans: 'C',
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    },
    {
      id: 'o-ch4-2-q2-s44',
      src: 'ch4-2-q2',
      point: ['第4章 不定积分', '换元积分法'],
      type: 'fill',
      auto: false,
      score: 1,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
$\displaystyle\int\frac{x^3+1}{(x^2+1)^2}\mathrm{d}x$.
______`,
      ans: String.raw`设 $x=\tan t\left(-\dfrac{\pi}{2}<t<\dfrac{\pi}{2}\right)$，则 $x^2+1=\sec^2t,\mathrm{d}x=\sec^2t\mathrm{d}t$，于是
$$\int\frac{x^3+1}{(x^2+1)^2}\mathrm{d}x=\int\frac{\tan^3t+1}{\sec^2t}\mathrm{d}t$$
$$=\int\frac{\cos^2t-1}{\cos t}\mathrm{d}(\cos t)+\int\frac{1+\cos 2t}{2}\mathrm{d}t$$
$$=\frac{1}{2}\cos^2t-\ln\cos t+\frac{t}{2}+\frac{1}{4}\sin 2t+C$$
$$=\frac{1}{2}\cos^2t-\ln\cos t+\frac{t}{2}+\frac{1}{2}\sin t\cos t+C.$$
按 $\tan t=x$ 作辅助三角形（图4-3），便有
$\cos t=\dfrac{1}{\sqrt{1+x^2}},\quad\sin t=\dfrac{x}{\sqrt{1+x^2}},$
于是
$$\int\frac{x^3+1}{(x^2+1)^2}\mathrm{d}x=\frac{1+x}{2(1+x^2)}+\frac{1}{2}\ln(1+x^2)+\frac{1}{2}\arctan x+C.$$`,
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      rubric: [],
      fig: 'assets/img/fig4-3.png'
    }
  ]
};
