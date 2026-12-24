/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch3-1',
  name: '习题3-1 微分中值定理',
  questions: [
    {
      id: 'o-ch3-1-q1',
      src: 'ch3-1-q1',
      point: ['第3章 微分中值定理与导数的应用', '微分中值定理'],
      type: 'fill',
      score: 2,
      q: String.raw`对 $f(x)=\ln\sin x$ 在 $\left[\dfrac{\pi}{6},\dfrac{5\pi}{6}\right]$ 上应用罗尔定理，满足 $f'(\xi)=0$ 的 $\xi=$______。`,
      ans: String.raw`$\dfrac{\pi}{2}$`,
      exp: String.raw`分别验证连续、可导与端点值条件，再按定理结论求出对应的点。`,
      rubric: []
    }
  ]
};
