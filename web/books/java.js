// The Java workbook. Every program here is run by tests/books.mjs, and compared with the real Java by tests/java.py.
// The same shape as python.js. M(`…`) puts lines into main, and a second text goes into the class, above main.
{const r=String.raw,ind=(s,n)=>s.split('\n').map(l=>l?' '.repeat(n)+l:l).join('\n'),M=(s,more='',imp='')=>`${imp?imp.split(' ').map(i=>`import ${i};`).join('\n')+'\n\n':''}public class Main {\n${more?ind(more,4)+'\n\n':''}    public static void main(String[] args) {\n${s?ind(s,8):'        '}\n    }\n}`,U='java.util.*';
(window.BOOKS ??= []).push({id:'java',name:'Java',title:'Java from scratch',code:true,run:'java',levels:[['J1','First steps'],['J2','Real programs'],['J3','Objects and beyond']],
about:'This runs a small Java that is part of Thistle Learn. It checks your program before it runs, like the real one, and has text, numbers, lists, maps, streams and your own classes. There are no files, threads or keyboard in it. For your own programs, get the full Java (a JDK) from adoptium.net.',
check:['It prints exactly what was asked','Names say what the values are, classes start with a capital','Every block is indented by four spaces','I could explain every line'],
along:{J1:[['Learn Java','The official lessons, from the people who make Java','https://dev.java/learn/'],['Eclipse Temurin','The full Java for your own computer, free','https://adoptium.net/']],J2:[['IntelliJ IDEA','The editor most Java people use. The free part is plenty','https://www.jetbrains.com/idea/']],J3:[['The Java library','Everything that comes with Java 21','https://docs.oracle.com/en/java/javase/21/docs/api/']]},
units:[
{id:'jv-1',lv:'J1',t:'Hello',en:'The shape of a program',can:'Write a program that prints what you want.',
g:['Everything sits inside a class',['A Java program is a <b>class</b> with a <b>main</b> method in it. Java starts at main and does one line after the other. For now, just copy those two lines. By chapter 11 you will know what each word does.','<code>System.out.println("Hi");</code> prints a line. <code>print</code> without the <b>ln</b> stays on the same line.','Every instruction ends with a <b>semicolon</b>, and every <code>{</code> needs its <code>}</code>.','Anything after <code>//</code> is a note for people. Java skips it.'],[['You write','It prints'],['System.out.println("Hi");','Hi'],['System.out.println(2 + 2);','4'],['System.out.println("2 + 2");','2 + 2'],['// a note','(nothing)']]],
ex:M(r`// my first program
System.out.println("Hello from Glasgow");
System.out.print("2 + 2 is ");
System.out.println(2 + 2);`),
w:`class|the block a program sits in
main|the method where a program starts
println|prints something and goes to the next line
semicolon|ends every instruction
comment|a note after //, skipped when the program runs`,
d:`System.out.«println»("Hi");|print and go to the next line
System.out.println("Hi")«;»|end the instruction
«//» fix this later|make this line a comment
public «class» Main {|start a program called Main`,
pr:[M(r`System.out.println("one");
System.out.println("two");`),M(r`System.out.print("a");
System.out.print("b");
System.out.println("c");
System.out.println("d");`),M(r`// System.out.println("secret");
System.out.println("3 + 4");
System.out.println(3 + 4);`)],
k:[['Print your shopping list: milk, bread and eggs, each on its own line.',M(''),M(r`System.out.println("milk");
System.out.println("bread");
System.out.println("eggs");`),null],['Print the line "Total: 15". Print the text and the sum separately, and let Java add 7 and 8.',M(r`System.out.print("Total: ");`),M(r`System.out.print("Total: ");
System.out.println(7 + 8);`),'7 *\\+ *8|8 *\\+ *7']]},

{id:'jv-2',lv:'J1',t:'Boxes for values',en:'Variables and types',can:'Store values of the right type and use them in text.',
g:['Every variable has a type',['A variable is made by naming its <b>type</b> first: <code>int score = 0;</code>. From then on only that kind of value fits in.','<code>int</code> holds whole numbers, <code>double</code> numbers with a point, <code>boolean</code> true or false, and <code>String</code> text.','To change it, leave the type away: <code>score = 5;</code>, or <code>score += 5;</code> to add.','A plus sign also glues text: <code>"Hi " + name</code>. Java people write names <b>likeThis</b>.'],[['You write','Meaning'],['int lives = 3;','a whole number'],['double price = 2.5;','a number with a point'],['boolean open = true;','yes or no'],['String name = "Mia";','text, in double quotes'],['lives -= 1;','take one away']]],
ex:M(r`String name = "Mia";
int score = 0;
score += 5;
score = score * 2;
boolean winner = score > 8;
System.out.println(name + " has " + score + " points");
System.out.println("Winner: " + winner);`),
w:`variable|a named box for a value
type|what kind of value fits into a variable
int|a whole number
double|a number with a decimal point
boolean|true or false
String|text
camelCase|small first letter, capitals where new words start`,
d:`«int» age = 20;|a whole number
«double» height = 1.75;|a number with a point
«String» city = "Oban";|text
«boolean» ready = false;|yes or no
lives «-=» 1;|take one life away`,
pr:[M(r`int n = 2;
n = n + 3;
System.out.println(n);`),M(r`int a = 1;
int b = a;
a = 10;
System.out.println(a + " " + b);`),M(r`System.out.println("1" + 2 + 3);
System.out.println(1 + 2 + "3");`)],
k:[['Store an age of 20 in a variable called age. Print "Next year I will be 21" using it.',M(r`int age = 20;`),M(r`int age = 20;
System.out.println("Next year I will be " + (age + 1));`),'age *\\+ *1|1 *\\+ *age|age *\\+=|age\\+\\+'],['Start with coins at 10. Add 15, then take away 4, each on its own line. Print "Coins: 21".',M(r`int coins = 10;`),M(r`int coins = 10;
coins += 15;
coins -= 4;
System.out.println("Coins: " + coins);`),'15[\\s\\S]*4']]},

{id:'jv-3',lv:'J1',t:'Sums',en:'Whole numbers, points and Math',can:'Calculate without falling into the whole-number trap.',
g:['Two whole numbers give a whole number',['<code>7 / 2</code> is <b>3</b>, because both are ints. The rest is thrown away. Make one of them a double and it is 3.5.','<code>%</code> gives only the rest: <code>7 % 2</code> is 1.','A double doesn\'t fit into an int by itself. <code>(int) 3.9</code> cuts it down to 3. That is a <b>cast</b>.','<b>Math</b> has the rest: <code>Math.max</code>, <code>Math.round</code>, <code>Math.sqrt</code>, <code>Math.pow</code>.'],[['You write','Result'],['7 / 2','3'],['7 / 2.0','3.5'],['7 % 2','1'],['(int) 3.9','3'],['Math.round(3.9)','4'],['Math.pow(2, 3)','8.0']]],
ex:M(r`int sweets = 17;
int people = 5;
System.out.println("Each gets " + sweets / people);
System.out.println("Left over: " + sweets % people);
double exact = (double) sweets / people;
System.out.println("Exactly: " + exact);
System.out.println(Math.max(3, 8) + " " + Math.sqrt(16));`),
w:`/|divides. Two ints give an int
%|the rest after dividing
cast|turning a value into another type, like (int) 3.9
Math.round|the nearest whole number
overflow|when a number gets too big for its type and starts again from the other end`,
d:`int rest = 9 «%» 2;|only the rest
int whole = «(int)» 3.9;|cut off what's after the point
double half = 7 / 2«.0»;|make it 3.5
double side = Math.«sqrt»(49);|the square root
int top = Math.«max»(3, 8);|the bigger one`,
pr:[M(r`System.out.println(10 / 4);
System.out.println(10 / 4.0);
System.out.println(10 % 4);`),M(r`System.out.println(2 + 3 * 4);
System.out.println((2 + 3) * 4);`),M(r`double d = 1 / 2;
System.out.println(d);
System.out.println((int) 9.99);`)],
k:[['A film lasts 135 minutes. Work out the hours and minutes from that number, and print "2 h 15 min".',M(r`int minutes = 135;`),M(r`int minutes = 135;
System.out.println(minutes / 60 + " h " + minutes % 60 + " min");`),'/[\\s\\S]*%|%[\\s\\S]*/'],['Three friends scored 7, 8 and 10. Print the average as 8.333333333333334, worked out by Java.',M(r`int a = 7, b = 8, c = 10;`),M(r`int a = 7, b = 8, c = 10;
System.out.println((a + b + c) / 3.0);`),'3\\.0|3\\.|double|3d']]},

{id:'jv-4',lv:'J1',t:'Text',en:'Working with String',can:'Take text apart, compare it and lay it out.',
g:['Text has methods',['Put a dot after a text and ask it something: <code>name.length()</code>, <code>name.toUpperCase()</code>. The brackets are always there.','Places are counted from <b>0</b>. <code>"Java".charAt(0)</code> is J. <code>substring(1, 3)</code> starts at 1 and stops <b>before</b> 3.','Compare text with <code>a.equals(b)</code>, never with <code>==</code>.','<code>String.format</code> and <code>printf</code> fill in a pattern: <code>%d</code> a whole number, <code>%.2f</code> two places, <code>%s</code> text, <code>%n</code> a new line.'],[['You write','Result'],['"Java".length()','4'],['"Java".charAt(0)','J'],['"Java".substring(1, 3)','av'],['"Java".contains("av")','true'],['"a".equals("b")','false'],['String.format("%.2f", 2.5)','2.50']]],
ex:M(r`String word = "Shortbread";
System.out.println(word.length());
System.out.println(word.charAt(0) + "..." + word.charAt(word.length() - 1));
System.out.println(word.substring(0, 5).toLowerCase());
System.out.println(word.replace("bread", "cake"));
System.out.println(word.equals("shortbread"));
System.out.printf("%s costs £%.2f%n", word, 3.5);`),
w:`length()|how many letters a text has
charAt(0)|the letter at a place, counted from 0
substring(a, b)|a part of a text, from a to just before b
equals|compares two texts
char|a single letter, in single quotes
printf|prints with a pattern such as %d or %.2f`,
d:`int n = word.«length»();|how many letters
char first = word.«charAt»(0);|the first letter
if (a.«equals»(b))|is it the same text?
String up = word.«toUpperCase»();|all capitals
System.out.printf("«%.2f»%n", price);|a price with two places`,
pr:[M(r`String s = "Glasgow";
System.out.println(s.substring(0, 5));
System.out.println(s.indexOf("g"));`),M(r`String s = "tea";
s.toUpperCase();
System.out.println(s);
s = s.toUpperCase();
System.out.println(s);`),M(r`System.out.println("ab".repeat(3) + "!".length());
System.out.printf("%d items, %.1f kg%n", 3, 2.25);`)],
k:[['Store "Loch Lomond" in a variable. Print its length, and then the same text in capitals.',M(r`String place = "Loch Lomond";`),M(r`String place = "Loch Lomond";
System.out.println(place.length());
System.out.println(place.toUpperCase());`),'length\\(\\)[\\s\\S]*toUpperCase'],['Store "mia" in name. Print it with a capital first letter, "Mia", by putting the first letter and the rest together.',M(r`String name = "mia";`),M(r`String name = "mia";
System.out.println(name.substring(0, 1).toUpperCase() + name.substring(1));`),'substring']]},

{id:'jv-5',lv:'J1',t:'Decisions',en:'if, else and switch',can:'Let a program choose what to do.',
g:['Only when it\'s true',['<code>if (…)</code> runs its block only when the brackets are true. <code>else</code> takes everything else, and <code>else if</code> asks again.','Compare with <code>== != < > <= >=</code>. One <code>=</code> stores, two <code>==</code> compare.','<code>&&</code> means and, <code>||</code> means or, <code>!</code> means not.','For one value with many cases, <code>switch</code> with arrows is easier to read, and it can give back a value.'],[['You write','Meaning'],['if (age >= 18)','18 or older'],['a && b','both are true'],['a || b','at least one is true'],['!open','not open'],['case 6, 7 -> …','for 6 and for 7']]],
ex:M(r`int temperature = 12;
if (temperature < 5) {
    System.out.println("Coat");
} else if (temperature < 15) {
    System.out.println("Jumper");
} else {
    System.out.println("T-shirt");
}
int day = 6;
String kind = switch (day) {
    case 6, 7 -> "weekend";
    default -> "workday";
};
System.out.println(kind);`),
w:`if|runs a block only when something is true
else|what happens otherwise
&&|and: both have to be true
\u2016|or: written with two bars, one being true is enough
!|not
switch|picks one of many cases`.replace('\u2016','or (two bars)'),
d:`if (age «>=» 18)|18 or older
if (sunny «&&» warm)|both
if («!»raining)|not raining
if (n «==» 0)|is it zero?
} «else» {|in every other case`,
pr:[M(r`int n = 7;
if (n % 2 == 0) {
    System.out.println("even");
} else {
    System.out.println("odd");
}`),M(r`boolean a = true, b = false;
System.out.println(a && b);
System.out.println(a || b);
System.out.println(!a || !b);`),M(r`int n = 15;
if (n > 10) System.out.println("big");
if (n > 5) System.out.println("medium");
else System.out.println("small");`)],
k:[['A ticket costs 5 under 16 and 9 from 16. With age 15, print "Ticket: 5". It has to work for any age.',M(r`int age = 15;`),M(r`int age = 15;
int price;
if (age < 16) {
    price = 5;
} else {
    price = 9;
}
System.out.println("Ticket: " + price);`),'if|\\?'],['Use a switch on the text drink. "tea" gives 2, "coffee" gives 3, everything else 0. Print the price for "coffee".',M(r`String drink = "coffee";`),M(r`String drink = "coffee";
int price = switch (drink) {
    case "tea" -> 2;
    case "coffee" -> 3;
    default -> 0;
};
System.out.println(price);`),'switch']]},

{id:'jv-6',lv:'J1',t:'Again and again',en:'for and while',can:'Repeat things without writing them twice.',
g:['Two kinds of loop',['<code>for (int i = 0; i < 5; i++)</code> counts. Its three parts are where it starts, how long it goes on, and what happens after each round. This one gives 0, 1, 2, 3, 4.','<code>while (…)</code> goes on as long as the brackets are true. Something inside has to change, or it never ends.','<code>break</code> leaves the loop. <code>continue</code> goes straight to the next round.','<code>i++</code> is short for <code>i = i + 1</code>.'],[['You write','Gives'],['for (int i = 1; i <= 3; i++)','1 2 3'],['for (int i = 10; i > 0; i -= 5)','10 5'],['while (n > 0)','as long as n is above 0'],['break;','leaves the loop'],['i++;','one more']]],
ex:M(r`for (int i = 1; i <= 3; i++) {
    System.out.println(i + " x 7 = " + i * 7);
}
int coins = 20;
int weeks = 0;
while (coins < 50) {
    coins += 8;
    weeks++;
}
System.out.println("After " + weeks + " weeks: " + coins);`),
w:`loop|a block that runs again and again
for|a loop that counts
while|a loop that goes on as long as something is true
i++|adds one
break|leaves the loop right away
continue|skips to the next round`,
d:`for (int i = 0; i «<» 5; i++)|0 to 4
for (int i = 0; i < 5; «i++»)|one more each round
«while» (lives > 0)|as long as there are lives
if (found) «break»;|leave the loop
for («int» i = 10; i > 0; i--)|make the counter`,
pr:[M(r`for (int i = 0; i < 4; i++) {
    System.out.print(i + " ");
}
System.out.println("done");`),M(r`int sum = 0;
for (int i = 1; i <= 4; i++) {
    sum += i;
}
System.out.println(sum);`),M(r`for (int i = 1; i <= 6; i++) {
    if (i == 2) continue;
    if (i == 5) break;
    System.out.print(i);
}
System.out.println();`)],
k:[['Print the numbers from 5 down to 1, each on its own line, and then "Lift off!". Use a loop.',M(''),M(r`for (int i = 5; i >= 1; i--) {
    System.out.println(i);
}
System.out.println("Lift off!");`),'for|while'],['Print the numbers 1 to 15 on one line with a space after each, but print Fizz in place of every multiple of 3.',M(''),M(r`for (int i = 1; i <= 15; i++) {
    if (i % 3 == 0) {
        System.out.print("Fizz ");
    } else {
        System.out.print(i + " ");
    }
}
System.out.println();`),'%']]},

{id:'jv-7',lv:'J2',t:'Your own methods',en:'static, parameters and return',can:'Cut a program into named pieces.',
g:['A method has a shopping list and a result',['A method says what it gives back, its name, and what it needs: <code>static int add(int a, int b)</code>.','<code>return</code> gives the result and leaves the method. A <b>void</b> method gives nothing back.','It sits next to main, not inside it. Until you make objects, write <b>static</b> in front.','Two methods may share a name if they need different things. That is <b>overloading</b>.'],[['Part','Meaning'],['static','belongs to the class itself'],['int','gives back a whole number'],['void','gives nothing back'],['(String name)','needs a text'],['return x;','the result is x']]],
ex:M(r`greet("Mia");
int area = area(3, 4);
System.out.println("Area: " + area);
System.out.println(isEven(7));`,r`static void greet(String name) {
    System.out.println("Hi " + name + "!");
}

static int area(int width, int height) {
    return width * height;
}

static boolean isEven(int n) {
    return n % 2 == 0;
}`),
w:`method|a named piece of a program
parameter|what a method needs, listed in its brackets
return|gives back the result and leaves the method
void|gives nothing back
static|belongs to the class, so it works without an object
overloading|several methods with one name and different parameters`,
d:`static «void» hello()|gives nothing back
static «int» add(int a, int b)|gives back a whole number
«return» a + b;|this is the result
static boolean big(«int» n)|it needs a whole number
int s = «add»(2, 3);|use the method called add`,
pr:[M(r`System.out.println(twice(twice(3)));`,r`static int twice(int n) {
    return n * 2;
}`),M(r`int x = 5;
change(x);
System.out.println(x);`,r`static void change(int n) {
    n = 100;
}`),M(r`System.out.println(f(2) + f("2"));`,r`static String f(int n) {
    return "number ";
}

static String f(String s) {
    return "text";
}`)],
k:[['Write a method max3 that gives back the biggest of three ints. main already uses it.',M(r`System.out.println(max3(4, 9, 2));`,r`// your method goes here`),M(r`System.out.println(max3(4, 9, 2));`,r`static int max3(int a, int b, int c) {
    return Math.max(a, Math.max(b, c));
}`),'static int max3'],['Write stars(int n), which gives back a text of n stars. Use it to print 1, 2 and 3 stars, each on its own line.',M(''),M(r`for (int i = 1; i <= 3; i++) {
    System.out.println(stars(i));
}`,r`static String stars(int n) {
    return "*".repeat(n);
}`),'static String stars *\\( *int']]},

{id:'jv-8',lv:'J2',t:'Rows of values',en:'Arrays',can:'Keep many values under one name and go through them.',
g:['A fixed row of boxes',['<code>int[] marks = {7, 9, 4};</code> makes a row of three. <code>new int[5]</code> makes five boxes with 0 in them.','Places count from 0: <code>marks[0]</code> is the first. The last one is <code>marks[marks.length - 1]</code>. An array can\'t grow.','To go through all of them, use <code>for (int m : marks)</code>. Read the colon as "in".','<b>Arrays</b> helps with sorting and printing. It needs <code>import java.util.*;</code> at the very top.'],[['You write','Meaning'],['marks[0]','the first one'],['marks.length','how many, without brackets'],['marks[1] = 8;','change the second'],['for (int m : marks)','every m in marks'],['Arrays.toString(marks)','as text: [7, 9, 4]'],['Arrays.sort(marks)','puts them in order']]],
ex:M(r`int[] marks = {7, 9, 4, 8};
marks[2] = 6;
int sum = 0;
for (int m : marks) {
    sum += m;
}
System.out.println("Average: " + (double) sum / marks.length);
Arrays.sort(marks);
System.out.println(Arrays.toString(marks));
System.out.println("Best: " + marks[marks.length - 1]);`,'',U),
w:`array|a row of values of the same type, with a fixed size
index|the place in an array, counted from 0
length|how many places an array has
for-each|a loop over everything: for (int m : marks)
import|brings in a part of Java's library`,
d:`int«[]» a = {1, 2, 3};|an array of whole numbers
int first = a[«0»];|the first one
int n = a.«length»;|how many there are
for (int x «:» a)|every x in a
int[] b = «new» int[10];|ten boxes`,
pr:[M(r`int[] a = {5, 6, 7};
System.out.println(a[1]);
System.out.println(a.length);`),M(r`int[] a = {1, 2, 3};
int[] b = a;
b[0] = 99;
System.out.println(a[0]);`),M(r`String[] w = {"tea", "scone", "jam"};
int letters = 0;
for (String s : w) {
    letters += s.length();
}
System.out.println(letters);`)],
k:[['Print the smallest number in the array by going through it. Don\'t sort it.',M(r`int[] t = {12, 7, 9, 15};`),M(r`int[] t = {12, 7, 9, 15};
int min = t[0];
for (int x : t) {
    if (x < min) {
        min = x;
    }
}
System.out.println(min);`),'for|while'],['Print the words in reverse order, each on its own line.',M(r`String[] words = {"one", "two", "three"};`),M(r`String[] words = {"one", "two", "three"};
for (int i = words.length - 1; i >= 0; i--) {
    System.out.println(words[i]);
}`),'for|while']]},

{id:'jv-9',lv:'J2',t:'Lists',en:'ArrayList',can:'Keep a list that grows and shrinks.',
g:['A row that can grow',['<code>List<String> shop = new ArrayList<>();</code> makes an empty list. The type in <code>< ></code> says what goes in.','<code>add</code>, <code>get(0)</code>, <code>remove</code>, <code>size()</code>, <code>contains</code>: everything is a method here, unlike with arrays.','Only classes fit between <code>< ></code>. For numbers write <b>Integer</b> or <b>Double</b>. You still put plain ints in.','<code>List.of("a", "b")</code> makes a list that can\'t be changed.'],[['You write','Meaning'],['shop.add("milk");','put it at the end'],['shop.get(0)','the first one'],['shop.size()','how many'],['shop.remove("milk");','take it out'],['shop.contains("tea")','is it in there?'],['Collections.sort(shop);','put it in order']]],
ex:M(r`List<String> shop = new ArrayList<>();
shop.add("milk");
shop.add("bread");
shop.add("tea");
shop.remove("bread");
shop.add(0, "eggs");
System.out.println(shop);
for (String item : shop) {
    System.out.println("- " + item);
}
System.out.println(shop.size() + " things, tea: " + shop.contains("tea"));`,'',U),
w:`ArrayList|a list that grows by itself
generics|the type between < and >, which says what goes in
Integer|the class for whole numbers, needed between < and >
size()|how many things are in a list
List.of|makes a list that can't be changed`,
d:`List<String> l = new «ArrayList»<>();|a new list
l.«add»("milk");|put something in
String s = l.«get»(0);|the first thing
int n = l.«size»();|how many
List<«Integer»> n = new ArrayList<>();|a list of whole numbers`,
pr:[M(r`List<Integer> n = new ArrayList<>(List.of(3, 1, 2));
n.add(5);
Collections.sort(n);
System.out.println(n);`,'',U),M(r`List<String> l = new ArrayList<>();
l.add("a");
l.add(0, "b");
System.out.println(l.get(0) + l.size());`,'',U),M(r`List<String> l = new ArrayList<>(List.of("x", "y", "z"));
l.remove(1);
l.set(0, "w");
System.out.println(l);`,'',U)],
k:[['Put the numbers 1 to 5 into a list with a loop. Print the list, and then the sum of everything in it.',M(r`List<Integer> numbers = new ArrayList<>();`,'',U),M(r`List<Integer> numbers = new ArrayList<>();
for (int i = 1; i <= 5; i++) {
    numbers.add(i);
}
System.out.println(numbers);
int sum = 0;
for (int n : numbers) {
    sum += n;
}
System.out.println(sum);`,'',U),'add'],['Make a new list with only the words that are longer than 3 letters, and print it.',M(r`List<String> words = List.of("tea", "scone", "jam", "butter");`,'',U),M(r`List<String> words = List.of("tea", "scone", "jam", "butter");
List<String> longer = new ArrayList<>();
for (String w : words) {
    if (w.length() > 3) {
        longer.add(w);
    }
}
System.out.println(longer);`,'',U),'length\\(\\)']]},

{id:'jv-10',lv:'J2',t:'Looking things up',en:'HashMap and HashSet',can:'Find a value by its name, and keep things only once.',
g:['A map has a key for every value',['<code>Map<String, Integer> stock = new HashMap<>();</code> looks up whole numbers by text.','<code>put</code> stores, <code>get</code> looks up. If there is nothing under that key you get <b>null</b>, so <code>getOrDefault(key, 0)</code> is safer.','A HashMap has no order of its own. A <b>TreeMap</b> keeps its keys sorted.','A <b>Set</b> keeps everything only once. Use it to get rid of repeats or to ask quickly whether something is there.'],[['You write','Meaning'],['stock.put("tea", 5);','store 5 under tea'],['stock.get("tea")','5'],['stock.getOrDefault("jam", 0)','0 if there is none'],['stock.containsKey("tea")','is there something?'],['for (String k : stock.keySet())','every key'],['new HashSet<>(list)','without repeats']]],
ex:M(r`Map<String, Integer> stock = new TreeMap<>();
stock.put("tea", 5);
stock.put("jam", 2);
stock.put("tea", stock.get("tea") + 1);
System.out.println(stock);
System.out.println(stock.getOrDefault("milk", 0));
for (String name : stock.keySet()) {
    System.out.println(name + ": " + stock.get(name));
}
Set<String> seen = new HashSet<>(List.of("a", "b"));
System.out.println(seen.add("a") + " " + seen.size());`,'',U),
w:`Map|finds a value by its key
key|what you look something up by
put|stores a value under a key
null|nothing at all
TreeMap|a map that keeps its keys in order
Set|a collection where everything is there only once`,
d:`Map<String, Integer> m = new «HashMap»<>();|a new map
m.«put»("tea", 5);|store something
int n = m.«get»("tea");|look it up
int k = m.«getOrDefault»("jam", 0);|0 if it isn't there
for (String s : m.«keySet»())|every key`,
pr:[M(r`Map<String, Integer> age = new HashMap<>();
age.put("Mia", 20);
age.put("Mia", 21);
System.out.println(age.get("Mia") + " " + age.size());`,'',U),M(r`Map<String, Integer> m = new HashMap<>();
System.out.println(m.get("nothing"));
System.out.println(m.containsKey("nothing"));`,'',U),M(r`Set<Integer> s = new TreeSet<>();
s.add(3);
s.add(1);
s.add(3);
System.out.println(s);`,'',U)],
k:[['Count how often each word comes. Use a TreeMap and print it: {cat=2, dog=1, the=3}.',M(r`String text = "the cat the dog the cat";`,'',U),M(r`String text = "the cat the dog the cat";
Map<String, Integer> count = new TreeMap<>();
for (String w : text.split(" ")) {
    count.put(w, count.getOrDefault(w, 0) + 1);
}
System.out.println(count);`,'',U),'TreeMap'],['Print how many different numbers are in the list.',M(r`List<Integer> n = List.of(4, 7, 4, 9, 7, 4);`,'',U),M(r`List<Integer> n = List.of(4, 7, 4, 9, 7, 4);
Set<Integer> different = new HashSet<>(n);
System.out.println(different.size());`,'',U),'Set']]},

{id:'jv-11',lv:'J2',t:'Your own classes',en:'Fields, constructors and objects',can:'Describe a thing once and make as many as you like.',
g:['A class is a plan, an object is the thing',['A class lists what every object of it has, its <b>fields</b>, and what it can do, its methods.','The <b>constructor</b> has the same name as the class and no type. It runs when you write <code>new</code>.','<code>this.name</code> is the field of this object. It is needed when a parameter has the same name.','These methods have no static: each one works on its own object.'],[['You write','Meaning'],['class Dog { … }','a plan for dogs'],['String name;','every dog has a name'],['Dog(String name) { … }','how a new one starts'],['this.name = name;','keep what was given'],['Dog d = new Dog("Rex");','make one'],['d.bark();','ask it to do something']]],
ex:r`class Dog {
    String name;
    int treats = 0;

    Dog(String name) {
        this.name = name;
    }

    void feed() {
        treats++;
        System.out.println(name + " is happy");
    }
}

public class Main {
    public static void main(String[] args) {
        Dog rex = new Dog("Rex");
        Dog isla = new Dog("Isla");
        rex.feed();
        rex.feed();
        isla.feed();
        System.out.println(rex.treats + " and " + isla.treats);
    }
}`,
w:`class|a plan for objects
object|one thing made from a class
field|a variable that every object has for itself
constructor|sets up a new object
new|makes an object
this|the object the method is working on`,
d:`Dog d = «new» Dog("Rex");|make an object
«this».name = name;|keep it in this object's field
«class» Cat {|a plan for cats
rex«.»feed();|ask rex
«String» name;|every one has a name`,
pr:[r`class Counter {
    int n = 0;

    void up() {
        n++;
    }
}

public class Main {
    public static void main(String[] args) {
        Counter a = new Counter();
        Counter b = new Counter();
        a.up();
        a.up();
        b.up();
        System.out.println(a.n + " " + b.n);
    }
}`,r`class Box {
    int n;

    Box(int n) {
        this.n = n;
    }
}

public class Main {
    public static void main(String[] args) {
        Box a = new Box(1);
        Box b = a;
        b.n = 5;
        System.out.println(a.n);
    }
}`,r`class Lamp {
    boolean on;

    void press() {
        on = !on;
    }
}

public class Main {
    public static void main(String[] args) {
        Lamp l = new Lamp();
        System.out.println(l.on);
        l.press();
        System.out.println(l.on);
    }
}`],
k:[['Write a class Rectangle with width and height, a constructor for both, and a method area().',r`// your class goes here

public class Main {
    public static void main(String[] args) {
        Rectangle r = new Rectangle(3, 4);
        System.out.println(r.area());
    }
}`,r`class Rectangle {
    int width;
    int height;

    Rectangle(int width, int height) {
        this.width = width;
        this.height = height;
    }

    int area() {
        return width * height;
    }
}

public class Main {
    public static void main(String[] args) {
        Rectangle r = new Rectangle(3, 4);
        System.out.println(r.area());
    }
}`,'class Rectangle[\\s\\S]*Rectangle *\\('],['Write a class Player with a name and 3 lives. hit() takes one life away and prints "Mia: 2 left". main hits twice.',r`// your class goes here

public class Main {
    public static void main(String[] args) {
        Player p = new Player("Mia");
        p.hit();
        p.hit();
    }
}`,r`class Player {
    String name;
    int lives = 3;

    Player(String name) {
        this.name = name;
    }

    void hit() {
        lives--;
        System.out.println(name + ": " + lives + " left");
    }
}

public class Main {
    public static void main(String[] args) {
        Player p = new Player("Mia");
        p.hit();
        p.hit();
    }
}`,'void hit']]},

{id:'jv-12',lv:'J2',t:'Keep it closed',en:'private, static, final and toString',can:'Write classes that nobody can break from outside.',
g:['Hide the fields, offer methods',['<code>private</code> fields can only be used inside the class. Others ask a method, and that method can say no.','<code>final</code> means it gets its value once and keeps it.','A <code>static</code> field exists once for the whole class, not once for each object. It is good for counting.','Write <code>public String toString()</code>, and printing the object shows that text. Without it you see something like Account@1b6d3586.'],[['You write','Meaning'],['private double balance;','only for this class'],['double getBalance()','others may look'],['final int id;','never changes'],['static int count = 0;','one for all of them'],['@Override','this replaces a method that was there already']]],
ex:r`class Account {
    private static int count = 0;
    private final int number;
    private int balance = 0;

    Account() {
        count++;
        number = count;
    }

    void deposit(int amount) {
        if (amount > 0) {
            balance += amount;
        }
    }

    int getBalance() {
        return balance;
    }

    @Override
    public String toString() {
        return "Account " + number + ": £" + balance;
    }
}

public class Main {
    public static void main(String[] args) {
        Account a = new Account();
        Account b = new Account();
        b.deposit(50);
        b.deposit(-999);
        System.out.println(a);
        System.out.println(b);
        System.out.println(b.getBalance());
    }
}`,
w:`private|can only be used inside its own class
public|can be used from everywhere
getter|a method that only gives back a field
final|gets its value once and keeps it
toString|what an object looks like as text
@Override|says that this method replaces one that was there already`,
d:`«private» int balance;|only this class may touch it
«final» int number;|never changes
«static» int count = 0;|one for the whole class
public String «toString»() {|how it looks as text
int getAge() { «return» age; }|let others look`,
pr:[r`class P {
    static int made = 0;

    P() {
        made++;
    }
}

public class Main {
    public static void main(String[] args) {
        new P();
        new P();
        new P();
        System.out.println(P.made);
    }
}`,r`class Tea {
    private int sugar = 1;

    void setSugar(int s) {
        if (s >= 0 && s <= 3) {
            sugar = s;
        }
    }

    int getSugar() {
        return sugar;
    }
}

public class Main {
    public static void main(String[] args) {
        Tea t = new Tea();
        t.setSugar(10);
        System.out.println(t.getSugar());
        t.setSugar(2);
        System.out.println(t.getSugar());
    }
}`,r`class Cat {
    private final String name;

    Cat(String name) {
        this.name = name;
    }

    @Override
    public String toString() {
        return "~" + name + "~";
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println("My cat: " + new Cat("Tam"));
    }
}`],
k:[['Write a class Thermostat with a private int temperature that starts at 18. set(int t) only takes 5 to 30, and get() gives it back.',r`// your class goes here

public class Main {
    public static void main(String[] args) {
        Thermostat t = new Thermostat();
        t.set(100);
        System.out.println(t.get());
        t.set(21);
        System.out.println(t.get());
    }
}`,r`class Thermostat {
    private int temperature = 18;

    void set(int t) {
        if (t >= 5 && t <= 30) {
            temperature = t;
        }
    }

    int get() {
        return temperature;
    }
}

public class Main {
    public static void main(String[] args) {
        Thermostat t = new Thermostat();
        t.set(100);
        System.out.println(t.get());
        t.set(21);
        System.out.println(t.get());
    }
}`,'private'],['Write a class Book with a private final title and pages. Printing it shows "Emma (474 pages)".',r`// your class goes here

public class Main {
    public static void main(String[] args) {
        System.out.println(new Book("Emma", 474));
    }
}`,r`class Book {
    private final String title;
    private final int pages;

    Book(String title, int pages) {
        this.title = title;
        this.pages = pages;
    }

    @Override
    public String toString() {
        return title + " (" + pages + " pages)";
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Book("Emma", 474));
    }
}`,'toString[\\s\\S]*|private']]},

{id:'jv-13',lv:'J3',t:'Building on a class',en:'extends, super and abstract',can:'Let classes share what they have in common.',
g:['A dog is an animal',['<code>class Dog extends Animal</code> gives Dog everything Animal has. Then add to it, or replace a method with the same name.','<code>super(name)</code> calls the constructor of the class above. It has to come first.','A variable of type Animal can hold a Dog. When you call a method, Java uses the one of the <b>real</b> object.','An <b>abstract</b> class can\'t be made with new. Its abstract methods have no body, so every class below has to write one.'],[['You write','Meaning'],['class Dog extends Animal','a dog is an animal'],['super(name);','set up the animal part'],['super.speak();','the version from above'],['abstract String sound();','everyone below has to have it'],['if (a instanceof Dog d)','if it\'s a dog, call it d']]],
ex:r`import java.util.*;

abstract class Animal {
    protected String name;

    Animal(String name) {
        this.name = name;
    }

    abstract String sound();

    void speak() {
        System.out.println(name + " says " + sound());
    }
}

class Dog extends Animal {
    Dog(String name) {
        super(name);
    }

    String sound() {
        return "Woof";
    }
}

class Cat extends Animal {
    Cat(String name) {
        super(name);
    }

    String sound() {
        return "Miaow";
    }
}

public class Main {
    public static void main(String[] args) {
        List<Animal> all = List.of(new Dog("Rex"), new Cat("Tam"));
        for (Animal a : all) {
            a.speak();
        }
    }
}`,
w:`extends|takes over everything from another class
superclass|the class above
super|the class above, or its constructor
override|replacing a method from above with your own
abstract|unfinished on purpose: the classes below fill it in
protected|for this class and the ones below`,
d:`class Dog «extends» Animal {|a dog is an animal
«super»(name);|call the constructor above
«abstract» String sound();|the classes below have to write it
if (a «instanceof» Dog d)|is it a dog?
«super».speak();|do what the class above does`,
pr:[r`class A {
    String who() {
        return "A";
    }
}

class B extends A {
    String who() {
        return "B" + super.who();
    }
}

public class Main {
    public static void main(String[] args) {
        A x = new B();
        System.out.println(x.who());
    }
}`,r`class A {
    A() {
        System.out.println("A");
    }
}

class B extends A {
    B() {
        System.out.println("B");
    }
}

public class Main {
    public static void main(String[] args) {
        new B();
    }
}`,r`class Animal {}

class Dog extends Animal {}

public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();
        System.out.println(a instanceof Dog);
        System.out.println(new Animal() instanceof Dog);
    }
}`],
k:[['Write Circle and Square so that the program prints 9.0 and then 12.56. Use 3.14 for pi.',r`abstract class Shape {
    abstract double area();
}

// your classes go here

public class Main {
    public static void main(String[] args) {
        Shape[] shapes = {new Square(3), new Circle(2)};
        for (Shape s : shapes) {
            System.out.println(s.area());
        }
    }
}`,r`abstract class Shape {
    abstract double area();
}

class Square extends Shape {
    private final double side;

    Square(double side) {
        this.side = side;
    }

    double area() {
        return side * side;
    }
}

class Circle extends Shape {
    private final double radius;

    Circle(double radius) {
        this.radius = radius;
    }

    double area() {
        return 3.14 * radius * radius;
    }
}

public class Main {
    public static void main(String[] args) {
        Shape[] shapes = {new Square(3), new Circle(2)};
        for (Shape s : shapes) {
            System.out.println(s.area());
        }
    }
}`,'extends Shape[\\s\\S]*extends Shape'],['Write Manager. It extends Worker, and its pay() is the normal pay plus 500.',r`class Worker {
    int pay() {
        return 2000;
    }
}

// your class goes here

public class Main {
    public static void main(String[] args) {
        Worker w = new Manager();
        System.out.println(w.pay());
    }
}`,r`class Worker {
    int pay() {
        return 2000;
    }
}

class Manager extends Worker {
    @Override
    int pay() {
        return super.pay() + 500;
    }
}

public class Main {
    public static void main(String[] args) {
        Worker w = new Manager();
        System.out.println(w.pay());
    }
}`,'super\\.pay']]},

{id:'jv-14',lv:'J3',t:'Promises',en:'Interfaces',can:'Let different classes be used in the same way.',
g:['An interface says what, not how',['<code>interface Playable { void play(); }</code> is a promise. A class that <b>implements</b> it has to have that method, and it has to be public.','A class extends only one class, but it can implement many interfaces.','A <b>default</b> method in an interface already has a body.','Java has some ready. Implement <code>Comparable<Player></code> and your objects can be sorted.'],[['You write','Meaning'],['interface Playable','a promise'],['class Song implements Playable','Song keeps it'],['public void play()','the promised method'],['default void twice() { … }','comes with the promise'],['compareTo(other)','below 0 means: this one first']]],
ex:r`import java.util.*;

interface Playable {
    void play();

    default void playTwice() {
        play();
        play();
    }
}

class Song implements Playable {
    public void play() {
        System.out.println("la la la");
    }
}

class Drum implements Playable {
    public void play() {
        System.out.println("bang");
    }
}

public class Main {
    public static void main(String[] args) {
        List<Playable> things = List.of(new Song(), new Drum());
        for (Playable p : things) {
            p.play();
        }
        things.get(1).playTwice();
    }
}`,
w:`interface|a promise of methods, without saying how they work
implements|keeps the promise of an interface
default|a method in an interface that already has a body
Comparable|the promise that makes objects sortable
compareTo|below 0: comes first. 0: the same. Above 0: comes later`,
d:`class Song «implements» Playable {|it keeps the promise
«interface» Flying {|a new promise
«public» void play() {|promised methods have to be this
«default» void twice() {|it already has a body
return Integer.«compare»(age, o.age);|smaller first`,
pr:[r`interface Named {
    String name();

    default String hello() {
        return "I am " + name();
    }
}

class Robot implements Named {
    public String name() {
        return "R2";
    }
}

public class Main {
    public static void main(String[] args) {
        System.out.println(new Robot().hello());
    }
}`,r`import java.util.*;

class Runner implements Comparable<Runner> {
    String name;
    int seconds;

    Runner(String name, int seconds) {
        this.name = name;
        this.seconds = seconds;
    }

    public int compareTo(Runner o) {
        return Integer.compare(seconds, o.seconds);
    }
}

public class Main {
    public static void main(String[] args) {
        List<Runner> l = new ArrayList<>(List.of(new Runner("Ann", 70), new Runner("Bob", 65)));
        Collections.sort(l);
        System.out.println(l.get(0).name);
    }
}`,r`interface Shape {
    int corners();
}

class Square implements Shape {
    public int corners() {
        return 4;
    }
}

class Triangle implements Shape {
    public int corners() {
        return 3;
    }
}

public class Main {
    public static void main(String[] args) {
        Shape[] s = {new Square(), new Triangle(), new Square()};
        int n = 0;
        for (Shape x : s) {
            n += x.corners();
        }
        System.out.println(n);
    }
}`],
k:[['Write Bus and Bike, which both implement Vehicle. A bus has 4 wheels, a bike has 2.',r`interface Vehicle {
    int wheels();
}

// your classes go here

public class Main {
    public static void main(String[] args) {
        Vehicle[] v = {new Bus(), new Bike()};
        for (Vehicle x : v) {
            System.out.println(x.wheels());
        }
    }
}`,r`interface Vehicle {
    int wheels();
}

class Bus implements Vehicle {
    public int wheels() {
        return 4;
    }
}

class Bike implements Vehicle {
    public int wheels() {
        return 2;
    }
}

public class Main {
    public static void main(String[] args) {
        Vehicle[] v = {new Bus(), new Bike()};
        for (Vehicle x : v) {
            System.out.println(x.wheels());
        }
    }
}`,'implements Vehicle[\\s\\S]*implements Vehicle'],['Make Player sortable, so that the one with the most points comes first.',r`import java.util.*;

class Player {
    String name;
    int points;

    Player(String name, int points) {
        this.name = name;
        this.points = points;
    }
}

public class Main {
    public static void main(String[] args) {
        List<Player> l = new ArrayList<>(List.of(new Player("Ann", 5), new Player("Bob", 9), new Player("Cat", 7)));
        Collections.sort(l);
        for (Player p : l) {
            System.out.println(p.name + " " + p.points);
        }
    }
}`,r`import java.util.*;

class Player implements Comparable<Player> {
    String name;
    int points;

    Player(String name, int points) {
        this.name = name;
        this.points = points;
    }

    public int compareTo(Player other) {
        return Integer.compare(other.points, points);
    }
}

public class Main {
    public static void main(String[] args) {
        List<Player> l = new ArrayList<>(List.of(new Player("Ann", 5), new Player("Bob", 9), new Player("Cat", 7)));
        Collections.sort(l);
        for (Player p : l) {
            System.out.println(p.name + " " + p.points);
        }
    }
}`,'Comparable *< *Player *>']]},

{id:'jv-15',lv:'J3',t:'Small and exact',en:'Records and enums',can:'Make a class for plain data in one line, and a type with fixed choices.',
g:['Less writing, fewer mistakes',['<code>record Point(int x, int y) {}</code> is a whole class: constructor, <code>p.x()</code>, equals and a readable toString. It can\'t be changed afterwards.','An <b>enum</b> is a type with a fixed list of values: <code>enum Size { SMALL, LARGE }</code>. A typing mistake doesn\'t even compile.','<code>Size.values()</code> gives all of them, and enums may be compared with <code>==</code>.','A switch over an enum needs no default if it has every case.'],[['You write','Meaning'],['record Point(int x, int y) {}','a class for two numbers'],['p.x()','get x, with brackets'],['p.equals(q)','true when everything in them is equal'],['enum Size { SMALL, LARGE }','only these two'],['Size.LARGE','one of them'],['Size.values()','all of them']]],
ex:r`enum Size { SMALL, LARGE }

record Coffee(String name, Size size) {
    int price() {
        return switch (size) {
            case SMALL -> 2;
            case LARGE -> 3;
        };
    }
}

public class Main {
    public static void main(String[] args) {
        Coffee a = new Coffee("Latte", Size.LARGE);
        Coffee b = new Coffee("Latte", Size.LARGE);
        System.out.println(a);
        System.out.println(a.name() + " costs " + a.price());
        System.out.println(a.equals(b));
        for (Size s : Size.values()) {
            System.out.println(s);
        }
    }
}`,
w:`record|a class for data, written in one line
enum|a type with a fixed list of values
constant|a value that never changes, written in CAPITALS
values()|every value of an enum
immutable|can't be changed once it's made`,
d:`«record» Point(int x, int y) {}|a class for data in one line
«enum» Level { EASY, HARD }|a type with fixed values
int a = p.«x»();|get the x of a record
for (Level l : Level.«values»())|all of them
if (l «==» Level.HARD)|compare enums`,
pr:[r`record P(int x, int y) {}

public class Main {
    public static void main(String[] args) {
        P p = new P(1, 2);
        System.out.println(p.x() + p.y());
        System.out.println(p);
    }
}`,r`enum Day { SAT, SUN, MON }

public class Main {
    public static void main(String[] args) {
        Day d = Day.SUN;
        System.out.println(d + " " + d.ordinal());
        System.out.println(d == Day.MON);
    }
}`,r`import java.util.*;

record Card(String suit, int n) {}

public class Main {
    public static void main(String[] args) {
        Set<Card> s = new HashSet<>();
        s.add(new Card("hearts", 7));
        s.add(new Card("hearts", 7));
        System.out.println(s.size());
    }
}`],
k:[['Write a record Song with a title and seconds. Add a method minutes() that gives back the whole minutes.',r`// your record goes here

public class Main {
    public static void main(String[] args) {
        Song s = new Song("Skye", 199);
        System.out.println(s);
        System.out.println(s.minutes());
    }
}`,r`record Song(String title, int seconds) {
    int minutes() {
        return seconds / 60;
    }
}

public class Main {
    public static void main(String[] args) {
        Song s = new Song("Skye", 199);
        System.out.println(s);
        System.out.println(s.minutes());
    }
}`,'record Song'],['Write an enum Light with RED, GREEN and AMBER, and a method next that gives GREEN after RED, AMBER after GREEN and RED after AMBER.',r`// your enum goes here

public class Main {
    // and next goes here

    public static void main(String[] args) {
        Light l = Light.RED;
        for (int i = 0; i < 4; i++) {
            System.out.println(l);
            l = next(l);
        }
    }
}`,r`enum Light { RED, GREEN, AMBER }

public class Main {
    static Light next(Light l) {
        return switch (l) {
            case RED -> Light.GREEN;
            case GREEN -> Light.AMBER;
            case AMBER -> Light.RED;
        };
    }

    public static void main(String[] args) {
        Light l = Light.RED;
        for (int i = 0; i < 4; i++) {
            System.out.println(l);
            l = next(l);
        }
    }
}`,'enum Light']]},

{id:'jv-16',lv:'J3',t:'When it goes wrong',en:'Exceptions',can:'Catch mistakes, and say clearly when something is wrong.',
g:['Something is thrown, somebody catches it',['When Java can\'t go on, it <b>throws</b> an exception. If nobody catches it, the program stops and says what and where.','Put what may fail into <code>try</code>. If it does, Java jumps to <code>catch</code>. What stands in <code>finally</code> happens either way.','Throw one yourself when somebody gives you nonsense: <code>throw new IllegalArgumentException("…");</code>.','Catch the exact kind you expect. A catch for everything also hides the mistakes you didn\'t think of.'],[['Exception','Happens with'],['ArithmeticException','10 / 0'],['ArrayIndexOutOfBoundsException','a[5] when there are three'],['NullPointerException','asking null to do something'],['NumberFormatException','Integer.parseInt("abc")'],['IllegalArgumentException','you throw it at nonsense']]],
ex:M(r`for (String s : new String[]{"12", "abc", "-5"}) {
    try {
        int age = readAge(s);
        System.out.println("Age " + age);
    } catch (NumberFormatException e) {
        System.out.println(s + " is no number");
    } catch (IllegalArgumentException e) {
        System.out.println("Wrong: " + e.getMessage());
    } finally {
        System.out.println("--");
    }
}`,r`static int readAge(String s) {
    int age = Integer.parseInt(s);
    if (age < 0) {
        throw new IllegalArgumentException("below zero");
    }
    return age;
}`),
w:`exception|what Java throws when it can't go on
try|the block where something may fail
catch|what to do when it did
finally|happens either way
throw|starts an exception yourself
stack trace|the list of lines that led to the mistake`,
d:`«try» {|this may fail
} «catch» (NumberFormatException e) {|when it isn't a number
} «finally» {|in any case
«throw» new IllegalArgumentException("no");|say that it's nonsense
String m = e.«getMessage»();|what it says`,
pr:[M(r`try {
    System.out.println("a");
    int n = Integer.parseInt("x");
    System.out.println("b");
} catch (NumberFormatException e) {
    System.out.println("c");
}
System.out.println("d");`),M(r`int[] a = {1, 2, 3};
try {
    System.out.println(a[3]);
} catch (ArrayIndexOutOfBoundsException e) {
    System.out.println(e.getMessage());
}`),M(r`System.out.println(f());`,r`static int f() {
    try {
        return 1;
    } finally {
        System.out.println("bye");
    }
}`)],
k:[['Write safeDivide(int a, int b). It gives back a / b, or 0 if Java can\'t divide. Use try and catch.',M(r`System.out.println(safeDivide(10, 2));
System.out.println(safeDivide(1, 0));`,r`// your method goes here`),M(r`System.out.println(safeDivide(10, 2));
System.out.println(safeDivide(1, 0));`,r`static int safeDivide(int a, int b) {
    try {
        return a / b;
    } catch (ArithmeticException e) {
        return 0;
    }
}`),'catch'],['pay should throw an IllegalArgumentException with the message "Too little" if the money is below 5. main prints what it says.',M(r`pay(7);
try {
    pay(3);
} catch (IllegalArgumentException e) {
    System.out.println(e.getMessage());
}`,r`static void pay(int money) {
    System.out.println("Thank you");
}`),M(r`pay(7);
try {
    pay(3);
} catch (IllegalArgumentException e) {
    System.out.println(e.getMessage());
}`,r`static void pay(int money) {
    if (money < 5) {
        throw new IllegalArgumentException("Too little");
    }
    System.out.println("Thank you");
}`),'throw new IllegalArgumentException']]},

{id:'jv-17',lv:'J3',t:'Hand over a method',en:'Lambdas and streams',can:'Filter, change and sum up lists in one sentence.',
g:['A little method without a name',['<code>x -> x * 2</code> is a <b>lambda</b>: what comes in, an arrow, what comes out. You hand it to another method.','A <b>stream</b> sends a list through steps. <code>filter</code> keeps some, <code>map</code> changes each one, <code>toList()</code> collects them.','<code>mapToInt</code> gives you <code>sum()</code>, <code>max()</code> and <code>average()</code>.','<code>String::length</code> is short for <code>s -> s.length()</code>. <code>Comparator.comparing</code> makes an order out of it.'],[['You write','Meaning'],['x -> x > 3','is x above 3?'],['.filter(x -> x > 3)','keep those'],['.map(x -> x * 2)','double each one'],['.toList()','as a list again'],['.mapToInt(String::length).sum()','all lengths together'],['l.sort(Comparator.comparing(…))','put it in this order']]],
ex:M(r`List<String> words = List.of("tea", "scone", "jam", "butter");
List<String> loud = words.stream()
        .filter(w -> w.length() > 3)
        .map(w -> w.toUpperCase())
        .toList();
System.out.println(loud);
int letters = words.stream().mapToInt(String::length).sum();
System.out.println(letters);
words.forEach(w -> System.out.print(w.charAt(0)));
System.out.println();
List<String> sorted = new ArrayList<>(words);
sorted.sort(Comparator.comparing(String::length));
System.out.println(sorted);`,'',U),
w:`lambda|a small method without a name, like x -> x * 2
stream|sends a list through several steps
filter|keeps only some
map|changes every one
method reference|a short way to name a method, like String::length
Comparator|says which of two comes first`,
d:`.«filter»(x -> x > 3)|keep only some
.«map»(x -> x * 2)|change each one
x «->» x + 1|from x to x + 1
.mapToInt(String«::»length)|name the method
.«toList»();|make a list of it`,
pr:[M(r`List<Integer> n = List.of(1, 2, 3, 4);
System.out.println(n.stream().filter(x -> x % 2 == 0).toList());
System.out.println(n.stream().map(x -> x * x).toList());`,'',U),M(r`List<String> w = List.of("b", "c", "a");
System.out.println(w.stream().sorted().toList());
System.out.println(w);`,'',U),M(r`int total = List.of(2, 3, 4).stream().mapToInt(x -> x * 10).sum();
System.out.println(total);`,'',U)],
k:[['With a stream, print a list of the prices below 10, each one doubled.',M(r`List<Integer> prices = List.of(4, 12, 7, 30);`,'',U),M(r`List<Integer> prices = List.of(4, 12, 7, 30);
System.out.println(prices.stream().filter(p -> p < 10).map(p -> p * 2).toList());`,'',U),'stream[\\s\\S]*filter[\\s\\S]*map'],['Sort the names by length, longest first, and print the list.',M(r`List<String> names = new ArrayList<>(List.of("Mia", "Alasdair", "Fiona"));`,'',U),M(r`List<String> names = new ArrayList<>(List.of("Mia", "Alasdair", "Fiona"));
names.sort(Comparator.comparing(String::length).reversed());
System.out.println(names);`,'',U),'sort']]},

{id:'jv-18',lv:'J3',t:'A whole program',en:'Putting it together',can:'Plan and write a small program with several classes.',
g:['Start with the things, then what they do',['Write down the <b>things</b> in your program. Plain data becomes a record, fixed choices an enum, and what does the work a class.','Give each class one job. If you need "and" to say what it does, it\'s probably two.','Write a little, run it, then write the next bit. A mistake is then always in the last few lines.','Read the <b>first</b> message of the compiler, go to its line, and look at the line above too.'],[['Message','Most often means'],["';' expected",'a semicolon is missing, in the line it names'],['cannot find symbol','a typing mistake, or a missing import'],['incompatible types','this kind of value doesn\'t fit there'],['missing return statement','one way through gives nothing back'],['reached end of file while parsing','a } is missing']]],
ex:r`import java.util.*;

enum Kind { FOOD, TOY }

record Item(String name, Kind kind, int price) {}

class Shop {
    private final List<Item> items = new ArrayList<>();

    void add(Item i) {
        items.add(i);
    }

    int total() {
        return items.stream().mapToInt(Item::price).sum();
    }

    List<String> names(Kind k) {
        return items.stream().filter(i -> i.kind() == k).map(Item::name).toList();
    }
}

public class Main {
    public static void main(String[] args) {
        Shop shop = new Shop();
        shop.add(new Item("Oatcakes", Kind.FOOD, 2));
        shop.add(new Item("Kite", Kind.TOY, 12));
        shop.add(new Item("Jam", Kind.FOOD, 3));
        System.out.println(shop.names(Kind.FOOD));
        System.out.println("Everything: £" + shop.total());
    }
}`,
w:`compiler|checks the program before it runs, and turns it into something Java can run
compile error|found before the program runs
bug|it runs, but does the wrong thing
refactoring|making code clearer without changing what it does
JDK|the kit for writing Java: compiler, library and everything to run it`,
d:`«import» java.util.*;|bring in the lists and maps
private «final» List<Item> items = new ArrayList<>();|always the same list
.filter(i -> i.kind() «==» k)|only this kind
.mapToInt(Item«::»price)|the price of each
int total() { «return» sum; }|give it back`,
pr:[r`import java.util.*;

record Task(String name, boolean done) {}

public class Main {
    public static void main(String[] args) {
        List<Task> l = List.of(new Task("wash", true), new Task("cook", false), new Task("shop", false));
        int open = 0;
        for (Task t : l) {
            if (!t.done()) {
                open++;
            }
        }
        System.out.println(open + " of " + l.size());
    }
}`,r`import java.util.*;

public class Main {
    private static final Map<String, Integer> PRICES = new TreeMap<>(Map.of("tea", 2, "cake", 4));

    static int bill(String... order) {
        int sum = 0;
        for (String o : order) {
            sum += PRICES.getOrDefault(o, 0);
        }
        return sum;
    }

    public static void main(String[] args) {
        System.out.println(bill("tea", "cake", "tea"));
        System.out.println(bill());
    }
}`,r`public class Main {
    static int steps(int n) {
        int s = 0;
        while (n != 1) {
            n = n % 2 == 0 ? n / 2 : 3 * n + 1;
            s++;
        }
        return s;
    }

    public static void main(String[] args) {
        System.out.println(steps(1) + " " + steps(6));
    }
}`],
k:[['Write a class Quiz. ask(question, right, given) counts a point if the answer fits, whatever its capitals. result() gives back "1 of 2".',r`// your class goes here

public class Main {
    public static void main(String[] args) {
        Quiz q = new Quiz();
        q.ask("Capital of Scotland?", "Edinburgh", "edinburgh");
        q.ask("2 + 2?", "4", "5");
        System.out.println(q.result());
    }
}`,r`class Quiz {
    private int asked = 0;
    private int right = 0;

    void ask(String question, String answer, String given) {
        asked++;
        if (answer.equalsIgnoreCase(given)) {
            right++;
        }
    }

    String result() {
        return right + " of " + asked;
    }
}

public class Main {
    public static void main(String[] args) {
        Quiz q = new Quiz();
        q.ask("Capital of Scotland?", "Edinburgh", "edinburgh");
        q.ask("2 + 2?", "4", "5");
        System.out.println(q.result());
    }
}`,'class Quiz'],['Write a record Score with a name and points, and print the three best as "1. Ann 90" and so on, best first.',r`import java.util.*;

// your record goes here

public class Main {
    public static void main(String[] args) {
        List<Score> l = new ArrayList<>(List.of(new Score("Bob", 70), new Score("Ann", 90), new Score("Dee", 40), new Score("Cat", 85)));
        // sort it, and print the best three
    }
}`,r`import java.util.*;

record Score(String name, int points) {}

public class Main {
    public static void main(String[] args) {
        List<Score> l = new ArrayList<>(List.of(new Score("Bob", 70), new Score("Ann", 90), new Score("Dee", 40), new Score("Cat", 85)));
        l.sort(Comparator.comparing(Score::points).reversed());
        for (int i = 0; i < 3; i++) {
            System.out.println((i + 1) + ". " + l.get(i).name() + " " + l.get(i).points());
        }
    }
}`,'record Score']]},
]})}
