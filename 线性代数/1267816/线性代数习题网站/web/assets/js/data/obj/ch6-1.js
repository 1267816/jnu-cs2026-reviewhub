/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch6-1',
  name: '习题六 线性空间与线性变换',
  questions: [
    {
      id: 'o-ch6-1-q2',
      src: 'ch6-1-q2',
      point: ['第6章 线性空间与线性变换', '线性空间与基'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：与向量 $(0,0,1)^{\mathrm{T}}$ 不平行的全体 $3$ 维数组向量，对于数组向量的加法和数乘运算不构成线性空间。`,
      ans: true,
      exp: String.raw`逐条验证加法与数乘的封闭性及八条运算律；不构成线性空间时举出反例说明某条不成立。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q4',
      src: 'ch6-1-q4',
      point: ['第6章 线性空间与线性变换', '线性空间与基'],
      type: 'fill',
      score: 2,
      q: String.raw`在 $\mathbb{R}^{3}$ 中，向量 $\boldsymbol{\alpha}=(7,3,1)^{\mathrm{T}}$ 在基 $\boldsymbol{\alpha}_1=(1,3,5)^{\mathrm{T}},\ \boldsymbol{\alpha}_2=(6,3,2)^{\mathrm{T}},\ \boldsymbol{\alpha}_3=(3,1,0)^{\mathrm{T}}$ 中的坐标为______。`,
      ans: String.raw`$(1,-2,6)^{\mathrm{T}}$`,
      exp: String.raw`由旧基线性表示新基得过渡矩阵 $P$，坐标关系为 $x=Px'$，解线性方程组求坐标。`,
      rubric: []
    },
    {
      id: 'o-ch6-1-q8',
      src: 'ch6-1-q8',
      point: ['第6章 线性空间与线性变换', '线性变换及其矩阵'],
      type: 'choice',
      score: 3,
      q: String.raw`平面上线性变换 $T\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}-1&0\\0&1\end{pmatrix}\begin{pmatrix}x\\y\end{pmatrix}$ 的几何意义是（　）。`,
      opts: [String.raw`关于 $y$ 轴反射`, String.raw`关于 $x$ 轴反射`, String.raw`向 $y$ 轴投影`, String.raw`关于直线 $y=x$ 反射`],
      ans: 'A',
      exp: String.raw`写出变换对基向量的作用，判断是否为投影、反射、旋转等；验证线性变换满足 $T(kA+lB)=kT(A)+lT(B)$。`,
      rubric: []
    }
  ]
};
