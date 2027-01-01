// The Python workbook. Every script here is run by tests/books.mjs, and compared with real Python by tests/python.py.
// The same shape as rbiscript.js. r`…` keeps \n as it's written.
{const r=String.raw;
(window.BOOKS ??= []).push({id:'python',name:'Python',title:'Python from scratch',code:true,run:'python',levels:[['P1','First steps'],['P2','Real scripts'],['P3','Bigger programs']],
about:'This runs a small Python that is part of Thistle Learn. It has the core of the language plus math, random, json and collections, and files that last as long as the script. To write programs of your own, get the full Python from python.org. Thonny is a friendly editor to start with.',
check:['It prints exactly what was asked','Names say what the values are','The indentation is four spaces everywhere','I could explain every line'],
along:{P1:[['The Python tutorial','The official one, from the people who make Python','https://docs.python.org/3/tutorial/'],['Thonny','A simple editor for beginners, with Python included','https://thonny.org/']],P2:[['Automate the Boring Stuff with Python','A whole book, free to read online','https://automatetheboringstuff.com/']],P3:[['The standard library','Everything that comes with Python','https://docs.python.org/3/library/']]},
units:[
{id:'py-1',lv:'P1',t:'Hello',en:'Printing and comments',can:'Write a script that prints what you want.',
g:['A script runs from top to bottom',['Each line is one instruction. <b>print()</b> shows something on the screen. Text goes in quotes, double or single: <code>"like this"</code>.','Put commas between several things and print shows them with a space in between.','Anything after <code>#</code> is a <b>comment</b>. It is a note for people, and Python ignores it.'],[['You write','It prints'],['print("Hi")','Hi'],['print("a", "b")','a b'],['print(5)','5'],['# a note','(nothing)']]],
ex:r`# my first script
print("Hello from Glasgow")
print("2 + 2 is", 2 + 2)`,
w:`script|a file of instructions, run from top to bottom
print()|shows values on the screen
string|text, written inside quotes
comment|a note after #, ignored when the script runs
argument|a value you put in the brackets when you call something`,
d:`«print»("Hello")|show Hello
print(«"Tea"»)|print the text Tea, in double quotes
«#» this is a note|make this line a comment
print("Age:"«,» 24)|print both, with a space between`,
pr:[r`print("one")
print("two")`,r`print("Score:", 10)
# print("secret")`,r`print("3 + 4")
print(3 + 4)`],
k:[['Print your shopping list: milk, bread and eggs, each on its own line.','',r`print("milk")
print("bread")
print("eggs")`,null],['Print the line "Total: 15" by adding 7 and 8 in the script. Don\'t type 15 yourself.','print("Total:", )',r`print("Total:", 7 + 8)`,'7 *\\+ *8|8 *\\+ *7']]},

{id:'py-2',lv:'P1',t:'Names for things',en:'Variables and f-strings',can:'Store values, change them and put them inside text.',
g:['= gives a value a name',['<code>score = 0</code> makes a <b>variable</b>. Give it a new value the same way, whenever you like.','<code>+=</code> adds to what is there: <code>score += 5</code>.','Put an <b>f</b> before the quotes, and curly brackets drop a value in: <code>f"Hi {name}"</code>.','Python people write names in small letters with underscores: <code>high_score</code>.'],[['You write','Meaning'],['name = "Mia"','name is now Mia'],['score = 0','score starts at 0'],['score += 5','add 5 to score'],['f"Hi {name}"','Hi Mia']]],
ex:r`name = "Mia"
score = 0
score += 5
score = score * 2
print(f"{name} has {score} points")`,
w:`variable|a name for a value
=|gives a value a name
+=|adds to what a variable holds
f-string|text that can hold values in curly brackets
snake_case|small letters with underscores between words`,
d:`lives «=» 3|give the value a name
lives «-=» 1|take one life away
print(«f»"Lives: {lives}")|let the text hold a value
print(f"Lives: {«lives»}")|put the value inside the text`,
pr:[r`n = 2
n = n + 3
print(n)`,r`a = 1
b = a
a = 10
print(a, b)`,r`pet = "cat"
print("pet", pet, f"my {pet}")`],
k:[['Store your age in a variable called age (use 20), and print "Next year I will be 21" using it.','age = 20\n',r`age = 20
print(f"Next year I will be {age + 1}")`,'age *\\+ *1|1 *\\+ *age'],['Start with coins at 10. Add 15, then take away 4, each on its own line. Print "Coins: 21".','coins = 10\n',r`coins = 10
coins += 15
coins -= 4
print("Coins:", coins)`,'15[\\s\\S]*4']]},

{id:'py-3',lv:'P1',t:'Numbers and text',en:'Types and sums',can:'Do sums, and turn text into numbers and back.',
g:['Every value has a type',['Whole numbers are <b>int</b>, numbers with a point are <b>float</b>, text is <b>str</b>, and True and False are <b>bool</b>.','<code>/</code> always gives a float. <code>//</code> divides and drops the rest, and <code>%</code> gives only the rest.','<code>"5"</code> is text, not a number. Turn it into one with <code>int("5")</code>. <code>str(5)</code> goes the other way.'],[['You write','Result'],['7 / 2','3.5'],['7 // 2','3'],['7 % 2','1'],['2 ** 3','8'],['int("5") + 1','6'],['"5" + "1"','51']]],
ex:r`sweets = 17
people = 5
print("Each gets", sweets // people)
print("Left over:", sweets % people)
typed = "12"
print(int(typed) + 1)
print(type(typed))`,
w:`int|a whole number
float|a number with a decimal point
str|text
bool|True or False
//|divides and drops the rest
%|the rest after dividing
**|to the power of`,
d:`print(9 «//» 2)|whole division: 4
print(9 «%» 2)|only the rest: 1
n = «int»("42")|text into a whole number
print("I am " + «str»(20))|a number into text
print(3 «**» 2)|three squared`,
pr:[r`print(10 / 2)
print(10 // 3, 10 % 3)`,r`print("4" + "2")
print(4 + 2)`,r`print(2 + 3 * 4)
print((2 + 3) * 4)`],
k:[['A film lasts 135 minutes. Work out the hours and minutes from that number and print "2 h 15 min".','minutes = 135\n',r`minutes = 135
print(f"{minutes // 60} h {minutes % 60} min")`,'//[\\s\\S]*%|%[\\s\\S]*//|divmod'],['The price arrives as text. Add 5 to it and print "Total: 24.5".','price = "19.5"\n',r`price = "19.5"
print("Total:", float(price) + 5)`,'float']]},

{id:'py-4',lv:'P1',t:'Yes or no',en:'if, elif and else',can:'Make a script that decides.',
g:['The space at the start of a line matters',['<b>if</b> runs its lines only when something is true. The line ends with a colon, and the lines that belong to it are <b>indented</b> by four spaces.','<b>elif</b> asks another question when the first answer was no. <b>else</b> catches everything left.','Compare with <code>==</code>, not <code>=</code>. Join questions with <b>and</b>, <b>or</b> and <b>not</b>.'],[['You write','Meaning'],['a == b','is a the same as b?'],['a != b','are they different?'],['a &gt;= b','is a at least b?'],['x and y','both'],['not x','the opposite'],['0 &lt; n &lt; 10','n is between 0 and 10']]],
ex:r`temp = 4
if temp < 0:
    print("Ice on the road")
elif temp < 10:
    print("Take a coat")
else:
    print("T-shirt weather")
print("Have a good day")`,
w:`if|runs its lines only when something is true
elif|another question, asked if the ones before were false
else|what happens when nothing before was true
indentation|the spaces that show what belongs together
condition|something that is True or False
==|asks whether two values are the same`,
d:`if age >= 18«:»|end the question
if answer «==» "yes": print("Good")|ask if they are the same
«else»: print("Something else")|everything left
if is_open «and» money > 0: print("Buy")|both have to be true
if «not» ready: print("Wait")|the opposite`,
pr:[r`n = 7
if n > 5:
    print("big")
print("end")`,r`x = 3
if x == 1:
    print("one")
elif x > 2:
    print("more")
elif x == 3:
    print("three")`,r`print(5 > 3, 5 == 3)
print(5 > 3 and 5 == 3)
print(not True)`],
k:[['Print "even" if n is even, and "odd" if it isn\'t. Use n = 9.','n = 9\n',r`n = 9
if n % 2 == 0:
    print("even")
else:
    print("odd")`,'%'],['A ticket costs 5 under 12 years, 8 from 65 up, and 10 for everybody else. Print the price for age = 70.','age = 70\n',r`age = 70
if age < 12:
    print(5)
elif age >= 65:
    print(8)
else:
    print(10)`,'if[\\s\\S]*(elif|else)']]},

{id:'py-5',lv:'P1',t:'Again and again',en:'for and while',can:'Repeat things without typing them twice.',
g:['for goes through things, while waits',['<b>for</b> takes each thing in turn: <code>for n in range(5):</code>. <b>range(5)</b> is 0, 1, 2, 3, 4. It stops before the 5.','<code>range(1, 6)</code> starts at 1. <code>range(0, 10, 2)</code> goes up in twos.','<b>while</b> repeats as long as something is true. Something inside has to change, or it never ends.','<b>break</b> leaves the loop, and <b>continue</b> jumps to the next round.'],[['You write','It goes through'],['range(3)','0 1 2'],['range(1, 4)','1 2 3'],['range(10, 0, -5)','10 5'],['"abc"','a b c']]],
ex:r`for n in range(1, 4):
    print(n, "times 7 is", n * 7)

energy = 3
while energy > 0:
    print("Jump!", energy)
    energy -= 1
print("Tired")`,
w:`loop|lines that run again and again
for|does something for each thing in turn
while|repeats as long as something is true
range()|a row of whole numbers that stops before the end
break|leaves the loop at once
continue|goes straight to the next round`,
d:`«for» i in range(3): print(i)|once for each number
for i in «range»(3): print(i)|0, 1, 2
for i in range(1, «6»): print(i)|print 1 to 5
«while» lives > 0: lives -= 1|as long as this is true
if found: «break»|leave the loop`,
pr:[r`for i in range(3):
    print(i)`,r`total = 0
for n in range(1, 5):
    total += n
print(total)`,r`for n in range(6):
    if n == 2:
        continue
    if n == 4:
        break
    print(n)`],
k:[['Count down from 5 to 1, one per line, then print "Go!".','',r`for n in range(5, 0, -1):
    print(n)
print("Go!")`,'for|while'],['Start at 1 and keep doubling while the number is below 100. Print every number on the way, one per line (1, 2, 4 and so on).','n = 1\n',r`n = 1
while n < 100:
    print(n)
    n *= 2`,'while']]},

{id:'py-6',lv:'P1',t:'Lots of things',en:'Lists',can:'Keep many values together and work through them.',
g:['A list is values in order',['Square brackets make a <b>list</b>. The first item is number <b>0</b>, and <code>-1</code> is the last.','<code>append()</code> adds to the end, <code>remove()</code> takes a value out, and <code>in</code> asks whether something is there.','<code>len()</code>, <code>sum()</code>, <code>min()</code> and <code>max()</code> work on a whole list. <code>enumerate()</code> gives the position as well.'],[['You write','Result'],['pets = ["cat", "dog"]','a list of two'],['pets[0]','cat'],['pets[-1]','dog'],['pets.append("owl")','adds owl at the end'],['"cat" in pets','True'],['len(pets)','3']]],
ex:r`scores = [12, 40, 7]
scores.append(31)
print("Best:", max(scores))
print("Average:", sum(scores) / len(scores))
for place, score in enumerate(scores, 1):
    print(f"{place}. {score}")`,
w:`list|values in order, in square brackets
index|an item's position, counted from 0
append()|adds one item to the end
len()|how many there are
in|asks whether something is in there
enumerate()|gives each item together with its number`,
d:`print(pets[«0»])|the first one
print(pets[«-1»])|the last one
pets.«append»("owl")|add to the end
print(«len»(pets))|how many?
if "cat" «in» pets: print("Meow")|is it there?`,
pr:[r`l = ["a", "b", "c"]
print(l[1], l[-1], len(l))`,r`l = [3, 1, 2]
l.sort()
l.append(0)
print(l)`,r`for i, x in enumerate(["tea", "milk"]):
    print(i, x)`],
k:[['Print only the names that are longer than three letters, one per line.','names = ["Al", "Maria", "Tom", "Sophie"]\n',r`names = ["Al", "Maria", "Tom", "Sophie"]
for name in names:
    if len(name) > 3:
        print(name)`,'len'],['Make an empty list, fill it with the squares of 1 to 5 in a loop, and print the list.','squares = []\n',r`squares = []
for n in range(1, 6):
    squares.append(n * n)
print(squares)`,'append|for']]},

{id:'py-7',lv:'P2',t:'Your own commands',en:'Functions',can:'Give a piece of code a name and use it again.',
g:['Values go in, an answer comes out',['<b>def</b> makes a function. The names in brackets are its <b>parameters</b>. <b>return</b> hands back the answer and ends the function.','A function without return gives back <b>None</b>, which means nothing.','Give a parameter a default with <code>=</code>, and the caller can leave it out. Callers can also use the names: <code>greet(name="Jo")</code>.','Text in triple quotes at the top says what the function is for.'],[['You write','Meaning'],['def add(a, b):','a function with two values'],['    return a + b','hand back the answer'],['add(2, 3)','call it: 5'],['def hi(name="you"):','a default value'],['lambda x: x * 2','a tiny function with no name']]],
ex:r`def greet(name, loud=False):
    """A greeting for one person."""
    text = f"Hello, {name}"
    if loud:
        return text.upper() + "!"
    return text

print(greet("Mia"))
print(greet("Mia", loud=True))`,
w:`def|makes a function
parameter|a name for a value that goes into a function
return|hands back the answer and ends the function
None|no value at all
default|the value used when the caller leaves one out
docstring|text at the top of a function that says what it's for`,
d:`«def» triple(x): return x * 3|make a function
def half(x): «return» x / 2|hand back the answer
def hi(name«="you"»): print("Hi", name)|you, in double quotes, if nobody gives a name
print(«triple»(4))|use triple`,
pr:[r`def f(x):
    return x + 10

print(f(5))
print(f(f(1)))`,r`def say(t):
    print(t)

x = say("ho")
print(x)`,r`def area(w, h=2):
    return w * h

print(area(3), area(3, 3), area(h=5, w=1))`],
k:[['Write a function is_even that gives back True or False. Print is_even(4) and is_even(7), each on its own line.','def is_even(n):\n    ',r`def is_even(n):
    return n % 2 == 0

print(is_even(4))
print(is_even(7))`,'def +is_even[\\s\\S]*return'],['Write a function that turns Celsius into Fahrenheit (times 9, divided by 5, plus 32). Print it for 0, 20 and 100, one per line.','',r`def fahrenheit(c):
    return c * 9 / 5 + 32

for c in [0, 20, 100]:
    print(fahrenheit(c))`,'def ']]},

{id:'py-8',lv:'P2',t:'Look it up',en:'Dictionaries',can:'Find values by name instead of by position.',
g:['A dictionary joins keys to values',['Curly brackets hold pairs: <code>{"name": "Tib", "age": 4}</code>. Look a value up by its <b>key</b>: <code>cat["name"]</code>.','A key that isn\'t there is a <b>KeyError</b>. <code>cat.get("colour", "unknown")</code> gives something else instead.','<code>.items()</code> goes through keys and values together.','A list of dictionaries is how most real data looks.'],[['You write','Result'],['cat = {"name": "Tib"}','a dictionary'],['cat["name"]','Tib'],['cat["age"] = 4','adds or changes a pair'],['"age" in cat','True'],['cat.get("owner", "nobody")','nobody'],['for k, v in cat.items():','every pair']]],
ex:r`prices = {"tea": 2, "cake": 4}
prices["juice"] = 3
for thing, price in prices.items():
    print(f"{thing}: £{price}")

counts = {}
for letter in "banana":
    counts[letter] = counts.get(letter, 0) + 1
print(counts)`,
w:`dictionary|pairs of keys and values in curly brackets
key|the name you look a value up by
value|what belongs to a key
get()|looks up a key, with a spare answer if it isn't there
items()|all the pairs, for a loop
KeyError|what you get for a key that isn't there`,
d:`print(cat[«"name"»])|look up name, in double quotes
cat["age"] «=» 5|set the age
print(cat.«get»("owner", "nobody"))|look up, with a spare answer
for k, v in cat.«items»(): print(k, v)|keys and values together
if "age" «in» cat: print("has an age")|is the key there?`,
pr:[r`d = {"x": 2, "y": 5}
d["x"] = 10
print(d["x"] + d["y"], len(d))`,r`d = {"a": 1}
print(d.get("b"), d.get("b", 0), "a" in d)`,r`people = [{"n": "Jo", "age": 30}, {"n": "Al", "age": 25}]
for p in people:
    print(p["n"], p["age"] + 1)`],
k:[['Print the name of everything that costs more than 10, one per line.','things = [\n    {"name": "pen", "price": 2},\n    {"name": "lamp", "price": 25},\n    {"name": "book", "price": 14},\n]\n',r`things = [
    {"name": "pen", "price": 2},
    {"name": "lamp", "price": 25},
    {"name": "book", "price": 14},
]
for thing in things:
    if thing["price"] > 10:
        print(thing["name"])`,'price'],['Count how often each word comes up and print the dictionary.','words = "tea milk tea tea milk cake".split()\n',r`words = "tea milk tea tea milk cake".split()
counts = {}
for word in words:
    counts[word] = counts.get(word, 0) + 1
print(counts)`,'for|Counter']]},

{id:'py-9',lv:'P2',t:'Working with text',en:'Slices, split, join and tidy numbers',can:'Cut text up, put it back together and make neat columns.',
g:['Text is a row of letters',['A <b>slice</b> takes a piece: <code>word[1:4]</code> starts at 1 and stops before 4. Leave a side out to go to the end. <code>[::-1]</code> is backwards. Lists work the same way.','Text never changes. <code>.upper()</code>, <code>.replace()</code> and <code>.strip()</code> give you a <b>new</b> text, so keep the answer.','After a colon, an f-string can say how a value should look: <code>{x:.2f}</code> is two decimals, <code>{x:>8}</code> is eight wide and on the right.'],[['You write','Result'],['"python"[0:2]','py'],['"python"[-3:]','hon'],['"a,b".split(",")','["a", "b"]'],['"-".join(["a", "b"])','a-b'],['"  hi ".strip()','hi'],['f"{3.14159:.2f}"','3.14'],['f"{1234567:,}"','1,234,567']]],
ex:r`line = "  Mia Scott, 31, Glasgow "
name, age, city = line.strip().split(", ")
print(name.upper(), "lives in", city)
print(name[0] + name.split()[1][0])

for item, price in [("tea", 2.5), ("cake", 13.75)]:
    print(f"{item:<8}{price:>8.2f}")`,
w:`slice|a piece of text or of a list
split()|cuts text into a list
join()|puts a list of texts together
strip()|takes the spaces off both ends
replace()|swaps one piece of text for another
:.2f|shows two decimal places`,
d:`print(word[:«3»])|the first three letters
print(word[«::-1»])|backwards
parts = line.«split»(",")|cut at the commas
print(" ".«join»(words))|put together with spaces
print(f"{price:«.2f»}")|two decimals`,
pr:[r`w = "thistle"
print(w[0:4], w[-2:], w[2])`,r`s = "tea"
s.upper()
print(s)
print(s.upper())`,r`print("-".join(["a", "b", "c"]))
print("x,y,z".split(","))
print(f"{2/3:.3f}|{5:>4}|")`],
k:[['Write a function is_palindrome that says whether a word is the same backwards, whatever the capitals. Print it for "Anna" and "Otter", one per line.','def is_palindrome(word):\n    ',r`def is_palindrome(word):
    word = word.lower()
    return word == word[::-1]

print(is_palindrome("Anna"))
print(is_palindrome("Otter"))`,'def'],['Turn "the quick brown fox" into "The Quick Brown Fox" by cutting it up, changing each word, and joining it again. Don\'t use title().','text = "the quick brown fox"\n',r`text = "the quick brown fox"
words = []
for word in text.split():
    words.append(word.capitalize())
print(" ".join(words))`,'^(?![\\s\\S]*\\.title)[\\s\\S]*join']]},

{id:'py-10',lv:'P2',t:'Lists in one line',en:'Comprehensions and sorting',can:'Pick, change and sort without a long loop.',
g:['Say what you want in the list',['A <b>comprehension</b> builds a list: <code>[n * 2 for n in nums]</code>. Add <code>if</code> to pick: <code>[n for n in nums if n > 5]</code>.','It works for dictionaries too: <code>{w: len(w) for w in words}</code>.','<b>sorted()</b> gives a new sorted list. <b>key</b> says what to sort by, often with a small <b>lambda</b>. <code>reverse=True</code> turns it round.','If a comprehension is hard to read, write the loop.'],[['You write','Result'],['[n * n for n in range(4)]','[0, 1, 4, 9]'],['[w for w in words if "a" in w]','only words with an a'],['sorted([3, 1, 2])','[1, 2, 3]'],['sorted(words, key=len)','shortest first'],['sorted(d, key=lambda x: x["age"])','by age'],['any(n &lt; 0 for n in nums)','is one below zero?']]],
ex:r`players = [
    {"name": "Mia", "score": 40},
    {"name": "Tom", "score": 15},
    {"name": "Ali", "score": 72},
]
best = sorted(players, key=lambda p: p["score"], reverse=True)
print([p["name"] for p in best])
print("Passed:", len([p for p in players if p["score"] >= 30]))`,
w:`comprehension|builds a list in one line
sorted()|a new list in order
key|says what to sort by
lambda|a tiny function without a name
any()|is at least one true?
all()|are they all true?`,
d:`double = [n * 2 «for» n in nums]|for each number
big = [n for n in nums «if» n > 9]|only the big ones
print(«sorted»(nums))|a new list, in order
print(sorted(words, «key»=len))|sort by length
by_age = sorted(people, key=«lambda» p: p["age"])|a tiny function`,
pr:[r`print([x + 1 for x in [1, 2, 3]])`,r`print([n for n in range(10) if n % 3 == 0])`,r`w = ["pear", "fig", "apple"]
print(sorted(w))
print(sorted(w, key=len))
print(w)`],
k:[['From nums, keep the numbers above 7, double them, and print the list.','nums = [3, 12, 8, 21]\n',r`nums = [3, 12, 8, 21]
print([n * 2 for n in nums if n > 7])`,'for'],['Print the names from oldest to youngest, joined with ", ".','people = [\n    {"name": "Jo", "age": 31},\n    {"name": "Sam", "age": 54},\n    {"name": "Kit", "age": 19},\n]\n',r`people = [
    {"name": "Jo", "age": 31},
    {"name": "Sam", "age": 54},
    {"name": "Kit", "age": 19},
]
oldest_first = sorted(people, key=lambda p: p["age"], reverse=True)
print(", ".join(p["name"] for p in oldest_first))`,'sort']]},

{id:'py-11',lv:'P2',t:'When it goes wrong',en:'Errors',can:'Read an error and keep your script going.',
g:['Read the last line first',['The last line of an error names the problem, and the line above shows where. Most errors are a missing colon or bracket, a wrong name, or the wrong type.','<b>try</b> runs something risky. If it fails, <b>except</b> takes over and the script carries on. Name the error you expect, so that other mistakes still show.','<b>raise</b> makes your own error when somebody gives you nonsense.','<b>finally</b> runs either way.'],[['Error','What it usually means'],['SyntaxError','a colon, quote or bracket is missing'],['NameError','a name is misspelt or not made yet'],['TypeError','the wrong kind of value'],['ValueError','the right kind, but it makes no sense'],['IndexError','the list isn\'t that long'],['KeyError','the dictionary has no such key']]],
ex:r`def share(sweets, people):
    if people == 0:
        raise ValueError("nobody to share with")
    return sweets / people

print(share(12, 4))
try:
    print(share(12, 0))
except ValueError as problem:
    print("Problem:", problem)
print("Still running")`,
w:`exception|an error while the script runs
try|runs something that might fail
except|what to do if it failed
raise|makes an error yourself
finally|runs whether it failed or not
TypeError|the wrong kind of value`,
d:`«try»: n = int(text)|it might fail
«except» ValueError: n = 0|if it isn't a number
except ValueError «as» e: print(e)|keep the error under a name
«raise» ValueError("too small")|make your own error`,
pr:[r`try:
    print(int("7") + 1)
    print(int("seven"))
    print("end")
except ValueError:
    print("not a number")`,r`try:
    print("a")
except ValueError:
    print("b")
finally:
    print("c")`,r`def first(items):
    try:
        return items[0]
    except IndexError:
        return "empty"

print(first([5, 6]), first([]))`],
k:[['Write to_number(text): it gives back the whole number, or 0 if the text isn\'t one. Print it for "12" and "twelve", one per line.','def to_number(text):\n    ',r`def to_number(text):
    try:
        return int(text)
    except ValueError:
        return 0

print(to_number("12"))
print(to_number("twelve"))`,'except'],['This script has four mistakes. Fix it so that it prints "Total: 30".','prices = [10, 20\ntotal = 0\nfor price in prices\n    total += prize\nprint("Total: " + total)',r`prices = [10, 20]
total = 0
for price in prices:
    total += price
print("Total: " + str(total))`,'for']]},

{id:'py-12',lv:'P2',t:'Saving things',en:'Files and JSON',can:'Write to a file, read it back, and save lists and dictionaries.',
g:['with opens a file and closes it again',['<code>open("notes.txt", "w")</code> opens a file to write. <b>"w"</b> starts from empty, <b>"a"</b> adds to the end, and <b>"r"</b> reads, which is what you get if you say nothing.','Use <b>with</b>, and Python closes the file for you. Loop over a file to get its lines. Each one ends in <code>\\n</code>, so strip it.','<b>JSON</b> is text that can hold lists and dictionaries. <code>json.dumps</code> turns data into text, and <code>json.loads</code> turns it back.','In this app the files vanish when the script ends. On your computer they stay.'],[['You write','Meaning'],['with open("a.txt", "w") as f:','open to write'],['f.write("hi\\n")','write one line'],['with open("a.txt") as f:','open to read'],['f.read()','everything as one text'],['for line in f:','line by line'],['json.dumps(data)','data to text'],['json.loads(text)','text to data']]],
ex:r`import json

with open("shopping.txt", "w") as f:
    f.write("milk\n")
    f.write("bread\n")

with open("shopping.txt") as f:
    for line in f:
        print("-", line.strip())

game = {"player": "Mia", "level": 4, "items": ["rope", "lamp"]}
text = json.dumps(game)
print(text)
print(json.loads(text)["items"][1])`,
w:`open()|opens a file
with|closes the file for you afterwards
"w"|write, starting from empty
"a"|add to the end
\\n|the end of a line
JSON|text that holds lists and dictionaries
import|brings in code from somewhere else`,
d:`with open("log.txt", «"a"») as f: f.write("x")|add to the end
«with» open("log.txt") as f: text = f.read()|close it for me
print(line.«strip»())|without the end of the line
«import» json|bring in the json tools
text = json.«dumps»(data)|data into text`,
pr:[r`with open("a.txt", "w") as f:
    f.write("one\n")
with open("a.txt", "w") as f:
    f.write("two\n")
with open("a.txt") as f:
    print(f.read().strip())`,r`with open("n.txt", "w") as f:
    f.write("3\n4\n5\n")
total = 0
with open("n.txt") as f:
    for line in f:
        total += int(line)
print(total)`,r`import json
d = json.loads('{"on": true, "n": [1, 2]}')
print(d["on"], d["n"][-1])`],
k:[['Write the numbers 1 to 3 into numbers.txt, one per line. Then open it again with "a" and add 4. Read the file and print how many lines it has.','',r`with open("numbers.txt", "w") as f:
    for n in range(1, 4):
        f.write(f"{n}\n")
with open("numbers.txt", "a") as f:
    f.write("4\n")
with open("numbers.txt") as f:
    print(len(f.readlines()))`,'open[\\s\\S]*open'],['Write load_score(name): it reads the JSON in that file and gives back its "score", or 0 if there is no such file (FileNotFoundError). Save {"score": 50} in game.json, then print load_score("game.json") and load_score("nothing.json"), one per line.','import json\n\ndef load_score(name):\n    ',r`import json

def load_score(name):
    try:
        with open(name) as f:
            return json.load(f)["score"]
    except FileNotFoundError:
        return 0

with open("game.json", "w") as f:
    json.dump({"score": 50}, f)
print(load_score("game.json"))
print(load_score("nothing.json"))`,'except +FileNotFoundError']]},

{id:'py-13',lv:'P3',t:'Fixed groups, and no doubles',en:'Tuples and sets',can:'Choose the right box for your values.',
g:['Four boxes, four jobs',['A <b>tuple</b> is like a list that can\'t change: <code>(3, 5)</code>. It suits things that belong together, like a position.','<b>Unpacking</b> gives the parts names: <code>x, y = point</code>. A function can return several values this way.','A <b>set</b> holds each thing once and has no order: <code>{1, 2}</code>. It is fast at answering <code>in</code>. An empty one is <code>set()</code>.','Sets can be combined: <code>&</code> is in both, <code>|</code> is in either, <code>-</code> is in the first only.'],[['Box','Use it for'],['list [ ]','things in order that may change'],['tuple ( )','a few parts that belong together'],['dict { : }','looking things up by name'],['set { }','each thing once']]],
ex:r`def lowest_and_highest(nums):
    return min(nums), max(nums)

low, high = lowest_and_highest([8, 3, 12])
print(low, high)

mine = {"tea", "cake", "jam"}
yours = {"jam", "tea", "soup"}
print("Both:", sorted(mine & yours))
print("Only mine:", mine - yours)
print("Different letters in banana:", len(set("banana")))`,
w:`tuple|a fixed group of values
unpacking|giving each part its own name
set|holds each thing only once
&|what is in both sets
immutable|can't be changed`,
d:`point = «(»3, 5)|start a tuple
x«,» y = point|one name for each part
unique = «set»([1, 1, 2])|each thing once
both = a «&» b|what is in both`,
pr:[r`a, b = 1, 2
a, b = b, a
print(a, b)`,r`print(len({1, 2, 2, 3, 3, 3}))
print(2 in {1, 2})`,r`first, *rest = [1, 2, 3, 4]
print(first, rest)`],
k:[['Print how many different words there are in the text, whatever the capitals.','text = "The cat saw the dog and the dog saw the cat"\n',r`text = "The cat saw the dog and the dog saw the cat"
print(len(set(text.lower().split())))`,'set|\\{'],['Write split_name(full) that returns the first and the last name as two values. Use it on "Ada Lovelace", and print "Lovelace, Ada".','def split_name(full):\n    ',r`def split_name(full):
    first, last = full.split()
    return first, last

first, last = split_name("Ada Lovelace")
print(f"{last}, {first}")`,'def[\\s\\S]*return']]},

{id:'py-14',lv:'P3',t:'Your own kind of thing',en:'Classes',can:'Describe a kind of thing and what it can do.',
g:['A class is a plan for making things',['<b>class</b> makes a plan. <b>__init__</b> runs when you make one and sets up its values.','<b>self</b> is the thing itself. Every function in a class has it first, and Python fills it in for you.','<b>__str__</b> says how it looks when you print it.','Use a dictionary for plain data. Use a class when the data and its actions belong together.'],[['You write','Meaning'],['class Cat:','a plan'],['def __init__(self, name):','runs when one is made'],['self.name = name','remember the name'],['tib = Cat("Tib")','make one'],['tib.name','Tib'],['tib.speak()','use something it can do']]],
ex:r`class Player:
    def __init__(self, name):
        self.name = name
        self.score = 0

    def win(self, points):
        self.score += points

    def __str__(self):
        return f"{self.name} has {self.score} points"

mia = Player("Mia")
mia.win(10)
mia.win(5)
print(mia)
print(Player("Tom"))`,
w:`class|a plan for making things of one kind
object|one thing made from a class
__init__|runs when an object is made
self|the object itself
method|a function that belongs to a class
attribute|a value that belongs to an object`,
d:`«class» Dog: pass|a plan for dogs
def __init__(«self», name): self.name = name|the object itself
«self».name = name|remember it in this object
rex = «Dog»("Rex")|make a dog
def «__str__»(self): return self.name|how it looks when printed`,
pr:[r`class Box:
    def __init__(self, w):
        self.w = w

    def double(self):
        self.w *= 2

b = Box(4)
b.double()
b.double()
print(b.w)`,r`class Cat:
    def __init__(self, name):
        self.name = name

a = Cat("Tib")
b = Cat("Mog")
b.name = "Zed"
print(a.name, b.name)`,r`class C:
    def __init__(self):
        self.n = 0

    def up(self):
        self.n += 1
        return self.n

c = C()
c.up()
print(c.up() + c.up())`],
k:[['Write a class Account with an owner and a balance that starts at 0, pay_in(n), and take_out(n) that raises ValueError("not enough money") if there isn\'t enough. Pay 50 in, take 20 out, print the balance, then try to take 100 and print the error.','class Account:\n    def __init__(self, owner):\n        ',r`class Account:
    def __init__(self, owner):
        self.owner = owner
        self.balance = 0

    def pay_in(self, n):
        self.balance += n

    def take_out(self, n):
        if n > self.balance:
            raise ValueError("not enough money")
        self.balance -= n

account = Account("Mia")
account.pay_in(50)
account.take_out(20)
print(account.balance)
try:
    account.take_out(100)
except ValueError as e:
    print(e)`,'class +Account[\\s\\S]*raise'],['Write a class Counter with add(word) and top(), which gives back the word added most often. Add tea, milk, tea, and print top().','class Counter:\n    ',r`class Counter:
    def __init__(self):
        self.counts = {}

    def add(self, word):
        self.counts[word] = self.counts.get(word, 0) + 1

    def top(self):
        return max(self.counts, key=self.counts.get)

counter = Counter()
for word in ["tea", "milk", "tea"]:
    counter.add(word)
print(counter.top())`,'class +Counter']]},

{id:'py-15',lv:'P3',t:'Building on a class',en:'Inheritance',can:'Make a new kind of thing from one you have.',
g:['A dog is an animal, with extras',['<code>class Dog(Animal):</code> starts with everything Animal has. That is <b>inheritance</b>.','Write a method again to change it. <b>super()</b> reaches the one you replaced, which you usually need in __init__.','Code that works with an Animal works with a Dog as well, and each one answers in its own way.','Only do this when "a Dog <b>is an</b> Animal" makes sense. A car <b>has an</b> engine, so give it one as a value instead.'],[['You write','Meaning'],['class Dog(Animal):','build on Animal'],['super().__init__(name)','do what Animal does first'],['def speak(self):','replace a method'],['isinstance(rex, Animal)','True for a Dog too'],['class TooCold(Exception):','an error of your own']]],
ex:r`class Shape:
    def __init__(self, name):
        self.name = name

    def area(self):
        return 0

    def __str__(self):
        return f"{self.name} with area {self.area()}"

class Square(Shape):
    def __init__(self, side):
        super().__init__("Square")
        self.side = side

    def area(self):
        return self.side ** 2

class Rectangle(Shape):
    def __init__(self, w, h):
        super().__init__("Rectangle")
        self.w, self.h = w, h

    def area(self):
        return self.w * self.h

for shape in [Square(3), Rectangle(2, 5), Shape("Nothing")]:
    print(shape)`,
w:`inheritance|building a class on another one
super()|reaches the class you built on
override|to write a method again in the new class
subclass|a class built on another
isinstance()|asks whether an object is of some class`,
d:`class Dog(«Animal»): pass|build on Animal
«super»().__init__(name)|what Animal does first
print(«isinstance»(rex, Animal))|is rex an Animal?
class TooCold(«Exception»): pass|an error of your own`,
pr:[r`class A:
    def hi(self):
        return "A"

class B(A):
    pass

class C(A):
    def hi(self):
        return "C"

print(A().hi(), B().hi(), C().hi())`,r`class A:
    def __init__(self):
        self.x = 1

class B(A):
    def __init__(self):
        super().__init__()
        self.x += 1

print(B().x)`,r`class Cold(Exception):
    pass

try:
    raise Cold("minus 5")
except Cold as e:
    print("Brr,", e)`],
k:[['You have Animal. Write Dog and Cat, whose speak() gives back "Woof" and "Meow". Then loop over Dog("Bo") and Cat("Tib") and print "Bo says Woof" and "Tib says Meow".','class Animal:\n    def __init__(self, name):\n        self.name = name\n\n    def speak(self):\n        return "..."\n\n',r`class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        return "..."

class Dog(Animal):
    def speak(self):
        return "Woof"

class Cat(Animal):
    def speak(self):
        return "Meow"

for pet in [Dog("Bo"), Cat("Tib")]:
    print(f"{pet.name} says {pet.speak()}")`,'\\(Animal\\)'],['Build SavingsAccount on Account. It also takes a rate, and add_interest() puts balance * rate on top. Make one with 200 and a rate of 0.1, add interest once, and print the balance.','class Account:\n    def __init__(self, balance):\n        self.balance = balance\n\n',r`class Account:
    def __init__(self, balance):
        self.balance = balance

class SavingsAccount(Account):
    def __init__(self, balance, rate):
        super().__init__(balance)
        self.rate = rate

    def add_interest(self):
        self.balance += self.balance * self.rate

savings = SavingsAccount(200, 0.1)
savings.add_interest()
print(savings.balance)`,'\\(Account\\)']]},

{id:'py-16',lv:'P3',t:'Code from elsewhere',en:'Modules, math and random',can:'Use what comes with Python, and arrange your own program.',
g:['import brings code in',['<code>import math</code> makes <code>math.sqrt()</code> available. <code>from math import sqrt</code> brings in one name.','A lot comes with Python: <b>math</b>, <b>random</b>, <b>json</b>, <b>datetime</b>, <b>pathlib</b>. More is at pypi.org, and <code>pip install</code> fetches it on your computer. Check the name carefully, because anyone can put things there.','Any .py file of your own is a module too. <code>if __name__ == "__main__":</code> holds the lines that run only when you start that file yourself.','<code>random.seed(1)</code> makes random the same every time, which helps when you hunt a mistake.'],[['You write','Result'],['math.sqrt(16)','4.0'],['math.pi','3.14159…'],['math.ceil(2.1)','3'],['random.randint(1, 6)','a dice roll'],['random.choice(names)','one of them'],['random.shuffle(cards)','mixes the list itself']]],
ex:r`import math
import random

print("A round table 2 m across has", round(math.pi * 1 ** 2, 2), "square metres")

def roll(times):
    return [random.randint(1, 6) for _ in range(times)]

if __name__ == "__main__":
    dice = roll(5)
    print(dice, "adds up to", sum(dice))`,
w:`module|a file of Python that others can use
import|brings a module in
from … import|brings in just some names
standard library|everything that comes with Python
pip|fetches packages from pypi.org
seed|makes random numbers the same every time`,
d:`«import» math|bring in the whole module
«from» math import sqrt|bring in one name
n = random.«randint»(1, 6)|a whole number from 1 to 6
if «__name__» == "__main__": main()|only if this file was started`,
pr:[r`import math
print(math.floor(3.9), math.ceil(3.1))`,r`from math import sqrt
print(sqrt(25) + 1)`,r`import random
n = random.randint(1, 6)
print(1 <= n <= 6, n == 7)`],
k:[['Write distance(a, b) for two points given as tuples: the square root of (the difference in x squared plus the difference in y squared). Print distance((0, 0), (3, 4)).','import math\n\ndef distance(a, b):\n    ',r`import math

def distance(a, b):
    return math.sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2)

print(distance((0, 0), (3, 4)))`,'math\\.|sqrt'],['Roll two dice 1000 times and count the totals in a dictionary. Print the smallest total, the biggest total, and whether all the counts add up to 1000, like this: 2 12 True.','import random\n',r`import random

counts = {}
for _ in range(1000):
    total = random.randint(1, 6) + random.randint(1, 6)
    counts[total] = counts.get(total, 0) + 1
print(min(counts), max(counts), sum(counts.values()) == 1000)`,'random\\.']]},

{id:'py-17',lv:'P3',t:'One at a time',en:'Generators',can:'Handle huge or endless rows of values.',
g:['yield hands over one value and waits',['A function with <b>yield</b> is a <b>generator</b>. It hands over a value, stops there, and carries on when the next one is wanted.','Nothing is worked out before it is needed, so it can be endless and still use no memory.','<code>next()</code> asks for one value. A for loop asks until there are no more.','Round brackets make one in a line: <code>sum(n * n for n in range(1000))</code>.','You can go through a generator only once.'],[['You write','Meaning'],['yield x','hand over x and wait'],['next(gen)','ask for one value'],['for x in gen:','ask for all of them'],['(x * 2 for x in nums)','a generator in one line'],['list(gen)','collect everything']]],
ex:r`def evens():
    n = 0
    while True:
        yield n
        n += 2

for n in evens():
    if n > 8:
        break
    print(n)

def long_words(text):
    for word in text.split():
        if len(word) > 4:
            yield word.strip(".,")

print(list(long_words("The purple thistle stood alone, near the water.")))`,
w:`generator|a function that hands over values one at a time
yield|hands over a value and waits
next()|asks for the next value
lazy|worked out only when it is needed
StopIteration|the sign that there is nothing left`,
d:`«yield» n|hand over n and wait
first = «next»(numbers)|ask for one
total = sum(n * n «for» n in nums)|a generator in one line
everything = «list»(numbers)|collect them all`,
pr:[r`def g():
    yield 1
    yield 2

print(list(g()))`,r`def count():
    n = 0
    while True:
        n += 1
        yield n

c = count()
next(c)
print(next(c), next(c))`,r`squares = (n * n for n in range(4))
print(sum(squares))
print(sum(squares))`],
k:[['Write a generator countdown(n) that goes from n down to 1. Print list(countdown(4)).','def countdown(n):\n    ',r`def countdown(n):
    while n > 0:
        yield n
        n -= 1

print(list(countdown(4)))`,'yield'],['Write an endless generator for the Fibonacci numbers: 1, 1, 2, 3, 5, each one the sum of the two before. Print the first one above 1000.','def fibonacci():\n    ',r`def fibonacci():
    a, b = 1, 1
    while True:
        yield a
        a, b = b, a + b

for n in fibonacci():
    if n > 1000:
        print(n)
        break`,'yield']]},

{id:'py-18',lv:'P3',t:'A program of your own',en:'A small project',can:'Plan a program, write it in pieces and check that it works.',
g:['Small pieces that you can check',['Write down what the program should do first, in plain sentences. Each sentence is often one function or method.','Get the smallest version working, then add one thing at a time and run it after every change.','<b>assert</b> checks something that has to be true, and stops with an error if it isn\'t. A few of them after your functions are your first <b>tests</b>.','Look at your own code again the next day. Better names are the cheapest improvement there is.'],[['Step','For a shopping list'],['What should it do?','add things, tick them off, show what is left'],['What does it remember?','a list of items, each with a name and "done"'],['Smallest version','add and show'],['Then','tick off, save, load'],['Check','assert len(shop.left()) == 1']]],
ex:r`class Shopping:
    def __init__(self):
        self.items = []

    def add(self, name):
        self.items.append({"name": name, "done": False})

    def tick(self, name):
        for item in self.items:
            if item["name"] == name:
                item["done"] = True
                return True
        return False

    def left(self):
        return [item["name"] for item in self.items if not item["done"]]

shop = Shopping()
shop.add("milk")
shop.add("bread")
assert shop.tick("milk")
assert not shop.tick("gold")
assert shop.left() == ["bread"]
print("All checks passed. Still to buy:", ", ".join(shop.left()))`,
w:`assert|stops the program if something isn't true
test|code that checks other code
bug|a mistake in a program
refactor|to tidy code up without changing what it does
version|one state of a program, such as 1.0`,
d:`«assert» add(2, 3) == 5|check that this is true
assert add(2, 3) «==» 5|compare the answer
assert «not» is_even(7)|this should be false
assert total > 0«,» "nothing to pay"|then say what went wrong`,
pr:[r`def double(x):
    return x * 2

assert double(4) == 8
print("fine")`,r`try:
    assert 1 > 2, "maths is broken"
except AssertionError as e:
    print(e)`,r`def middle(nums):
    return sorted(nums)[len(nums) // 2]

print(middle([9, 1, 5]))`],
k:[['Make a to-do list class with add(text), done(number) and show(). show prints each one like "[ ] 1. milk" or "[x] 2. bread". Add milk and bread, mark 2 as done, and show the list.','class Todo:\n    ',r`class Todo:
    def __init__(self):
        self.items = []

    def add(self, text):
        self.items.append([text, False])

    def done(self, number):
        self.items[number - 1][1] = True

    def show(self):
        for i, (text, is_done) in enumerate(self.items, 1):
            print(f"[{'x' if is_done else ' '}] {i}. {text}")

todo = Todo()
todo.add("milk")
todo.add("bread")
todo.done(2)
todo.show()`,'class +Todo'],['Final project: a quiz. quiz(questions, answers) goes through both lists together, and prints "Right" or "Wrong, it is …" for each. It gives back the number that were right, whatever the capitals. Then print "Score: 2 of 3".','questions = [\n    {"q": "Capital of France?", "a": "Paris"},\n    {"q": "7 times 8?", "a": "56"},\n    {"q": "Scotland\'s flower?", "a": "Thistle"},\n]\nanswers = ["paris", "54", "THISTLE"]\n\ndef quiz(questions, answers):\n    ',r`questions = [
    {"q": "Capital of France?", "a": "Paris"},
    {"q": "7 times 8?", "a": "56"},
    {"q": "Scotland's flower?", "a": "Thistle"},
]
answers = ["paris", "54", "THISTLE"]

def quiz(questions, answers):
    right = 0
    for question, answer in zip(questions, answers):
        if answer.lower() == question["a"].lower():
            print("Right")
            right += 1
        else:
            print(f"Wrong, it is {question['a']}")
    return right

score = quiz(questions, answers)
print(f"Score: {score} of {len(questions)}")`,'def +quiz[\\s\\S]*return']]}
]})}
