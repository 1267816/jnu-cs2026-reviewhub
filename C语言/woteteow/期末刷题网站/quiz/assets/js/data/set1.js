/* 练习1 题库数据。加题直接往数组里追加一条对象即可，字段见 docs/MAINTENANCE.md。 */
const SET1 = [
/* ===== 一、单项选择题 ===== */
{id:"s1-choice-1",point:["第1章 程序设计与C语言基础", "程序入口与main函数"],type:"choice", q:"以下说法正确的是________", opts:[
 "C语言程序总是从第一个函数开始执行",
 "在C语言程序中，要调用函数必须在main()函数中定义",
 "C语言程序总是从main()函数开始执行",
 "C语言程序中的main()函数必须放在程序的开始部分"], ans:"C",
 exp:"C 程序的执行入口恒为 main()，与它写在文件中的位置、与其它函数定义的先后都无关。"},

{id:"s1-choice-2",point:["第2章 数据类型与运算符", "基本数据类型"],type:"choice", q:"C语言中最简单的数据类型包括________", opts:[
 "整型、实型、逻辑型","整型、实型、字符型","整型、字符型、逻辑型","字符型、实型、逻辑型"], ans:"B",
 exp:"C 的基本类型只有整型、实型（浮点）、字符型；C89 没有逻辑型，逻辑真假用 0 / 非 0 表示。"},

{id:"s1-choice-3",point:["第2章 数据类型与运算符", "赋值表达式与运算符"],type:"choice", q:"若变量已正确定义并赋值，以下符合C语言语法的表达式是________", opts:[
 "a:=b+1","a=b=c+2","int 18.5%3","a=a+7=c+b"], ans:"B",
 exp:"赋值运算符右结合，a=b=c+2 合法；:= 不是 C 的运算符；% 只能用于整型且 int 18.5%3 缺括号；a+7 不是左值，不能赋值。"},

{id:"s1-choice-4",point:["第2章 数据类型与运算符", "表达式中的类型转换"],type:"choice", q:"设变量a是int型，f是float型，i是double型，则表达式 10+'a'+i*f 值的数据类型为________", opts:[
 "int","float","double","不确定"], ans:"C",
 exp:"10 与 'a' 为 int，i 为 double，float 参与运算自动升为 double，整个表达式按 double 计算。"},

{id:"s1-choice-5",point:["第4章 选择结构", "if嵌套与else配对"],type:"choice", q:"有如下程序，该程序的输出结果是________",
 code:`main(){
    int a=2, b=-1, c=2;
    if(a<b)
        if(b<0) c=0;
        else c++;
    printf("%d\\n", c);
}`, opts:["0","1","2","3"], ans:"C",
 exp:"a<b 为假（2<-1 不成立），内层 if 与 else 整块都不执行，c 保持 2。注意 else 与最近的 if 配对。"},

{id:"s1-choice-6",point:["第2章 数据类型与运算符", "逻辑运算短路求值"],type:"choice", q:"有以下程序，执行后输出结果是________",
 code:`main(){
    int i=1, j=1, k=2;
    if((j++||k++) && i++)
        printf("%d,%d,%d\\n", i, j, k);
}`, opts:["1,1,2","2,2,1","2,2,2","2,2,3"], ans:"C",
 exp:"j++ 取 1 为真，j 变 2，|| 右侧 k++ 不再执行（k 仍 2）；&& 右侧 i++ 取 1 为真，i 变 2。输出 2,2,2。"},

{id:"s1-choice-7",point:["第5章 循环结构", "break与continue"],type:"choice", q:"下列说法中错误的是________", opts:[
 "只能在循环体内使用break语句",
 "在循环体内使用break语句可以使流程跳出本层循环体，从而提前结束本层循环",
 "在while和do…while循环中，continue语句并没有使整个循环终止",
 "continue的作用是结束本次循环，即跳过本次循环体中余下尚未执行的语句，接着再一次进行循环判断"], ans:"A",
 exp:"break 还可用于 switch 语句中跳出分支；说它“只能在循环体内使用”是错的。"},

{id:"s1-choice-8",point:["第6章 数组与字符串", "二维数组下标与越界"],type:"choice", q:"若有说明 int a[3][4]; 则a数组元素的非法引用是________", opts:[
 "a[0][2*1]","a[1][3]","a[4-2][0]","a[0][4]"], ans:"D",
 exp:"列下标范围 0~3，a[0][4] 越界；a[4-2][0] 即 a[2][0]，合法。"},

{id:"s1-choice-9",point:["第6章 数组与字符串", "二维数组遍历与对角线"],type:"choice", q:"定义如下变量和数组，则下面语句的输出结果是________",
 code:`int k;
int a[3][3]={9,8,7,6,5,4,3,2,1};
for(k=0;k<3;k++) printf("%d",a[k][k]);`, opts:["7 5 3","9 5 1","9 6 3","7 4 1"], ans:"B",
 exp:"取的是主对角线元素 a[0][0]、a[1][1]、a[2][2]，即 9、5、1。"},

{id:"s1-choice-10",point:["第6章 数组与字符串", "字符数组与字符串赋值"],type:"choice", q:"下述对C语言字符数组的描述中错误的是________", opts:[
 "字符数组的下标从0开始",
 "字符数组中的字符串可以进行整体输入/输出",
 "可以在赋值语句中通过赋值运算符“=”对字符数组整体赋值",
 "字符数组可以存放字符串"], ans:"C",
 exp:"数组名是地址常量，不能整体赋值；只能用 strcpy / 逐个元素赋值，或在定义时初始化。"},

{id:"s1-choice-11",point:["第6章 数组与字符串", "字符串函数strlen与strcpy"],type:"choice", q:"阅读下列程序，执行后程序的运行结果为________",
 code:`#include "stdio.h"
#include "string.h"
main(){
    char a[30]="nice to meet you!";
    strcpy(a+strlen(a)/2, "you");
    printf("%s\\n", a);
}`, opts:["nice to meet you you","nice to","meet you you","nice to you"], ans:"D",
 exp:"strlen(a)=16，从 a+8（即第 9 个字符 “m”）起被 \"you\" 覆盖，得到 \"nice to you\"。"},

{id:"s1-choice-12",point:["第7章 函数", "函数调用与形参"],type:"choice", q:"若已定义的函数有返回值，则以下关于该函数调用的叙述中错误的是________", opts:[
 "函数调用可以作为独立的语句存在",
 "函数调用可以作为一个函数的实参",
 "函数调用可以出现在表达式中",
 "函数调用可以作为一个函数的形参"], ans:"D",
 exp:"形参只能是变量（定义时的参数名），不能是函数调用；实参才可以是表达式或函数调用。"},

{id:"s1-choice-13",point:["第6章 数组与字符串", "指针与字符数组的关系"],type:"choice", q:"若有下面的程序段：char s[]=\"china\"; char *p; p=s; 则下列叙述正确的是________", opts:[
 "s和p完全相同",
 "数组s中的内容和指针变量p中的内容相等",
 "s数组长度和p所指向的字符串长度相等",
 "*p与s[0]相等"], ans:"D",
 exp:"p 指向 s 的首元素，*p 就是 s[0]（'c'）。s 是数组名（地址常量），p 是指针变量，两者不同类；数组占 6 字节，字符串长度 5。"},

{id:"s1-choice-14",point:["第8章 指针", "二级指针"],type:"choice", q:"已知 char **t; 则变量t是________", opts:[
 "指向char变量的指针","指向指针的char变量","指向指针的指针","以上说法都不对"], ans:"C",
 exp:"**t 表示二级指针：t 指向一个 char* 变量，即指向指针的指针。"},

{id:"s1-choice-15",point:["第9章 结构体与共用体", "结构体类型与变量"],type:"choice", q:"设有以下说明语句，则下面的叙述不正确的是________",
 code:`struct stu{
    int a;
    float b;
} stutype;`, opts:[
 "struct是结构体类型的关键字",
 "struct stu是用户定义的结构体类型",
 "stutype是用户定义的结构体类型名",
 "a和b都是结构体成员名"], ans:"C",
 exp:"stutype 是结构体类型的变量名，类型名是 struct stu。"},

/* ===== 二、判断对错题 ===== */
{id:"s1-tf-1",point:["第1章 程序设计与C语言基础", "数据类型与存储类型"],type:"tf", q:"C语言中变量定义既有数据类型，又有存储类型。", ans:true,
 exp:"如 int a; 是数据类型，static int a; 中的 static 为存储类型，定义可同时包含两者。"},
{id:"s1-tf-2",point:["第2章 数据类型与运算符", "关系表达式与逻辑表达式"],type:"tf", q:"在C语言中，表达式 0<a<10 与表达式 a>0&&a<10 是等价的。", ans:false,
 exp:"0<a<10 先算 0<a 得 0 或 1，再与 10 比较，结果恒为真，与 a>0&&a<10 不等价。"},
{id:"s1-tf-3",point:["第4章 选择结构", "switch-case与break穿透"],type:"tf", q:"在switch-case语句中，case语句必须与break语句配对使用。", ans:false,
 exp:"break 可以省略，此时发生“穿透”，继续执行下一个 case 的语句。"},
{id:"s1-tf-4",point:["第5章 循环结构", "for循环执行顺序"],type:"tf", q:"若变量已正确定义，在 for(i=1;i<=10;i++) s=s+i; 语句段中，每执行一次循环，语句 i=1 都需要执行一次。", ans:false,
 exp:"i=1 是初始化表达式，整个 for 只执行一次，之后只执行条件与 i++。"},
{id:"s1-tf-5",point:["第5章 循环结构", "do-while循环"],type:"tf", q:"do-while 循环语句的循环体至少无条件执行一次", ans:true,
 exp:"do-while 先执行循环体再判断条件，因此循环体至少执行一次。"},
{id:"s1-tf-6",point:["第6章 数组与字符串", "数组名与整体赋值"],type:"tf", q:"正确定义数组之后，可以利用赋值符号“=”对数组名称赋值。", ans:false,
 exp:"数组名是地址常量，不能被赋值；只能用 strcpy 等方式或逐个元素赋值。"},
{id:"s1-tf-7",point:["第7章 函数", "值传递"],type:"tf", q:"在C语言函数调用中，参数传递采用值传递时，实参和形参共用同一个地址空间", ans:false,
 exp:"值传递时形参是实参的副本，占用不同存储单元，形参改变不影响实参。"},
{id:"s1-tf-8",point:["第1章 程序设计与C语言基础", "typedef类型别名"],type:"tf", q:"typedef 可以增加新类型", ans:false,
 exp:"typedef 只是为已有类型起别名，并未创建新的数据类型。"},
{id:"s1-tf-9",point:["第7章 函数", "static局部变量初始化"],type:"tf", q:"对于未赋值的static int类型变量，C语言编译器将其自动赋值为0。", ans:true,
 exp:"静态存储类变量（static、全局）未初始化时自动置 0；auto 局部变量的值不确定。"},
{id:"s1-tf-10",point:["第8章 指针", "指针赋值与类型匹配"],type:"tf", q:"相同类型的指针可以相互赋值，不同类型的指针不能相互赋值。", ans:true,
 exp:"同类型指针可直接赋值；不同类型需强制类型转换，否则编译告警或出错。"},

/* ===== 三、填空题 ===== */
{id:"s1-fill-1",point:["第2章 数据类型与运算符", "求余运算与奇偶判断"],type:"fill", q:"设 y 是 int 型，请写出 y 为奇数的关系表达式 __________。",
 ans:["y%2==1","y%2!=0","y%2","1==y%2"], exp:"y%2 的值为 1 表示奇数；也可写成 y%2!=0。"},

{id:"s1-fill-2",point:["第6章 数组与字符串", "字符串比较strcmp"],type:"fill", q:"当函数 strcmp(s1,s2) 的值为一个负整数时，说明字符串 s1 __________ 字符串 s2。",
 ans:["小于","<"], exp:"strcmp 按 ASCII 码逐字符比较，返回值 <0 表示 s1<s2。"},

{id:"s1-fill-3",point:["第6章 数组与字符串", "数组名与首地址"],type:"fill", q:"C语言中，数组名称是一个地址常量，代表数组的 __________。",
 ans:["起始地址","首地址","第一个元素的地址","首元素地址"], exp:"数组名代表数组所占连续存储区的起始地址。"},

{id:"s1-fill-4",point:["第6章 数组与字符串", "二维数组初始化"],type:"fill", q:"设 int a[2][3]={{2},{3}}; 则数组元素 __________ 的值为3。",
 ans:["a[1][0]"], exp:"第二行第一个元素：a[1][0]=3，其余元素为 0。"},

{id:"s1-fill-5",point:["第1章 程序设计与C语言基础", "结构化程序三种控制结构"],type:"fill", q:"结构化程序规定的三种基本控制结构是顺序、选择及 __________ 结构。",
 ans:["循环"], exp:"顺序、选择（分支）、循环是结构化程序设计的三种基本结构。"},

{id:"s1-fill-6",point:["第4章 选择结构", "if与switch分支结构"],type:"fill", q:"C语言中可以使用 if 语句和 __________ 语句来实现分支结构。",
 ans:["switch"], exp:"if 适合区间判断，switch 适合多分支等值判断。"},

{id:"s1-fill-7",point:["第7章 函数", "局部变量与全局变量"],type:"fill", q:"从作用域角度划分，变量可以划分为局部变量和 __________ 变量。",
 ans:["全局","外部","全局变量"], exp:"按作用域分为局部变量与全局（外部）变量。"},

{id:"s1-fill-8",point:["第8章 指针", "指针与取地址运算"],type:"fill", q:"若有定义 int *p,a; 则能使指针变量p指向变量a的语句是 __________。",
 ans:["p=&a;","p=&a","p = &a;"], exp:"& 取地址，把 a 的地址赋给指针 p。"},

{id:"s1-fill-9",point:["第7章 函数", "函数调用实参个数"],type:"fill", q:"若有调用语句 f(a, b, f(a+b, a-b, c)); 则函数 f 的形参个数是 __________。",
 ans:["3","三"], exp:"以最外层调用为准，实参为 a、b 和一次内层调用 f(...)，共 3 个。"},

{id:"s1-fill-10",point:["第7章 函数", "static局部变量存储"],type:"fill", q:"在整个程序运行期间占据着永久存储单元的局部变量是 __________ 类型。",
 ans:["static","静态","静态局部","static int","静态变量"], exp:"static 局部变量存放在静态存储区，生命周期贯穿整个程序运行期。"},

/* ===== 四、程序运行结果题 ===== */
{id:"s1-output-1",point:["第5章 循环结构", "循环与字符输出"],type:"output", q:"阅读下面程序，写出程序运行结果。",
 code:`#include "stdio.h"
main(){
    char a, b;
    for(a='0', b='9'; a<b; a++, b--)
        printf("%c%c", a, b);
    printf("\\n");
}`, ans:["0918273645"],
 exp:"a 从 '0' 递增、b 从 '9' 递减，每轮输出两个字符：09、18、27、36，当 a='4'、b='5' 时停止（共 4 轮）。"},

{id:"s1-output-2",point:["第4章 选择结构", "switch穿透"],type:"output", q:"阅读下面的程序，若输入的是 'A'，写出程序的输出结果。",
 code:`#include "stdio.h"
main(){
    char a;
    a = getchar();
    switch(a){
        case 65: printf("%c", 'A');
        case 66: printf("%c", 'B');
        default: printf("%s\\n", "other");
    }
}`, ans:["ABother"],
 exp:"'A' 的 ASCII 码为 65，进入 case 65 后无 break，依次穿透执行 case 66 与 default，输出 ABother。"},

{id:"s1-output-3",point:["第5章 循环结构", "continue与循环累加"],type:"output", q:"阅读下面程序，写出程序的输出结果。",
 code:`#include <stdio.h>
void main(){
    int i, k=0, a=0, b=0;
    for(i=1; i<=4; i++){
        k++;
        if(k%2==0){
            a = a + k;
            continue;
        }
        b = b + k;
        a = a + k;
    }
    printf("k=%d a=%d b=%d\\n", k, a, b);
}`, ans:["k=4 a=10 b=4"],
 exp:"k 为偶数时只累加 a 并 continue；奇数时 a、b 都累加。k=1: a=1,b=1；k=2: a=3；k=3: a=6,b=4；k=4: a=10。"},

{id:"s1-output-4",point:["第6章 数组与字符串", "一维数组递推"],type:"output", q:"阅读下面语句，写出程序的输出结果。",
 code:`#include <stdio.h>
void main(){
    int i, n[5]={0};
    for(i=1; i<=4; i++){
        n[i] = n[i-1]*2 + 1;
        printf("%d ", n[i]);
    }
    printf("\\n");
}`, ans:["1 3 7 15"],
 exp:"递推 n[i]=2*n[i-1]+1，从 n[0]=0 起依次得 1、3、7、15。"},

{id:"s1-output-5",point:["第7章 函数", "static局部变量"],type:"output", q:"阅读下面语句，写出程序的输出结果。",
 code:`void fun(){
    static int a=0;
    a += 2;
    printf("%d ", a);
}
main(){
    int cc;
    for(cc=1; cc<4; cc++) fun();
    printf("\\n");
}`, ans:["2 4 6"],
 exp:"static 局部变量 a 只初始化一次，三次调用后依次输出 2、4、6。"},

{id:"s1-output-6",point:["第8章 指针", "指针作函数参数"],type:"output", q:"阅读下面语句，写出程序的输出结果。",
 code:`int fun(int x, int y, int *p, int *q){
    *p = x*y;
    *q = x/y;
}
main(){
    int a, b, c, d;
    a=4; b=3;
    fun(a, b, &c, &d);
    printf("%d,%d\\n", c, d);
}`, ans:["12,1","12，1"],
 exp:"指针作形参把结果带回主函数：c=4*3=12，d=4/3=1（整除）。"},

{id:"s1-output-7",point:["第8章 指针", "指针遍历字符串"],type:"output", q:"写出程序运行结果。",
 code:`main(){
    char str[]="123", *ps=str;
    while(*ps) ps++;
    for(ps--; ps-str>=0; ps--)
        puts(ps);
}`, ans:["3\n23\n123"],
 exp:"先用循环把 ps 移到字符串末尾的 '\\0'，再回退从后往前 puts，逐行输出 3、23、123。"},

{id:"s1-output-8",point:["第9章 结构体与共用体", "结构体值传递"],type:"output", q:"阅读下面语句，写出程序的输出结果。",
 code:`#include "stdio.h"
struct ty{
    int data;
    char c;
};
main(){
    struct ty a={30, 'x'};
    fun(a);
    printf("%d%c", a.data, a.c);
}
fun(struct ty b){
    b.data = 20;
    b.c = 'y';
}`, ans:["30x"],
 exp:"结构体按值传递，函数内修改的是副本，主函数中 a 仍是 30 和 'x'。"},

/* ===== 五、程序填空题 ===== */
{id:"s1-codefill-1",point:["第6章 数组与字符串", "数组与循环：斐波那契数列"],type:"codefill", q:"求斐波那契数列的前20个数，每行输出5个。请补全程序。",
 code:`#include<stdio.h>
main(){
    int f, f1, f2, i;
    f1 = 0; f2 = 1;
    printf("%6d, %6d,", f1, f2);
    for(i=3; i<=20; i++){
        f = {{1}};
        printf("%6d, ", f);
        if({{2}})  printf("\\n");
        f1 = f2;
        f2 = {{3}};
    }
    printf("\\n");
}`,
 blanks:[{a:["f1+f2","f2+f1"]},{a:["i%5==0","i%5==0?1:0","!(i%5)","0==i%5"]},{a:["f","f1"]}],
 exp:"f 为前两项之和；每输出 5 个数换行（i 是 5 的倍数）；再把 f2 赋给 f1、f 赋给 f2 以便递推。"},

{id:"s1-codefill-2",point:["第5章 循环结构", "循环求最值"],type:"codefill", q:"从键盘输入若干学生成绩，输出最高分和最低分，输入负数时结束。请补全程序。",
 code:`#include<stdio.h>
main(){
    float x, amax, amin;
    scanf("%f", &x);
    amax = x;
    amin = x;
    while({{1}}){
        if(x > amax) amax = x;
        else if({{2}}) amin = x;
        scanf("%f", &x);
    }
    printf("\\namax=%f\\namin=%f\\n", amax, amin);
}`,
 blanks:[{a:["x>=0","x>0","x>=0.0","x>0.0"]},{a:["x<amin","amin>x"]}],
 exp:"循环条件为输入非负（负数结束）；次大判断处更新最小值。"},

{id:"s1-codefill-3",point:["第6章 数组与字符串", "字符串反转"],type:"codefill", q:"将一个字符串 str 的内容颠倒过来。请补全程序。",
 code:`#include<string.h>
main(){
    int i, j, {{1}};
    char str[]={"1234567"};
    for(i=0, j=strlen(str){{2}}; i<j; i++, j--){
        k = str[i];
        str[i] = str[j];
        str[j] = k;
    }
    printf("%s\\n", str);
}`,
 blanks:[{a:["k"]},{a:["-1","- 1"]}],
 exp:"用中间变量 k 交换首尾字符；j 取最后一个字符下标 strlen(str)-1。"},

{id:"s1-codefill-4",point:["第6章 数组与字符串", "二维数组对角线求和"],type:"codefill", q:"求出 3×3 数组 arr 两条对角线上元素之和。请补全程序。",
 code:`#include "stdio.h"
main(){
    int arr[3][3]={2,3,4,8,3,2,7,9,8}, a=0, b=0, i, j;
    for(i=0; i<3; i++)
        for(j=0; j<3; j++)
            if({{1}}) a = a + arr[i][j];
    for(i=0; i<3; i++)
        for({{2}}; j>=0; j--)
            if({{3}}) b = b + arr[i][j];
    printf("%d,%d\\n", a, b);
}`,
 blanks:[{a:["i==j","j==i"]},{a:["j=2"]},{a:["i+j==2","j==2-i"]}],
 exp:"主对角线满足 i==j；副对角线每行从 j=2 开始，满足 i+j==2。"},

{id:"s1-codefill-5",point:["第7章 函数", "二维数组作函数参数"],type:"codefill", q:"select 函数在 N 行 M 列的二维数组中选出最大值返回，并通过形参传回其行下标。请补全程序。",
 code:`#define N 3
#define M 3
select(int a[N][M], int *n){
    int i, j, row=1, colum=1;
    for(i=0; i<N; i++)
        for(j=0; j<M; j++)
            if(a[i][j] > a[row][colum]){ row=i; colum=j; }
    *n = {{1}};
    return {{2}};
}
main(){
    int a[N][M]={9,11,23,6,1,15,9,17,20}, max, n;
    max = select(a, &n);
    printf("max=%d,line=%d\\n", max, n);
}`,
 blanks:[{a:["row"]},{a:["a[row][colum]"]}],
 exp:"记录最大值所在的行下标 row；返回最大值元素本身。"},

{id:"s1-codefill-6",point:["第8章 指针", "指针与字符串比较"],type:"codefill", q:"my_cmp 函数比较字符串 s 和 t：相等返回 0，否则返回第一个不同字符的 ASCII 码差值。请补全程序。",
 code:`my_cmp(char *s, char *t){
    while({{1}}){
        if(*s == '\\0') return 0;
        ++s; ++t;
    }
    return {{2}};
}`,
 blanks:[{a:["*s==*t","*s == *t"]},{a:["*s-*t"]}],
 exp:"两串当前字符相同则继续后移；遇到不同则返回 *s-*t。"},

{id:"s1-codefill-7",point:["第8章 指针", "指针与子串匹配"],type:"codefill", q:"函数 fun 判断 p 所指字符串中是否存在 q 所指子串，存在返回 1，否则返回 0。请补全程序。",
 code:`int fun(char *p, char *q){
    char *s;
    while(*p != '\\0'){
        {{1}};
        while({{2}}){
            s++; p++;
        }
        if(*s == '\\0')
            return 1;
        {{3}};
    }
    return 0;
}`,
 blanks:[{a:["s=q"]},{a:["*s!='\\0'&&*s==*p","*s==*p&&*s!='\\0'","*s&&*s==*p"]},{a:["p++"]}],
 exp:"每次从当前位置开始用 s 逐字符与 p 比较；匹配失败后主串指针 p 后移一位重新尝试。"}
];

export default SET1;
