/* 高等数学第4章 总习题四。（4题）。 */
export default {
  id: 'ch4-6',
  name: '总习题四',
  questions: [
    {
      id: 'ch4-6-q1',
      point: ['第4章 不定积分', '基本积分与分部积分（填空）'],
      type: 'calc',
      score: 10,
      q: String.raw`填空：
(1) $\displaystyle\int x^3\mathrm{e}^x\mathrm{d}x=$ ________.
(2) $\displaystyle\int\frac{x+5}{x^2-6x+13}\mathrm{d}x=$ ________.`,
      ans: String.raw`(1) $\displaystyle\int x^3\mathrm{e}^x\mathrm{d}x=\int x^3\mathrm{d}(\mathrm{e}^x)=x^3\mathrm{e}^x-3\int x^2\mathrm{d}(\mathrm{e}^x)$
$$=x^3\mathrm{e}^x-3\left[x^2\mathrm{e}^x-\int 2x\mathrm{d}(\mathrm{e}^x)\right]=x^3\mathrm{e}^x-3x^2\mathrm{e}^x+6\left(x\mathrm{e}^x-\int\mathrm{e}^x\mathrm{d}x\right)$$
$$=x^3\mathrm{e}^x-3x^2\mathrm{e}^x+6x\mathrm{e}^x-6\mathrm{e}^x+C,$$
因此，应填 $x^3\mathrm{e}^x-3x^2\mathrm{e}^x+6x\mathrm{e}^x-6\mathrm{e}^x+C$.
(2) $\displaystyle\int\frac{x+5}{x^2-6x+13}\mathrm{d}x=\frac{1}{2}\int\frac{(x^2-6x+13)'}{x^2-6x+13}\mathrm{d}x+\int\frac{8}{x^2-6x+13}\mathrm{d}x$
$$=\frac{1}{2}\ln(x^2-6x+13)+\int\frac{8}{(x-3)^2+4}\mathrm{d}x$$
$$=\frac{1}{2}\ln(x^2-6x+13)+4\arctan\frac{x-3}{2}+C,$$
因此，应填 $\dfrac{1}{2}\ln(x^2-6x+13)+4\arctan\dfrac{x-3}{2}+C$.`,
      exp: String.raw`(1) 对 $x^3e^x$ 多次分部积分；(2) 分母配方为 $(x-3)^2+4$，分子凑成 $(x-3)+8$ 后拆项积分。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch4-6-q2',
      point: ['第4章 不定积分', '原函数与不定积分的概念辨析'],
      type: 'calc',
      score: 10,
      q: String.raw`以下两题中给出了四个结论，从中选出一个正确的结论：
(1) 已知 $f'(x)=\dfrac{1}{x(1+2\ln x)}$，且 $f(1)=1$，则 $f(x)$ 等于（　　）；
(A) $\ln(1+2\ln x)+1$　　(B) $\dfrac{1}{2}\ln(1+2\ln x)+1$
(C) $\dfrac{1}{2}\ln(1+2\ln x)+\dfrac{1}{2}$　　(D) $2\ln(1+2\ln x)+1$
(2) 在下列等式中，正确的结果是（　　）.
(A) $\displaystyle\int f'(x)\mathrm{d}x=f(x)$　　(B) $\displaystyle\int\mathrm{d}f(x)=f(x)$
(C) $\dfrac{\mathrm{d}}{\mathrm{d}x}\displaystyle\int f(x)\mathrm{d}x=f(x)$　　(D) $\mathrm{d}\displaystyle\int f(x)\mathrm{d}x=f(x)$`,
      ans: String.raw`(1) 由微积分基本定理，有
$f(x)-f(1)=\displaystyle\int_1^x f'(t)\mathrm{d}t=\int_1^x\frac{1}{t(1+2\ln t)}\mathrm{d}t=\frac{1}{2}\int_1^x\frac{1}{1+2\ln t}\mathrm{d}(1+2\ln t)$
$$=\frac{1}{2}\left[\ln(1+2\ln t)\right]_1^x=\frac{1}{2}\ln(1+2\ln x),$$
根据条件 $f(1)=1$，得 $f(x)=\dfrac{1}{2}\ln(1+2\ln x)+1$. 故选(B).
(2) 根据微分运算与积分运算的关系，可知
$$\int\mathrm{d}f(x)=\int f'(x)\mathrm{d}x=f(x)+C,$$
$$\frac{\mathrm{d}}{\mathrm{d}x}\int f(x)\mathrm{d}x=f(x),$$
$$\mathrm{d}\int f(x)\mathrm{d}x=\left(\frac{\mathrm{d}}{\mathrm{d}x}\int f(x)\mathrm{d}x\right)\mathrm{d}x=f(x)\mathrm{d}x,$$
故选(C).`,
      exp: String.raw`由 $F'(x)=f(x)$ 逆推 $f(x)$，注意积分常数由初值条件确定；不定积分结果相差常数 $C$。`,
      rubric: [
        {text: String.raw`第(1)小题正确`, score: 5},
        {text: String.raw`第(2)小题正确`, score: 5}
      ]
    },
    {
      id: 'ch4-6-q3',
      point: ['第4章 不定积分', '原函数与分部积分'],
      type: 'calc',
      score: 8,
      q: String.raw`已知 $\dfrac{\sin x}{x}$ 是 $f(x)$ 的一个原函数，求 $\displaystyle\int x^3 f'(x)\mathrm{d}x$.`,
      ans: String.raw`根据条件，有 $\displaystyle\int f(x)\mathrm{d}x=\frac{\sin x}{x}+C$，即 $f(x)=\left(\dfrac{\sin x}{x}\right)'=\dfrac{x\cos x-\sin x}{x^2}$，因此
$$\int x^3f'(x)\mathrm{d}x=x^3f(x)-\int 3x^2f(x)\mathrm{d}x=x(x\cos x-\sin x)-3\int x^2\mathrm{d}\left(\frac{\sin x}{x}\right)$$
$$=x^2\cos x-x\sin x-3\left(x^2\cdot\frac{\sin x}{x}-\int\frac{\sin x}{x}\cdot 2x\mathrm{d}x\right)$$
$$=x^2\cos x-4x\sin x-6\cos x+C.$$`,
      exp: String.raw`由 $\dfrac{\sin x}{x}$ 是原函数得 $f(x)=\left(\dfrac{\sin x}{x}\right)'$，再用分部积分把 $f'(x)$ 转成 $f(x)$ 的积分。`,
      rubric: [
        {text: String.raw`主要步骤与变形正确`, score: 5},
        {text: String.raw`最终结果正确`, score: 3}
      ]
    },
    {
      id: 'ch4-6-q4',
      point: ['第4章 不定积分', '不定积分综合'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列不定积分（其中 $a,b$ 为常数）：
(1) $\displaystyle\int\frac{\mathrm{d}x}{\mathrm{e}^x-\mathrm{e}^{-x}}$；
(2) $\displaystyle\int\frac{x}{(1-x)^3}\mathrm{d}x$；
(3) $\displaystyle\int\frac{x^2}{a^6-x^6}\mathrm{d}x\ (a>0)$；
(4) $\displaystyle\int\frac{1+\cos x}{x+\sin x}\mathrm{d}x$；
(5) $\displaystyle\int\frac{\ln\ln x}{x}\mathrm{d}x$；
(6) $\displaystyle\int\frac{\sin x\cos x}{1+\sin^4 x}\mathrm{d}x$；
(7) $\displaystyle\int\tan^4 x\mathrm{d}x$；
(8) $\displaystyle\int\sin x\sin 2x\sin 3x\mathrm{d}x$；
(9) $\displaystyle\int\frac{\mathrm{d}x}{x(x^6+4)}$；
(10) $\displaystyle\int\sqrt{\frac{a+x}{a-x}}\mathrm{d}x\ (a>0)$；
(11) $\displaystyle\int\frac{\mathrm{d}x}{\sqrt{x(1+x)}}$；
(12) $\displaystyle\int x\cos^2 x\mathrm{d}x$；
(13) $\displaystyle\int\mathrm{e}^{ax}\cos bx\mathrm{d}x$；
(14) $\displaystyle\int\frac{\mathrm{d}x}{\sqrt{1+\mathrm{e}^x}}$；
(15) $\displaystyle\int\frac{\mathrm{d}x}{x^2\sqrt{x^2-1}}$；
(16) $\displaystyle\int\frac{\mathrm{d}x}{(a^2-x^2)^{5/2}}$；
(17) $\displaystyle\int\frac{\mathrm{d}x}{x^4\sqrt{1+x^2}}$；
(18) $\displaystyle\int\sqrt{x}\sin\sqrt{x}\mathrm{d}x$；
(19) $\displaystyle\int\ln(1+x^2)\mathrm{d}x$；
(20) $\displaystyle\int\frac{\sin^2 x}{\cos^3 x}\mathrm{d}x$；
(21) $\displaystyle\int\arctan\sqrt{x}\mathrm{d}x$；
(22) $\displaystyle\int\frac{\sqrt{1+\cos x}}{\sin x}\mathrm{d}x$；
(23) $\displaystyle\int\frac{x^3}{(1+x^8)^2}\mathrm{d}x$；
(24) $\displaystyle\int\frac{x^{11}}{x^8+3x^4+2}\mathrm{d}x$；
(25) $\displaystyle\int\frac{\mathrm{d}x}{16-x^4}$；
(26) $\displaystyle\int\frac{\sin x}{1+\sin x}\mathrm{d}x$；
(27) $\displaystyle\int\frac{x+\sin x}{1+\cos x}\mathrm{d}x$；
(28) $\displaystyle\int\mathrm{e}^{\sin x}\frac{x\cos^3 x-\sin x}{\cos^2 x}\mathrm{d}x$；
(29) $\displaystyle\int\frac{\sqrt[3]{x}}{x(\sqrt{x}+\sqrt[3]{x})}\mathrm{d}x$；
(30) $\displaystyle\int\frac{\mathrm{d}x}{(1+\mathrm{e}^x)^2}$；
(31) $\displaystyle\int\frac{\mathrm{e}^{3x}+\mathrm{e}^x}{\mathrm{e}^{4x}-\mathrm{e}^{2x}+1}\mathrm{d}x$；
(32) $\displaystyle\int\frac{x\mathrm{e}^x}{(\mathrm{e}^x+1)^2}\mathrm{d}x$；
(33) $\displaystyle\int\ln^2\left(x+\sqrt{1+x^2}\right)\mathrm{d}x$；
(34) $\displaystyle\int\frac{\ln x}{(1+x^2)^{\frac{3}{2}}}\mathrm{d}x$；
(35) $\displaystyle\int\sqrt{1-x^2}\arcsin x\mathrm{d}x$；
(36) $\displaystyle\int\frac{x^3\arccos x}{\sqrt{1-x^2}}\mathrm{d}x$；
(37) $\displaystyle\int\frac{\cot x}{1+\sin x}\mathrm{d}x$；
(38) $\displaystyle\int\frac{\mathrm{d}x}{\sin^3 x\cos x}$；
(39) $\displaystyle\int\frac{\mathrm{d}x}{(2+\cos x)\sin x}$；
(40) $\displaystyle\int\frac{\sin x\cos x}{\sin x+\cos x}\mathrm{d}x$.`,
      ans: String.raw`(1) $\displaystyle\int\frac{\mathrm{d}x}{\mathrm{e}^x-\mathrm{e}^{-x}}=\int\frac{\mathrm{e}^x\mathrm{d}x}{\mathrm{e}^{2x}-1}=\frac{1}{2}\int\left(\frac{1}{\mathrm{e}^x-1}-\frac{1}{\mathrm{e}^x+1}\right)\mathrm{d}(\mathrm{e}^x)$
$$=\frac{1}{2}\ln\frac{|\mathrm{e}^x-1|}{\mathrm{e}^x+1}+C.$$
(2) $\displaystyle\int\frac{x}{(1-x)^3}\mathrm{d}x\stackrel{u=1-x}{=}\int\left(\frac{1}{u^2}-\frac{1}{u^3}\right)\mathrm{d}u=-\frac{1}{u}+\frac{1}{2u^2}+C$
$$=-\frac{1}{1-x}+\frac{1}{2(1-x)^2}+C.$$
(3) $\displaystyle\int\frac{x^2}{a^6-x^6}\mathrm{d}x=\int\frac{\mathrm{d}(x^3)}{3(a^6-x^6)}\stackrel{u=x^3}{=}\int\frac{\mathrm{d}u}{3(a^6-u^2)}$
$$=\frac{1}{6a^3}\int\left(\frac{1}{a^3+u}+\frac{1}{a^3-u}\right)\mathrm{d}u$$
$$=\frac{1}{6a^3}\ln\left|\frac{a^3+u}{a^3-u}\right|+C=\frac{1}{6a^3}\ln\left|\frac{a^3+x^3}{a^3-x^3}\right|+C.$$
(4) $\displaystyle\int\frac{1+\cos x}{x+\sin x}\mathrm{d}x=\int\frac{\mathrm{d}(x+\sin x)}{x+\sin x}=\ln|x+\sin x|+C.$
(5) $\displaystyle\int\frac{\ln\ln x}{x}\mathrm{d}x=\int\ln\ln x\mathrm{d}(\ln x)=\ln x\ln\ln x-\int\ln x\cdot\frac{1}{x\ln x}\mathrm{d}x$
$$=\ln x(\ln\ln x-1)+C.$$
(6) $\displaystyle\int\frac{\sin x\cos x}{1+\sin^4x}\mathrm{d}x=\frac{1}{2}\int\frac{\mathrm{d}(\sin^2x)}{1+\sin^4x}=\frac{\arctan(\sin^2x)}{2}+C.$
(7) $\displaystyle\int\tan^4x\mathrm{d}x=\int\tan^2x(\sec^2x-1)\mathrm{d}x$
$$=\int\tan^2x\mathrm{d}(\tan x)-\int(\sec^2x-1)\mathrm{d}x$$
$$=\frac{1}{3}\tan^3x-\tan x+x+C.$$
(8) $\displaystyle\int\sin x\sin 2x\sin 3x\mathrm{d}x=\int\frac{1}{2}(\cos x-\cos 3x)\sin 3x\mathrm{d}x$
$$=\frac{1}{2}\int\cos x\sin 3x\mathrm{d}x-\frac{1}{2}\int\cos 3x\sin 3x\mathrm{d}x$$
$$=\frac{1}{4}\int(\sin 2x+\sin 4x)\mathrm{d}x-\frac{1}{12}\sin^23x$$
$$=-\frac{1}{16}\cos 4x-\frac{1}{8}\cos 2x-\frac{1}{12}\sin^23x+C.$$
(9) $\displaystyle\int\frac{\mathrm{d}x}{x(x^6+4)}\stackrel{x=\frac{1}{u}}{=}\int\frac{-u^5\mathrm{d}u}{1+4u^6}=-\frac{1}{24}\int\frac{\mathrm{d}(1+4u^6)}{1+4u^6}$
$$=-\frac{1}{24}\ln(1+4u^6)+C=-\frac{1}{24}\ln\frac{x^6+4}{x^6}+C$$
$$=\frac{1}{4}\ln|x|-\frac{1}{24}\ln(x^6+4)+C.$$
(10) 解法一
$$\int\sqrt{\frac{a+x}{a-x}}\mathrm{d}x=\int\frac{a+x}{\sqrt{a^2-x^2}}\mathrm{d}x=a\int\frac{1}{\sqrt{1-\left(\frac{x}{a}\right)^2}}\mathrm{d}\left(\frac{x}{a}\right)-\frac{1}{2}\int\frac{\mathrm{d}(a^2-x^2)}{\sqrt{a^2-x^2}}$$
$$=a\arcsin\frac{x}{a}-\sqrt{a^2-x^2}+C.$$
解法二　令 $u=\sqrt{\dfrac{a+x}{a-x}}$，即 $x=a\dfrac{u^2-1}{u^2+1}$，则
$$\int\sqrt{\frac{a+x}{a-x}}\mathrm{d}x=\int u\cdot\frac{4au}{(u^2+1)^2}\mathrm{d}u=-\int 2au\mathrm{d}\left(\frac{1}{1+u^2}\right)$$
$$=-\frac{2au}{1+u^2}+\int\frac{2a}{1+u^2}\mathrm{d}u$$
$$=-\frac{2au}{1+u^2}+2a\arctan u+C$$
$$=(x-a)\sqrt{\frac{a+x}{a-x}}+2a\arctan\sqrt{\frac{a+x}{a-x}}+C$$
$$=-\sqrt{a^2-x^2}+2a\arctan\sqrt{\frac{a+x}{a-x}}+C.$$
(11) 解法一
$$\int\frac{\mathrm{d}x}{\sqrt{x(1+x)}}=\int\frac{\mathrm{d}x}{\sqrt{\left(x+\frac{1}{2}\right)^2-\left(\frac{1}{2}\right)^2}}$$
$$\stackrel{x=-\frac{1}{2}+\frac{1}{2}\sec u}{=}\int\sec u\mathrm{d}u=\ln|\sec u+\tan u|+C$$
$$=\ln|2x+1+2\sqrt{x(1+x)}|+C.$$
解法二　当 $x>0$ 时，因为 $\dfrac{1}{\sqrt{x(1+x)}}=\dfrac{1}{x}\sqrt{\dfrac{x}{1+x}}$，故令 $u=\sqrt{\dfrac{x}{1+x}}$，即 $x=\dfrac{u^2}{1-u^2}$，则
$$\int\frac{\mathrm{d}x}{\sqrt{x(1+x)}}=\int\frac{2}{1-u^2}\mathrm{d}u=\int\left(\frac{1}{1-u}+\frac{1}{1+u}\right)\mathrm{d}u$$
$$=\ln\left|\frac{1+u}{1-u}\right|+C=\ln\left|\frac{\sqrt{1+x}+\sqrt{x}}{\sqrt{1+x}-\sqrt{x}}\right|+C$$
$$=\ln|2x+1+2\sqrt{x(1+x)}|+C,$$
当 $x<-1$ 时，同样可得 $\displaystyle\int\frac{\mathrm{d}x}{\sqrt{x(1+x)}}=\ln|2x+1+2\sqrt{x(1+x)}|+C$.
(12) $\displaystyle\int x\cos^2x\mathrm{d}x=\frac{1}{2}\int x(1+\cos 2x)\mathrm{d}x=\frac{1}{4}\int x\mathrm{d}(2x+\sin 2x)$
$$=\frac{x(2x+\sin 2x)}{4}-\frac{1}{4}\int(2x+\sin 2x)\mathrm{d}x$$
$$=\frac{x^2}{4}+\frac{x\sin 2x}{4}+\frac{\cos 2x}{8}+C.$$
(13) 当 $a\neq0$ 时，
$$\int\mathrm{e}^{ax}\cos bx\mathrm{d}x=\frac{1}{a}\int\cos bx\mathrm{d}(\mathrm{e}^{ax})$$
$$=\frac{1}{a}\mathrm{e}^{ax}\cos bx+\frac{b}{a}\int\mathrm{e}^{ax}\sin bx\mathrm{d}x$$
$$=\frac{1}{a}\mathrm{e}^{ax}\cos bx+\frac{b}{a^2}\int\sin bx\mathrm{d}(\mathrm{e}^{ax})$$
$$=\frac{1}{a}\mathrm{e}^{ax}\cos bx+\frac{b}{a^2}\mathrm{e}^{ax}\sin bx-\frac{b^2}{a^2}\int\mathrm{e}^{ax}\cos bx\mathrm{d}x.$$
因此有
$$\int\mathrm{e}^{ax}\cos bx\mathrm{d}x=\frac{1}{a^2+b^2}\mathrm{e}^{ax}(a\cos bx+b\sin bx)+C,$$
当 $a=0$ 时，
$$\int\mathrm{e}^{ax}\cos bx\mathrm{d}x=\begin{cases}\dfrac{\sin bx}{b}+C, & b\neq0,\\[4pt] x+C, & b=0.\end{cases}$$
(14) 令 $u=\sqrt{1+\mathrm{e}^x}$，即作换元 $x=\ln(u^2-1)$，得
$$\int\frac{\mathrm{d}x}{\sqrt{1+\mathrm{e}^x}}=\int\frac{2\mathrm{d}u}{u^2-1}=\ln\left|\frac{u-1}{u+1}\right|+C=\ln\frac{\sqrt{1+\mathrm{e}^x}-1}{\sqrt{1+\mathrm{e}^x}+1}+C.$$
(15) $\displaystyle\int\frac{\mathrm{d}x}{x^2\sqrt{x^2-1}}\stackrel{x=\frac{1}{u}}{=}-\int\frac{u\mathrm{d}u}{\sqrt{1-u^2}}=\sqrt{1-u^2}+C=\frac{\sqrt{x^2-1}}{x}+C,$
易知当 $x<0$ 和 $x>0$ 时的结果相同。
(16) 设 $x=a\sin u\left(-\dfrac{\pi}{2}<u<\dfrac{\pi}{2}\right)$，则 $\sqrt{a^2-x^2}=a\cos u,\mathrm{d}x=a\cos u\mathrm{d}u$，
于是
$$\int\frac{\mathrm{d}x}{(a^2-x^2)^{5/2}}=\frac{1}{a^4}\int\sec^4u\mathrm{d}u=\frac{1}{a^4}\int(\tan^2u+1)\mathrm{d}(\tan u)$$
$$=\frac{\tan^3u}{3a^4}+\frac{\tan u}{a^4}+C$$
$$=\frac{1}{3a^4}\left[\frac{x^3}{\sqrt{(a^2-x^2)^3}}+\frac{3x}{\sqrt{a^2-x^2}}\right]+C.$$
(17) $\displaystyle\int\frac{\mathrm{d}x}{x^4\sqrt{1+x^2}}\stackrel{x=\frac{1}{u}}{=}\int\frac{-u^3\mathrm{d}u}{\sqrt{1+u^2}}=-\int\left(u\sqrt{1+u^2}-\frac{u}{\sqrt{1+u^2}}\right)\mathrm{d}u$
$$=-\frac{1}{3}(1+u^2)^{\frac{3}{2}}+\sqrt{1+u^2}+C$$
$$=-\frac{1}{3}\frac{\sqrt{(1+x^2)^3}}{x^3}+\frac{\sqrt{1+x^2}}{x}+C,$$
易知当 $x<0$ 和 $x>0$ 时结果相同。
(18) $\displaystyle\int\sqrt{x}\sin\sqrt{x}\mathrm{d}x\stackrel{x=u^2}{=}\int2u^2\sin u\mathrm{d}u=-\int2u^2\mathrm{d}(\cos u)$
$$=-2u^2\cos u+\int4u\cos u\mathrm{d}u$$
$$=-2u^2\cos u+\int4u\mathrm{d}(\sin u)$$
$$=-2u^2\cos u+4u\sin u-\int4\sin u\mathrm{d}u$$
$$=-2u^2\cos u+4u\sin u+4\cos u+C$$
$$=-2x\cos\sqrt{x}+4\sqrt{x}\sin\sqrt{x}+4\cos\sqrt{x}+C.$$
(19) $\displaystyle\int\ln(1+x^2)\mathrm{d}x=x\ln(1+x^2)-\int\frac{2x^2}{1+x^2}\mathrm{d}x$
$$=x\ln(1+x^2)-2x+2\arctan x+C.$$
(20) $\displaystyle\int\frac{\sin^2x}{\cos^3x}\mathrm{d}x=\int\tan^2x\sec x\mathrm{d}x=\int\sec^3x\mathrm{d}x-\int\sec x\mathrm{d}x$
$$=\left(\frac{1}{2}\sec x\tan x+\frac{1}{2}\int\sec x\mathrm{d}x\right)-\int\sec x\mathrm{d}x$$
$$=\frac{1}{2}\sec x\tan x-\frac{1}{2}\int\sec x\mathrm{d}x$$
$$=\frac{1}{2}\sec x\tan x-\frac{1}{2}\ln|\sec x+\tan x|+C.$$
(21) $\displaystyle\int\arctan\sqrt{x}\mathrm{d}x=\int\arctan\sqrt{x}\mathrm{d}(1+x)=(1+x)\arctan\sqrt{x}-\int\frac{1}{2\sqrt{x}}\mathrm{d}x$
$$=(1+x)\arctan\sqrt{x}-\sqrt{x}+C.$$
(22) $\displaystyle\int\frac{\sqrt{1+\cos x}}{\sin x}\mathrm{d}x=\int\frac{\sqrt{2}\left|\cos\frac{x}{2}\right|}{2\sin\frac{x}{2}\cos\frac{x}{2}}\mathrm{d}x=\pm\sqrt{2}\int\csc\frac{x}{2}\mathrm{d}\left(\frac{x}{2}\right)$
$$=\pm\sqrt{2}\ln\left|\csc\frac{x}{2}-\cot\frac{x}{2}\right|+C,$$
上式当 $\cos\dfrac{x}{2}>0$ 时取正，当 $\cos\dfrac{x}{2}<0$ 时取负。
当 $\cos\dfrac{x}{2}>0$ 时，$\ln\left|\csc\dfrac{x}{2}-\cot\dfrac{x}{2}\right|=\ln\dfrac{1-\cos\dfrac{x}{2}}{\left|\sin\dfrac{x}{2}\right|}$
$$=\ln\left(\left|\csc\frac{x}{2}\right|-\left|\cot\frac{x}{2}\right|\right),$$
当 $\cos\dfrac{x}{2}<0$ 时，$\ln\left|\csc\dfrac{x}{2}-\cot\dfrac{x}{2}\right|=\ln\dfrac{1-\cos\dfrac{x}{2}}{\left|\sin\dfrac{x}{2}\right|}$
$$=\ln\left(\left|\csc\frac{x}{2}\right|+\left|\cot\frac{x}{2}\right|\right)=-\ln\left(\left|\csc\frac{x}{2}\right|-\left|\cot\frac{x}{2}\right|\right),$$
因此有
$$\int\frac{\sqrt{1+\cos x}}{\sin x}\mathrm{d}x=\sqrt{2}\ln\left(\left|\csc\frac{x}{2}\right|-\left|\cot\frac{x}{2}\right|\right)+C.$$
(23) $\displaystyle\int\frac{x^3}{(1+x^8)^2}\mathrm{d}x=\frac{1}{4}\int\frac{1}{(1+x^8)^2}\mathrm{d}(x^4)\stackrel{u=x^4}{=}\frac{1}{4}\int\frac{1}{(1+u^2)^2}\mathrm{d}u,$
设 $u=\tan t\left(-\dfrac{\pi}{2}<t<\dfrac{\pi}{2}\right)$，则 $1+u^2=\sec^2t,\mathrm{d}u=\sec^2t\mathrm{d}t$，于是
原式
$$=\frac{1}{4}\int\cos^2t\mathrm{d}t=\frac{2t+\sin 2t}{16}+C$$
$$=\frac{\arctan x^4}{8}+\frac{x^4}{8(1+x^8)}+C.$$
(24) $\displaystyle\int\frac{x^{11}}{x^8+3x^4+2}\mathrm{d}x\stackrel{u=x^4}{=}\frac{1}{4}\int\frac{u^2}{u^2+3u+2}\mathrm{d}u$
$$=\frac{1}{4}\int\left(1+\frac{1}{u+1}-\frac{4}{u+2}\right)\mathrm{d}u$$
$$=\frac{1}{4}u+\frac{1}{4}\ln|1+u|-\ln|2+u|+C$$
$$=\frac{x^4}{4}+\ln\frac{\sqrt[4]{1+x^4}}{2+x^4}+C.$$
(25) $\displaystyle\int\frac{\mathrm{d}x}{16-x^4}=\int\frac{1}{(2-x)(2+x)(4+x^2)}\mathrm{d}x$
$$=\int\left[\frac{1}{32(2-x)}+\frac{1}{32(2+x)}+\frac{1}{8(4+x^2)}\right]\mathrm{d}x$$
$$=\frac{1}{32}\ln\left|\frac{2+x}{2-x}\right|+\frac{1}{16}\arctan\frac{x}{2}+C.$$
(26) 解法一
令 $u=\tan\dfrac{x}{2}$，得
$$\int\frac{\sin x}{1+\sin x}\mathrm{d}x=\int\frac{4u}{(1+u)^2(1+u^2)}\mathrm{d}u=\int\left[\frac{-2}{(1+u)^2}+\frac{2}{1+u^2}\right]\mathrm{d}u$$
$$=\frac{2}{1+u}+2\arctan u+C=\frac{2}{1+\tan\frac{x}{2}}+x+C.$$
解法二
$$\int\frac{\sin x}{1+\sin x}\mathrm{d}x=\int\frac{\sin x(1-\sin x)}{\cos^2x}\mathrm{d}x$$
$$=-\int\frac{1}{\cos^2x}\mathrm{d}(\cos x)-\int(\sec^2x-1)\mathrm{d}x$$
$$=\sec x-\tan x+x+C.$$
(27) $\displaystyle\int\frac{x+\sin x}{1+\cos x}\mathrm{d}x=\int\frac{x}{2}\sec^2\frac{x}{2}\mathrm{d}x+\int\tan\frac{x}{2}\mathrm{d}x$
$$=\int x\mathrm{d}\left(\tan\frac{x}{2}\right)+\int\tan\frac{x}{2}\mathrm{d}x$$
$$=x\tan\frac{x}{2}+C.$$
(28) $\displaystyle\int\mathrm{e}^{\sin x}\frac{x\cos^3x-\sin x}{\cos^2x}\mathrm{d}x=\int x\mathrm{e}^{\sin x}\cos x\mathrm{d}x-\int\mathrm{e}^{\sin x}\tan x\sec x\mathrm{d}x$
$$=\int x\mathrm{d}(\mathrm{e}^{\sin x})-\int\mathrm{e}^{\sin x}\mathrm{d}(\sec x)$$
$$=x\mathrm{e}^{\sin x}-\int\mathrm{e}^{\sin x}\mathrm{d}x-\left(\sec x\mathrm{e}^{\sin x}-\int\mathrm{e}^{\sin x}\mathrm{d}x\right)$$
$$=(x-\sec x)\mathrm{e}^{\sin x}+C.$$
(29) $\displaystyle\int\frac{\sqrt[3]{x}}{x(\sqrt{x}+\sqrt[3]{x})}\mathrm{d}x\stackrel{x=u^6}{=}\int\frac{6}{u(u+1)}\mathrm{d}u=6\int\left(\frac{1}{u}-\frac{1}{u+1}\right)\mathrm{d}u$
$$=6\ln\left|\frac{u}{1+u}\right|+C=\ln\frac{x}{(\sqrt[6]{x}+1)^6}+C.$$
(30) $\displaystyle\int\frac{\mathrm{d}x}{(1+\mathrm{e}^x)^2}\stackrel{x=\ln u}{=}\int\frac{\mathrm{d}u}{u(1+u)^2}=\int\left[\frac{1}{u}-\frac{1}{1+u}-\frac{1}{(1+u)^2}\right]\mathrm{d}u$
$$=\ln u-\ln(1+u)+\frac{1}{1+u}+C$$
$$=x-\ln(1+\mathrm{e}^x)+\frac{1}{1+\mathrm{e}^x}+C.$$
(31) $\displaystyle\int\frac{\mathrm{e}^{3x}+\mathrm{e}^x}{\mathrm{e}^{4x}-\mathrm{e}^{2x}+1}\mathrm{d}x=\int\frac{\mathrm{e}^x+\mathrm{e}^{-x}}{\mathrm{e}^{2x}-1+\mathrm{e}^{-2x}}\mathrm{d}x=\int\frac{\mathrm{d}(\mathrm{e}^x-\mathrm{e}^{-x})}{(\mathrm{e}^x-\mathrm{e}^{-x})^2+1}$
$$=\arctan(\mathrm{e}^x-\mathrm{e}^{-x})+C.$$
(32) $\displaystyle\int\frac{x\mathrm{e}^x}{(\mathrm{e}^x+1)^2}\mathrm{d}x=-\int x\mathrm{d}\left(\frac{1}{\mathrm{e}^x+1}\right)=-\frac{x}{\mathrm{e}^x+1}+\int\frac{\mathrm{d}x}{\mathrm{e}^x+1}$
$$=-\frac{x}{\mathrm{e}^x+1}+\int\frac{\mathrm{e}^{-x}\mathrm{d}x}{1+\mathrm{e}^{-x}}$$
$$=-\frac{x}{\mathrm{e}^x+1}-\ln(1+\mathrm{e}^{-x})+C.$$
(33) $\int\ln^2(x+\sqrt{1+x^2})\mathrm{d}x=x\ln^2(x+\sqrt{1+x^2})-\int\frac{2x\ln(x+\sqrt{1+x^2})}{\sqrt{1+x^2}}\mathrm{d}x$
$$=x\ln^2(x+\sqrt{1+x^2})-\int2\ln(x+\sqrt{1+x^2})\mathrm{d}(\sqrt{1+x^2})$$
$$=x\ln^2(x+\sqrt{1+x^2})-2\sqrt{1+x^2}\ln(x+\sqrt{1+x^2})+2x+C.$$
(34) $\int\frac{\ln x}{(1+x^2)^{\frac{3}{2}}}\mathrm{d}x\stackrel{x=\frac{1}{u}}{=}\int\frac{u\ln u}{(1+u^2)^{\frac{3}{2}}}\mathrm{d}u=-\int\ln u\mathrm{d}\left((1+u^2)^{-\frac{1}{2}}\right)$
$$=-\frac{\ln u}{\sqrt{1+u^2}}+\int\frac{\mathrm{d}u}{u\sqrt{1+u^2}}$$
$$=\frac{x\ln x}{\sqrt{1+x^2}}-\int\frac{\mathrm{d}x}{\sqrt{1+x^2}}$$
$$=\frac{x\ln x}{\sqrt{1+x^2}}-\ln(x+\sqrt{1+x^2})+C.$$
(35) 设 $x=\sin u\left(-\dfrac{\pi}{2}<u<\dfrac{\pi}{2}\right)$，则 $\sqrt{1-x^2}=\cos u,\mathrm{d}x=\cos u\mathrm{d}u$，于是
$$\int\sqrt{1-x^2}\arcsin x\mathrm{d}x=\int u\cos^2u\mathrm{d}u=\frac{1}{2}\int u(1+\cos 2u)\mathrm{d}u$$
$$=\frac{1}{4}\int u\mathrm{d}(2u+\sin 2u)$$
$$=\frac{u(2u+\sin 2u)}{4}-\frac{1}{4}\int(2u+\sin 2u)\mathrm{d}u$$
$$=\frac{u^2}{4}+\frac{u}{4}\sin 2u-\frac{\sin^2u}{4}+C$$
$$=\frac{(\arcsin x)^2}{4}+\frac{x}{2}\sqrt{1-x^2}\arcsin x-\frac{x^2}{4}+C.$$
(36) 设 $x=\cos u(0<u<\pi)$，则 $\sqrt{1-x^2}=\sin u,\mathrm{d}x=-\sin u\mathrm{d}u$，于是
$$\int\frac{x^3\arccos x}{\sqrt{1-x^2}}\mathrm{d}x=-\int u\cos^3u\mathrm{d}u=-\int u\mathrm{d}\left(\sin u-\frac{1}{3}\sin^3u\right)$$
$$=-u\left(\sin u-\frac{1}{3}\sin^3u\right)+\int\left(\sin u-\frac{1}{3}\sin^3u\right)\mathrm{d}u$$
$$=-u\left(\sin u-\frac{1}{3}\sin^3u\right)-\frac{1}{3}\int(2+\cos^2u)\mathrm{d}(\cos u)$$
$$=-u\left(\sin u-\frac{1}{3}\sin^3u\right)-\frac{2}{3}\cos u-\frac{1}{9}\cos^3u+C$$
$$=-\frac{1}{3}\sqrt{1-x^2}(2+x^2)\arccos x-\frac{1}{9}x(6+x^2)+C.$$
(37) $\int\frac{\cot x}{1+\sin x}\mathrm{d}x=\int\frac{\cos x}{\sin x(1+\sin x)}\mathrm{d}x=\int\left(\frac{1}{\sin x}-\frac{1}{1+\sin x}\right)\mathrm{d}(\sin x)$
$$=\ln\left|\frac{\sin x}{1+\sin x}\right|+C.$$
(38) $\int\frac{\mathrm{d}x}{\sin^3x\cos x}=-\int\cot x\sec^2x\mathrm{d}(\cot x)\stackrel{u=\cot x}{=}-\int u\left(1+\frac{1}{u^2}\right)\mathrm{d}u$
$$=-\frac{u^2}{2}-\ln|u|+C=-\frac{\cot^2x}{2}-\ln|\cot x|+C.$$
(39) $\int\frac{\mathrm{d}x}{(2+\cos x)\sin x}=\int\frac{\mathrm{d}(\cos x)}{(2+\cos x)(\cos^2x-1)}$
$$\stackrel{u=\cos x}{=}\int\frac{\mathrm{d}u}{(2+u)(u^2-1)}$$
$$=\int\left[\frac{1}{6(u-1)}-\frac{1}{2(u+1)}+\frac{1}{3(u+2)}\right]\mathrm{d}u$$
$$=\frac{1}{6}\ln|u-1|-\frac{1}{2}\ln|u+1|+\frac{1}{3}\ln|u+2|+C$$
$$=\frac{1}{6}\ln(1-\cos x)-\frac{1}{2}\ln(1+\cos x)+\frac{1}{3}\ln(2+\cos x)+C.$$
(40) 解法一
$$\int\frac{\sin x\cos x}{\sin x+\cos x}\mathrm{d}x=\int\frac{\frac{1}{2}(\sin x+\cos x)^2-\frac{1}{2}}{\sin x+\cos x}\mathrm{d}x$$
$$=\frac{1}{2}\int(\sin x+\cos x)\mathrm{d}x-\frac{1}{2}\int\frac{1}{\sin x+\cos x}\mathrm{d}x$$
$$=\frac{1}{2}(-\cos x+\sin x)-\frac{1}{2}\int\frac{1}{\sin x+\cos x}\mathrm{d}x,$$
令 $u=\tan\dfrac{x}{2}$，则 $\sin x=\dfrac{2u}{1+u^2},\cos x=\dfrac{1-u^2}{1+u^2},\mathrm{d}x=\dfrac{2}{1+u^2}\mathrm{d}u$，故有
$$\int\frac{1}{\sin x+\cos x}\mathrm{d}x=\int\frac{2}{2u+1-u^2}\mathrm{d}u=-\int\frac{2}{(u-1)^2-(\sqrt{2})^2}\mathrm{d}u$$
$$=-\frac{1}{\sqrt{2}}\int\frac{1}{u-1-\sqrt{2}}\mathrm{d}u+\frac{1}{\sqrt{2}}\int\frac{1}{u-1+\sqrt{2}}\mathrm{d}u$$
$$=\frac{1}{\sqrt{2}}\ln\left|\frac{u-1+\sqrt{2}}{u-1-\sqrt{2}}\right|+C',$$
因此有
$$\int\frac{\sin x\cos x}{\sin x+\cos x}\mathrm{d}x=\frac{1}{2}(\sin x-\cos x)-\frac{1}{2\sqrt{2}}\ln\left|\frac{\tan\frac{x}{2}-1+\sqrt{2}}{\tan\frac{x}{2}-1-\sqrt{2}}\right|+C.$$
解法二
$$\int\frac{\sin x\cos x}{\sin x+\cos x}\mathrm{d}x=\int\frac{\sin x\cos x}{\sqrt{2}\sin\left(x+\frac{\pi}{4}\right)}\mathrm{d}x\stackrel{u=x+\frac{\pi}{4}}{=}\int\frac{2\sin^2u-1}{2\sqrt{2}\sin u}\mathrm{d}u$$
$$=\frac{1}{\sqrt{2}}\int\sin u\mathrm{d}u-\frac{1}{2\sqrt{2}}\int\csc u\mathrm{d}u$$
$$=-\frac{\cos\left(x+\frac{\pi}{4}\right)}{\sqrt{2}}-\frac{1}{2\sqrt{2}}\ln\left|\csc\left(x+\frac{\pi}{4}\right)-\cot\left(x+\frac{\pi}{4}\right)\right|+C.$$`,
      exp: String.raw`按被积函数结构分别用凑微分、换元、分部积分或部分分式，结果加常数 $C$。`,
      rubric: [
        {text: String.raw`第(1)–(8)小题正确`, score: 2},
        {text: String.raw`第(9)–(16)小题正确`, score: 2},
        {text: String.raw`第(17)–(24)小题正确`, score: 2},
        {text: String.raw`第(25)–(32)小题正确`, score: 2},
        {text: String.raw`第(33)–(40)小题正确`, score: 2}
      ]
    }
  ]
};
