/* 线性代数题库：第1章习题一与补充题 1.1–1.6，第2章习题二。
   题目字段：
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
import s3 from './ch2-1.js';

export default [s1, s2, s3];
