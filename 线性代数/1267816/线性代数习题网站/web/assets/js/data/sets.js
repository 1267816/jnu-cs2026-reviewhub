/* 线性代数题库：第1章习题一与补充题 1.1–1.6，第2–6章习题二～习题六。
   题目字段：
     id      固定且不重复
     type    calc（查看参考答案后按评分标准逐项自评）
     q       题干，支持 $...$ 与 $$...$$ 公式
     score   本题满分
     ans     参考答案与解题过程
     exp     思路提示（可为空）
     rubric  评分标准 [{text, score}]，各条分值之和等于 score
     fig     配图相对路径（可选） */
import s1 from './ch1-1.js';
import s2 from './ch1-2.js';
import s3 from './ch2-1.js';
import s4 from './ch3-1.js';
import s5 from './ch4-1.js';
import s6 from './ch5-1.js';
import s7 from './ch6-1.js';
import s8 from './ch-examples.js';

export default [s1, s2, s3, s4, s5, s6, s7, s8];
