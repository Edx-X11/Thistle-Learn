// The RBIScript workbook. Every script here is run by tests/books.mjs.
// g: [title, paragraphs, table]. ex: an example to run and change. d: gaps, "code «answer»|hint".
// pr: "what does it print?" scripts. k: tasks, [what to do, where to start, a sample solution, a must-use pattern or null].
(window.BOOKS ??= []).push({id:'rbiscript',name:'RBIScript',title:'RBIScript from scratch',code:true,levels:[['R1','First steps'],['R2','Real scripts']],
check:['It prints exactly what was asked','Names say what the values are','let for values that stay, var for ones that change','I could explain every line'],
along:{R1:[['RBIScript guide','The full language guide and tutorial','https://github.com/Edx-X11/RBIScript/wiki']],R2:[['Cookbook','Ready-made scripts to read and change','https://github.com/Edx-X11/RBIScript/wiki/Cookbook']]},
units:[
{id:'rs-1',lv:'R1',t:'Hello',en:'Printing and comments',can:'Write a script that prints what you want.',
g:['A script runs from top to bottom',['Each line is one instruction. <b>print</b> shows something on the screen. Text goes inside double quotes: <code>"like this"</code>.','Print several things at once by putting commas between them. RBIScript adds a space for you.','Anything after <code>//</code> is a <b>comment</b>. It is a note for people, and the script ignores it.'],[['You write','It prints'],['print("Hi")','Hi'],['print("a", "b")','a b'],['print(5)','5'],['// a note','(nothing)']]],
ex:`// my first script
print("Hello from Glasgow")
print("2 + 2 is", 2 + 2)`,
w:`script|a file of instructions, run from top to bottom
print|shows a value on the screen
string|text, written inside double quotes
comment|a note after //, ignored when the script runs
argument|a value you put in the brackets when you call something`,
d:`«print»("Hello")|show Hello
print(«"Tea"»)|print the text Tea
«//» this is a note|make this line a comment
print("Age:"«,» 24)|print both, with a space between`,
pr:[`print("one")
print("two")`,`print("Score:", 10)
// print("secret")`,`print("3 + 4")
print(3 + 4)`],
k:[['Print your shopping list: milk, bread and eggs, each on its own line.','',`print("milk")
print("bread")
print("eggs")`,null],['Print the line "Total: 15" by adding 7 and 8 in the script. Don\'t type 15 yourself.','print("Total:", )',`print("Total:", 7 + 8)`,'7 *\\+ *8|8 *\\+ *7']]},

{id:'rs-2',lv:'R1',t:'Names for things',en:'let, var and values in text',can:'Store values, change them and put them inside text.',
g:['let stays, var can change',['<b>let</b> gives a value a name that never changes. <b>var</b> makes one that can. Use let unless you need to change it.','Change a var with <code>=</code>. <code>+=</code> adds to what is there: <code>score += 5</code>.','Curly brackets inside text drop a value in: <code>"Hi {name}"</code>.'],[['You write','Meaning'],['let name = "Mia"','name is always Mia'],['var score = 0','score starts at 0'],['score += 5','add 5 to score'],['"Hi {name}"','Hi Mia']]],
ex:`let name = "Mia"
var score = 0
score += 5
score = score * 2
print("{name} has {score} points")`,
w:`variable|a name for a value
let|makes a name that can't be changed
var|makes a name that can be changed
+=|adds to what a variable holds
interpolation|putting a value inside text with curly brackets`,
d:`«let» city = "Glasgow"|a name that never changes
«var» lives = 3|a name that will change later
lives «-=» 1|take one life away
print("Lives: {«lives»}")|put the value inside the text`,
pr:[`var n = 2
n = n + 3
print(n)`,`let pet = "cat"
print("My {pet} is called Tib")`,`var x = 10
x += 5
x -= 1
print("x is {x}")`],
k:[['Store a name and an age, then print: "Sam is 30 years old".','let name = "Sam"\n',`let name = "Sam"
let age = 30
print("{name} is {age} years old")`,'\\{\\s*\\w+\\s*\\}|,'],['Start a var called coins at 10. Add 25, then take away 5. Print "Coins: 30" using the variable.','var coins = 10\n',`var coins = 10
coins += 25
coins -= 5
print("Coins: {coins}")`,'coins']]},

{id:'rs-3',lv:'R1',t:'Doing sums',en:'Numbers and maths',can:'Calculate, and know what division does.',
g:['Whole numbers stay whole',['<code>+ - * /</code> work as you expect, and brackets go first.','Dividing two whole numbers gives a <b>whole number</b>: <code>7 / 2</code> is 3. Write one of them with a decimal point to keep the fraction: <code>7.0 / 2</code> is 3.5.','<code>%</code> is what is left over after dividing. It answers "is it even?": <code>n % 2 == 0</code>.'],[['You write','Result'],['7 / 2','3'],['7.0 / 2','3.5'],['7 % 2','1'],['2 ** 5','32'],['(1 + 2) * 3','9']]],
ex:`let price = 4.5
let people = 3
print("Together:", price * people)
print("17 sweets for 5 people:", 17 / 5, "each,", 17 % 5, "left over")`,
w:`Int|a whole number
Float|a number with a decimal point
%|what is left over after dividing
**|to the power of
operator|a sign that does something with values, like + or *`,
d:`print(10 «%» 3)|what is left over
print(3 «**» 2)|3 to the power of 2
print((2 + 3) «*» 4)|print 20
print(9«.0» / 2)|make it give 4.5`,
pr:[`print(9 / 2)
print(9 % 2)`,`print(2 + 3 * 4)`,`print(10.0 / 4)`],
k:[['A film lasts 135 minutes. Print "2 h 15 min", calculated from 135.','let minutes = 135\n',`let minutes = 135
print("{minutes / 60} h {minutes % 60} min")`,'/ *60'],['Print the average of 4, 7 and 10 as a whole number.','',`print((4 + 7 + 10) / 3)`,'/ *3']]},

{id:'rs-4',lv:'R1',t:'Working with text',en:'Strings and methods',can:'Change, measure and search text.',
g:['Ask the value to do something',['A <b>method</b> is an action a value can do. Write a dot, its name and brackets: <code>"tea".upper()</code>.','A method gives you a <b>new</b> value. The old one is not changed, so store the result if you need it.','Join text with <code>+</code>, or use <code>{ }</code>.'],[['Method','Result'],['"tea".upper()','TEA'],['"TEA".lower()','tea'],['"tea".len()','3'],['"  hi ".trim()','hi'],['"tea".replace("t", "s")','sea'],['"ha".repeat(3)','hahaha'],['"tea".contains("ea")','true']]],
ex:`let word = "thistle"
print(word.upper())
print(word.len(), "letters")
print("-".repeat(word.len()))`,
w:`method|an action a value can do, written after a dot
len()|how long something is
upper()|a copy in capital letters
trim()|a copy without spaces at the ends
replace()|a copy with one piece swapped for another
contains()|true if the text has this in it`,
d:`print("hi".«upper»())|print HI
print("hello".«len»())|print 5
print("cat".«replace»("c", "h"))|print hat
print("ab".«repeat»(2))|print abab`,
pr:[`let s = "Loch"
print(s.lower())
print(s)`,`print("ab".repeat(2) + "!")`,`print("  hi  ".trim().len())`],
k:[['From the name "morag", print MORAG and then how many letters it has, each on its own line.','let name = "morag"\n',`let name = "morag"
print(name.upper())
print(name.len())`,'upper'],['Print a title with a line of = signs under it that is exactly as long. Use the title "Shopping".','let title = "Shopping"\n',`let title = "Shopping"
print(title)
print("=".repeat(title.len()))`,'repeat']]},

{id:'rs-5',lv:'R1',t:'Making decisions',en:'if, else and comparing',can:'Make a script do different things in different cases.',
g:['if this, else that',['The part in curly brackets only runs when the condition is <b>true</b>. <b>else if</b> tries another one, and <b>else</b> catches the rest.','Use <b>==</b> to compare. A single <code>=</code> stores a value.','Combine conditions with <b>and</b>, <b>or</b>, <b>not</b>. For a short choice: <code>age >= 18 ? "adult" : "child"</code>.'],[['Sign','Meaning'],['==','is equal to'],['!=','is not equal to'],['&lt; &gt;','less than, more than'],['&lt;= &gt;=','at most, at least'],['and, or, not','both, either, the opposite']]],
ex:`let hour = 14
if hour < 12 {
    print("Good morning")
} else if hour < 18 {
    print("Good afternoon")
} else {
    print("Good evening")
}`,
w:`condition|something that is true or false
Bool|a value that is either true or false
==|is equal to
!=|is not equal to
else|what to do when the condition is false
and|true only if both sides are true`,
d:`«if» score > 10 { print("win") }|run only when it is true
if name «==» "Ali" { print("Hi") }|compare, don't store
if n > 1 «and» n < 5 { print("yes") }|both must be true
if wet { print("coat") } «else» { print("hat") }|otherwise`,
pr:[`let n = 7
if n % 2 == 0 { print("even") } else { print("odd") }`,`let age = 18
print(age >= 18 ? "adult" : "child")`,`let a = 3
if a > 5 or a == 3 { print("yes") }
if not (a == 3) { print("no") }`],
k:[['temp is 3. Print "freezing" below 0, "cold" below 10, and "mild" for anything else. Write all three cases.','let temp = 3\n',`let temp = 3
if temp < 0 {
    print("freezing")
} else if temp < 10 {
    print("cold")
} else {
    print("mild")
}`,'else if'],['A ticket costs 8 if you are under 16 or over 65, and 12 for everyone else. age is 70. Print the price.','let age = 70\n',`let age = 70
if age < 16 or age > 65 { print(8) } else { print(12) }`,'if|\\?']]},

{id:'rs-6',lv:'R1',t:'Lists',en:'Many values in one place',can:'Keep several values together and get at them.',
g:['Counting starts at 0',['A list goes in square brackets: <code>["tea", "milk"]</code>. Get one item by its position, starting at <b>0</b>.','<code>add</code> puts something at the end. The list must be one you can change: the name may be a let, but the contents can still grow.','Negative positions count from the end: <code>list[-1]</code> is the last one.'],[['You write','Result'],['let l = ["a", "b", "c"]','a list of three'],['l[0]','a'],['l[-1]','c'],['l.len()','3'],['l.add("d")','adds d at the end'],['l.join(", ")','a, b, c, d'],['[3, 1, 2].sum()','6']]],
ex:`let bag = ["map", "torch"]
bag.add("sandwich")
print("First:", bag[0])
print("Last:", bag[-1])
print(bag.len(), "things:", bag.join(", "))`,
w:`list|several values in order, in square brackets
index|the position in a list, starting at 0
add()|puts a value at the end of a list
join()|turns a list into one piece of text
sum()|adds up a list of numbers`,
d:`let l = «[»1, 2, 3]|start a list
print(l[«0»])|the first item
l.«add»(4)|put 4 at the end
print(l.«len»())|how many there are`,
pr:[`let l = [5, 6, 7]
print(l[1])`,`let l = ["a", "b"]
l.add("c")
print(l.join("-"))`,`print([4, 9, 2].max(), [4, 9, 2].sum())`],
k:[['Make a list with the numbers 12, 7 and 20. Print the sum, then the biggest, each on its own line.','',`let nums = [12, 7, 20]
print(nums.sum())
print(nums.max())`,'\\['],['Start with ["Mon", "Tue"], add "Wed", and print "Mon > Tue > Wed".','let days = ["Mon", "Tue"]\n',`let days = ["Mon", "Tue"]
days.add("Wed")
print(days.join(" > "))`,'add|append|push']]},

{id:'rs-7',lv:'R2',t:'Again and again',en:'Loops',can:'Repeat work without repeating code.',
g:['for each thing, while it is true',['<b>for</b> runs once for every item: <code>for tool in tools { … }</code>.','<code>1..5</code> is a range that includes the 5. <code>0..&lt;5</code> stops before it.','<b>while</b> repeats as long as its condition is true. Something inside must change, or it never stops. Here, the Stop button ends it.'],[['You write','Meaning'],['for i in 1..3 { }','i is 1, 2, 3'],['for i in 0..&lt;3 { }','i is 0, 1, 2'],['for x in list { }','each item in turn'],['for i, x in list { }','its position too'],['while n &gt; 0 { }','as long as n is above 0'],['break','leave the loop now']]],
ex:`for i in 1..3 {
    print("{i} times 7 is {i * 7}")
}

var fuel = 3
while fuel > 0 {
    print("fuel:", fuel)
    fuel -= 1
}
print("Empty!")`,
w:`loop|code that runs more than once
for|runs once for every item
while|runs as long as a condition is true
range|numbers from one to another, like 1..5
break|leaves a loop early`,
d:`«for» x in [1, 2] { print(x) }|once for every item
for i in 1«..»4 { print(i) }|1, 2, 3 and 4
«while» n > 0 { n -= 1 }|as long as n is above 0
if x == 5 { «break» }|leave the loop`,
pr:[`for i in 1..3 { print(i * i) }`,`var t = 0
for n in [2, 4, 6] { t += n }
print(t)`,`var n = 10
while n > 3 { n -= 4 }
print(n)`],
k:[['Print the numbers from 1 to 15, but "Fizz" in place of every number that divides by 3.','',`for i in 1..15 {
    if i % 3 == 0 { print("Fizz") } else { print(i) }
}`,'for|while'],['Count down from 5 to 1, then print "Lift off!".','',`var n = 5
while n > 0 {
    print(n)
    n -= 1
}
print("Lift off!")`,'for|while']]},

{id:'rs-8',lv:'R2',t:'Your own commands',en:'Functions',can:'Give a piece of code a name and use it again.',
g:['Values go in, an answer comes out',['<b>fn</b> makes a function. The names in brackets are its <b>parameters</b>. <b>return</b> hands back the answer and ends the function.','If it is only one expression, use <code>=></code>: <code>fn double(x) => x * 2</code>.','Give a parameter a default with <code>=</code>, and the caller can leave it out.'],[['You write','Meaning'],['fn add(a, b) { return a + b }','a function with two values'],['add(2, 3)','call it: 5'],['fn sq(x) =&gt; x * x','the short way'],['fn hi(name = "you") { }','a default value'],['x =&gt; x + 1','a function with no name']]],
ex:`fn greet(name, loud = false) {
    let text = "Hello, {name}"
    return loud ? text.upper() + "!" : text
}

print(greet("Mia"))
print(greet("Mia", loud: true))`,
w:`function|named code you can run again and again
parameter|a name for a value that goes into a function
return|hands back the answer and ends the function
call|to run a function, with brackets
default|the value used when the caller leaves one out
lambda|a small function without a name`,
d:`«fn» triple(x) { return x * 3 }|make a function
fn half(x) { «return» x / 2 }|hand back the answer
fn sq(x) «=>» x * x|the short way
fn hi(name «=» "you") { print("Hi {name}") }|give a default`,
pr:[`fn f(x) => x + 10
print(f(5))`,`fn area(w, h = 2) { return w * h }
print(area(3), area(3, 3))`,`fn say(t) { print(t, t) }
say("ho")`],
k:[['Write a function is_even that gives back true or false. Print is_even(4) and is_even(7), each on its own line.','fn is_even(n) {\n    \n}\n',`fn is_even(n) => n % 2 == 0
print(is_even(4))
print(is_even(7))`,'fn +is_even'],['Write a function that turns Celsius into Fahrenheit (times 9, divided by 5, plus 32). Print it for 0, 20 and 100, one per line.','',`fn fahrenheit(c) => c * 9 / 5 + 32
for c in [0, 20, 100] { print(fahrenheit(c)) }`,'fn ']]},

{id:'rs-9',lv:'R2',t:'Things with parts',en:'Tables',can:'Describe a thing with named fields.',
g:['Names in place of positions',['A <b>table</b> holds named fields: <code>{name: "Tib", age: 4}</code>. Get one with a dot: <code>cat.name</code>.','A list of tables is how most real data looks. Loop over it and use the fields.','Asking for a field that isn\'t there with a dot is an error. Square brackets give <b>nil</b> (nothing) instead, and <code>??</code> fills the gap: <code>cat["colour"] ?? "unknown"</code>.'],[['You write','Result'],['let c = {name: "Tib", age: 4}','a table'],['c.name','Tib'],['c.age += 1','age is now 5'],['c.owner = "Ali"','a new field'],['c["colour"] ?? "unknown"','unknown']]],
ex:`let games = [
    {name: "Marsh", hours: 40},
    {name: "Chess", hours: 12},
]
for g in games {
    print("{g.name}: {g.hours} hours")
}
print("Together:", games.map(g => g.hours).sum())`,
w:`table|named fields in curly brackets
field|one named part of a table
nil|no value at all
??|use this if the value before is nil
map()|a new list made by changing every item`,
d:`let cat = «{»name: "Tib"}|start a table
print(cat«.»name)|get the field
print(cat["owner"] «??» "nobody")|use this if it is missing
let names = cats.«map»(c => c.name)|a new list with just the names`,
pr:[`let p = {x: 2, y: 5}
print(p.x * p.y)`,`let p = {name: "Jo"}
print(p["age"] ?? "no age")`,`let l = [{n: 1}, {n: 2}]
for i in l { print(i.n + 1) }`],
k:[['Make a table for a book with title "Dune" and pages 600. Print "Dune has 600 pages" from the table.','',`let book = {title: "Dune", pages: 600}
print("{book.title} has {book.pages} pages")`,'\\{'],['From the list, print the name of everything that costs more than 10, one per line.','let things = [\n    {name: "pen", price: 2},\n    {name: "lamp", price: 25},\n    {name: "book", price: 14},\n]\n',`let things = [
    {name: "pen", price: 2},
    {name: "lamp", price: 25},
    {name: "book", price: 14},
]
for t in things {
    if t.price > 10 { print(t.name) }
}`,'price']]},

{id:'rs-10',lv:'R2',t:'Picking and matching',en:'filter and match',can:'Choose from lists and handle many cases neatly.',
g:['Say what you want, not how to loop',['<b>filter</b> keeps the items that pass a test. Chain it with map: <code>nums.filter(n => n > 5).map(n => n * 2)</code>.','A <b>comprehension</b> does both in one: <code>[n * 2 for n in nums if n > 5]</code>.','<b>match</b> compares one value with many cases. Ranges work, and <code>_</code> catches whatever is left.'],[['You write','Meaning'],['l.filter(x =&gt; x &gt; 2)','keep some'],['l.map(x =&gt; x * 2)','change all'],['[x for x in l if x &gt; 2]','the same as filter'],['match n { 1 =&gt; "one", _ =&gt; "more" }','pick a case'],['0..49 =&gt; "fail"','a range as a case']]],
ex:`fn grade(points) {
    return match points {
        0..49 => "try again",
        50..79 => "good",
        _ => "excellent",
    }
}

let results = [35, 90, 64]
for r in results { print(r, grade(r)) }
print("Passed:", results.filter(r => r >= 50).len())`,
w:`filter()|a new list with only the items that pass a test
match|picks one of many cases
_|matches anything that is left
comprehension|builds a list in one line
chain|one method straight after another`,
d:`let big = l.«filter»(x => x > 9)|keep only the big ones
let t = «match» n { 1 => "one", _ => "other" }|pick a case
let t = match n { 1 => "one", «_» => "other" }|anything else
let d = [x * 2 «for» x in l]|build a list`,
pr:[`print([1, 2, 3, 4].filter(n => n % 2 == 0).join(" "))`,`let n = 3
print(match n { 1..2 => "low", 3..4 => "mid", _ => "high" })`,`print([n * n for n in 1..4 if n > 2].join(","))`],
k:[['From [3, 12, 8, 21], keep the numbers above 7, double them, and print them joined with ", ".','let nums = [3, 12, 8, 21]\n',`let nums = [3, 12, 8, 21]
print(nums.filter(n => n > 7).map(n => n * 2).join(", "))`,'filter|for'],['Write a function season(month) with match: 12, 1 and 2 are winter, 3 to 5 spring, 6 to 8 summer, 9 to 11 autumn. Print it for months 1, 4, 7 and 10.','',`fn season(month) {
    return match month {
        1..2 => "winter",
        3..5 => "spring",
        6..8 => "summer",
        9..11 => "autumn",
        _ => "winter",
    }
}
for m in [1, 4, 7, 10] { print(season(m)) }`,'match']]},

{id:'rs-11',lv:'R2',t:'When it goes wrong',en:'Errors',can:'Read an error and keep your script going.',
g:['An error tells you where to look',['Read the first line: it names the problem and the line. Most errors are a missing bracket, a wrong name or the wrong kind of value.','<b>try</b> runs something risky. If it fails, <b>catch</b> takes over and the script carries on.','<b>throw</b> makes your own error when somebody gives you nonsense.'],[['You write','Meaning'],['try { … } catch (e) { … }','if it fails, do this'],['e.message','what went wrong'],['throw ValueError("…")','make your own error'],['catch (ValueError e)','only this kind']]],
ex:`fn share(sweets, people) {
    if people == 0 { throw ValueError("nobody to share with") }
    return sweets / people
}

print(share(12, 4))
try {
    print(share(12, 0))
} catch (e) {
    print("Problem:", e.message)
}
print("Still running")`,
w:`error|a problem that stops the script
try|runs something that might fail
catch|what to do if it failed
throw|makes an error yourself
message|the words that explain an error`,
d:`«try» { risky() } catch (e) { print("failed") }|run something that might fail
try { risky() } «catch» (e) { print("failed") }|if it failed
print(e.«message»)|what went wrong
«throw» ValueError("too small")|make your own error`,
pr:[`try { throw ValueError("no") } catch (e) { print(e.message) }
print("done")`,`try { print("a") } catch (e) { print("b") }`,`fn f(n) {
    if n < 0 { throw ValueError("negative") }
    return n
}
try {
    print(f(1))
    print(f(-1))
    print(f(2))
} catch (e) { print(e.message) }`],
k:[['Write check_age(n): throw a ValueError saying "not an age" if n is below 0 or above 130, and give back n if it is fine. Print check_age(30), then catch the error for 200 and print its message.','fn check_age(n) {\n    \n}\n',`fn check_age(n) {
    if n < 0 or n > 130 { throw ValueError("not an age") }
    return n
}
print(check_age(30))
try { print(check_age(200)) } catch (e) { print(e.message) }`,'throw'],['This script has three mistakes. Fix it so it prints "Total: 30".','let prices = [10, 20\nvar total = 0\nfor p in price { total += p }\nprint("Total: {totl}")',`let prices = [10, 20]
var total = 0
for p in prices { total += p }
print("Total: {total}")`,'for']]},

{id:'rs-12',lv:'R2',t:'Your own kind of thing',en:'Classes and a small project',can:'Build a small program from everything so far.',
g:['A class is a plan for making things',['A <b>class</b> lists the fields a thing has, with their types, and what it can do. <b>init</b> runs when you make one with <b>new</b>.','A field can start with a value: <code>score: Int = 0</code>.','Inside the class, <b>this</b> is the thing itself: <code>this.score += 1</code>.','Use a table for plain data. Use a class when the data and its actions belong together.'],[['You write','Meaning'],['class Cat { }','a plan'],['name: String','a field, and what kind of value it holds'],['init(name) { this.name = name }','runs when one is made'],['fn speak() { }','something it can do'],['let c = new Cat("Tib")','make one'],['c.speak()','use it']]],
ex:`class Player {
    name: String
    score: Int = 0

    init(name) { this.name = name }
    fn win(points) {
        this.score += points
        return "{this.name} now has {this.score}"
    }
}

let p = new Player("Mia")
print(p.win(10))
print(p.win(5))`,
w:`class|a plan for making things of one kind
object|one thing made from a class
init|runs when an object is made
field|a named value that belongs to an object
this|the object itself, inside its class
new|makes an object from a class`,
d:`«class» Dog { }|a plan for dogs
let d = «new» Dog("Bo")|make one
init(name) { «this».name = name }|the object itself
print(d.«name»)|get its name`,
pr:[`class Box {
    w: Int
    init(w) { this.w = w }
    fn double() { this.w *= 2 }
}
let b = new Box(4)
b.double()
print(b.w)`,`class Cat {
    n: String
    init(n) { this.n = n }
    fn hi() { return "I am {this.n}" }
}
print(new Cat("Tib").hi())`,`class C {
    n: Int = 0
    fn up() { this.n += 1 }
}
let a = new C()
let b = new C()
a.up()
a.up()
b.up()
print(a.n, b.n)`],
k:[['Write a class Account with an owner and a balance that starts at 0, pay_in(n), and take_out(n) that throws "not enough money" if there isn\'t enough. Pay 50 in, take 20 out, print the balance, then try to take 100 and print the error message.','class Account {\n    \n}\n',`class Account {
    owner: String
    balance: Int = 0

    init(owner) { this.owner = owner }
    fn pay_in(n) { this.balance += n }
    fn take_out(n) {
        if n > this.balance { throw ValueError("not enough money") }
        this.balance -= n
    }
}

let a = new Account("Mia")
a.pay_in(50)
a.take_out(20)
print(a.balance)
try { a.take_out(100) } catch (e) { print(e.message) }`,'class +Account'],['Final project: a to-do list. Write a class with add(text), done(number) and show(). show prints each one like "[ ] 1. milk" or "[x] 2. bread". Add milk and bread, mark 2 as done, and show the list.','class Todo {\n    \n}\n',`class Todo {
    items: List = []

    fn add(text) { this.items.add({text: text, done: false}) }
    fn done(number) { this.items[number - 1].done = true }
    fn show() {
        for i, t in this.items {
            print("[{t.done ? "x" : " "}] {i + 1}. {t.text}")
        }
    }
}

let list = new Todo()
list.add("milk")
list.add("bread")
list.done(2)
list.show()`,'class']]}
]});
