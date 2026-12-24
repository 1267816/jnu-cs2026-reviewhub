/* 练习3 题库数据。加题直接往数组里追加一条对象即可，字段见 docs/MAINTENANCE.md。 */
const SET3 = [
/* ===== 一、单项选择题 ===== */
{id:"s3-choice-1",point:["第8章 指针", "指针定义与初始化"],type:"choice", q:"下面的定义语句中正确的是________", opts:[
 "char a='A' b='B';","float a=b=10.0;","int a=10, *b=&a;","float *a, b=&a;"], ans:"C",
 exp:"C 中同时定义了 int 变量 a 并让 int* 指针 b 指向它，类型匹配；A 缺分号；B 中 b 未定义；D 把 float* 赋给 float 变量，类型不符。"},

{id:"s3-choice-2",point:["第1章 程序设计与C语言基础", "编译链接与可执行程序"],type:"choice", q:"用C语言编写得到的代码程序________", opts:[
 "可立即执行","是一个源程序","经过编译即可执行","经过编译解释才能执行"], ans:"B",
 exp:"C 是编译型语言，源程序需经编译、链接生成可执行文件才能运行。"},

{id:"s3-choice-3",point:["第2章 数据类型与运算符", "条件表达式与非零为真"],type:"choice", q:"若给定条件表达式 (M)?(a++):(a--)，则其中表达式M________", opts:[
 "和(M==0)等价","和(M==1)等价","和(M!=0)等价","和(M!=1)等价"], ans:"C",
 exp:"条件运算符判断条件是“非 0 即真”，与 M!=0 等价。"},

{id:"s3-choice-4",point:["第7章 函数", "函数调用实参个数与逗号表达式"],type:"choice", q:"有函数调用语句 fun(x+y, (a,b), fun(n+k, a, (x,y))); 此函数的形参个数为________", opts:["3","4","5","有语法错误"], ans:"A",
 exp:"逗号表达式 (a,b)、(x,y) 各是一个实参，最外层共 3 个实参。"},

{id:"s3-choice-5",point:["第6章 数组与字符串", "字符串比较strcmp"],type:"choice", q:"判断两个字符串s1和s2是否相等，应该使用________", opts:[
 "if(s1==s2)","if(s1=s2)","if(strcpy(s1,s2))","if(strcmp(s1,s2)==0)"], ans:"D",
 exp:"字符串比较用 strcmp，返回 0 表示相等；== 比较的是地址。"},

{id:"s3-choice-6",point:["第6章 数组与字符串", "二维数组初始化"],type:"choice", q:"以下不能对二维数组a进行正确初始化的语句是________", opts:[
 "int a[2][3]={{0}};","int a[][3]={{1,2},{0}}","int a[2][3]={{1,2},{3,4},{5,6}};","int a[][3]={1,2,3,4,5,6};"], ans:"C",
 exp:"a 只有 2 行，却给了 3 组行初值，越界；其余写法均合法。"},

{id:"s3-choice-7",point:["第7章 函数", "值传递"],type:"choice", q:"在调用函数时，如果实参是简单变量，它与对应形参之间的数据传递方式是________", opts:[
 "地址传递","单向值传递","由实参传给形参，再由形参传回实参","传递方式由用户指定"], ans:"B",
 exp:"简单变量作实参是单向值传递，形参变化不影响实参。"},

{id:"s3-choice-8",point:["第7章 函数", "函数定义与返回值"],type:"choice", q:"下列函数定义不正确的是________", opts:[
 "int max(int x, int y){ int z; z=x>y?x:y; return(z); }",
 "int max(x, y){ int x, y, z; z=x>y?x:y; return(z); }",
 "int max(){ int x, y, z; z=x>y?x:y; }",
 "int max(){ }"], ans:"C",
 exp:"该函数声明返回 int，却没有 return 语句，无法带回函数值（B 的参数声明问题在旧式定义中属于编译器可报错之列，本题按参考答案取 C）。"},

{id:"s3-choice-9",point:["第8章 指针", "指针赋值与scanf"],type:"choice", q:"若有定义 int *p, m=5, n; 则下面程序段正确的是________", opts:[
 "p=&n; *p=m;","p=&n, scanf(\"%d\", *p);","p=&n; scanf(\"%d\", &p);","scanf(\"%d\", &p); *p=m;"], ans:"A",
 exp:"先让 p 指向 n，再通过 *p 赋值；scanf 需要地址，*p 是值、&p 是二级指针，均不正确。"},

{id:"s3-choice-10",point:["第8章 指针", "指针数组"],type:"choice", q:"若有定义 int *p[3]; 则以下叙述中正确的是________", opts:[
 "定义了一个基类型为int的指针变量p，该变量具有三个指针",
 "定义了一个指针数组p，该数组含有三个元素，每个元素都是基类型为int的指针",
 "定义了一个名为*p的整型数组，该数组含有三个int类型元素",
 "定义了一个可指向一维数组的指针变量p，所指一维数组含有三个int类型元素"], ans:"B",
 exp:"[] 优先级高于 *，p 先与 {{3}} 结合成数组，元素类型为 int*。"},

{id:"s3-choice-11",point:["第6章 数组与字符串", "字符串长度与转义字符"],type:"choice", q:"设有定义 char *p=\"\\nabc\\015def\\0\"; 则 printf(\"%d\\n\", strlen(p)) 的输出结果是________", opts:["11","9","8","4"], ans:"C",
 exp:"'\\n' 1 个、abc 3 个、'\\015' 1 个、def 3 个，共 8 个字符，strlen 遇 '\\0' 结束。"},

{id:"s3-choice-12",point:["第7章 函数", "register存储类别"],type:"choice", q:"为了提高程序的运行速度，在函数中把整型变量定义为什么存储类型？", opts:[
 "auto","static","register","extern"], ans:"C",
 exp:"register 建议编译器把变量放入寄存器，减少访存，提高速度。"},

{id:"s3-choice-13",point:["第6章 数组与字符串", "二维数组指针引用与越界"],type:"choice", q:"若有下列定义和语句，则对a数组元素的非法引用是________",
 code:`int a[2][3], (*ptr)[3];
ptr = a;`, opts:["*(ptr[1]+2)","*(&a[0][0]+2)","ptr[0][0]","*(a+1)[2]"], ans:"D",
 exp:"(a+1)[2] 等价于 *(a+3)，已越界；正确写法是 *(*(a+1)+2)。"},

{id:"s3-choice-14",point:["第10章 预处理与文件", "main函数命令行参数"],type:"choice", q:"不合法的main函数命令行参数表示形式是________", opts:[
 "main(int arc, char *arv[])","main(int arc, char **arv)","main(int argc, char *argv)","main(int argc, char *argv[])"], ans:"C",
 exp:"argv 必须是字符指针数组或二级指针，单个 char* 无法表示参数表。"},

{id:"s3-choice-15",point:["第9章 结构体与共用体", "结构体指针与scanf"],type:"choice", q:"设有如下定义，下面各输入语句中错误的是________",
 code:`struct ss{ char name[10]; int age; char sex; } std[3], *p=std;`, opts:[
 "scanf(\"%d\", &(*p).age);","scanf(\"%s\", std.name);","scanf(\"%c\", &std[0].sex);","scanf(\"%c\", p->sex);"], ans:"D",
 exp:"scanf 需要地址，p->sex 是字符值，应写 &p->sex（B 中 std.name 用法也有问题，本题按参考答案取 D）。"},

/* ===== 二、判断对错题 ===== */
{id:"s3-tf-1",point:["第4章 选择结构", "break在switch与循环中的作用"],type:"tf", q:"break语句主要用于终止switch语句和循环语句的执行。", ans:true,
 exp:"break 跳出 switch 分支或最内层循环。"},
{id:"s3-tf-2",point:["第2章 数据类型与运算符", "字符常量与字符串常量"],type:"tf", q:"\"a\" 和 'a' 均是占用1个字节的内存空间的数据。", ans:false,
 exp:"'a' 是字符常量占 1 字节；\"a\" 是字符串占 2 字节（含 '\\0'）。"},
{id:"s3-tf-3",point:["第6章 数组与字符串", "gets字符串输入"],type:"tf", q:"C语言中，可以使用gets函数输入包含空格的字符串。", ans:true,
 exp:"gets 读入整行直到回车，可包含空格（但存在越界风险，实际工程建议 fgets）。"},
{id:"s3-tf-4",point:["第6章 数组与字符串", "数组名的标识符规则"],type:"tf", q:"数组名不能与其在同一作用域内的其他变量名相同。", ans:false,
 exp:"参考答案判为“错”。严格来说数组名同样是标识符，同一作用域内确实不能与其它变量重名，这句话本身更接近“对”；考试时以任课老师的口径为准，这里保留原卷答案。"},
{id:"s3-tf-5",point:["第5章 循环结构", "无限循环"],type:"tf", q:"for( ; ; ) 和 while(1) 的功能是相同的。", ans:true,
 exp:"两者条件恒为真，都是无限循环。"},
{id:"s3-tf-6",point:["第8章 指针", "字符指针与字符串常量"],type:"tf", q:"定义 char *str=\"student\" 的功能是将 \"student\" 赋值给一个字符串变量。", ans:false,
 exp:"str 是指针，指向字符串常量，并未定义字符串变量，且该常量不可修改。"},
{id:"s3-tf-7",point:["第2章 数据类型与运算符", "逗号运算符与分隔符"],type:"tf", q:"在C语言中，逗号既可以作为运算符，也可以作为分隔符。", ans:true,
 exp:"如 int a,b; 中为分隔符，x=(a,b) 中为逗号运算符。"},
{id:"s3-tf-8",point:["第7章 函数", "static变量初始化"],type:"tf", q:"对于未赋值的static int类型变量，C语言编译器将其自动赋值为0。", ans:true,
 exp:"静态存储区变量未显式初始化时自动置 0。"},
{id:"s3-tf-9",point:["第8章 指针", "指针间接访问"],type:"tf", q:"设有定义和语句 double r=99, *p=&r; *p=r; 是把变量r的值赋值给指针变量p。", ans:false,
 exp:"*p=r 是把 r 的值写入 p 所指的存储单元（即 r 本身），不是给 p 赋值。"},
{id:"s3-tf-10",point:["第8章 指针", "指针后置自增"],type:"tf", q:"程序段 char *t=\"abcde\"; printf(\"%s\", t++) 的运行结果是字符串'cde'。", ans:false,
 exp:"t++ 先输出整个 \"abcde\"，再让 t 后移一位；输出不是 cde。"},

/* ===== 三、填空题 ===== */
{id:"s3-fill-1",point:["第2章 数据类型与运算符", "关系表达式与逻辑与"],type:"fill", q:"为了表示关系 x≥y≥z，应使用的C语言表达式为 __________。",
 ans:["x>=y&&y>=z","x>=y && y>=z"], exp:"C 不能连写比较，需用逻辑与连接两个关系表达式。"},

{id:"s3-fill-2",point:["第4章 选择结构", "switch表达式类型"],type:"fill", q:"switch(表达式)中的表达式可以接受的类型包括整型和 __________。",
 ans:["字符型","char","字符"], exp:"整型（含枚举）与字符型。"},

{id:"s3-fill-3",point:["第6章 数组与字符串", "数组名与首地址"],type:"fill", q:"在C语言中，数组名称是一个地址常量，代表数组的 __________ 地址。",
 ans:["起始","首","第一个元素","首元素"], exp:"数组名代表数组存储区的起始地址。"},

{id:"s3-fill-4",point:["第6章 数组与字符串", "二维数组初始化与下标"],type:"fill", q:"执行声明语句 int a[][3]={1,2,3,4,5,6}; 后，数组元素 __________ 的值是4。",
 ans:["a[1][0]"], exp:"每行 3 个元素，4 是第二行第一个，即 a[1][0]。"},

{id:"s3-fill-5",point:["第7章 函数", "递归函数求值"],type:"fill", q:"对递归函数 int f(int n){ return (n==0)?1: f(n-1)+2;}，f(3) 的返回值是 __________。",
 ans:["7"], exp:"f(0)=1，f(1)=3，f(2)=5，f(3)=7。"},

{id:"s3-fill-6",point:["第5章 循环结构", "continue"],type:"fill", q:"在循环语句中，可以使用 __________ 语句提前结束本次循环进入下次循环。",
 ans:["continue"], exp:"continue 跳过本次循环剩余语句，直接进入下一次判断；break 是结束整个循环。"},

{id:"s3-fill-7",point:["第7章 函数", "函数定义不能嵌套"],type:"fill", q:"在C程序中，函数的 __________ 不能嵌套，但是函数的调用是可以嵌套的。",
 ans:["定义"], exp:"C 不允许在函数体内定义函数，但可以嵌套调用。"},

{id:"s3-fill-8",point:["第7章 函数", "局部变量默认存储类别auto"],type:"fill", q:"在C语言中，凡未指定存储类别的局部变量的隐含存储类别是 __________。",
 ans:["auto","自动","自动型"], exp:"局部变量默认 auto，生存期随函数调用结束而结束。"},

{id:"s3-fill-9",point:["第8章 指针", "函数指针"],type:"fill", q:"语句 int (*fp)(); 定义了 fp 是一个指向 __________ 的指针变量。",
 ans:["函数","函数入口","函数代码"], exp:"(*fp) 说明 fp 是指针，后面的 () 说明它指向返回 int 的函数。"},

{id:"s3-fill-10",point:["第1章 程序设计与C语言基础", "结构化程序三种控制结构"],type:"fill", q:"结构化程序规定的三种基本控制结构是顺序、__________ 和循环结构。",
 ans:["选择","分支"], exp:"顺序、选择（分支）、循环。"},

/* ===== 四、程序运行结果题 ===== */
{id:"s3-output-1",point:["第4章 选择结构", "switch嵌套与穿透"],type:"output", q:"写出运行下面程序的输出结果。",
 code:`#include <stdio.h>
void main(){
    int x=1, y=0;
    switch(x){
        case 1:
            switch(y){
                case 0: printf("first\\n"); break;
                case 1: printf("second\\n"); break;
            }
        case 2: printf("third");
    }
}`, ans:["first\nthird","first third"],
 exp:"先在内层 switch 输出 first 并 break（只跳出内层）；外层 case 1 无 break，穿透到 case 2 输出 third。"},

{id:"s3-output-2",point:["第5章 循环结构", "continue与循环"],type:"output", q:"运行下面程序，写出输入为4时的输出结果。",
 code:`#include<stdio.h>
void main(){
    int i, n;
    scanf("%d", &n);
    for(i=1; i<=n; i++){
        if(i%2) printf("*");
        else continue;
        printf("#");
    }
    printf("$\\n");
}`, ans:["*#*#$"],
 exp:"奇数输出 * 后继续输出 #；偶数 continue 跳过 #。i=1、3 得 *#，最后输出 $。"},

{id:"s3-output-3",point:["第8章 指针", "指针访问数组元素"],type:"output", q:"写出运行下面程序的输出结果。",
 code:`#include <stdio.h>
void main(){
    int x[]={1,2,3,4,5}, y=0, i, *p;
    p = &x[1];
    for(i=0; i<=2; i++){
        y += *p;
        p++;
    }
    printf("%d\\n", y);
}`, ans:["9"],
 exp:"p 从 x[1] 开始，取 x[1]+x[2]+x[3]=2+3+4=9。"},

{id:"s3-output-4",point:["第6章 数组与字符串", "二维数组下三角求和"],type:"output", q:"写出运行下面程序的输出结果。",
 code:`#include <stdio.h>
void main(){
    int a[3][3]={{1,2},{3,4},{5,6}}, i, j, s=0;
    for(i=1; i<3; i++)
        for(j=0; j<i; j++)
            s += a[i][j];
    printf("%d", s);
}`, ans:["14"],
 exp:"累加下三角元素：a[1][0]=3、a[2][0]=5、a[2][1]=6，和为 14。"},

{id:"s3-output-5",point:["第7章 函数", "局部变量与全局变量"],type:"output", q:"写出运行下面程序的输出结果。",
 code:`#include <stdio.h>
int m=9;
int fun2(int x, int y){
    int m=3;
    return(x*y-m);
}
int main(){
    int a=7, b=5;
    printf("%d\\n", fun2(a,b)/m);
}`, ans:["3"],
 exp:"fun2 内局部 m=3，35-3=32；返回主函数后 /m 用的是全局 m=9，32/9=3。"},

{id:"s3-output-6",point:["第6章 数组与字符串", "字符数组统计单词"],type:"output", q:"运行下面程序，写出输入字符串 \"I am a student\" 之后的输出结果。",
 code:`#include<stdio.h>
#include<string.h>
int main(){
    char s[50], c;
    int i, num=0, word=0;
    gets(s);
    for(i=0; c=s[i]; i++)
        if(c == ' ')
            word=0;
        else if(word == 0){
            word=1;
            num++;
        }
    printf("%d\\n", num);
}`, ans:["4"],
 exp:"统计单词个数：每遇到空格置 word=0，非空格且 word=0 说明新单词开始，共 4 个单词。"},

{id:"s3-output-7",point:["第7章 函数", "函数嵌套调用与全局变量"],type:"output", q:"写出运行下面程序的输出结果。",
 code:`#include<stdio.h>
int func(int a, int b){
    int d=0;
    static int c=3;
    d = a+b+c++;
    return d;
}
int main(){
    int x=2, y=5, z=8, r;
    r = func(func(x,y), z);
    printf("%d\\n", r);
}`, ans:["22"],
 exp:"内层 func(2,5)=2+5+3=10，c 变 4；外层 func(10,8)=10+8+4=22，c 变 5。"},

{id:"s3-output-8",point:["第8章 指针", "指针数组与字符串逆序"],type:"output", q:"写出运行下面程序的输出结果。",
 code:`#include<stdio.h>
int main(){
    char ch[3][4]={"123","456","78"}, *p[3];
    int i;
    for(i=0; i<3; i++) p[i]=ch[i];
    for(i=2; i>=0; i--) printf("%s", p[i]);
}`, ans:["78456123"],
 exp:"指针数组逆序输出三行字符串：78、456、123 依次拼接。"},

/* ===== 五、程序填空题 ===== */
{id:"s3-codefill-1",point:["第7章 函数", "函数调用与交替求和"],type:"codefill", q:"调用函数 fun 计算 m=1-2+3-4+…+9-10，并输出结果。请补全程序。",
 code:`#include <stdio.h>
int fun(int n){
    int m=0, f=1, i;
    for(i=1; {{1}}; i++){
        m += i*f;
        f = {{2}};
    }
    return m;
}
void main(){
    printf("m=%d\\n", {{3}});
}`,
 blanks:[{a:["i<=n","i<=n;"]},{a:["(-1)*f","-f"]},{a:["fun(10)"]}],
 exp:"符号位每轮取反；主函数调用 fun(10) 求前 10 项。"},

{id:"s3-codefill-2",point:["第6章 数组与字符串", "字符数组大小写转换与回绕"],type:"codefill", q:"fun 函数把 ch 中的大写字母转换成字母序列中的下一个大写字母，Z 转换成 A，其它字符不变。请补全程序。",
 code:`char fun(char ch){
    if(ch == 'Z')
        ch = {{1}};
    else if(ch >= 'A' && ch <= 'Y')
        ch = {{2}};
    return ch;
}`,
 blanks:[{a:["'A'","\"A\""]},{a:["ch+1","ch + 1"]}],
 exp:"Z 回绕到 A；其余大写字母 ASCII 码加 1。"},

{id:"s3-codefill-3",point:["第5章 循环结构", "循环统计平均值"],type:"codefill", q:"统计输入的 10 个整数的平均值及其中正数的个数。请补全程序。",
 code:`#include <stdio.h>
int main(){
    int i, a, n=0, s=0;
    printf("请输入10个整数：\\n");
    for(i=0; i<10; i++){
        {{1}};
        s += a;
        if(a > 0)
            {{2}};
    }
    printf("平均值为%f，共有%d个正数。\\n", {{3}}, n);
}`,
 blanks:[{a:["scanf(\"%d\",&a)","scanf(\"%d\", &a)"]},{a:["n++"]},{a:["s/10.0","(float)s/10","s/10.0"]}],
 exp:"循环读入 10 个数并累加，正数计数；平均值需用浮点除法 s/10.0。"},

{id:"s3-codefill-4",point:["第6章 数组与字符串", "二维数组杨辉三角"],type:"codefill", q:"下面程序输出前 5 行的杨辉三角形。请补全程序。",
 code:`#include<stdio.h>
void main(){
    static int a[5][5];
    int i, j;
    for(i=0; i<5; i++){
        for(j=0; j<=i; j++){
            if(j==0 || j==i)
                {{1}};
            else
                a[i][j] = {{2}} + a[i-1][j];
            printf("%-3d", a[i][j]);
        }
        printf("\\n");
    }
}`,
 blanks:[{a:["a[i][j]=1","a[i][j] = 1;"]},{a:["a[i-1][j-1]"]}],
 exp:"每行首尾为 1；其余元素等于上一行相邻两数之和。"},

{id:"s3-codefill-5",point:["第7章 函数", "数组与指针作函数参数"],type:"codefill", q:"函数 maxmin 求整型数组 a 的最大元素和最小元素。请补全程序。",
 code:`#include<stdio.h>
void maxmin(int a[][3], int n, int *max, int *min){
    int i, j;
    *max = *min = a[0][0];
    for(i=0; i<n; i++)
        for(j=0; j<n; j++)
            if({{1}}) *max = a[i][j];
            else if({{2}}) *min = a[i][j];
}
void main(){
    int x[3][3]={{1,2,3},{9,5,6},{-1,0,3}};
    int m1, m2;
    maxmin({{3}});
    printf("max=%d,min=%d\\n", m1, m2);
}`,
 blanks:[{a:["a[i][j]>*max","a[i][j] > *max"]},{a:["a[i][j]<*min","a[i][j] < *min"]},
         {a:["x,3,&m1,&m2","x, 3, &m1, &m2"]}],
 exp:"用指针带回最大值与最小值；调用时传入数组名、阶数以及两个变量的地址。"},

{id:"s3-codefill-6",point:["第6章 数组与字符串", "数组循环移位"],type:"codefill", q:"把 n 个整数前面各数顺序向后移动 m 个位置，最后 m 个数变成最前 m 个数（1 2 3 4 5 移动 2 位得 4 5 1 2 3）。请补全程序。",
 code:`void move(int a[10], int n, int m){
    int i, j, k, b[10];
    for(i=0; i<m; i++)
        b[i] = {{1}};
    for(j=n-m-1; j>=0; j--)
        a[j+m] = {{2}};
    for(k=0; k<m; k++)
        a[k] = b[k];
}`,
 blanks:[{a:["a[n-m+i]"]},{a:["a[j]"]}],
 exp:"先把末尾 m 个元素暂存到 b；再把前面元素整体后移 m 位；最后把暂存值写回前 m 位。"},

{id:"s3-codefill-7",point:["第6章 数组与字符串", "双指针判断回文串"],type:"codefill", q:"判断输入的字符串是否是“回文”，是则输出 YES，否则输出 NO。请补全程序。",
 code:`#include<stdio.h>
#include<string.h>
int main(){
    char s[50], *pi, *pj;
    int n;
    gets(s);
    n = strlen(s);
    pi = {{1}};
    pj = {{2}};
    while((pi < pj) && ({{3}})){
        pi++;
        pj--;
    }
    if(pi < pj)
        printf("NO\\n");
    else
        printf("YES\\n");
}`,
 blanks:[{a:["s"]},{a:["s+n-1","s+n-1;"]},{a:["*pi==*pj","*pi == *pj"]}],
 exp:"首指针指向首字符、尾指针指向末字符，对称位置字符相同则向中间靠拢；提前不等则跳出，pi<pj 说明不是回文。"}
];

export default SET3;
