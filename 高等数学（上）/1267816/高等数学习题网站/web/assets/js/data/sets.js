/* 高等数学（上）第1章题库：习题 1-1 至 1-10 与总习题一。
   每套一个文件。题目字段：
     id      固定且不重复
     type    choice（自动判分）| calc（查看参考答案后三档自评）
     q       题干，支持 $...$ 与 $$...$$ 公式
     score   本题满分
     ans     calc 为参考答案；choice 为正确选项字母
     opts    choice 的选项数组
     exp     思路提示
     rubric  评分标准 [{text, score}]，各条分值之和等于 score
     fig     配图相对路径（可选） */
import s1 from './ch1-1.js';
import s2 from './ch1-2.js';
import s3 from './ch1-3.js';
import s4 from './ch1-4.js';
import s5 from './ch1-5.js';
import s6 from './ch1-6.js';
import s7 from './ch1-7.js';
import s8 from './ch1-8.js';
import s9 from './ch1-9.js';
import s10 from './ch1-10.js';
import sz from './ch1-z.js';

export default [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, sz];
