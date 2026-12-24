/* 练习2 题库数据。加题直接往数组里追加一条对象即可，字段见 docs/MAINTENANCE.md。 */
const SET2 = [
/* ===== 一、单项选择题 ===== */
{id:"s2-choice-1",point:["第7章 函数", "函数定义与调用"],type:"choice", q:"以下叙述中正确的是________", opts:[
 "构成C程序的基本单位是函数",
 "可以在一个函数中定义另一个函数",
 "main()函数必须放在其它函数之前",
 "所有被调用的函数一定要在调用之前进行定义"], ans:"A",
 exp:"C 程序由函数构成，函数内不能定义函数；main 位置任意；被调函数只需在调用前有声明即可。"},

{id:"s2-choice-2",point:["第2章 数据类型与运算符", "自增运算符与整除"],type:"choice", q:"设有 int x=11，则表达式 (x++ * 1/3) 的值是________", opts:["11","12","3","4"], ans:"C",
 exp:"x++ 取原值 11，11*1/3 为整数除法得 3，之后 x 变为 12。"},

{id:"s2-choice-3",point:["第4章 选择结构", "switch表达式类型"],type:"choice", q:"switch(表达式)语句中的“表达式”允许的数据类型是________", opts:[
 "float, int","float, int, char","int, char","char, double"], ans:"C",
 exp:"switch 的表达式必须是整型或字符型（含枚举），不能是 float / double。"},

{id:"s2-choice-4",point:["第5章 循环结构", "while条件中的赋值"],type:"choice", q:"设有程序段 int k=10; while(k=0) k=k-1; 则下面描述中正确的是________", opts:[
 "while循环执行10次","循环体语句一次也不执行","循环是无限循环","循环体语句执行一次"], ans:"B",
 exp:"条件是赋值 k=0，结果为 0（假），循环体一次也不执行（注意不是 k==0）。"},

{id:"s2-choice-5",point:["第6章 数组与字符串", "字符数组存储长度"],type:"choice", q:"设有数组定义 char array[]=\"China\"; 则数组array所占的存储空间为________", opts:[
 "4个字节","5个字节","6个字节","7个字节"], ans:"C",
 exp:"5 个可见字符加 1 个字符串结束标志 '\\0'，共 6 字节。"},

{id:"s2-choice-6",point:["第7章 函数", "函数形参与实参"],type:"choice", q:"下列关于C语言的函数参数说法不正确的是________", opts:[
 "实参可以是常量，变量或表达式",
 "形参可以是常量，变量或表达式",
 "在函数定义时必须制定形参的类型",
 "形参与实参的类型应相同或赋值兼容"], ans:"B",
 exp:"形参只能是变量（含数组、指针），不能是常量或表达式。"},

{id:"s2-choice-7",point:["第8章 指针", "指针与数组作函数参数"],type:"choice", q:"下列程序执行后的输出结果是________",
 code:`void func(int *a, int b[]){
    b[0] = *a + 6;
}
main(){
    int a, b[5];
    a=0; b[0]=3;
    func(&a, b);
    printf("%d\\n", b[0]);
}`, opts:["6","7","8","9"], ans:"A",
 exp:"*a 为 0，b[0]=0+6=6；数组名作实参传的是首地址，修改会带回主函数。"},

{id:"s2-choice-8",point:["第8章 指针", "行指针与二维数组"],type:"choice", q:"若有语句 int s[3][3], (*p)[3]; p=s; 则对s数组元素的引用形式正确的是________", opts:[
 "p+1","*(p+1)","p[1][2]","*(p+1)+2"], ans:"C",
 exp:"p 是行指针（指向含 3 个 int 的一维数组），p[1][2] 即 s[1][2]；*(p+1) 是行地址，*(p+1)+2 是地址而不是元素。"},

{id:"s2-choice-9",point:["第8章 指针", "指针解引用与赋值"],type:"choice", q:"对下面语句描述正确的是________",
 code:`double r=99, *p=&r;
*p=r;`, opts:[
 "以下两处的*p含义相同，都说明给指针变量p赋值",
 "在 double r=99, *p=&r; 中，把r的地址赋值给了p所指的存储单元",
 "语句 *p=r; 把变量r的值赋给指针变量p",
 "语句 *p=r; 取变量r的值放回r中"], ans:"D",
 exp:"*p=r 是把 r 的值写入 p 所指单元（也就是 r 自己），等价于 r=r。"},

{id:"s2-choice-10",point:["第8章 指针", "函数返回指针"],type:"choice", q:"在说明语句 int *fun(); 中，标识符fun代表的是________", opts:[
 "一个用于指向整型数据的指针变量",
 "一个用于指向一维数组的行指针",
 "一个用于指向函数的指针变量",
 "一个返回值为指针型的函数名"], ans:"D",
 exp:"fun 是函数名，返回 int* 型指针；函数指针应写成 int (*fun)();。"},

{id:"s2-choice-11",point:["第9章 结构体与共用体", "结构体类型与变量"],type:"choice", q:"设有以下说明语句，对它的叙述错误的是________",
 code:`struct ex{
    int x;
    float y;
    char z;
} example;`, opts:[
 "struct是结构体类型的关键字",
 "example是结构体类型名",
 "x, y, z都是结构体成员名",
 "struct ex是结构体类型"], ans:"B",
 exp:"example 是结构体变量名，类型名是 struct ex。"},

{id:"s2-choice-12",point:["第8章 指针", "野指针与字符指针赋值"],type:"choice", q:"若有定义 char *p, ch; 则不能正确赋值的语句组是________", opts:[
 "p=&ch; scanf(\"%c\", p);",
 "p=(char *)malloc(1); *p=getchar();",
 "*p=getchar(); p=&ch;",
 "p=&ch; *p=getchar();"], ans:"C",
 exp:"p 未初始化就解引用（野指针），而且顺序反了：应先让 p 指向有效空间再写入。"},

{id:"s2-choice-13",point:["第8章 指针", "指针遍历字符串求长度"],type:"choice", q:"下面函数 st 的功能是________",
 code:`st(char *s){
    char *q = s;
    while(*q != '\\0') q++;
    return(q - s);
}`, opts:[
 "检查字符串中是否含有空字符",
 "生成一个新的字符串q，字符串q是从字符串s的尾部到头部排列的",
 "将字符串s中的非空字符的ASCII码值增1",
 "计算字符串s的长度"], ans:"D",
 exp:"q 走到 '\\0' 处，末地址减首地址即字符个数，等价于 strlen(s)。"},

{id:"s2-choice-14",point:["第9章 结构体与共用体", "结构体成员引用"],type:"choice", q:"下面对结构体成员age引用错误的是________",
 code:`struct student { int age; int num; } stu, *p;
p = &stu;`, opts:["stu.age","stu->age","p->age","(*p).age"], ans:"B",
 exp:"-> 只能用于指针；stu 是变量，应用 stu.age。"},

{id:"s2-choice-15",point:["第7章 函数", "值传递与形参实参"],type:"choice", q:"函数调用时实参为int变量时，关于函数形参和实参叙述正确的是________", opts:[
 "函数实参和对应形参共同占用同一存储单元",
 "函数实参和对应形参分别占用不同的存储单元",
 "同名的实参和形参占用同一存储单元",
 "形参只是形式上存在，并不占用具体的存储单元"], ans:"B",
 exp:"C 的值传递是单向的：形参是实参的副本，各自占用存储单元。"},

/* ===== 二、判断对错题 ===== */
{id:"s2-tf-1",point:["第2章 数据类型与运算符", "类型转换与赋值截断"],type:"tf", q:"若变量a是int类型，那么执行语句 a='A'+1.6; 后，a的值为67。", ans:false,
 exp:"65+1.6=66.6，赋给 int 型变量时截断取整，a 的值为 66。"},
{id:"s2-tf-2",point:["第7章 函数", "局部变量屏蔽全局变量"],type:"tf", q:"在同一个源文件中，外部变量与局部变量同名，则在局部变量的作用范围内，外部变量不起作用。", ans:true,
 exp:"局部变量在其作用域内屏蔽同名的全局变量。"},
{id:"s2-tf-3",point:["第10章 预处理与文件", "文件包含嵌套"],type:"tf", q:"C语言中的文件包含是不可以嵌套的。", ans:false,
 exp:"#include 可以嵌套，被包含文件中还可以包含其它文件（需防止重复包含）。"},
{id:"s2-tf-4",point:["第6章 数组与字符串", "数组名的常量属性"],type:"tf", q:"数组名代表数组的开始地址，所以数组名可以使用++和--运算符。", ans:false,
 exp:"数组名是地址常量，不能自增自减；指针变量才可以。"},
{id:"s2-tf-5",point:["第8章 指针", "指针移动与printf格式"],type:"tf", q:"程序段 char *s=\"abcde\"; s+=2; printf(\"%d\", s) 的运行结果是字符'c'。", ans:false,
 exp:"%d 输出的是 s 的地址值（整数），不是字符；且 s 已指向 'c' 而非输出字符。"},
{id:"s2-tf-6",point:["第9章 结构体与共用体", "结构体嵌套"],type:"tf", q:"结构体的成员也可以是结构体类型。", ans:true,
 exp:"结构体可以嵌套定义，成员可以是另一个结构体类型（不能是自身类型，但可以是自身指针）。"},
{id:"s2-tf-7",point:["第6章 数组与字符串", "二维数组初始化与行数"],type:"tf", q:"设有数组定义 int a[][4]={0,0,0,0,0}; 则数组的行数为2。", ans:true,
 exp:"列数为 4，初值 5 个，不足一行也占一行，故行数为 2。"},
{id:"s2-tf-8",point:["第7章 函数", "局部变量与全局变量同名"],type:"tf", q:"在C程序中局部变量不能与全局变量同名。", ans:false,
 exp:"可以同名，此时局部变量在作用域内屏蔽全局变量。"},
{id:"s2-tf-9",point:["第7章 函数", "函数返回值类型"],type:"tf", q:"C语言规定，函数返回值的类型是由return语句中表达式类型决定。", ans:false,
 exp:"返回值类型由函数定义时指定的类型决定，return 的表达式会被转换为该类型。"},
{id:"s2-tf-10",point:["第7章 函数", "static局部变量的作用域与生存期"],type:"tf", q:"使用static声明局部变量时仅改变其生存期而不改变其作用域。", ans:true,
 exp:"static 局部变量的作用域仍限于本函数（本块），但生存期延长到整个程序运行期。"},

/* ===== 三、填空题 ===== */
{id:"s2-fill-1",point:["第2章 数据类型与运算符", "条件运算符与自增"],type:"fill", q:"如果 a=4, b=3，那么表达式 a++>b ? a : b 的值是 __________。",
 ans:["5"], exp:"a++ 取 4 与 b 比较为真，a 变为 5，条件表达式取 a 的值即 5。"},

{id:"s2-fill-2",point:["第10章 预处理与文件", "预处理功能与宏定义"],type:"fill", q:"C语言提供的主要预处理功能有 __________、文件包含和条件编译。",
 ans:["宏定义","宏替换","宏"], exp:"三大预处理功能：宏定义（宏替换）、文件包含、条件编译。"},

{id:"s2-fill-3",point:["第6章 数组与字符串", "二维数组初始化"],type:"fill", q:"设 int a[2][3]={{2},{3}}; 则数组元素 __________ 的值为3。",
 ans:["a[1][0]"], exp:"第二行第一个元素 a[1][0]=3。"},

{id:"s2-fill-4",point:["第8章 指针", "指针与二维数组地址"],type:"fill", q:"若有定义 int a[3][2]={2,4,6,8,10,12}; 则 *(a[1]+1) 的值是 __________。",
 ans:["8"], exp:"a[1] 是第二行首地址，a[1]+1 指向 a[1][1]，其值为 8。"},

{id:"s2-fill-5",point:["第8章 指针", "指针算术运算"],type:"fill", q:"在指针变量中，指向 __________ 的指针变量对于 ++ 或 -- 运算是无意义的。",
 ans:["函数","函数代码","函数体"], exp:"指针自增自减按所指类型长度移动，只有指向数组/连续内存才有意义；函数指针不能做算术运算。"},

{id:"s2-fill-6",point:["第2章 数据类型与运算符", "逻辑运算符优先级"],type:"fill", q:"设 a=3, b=4, c=5，则逻辑表达式 a || b+c && b==c 的值是 __________。",
 ans:["1"], exp:"&& 优先于 ||：b+c && b==c 为 9&&0=0；再 a||0 为 1。"},

{id:"s2-fill-7",point:["第8章 指针", "指针访问数组元素"],type:"fill", q:"执行完 int a[]={1,2,3,4,5,6}, *p; p=a; *(p+3)+=2; 后，*(p+3) 的值是 __________。",
 ans:["6"], exp:"*(p+3) 即 a[3]=4，加 2 后为 6。"},

{id:"s2-fill-8",point:["第1章 程序设计与C语言基础", "结构化程序三种控制结构"],type:"fill", q:"结构化程序规定的三种基本控制结构是顺序、选择及 __________ 结构。",
 ans:["循环"], exp:"顺序、选择、循环。"},

{id:"s2-fill-9",point:["第7章 函数", "局部变量与全局变量"],type:"fill", q:"从作用域角度划分，变量可以划分为局部变量和 __________ 变量。",
 ans:["全局","外部"], exp:"局部变量（函数内）与全局（外部）变量。"},

{id:"s2-fill-10",point:["第7章 函数", "递归函数"],type:"fill", q:"直接或间接调用 __________ 的函数被称为递归函数。",
 ans:["自己","自身","本身","函数自身"], exp:"递归即函数直接或间接调用自身。"},

/* ===== 四、程序运行结果题 ===== */
{id:"s2-output-1",point:["第7章 函数", "局部变量与全局变量作用域"],type:"output", q:"写出程序的运行结果。",
 code:`int d=1;
fun(int p){
    int d=5;
    d += p;
    printf("%d,", d);
}
main(){
    int a=3;
    fun(a);
    d += a;
    printf("%d\\n", d);
}`, ans:["8,4"],
 exp:"fun 内的 d 是局部变量，5+3=8；主函数中修改的是全局 d，1+3=4。"},

{id:"s2-output-2",point:["第5章 循环结构", "嵌套循环"],type:"output", q:"运行下面程序，写出输入为3时的程序运行结果。",
 code:`#include <stdio.h>
void main(){
    int i, j, n;
    scanf("%d", &n);
    for(i=1; i<=4; i++){
        for(j=1; j<=i; j++)
            printf("*");
        printf("\\n");
    }
}`, ans:["*\n**\n***\n****","* ** *** ****"],
 exp:"n 虽被读入但未参与循环，外层固定 4 次，第 i 行输出 i 个 *：共 4 行，第 4 行为 ****。"},

{id:"s2-output-3",point:["第6章 数组与字符串", "二维数组与对角线"],type:"output", q:"写出程序的运行结果。",
 code:`#include <stdio.h>
void main(){
    int a[3][3]={1,2,3,4,5,6,7,8,9};
    int i, s=0;
    for(i=0; i<=2; i++) s = s + a[i][i];
    printf("%d ", s);
    for(i=0; i<=2; i=i+2) printf("%d ", a[i][2-i]);
}`, ans:["15 3 7"],
 exp:"主对角线和 1+5+9=15；再输出 a[0][2]=3 与 a[2][0]=7。"},

{id:"s2-output-4",point:["第6章 数组与字符串", "字符数组元素后移"],type:"output", q:"写出程序的运行结果。",
 code:`main(){
    char c[6]="abcd", *p;
    p = c+4;
    do{
        *p = *(p-1);
    }while(--p != c);
    puts(c);
}`, ans:["aabcd"],
 exp:"从末尾开始把前一个字符依次后移一格：c[4]=d、c[3]=c、c[2]=b、c[1]=a，最终得到 aabcd。"},

{id:"s2-output-5",point:["第10章 预处理与文件", "命令行参数argc与argv"],type:"output", q:"程序经编译链接生成可执行文件 s.exe，在命令行键入 S  AA  BB  CC 回车后，写出输出结果。",
 code:`void main(int argc, char *argv[]){
    while(--argc) printf("%s", argv[argc]);
    printf("\\n");
}`, ans:["CCBBAA"],
 exp:"argc=4，先自减为 3，依次输出 argv[3]、argv[2]、argv[1]，即 CC、BB、AA（argv[0] 为程序名）。"},

{id:"s2-output-6",point:["第7章 函数", "递归函数与数组求和"],type:"output", q:"写出程序运行结果。",
 code:`#include<stdio.h>
int func(int a[], int n){
    if(n > 0)
        return a[n-1] + func(a, n-1);
    else
        return 0;
}
void main(){
    int x, num[5]={1,3,5,7,9};
    x = func(num, 5);
    printf("%d\\n", x);
}`, ans:["25"],
 exp:"递归求数组前 5 个元素之和：1+3+5+7+9=25。"},

{id:"s2-output-7",point:["第6章 数组与字符串", "字符数组与数字字符处理"],type:"output", q:"写出程序的运行结果。",
 code:`#include<stdio.h>
int func(char a[][8]){
    int s=0, i, j;
    for(i=0; i<2; i++)
        for(j=0; a[i][j]>='0' && a[i][j]<='9'; j+=1)
            s = 10*s + a[i][j] - '0';
    return s;
}
int main(){
    char ch[2][8]={"12abc3", "45de67"};
    printf("%d\\n", func(ch));
}`, ans:["1245"],
 exp:"只累加每行开头连续的数字：第一行得 12，第二行继续拼成 1245，遇到字母即停止。"},

{id:"s2-output-8",point:["第7章 函数", "static局部变量与数组"],type:"output", q:"写出程序的运行结果。",
 code:`#include<stdio.h>
void fun(int *s){
    static int j=0;
    do{
        s[j] += s[j+1];
    }while(++j < 2);
}
void main(){
    int k, a[10]={1,2,3,4,5};
    for(k=1; k<3; k++)
        fun(a);
    for(k=0; k<5; k++)
        printf("%d", a[k]);
}`, ans:["35745"],
 exp:"静态 j 只初始化一次。第一次调用：a[0]=1+2=3，a[1]=2+3=5，得 35345；此时 j=2，第二次调用只执行 a[2]+=a[3] 即 3+4=7，得 35745。"},

/* ===== 五、程序填空题 ===== */
{id:"s2-codefill-1",point:["第5章 循环结构", "continue筛选"],type:"codefill", q:"输出 1~100 之间不能被 3 整除的数。请补全程序。",
 code:`void main(){
    int n;
    for(n=1; {{1}}; n++){
        if({{2}})
            {{3}};
        printf("%d  ", n);
    }
}`,
 blanks:[{a:["n<=100","n<=100;"]},{a:["n%3==0","!(n%3)","n%3==0?1:0"]},{a:["continue"]}],
 exp:"遍历 1~100；能被 3 整除时用 continue 跳过本次输出。"},

{id:"s2-codefill-2",point:["第7章 函数", "函数调用与交替求和"],type:"codefill", q:"调用函数 fun 计算 m=1-2+3-4+…+9-10，并输出结果。请补全程序。",
 code:`int fun(int n){
    int m=0, f=1, i;
    for(i=1; {{1}}; i++){
        m += i*f;
        f = {{2}};
    }
    return m;
}
main(){
    printf("m=%d\\n", {{3}});
}`,
 blanks:[{a:["i<=n","i<=n;"]},{a:["(-1)*f","-f","-1*f"]},{a:["fun(10)"]}],
 exp:"符号位 f 每轮取反；调用 fun(10) 求 10 项之和。"},

{id:"s2-codefill-3",point:["第6章 数组与字符串", "字符数组分类统计"],type:"codefill", q:"输入一串字符，分别统计出英文字母、空格、数字和其他字符的个数。请补全程序。",
 code:`void main(){
    char c;
    int letters=0, space=0, digit=0, other=0;
    printf("please input a string:\\n");
    while({{1}}){
        if({{2}})
            letters++;
        else if(c == ' ')
            space++;
        else if(c>='0' && c<='9')
            {{3}};
        else
            other++;
    }
    printf("letters' number: %d\\nspace's number: %d\\ndigit's number: %d\\nother's number: %d\\n", letters, space, digit, other);
}`,
 blanks:[{a:["(c=getchar())!='\\n'","(c=getchar())!='\\n';"]},
         {a:["c>='a'&&c<='z'||c>='A'&&c<='Z'","(c>='a'&&c<='z')||(c>='A'&&c<='Z')"]},
         {a:["digit++","digit++"]}],
 exp:"while 里边读边判断，遇回车结束；字母判断需同时覆盖大小写；数字分支累加 digit。"},

{id:"s2-codefill-4",point:["第6章 数组与字符串", "字符数组插入空格"],type:"codefill", q:"输入一个 5 位数字，输出 5 个数字字符，每两个数字字符间空一个空格（输入 12345，输出 1 2 3 4 5）。请补全程序。",
 code:`void main(){
    char str[80];
    void insert_space(char []);
    printf("please input digits: ");
    {{1}};
    insert_space(str);
}
void insert_space(char str[]){
    int i;
    for({{2}}; i>0; i--){
        {{3}};
        str[2*i-1] = ' ';
    }
    printf("output is:%s\\n", str);
}`,
 blanks:[{a:["scanf(\"%s\",str)","gets(str)","scanf(\"%s\", str)"]},
         {a:["i=strlen(str)","i=strlen(str);"]},
         {a:["str[2*i]=str[i]","str[2*i]=str[i-1]"]}],
 exp:"先取串长作为起点；从后往前把第 i 个字符移到 2*i 位置，再把 2*i-1 置为空格，最后得到 1 2 3 4 5。"},

{id:"s2-codefill-5",point:["第6章 数组与字符串", "二维数组与行指针"],type:"codefill", q:"查找两门以上不及格的学生，并输出他们的全部课程成绩（3 位学生，每人 4 门成绩）。请补全程序。",
 code:`void search(float (*p)[4], int n){
    int i, j, num;
    for(j=0; j<n; j++){
        {{1}};
        for(i=0; i<4; i++)
            if({{2}})  num++;
        if(num >= 2){
            printf("No. %d score are:\\n", j+1);
            for(i=0; i<4; i++)
                printf("%5.1f", p[j][i]);
            printf("\\n");
        }
    }
}
int main(){
    float score[][4]={{60,70,80,90},{56,89,67,88},{34,78,90,66}}, (*p)[4];
    p = {{3}};
    search(p, 3);
    return 0;
}`,
 blanks:[{a:["num=0","num = 0;"]},{a:["p[j][i]<60","*(*(p+j)+i)<60"]},{a:["score"]}],
 exp:"每个学生先清零计数；成绩小于 60 视为不及格；行指针 p 指向二维数组首行 score。"},

{id:"s2-codefill-6",point:["第5章 循环结构", "循环与数字拆分"],type:"codefill", q:"编程求 100~499 之间的所有水仙花数（各位数字立方和等于该数本身）。请补全程序。",
 code:`#include <stdio.h>
void main(){
    int i, j, k, n;
    for(n=100; n<500; n++){
        i = n/100;
        j = {{1}};
        k = n%10;
        if({{2}})
            printf("%d\\n", n);
    }
}`,
 blanks:[{a:["(n/10)%10","n/10%10"]},{a:["n==i*i*i+j*j*j+k*k*k","i*i*i+j*j*j+k*k*k==n"]}],
 exp:"i、j、k 分别为百位、十位、个位数字；判断立方和是否等于原数。"},

{id:"s2-codefill-7",point:["第6章 数组与字符串", "指针数组与字符串排序"],type:"codefill", q:"使用指针实现：输入 5 个字符串，用另一个函数对它们进行选择法从小到大排序，最后输出排序结果。请补全程序。",
 code:`void main(){
    void sort(char *[]);
    int i;
    char *p[5], str[5][20];
    for(i=0; i<5; i++)
        {{1}};
    printf("input 5 string: \\n");
    for(i=0; i<5; i++)
        scanf("%s", p[i]);
    sort(p, 5);
    printf("Now, the new sequence is: \\n");
    for(i=0; i<5; i++)
        printf("%s\\n", p[i]);
}
void sort(char *s[], int n){
    int i, j, k;
    char *temp;
    for(i=0; i<n-1; i++){
        {{2}};
        for(j=i+1; j<n; j++)
            if({{3}})
                k = j;
        if(k != i){
            temp = *(s+i); *(s+i) = *(s+k); *(s+k) = temp;
        }
    }
}`,
 blanks:[{a:["p[i]=str[i]","p[i] = str[i]"]},{a:["k=i","k = i;"]},
         {a:["strcmp(*(s+j),*(s+k))<0","strcmp(s[j],s[k])<0","strcmp(*(s+k),*(s+j))>0"]}],
 exp:"指针数组每个元素指向二维数组的一行；选择法每轮先假定 i 最小，再与后面比较找出更小者交换。"}
];

export default SET2;
