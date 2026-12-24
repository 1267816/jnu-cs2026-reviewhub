/* 高等数学第4章 习题4-2 换元积分法。（2题）。 */
export default {
  id: 'ch4-2',
  name: '习题4-2 换元积分法',
  questions: [
    {
      id: 'ch4-2-q1',
      point: ['第4章 不定积分', '凑微分（填系数）'],
      type: 'calc',
      score: 10,
      q: String.raw`在下列各式等号右端的横线处填入适当的系数，使等式成立（例如：$\mathrm{d}x=\dfrac14\mathrm{d}(4x+7)$）：
(1) $\mathrm{d}x=\underline{\quad}\mathrm{d}(ax)$；
(2) $\mathrm{d}x=\underline{\quad}\mathrm{d}(7x-3)$；
(3) $x\mathrm{d}x=\underline{\quad}\mathrm{d}(x^2)$；
(4) $x\mathrm{d}x=\underline{\quad}\mathrm{d}(5x^2)$；
(5) $x\mathrm{d}x=\underline{\quad}\mathrm{d}(1-x^2)$；
(6) $x^3\mathrm{d}x=\underline{\quad}\mathrm{d}(3x^4-2)$；
(7) $\mathrm{e}^{2x}\mathrm{d}x=\underline{\quad}\mathrm{d}(\mathrm{e}^{2x})$；
(8) $\mathrm{e}^{\frac{x}{2}}\mathrm{d}x=\underline{\quad}\mathrm{d}\left(1+\mathrm{e}^{\frac{x}{2}}\right)$；
(9) $\sin\dfrac32 x\mathrm{d}x=\underline{\quad}\mathrm{d}\left(\cos\dfrac32 x\right)$；
(10) $\dfrac{\mathrm{d}x}{x}=\underline{\quad}\mathrm{d}(5\ln|x|)$；
(11) $\dfrac{\mathrm{d}x}{x}=\underline{\quad}\mathrm{d}(3-5\ln|x|)$；
(12) $\dfrac{\mathrm{d}x}{1+9x^2}=\underline{\quad}\mathrm{d}(\arctan 3x)$；
(13) $\dfrac{\mathrm{d}x}{\sqrt{1-x^2}}=\underline{\quad}\mathrm{d}(1-\arcsin x)$；
(14) $\dfrac{x\mathrm{d}x}{\sqrt{1-x^2}}=\underline{\quad}\mathrm{d}\left(\sqrt{1-x^2}\right)$.`,
      ans: String.raw`(1) $\dfrac{1}{a}$；　(2) $\dfrac{1}{7}$；　(3) $\dfrac{1}{2}$；　(4) $\dfrac{1}{10}$；　(5) $-\dfrac{1}{2}$；
(6) $\dfrac{1}{12}$；　(7) $\dfrac{1}{2}$；　(8) $-2$；　(9) $-\dfrac{2}{3}$；　(10) $\dfrac{1}{5}$；
(11) $-\dfrac{1}{5}$；　(12) $\dfrac{1}{3}$；　(13) $-1$；　(14) $-1$.`,
      exp: String.raw`把 $\mathrm{d}(g(x))$ 换成 $g'(x)\mathrm{d}x$，与左边比较系数。`,
      rubric: [
        {text: String.raw`第(1)–(3)小题正确`, score: 2},
        {text: String.raw`第(4)–(6)小题正确`, score: 2},
        {text: String.raw`第(7)–(9)小题正确`, score: 2},
        {text: String.raw`第(10)–(12)小题正确`, score: 2},
        {text: String.raw`第(13)–(14)小题正确`, score: 2}
      ]
    },
    {
      id: 'ch4-2-q2',
      point: ['第4章 不定积分', '第一类换元法（凑微分）求不定积分'],
      type: 'calc',
      score: 10,
      q: String.raw`求下列不定积分（其中 $a,b,\omega,\varphi$ 均为常数）：
(1) $\displaystyle\int\mathrm{e}^{5t}\mathrm{d}t$；
(2) $\displaystyle\int(3-2x)^3\mathrm{d}x$；
(3) $\displaystyle\int\frac{\mathrm{d}x}{1-2x}$；
(4) $\displaystyle\int\frac{\mathrm{d}x}{\sqrt[3]{2-3x}}$；
(5) $\displaystyle\int\left(\sin ax-\mathrm{e}^{\frac{x}{b}}\right)\mathrm{d}x$；
(6) $\displaystyle\int\frac{\sin\sqrt{t}}{\sqrt{t}}\mathrm{d}t$；
(7) $\displaystyle\int x\mathrm{e}^{-x^2}\mathrm{d}x$；
(8) $\displaystyle\int x\cos(x^2)\mathrm{d}x$；
(9) $\displaystyle\int\frac{x}{\sqrt{2-3x^2}}\mathrm{d}x$；
(10) $\displaystyle\int\frac{3x^3}{1-x^4}\mathrm{d}x$；
(11) $\displaystyle\int\frac{x+1}{x^2+2x+5}\mathrm{d}x$；
(12) $\displaystyle\int\cos^2(\omega t+\varphi)\sin(\omega t+\varphi)\mathrm{d}t$；
(13) $\displaystyle\int\frac{\sin x}{\cos^3 x}\mathrm{d}x$；
(14) $\displaystyle\int\frac{\sin x+\cos x}{\sqrt[3]{\sin x-\cos x}}\mathrm{d}x$；
(15) $\displaystyle\int\tan^{10}x\cdot\sec^2 x\mathrm{d}x$；
(16) $\displaystyle\int\frac{\mathrm{d}x}{x\ln x\ln\ln x}$；
(17) $\displaystyle\int\frac{\mathrm{d}x}{(\arcsin x)^2\sqrt{1-x^2}}$；
(18) $\displaystyle\int\frac{10^{2\arccos x}}{\sqrt{1-x^2}}\mathrm{d}x$.
(19) $\displaystyle\int\tan\sqrt{1+x^2}\cdot\frac{x\mathrm{d}x}{\sqrt{1+x^2}}$；
(20) $\displaystyle\int\frac{\arctan\sqrt{x}}{\sqrt{x}(1+x)}\mathrm{d}x$；
(21) $\displaystyle\int\frac{1+\ln x}{(x\ln x)^2}\mathrm{d}x$；
(22) $\displaystyle\int\frac{\mathrm{d}x}{\sin x\cos x}$；
(23) $\displaystyle\int\frac{\ln\tan x}{\cos x\sin x}\mathrm{d}x$；
(24) $\displaystyle\int\cos^3 x\mathrm{d}x$
(25) $\displaystyle\int\cos^2(\omega t+\varphi)\mathrm{d}t$；
(26) $\displaystyle\int\sin 2x\cos 3x\mathrm{d}x$；
(27) $\displaystyle\int\cos x\cos\frac{x}{2}\mathrm{d}x$；
(28) $\displaystyle\int\sin 5x\sin 7x\mathrm{d}x$；
(29) $\displaystyle\int\tan^3 x\sec x\mathrm{d}x$；
(30) $\displaystyle\int\frac{\mathrm{d}x}{\mathrm{e}^x+\mathrm{e}^{-x}}$；
(31) $\displaystyle\int\frac{1-x}{\sqrt{9-4x^2}}\mathrm{d}x$；
(32) $\displaystyle\int\frac{x^3}{9+x^2}\mathrm{d}x$；
(33) $\displaystyle\int\frac{\mathrm{d}x}{2x^2-1}$；
(34) $\displaystyle\int\frac{\mathrm{d}x}{(x+1)(x-2)}$；
(35) $\displaystyle\int\frac{x}{x^2-x-2}\mathrm{d}x$；
(36) $\displaystyle\int\frac{x^2\mathrm{d}x}{\sqrt{a^2-x^2}}$（$a>0$）；
(37) $\displaystyle\int\frac{\mathrm{d}x}{x\sqrt{x^2-1}}$；
(38) $\displaystyle\int\frac{\mathrm{d}x}{\sqrt{(x^2+1)^3}}$；
(39) $\displaystyle\int\frac{\sqrt{x^2-9}}{x}\mathrm{d}x$；
(40) $\displaystyle\int\frac{\mathrm{d}x}{1+\sqrt{2x}}$；
(41) $\displaystyle\int\frac{\mathrm{d}x}{1+\sqrt{1-x^2}}$；
(42) $\displaystyle\int\frac{\mathrm{d}x}{x+\sqrt{1-x^2}}$；
(43) $\displaystyle\int\frac{x-1}{x^2+2x+3}\mathrm{d}x$；
(44) $\displaystyle\int\frac{x^3+1}{(x^2+1)^2}\mathrm{d}x$.`,
      ans: String.raw`(1) 令 $u=5t$，由第一类换元法得
$$\int \mathrm{e}^{5t}\mathrm{d}t=\frac{1}{5}\int \mathrm{e}^{u}\mathrm{d}u=\frac{1}{5}\mathrm{e}^{u}+C=\frac{1}{5}\mathrm{e}^{5t}+C.$$
(2) 令 $u=3-2x$，由第一类换元法得
$$\int (3-2x)^3\mathrm{d}x=-\frac{1}{2}\int u^3\mathrm{d}u=-\frac{u^4}{8}+C=-\frac{(3-2x)^4}{8}+C.$$
(3) 令 $u=1-2x$，由第一类换元法得
$$\int\frac{\mathrm{d}x}{1-2x}=-\frac{1}{2}\int\frac{\mathrm{d}u}{u}=-\frac{1}{2}\ln|u|+C=-\frac{1}{2}\ln|1-2x|+C.$$
(4) $\displaystyle\int\frac{\mathrm{d}x}{\sqrt[3]{2-3x}}=\int-\frac{1}{3}(2-3x)^{-\frac{1}{3}}\mathrm{d}(2-3x)$
$\displaystyle=-\frac{1}{3}\cdot\frac{3}{2}(2-3x)^{\frac{2}{3}}+C=-\frac{1}{2}(2-3x)^{\frac{2}{3}}+C.$
(5) $\displaystyle\int\left(\sin ax-\mathrm{e}^{\frac{x}{b}}\right)\mathrm{d}x=\int\sin ax\mathrm{d}x-\int\mathrm{e}^{\frac{x}{b}}\mathrm{d}x$
$\displaystyle=\int\frac{1}{a}\sin ax\mathrm{d}(ax)-\int b\mathrm{e}^{\frac{x}{b}}\mathrm{d}\left(\frac{x}{b}\right)$
$\displaystyle=\frac{1}{a}(-\cos ax)-b\mathrm{e}^{\frac{x}{b}}+C=-\frac{\cos ax}{a}-b\mathrm{e}^{\frac{x}{b}}+C.$
(6) $\displaystyle\int\frac{\sin\sqrt{t}}{\sqrt{t}}\mathrm{d}t=2\int\sin\sqrt{t}\mathrm{d}\sqrt{t}=-2\cos\sqrt{t}+C.$
(7) $\displaystyle\int x\mathrm{e}^{-x^2}\mathrm{d}x=-\frac{1}{2}\int \mathrm{e}^{-x^2}\mathrm{d}(-x^2)=-\frac{1}{2}\mathrm{e}^{-x^2}+C.$
(8) $\displaystyle\int x\cos(x^2)\mathrm{d}x=\frac{1}{2}\int\cos(x^2)\mathrm{d}(x^2)=\frac{1}{2}\sin(x^2)+C.$
(9) $\displaystyle\int\frac{x}{\sqrt{2-3x^2}}\mathrm{d}x=-\frac{1}{6}\int(2-3x^2)^{-\frac{1}{2}}\mathrm{d}(2-3x^2)$
$$=-\frac{1}{6}\cdot2\left(2-3x^2\right)^{\frac{1}{2}}+C=-\frac{\sqrt{2-3x^2}}{3}+C.$$
(10) $\int\dfrac{3x^3}{1-x^4}\mathrm{d}x=-\dfrac{3}{4}\int\dfrac{1}{1-x^4}\mathrm{d}(1-x^4)=-\dfrac{3}{4}\ln|1-x^4|+C.$
(11) $\int\dfrac{x+1}{x^2+2x+5}\mathrm{d}x=\dfrac{1}{2}\int\dfrac{\mathrm{d}(x^2+2x+5)}{x^2+2x+5}=\dfrac{1}{2}\ln(x^2+2x+5)+C.$
(12) $\int\cos^2(\omega t+\varphi)\sin(\omega t+\varphi)\mathrm{d}t=-\dfrac{1}{\omega}\int\cos^2(\omega t+\varphi)\mathrm{d}[\cos(\omega t+\varphi)]$
$$=-\frac{1}{3\omega}\cos^3(\omega t+\varphi)+C.$$
(13) $\int\dfrac{\sin x}{\cos^3x}\mathrm{d}x=-\int\dfrac{1}{\cos^3x}\mathrm{d}(\cos x)=\dfrac{1}{2\cos^2x}+C.$
(14) $\int\dfrac{\sin x+\cos x}{\sqrt[3]{\sin x-\cos x}}\mathrm{d}x=\int\dfrac{\mathrm{d}(\sin x-\cos x)}{\sqrt[3]{\sin x-\cos x}}=\dfrac{3}{2}(\sin x-\cos x)^{\frac{2}{3}}+C.$
(15) $\int\tan^{10}x\cdot\sec^2x\mathrm{d}x=\int\tan^{10}x\mathrm{d}(\tan x)=\dfrac{1}{11}\tan^{11}x+C.$
(16) $\int\dfrac{\mathrm{d}x}{x\ln x\ln\ln x}=\int\dfrac{\mathrm{d}(\ln x)}{\ln x\ln\ln x}=\int\dfrac{\mathrm{d}(\ln\ln x)}{\ln\ln x}=\ln|\ln\ln x|+C.$
(17) $\int\dfrac{\mathrm{d}x}{(\arcsin x)^2\sqrt{1-x^2}}=\int\dfrac{\mathrm{d}(\arcsin x)}{(\arcsin x)^2}=-\dfrac{1}{\arcsin x}+C.$
(18) $\int\dfrac{10^{2\arccos x}}{\sqrt{1-x^2}}\mathrm{d}x=\int-10^{2\arccos x}\mathrm{d}(\arccos x)=-\dfrac{10^{2\arccos x}}{2\ln 10}+C.$
(19) $\int\tan\sqrt{1+x^2}\cdot\dfrac{x\mathrm{d}x}{\sqrt{1+x^2}}=\dfrac{1}{2}\int\tan\sqrt{1+x^2}\cdot\dfrac{\mathrm{d}(1+x^2)}{\sqrt{1+x^2}}$
$$=\int\tan\sqrt{1+x^2}\mathrm{d}\left(\sqrt{1+x^2}\right)$$
$$=-\ln\left|\cos\sqrt{1+x^2}\right|+C.$$
(20) $\int\dfrac{\arctan\sqrt{x}}{\sqrt{x}(1+x)}\mathrm{d}x=\int\dfrac{2\arctan\sqrt{x}}{1+x}\mathrm{d}\sqrt{x}=\int2\arctan\sqrt{x}\mathrm{d}(\arctan\sqrt{x})$
$$=(\arctan\sqrt{x})^2+C.$$
(21) $\int\dfrac{1+\ln x}{(x\ln x)^2}\mathrm{d}x=\int\dfrac{\mathrm{d}(x\ln x)}{(x\ln x)^2}=-\dfrac{1}{x\ln x}+C.$
(22) $\int\dfrac{\mathrm{d}x}{\sin x\cos x}=\int\csc 2x\mathrm{d}(2x)=\ln|\csc 2x-\cot 2x|+C=\ln|\tan x|+C.$
(23) $\int\dfrac{\ln\tan x}{\cos x\sin x}\mathrm{d}x=\int\dfrac{\ln\tan x}{\tan x}\mathrm{d}(\tan x)=\int\ln\tan x\mathrm{d}(\ln\tan x)$
$$=\frac{(\ln\tan x)^2}{2}+C.$$
(24) $\int\cos^3x\mathrm{d}x=\int(1-\sin^2x)\mathrm{d}(\sin x)=\sin x-\dfrac{1}{3}\sin^3x+C.$
(25) $\int\cos^2(\omega t+\varphi)\mathrm{d}t=\int\dfrac{\cos 2(\omega t+\varphi)+1}{2}\mathrm{d}t=\dfrac{\sin 2(\omega t+\varphi)}{4\omega}+\dfrac{t}{2}+C.$
(26) $\int\sin 2x\cos 3x\mathrm{d}x=\int\dfrac{1}{2}(\sin 5x-\sin x)\mathrm{d}x=-\dfrac{1}{10}\cos 5x+\dfrac{1}{2}\cos x+C.$
(27) $\int\cos x\cos\dfrac{x}{2}\mathrm{d}x=\int\dfrac{1}{2}\left(\cos\dfrac{3}{2}x+\cos\dfrac{1}{2}x\right)\mathrm{d}x$
$$=\frac{1}{3}\sin\frac{3}{2}x+\sin\frac{1}{2}x+C.$$
(28) $\int\sin 5x\sin 7x\mathrm{d}x=\int-\dfrac{1}{2}(\cos 12x-\cos 2x)\mathrm{d}x$
$$=-\frac{1}{24}\sin 12x+\frac{1}{4}\sin 2x+C.$$
(29) $\int\tan^3x\sec x\mathrm{d}x=\int(\sec^2x-1)\mathrm{d}(\sec x)=\dfrac{1}{3}\sec^3x-\sec x+C.$
(30) $\int\dfrac{\mathrm{d}x}{\mathrm{e}^x+\mathrm{e}^{-x}}=\int\dfrac{\mathrm{e}^x\mathrm{d}x}{\mathrm{e}^{2x}+1}=\int\dfrac{\mathrm{d}(\mathrm{e}^x)}{\mathrm{e}^{2x}+1}=\arctan(\mathrm{e}^x)+C.$
(31) $\int\dfrac{1-x}{\sqrt{9-4x^2}}\mathrm{d}x=\dfrac{1}{2}\int\dfrac{\mathrm{d}\left(\dfrac{2x}{3}\right)}{\sqrt{1-\left(\dfrac{2x}{3}\right)^2}}+\dfrac{1}{8}\int\dfrac{\mathrm{d}(9-4x^2)}{\sqrt{9-4x^2}}$
$$=\frac{\arcsin\frac{2x}{3}}{2}+\frac{\sqrt{9-4x^2}}{4}+C.$$
(32) $\int\dfrac{x^3}{9+x^2}\mathrm{d}x=\int x\mathrm{d}x-\dfrac{9}{2}\int\dfrac{\mathrm{d}(9+x^2)}{9+x^2}=\dfrac{x^2}{2}-\dfrac{9}{2}\ln(9+x^2)+C.$
(33) $\int\dfrac{\mathrm{d}x}{2x^2-1}=\dfrac{1}{2}\int\left(\dfrac{1}{\sqrt{2}x-1}-\dfrac{1}{\sqrt{2}x+1}\right)\mathrm{d}x=\dfrac{1}{2\sqrt{2}}\ln\left|\dfrac{\sqrt{2}x-1}{\sqrt{2}x+1}\right|+C.$
(34) $\int\dfrac{\mathrm{d}x}{(x+1)(x-2)}=\int\dfrac{1}{3}\left(\dfrac{1}{x-2}-\dfrac{1}{x+1}\right)\mathrm{d}x$
$$=\frac{1}{3}\ln\left|\frac{x-2}{x+1}\right|+C.$$
(35) $\int\dfrac{x}{x^2-x-2}\mathrm{d}x=\int\dfrac{x}{(x-2)(x+1)}\mathrm{d}x=\int\dfrac{1}{3}\left(\dfrac{2}{x-2}+\dfrac{1}{x+1}\right)\mathrm{d}x$
$$=\frac{2}{3}\ln|x-2|+\frac{1}{3}\ln|x+1|+C.$$
(36) 设 $x=a\sin u\left(-\dfrac{\pi}{2}<u<\dfrac{\pi}{2}\right)$，则 $\sqrt{a^2-x^2}=a\cos u$，$\mathrm{d}x=a\cos u\mathrm{d}u$，于是
$$\int\frac{x^2\mathrm{d}x}{\sqrt{a^2-x^2}}=\int a^2\sin^2u\mathrm{d}u=a^2\int\frac{1-\cos 2u}{2}\mathrm{d}u$$
$$=\frac{a^2}{2}\left(u-\frac{\sin 2u}{2}\right)+C$$
$$=\frac{a^2}{2}\arcsin\frac{x}{a}-\frac{x\sqrt{a^2-x^2}}{2}+C.$$
(37) 当 $x>1$ 时，
$$\int\frac{\mathrm{d}x}{x\sqrt{x^2-1}}\stackrel{x=\frac{1}{t}}{=}-\int\frac{\mathrm{d}t}{\sqrt{1-t^2}}=-\arcsin t+C$$
$$=-\arcsin\frac{1}{x}+C,$$
当 $x<-1$ 时，
$$\int\frac{\mathrm{d}x}{x\sqrt{x^2-1}}\stackrel{x=\frac{1}{t}}{=}\int\frac{\mathrm{d}t}{\sqrt{1-t^2}}=\arcsin t+C=\arcsin\frac{1}{x}+C,$$
故在 $(-\infty,-1)$ 或 $(1,+\infty)$ 内，有
$$\int\frac{\mathrm{d}x}{x\sqrt{x^2-1}}=-\arcsin\frac{1}{|x|}+C.$$
(38) 设 $x=\tan u\left(-\dfrac{\pi}{2}<u<\dfrac{\pi}{2}\right)$，则 $\sqrt{x^2+1}=\sec u,\mathrm{d}x=\sec^2u\mathrm{d}u$，于是
$$\int\frac{\mathrm{d}x}{\sqrt{(x^2+1)^3}}=\int\cos u\mathrm{d}u=\sin u+C=\frac{x}{\sqrt{1+x^2}}+C.$$
(39) 当 $x>3$ 时，令 $x=3\sec u\left(0\leqslant u<\dfrac{\pi}{2}\right)$，
$$\int\frac{\sqrt{x^2-9}}{x}\mathrm{d}x=\int3\tan^2u\mathrm{d}u=3\int(\sec^2u-1)\mathrm{d}u=3\tan u-3u+C$$
$$=\sqrt{x^2-9}-3\arccos\frac{3}{x}+C;$$
当 $x<-3$ 时，令 $x=3\sec u\left(\dfrac{\pi}{2}<u\leqslant\pi\right)$，
$$\int\frac{\sqrt{x^2-9}}{x}\mathrm{d}x=-3\int\tan^2u\mathrm{d}u=-3\int(\sec^2u-1)\mathrm{d}u=-3\tan u+3u+C'$$
$$=\sqrt{x^2-9}+3\arccos\frac{3}{x}+C'$$
$$=\sqrt{x^2-9}-3\arccos\frac{3}{-x}+C'+3\pi,$$
故可统一写作 $\int\dfrac{\sqrt{x^2-9}}{x}\mathrm{d}x=\sqrt{x^2-9}-3\arccos\dfrac{3}{|x|}+C.$
(40) $\int\dfrac{\mathrm{d}x}{1+\sqrt{2x}}\stackrel{x=\frac{u^2}{2}}{=}\int\dfrac{u\mathrm{d}u}{1+u}=u-\ln(1+u)+C=\sqrt{2x}-\ln(1+\sqrt{2x})+C.$
(41) 令 $x=\sin t\left(-\dfrac{\pi}{2}<t<\dfrac{\pi}{2}\right)$，则 $\sqrt{1-x^2}=\cos t,\mathrm{d}x=\cos t\mathrm{d}t$，于是
$$\int\frac{\mathrm{d}x}{1+\sqrt{1-x^2}}=\int\frac{\cos t}{1+\cos t}\mathrm{d}t=\int\frac{2\cos^2\frac{t}{2}-1}{2\cos^2\frac{t}{2}}\mathrm{d}t=t-\tan\frac{t}{2}+C$$
$$=t-\frac{\sin t}{1+\cos t}+C=\arcsin x-\frac{x}{1+\sqrt{1-x^2}}+C.$$
(42) 设 $x=\sin t\left(-\dfrac{\pi}{4}<t<\dfrac{\pi}{2}\right)$，则 $\sqrt{1-x^2}=\cos t,\mathrm{d}x=\cos t\mathrm{d}t$，于是
$$\int\frac{\mathrm{d}x}{x+\sqrt{1-x^2}}=\int\frac{\cos t\mathrm{d}t}{\sin t+\cos t},$$
记 $I_1=\displaystyle\int\dfrac{\cos t\mathrm{d}t}{\sin t+\cos t},I_2=\displaystyle\int\dfrac{\sin t\mathrm{d}t}{\sin t+\cos t}$，利用
$$I_1+I_2=\int\mathrm{d}t=t+C,$$
$$I_1-I_2=\int\frac{\cos t-\sin t}{\sin t+\cos t}\mathrm{d}t=\int\frac{\mathrm{d}(\sin t+\cos t)}{\sin t+\cos t}=\ln|\sin t+\cos t|+C,$$
求得
$$I_1=\int\frac{\cos t\mathrm{d}t}{\sin t+\cos t}=\frac{1}{2}\left(t+\ln|\sin t+\cos t|\right)+C,$$
即求得在 $\left(-\dfrac{\sqrt2}{2},1\right)$ 内，有
$$\int\frac{\mathrm{d}x}{x+\sqrt{1-x^2}}=\frac{1}{2}\left(\arcsin x+\ln\left|x+\sqrt{1-x^2}\right|\right)+C;$$
再设 $x=\sin t\left(-\dfrac{\pi}{2}<t<-\dfrac{\pi}{4}\right)$，重复上面的过程，可得在 $\left(-1,-\dfrac{\sqrt2}{2}\right)$ 内有与上面不定积分形式相同的结果. 从而在 $\left(-1,-\dfrac{\sqrt2}{2}\right)$ 或 $\left(-\dfrac{\sqrt2}{2},1\right)$ 内，有
$$\int\frac{\mathrm{d}x}{x+\sqrt{1-x^2}}=\frac{1}{2}\left(\arcsin x+\ln\left|x+\sqrt{1-x^2}\right|\right)+C.$$
(43) $\int\dfrac{x-1}{x^2+2x+3}\mathrm{d}x=\int\dfrac{x+1-2}{(x+1)^2+2}\mathrm{d}x=\dfrac{1}{2}\int\dfrac{\mathrm{d}[(x+1)^2+2]}{(x+1)^2+2}-\sqrt{2}\int\dfrac{\mathrm{d}\left(\dfrac{x+1}{\sqrt2}\right)}{\left(\dfrac{x+1}{\sqrt2}\right)^2+1}$
$$=\frac{1}{2}\ln(x^2+2x+3)-\sqrt2\arctan\frac{x+1}{\sqrt2}+C.$$
(44) 设 $x=\tan t\left(-\dfrac{\pi}{2}<t<\dfrac{\pi}{2}\right)$，则 $x^2+1=\sec^2t,\mathrm{d}x=\sec^2t\mathrm{d}t$，于是
$$\int\frac{x^3+1}{(x^2+1)^2}\mathrm{d}x=\int\frac{\tan^3t+1}{\sec^2t}\mathrm{d}t$$
$$=\int\frac{\cos^2t-1}{\cos t}\mathrm{d}(\cos t)+\int\frac{1+\cos 2t}{2}\mathrm{d}t$$
$$=\frac{1}{2}\cos^2t-\ln\cos t+\frac{t}{2}+\frac{1}{4}\sin 2t+C$$
$$=\frac{1}{2}\cos^2t-\ln\cos t+\frac{t}{2}+\frac{1}{2}\sin t\cos t+C.$$
按 $\tan t=x$ 作辅助三角形（图4-3），便有
$\cos t=\dfrac{1}{\sqrt{1+x^2}},\quad\sin t=\dfrac{x}{\sqrt{1+x^2}},$
于是
$$\int\frac{x^3+1}{(x^2+1)^2}\mathrm{d}x=\frac{1+x}{2(1+x^2)}+\frac{1}{2}\ln(1+x^2)+\frac{1}{2}\arctan x+C.$$`,
      exp: String.raw`识别 $f(g(x))g'(x)$ 结构，令 $u=g(x)$ 凑微分后用基本公式，最后回代。`,
      fig: 'assets/img/fig4-3.png',
      rubric: [
        {text: String.raw`第(1)–(9)小题正确`, score: 2},
        {text: String.raw`第(10)–(18)小题正确`, score: 2},
        {text: String.raw`第(19)–(27)小题正确`, score: 2},
        {text: String.raw`第(28)–(36)小题正确`, score: 2},
        {text: String.raw`第(37)–(44)小题正确`, score: 2}
      ]
    }
  ]
};
