/* 模拟考试客观题版本：由课后习题就地改造，独立id，src指向原题。 */
export default {
  id: 'o-ch5-1',
  name: '习题五 相似矩阵及二次型',
  questions: [
    {
      id: 'o-ch5-1-q1',
      src: 'ch5-1-q1',
      point: ['第5章 相似矩阵及二次型', '内积与正交化'],
      type: 'fill',
      score: 2,
      q: String.raw`设 $\boldsymbol{a}=(1,0,-2)^{\mathrm{T}},\ \boldsymbol{b}=(-4,2,3)^{\mathrm{T}}$，$\boldsymbol{c}$ 与 $\boldsymbol{a}$ 正交且 $\boldsymbol{b}=\lambda\boldsymbol{a}+\boldsymbol{c}$，则 $\lambda=$______。`,
      ans: String.raw`$-2$`,
      exp: String.raw`以 $\boldsymbol{a}^{\mathrm{T}}$ 左乘 $\boldsymbol{b}=\lambda\boldsymbol{a}+\boldsymbol{c}$，由 $\boldsymbol{a}^{\mathrm{T}}\boldsymbol{c}=0$ 得 $\lambda=\dfrac{\boldsymbol{a}^{\mathrm{T}}\boldsymbol{b}}{\boldsymbol{a}^{\mathrm{T}}\boldsymbol{a}}=-2$。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q3',
      src: 'ch5-1-q3',
      point: ['第5章 相似矩阵及二次型', '内积与正交化'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：矩阵 $\begin{pmatrix}1&-\dfrac{1}{2}&\dfrac{1}{3}\\-\dfrac{1}{2}&1&\dfrac{1}{2}\\\dfrac{1}{3}&\dfrac{1}{2}&-1\end{pmatrix}$ 是正交矩阵。`,
      ans: false,
      exp: String.raw`验证 $A^TA=E$ 或列向量组是标准正交基；证明对称正交矩阵利用 $H^T=H$、$H^TH=E$。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q4',
      src: 'ch5-1-q4',
      point: ['第5章 相似矩阵及二次型', '内积与正交化'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：设 $\boldsymbol{x}^{\mathrm{T}}\boldsymbol{x}=1$，$H=E-2\boldsymbol{xx}^{\mathrm{T}}$，则 $H$ 是对称的正交矩阵。`,
      ans: true,
      exp: String.raw`验证 $A^TA=E$ 或列向量组是标准正交基；证明对称正交矩阵利用 $H^T=H$、$H^TH=E$。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q7',
      src: 'ch5-1-q7',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：设 $A$ 为 $n$ 阶矩阵，则 $A^{\mathrm{T}}$ 与 $A$ 的特征值相同。`,
      ans: true,
      exp: String.raw`用特征方程 $|A-\lambda E|=|(A-\lambda E)^T|$、特征值的多项式关系、矩阵秩与特征子空间维数讨论。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q8',
      src: 'ch5-1-q8',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：设 $n$ 阶矩阵 $A,B$ 满足 $R(A)+R(B)<n$，则 $A$ 与 $B$ 有公共的特征值和公共的特征向量。`,
      ans: true,
      exp: String.raw`用特征方程 $|A-\lambda E|=|(A-\lambda E)^T|$、特征值的多项式关系、矩阵秩与特征子空间维数讨论。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q9',
      src: 'ch5-1-q9',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若矩阵 $A$ 满足 $A^2-3A+2E=O$，则 $A$ 的特征值只能取 $1$ 或 $2$。`,
      ans: true,
      exp: String.raw`用特征方程 $|A-\lambda E|=|(A-\lambda E)^T|$、特征值的多项式关系、矩阵秩与特征子空间维数讨论。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q10',
      src: 'ch5-1-q10',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若 $A$ 为正交矩阵且 $|A|=-1$，则 $\lambda=-1$ 是 $A$ 的特征值。`,
      ans: true,
      exp: String.raw`用特征方程 $|A-\lambda E|=|(A-\lambda E)^T|$、特征值的多项式关系、矩阵秩与特征子空间维数讨论。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q11',
      src: 'ch5-1-q11',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：若 $\lambda\ne0$ 是 $AB$ 的特征值，则 $\lambda$ 也是 $BA$ 的特征值。`,
      ans: true,
      exp: String.raw`用特征方程 $|A-\lambda E|=|(A-\lambda E)^T|$、特征值的多项式关系、矩阵秩与特征子空间维数讨论。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q12',
      src: 'ch5-1-q12',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'fill',
      score: 2,
      q: String.raw`已知 $3$ 阶矩阵 $A$ 的特征值为 $1,2,3$，则 $|A^*-5A^2+7A|=$______。`,
      ans: String.raw`$18$`,
      exp: String.raw`由特征值写出 $A^*$ 与多项式 $f(A)$ 的特征值，行列式等于特征值之积。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q13',
      src: 'ch5-1-q13',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'fill',
      score: 2,
      q: String.raw`已知 $3$ 阶矩阵 $A$ 的特征值为 $1,2,-3$，则 $|A^*+3A+2E|=$______。`,
      ans: String.raw`$25$`,
      exp: String.raw`由特征值写出 $A^*$ 与多项式 $f(A)$ 的特征值，行列式等于特征值之积。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q14',
      src: 'ch5-1-q14',
      point: ['第5章 相似矩阵及二次型', '相似矩阵与对角化'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：设 $A,B$ 都是 $n$ 阶矩阵且 $A$ 可逆，则 $AB$ 与 $BA$ 相似。`,
      ans: true,
      exp: String.raw`由 $A$ 可逆，$AB=A(BA)A^{-1}$ 即得 $AB\sim BA$。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q15',
      src: 'ch5-1-q15',
      point: ['第5章 相似矩阵及二次型', '相似矩阵与对角化'],
      type: 'choice',
      score: 2,
      q: String.raw`设矩阵 $A=\begin{pmatrix}2&0&1\\3&1&x\\4&0&5\end{pmatrix}$ 可相似对角化，则 $x=$（　）。`,
      opts: [String.raw`$3$`, String.raw`$-3$`, String.raw`$0$`, String.raw`$4$`],
      ans: 'A',
      exp: String.raw`可相似对角化需有 $n$ 个线性无关特征向量（重根的特征子空间维数等于重数）；由 $Ap=\lambda p$ 解参数。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q16',
      src: 'ch5-1-q16',
      point: ['第5章 相似矩阵及二次型', '相似矩阵与对角化'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：已知 $\boldsymbol{p}=(1,1,-1)^{\mathrm{T}}$ 是 $A=\begin{pmatrix}2&-1&2\\5&a&3\\-1&b&-2\end{pmatrix}$ 的特征向量，则 $A$ 不能相似于对角阵。`,
      ans: true,
      exp: String.raw`可相似对角化需有 $n$ 个线性无关特征向量（重根的特征子空间维数等于重数）；由 $Ap=\lambda p$ 解参数。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q24',
      src: 'ch5-1-q24',
      point: ['第5章 相似矩阵及二次型', '特征值与特征向量'],
      type: 'fill',
      score: 2,
      q: String.raw`设 $\boldsymbol{a}\neq\boldsymbol{0}$，$A=\boldsymbol{aa}^{\mathrm{T}}$，则 $A$ 的非零特征值为______。`,
      ans: String.raw`$\boldsymbol{a}^{\mathrm{T}}\boldsymbol{a}$`,
      exp: String.raw`$A=aa^T$ 的秩为 $1$，非零特征值为 $\mathrm{tr}A=a^Ta$，零为 $n-1$ 重特征值，特征向量由 $a^Tx=0$ 给出。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q30',
      src: 'ch5-1-q30',
      point: ['第5章 相似矩阵及二次型', '二次型与正定性'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：二次型 $f=\boldsymbol{x}^{\mathrm{T}}A\boldsymbol{x}$ 在 $\|\boldsymbol{x}\|=1$ 时的最大值为矩阵 $A$ 的最大特征值。`,
      ans: true,
      exp: String.raw`求矩阵特征值，正交对角化后令 $x=Py$，标准形系数为特征值；证明最值用特征值展开。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q32',
      src: 'ch5-1-q32',
      point: ['第5章 相似矩阵及二次型', '二次型与正定性'],
      type: 'choice',
      score: 2,
      q: String.raw`设 $f=x_1^2+x_2^2+5x_3^2+2ax_1x_2-2x_1x_3+4x_2x_3$ 为正定二次型，则 $a$ 的取值范围是（　）。`,
      opts: [String.raw`$-\dfrac{4}{5}<a<0$`, String.raw`$0<a<\dfrac{4}{5}$`, String.raw`$-1<a<1$`, String.raw`$a>0$`],
      ans: 'A',
      exp: String.raw`用顺序主子式全大于零（或特征值全正）判定并求参数范围。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q33',
      src: 'ch5-1-q33',
      point: ['第5章 相似矩阵及二次型', '二次型与正定性'],
      type: 'choice',
      score: 2,
      q: String.raw`二次型 $f=-2x_1^2-6x_2^2-4x_3^2+2x_1x_2+2x_1x_3$ 是（　）。`,
      opts: [String.raw`负定`, String.raw`正定`, String.raw`不定`, String.raw`半正定`],
      ans: 'A',
      exp: String.raw`用顺序主子式全大于零（或特征值全正）判定并求参数范围。`,
      rubric: []
    },
    {
      id: 'o-ch5-1-q34',
      src: 'ch5-1-q34',
      point: ['第5章 相似矩阵及二次型', '二次型与正定性'],
      type: 'tf',
      score: 2,
      q: String.raw`判断：对称矩阵 $A$ 为正定的充分必要条件是存在可逆矩阵 $U$ 使 $A=U^{\mathrm{T}}U$。`,
      ans: true,
      exp: String.raw`必要性由正定矩阵有 $A=P\Lambda P^T$ 取 $U=\Lambda^{1/2}P^T$；充分性验证 $A=U^TU$ 正定。`,
      rubric: []
    }
  ]
};
