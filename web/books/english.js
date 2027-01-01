// The English workbook, from zero to C2, for anybody: English is explained in English, and the first pages use very few words.
// The same shape as german.js. w: words, "English|simple meaning". d: gaps, "{answer/another}|hint".
// o: sentences to make, "sentence=also right|what to do". British English.
(window.BOOKS ??= []).splice(1,0,{id:'english',name:'English',title:'English from zero to C2',lang:'en',
about:'This book explains English in English, so it works whatever you speak at home. New to it? Start at A0: the words are easy and have pictures. Did you grow up with English? Take the checks, or go straight to C1 and C2, which are about style, grammar and writing well.',
levels:[['A0','First words: hello, numbers, food, time'],['A1','You and your day'],['A2','Plans, stories and advice'],['B1','Reasons, rules and news'],['B2','What if, maybe, and why'],['C1','Say it exactly'],['C2','Style, tone and argument']],
hours:{A0:20,A1:100,A2:200,B1:400,B2:600,C1:800,C2:1100},
check:['I did everything the task asks','Every sentence has a subject and a verb','The verbs show the right time','Capital letters and full stops are in place'],
along:{
A0:[['LearnEnglish','British Council: free lessons by level','https://learnenglish.britishcouncil.org/']],
A1:[['BBC Learning English','Short lessons, videos and podcasts','https://www.bbc.co.uk/learningenglish/']],
A2:[['News in Levels','The same news story in three levels','https://www.newsinlevels.com/']],
B1:[['Simple English Wikipedia','An encyclopedia in easier English','https://simple.wikipedia.org/']],
B2:[['6 Minute English','BBC: one topic, one conversation','https://www.bbc.co.uk/learningenglish/english/features/6-minute-english']],
C1:[['Purdue OWL','Grammar, style and essays, from a university','https://owl.purdue.edu/']],
C2:[['LibriVox','Free audiobooks of older books','https://librivox.org/']]},
writing:[
{id:'e-w1',lv:'A0',t:'About me',k:'Card',n:20,q:'Make a card about you.',s:['Your name','Your age, in words','Your city','One thing you like'],p:['My name is …','I am … years old.','I live in …','I like …'],
m:`My name is Sam.
I am thirty-one years old.
I live in Glasgow.
I like tea and music.`},
{id:'e-w2',lv:'A0',t:'A shopping list',k:'Note',n:20,q:'A friend goes to the shop for you. Write a note with four things.',s:['Hello','Four things, with numbers','Thank you'],p:['Hi …,','Can you buy … please?','I need …','Thank you!'],
m:`Hi Mia,
Can you go to the shop, please? I need two apples, six eggs, one bread and some milk.
Thank you!
Sam`},
{id:'e-w3',lv:'A1',t:'A normal day',k:'Text',n:50,q:'Write about a normal day in your life.',s:['The morning','What you do in the day','The evening','Two times, like "at seven o\'clock"'],p:['I get up at …','Then I …','In the afternoon …','I usually …'],
m:`I get up at seven o'clock. First I have a shower, and then I drink a cup of tea. I start work at nine. I usually eat lunch with Ben, because he works in the same street. I finish at five and go home by bus. In the evening I cook, and sometimes I play a game with my sister. I go to bed at eleven.`},
{id:'e-w4',lv:'A1',t:'A postcard',k:'Postcard',n:45,q:'You are on holiday. Write a postcard to a friend.',s:['Where you are','The weather','Something you did yesterday','What you are doing now'],p:['Dear …,','The weather is …','Yesterday we …','See you soon!'],
m:`Dear Anna,
Hello from Spain! The weather is great, and it's very warm. Yesterday we went to an old town and ate fish by the sea. Now I'm sitting in a café and watching the boats. The hotel is small, but the people are really nice. We come home on Sunday.
See you soon!
Sam`},
{id:'e-w5',lv:'A2',t:'I can\'t come',k:'Message',n:60,q:'You can\'t meet your friend on Saturday. Say sorry, say why, and suggest another day.',s:['Sorry','The reason','A new idea','A question'],p:['I\'m really sorry, but …','I have to …','How about …?','Does that work for you?'],
m:`Hi Mia,
I'm really sorry, but I can't come on Saturday. I have to work, because my colleague is ill and nobody else can do it. I've just found out!
How about Sunday? I'm going to be free all day. We could meet at eleven and have breakfast together. I'll bring the bread, and you could make that coffee of yours. It's much better than mine! Does that work for you?
Love, Sam`},
{id:'e-w6',lv:'A2',t:'A story with four words',k:'Story',n:80,q:'Write a short story. Use these words: key, night, dog, neighbour.',s:['All four words','first, then, suddenly, in the end','Something that was happening when something else happened'],p:['It was late, and …','While I was …','Suddenly …','In the end …'],
m:`It was late at night, and it was raining. First I looked for my key, but it wasn't in my bag. Then I walked back to the car. While I was looking under the seat, I suddenly heard something behind me. It was a big dog, and it had my key in its mouth!
I was a bit afraid, but the dog was friendly. It was my new neighbour's dog, and she was running after it in her pyjamas. In the end we all stood in the rain and laughed. Now we have tea together every Friday.`},
{id:'e-w7',lv:'B1',t:'A complaint',k:'Formal email',n:110,q:'You bought something online and it arrived broken. Write to the shop.',s:['What you ordered and when','What is wrong with it','What you want them to do','A polite ending'],p:['Dear Sir or Madam,','I am writing about …','Unfortunately, …','I would be grateful if …','Yours faithfully,'],
m:`Dear Sir or Madam,

I am writing about a coffee machine which I ordered from your website on 3 March (order 4471). It was delivered yesterday.

Unfortunately, the glass jug was broken when I opened the box. I also tried the machine itself, and it makes a very loud noise whenever it is switched on. I have attached two photos and a copy of the receipt.

I would like to exchange it for a new one. Could you please tell me how I should send the old machine back, and who will pay for this? If you do not have another one, I would be grateful if you could return my money.

I look forward to hearing from you.

Yours faithfully,
Sam Reid`},
{id:'e-w8',lv:'B1',t:'Something that changed',k:'Text',n:120,q:'How has your town, or your life, changed in the last ten years? Give examples.',s:['How it used to be','What has changed','What is better and what is worse','Your opinion'],p:['There used to be …','Since then, …','On the one hand …','If I could change one thing …'],
m:`Ten years ago, my street used to be quiet. There was a baker, a small bookshop, and a pub where everybody knew everybody. I used to buy bread there every Saturday, and the baker always asked how my mother was.

Since then, a lot has changed. The bookshop has closed, and a big supermarket has been built at the corner. On the one hand, this is useful, because it is open until late and it is cheaper. There are also more buses than before. On the other hand, people don't talk to each other as much. At the supermarket I pay at a machine which thanks me in a friendly voice, but it has never asked about my mother.

If I could bring one thing back, it would be the bookshop.`},
{id:'e-w9',lv:'B2',t:'For and against',k:'Essay',n:180,q:'"Mobile phones should be banned in schools." Give both sides and your own opinion.',s:['An introduction that says what it\'s about','Two arguments for','Two arguments against','A clear conclusion'],p:['It is often argued that …','Although …','Nevertheless, …','On balance, I believe …'],
m:`Few objects divide teachers and pupils as much as the mobile phone. Several countries have already banned it from classrooms, and many parents would like to see the same everywhere.

It is often argued that phones make it harder to concentrate. Even when a phone is not being used, knowing that a message might have arrived is enough to distract people. In addition, a ban gives pupils a few hours a day in which nobody can film them or write about them.

Nevertheless, there are good reasons to be careful. Phones can be useful in lessons, for instance for looking up a word or recording an experiment. More importantly, pupils will have to live with these devices for the rest of their lives. If schools simply lock them away, who will teach them how to use them sensibly?

On balance, I believe that phones should stay out of sight for younger pupils, whereas older ones should be allowed to use them when a teacher agrees. Rules like these are harder to explain than a ban, but they teach more.`},
{id:'e-w10',lv:'B2',t:'A job application',k:'Cover letter',n:160,q:'Apply for a job you would like, real or invented.',s:['Which job, and where you saw it','Why you are right for it','An example from your experience','When you could talk'],p:['I am writing to apply for …','Having worked as …, I …','I am particularly interested in …','I would welcome the chance to …'],
m:`Dear Ms Campbell,

I am writing to apply for the position of support technician, which I saw on your website last week.

For the past three years I have worked at the help desk of a small insurance company. Most of my day is spent listening to people who are already annoyed, finding out what has actually gone wrong, and explaining the solution without making anybody feel stupid. Last year I noticed that a third of all calls were about passwords, so I wrote a one-page guide. Since then, such calls have fallen by half.

I am particularly interested in your company because you repair devices instead of replacing them. In my spare time I do the same with old computers, and I would enjoy doing it for a living.

I could start in June and would welcome the chance to meet you. I am free most afternoons after three.

Yours sincerely,
Sam Reid`},
{id:'e-w11',lv:'C1',t:'A proposal',k:'Proposal',n:220,q:'Your town or company has some money for one small improvement. Propose something and make the case for it.',s:['The problem, with evidence','Your proposal','Costs and a likely objection','What should happen next'],p:['What is striking is that …','This proposal sets out …','Admittedly, …','Were this to go ahead, …'],
m:`Purpose
This proposal sets out a case for spending the community fund on repairing the covered benches along the canal path.

The problem
Around two hundred people walk the path on an average weekday, yet there is nowhere dry to sit between the lock and the station, a distance of almost two kilometres. What is striking is who has stopped coming. In a short survey last autumn, eleven of the fourteen people over seventy said they no longer walked there because they could not rest on the way.

The proposal
Four benches stand there already. Only their roofs and two of the seats need replacing. A local workshop has offered to do the work for £3,200, including paint.

A likely objection
Admittedly, benches are less exciting than the playground some residents have asked for. That project, however, would cost ten times as much as we have. Repairing the benches would not rule it out, and it would show that the fund produces results within weeks rather than years.

Next steps
Were the committee to agree in March, the benches could be in use by May. I would suggest inviting the workshop to the next meeting to answer questions.`},
{id:'e-w12',lv:'C1',t:'A review',k:'Review',n:200,q:'Review a book, film, game or place. Say who it is for and where it fails.',s:['What it is, without giving away the end','What works, with one exact example','What doesn\'t','A verdict'],p:['On the face of it, …','Where it really succeeds is …','Less convincing is …','Not only … but …'],
m:`On the face of it, nothing happens in "Harbour". You play a ferryman on an island with nine inhabitants. You carry them across the water, you carry them back, and in between you look at the rain.

Where the game really succeeds is in what it leaves unsaid. Nobody tells you that the teacher and the fisherman are no longer speaking. You work it out because, one Tuesday, she waits for the later boat. Rarely has a game trusted its players this much, and the reward is a small shock of recognition whenever a detail falls into place.

Less convincing is the final third. Having spent hours teaching us to watch, the game suddenly begins to explain, and a long speech on the pier spells out what we had already understood. It is as though somebody had lost their nerve.

Anyone hoping for action should stay on the mainland. If you have ever enjoyed listening in on a conversation at the next table, though, take the boat. It is a flawed game, but I have thought about that Tuesday more often than about most of what I played last year.`},
{id:'e-w13',lv:'C2',t:'The same news, three ways',k:'Three short texts',n:180,q:'The library in your town is closing. Write this news as a message to a friend, as an official notice, and as the opening of a protest speech.',s:['The same facts in all three','Three clearly different tones','No tone slips into another'],p:['Have you heard?','We regret to inform …','They tell us …'],
m:`To a friend
Have you heard? They're shutting the library. End of June, apparently, and that's that. I'm gutted. I practically grew up in that reading corner, and now it's going to be, what, flats? There's a meeting on Thursday. Come with me?

The notice
Glenford Library will close permanently on 30 June. Books on loan may be returned to any other branch until 31 August. Members' cards remain valid throughout the county. We recognise that this news will disappoint many users, and we thank them for their support over the past sixty-two years.

The speech
They tell us that nobody reads any more. I invited them to come on a wet Tuesday and say so to the forty people who were sitting in there. They tell us it costs too much. It costs each of us less than one cup of coffee a year. And they tell us that everything is online now, which is good to know, because the only free computers in this town are in the library.`},
{id:'e-w14',lv:'C2',t:'Cut it in half',k:'Editing',n:60,q:'Rewrite this in at most 60 words, and lose nothing that matters: "It should be noted that, due to the fact that a number of issues of a technical nature have been experienced in relation to the online booking system, it is currently not possible for customers to make bookings via the website at this moment in time. In the event that you wish to make a booking, it is advised that contact should be made with our office by telephone, which is open between the hours of 9 am and 5 pm on weekdays. We would like to take this opportunity to apologise for any inconvenience that may potentially have been caused by this."',s:['Under 60 words','What is wrong, what to do, when','A real apology','No passive where a person can act'],p:['You can\'t … at the moment','Please call …','We\'re sorry …'],
m:`You can't book on our website at the moment because of a technical fault. To book, please call our office between 9 am and 5 pm, Monday to Friday. We're sorry for the trouble.`}],
library:[
['LearnEnglish (British Council)','https://learnenglish.britishcouncil.org/','Courses','A1','C1','Reading, listening, grammar and videos by level'],
['BBC Learning English','https://www.bbc.co.uk/learningenglish/','Courses','A1','C1','Courses, short videos and podcasts'],
['OpenLearn: languages','https://www.open.edu/openlearn/languages/free-courses','Courses','B2','C2','Free university courses, some of them about English itself'],
['Alison: English courses','https://alison.com/courses/english','Courses','A2','C1','Free with adverts. You pay for certificates'],
['Duolingo','https://www.duolingo.com/','Courses','A0','B2','Short daily lessons. Free with adverts'],
['English Grammar (British Council)','https://learnenglish.britishcouncil.org/grammar','Grammar','A1','C1','Explanations with exercises'],
['Perfect English Grammar','https://www.perfect-english-grammar.com/','Grammar','A2','C1','Clear pages on every tense, with exercises'],
['English Page','https://www.englishpage.com/','Grammar','B1','C1','Verb tenses and conditionals in depth'],
['Cambridge Dictionary: grammar','https://dictionary.cambridge.org/grammar/british-grammar/','Grammar','B1','C2','British grammar, looked up like a word'],
['Cambridge Dictionary','https://dictionary.cambridge.org/','Dictionaries','A1','C2','Simple definitions, level for each word, British and American sound'],
['Oxford Learner\'s Dictionaries','https://www.oxfordlearnersdictionaries.com/','Dictionaries','A2','C2','Made for learners, with word lists'],
['Simple English Wiktionary','https://simple.wiktionary.org/','Dictionaries','A2','B2','Short explanations in easy words'],
['Online Etymology Dictionary','https://www.etymonline.com/','Dictionaries','C1','C2','Where words come from'],
['YouGlish','https://youglish.com/','Pronunciation','A2','C2','Hear any word in real videos, and choose the accent'],
['Forvo','https://forvo.com/languages/en/','Pronunciation','A0','C2','Words said by people from all over the world'],
['6 Minute English','https://www.bbc.co.uk/learningenglish/english/features/6-minute-english','Listening','B1','B2','One topic and some new words, with the text'],
['ELLLO','https://elllo.org/','Listening','A1','C1','Thousands of conversations with many accents'],
['LibriVox','https://librivox.org/','Listening','B2','C2','Free audiobooks read by volunteers'],
['News in Levels','https://www.newsinlevels.com/','Reading','A1','B1','Each story in three levels'],
['Breaking News English','https://breakingnewsenglish.com/','Reading','A2','C1','News lessons with many exercises'],
['Simple English Wikipedia','https://simple.wikipedia.org/','Reading','A2','B2','An encyclopedia in easier words'],
['Project Gutenberg','https://www.gutenberg.org/','Reading','B2','C2','Over 70,000 free older books'],
['Standard Ebooks','https://standardebooks.org/','Reading','B2','C2','Free classics, carefully made for e-readers'],
['Purdue OWL','https://owl.purdue.edu/','Writing','B2','C2','Essays, letters and style, from a university'],
['Plain English Campaign: free guides','https://www.plainenglish.co.uk/free-guides.html','Writing','B2','C2','How to write so that people understand'],
['GOV.UK: content design','https://www.gov.uk/guidance/content-design/writing-for-gov-uk','Writing','C1','C2','How the British government writes clearly'],
['Tatoeba','https://tatoeba.org/','Practice','A1','C1','Example sentences in hundreds of languages'],
['Tandem','https://www.tandem.net/','Practice','A2','C2','Find people to talk to. Part of it is paid']],
units:[
{id:'e-a0-1',lv:'A0',t:'Hello!',en:'Names and "I am"',can:'Say hello and say who you are.',
g:['I am, you are',['<b>I am</b> Sam. <b>You are</b> Mia. <b>She is</b> Anna. <b>He is</b> Ben.','Short: <b>I\'m, you\'re, he\'s, she\'s, we\'re, they\'re</b>. People say the short words.','Not: I\'m <b>not</b> Ben. She <b>isn\'t</b> here. Question: <b>Are</b> you Mia?','The word <b>I</b> is always big.'],[['👤','Long','Short'],['I','I am','I\'m'],['you','you are','you\'re'],['he / she / it','he is','he\'s'],['we','we are','we\'re'],['they','they are','they\'re']]],
w:`hello|👋 You say this when you meet somebody
goodbye|👋🚪 You say this when you go
yes|✅ not no
no|❌ not yes
please|🙏 You say this when you want something
thank you|💐 You say this when you get something
name|🏷️ Sam, Mia, Ben and Anna
friend|🧑‍🤝‍🧑 a person you like
man|👨 he is a …
woman|👩 she is a …
happy|😊 how you are on a good day
tired|😴 how you are late at night`,
r:{t:'Hello, I\'m Sam',x:`Sam: Hello! I'm Sam. What's your name?
Mia: Hi, Sam. My name is Mia.
Sam: Nice to meet you, Mia. Are you from Glasgow?
Mia: No, I'm not. I'm from Berlin. And this is Ben. He's my friend.
Sam: Hello, Ben! How are you?
Ben: I'm fine, thank you. But I'm tired!`,q:[['Who is from Berlin?',['Sam','Mia','Ben'],1],['Who is Ben?',['Mia\'s friend','Sam\'s friend','A teacher'],0],['How is Ben?',['Happy','Ill','Tired'],2]]},
d:`I {am/'m} Sam.|be
You {are/'re} my friend.|be
She {is/'s} from Berlin.|be
My {name} is Anna.|🏷️
{Are} you Mia?|be, a question
He is {not} here. He is at home.|no!
Nice to {meet} you.|You say this to a new person.
Thank {you}!|💐`,
o:`What is your name?=What's your name?|Ask: what / your name
I am from Glasgow.=I'm from Glasgow.|Say: I / from Glasgow
Are you tired?|Ask: you / tired`,
say:'Say hello. Write your name, where you are from, and how you are. Three sentences.',talk:'Meeting somebody for the first time',
m:`Hello! My name is Sam. I'm from Glasgow. I'm happy today.`},

{id:'e-a0-2',lv:'A0',t:'One, two, three',en:'Numbers and age',can:'Count, say your age and give a phone number.',trainer:'num',
g:['Numbers from 0 to 100',['13 to 19 end in <b>-teen</b>: <b>thirteen, fourteen, fifteen</b>.','20, 30, 40 end in <b>-ty</b>: <b>twenty, thirty, forty, fifty</b>.','21 is <b>twenty-one</b>. 100 is <b>a hundred</b>. 105 is <b>a hundred and five</b>.','Age: <b>How old are you? I am twenty years old.</b> Use <b>am</b>, not have.','Phone: say one number at a time. 0 is <b>oh</b> or <b>zero</b>.'],[['0 zero','10 ten','20 twenty'],['1 one','11 eleven','30 thirty'],['2 two','12 twelve','40 forty'],['3 three','13 thirteen','50 fifty'],['4 four','14 fourteen','60 sixty'],['5 five','15 fifteen','70 seventy'],['6 six','16 sixteen','80 eighty'],['7 seven','17 seventeen','90 ninety'],['8 eight','18 eighteen','100 a hundred'],['9 nine','19 nineteen','1000 a thousand']]],
w:`number|🔢 1, 2 or 3
phone|📱 you talk to people with it
old|👵 not young
young|👶 not old
year|📅 365 days
child|🧒 a very young person
children|🧒🧒 two or more young people
more|➕ two and one …
many|🐜🐜🐜🐜 a big number of things
birthday|🎂 the day you get one year older`,
r:{t:'How old are you?',x:`Anna: How old are you, Leo?
Leo: I'm eight. Tomorrow is my birthday!
Anna: Happy birthday! So tomorrow you're nine. And how old is your sister?
Leo: She's fourteen. She has a phone. I don't have a phone.
Anna: What's her number?
Leo: It's 0 1 4 1, 5 5 5, 0 1 2 3.`,q:[['How old is Leo today?',['Eight','Nine','Fourteen'],0],['Who has a phone?',['Leo','Leo\'s sister','Nobody'],1],['What is tomorrow?',['A school day','Anna\'s birthday','Leo\'s birthday'],2]]},
d:`Ten and two is {twelve/12}.|10 + 2
Five and eight is {thirteen/13}.|5 + 8
How {old} are you?|👵
I {am/'m} twenty years old.|be
One child, two {children}.|🧒🧒
After nineteen comes {twenty/20}.|19, …
Happy {birthday}!|🎂
Ten, twenty, {thirty/30}.|10, 20, …`,
o:`How old are you?|Ask: how old / you
She is fourteen years old.=She's fourteen years old.|Say: she / 14 years old
What is your phone number?=What's your phone number?|Ask: what / your phone number`,
say:'Write four sentences with numbers. How old are you? How old is a friend? Write the numbers as words.',talk:'Giving your age and phone number at a sports club',
m:`I am thirty-one years old. My friend Ben is twenty-nine. My sister has two children. They are four and seven years old.`},

{id:'e-a0-3',lv:'A0',t:'What\'s this?',en:'Things, a and an',can:'Ask what something is and say its name.',
g:['a cat, an apple, two cats',['One thing: <b>a</b> cat, <b>a</b> book. Before a, e, i, o, u: <b>an</b> apple, <b>an</b> egg.','Two or more: add <b>-s</b>. cat<b>s</b>, book<b>s</b>. After s, x, ch, sh: box<b>es</b>.','👇 near: <b>this</b> is a cup. 👉 not near: <b>that</b> is a bus.','Near, two or more: <b>these</b> are cups. Not near: <b>those</b> are buses.','You know which one? <b>the</b>: the cat is black.'],[['One','Two or more'],['a cat','two cats'],['a box','two boxes'],['an egg','three eggs'],['a man','two men'],['a child','two children'],['this','these'],['that','those']]],
w:`book|📖 you read it
cup|☕ you drink tea from it
key|🔑 it opens a door
door|🚪 you go in and out here
table|🪑 you eat at it
chair|💺 you sit on it
bag|👜 you put things in it
window|🪟 you look out of it
cat|🐈 it says meow
dog|🐕 it says woof
car|🚗 you drive it
house|🏠 people live in it
big|🐘 not small
small|🐭 not big`,
r:{t:'In the bag',x:`Mia: What's this?
Ben: It's a key.
Mia: And what are these?
Ben: These are my books. And that's an apple, for my lunch.
Mia: Your bag is very big, Ben!
Ben: Yes. My cat is in it, too.`,q:[['What does the key do?',['It is for lunch','We don\'t know','It opens the bag'],1],['What is Ben\'s lunch?',['A cat','A book','An apple'],2],['How is the bag?',['Big','Small','Old'],0]]},
d:`This is {a} cat.|one cat
This is {an} egg.|one egg
One box, two {boxes}.|box
{These} are my keys. They are here.|👇🔑🔑
{That} is my house, over there.|👉🏠
The elephant is {big}.|🐘
What {is/'s} this?|be
I open the door with a {key}.|🔑`,
o:`What is this?=What's this?|Ask: what / this
These are my books.|Say: these / my books
Is that your dog?|Ask: that / your dog`,
say:'What is in your bag or on your table? Write four things.',talk:'Showing a friend what is in your bag',
m:`This is my bag. It is small. I have a book, two keys and an apple. The book is old.`},

{id:'e-a0-4',lv:'A0',t:'A tea, please',en:'Food, drinks and prices',can:'Buy a drink and something to eat.',trainer:'price',
g:['I\'d like …, please',['In a café say: <b>I\'d like</b> a tea, please. Or: <b>Can I have</b> a tea, please?','<b>I\'d like</b> = I want, but nice. <b>I like</b> tea = tea is good 😊.','You can\'t count milk or bread: <b>some</b> milk, <b>some</b> bread. Or count the cup: <b>a cup of</b> tea.','Money: £3.50 is <b>three pounds fifty</b>. 50p is <b>fifty pence</b>. Ask: <b>How much is it?</b>'],[['You say','When'],['I\'d like a coffee, please.','you want one now'],['I like coffee.','it is good, every day'],['How much is it?','before you pay'],['Here you are.','you give something'],['Anything else?','Do you want more?']]],
w:`tea|🍵 a hot drink, good with milk
coffee|☕ a black hot drink
water|💧 a drink with no colour
milk|🥛 a white drink
bread|🍞 you make a sandwich with it
cheese|🧀 yellow food from milk
apple|🍎 a red or green fruit
egg|🥚 it comes from a chicken
cake|🍰 sweet food for a birthday
hungry|🍽️ you want to eat
thirsty|🥤 you want to drink
money|💷 you pay with it
cheap|🪙 a small price
expensive|💎 a big price`,
r:{t:'In the café',x:`Woman: Good morning! What would you like?
Sam: I'd like a coffee with milk, please.
Woman: Anything else?
Sam: Yes, a cheese sandwich. I'm hungry!
Woman: Here you are. That's six pounds fifty, please.
Sam: Here's ten pounds.
Woman: Thank you. And three pounds fifty for you. Goodbye!`,q:[['What does Sam drink?',['Black coffee','Coffee with milk','Tea'],1],['How much does he pay?',['£3.50','£10','£6.50'],2],['Why does he want a sandwich?',['He is hungry','It is cheap','It is for a friend'],0]]},
d:`I'd {like} a tea, please.|You want one now.
How {much} is it?|💷?
A cup {of} coffee, please.|☕
I'm {hungry}. I'd like a sandwich.|🍽️
I'm {thirsty}. I'd like some water.|🥤
Can I {have} a coffee, please?|You want one. h…
I'd like {some} milk, please.|You can't count it.
One pound is cheap. A hundred pounds is {expensive}.|💎`,
o:`I would like a coffee, please.=I'd like a coffee, please.=Can I have a coffee, please?=Could I have a coffee, please?|☕ You are in a café. Ask for one.
How much is the cake?|Ask for the price: the cake
I like tea with milk.|Say: I / like / tea with milk`,
say:'You are in a café. Write what you say: hello, what you want, the price question, and goodbye.',talk:'Ordering in a café',
m:`Hello! I'd like a tea with milk and a piece of cake, please. How much is it? Here you are. Thank you, goodbye!`},

{id:'e-a0-5',lv:'A0',t:'What time is it?',en:'The clock, days and months',can:'Tell the time and say when something is.',trainer:'time',
g:['past and to',['7:00 is <b>seven o\'clock</b>. 7:30 is <b>half past seven</b>.','1 to 30 minutes: <b>past</b>. 7:10 is <b>ten past seven</b>. 7:15 is <b>quarter past seven</b>.','31 to 59 minutes: <b>to</b> the next hour. 7:45 is <b>quarter to eight</b>.','Easy way: seven thirty, seven forty-five.','<b>at</b> seven o\'clock, <b>on</b> Monday, <b>in</b> May. Days and months start with a big letter.'],[['Clock','You say'],['3:00','three o\'clock'],['3:05','five past three'],['3:15','quarter past three'],['3:30','half past three'],['3:45','quarter to four'],['3:55','five to four']]],
w:`morning|🌅 from six to twelve
afternoon|🌞 from twelve to six
evening|🌆 after six
night|🌙 you sleep then
today|📍 this day
tomorrow|➡️ the day after this day
yesterday|⬅️ the day before this day
week|🗓️ seven days
month|🌖 May or June
Monday|1️⃣ the day after Sunday
Friday|5️⃣ the day before Saturday
Sunday|7️⃣ the day after Saturday
early|🐓 before the time
late|🏃 after the time`,
r:{t:'The film',x:`Anna: What time is it?
Ben: It's half past six.
Anna: Oh no! The film is at seven o'clock.
Ben: No, that's tomorrow. The film is on Friday. Today is Thursday.
Anna: So we aren't late?
Ben: No. We're early!`,q:[['What time is it now?',['7:00','6:30','5:30'],1],['When is the film?',['On Friday','Today','On Sunday'],0],['Are they late?',['Yes','A little','No'],2]]},
d:`The film is {at} seven o'clock.|at, on or in?
I don't work {on} Sunday.|at, on or in?
My birthday is {in} May.|at, on or in?
3:30 is {half} past three.|30 minutes
3:45 is quarter {to} four.|15 minutes before
After Monday comes {Tuesday}.|a day
Today is Friday. {Tomorrow} is Saturday.|➡️
It's seven {o'clock}.|7:00`,
o:`What time is it?|Ask: what time / it
The shop opens at nine o'clock.|Say: the shop / opens / 9:00
I am free on Monday.=I'm free on Monday.|Say: I / free / Monday`,
say:'Write four sentences about your week. Use a day and a time in each one.',talk:'Finding a time to meet a friend',
m:`On Monday I work at nine o'clock. On Wednesday I have football at half past six. On Friday evening I am free. On Sunday I sleep until ten.`},

{id:'e-a1-1',lv:'A1',t:'Every day',en:'Daily life, present simple',can:'Talk about what you do every day.',
g:['I work, she works',['Use the <b>present simple</b> for things you do again and again, and for facts.','With <b>he, she, it</b> add <b>-s</b>: I work, she work<b>s</b>. I go, he go<b>es</b>. I have, she <b>has</b>.','No: I <b>don\'t</b> work, she <b>doesn\'t</b> work. Question: <b>Do</b> you work? <b>Does</b> she work? After do or does there is no -s.','<b>always, usually, often, sometimes, never</b> come before the verb, but after <b>am, is, are</b>.'],[['Yes','No','Question'],['I eat','I don\'t eat','Do you eat?'],['she eats','she doesn\'t eat','Does she eat?'],['he goes','he doesn\'t go','Does he go?'],['they have','they don\'t have','Do they have?']]],
w:`to get up|⏰ to leave your bed
to have breakfast|🥣 to eat in the morning
to go to work|🚌 to travel to your job
to start|▶️ to begin
to finish|🏁 to stop because it is done
to cook|🍳 to make hot food
to sleep|😴 what you do in bed at night
to read|📖 to look at words in a book
always|every time, 100%
usually|most times
often|many times
sometimes|not always, maybe two times a week
never|not one time, 0%
job|💼 the work you do for money`,
r:{t:'Anna\'s morning',x:`Anna is a nurse. She gets up at five o'clock every day, because her work starts at half past six. She doesn't have breakfast at home. She usually eats a banana on the bus.
At the hospital she always drinks tea with Tom. Tom works at night, so he goes home when Anna starts. He never eats in the morning. He wants to sleep!
Anna finishes at three. In the evening she often cooks for her family, and she goes to bed early.`,q:[['Where does Anna eat in the morning?',['At home','On the bus','At the hospital'],1],['When does Tom work?',['At night','In the morning','Only on Sundays'],0],['What does Anna often do in the evening?',['She sleeps at the hospital','She drinks tea with Tom','She cooks'],2]]},
d:`She {works} in a hospital.|work
He {goes} to bed at ten.|go
I {don't/do not} like coffee.|not like
{Does} she live here?|a question
My brother {has} two cats.|have
He doesn't {eat} meat.|eat
We {usually} have lunch at one. Not always, but most times.|u…
I {never} drink milk. Not one time!|0%`,
o:`What time do you get up?=When do you get up?|Ask: what time / you / get up
She does not work on Sundays.=She doesn't work on Sundays.|Make it "no": She works on Sundays.
I always drink tea in the morning.|Put in "always": I drink tea in the morning.`,
say:'Write about your morning in 40 words. Use two of these: always, usually, sometimes, never.',talk:'Talking about your daily routine with a new colleague',
m:`I usually get up at seven o'clock. I always have a shower, and then I drink coffee. I never eat breakfast, because I'm not hungry. I go to work by bike. My work starts at nine, and sometimes I'm late!`},

{id:'e-a1-2',lv:'A1',t:'Who\'s that?',en:'Family and people',can:'Talk about your family and say what belongs to whom.',
g:['my, your, his, her and \'s',['<b>my</b> (I), <b>your</b> (you), <b>his</b> (he), <b>her</b> (she), <b>its</b> (it), <b>our</b> (we), <b>their</b> (they).','For people add <b>\'s</b>: Anna<b>\'s</b> brother, my sister<b>\'s</b> car. After a plural s, only <b>\'</b>: my parents<b>\'</b> house.','After a verb or a small word: <b>me, you, him, her, it, us, them</b>. I love <b>him</b>. Come with <b>me</b>.','<b>have got</b> = have. I\'ve got a brother. Have you got a sister?'],[['who','my …','love …'],['I','my','me'],['you','your','you'],['he','his','him'],['she','her','her'],['we','our','us'],['they','their','them']]],
w:`mother|👩 a woman with children
father|👨 a man with children
parents|👩‍👨 your mother and your father
sister|👧 a girl with the same parents as you
brother|👦 a boy with the same parents as you
son|a boy, for his parents
daughter|a girl, for her parents
grandmother|👵 your mother's mother
husband|💍 the man a woman is married to
wife|💍 the woman a man is married to
partner|❤️ the person you love and live with
tall|🦒 not short
friendly|🙂 nice to other people
quiet|🤫 not loud`,
r:{t:'A photo',x:`Mia: Is this your family, Sam?
Sam: Yes! That's my mother, and next to her is my father. He's very tall.
Mia: And who are they?
Sam: My sister Lucy and her husband. Their children aren't in the photo. They've got two sons and a daughter.
Mia: And whose dog is this?
Sam: It's my grandmother's dog. Its name is Haggis. Everybody loves him, but he only loves her.`,q:[['How many children has Lucy got?',['Two','Three','Four'],1],['Who is tall?',['Sam\'s father','Lucy\'s husband','The grandmother'],0],['Whose dog is it?',['Lucy\'s','Mia\'s','The grandmother\'s'],2]]},
d:`This is Ben, and this is {his} sister.|he
Anna loves {her} job.|she
That is {Tom's} car.|Tom
We live here. This is {our} house.|we
Do you know Ben? I like {him}.|he
Come with {us}! We have a car.|we
My father's mother is my {grandmother}.|👵
They live in London with {their} children.|they`,
o:`Have you got a brother?=Do you have a brother?|Ask: you / have / a brother
This is my sister's husband.|Say: this / the husband of my sister
I do not know them.=I don't know them.|Make it "no": I know them.`,
say:'Describe two people in your family, or two friends, in 40 words.',talk:'Showing photos of your family',
m:`My sister's name is Lucy. She's thirty-five, and she's very friendly. She has got two children. My father is tall and quiet. He loves his garden, and he works there every day. I often help him.`},

{id:'e-a1-3',lv:'A1',t:'Right now',en:'What people are doing',can:'Say what is happening at this moment.',
g:['She is reading',['For <b>now</b>: <b>am, is, are</b> + verb + <b>-ing</b>. I <b>am reading</b>. They <b>are sleeping</b>.','No: I\'m <b>not</b> reading. Question: <b>Are</b> you reading?','Spelling: make, mak<b>ing</b>. sit, si<b>tt</b>ing. run, ru<b>nn</b>ing.','Every day: I <b>drink</b> tea. Now: I\'<b>m drinking</b> coffee.','Don\'t use -ing with <b>know, like, want, need, understand</b>. I want a tea.'],[['Every day','Now'],['I work in an office.','I\'m working at home today.'],['She wears jeans.','She\'s wearing a dress.'],['It rains a lot here.','It\'s raining.'],['What do you do? (your job)','What are you doing? (now)']]],
w:`to wait|⏳ to stay until something comes
to wear|👕 to have clothes on
to run|🏃 to go very fast on your feet
to sit|🪑 to be on a chair
to stand|🧍 to be on your feet
to rain|🌧️ water comes from the sky
to talk|💬 to say things to somebody
to listen|👂 to use your ears
to look for|🔍 to try to find
coat|🧥 you wear it in winter
shoes|👟 you wear them on your feet
at the moment|now
sun|☀️ it is hot and yellow, in the sky
snow|❄️ it is cold and white`,
r:{t:'A call from the station',x:`Ben: Hi, it's me. Where are you? I'm waiting for you!
Anna: I'm sitting in the bus. It's snowing, and nothing is moving.
Ben: Oh no. I'm standing at the station, and I'm wearing a T-shirt.
Anna: A T-shirt? In January? Why?
Ben: It isn't cold in my flat. Who's that? Is somebody singing?
Anna: That's the driver. He's trying to make us happy.`,q:[['Why is Anna late?',['It is snowing','She is sleeping','She is at the wrong station'],0],['What is Ben wearing?',['A coat','A dress','A T-shirt'],2],['Who is singing?',['Anna','The driver','A child'],1]]},
d:`Be quiet! The baby {is sleeping/'s sleeping}.|sleep
What {are} you doing?|be
I {am not/'m not} working today.|not
She is {sitting} on my chair.|sit
Look! It is {raining}.|🌧️
I usually drink tea, but today I {am drinking/'m drinking} coffee.|drink
I {want} a new phone.|want (now, but no -ing!)
He is {looking} for his keys.|🔍`,
o:`What are you doing?|Ask about now: what / you / do
She is not listening.=She isn't listening.=She's not listening.|Make it "no": She is listening.
They are waiting for the bus.=They're waiting for the bus.|Say what is happening now: they / wait for / the bus`,
say:'Look out of the window, or look at a photo. What are people doing? Write 40 words.',talk:'On the phone: where are you, and what are you doing?',
m:`I'm looking out of my window. It's raining. A man is running to the bus, but he isn't wearing a coat. Two women are standing under a tree, and they're talking. A dog is sitting next to them. It's waiting, and it's very wet.`},

{id:'e-a1-4',lv:'A1',t:'Yesterday',en:'The past',can:'Say what you did.',
g:['worked, went, saw',['Finished? Use the <b>past simple</b>. Most verbs: add <b>-ed</b>. work<b>ed</b>, play<b>ed</b>, stop<b>ped</b>.','Many common verbs change: go, <b>went</b>. see, <b>saw</b>. Learn them one by one.','No: I <b>didn\'t go</b>. Question: <b>Did</b> you <b>go</b>? After did, use the normal verb.','<b>be</b>: I <b>was</b>, you <b>were</b>, she <b>was</b>, they <b>were</b>. No did here: <b>Were</b> you tired?'],[['Now','Yesterday'],['go','went'],['have','had'],['eat','ate'],['see','saw'],['buy','bought'],['come','came'],['make','made'],['take','took'],['get','got'],['say','said']]],
w:`went|past of go
saw|past of see
ate|past of eat
bought|past of buy
had|past of have
made|past of make
took|past of take
found|past of find
lost|past of lose
met|past of meet
ago|before now: two days …
last week|the seven days before this week
then|after that
train|🚆 it goes from station to station
ticket|🎫 you buy it for a film or a bus`,
r:{t:'A bad day and a good evening',x:`Yesterday was Monday. I got up late, and I didn't have time for breakfast. I ran to the station, but my train wasn't there. It left at 8:10, and I came at 8:12.
At work I lost my keys. I looked for them for an hour. Then my boss found them. They were in the fridge, next to my lunch!
In the evening my friend Mia came. She brought pizza, and we watched an old film. We laughed a lot. So in the end it was a good day.`,q:[['Why did he miss the train?',['He was two minutes late','There was no train on Monday','He lost his ticket'],0],['Where were the keys?',['At the station','In the fridge','At home'],1],['What did they do in the evening?',['They went to the cinema','They cooked','They watched a film'],2]]},
d:`I {went} to London last week.|go
We {saw} a good film yesterday.|see
She {didn't/did not} come to the party.|not
Did you {buy} some bread?|buy
They {were} very tired.|be
I {was} ill on Monday.|be
He {worked} in a shop two years ago.|work
I met her three years {ago}.|before now`,
o:`Where did you go yesterday?|Ask: where / you / go / yesterday
I did not see him.=I didn't see him.|Make it "no": I saw him.
We ate pizza and watched a film.|Put it in the past: We eat pizza and watch a film.`,
say:'What did you do last weekend? Write 50 words.',talk:'Telling a friend about your weekend',
m:`On Saturday I got up at ten and had a big breakfast. Then I went to the market and bought some apples. In the afternoon I met Ben, and we made a cake. It wasn't very good! On Sunday I didn't do a lot. I read a book and slept.`},

{id:'e-a1-5',lv:'A1',t:'Where is it?',en:'Places and the way',can:'Say where things are and tell somebody the way.',
g:['There is, and where',['<b>There is</b> a bank. <b>There are</b> two shops. No: <b>There isn\'t</b> a park. Question: <b>Is there</b> a toilet?','<b>some</b> in a yes sentence, <b>any</b> in a no sentence or a question: There are <b>some</b> shops. Are there <b>any</b> shops?','Where: <b>in, on, under, next to, between, behind, in front of, opposite</b>.','The way: use the verb alone. <b>Go</b> straight on. <b>Turn</b> left. <b>Don\'t turn</b> right.'],[['Word','Picture'],['in the box','📦 inside'],['on the table','touching the top'],['under the table','below it'],['next to the bank','🏦🏠 at its side'],['between A and B','A 👉 here 👈 B'],['opposite the school','on the other side of the street']]],
w:`street|🛣️ cars and houses are there
station|🚉 trains stop here
bank|🏦 a place for money
supermarket|🛒 a very big food shop
hospital|🏥 doctors work here
park|🌳 trees and grass in a city
bridge|🌉 a road over water
left|⬅️ not right
right|➡️ not left
straight on|⬆️ not left and not right
corner|where two streets meet
near|not far
far|🏔️ a long way from here
upstairs|⬆️🪜 on the floor above`,
r:{t:'Is there a bank near here?',x:`Tourist: Excuse me, is there a bank near here?
Mia: Yes, there's one in Park Street. Go straight on and turn left at the supermarket. The bank is on the right, opposite the station.
Tourist: Is it far?
Mia: No, it's five minutes on foot. But it's Sunday. The bank isn't open today.
Tourist: Oh. Are there any cash machines?
Mia: Yes, there are two in the station, next to the café.`,q:[['Where does the tourist turn left?',['At the station','At the supermarket','At the café'],1],['Why can\'t he go to the bank?',['It is closed','It is too far','It isn\'t in this city'],0],['Where are the cash machines?',['In the bank','In Park Street','In the station'],2]]},
d:`There {is/'s} a park near my house.|one park
There {are} two cafés in this street.|two cafés
Are there {any} shops here?|a question: some or any?
The cat is {under} the table.|below it
The bank is {between} the café and the school.|café 👉 bank 👈 school
Turn {left} at the corner.|⬅️
Go straight {on}.|⬆️
Excuse {me}, where is the station?|You say this to a person in the street.`,
o:`Is there a supermarket near here?|Ask: there is / a supermarket / near here
The station is next to the park.|Say: 🚉🌳 the station / the park
Do not turn right.=Don't turn right.|Make it "no": Turn right.`,
say:'Tell a friend the way from the station or the bus stop to your home. Write 45 words.',talk:'A tourist asks you the way',
m:`Come out of the station and turn right. Go straight on for five minutes. There's a big supermarket on the corner. Turn left there and go over the bridge. My house is between a café and a small park. It has a blue door.`},

{id:'e-a2-1',lv:'A2',t:'What are you going to do?',en:'Plans and the future',can:'Talk about plans, promises and what you think will happen.',
g:['going to, will, and -ing',['A plan you already have: <b>be going to</b>. I\'<b>m going to</b> learn the guitar.','Something arranged with a time or a person: <b>-ing</b>. I\'<b>m meeting</b> Ben at six.','A decision you make now, a promise, or what you think: <b>will</b>. I\'<b>ll help</b> you. It <b>will</b> be fun. No: <b>won\'t</b>.','Timetables use the present: The train <b>leaves</b> at 9.'],[['You think','You say'],['I planned it','I\'m going to cook tonight.'],['It\'s in my calendar','I\'m seeing the doctor on Monday.'],['I decide now','The phone! I\'ll get it.'],['I promise','I won\'t tell anybody.'],['I think so','You\'ll love this film.']]],
w:`plan|something you want to do later
to decide|to choose what to do
to promise|to say you will really do something
to hope|to want something good to happen
to book|to order a room or a seat before you go
to pack|to put your things in a bag
flight|a journey by plane
luggage|the bags you travel with
abroad|in another country
soon|in a short time
probably|I think yes, about 80%
perhaps|maybe
weather|sun, rain, wind and snow
to change your mind|to decide something different`,
r:{t:'Two weeks in Portugal',x:`Lucy: We're flying to Portugal on Friday! I've booked a small house near the sea.
Sam: Lovely. What are you going to do there?
Lucy: Nothing! I'm going to read, swim and eat fish. The children will probably want to go to a water park, and I'll have to go with them.
Sam: Who's going to look after your plants?
Lucy: Oh no, the plants! I forgot.
Sam: Don't worry, I'll do it. But I won't talk to them like you do.
Lucy: You will. Everybody does, in the end.`,q:[['When are they leaving?',['Tomorrow','On Friday','In two weeks'],1],['What does Lucy want to do?',['Rest','Learn to cook','Work a little'],0],['When did Sam decide to help with the plants?',['Last week','He isn\'t going to help','During this conversation'],2]]},
d:`I'm {going} to learn Spanish next year. That's my plan.|a plan
Don't worry, I {will/'ll} help you.|a promise
We {are meeting/'re meeting} Anna at six. It's in my calendar.|meet
I promise I {won't/will not} be late.|no!
It will {probably} rain. I'm 80% sure.|80%
The train {leaves} at 9:15 every morning.|leave, on a timetable
What are you going to {do} this evening?|do
Look at those clouds! It {is going to/'s going to} rain.|You can see it coming.`,
o:`What are you going to do tomorrow?|Ask about the plan: what / you / do / tomorrow
I am not going to buy a car.=I'm not going to buy a car.|Make it "no": I'm going to buy a car.
I will call you tonight.=I'll call you tonight.|Promise: I / call you / tonight`,
say:'What are your plans for the next twelve months? Write 60 words with going to, will and one arranged thing.',talk:'Planning a weekend trip with a friend',
m:`Next month I'm starting a new job, so I'm going to be busy for a while. In summer I'm going to visit my brother, who lives abroad. I'm flying on 3 July, and I've already got my ticket. We'll probably go to the mountains. I also want to learn to swim properly. It won't be easy, but I hope I'll manage it.`},

{id:'e-a2-2',lv:'A2',t:'Bigger and better',en:'Comparing things',can:'Compare two things, and say which is the best.',
g:['-er and the -est, more and the most',['Short words: cheap, cheap<b>er</b>, <b>the</b> cheap<b>est</b>. big, big<b>ger</b>. easy, eas<b>ier</b>.','Long words: expensive, <b>more</b> expensive, <b>the most</b> expensive.','Learn these: good, <b>better</b>, the <b>best</b>. bad, <b>worse</b>, the <b>worst</b>.','Compare with <b>than</b>: This is cheaper <b>than</b> that. The same: <b>as</b> tall <b>as</b>. Not the same: <b>not as</b> tall <b>as</b>.','Make it bigger with <b>much</b>: <b>much</b> better. Never "more better".'],[['','with than','with the'],['old','older','the oldest'],['hot','hotter','the hottest'],['happy','happier','the happiest'],['modern','more modern','the most modern'],['good','better','the best'],['bad','worse','the worst']]],
w:`comfortable|nice to sit on or to wear
heavy|hard to carry
light|easy to carry, not heavy
noisy|with a lot of loud sounds
modern|new, not in an old style
crowded|full of people
safe|not dangerous
dangerous|something bad can happen there
quality|how good something is
size|small, medium or large
to compare|to look at what is different
to choose|to take one of several
difference|what is not the same
enough|as much as you need`,
r:{t:'City or village?',x:`I lived in a big city for ten years. Last spring I moved to a village with three hundred people. My friends ask me which is better, and I never know what to say.
The village is much quieter, and my flat is twice as big. It's also cheaper than my old one. The air is cleaner, and the people are friendlier. But the nearest supermarket is nine kilometres away, and the bus isn't as reliable as a city bus. Winter is the worst time. Then the evenings are longer than I thought an evening could be.
The best thing? I can see the stars. I forgot how many there are.`,q:[['What is worse in the village?',['The air','The people','The bus'],2],['How is the new flat?',['Bigger and cheaper','Smaller but cheaper','As big as the old one'],0],['What does the writer like most?',['The long evenings','The stars','The supermarket'],1]]},
d:`My bag is {heavier} than yours.|heavy
This is the {best} café in town.|good
Trains are {more} expensive than buses.|a long word
She is as tall {as} her brother.|the same
Today is worse {than} yesterday.|compare
It's the {biggest} house in the street.|big
The film wasn't as good {as} the book.|not the same
This chair is {much} more comfortable. The difference is big!|make it bigger`,
o:`This phone is cheaper than that one.|Compare: this phone / cheap / that one
It is the most beautiful place in the country.=It's the most beautiful place in the country.|Say it's number one: it / beautiful place / in the country
My flat is not as big as yours.=My flat isn't as big as yours.|Say it with "not as … as": Your flat is bigger than mine.`,
say:'Compare two places where you have lived or been. Write 70 words.',talk:'Helping somebody choose between two phones',
m:`I know Glasgow and Berlin quite well. Berlin is much bigger, and it has the better trains. In summer it's also hotter than Glasgow, and it doesn't rain as often. Glasgow is smaller, but for me it's friendlier. People talk to you at the bus stop! The music is as good as in Berlin, and the hills are only an hour away. The worst thing is the weather, and the best thing is how people joke about it.`},

{id:'e-a2-3',lv:'A2',t:'Have you ever …?',en:'Experiences, present perfect',can:'Talk about what you have done in your life, and about news.',
g:['have done, or did?',['<b>have</b> or <b>has</b> + the third form: I <b>have seen</b> it. She <b>has gone</b>.','Use it when the time isn\'t important or isn\'t finished: I <b>have been</b> to Spain. (When? I don\'t say.)','Do you say when? Then use the past: I <b>went</b> to Spain <b>in 2019</b>.','<b>ever</b> in questions, <b>never</b> for no. <b>just</b> = a moment ago. <b>already</b> = before you thought. <b>yet</b> = until now, in questions and with not.','Still true now: I\'ve lived here <b>for</b> ten years, <b>since</b> 2015.'],[['Verb','Past','Third form'],['be','was, were','been'],['do','did','done'],['see','saw','seen'],['go','went','gone'],['eat','ate','eaten'],['write','wrote','written'],['break','broke','broken'],['lose','lost','lost'],['forget','forgot','forgotten']]],
w:`experience|something that happened to you
to try|to do something to see if you like it
to break|to make something stop working or fall to pieces
to forget|not to remember
to win|to be first in a game
famous|known by many people
already|before you expected
yet|until now, with "not"
just|a moment ago
ever|at any time in your life
since|from a time in the past until now
for|during a time, such as ten years
twice|two times
once|one time`,
r:{t:'The job interview',x:`Boss: So, have you ever worked in a kitchen?
Leo: Yes, I have. I worked in a pizza place in 2023.
Boss: And have you ever cooked for more than a hundred people?
Leo: Once. It was my cousin's wedding. Nobody has complained yet.
Boss: How long have you lived here?
Leo: Since March. I've already found a flat, but I haven't met many people.
Boss: Good. You'll meet a hundred and twenty on Saturday. Our cook has just broken his arm.`,q:[['Has Leo worked in a kitchen before?',['No, never','Yes, in 2023','Yes, he works in one now'],1],['How long has he lived here?',['Since March','Since 2023','For ten years'],0],['Why do they need him on Saturday?',['It is a wedding','He is famous','The cook is hurt'],2]]},
d:`Have you ever {been} to Scotland?|be
I have {lost} my keys. I can't find them.|lose
She has lived here {since} 2015.|from that year
We have known each other {for} ten years.|how long
I haven't finished {yet}.|until now
He has {just} left. You can still see him!|a moment ago
I {saw} that film last week.|see (careful: last week!)
They {have never/'ve never} eaten fish.|no, not one time in their lives`,
o:`Have you ever seen a ghost?|Ask about their life: you / ever / see / a ghost
I have not read it yet.=I haven't read it yet.|Make it "no", until now: I have read it.
She has worked here for two years.=She's worked here for two years.|Say it's still true: she / work here / two years`,
say:'Write about three things you have done and one you have never done. When did you do them? 70 words.',talk:'Two truths and a lie about your life',
m:`I've been to Iceland twice. The first time was in 2018, and I went with my sister. We saw the northern lights on the last night. I've also met a famous singer, but I didn't know who she was! I've broken my arm once, when I was nine. I fell off a wall. And I've never learned to drive. I've lived in cities since I was a child, so I haven't needed a car yet.`},

{id:'e-a2-4',lv:'A2',t:'You should see a doctor',en:'Health, advice and rules',can:'Say what hurts, give advice and talk about rules.',
g:['should, have to, can',['Advice: <b>should</b>. You <b>should</b> sleep more. You <b>shouldn\'t</b> work today.','A rule or something necessary: <b>have to</b> or <b>must</b>. I <b>have to</b> take this twice a day.','Careful! <b>mustn\'t</b> = it is not allowed. <b>don\'t have to</b> = it is not necessary, but you can.','Allowed or possible: <b>can</b>. In the past: <b>could</b>, <b>had to</b>.','After these words comes the verb with no to and no -s: she <b>should go</b>. But: <b>have to</b>, she <b>has to</b>.'],[['You say','It means'],['You should rest.','It is a good idea.'],['You have to pay.','There is no choice.'],['You don\'t have to pay.','It is free.'],['You mustn\'t smoke here.','It isn\'t allowed.'],['You can sit here.','It is OK.']]],
w:`headache|a pain in your head
stomach|food goes there
throat|the inside of your neck
to hurt|to give you pain
cough|air that comes out of your mouth with a loud noise
fever|when your body is too hot
medicine|you take it when you are ill
chemist|a shop where you buy medicine
appointment|a time to see a doctor
to rest|to do nothing and relax
healthy|well, and good for your body
advice|what somebody says you should do
allowed|you can do it, nobody says no
necessary|you need it`,
r:{t:'At the doctor\'s',x:`Doctor: What's the matter?
Sam: I've got a terrible headache, and my throat hurts. I've had it since Sunday.
Doctor: Have you got a fever?
Sam: A little. Do I have to take antibiotics?
Doctor: No, they don't help with a cold. You should drink a lot and rest. You don't have to stay in bed all day, but you shouldn't go to work this week.
Sam: And what about sport? I've got a match on Saturday.
Doctor: You mustn't do any sport while you have a fever. If it isn't better in three days, you should come back.`,q:[['What does the doctor say about bed?',['He has to stay there all day','He mustn\'t lie down','It isn\'t necessary to stay there all day'],2],['Can Sam play on Saturday if he still has a fever?',['No','Yes','Only for an hour'],0],['When should he come back?',['On Sunday','In three days, if he isn\'t better','Tomorrow'],1]]},
d:`You look tired. You {should} go to bed.|a good idea
It's free. You don't {have} to pay.|not necessary
You {mustn't/must not/can't/cannot} park here. It isn't allowed!|not allowed
She {has} to work on Sundays.|no choice
My head {hurts}.|It gives me pain.
You {shouldn't/should not} eat so much sugar.|a bad idea
Can you give me some {advice}?|What should I do?
Yesterday I {had} to stay at home.|have to, in the past`,
o:`You should drink more water.|Give advice: you / drink / more water
Do I have to wear a tie?|Ask if it's necessary: I / wear / a tie
You do not have to come.=You don't have to come.|Say it isn't necessary: you / come`,
say:'A friend can\'t sleep at night. Give some advice in 70 words.',talk:'At the doctor\'s with a bad cold',
m:`I'm sorry you can't sleep! First, you shouldn't look at your phone in bed. Put it in another room. You should also stop drinking coffee after lunch. That helped me a lot. You don't have to go to bed early, but you should get up at the same time every day, even on Sundays. If it doesn't get better in two or three weeks, you should see a doctor.`},

{id:'e-a2-5',lv:'A2',t:'What was happening?',en:'Telling a story',can:'Tell a story with a beginning, a surprise and an end.',
g:['was doing, and then',['<b>was</b> or <b>were</b> + <b>-ing</b> shows what was going on: I <b>was cooking</b>.','The past simple shows what happened in the middle of it: The phone <b>rang</b>.','Join them with <b>when</b> or <b>while</b>: I was cooking <b>when</b> the phone rang. <b>While</b> I was cooking, the phone rang.','One thing after another is all past simple: I got up, opened the door and saw him.','Order your story: <b>first, then, after that, suddenly, in the end</b>.'],[['Going on','What happened'],['I was walking home','when it started to rain.'],['They were sleeping','when the dog barked.'],['While she was reading,','the light went out.'],['What were you doing','when I called?']]],
w:`suddenly|fast, and a surprise
while|during the time that something happens
to happen|to take place
to fall|to go down to the ground
to hear|to notice with your ears
to shout|to speak very loudly
strange|not normal
dark|without light
afraid|you think something bad will happen
surprised|you did not expect it
to hide|to go where nobody can see you
noise|a sound, often not a nice one
outside|not in the house
in the end|finally, after everything`,
r:{t:'The noise upstairs',x:`It was a dark evening in November. I was reading in the kitchen, and my partner was having a bath. Suddenly I heard a noise upstairs. Somebody was walking around!
I took a big spoon, because I couldn't find anything better. While I was going up the stairs, the noise stopped. I opened the bedroom door and shouted, "Who's there?"
Nobody answered. Then I saw two green eyes under the bed. It was the neighbours' cat, and she was eating my sandwich. She wasn't afraid of me at all. She probably thought the spoon was for her.`,q:[['What was the writer doing when the noise started?',['Having a bath','Cooking','Reading'],2],['When did the noise stop?',['While the writer was going upstairs','When the cat saw the spoon','In the morning'],0],['What was the cat doing?',['Sleeping','Eating','Hiding from a dog'],1]]},
d:`I {was} sleeping when you called.|be
They were {playing} football when it started to rain.|play
While I was cooking, the phone {rang}.|ring
What {were} you doing at eight?|be
She fell while she was {running}.|run
{Suddenly} the light went out. What a surprise!|S…
I {heard} a strange noise.|hear
He was driving home {when} he saw the dog.|w…`,
o:`I was reading when the phone rang.|Join with "when": I was reading. The phone rang.
What were you doing at midnight?|Ask what was going on: what / you / do / at midnight
She was not listening.=She wasn't listening.|Make it "no": She was listening.`,
say:'Tell a true or invented story about a surprise. What was happening, and what happened then? 80 words.',talk:'Telling the police what you saw',
m:`Last summer I was sitting on a beach with my sister. The sun was shining, and everybody was swimming or sleeping. Suddenly a big bird came down and took my sister's hat! She jumped up and ran after it. While she was running, people started to laugh and shout. The bird flew over the water and dropped the hat next to an old man who was swimming. He put it on, waved, and swam on. In the end he brought it back, and we bought him an ice cream.`},

{id:'e-b1-1',lv:'B1',t:'If it rains',en:'Conditions and results',can:'Talk about what happens if something else happens.',
g:['if, unless, when',['Always true: <b>if</b> + present, present. If you heat ice, it <b>melts</b>.','Possible in the future: <b>if</b> + present, <b>will</b>. If it <b>rains</b>, we\'<b>ll stay</b> in. Never put will straight after if.','<b>when</b> = it will happen. <b>if</b> = perhaps.','<b>unless</b> = if not: We\'ll go <b>unless</b> it rains.','The same rule works after <b>when, before, after, until, as soon as</b>: I\'ll call you when I <b>arrive</b>.','Not real now: <b>if</b> + past, <b>would</b>. If I <b>had</b> more time, I <b>would learn</b> the piano.'],[['How real?','Sentence'],['always','If I eat nuts, I get ill.'],['possible','If you hurry, you\'ll catch the bus.'],['not real','If I won a million, I\'d buy a boat.'],['advice','If I were you, I\'d say sorry.']]],
w:`unless|if not
as soon as|at the moment when
to afford|to have enough money for something
to depend on|to be decided by something else
to avoid|to keep away from
to improve|to get better, or make better
to waste|to use more than you need
rubbish|things you throw away
to recycle|to use old material again
environment|the air, water and land around us
climate|the normal weather over many years
to prevent|to stop something before it happens
to cause|to make something happen
result|what happens because of something`,
r:{t:'The repair café',x:`Once a month, twelve volunteers meet in an old school in Leith. If your toaster is broken, they will try to repair it. If they can't, you will at least know why.
"Most things aren't really broken," says Maggie, who is seventy-four and used to build radios. "If people opened them, they would see one loose wire. But nobody opens things any more."
You don't pay unless a new part is needed. There is only one rule: you have to stay and watch. "If we just did it for them, they'd learn nothing," says Maggie. "And they'd miss the cake."
The café prevents about a tonne of rubbish a year. That isn't much. But as soon as you have repaired one lamp, you look at every other lamp differently.`,q:[['When do visitors have to pay?',['Always','Only if a new part is needed','Only if the repair works'],1],['Why do visitors have to stay?',['So that they learn something','Because there isn\'t enough staff','To help with the cake'],0],['What does Maggie say about most things?',['They are too old','They can\'t be opened','The problem is small'],2]]},
d:`If it {rains} tomorrow, we'll stay at home.|rain
I'll call you when I {arrive/get} there.|The future, but after "when"
If I had more money, I {would/'d} travel more.|not real
We'll be late {unless} we leave now.|if not
If I {were/was} you, I'd talk to her.|be: advice
What would you do if you {lost} your phone?|lose: not real
If you {heat} ice, it melts.|always true
It {depends} on the weather.|We don't know yet. d…`,
o:`If I had a garden, I would grow tomatoes.=If I had a garden, I'd grow tomatoes.=I would grow tomatoes if I had a garden.=I'd grow tomatoes if I had a garden.|Say it with if: I don't have a garden, so I don't grow tomatoes.
We will miss the train unless we hurry.=We'll miss the train unless we hurry.=Unless we hurry, we will miss the train.=Unless we hurry, we'll miss the train.|Say it with "unless": We will miss the train if we don't hurry.
What would you do if you won a million pounds?|Ask about something not real: what / you / do / win a million pounds`,
say:'What would you change if you ran your town for a year, and what would happen then? 100 words.',talk:'Deciding with a friend what to do if the weather is bad',
m:`If I ran my town for a year, I would start with the buses. At the moment the last one leaves at half past eight, so nobody can go to the cinema unless they have a car. If there were a bus at eleven, more people would go out in the evening, and the cafés would stay open longer. I would also close the market square to traffic on Saturdays. If people could sit there in peace, they'd stay and talk. Of course, it depends on the money. But if we don't try something soon, the young people will leave.`},

{id:'e-b1-2',lv:'B1',t:'I used to …',en:'Then and now',can:'Describe habits in the past and how things have changed.',
g:['used to, be used to, get used to',['<b>used to</b> + verb: true in the past, but not now. I <b>used to smoke</b>. We <b>didn\'t use to have</b> a phone.','<b>be used to</b> + thing or -ing: it is normal for me. I\'<b>m used to getting</b> up early.','<b>get used to</b>: it is becoming normal. You\'ll <b>get used to</b> it.','A longer change up to now: <b>have been</b> + -ing. I\'<b>ve been learning</b> English for a year.','It had happened before another past thing: <b>had</b> + third form. When I arrived, she <b>had left</b>.'],[['You say','It means'],['I used to live here.','I don\'t live here now.'],['I\'m used to the noise.','It\'s normal for me.'],['I\'m getting used to it.','It\'s slowly becoming normal.'],['I\'ve been waiting for an hour.','I started an hour ago, and I\'m still waiting.'],['The film had started.','It started before we came.']]],
w:`childhood|the time when you are a child
neighbourhood|the streets around your home
habit|something you do regularly without thinking
to grow up|to become an adult
to remember|to keep in your mind
to remind|to make somebody remember
nowadays|in our time
to disappear|to go away so that nobody can see it
to miss|to be sad because somebody or something isn't there
generation|all the people of about the same age
technology|machines and computers
to replace|to take the place of something
several|more than two, but not many
at first|in the beginning`,
r:{t:'Letters in a shoebox',x:`When my grandmother died, we found a shoebox with more than two hundred letters. My grandfather had written them while he was working on a ship. She had never told us about them.
People used to wait weeks for an answer. In one letter he asks whether the baby has been born yet. By the time he read the reply, my mother was already two months old.
I've been reading one letter a week since January. At first I wasn't used to his handwriting, but now I can hear his voice in it. He used to end every letter with the same words: "Nothing new here. Write soon."
Nowadays I get forty messages a day. I don't think anybody will find them in a shoebox.`,q:[['When did the family find out about the letters?',['When the grandfather was on a ship','After the grandmother\'s death','In January'],1],['Why was the baby already two months old?',['The post was slow','The grandmother had forgotten to write','He didn\'t open the letter'],0],['What was difficult at first?',['Finding time','The language','Reading the handwriting'],2]]},
d:`I {used} to play football, but I don't any more.|in the past, not now
We didn't {use} to have a computer.|careful after didn't!
I'm used to {getting} up early.|get
How long have you {been} learning English?|up to now
When we arrived, the film {had} already started.|It started before.
It's strange at first, but you'll {get} used to it.|become
This song {reminds} me of my school.|make somebody remember
I grew {up} in a small village.|become an adult`,
o:`There used to be a cinema here.|Say it with "used to": In the past there was a cinema here.
I have been waiting for an hour.=I've been waiting for an hour.|Say it in one sentence: I started to wait an hour ago. I'm still waiting.
She had left when I arrived.=She had already left when I arrived.=When I arrived, she had left.=When I arrived, she had already left.|Join with "when", and show what came first: She left. Then I arrived.`,
say:'What did you use to do as a child that you don\'t do now? What have you got used to since then? 110 words.',talk:'Talking with an older person about how life has changed',
m:`When I was a child, I used to spend whole days outside. We didn't use to have phones, so my mother simply shouted from the window when dinner was ready. By the time I was twelve, I had climbed every tree in the neighbourhood.

Nowadays I sit at a desk for most of the day. At first I hated it, but I've got used to it, and I've been going for a walk every lunchtime since last year. What I really miss is being bored. We used to invent the strangest games because there was nothing else to do. Now I reach for my phone as soon as I have to wait for a bus. It's a habit I'm trying to break.`},

{id:'e-b1-3',lv:'B1',t:'The woman who …',en:'People and things, in more detail',can:'Explain exactly which person or thing you mean.',
g:['who, which, that, where, whose',['<b>who</b> for people, <b>which</b> for things, <b>that</b> for both. <b>where</b> for places, <b>whose</b> for what belongs to somebody.','You can leave out who, which or that when another subject follows: the book <b>(that)</b> I read. But: the woman <b>who</b> lives here.','Extra information stands between commas, and there you can\'t use that: My brother<b>, who lives in Rome,</b> is a cook.','Don\'t repeat the thing: the film that I saw <s>it</s>.'],[['For','Word','Example'],['people','who / that','the man who called'],['things','which / that','a key that fits'],['places','where','the town where I was born'],['belonging','whose','a girl whose dog is famous'],['leave it out','(nothing)','the song I like']]],
w:`to describe|to say what something is like
to belong to|to be somebody's
colleague|a person you work with
stranger|a person you don't know
customer|a person who buys something
owner|the person that something belongs to
tool|a thing that helps you do a job
to invent|to make something that did not exist before
to mention|to say something in a few words
purpose|what something is for
useful|helpful for doing something
reliable|you can trust it to work
to recommend|to say that something is good for somebody
whose|belonging to which person`,
r:{t:'Lost and found',x:`The office where London's buses send everything that people leave behind is under an ordinary street. Three hundred objects arrive every day.
Most of them are things you would expect: phones, umbrellas, and single gloves, which nobody ever asks about. But there have also been a wedding dress, a box of glass eyes, and an urn whose owner came back for it after two years.
Dev, who has worked here since 2009, says he can often guess what the owner is like. "There was a bag that had nothing in it except forty spoons. The man who came for it was a musician. He played them."
Things that nobody collects within three months are sold, and the money goes to charity. Dev has bought only one: an umbrella. "I left it on the bus the next day," he says.`,q:[['What happens to single gloves?',['They are sold the next day','Nobody asks about them','Dev takes them home'],1],['Who was the owner of the spoons?',['A cook','A bus driver','A musician'],2],['What happens after three months?',['Things are sold for charity','Things are thrown away','The owner has to pay'],0]]},
d:`The man {who/that} lives next door is a pilot.|people
I need a key {that/which} opens this door.|things
This is the house {where} I was born.|place
I met a girl {whose} father is an actor.|belonging to her
My phone, {which} is only a year old, has stopped working.|a thing, between commas
Is this the film {that/which} you told me about?|a thing
The woman {who/that} called didn't leave her name.|people
Who does this bag {belong} to?|Whose bag is it?`,
o:`The woman who lives upstairs plays the piano.=The woman that lives upstairs plays the piano.|Make one sentence: The woman plays the piano. She lives upstairs.
This is the book I told you about.=This is the book that I told you about.=This is the book which I told you about.|Make one sentence: This is the book. I told you about it.
That is the café where we met.=That's the café where we met.|Make one sentence: That is the café. We met there.`,
say:'Describe a person who was important to you and an object you would never throw away. 110 words.',talk:'Describing something you lost at a lost property office',
m:`The person who taught me to cook was our neighbour, Mrs Novak. She lived in the flat below ours, which always smelled of onions. She never used a recipe that was written down. "The soup tells you," she used to say.

When she moved away, she gave me the wooden spoon that she had brought from her village as a young woman. It's burnt on one side, and one corner is missing. I own better spoons, but this is the one I use when I cook for people I like. I have a friend whose children think it's magic. I've never told them that it isn't.`},

{id:'e-b1-4',lv:'B1',t:'Made in …',en:'How things are made, the passive',can:'Describe processes and report news when it isn\'t important who did it.',
g:['It is made, it was found',['Use the <b>passive</b> when what happens matters more than who does it: <b>be</b> + third form.','Now: Tea <b>is grown</b> in India. Past: The bike <b>was stolen</b>. News: Two people <b>have been hurt</b>. Later: It <b>will be repaired</b>.','Is the person important? Add <b>by</b>: It was written <b>by</b> a child.','With can, must, should: It <b>can be seen</b> from space.','Somebody does a job for you: <b>have something done</b>. I <b>had my hair cut</b>.','Don\'t use it everywhere. "I lost it" is more honest than "It was lost".'],[['Who does it','What happens'],['They make it here.','It is made here.'],['Somebody stole it.','It was stolen.'],['They are building a bridge.','A bridge is being built.'],['They have closed the road.','The road has been closed.'],['You must wash it.','It must be washed.']]],
w:`to produce|to make, often in large numbers
factory|a building where things are made by machines
to deliver|to bring something to a house or shop
to build|to make a house or a bridge
to steal|to take what isn't yours
to damage|to hurt a thing, not a person
to discover|to find something nobody knew about
to collect|to bring things together, or to fetch
material|what something is made of
wood|it comes from trees
wool|it comes from sheep
step|one part of a process
to dry|to become free of water
to grow|to get bigger, or to keep plants`,
r:{t:'From sheep to jumper',x:`In spring the sheep are brought down from the hills, and their wool is cut. This doesn't hurt them. In fact, they look rather pleased afterwards.
First the wool is washed to remove the dirt. Then it is dried and combed until all the hairs lie in the same direction. After that, it is spun into long threads and dyed. In the past, colours were made from plants, and a soft yellow can still be made from onion skins.
Finally, the threads are knitted into a jumper. A machine needs about forty minutes. My aunt, who doesn't like to be hurried, needs six weeks.
Most jumpers today aren't made of wool at all, but of plastic. They are cheaper, and they can be washed at any temperature. But no sheep has ever looked pleased about one.`,q:[['What happens straight after washing?',['The wool is dyed','The wool is knitted','The wool is dried and combed'],2],['What can onion skins be used for?',['Making a yellow colour','Cleaning the wool','Feeding the sheep'],0],['What are most jumpers made of today?',['Wool','Plastic','Cotton'],1]]},
d:`This cheese is {made} in France.|make
My bike {was} stolen last night.|past
The letter was written {by} a child.|who did it
The road has {been} closed since Monday.|news
It can be {seen} from the train.|see
I had my hair {cut} yesterday. The hairdresser did it.|cut
The old school is {being} repaired at the moment.|right now
The results will be {sent} next week.|send`,
o:`The window was broken.|Say it without the person: Somebody broke the window.
English is spoken here.|Say it without the person: People speak English here.
The bridge was built in 1890.=The bridge was built in 1890.|Say it without the person: They built the bridge in 1890.`,
say:'Explain in 100 words how something is made, repaired or cooked. Use first, then, after that and finally.',talk:'Reporting a stolen bike',
m:`Good bread needs only four things: flour, water, salt and time. First the flour is mixed with warm water and a little yeast. Then salt is added, and the dough is kneaded for about ten minutes, until it is smooth. After that, it is covered and left in a warm place. It mustn't be hurried, because most of the taste is made while nothing seems to happen. When the dough has doubled in size, it is shaped and put into a very hot oven. Finally, the loaf is taken out and left to cool. In my family, this last step is usually ignored.`},

{id:'e-b1-5',lv:'B1',t:'She said that …',en:'Reporting what people say, and polite questions',can:'Pass on what somebody said, and ask politely.',
g:['He said he was tired',['When you report, the verb usually goes one step back: "I <b>am</b> tired." He said he <b>was</b> tired. "I <b>will</b> call." She said she <b>would</b> call.','Is it still true? Then you may leave it: She said she <b>lives</b> in Rome.','<b>say</b> something, <b>tell somebody</b>: He said that … He told <b>me</b> that …','Questions: He asked <b>if</b> I was hungry. She asked where I <b>lived</b>. The order is the order of a normal sentence, and there is no do.','Orders: She told me <b>to wait</b>. He asked me <b>not to shout</b>.','Polite questions work the same way: Could you tell me where the station <b>is</b>?'],[['They said','You report'],['I like it.','She said she liked it.'],['I\'ve lost it.','He said he had lost it.'],['I\'ll help.','She said she would help.'],['Do you smoke?','He asked if I smoked.'],['Where is it?','She asked where it was.'],['Sit down!','He told us to sit down.']]],
w:`to explain|to make something clear
to complain|to say that you are not happy with something
to admit|to say that something bad is true
to deny|to say that something is not true
to refuse|to say no to doing something
to suggest|to give an idea
to warn|to say that something bad might happen
to agree|to think the same
rumour|a story people tell that may not be true
meeting|people come together to talk about work
to interrupt|to speak while somebody else is speaking
whether|if, in a question you report
to wonder|to ask yourself
message|words you send or leave for somebody`,
r:{t:'The meeting I missed',x:`I was ill on Tuesday, so I asked three colleagues what had happened at the meeting.
Tom said that it had been very useful and that everybody had agreed. He told me not to worry.
Priya said nobody had agreed about anything. She explained that the boss wanted to move the office to another floor, and that the designers had refused. She also complained that Tom had interrupted her four times.
Then I asked Mark whether we were really moving. He said he didn't know. He admitted that he had been watching a football match under the table.
In the end I wrote to the boss and asked politely if she could tell me what had been decided. She answered in one line: "I was hoping you could tell me."`,q:[['What did Priya complain about?',['The new floor','Tom interrupted her','The meeting was too short'],1],['Why didn\'t Mark know?',['He was ill','He had left early','He wasn\'t paying attention'],2],['What does the boss\'s answer show?',['She isn\'t sure either','She is angry','The office is moving'],0]]},
d:`He {told} me that he was ill.|say or tell?
She {said} that she was busy.|say or tell?
"I will help you." She said she {would} help me.|will, one step back
He asked me {if/whether} I was hungry.|a yes or no question
Could you tell me where the station {is}?|a polite question
The teacher told us {to} be quiet.|an order
"I have lost my key." He said he {had} lost his key.|have, one step back
She asked him {not} to smoke.|no!`,
o:`She said that she was tired.=She said she was tired.|Report: "I am tired," she said.
He asked me where I lived.=He asked where I lived.|Report: "Where do you live?" he asked me.
Could you tell me what time it is?|Ask politely. Start with "Could you tell me": What time is it?`,
say:'Report a conversation you had or heard recently, including one question. 110 words.',talk:'Passing on a phone message to a colleague',
m:`Yesterday my neighbour rang the bell and asked if I had seen his cat. I said that I hadn't, but that I would look in the garden. He told me that she had been missing since Sunday and that he was starting to worry. Then he wondered whether somebody had been feeding her, because she had been getting heavier and heavier.

I admitted that I had given her a little fish now and then. He looked at me for a while. Then he said that Mrs Lang on the second floor had told him exactly the same. We found the cat an hour later, on Mrs Lang's sofa. She refused to come home.`},

{id:'e-b2-1',lv:'B2',t:'If I had known',en:'Regrets and other lives',can:'Talk about what didn\'t happen and how things would be different.',
g:['would have, wish, and mixed times',['The past can\'t be changed: <b>if + had done, would have done</b>. If I <b>had known</b>, I <b>would have called</b>.','Past cause, result now: If I <b>had taken</b> that job, I <b>would be</b> rich today.','<b>wish</b> or <b>if only</b> + one step back. Now: I wish I <b>knew</b>. Past: I wish I <b>had known</b>. Something annoying: I wish he <b>would stop</b>.','<b>should have</b>: it was a good idea, but it didn\'t happen. <b>needn\'t have</b>: you did it, and it wasn\'t necessary.','Without if, more formal: <b>Had I known</b>, I would have called.'],[['What really happened','What you say'],['I didn\'t set an alarm.','I should have set an alarm.'],['I don\'t speak Greek.','I wish I spoke Greek.'],['I left school at 15.','If only I hadn\'t left school.'],['You brought food. We had plenty.','You needn\'t have brought food.'],['I missed the flight, so I\'m here.','If I hadn\'t missed it, I wouldn\'t be here.']]],
w:`to regret|to be sorry about something you did
opportunity|a chance to do something
coincidence|when two things happen together by accident
to turn out|to be in the end, often as a surprise
to end up|to come to a place or situation you did not plan
consequence|what follows from an action
to realise|to suddenly understand
to blame|to say that somebody is the reason for something bad
in hindsight|now that we know what happened
otherwise|if not
fortunate|lucky
to take for granted|to forget how good something is because you always have it
to make up for|to do something good after something bad
fate|a power that some people think decides everything`,
r:{t:'The wrong platform',x:`In 1998 Helen Marsh was supposed to start a job in Leeds. She had been offered it in writing, she had rented a room, and she was standing on the right platform. Then she noticed that her suitcase was standing on the other one.
"If I had been one minute faster, I would have caught the train," she says. "As it was, I missed it and sat down next to a man who was eating a boiled egg." He turned out to be looking for somebody to run a small theatre on the coast.
She has now been there for more than twenty-five years. She doesn't believe in fate, though. "People say it was meant to be. Nonsense. If my suitcase hadn't been so heavy, I'd have had it with me, and I'd be retired from an insurance company by now. Perhaps I'd be telling you how lucky I was to catch that train."
Does she wish she had gone to Leeds? "I wish I knew what the office looked like. That's all."`,q:[['Why did she miss the train?',['She was at the wrong station','She went back for her suitcase','The man spoke to her'],1],['What does she think about fate?',['It doesn\'t exist. She\'d have been content in another life, too','It brought her to the theatre','It works only for lucky people'],0],['What does she regret?',['Not going to Leeds','Losing her suitcase','Hardly anything'],2]]},
d:`If I had {known}, I would have helped.|know
She wouldn't {have} come if you hadn't called.|the past
I wish I {had} more time. I'm always busy.|now
I wish I {had} listened to you last year.|the past
You {should} have told me! Why didn't you?|It was a good idea.
If you hadn't helped me, I {would/'d} still be there now.|result now
{Had} we left earlier, we would have caught the plane.|without "if"
We had lots of food. You {needn't/didn't need to} have cooked.|not necessary`,
o:`If I had seen you, I would have said hello.=If I'd seen you, I would have said hello.=If I had seen you, I'd have said hello.=I would have said hello if I had seen you.|Say it with if: I didn't see you, so I didn't say hello.
I wish I had not sold my guitar.=I wish I hadn't sold my guitar.|Say it with "I wish": I regret selling my guitar.
We should have booked a table.|Say it with "should have": It was a mistake not to book a table.`,
say:'Write about a small moment that changed a lot for you. What would your life be like if it hadn\'t happened? 150 words.',talk:'Talking with an old friend about decisions you made',
m:`I only learned to programme because I broke my leg. I was nineteen, and I had planned to spend the summer working on a campsite in France. Two days before I was due to leave, I fell down three perfectly ordinary steps.

If I hadn't been stuck on the sofa for eight weeks, I would never have opened the book that my brother had left lying there. It was about writing games, and it was terribly dull. But I had nothing else to do, and by August I had made a small, ugly spaceship that could shoot.

I sometimes wonder what would have happened otherwise. I might have stayed in France. I might be speaking better French, and I'd certainly have a better tan. I don't regret it, though I do wish I had kept that first game. And my brother has never let me forget that I still owe him a book.`},

{id:'e-b2-2',lv:'B2',t:'It must have been the cat',en:'How sure are you?',can:'Guess, doubt and draw conclusions, about now and about the past.',
g:['must, might, can\'t',['Nearly sure that yes: <b>must</b>. She\'s not answering. She <b>must be</b> asleep.','Nearly sure that no: <b>can\'t</b>. That <b>can\'t be</b> Tom. He\'s in Spain. (Not mustn\'t!)','Possible: <b>might, may, could</b>. It <b>might be</b> broken.','About the past: add <b>have</b> + third form. He <b>must have forgotten</b>. They <b>can\'t have left</b>. It <b>might have rained</b>.','Other ways: <b>It\'s likely that …</b>, <b>He\'s bound to …</b> (certain), <b>It seems that …</b>, <b>apparently</b> (I heard it).'],[['How sure','Now','Past'],['99% yes','It must be true.','It must have been true.'],['50%','It might be true.','It might have been true.'],['99% no','It can\'t be true.','It can\'t have been true.']]],
w:`evidence|facts that show something is true
to assume|to think something is true without checking
likely|probably going to happen
apparently|as far as I've heard
obvious|easy to see or understand
witness|a person who saw what happened
suspect|a person the police think did it
to prove|to show that something is certainly true
bound to|certain to
doubt|the feeling that something may not be true
to work out|to find the answer by thinking
clue|something small that helps you find the answer
plausible|sounds as if it could be true
to rule out|to decide that something is not possible`,
r:{t:'Who ate the wedding cake?',x:`At half past nine the cake was still complete. At ten, a piece the size of a brick was missing.
The kitchen has two doors. The one to the garden was locked from the inside, so nobody can have come in that way. The bride's uncle must have been near the other one, because he remembers hearing the clock strike. He saw no one. He may, of course, have been asleep. His glasses were found in the fruit salad.
Suspicion first fell on the children. But the missing piece came from the top layer, almost two metres above the floor. They couldn't have reached it without a chair, and the chairs were all in the hall.
There was one more clue: the piece hadn't been cut. It had been pulled off, and there were two small scratches in the icing. At that point the groom went rather quiet. "We might have to talk about my parrot," he said.`,q:[['Why can\'t somebody have come from the garden?',['The uncle would have seen them','There is no garden door','The door was locked from the inside'],2],['Why were the children ruled out?',['They couldn\'t reach the top','They were asleep','They don\'t like cake'],0],['What makes the parrot plausible?',['It was seen in the kitchen','The piece was pulled off, with scratches in the icing','It had escaped the day before'],1]]},
d:`She isn't answering. She {must} be asleep.|almost sure: yes
That {can't/cannot/couldn't} be Tom. He's in Spain!|almost sure: no
I'm not sure. It {might/may/could} rain later.|possible
He must have {forgotten} the meeting.|forget
They can't {have} left already. The lights are on.|the past
It's {bound} to go wrong. I'm certain.|certain to
We can {rule} out an accident.|decide it isn't possible
There isn't enough {evidence} to prove it.|facts that show it`,
o:`He must have missed the bus.|Say it with "must have": I'm almost sure he missed the bus.
She might have lost her phone.=She may have lost her phone.=She could have lost her phone.|Say it with one of might, may, could: It's possible that she lost her phone.
They cannot have seen us.=They can't have seen us.=They couldn't have seen us.|Say it with "can't have": I'm almost sure they didn't see us.`,
say:'You come home and the kitchen is a mess, the window is open, and a shoe is missing. What happened? 140 words of guesses and conclusions.',talk:'Two detectives go through the clues',
m:`The window was open when I came home, but it can't have been a burglar. My laptop was still on the table, and no burglar would have left that and taken one shoe.

It might have been the wind. There had been a storm in the afternoon, and I may not have closed the window properly. That would explain the broken cup and the flour all over the floor. It doesn't explain the shoe, though, and wind doesn't usually leave footprints. There were four of them, small and rather deep, and they led from the flour to the sofa.

So it must have been an animal, and it can't have been a cat, because cats don't steal shoes. The neighbours have recently got a young dog. Apparently it is "very well behaved". I haven't been able to prove anything yet, but it was wearing a white nose when I passed it this morning.`},

{id:'e-b2-3',lv:'B2',t:'Stop to think, stop thinking',en:'Verbs that go together',can:'Join verbs correctly, and hear the difference.',
g:['to do or doing?',['After <b>enjoy, avoid, finish, mind, suggest, risk, keep</b>: <b>-ing</b>. I enjoy <b>cooking</b>.','After <b>want, decide, hope, agree, refuse, manage, afford</b>: <b>to</b>. I decided <b>to stay</b>.','After a preposition always <b>-ing</b>: good <b>at cooking</b>, <b>without saying</b> goodbye, I look forward <b>to seeing</b> you.','Some change their meaning. I <b>stopped to smoke</b> (I made a break for it). I <b>stopped smoking</b> (never again). <b>Remember to lock</b> it! I <b>remember locking</b> it.','<b>make</b> and <b>let</b> + person + verb alone: She <b>made me laugh</b>. They <b>let him go</b>.'],[['With to','With -ing'],['I forgot to call her. (I didn\'t call)','I\'ll never forget meeting her. (I did)'],['I tried to open it. (I couldn\'t)','Try pressing this button. (see if it helps)'],['I regret to say … (bad news)','I regret saying it. (I\'m sorry I did)'],['She went on to win. (next, she won)','She went on talking. (she didn\'t stop)']]],
w:`to manage to|to succeed in doing something hard
to keep doing|to continue, or do again and again
to look forward to|to be happy about something in the future
to mind|to have a problem with something
to put off|to do something later than you should
to give up|to stop trying, or stop a habit
to be worth|to be good enough for the time or money
to succeed in|to reach what you wanted
to insist on|to say firmly that it must be so
to get rid of|to throw away or remove
effort|the energy you need to do something
tempting|so nice that it is hard to say no
deadline|the last day on which you can finish
willpower|the strength to do what you decided`,
r:{t:'How to put things off properly',x:`I have been meaning to write this text since Monday. On Monday I decided to start by tidying my desk. It's impossible to think at an untidy desk. While tidying it, I came across some old photos, and it would have been rude not to look at them.
On Tuesday I managed to write a title. I then stopped to make tea, and I regret to say that the tea took three hours.
People who put things off aren't lazy. We work extremely hard, only never at the right thing. The night before a deadline, I have been known to clean the oven. I don't enjoy cleaning the oven. But compared with writing, it has one great advantage: you can tell when it's finished.
Psychologists suggest starting with five minutes. It's worth trying. After five minutes you usually go on working, because stopping would also take effort. I tried it today, and it worked. The oven, however, looks terrible.`,q:[['What does the writer say about people who put things off?',['They are busy with the wrong things','They have no willpower','They enjoy housework'],0],['Why does cleaning the oven feel better than writing?',['It is easier','It helps you think','You know when it is done'],2],['What do psychologists suggest?',['Working at night','Beginning with five minutes','Tidying the desk first'],1]]},
d:`I enjoy {cooking} for friends.|cook
She decided {to stay} at home.|stay
I'm looking forward to {seeing} you.|see
He left without {saying} goodbye.|say
Remember {to lock} the door when you leave!|lock
I stopped {smoking} five years ago, and I feel great.|smoke
The film made me {cry}.|cry
It's not worth {waiting}. He isn't coming.|wait`,
o:`I remember meeting her in Paris.|Say it with "I remember": I met her in Paris, and I haven't forgotten it.
Would you mind opening the window?|Ask politely with "Would you mind": open the window
They did not let us leave.=They didn't let us leave.|Say it with "let": We weren't allowed to leave. They said no.`,
say:'Describe a habit you have given up, or would like to. What did you try? 140 words.',talk:'Persuading a friend to take up a hobby with you',
m:`For years I couldn't fall asleep without reading the news. I kept telling myself that it was important to be informed. In truth I was lying in the dark at one in the morning, learning about a bridge in a country I couldn't have found on a map.

I tried to stop several times. I tried deleting the apps, but I simply went on reading in the browser. What finally helped was embarrassingly simple. I bought an alarm clock for eight pounds and began leaving my phone in the kitchen. The first week was horrible. I remember lying there and not knowing what to do with my thumbs.

I haven't succeeded in giving it up completely. On bad days I still find myself standing in the kitchen at midnight in bare feet. But the floor is cold, and it turns out that very little news is worth cold feet.`},

{id:'e-b2-4',lv:'B2',t:'Although, despite, however',en:'Linking ideas',can:'Build an argument that is easy to follow.',
g:['Little words that steer the reader',['<b>although, even though, whereas, while</b> join two sentences: <b>Although</b> it was late, we went out.','<b>despite, in spite of, because of, due to</b> take a noun or -ing: <b>Despite</b> the rain … <b>Despite being</b> tired …','<b>however, nevertheless, therefore, moreover</b> start a new sentence and need a comma: It was late. <b>However,</b> we went out.','<b>so that</b> or <b>in order to</b> give a purpose: I whispered <b>so that</b> nobody would hear.','One link per idea is enough. If every sentence begins with moreover, nothing stands out.'],[['You want to','With a sentence','With a noun','New sentence'],['show contrast','although, whereas','despite','However,'],['give a reason','because, since, as','because of, due to','—'],['show a result','so','—','Therefore, As a result,'],['add a point','and','as well as','In addition, Moreover,']]],
w:`although|but, at the start of the other half
despite|it doesn't stop it, with a noun after it
however|but, at the start of a new sentence
therefore|for this reason
whereas|but, when you compare two things
moreover|and also, in formal writing
due to|because of
argument|a reason for or against something
point of view|the way somebody sees a question
to claim|to say something is true without proving it
to support|to give reasons for, or to help
to outweigh|to be more important than
drawback|a disadvantage
on balance|after thinking about both sides`,
r:{t:'Four days a week',x:`In 2022, sixty-one British companies let their staff work four days a week for the same pay. Although many managers had been nervous, most of the companies kept the new week when the six months were over.
Supporters point out that people were less stressed and that fewer of them left. Moreover, sales did not fall. Despite working fewer hours, staff got about as much done, mainly because meetings became shorter.
Critics are not convinced. The companies had volunteered, they say, and were therefore more likely to succeed. Most of them were offices, whereas a hospital cannot simply have shorter nights. A nurse who works a day less has to be replaced by another nurse.
Both sides have a point. What the trial shows is not that everybody can work four days. It shows that a surprising amount of the fifth one was spent in meetings.`,q:[['What happened to most companies after the trial?',['They went back to five days','They kept four days','They cut the pay'],1],['Why do critics doubt the result?',['The companies weren\'t typical','The trial was too long','Sales had fallen'],0],['What is the writer\'s conclusion?',['Everybody should work four days','The critics are wrong','Much of the fifth day wasn\'t really needed in those companies'],2]]},
d:`{Although/Though} it was raining, we went for a walk.|A…, two sentences in one
{Despite} the rain, we went for a walk.|D…, one word before a noun
It was expensive. {However}, it was worth it.|but, in a new sentence
The match was cancelled {because} of the snow.|the reason
I like tea, {whereas} my brother drinks only coffee.|compare. w…
He wrote it down {so} that he wouldn't forget.|the purpose
Despite {being} tired, she finished the race.|be
The advantages {outweigh} the drawbacks.|are more important than`,
o:`Although he was ill, he went to work.=He went to work although he was ill.|Join with "although": He was ill, but he went to work.
Despite the noise, I slept well.=I slept well despite the noise.|Say it with "despite": It was noisy, but I slept well. (the noise)
The flight was cancelled because of the storm.=Because of the storm, the flight was cancelled.|Say it with "because of": There was a storm, so the flight was cancelled.`,
say:'Should everybody work four days a week? Give two reasons for and two against, then your view. 160 words.',talk:'A debate: should shops open on Sundays?',
m:`The idea of a four-day week sounds almost too good to be true, and for some people it is.

There is a strong case for it in offices. People who have a day to recover make fewer mistakes, and a shorter week forces everybody to ask which meetings are really necessary. In addition, companies that offer it find new staff more easily.

However, not all work can be squeezed. A bus driver can't drive five days' worth of passengers in four, and a carer can't wash somebody faster without treating them badly. If these jobs kept five days while office staff had four, we would create a new kind of unfairness. Somebody would also have to pay for the extra staff.

On balance, I support shorter hours, although not as one rule for all. Where the work allows it, companies should try. Where it doesn't, people should at least be paid better for it, since their fifth day clearly can't be replaced by shorter meetings.`},

{id:'e-b2-5',lv:'B2',t:'Put it another way',en:'Phrasal verbs, and formal or friendly',can:'Choose words that fit the person you are writing to.',
g:['Two Englishes in one',['English often has two words: a short one for talking (<b>find out, put off, get</b>) and a longer one for formal writing (<b>discover, postpone, receive</b>).','A <b>phrasal verb</b> is a verb with a small word: <b>give up, look after</b>. The small word changes the meaning.','With a pronoun, the small word goes last: turn <b>it</b> off. With a noun, both work: turn off the light, turn the light off.','Some never split: look after <b>him</b>, get over <b>it</b>, run into <b>her</b>.','Formal writing avoids short forms (don\'t), slang and very direct orders. Friendly writing avoids "I would like to inform you".'],[['Friendly','Formal'],['get','receive, obtain'],['ask for','request'],['put off','postpone'],['look into','investigate'],['deal with','handle'],['sorry','we apologise'],['Can you …?','I would be grateful if you could …'],['Thanks for your email.','Thank you for your enquiry.']]],
w:`to find out|to get information
to look into|to try to learn the truth about a problem
to call off|to decide that a planned event won't happen
to carry on|to continue
to run out of|to have nothing left
to get on with|to have a good relationship with
to come up with|to think of an idea
to turn down|to say no to an offer
to let down|to disappoint somebody who trusted you
to sort out|to solve a problem or put things in order
to postpone|to move to a later date, formal
to request|to ask for, formal
to inform|to tell, formal
enquiry|a question to a company, formal`,
r:{t:'Two emails from the same person',x:`To: Ben
Hi Ben, bad news, I'm afraid. We've had to call off Saturday. The boiler's packed up, and we've run out of money for the month, so there's no way we can feed twenty people. I feel awful about letting everyone down. Can you think of somewhere else we could all meet? You always come up with something. Lucy x

To: Northern Heating Ltd
Dear Sir or Madam,
I am writing with regard to the boiler which your company installed on 12 October. It stopped working this morning, and we are currently without heating or hot water. I would be grateful if you could send an engineer as soon as possible, and if you could confirm that the repair is covered by the guarantee.
I must point out that there are two small children in the household.
Yours faithfully,
Lucy Reid`,q:[['What does "packed up" mean here?',['Stopped working','Been put in a box','Become too expensive'],0],['Why does she mention the children to the company?',['To be friendly','To explain who broke it','To show that it is urgent'],2],['What does she ask Ben to do?',['Repair the boiler','Suggest another place','Lend her money'],1]]},
d:`We've run {out} of milk. There's none left.|nothing left
I need to find {out} when the train leaves.|get information
They turned my offer {down}. They said no.|refuse
Can you look {after} the cat while I'm away?|take care of
The light is on. Please turn it {off}.|stop it
I don't get {on} with my boss. We always argue.|have a good relationship
The meeting has been put {off} until Monday.|postpone
She came up {with} a brilliant idea.|think of`,
o:`Please turn it off.=Turn it off, please.|Say it with "it": Please turn off the radio.
They called the match off because of the snow.=They called off the match because of the snow.|Say it with "call off": They cancelled the match because of the snow.
I would be grateful if you could send me the form.=I'd be grateful if you could send me the form.|Make it formal. Start with "I would be grateful": Can you send me the form?`,
say:'You can\'t come to an appointment. Write two short messages about it: one to a friend, one to a company. 120 words in all.',talk:'First you complain to a friend, then you call the company',
m:`Hi Mia! So sorry, but I can't make it on Thursday after all. Something's come up at work, and I can't get out of it. Could we put it off till next week? I'll bring cake to make up for it. Promise! Sam

Dear Ms Ward,

I am writing with regard to our appointment on Thursday 14 May at 3 pm. Unfortunately, I am no longer able to attend because of an urgent matter at work.

I apologise for the short notice and would be grateful if we could postpone the meeting to the following week. I am available on Tuesday or Wednesday after 2 pm. Please let me know whether either of these would suit you.

Yours sincerely,
Sam Reid`},

{id:'e-c1-1',lv:'C1',t:'Never have I seen',en:'Emphasis through word order',can:'Move words to the front for emphasis, without sounding strange.',
g:['Turning the sentence round',['When a <b>negative or limiting</b> phrase comes first, the verb and subject swap, as in a question: <b>Never have I</b> seen such a mess. <b>Rarely does she</b> complain.','This happens after <b>never, rarely, seldom, hardly … when, no sooner … than, not only … but also, only then, only after, under no circumstances, not until</b>.','With only after or not until, the swap comes in the <b>second</b> part: Only after he left <b>did I</b> understand.','Places can come first too, with no do: On the wall <b>hung a portrait</b>.','Use it in speeches, stories and formal writing. In a message to a friend it sounds like a joke, and that can be the point.'],[['Plain','With emphasis'],['I have never been so bored.','Never have I been so bored.'],['He not only lied, he enjoyed it.','Not only did he lie, he enjoyed it.'],['You must not open this door under any circumstances.','Under no circumstances must you open this door.'],['I understood only later.','Only later did I understand.'],['As soon as we sat down, the bell rang.','No sooner had we sat down than the bell rang.']]],
w:`seldom|not often, formal
hardly|almost not
scarcely|only just, or almost not
under no circumstances|never, whatever happens
emphasis|special importance given to a word
to stress|to say that something is important
striking|so unusual that you notice it
to exaggerate|to make something sound bigger than it is
solemn|very serious, as at a ceremony
deliberate|done on purpose
to undermine|to make weaker, little by little
restraint|the strength not to say or do too much`,
r:{t:'The speech that lasted two minutes',x:`On 19 November 1863 a crowd gathered at Gettysburg to dedicate a cemetery. The main speaker was Edward Everett, one of the most celebrated orators of his day. He spoke for two hours, from memory, and was warmly applauded.
No sooner had the applause died down than a tall man stood up and added a few remarks. Hardly had the photographer set up his camera when it was over. Lincoln had used fewer than three hundred words.
Not until the following day did anyone say aloud what had happened. In a note to the president, Everett wrote that he wished he had come as near to the central idea in two hours as Lincoln had in two minutes.
Rarely has a professional been so gracious about being outdone. And seldom has brevity been so well rewarded: of the two speeches, only one is carved in stone.`,q:[['Who was supposed to give the main speech?',['Lincoln','Everett','A photographer'],1],['What did Everett\'s note say?',['Lincoln had been too short','The crowd had been rude','Lincoln had reached the heart of it faster than he had'],2],['What is the writer\'s attitude to Everett?',['Respect for his honesty','Pity','Mockery'],0]]},
d:`Never {have} I heard such nonsense.|have
Not only {did} he arrive late, he also left early.|an auxiliary, past
Only then did she {realise/realize} her mistake.|suddenly understand
No sooner had I sat down {than} the phone rang.|no sooner …
Hardly had we left {when} it began to snow.|hardly …
Under no {circumstances} should you open this.|a fixed phrase
Rarely {does} he lose his temper.|an auxiliary, present
Not {until} midnight did the noise stop.|before midnight it didn't`,
o:`Never have I been so proud.|Begin with "Never": I have never been so proud.
Not only is she clever, but she is also kind.=Not only is she clever, she is also kind.=Not only is she clever, but she's also kind.=Not only is she clever, she's also kind.|Begin with "Not only": She is clever, and she is also kind.
Only later did we understand the joke.|Begin with "Only later": We understood the joke only later.`,
say:'Write the opening of a speech for a friend\'s birthday or a colleague\'s farewell. Use two turned sentences, and keep the rest plain. 150 words.',talk:'Giving a short toast and answering a question about it',
m:`Dear friends,

I was asked to say a few words about Margaret, and she asked me to make them very few indeed. Seldom has she been so clear.

When I joined this office eleven years ago, I was told two things. The coffee was terrible, and if anything went wrong, I should find Margaret. Both were true. Not once in all that time did I see her raise her voice. She would take off her glasses, look at the problem, look at the person who had caused it, and say, "Well. Let's see." And then we saw.

Only now, while trying to write down what she actually did here, have I understood how much of it none of us ever noticed. That, I suspect, was deliberate.

Margaret, the coffee is still terrible. We are about to find out about the rest.`},

{id:'e-c1-2',lv:'C1',t:'What matters is …',en:'Putting the weight in the right place',can:'Direct attention to the part of a sentence that counts.',
g:['Splitting a sentence in two',['<b>It is … that</b> picks out one part: <b>It was Anna who</b> found it (not Tom). <b>It was in May that</b> we met (not in June).','<b>What … is</b> builds up to the point: <b>What I need is</b> a holiday. <b>What surprised me was</b> how quiet it was.','<b>All … is</b> makes it small: <b>All I did was</b> ask.','<b>The thing is, The point is, The trouble is</b> do the same job in conversation.','English puts new or heavy information at the <b>end</b>. "On the table lay a letter" prepares the letter. "The letter lay on the table" prepares the table.','One of these per paragraph is strong. Three are a habit.'],[['Plain','Weight moved'],['Tom broke it.','It was Tom who broke it.'],['I need some sleep.','What I need is some sleep.'],['I only wanted to help.','All I wanted was to help.'],['She told me because I asked.','It was because I asked that she told me.'],['His calm impressed me.','What impressed me was his calm.']]],
w:`crucial|extremely important
essentially|in its most important points
to highlight|to make people notice
to overlook|not to notice, or to forgive
aspect|one side of a subject
underlying|there below the surface, but not obvious
to clarify|to make clearer
misconception|an idea that is wrong but common
to convey|to get a message or feeling across
ambiguous|with more than one possible meaning
subtle|small and not easy to notice
to address|to deal with a problem`,
r:{t:'What the map leaves out',x:`What a good map does is lie. It has to. A map at a scale of one to one would show everything, and would be as useful as having no map at all.
It is the leaving out that makes it helpful. The famous plan of the London Underground, drawn in 1931 by Harry Beck, ignores almost everything that is true about London: distances, directions, hills. All it keeps is the order of the stations and where the lines meet. His employers were unsure. What the public wanted, they thought, was accuracy. What the public wanted was to get to work.
The trouble is that we soon forget what has been left out. Visitors still travel two stops between stations that are a three-minute walk apart. It isn't the map that is wrong, but our belief that it shows a city. What it shows is a decision about what matters.`,q:[['Why does a good map have to "lie"?',['Because cities change','Because leaving things out is what makes it useful','Because accuracy is impossible'],1],['What had Beck\'s employers misjudged?',['What passengers needed','How much it would cost','Where the lines met'],0],['What mistake do visitors make?',['They don\'t trust the map','They take the wrong line','They read distances into it that it doesn\'t show'],2]]},
d:`{What} I need is a cup of tea.|The thing that I need
It was Anna {who/that} found the key.|not Tom
All I {did} was ask a question.|nothing more
It was in 1931 {that} the map was drawn.|pick out the year
What surprised me {was} the silence.|be
The {thing/point/trouble/problem} is, we don't have enough time.|in conversation, before the main point
It isn't the price that worries me, {but} the quality.|not this, … that
What matters most {is} that nobody was hurt.|be`,
o:`What I like about the city is the food.|Begin with "What": I like the food about the city.
It was Ben who told me.=It was Ben that told me.|Begin with "It was": Ben told me. (not Mia)
All I want is a quiet evening.|Begin with "All": I only want a quiet evening.`,
say:'Explain a common misconception about your job, hobby or home town, and what is really true. 160 words.',talk:'Correcting a misunderstanding in a meeting, politely',
m:`What people imagine when I say I'm a beekeeper is honey. What I actually do is carry heavy boxes and worry.

The most common misconception is that bees need me. They don't. They have managed without beekeepers for about a hundred million years. It is I who need them, and not the other way round. All I really provide is a dry box and, in a bad autumn, some sugar.

What has changed my view of them, though, isn't their famous hard work. It's how much of the time they do nothing at all. Open a hive on a warm afternoon and you will find thousands of bees simply standing about. It was a researcher who explained to me that this is the whole point: a colony that is always busy has nobody left when something goes wrong.

I have mentioned this to my employer. He remains unconvinced.`},

{id:'e-c1-3',lv:'C1',t:'It would appear that …',en:'Careful claims',can:'Say exactly as much as you can prove.',
g:['Hedging, and when to stop',['<b>Hedging</b> means showing how certain you are: <b>may, might, tend to, appear to, seem to, be likely to, to some extent</b>.','Say whose claim it is: <b>According to …, The authors argue that …, It is widely believed that …</b>','The passive of reporting: He <b>is said to</b> be rich. The building <b>is thought to have been</b> a school.','Choose the verb with care. <b>show</b> and <b>demonstrate</b> say it is true. <b>suggest</b> and <b>indicate</b> leave room. <b>claim</b> sounds doubtful.','One hedge is careful. "It might perhaps possibly seem" is afraid. If you know something, say it.'],[['Too strong','About right'],['Coffee makes you live longer.','People who drink coffee tend to live slightly longer.'],['This proves that …','This suggests that …'],['Everyone knows …','It is widely accepted that …'],['Teenagers are lazy.','Many teenagers need more sleep than they get.'],['It is a disaster.','The results are considerably worse than expected.']]],
w:`to tend to|to do something usually, though not always
to indicate|to show that something is probably so
assumption|something believed without proof
correlation|when two things rise or fall together
reliable source|somewhere you can trust for information
to overstate|to say more than the facts allow
tentative|not certain or final yet
to attribute to|to say that something is caused by
sample|the group that was studied
broadly|in general, without the details
so-called|called this, though perhaps wrongly
to speculate|to guess without enough facts`,
r:{t:'Does chocolate win prizes?',x:`In 2012 a respected medical journal published a short paper which found that countries that eat more chocolate win more Nobel Prizes. The connection was remarkably close. Switzerland was at the top of both lists.
The author was, it would appear, enjoying himself. Chocolate contains substances that may improve blood flow to the brain, he noted, so the idea could not be dismissed entirely. Many newspapers left out the word "may".
What the figures show is a correlation. Rich countries tend to buy more chocolate. They also tend to have better laboratories. The prizes can hardly be attributed to the chocolate, unless laureates are considerably hungrier than is generally thought.
The paper is still a useful test. Whenever a headline claims that something "boosts" something else, it is worth asking three questions: who was studied, compared with whom, and what else might explain it? The answer is seldom chocolate.`,q:[['What is the most likely explanation for the link?',['Both have to do with wealth','Chocolate improves the brain','The figures were invented'],0],['What did many newspapers do wrong?',['They got the numbers wrong','They didn\'t mention Switzerland','They presented a possibility as a fact'],2],['How does the writer see the original paper?',['As dangerous','As at least partly a joke, and instructive','As proof'],1]]},
d:`Older people {tend} to get up earlier.|do it usually
He is {said} to be the richest man in town.|people say
The results {suggest/indicate} that sleep helps memory, but more work is needed.|show, but not prove
{According} to the report, sales are falling.|The report says so.
The ruin is thought to {have} been a chapel.|the past
It is {widely} believed that cats hate water.|by many people
The effect can be {attributed} to the warm weather.|is caused by
To some {extent}, both sides are right.|partly`,
o:`She is said to speak nine languages.|Begin with "She": People say that she speaks nine languages.
The castle is thought to have been built in 1400.|Begin with "The castle": People think the castle was built in 1400.
It appears that the letter was never sent.=It would appear that the letter was never sent.|Begin with "It": The letter was apparently never sent.`,
say:'Take a claim you have read recently, such as "breakfast is the most important meal". How far is it true? 170 words.',talk:'Discussing a surprising headline with a sceptical friend',
m:`"We use only ten per cent of our brains." The sentence has survived for over a century, and it is probably popular because it is so flattering. It suggests that there is a genius in each of us who simply hasn't been switched on.

There appears to be no evidence for it. Brain scans indicate that we use virtually all of our brain over the course of a day, and much of it even while we are asleep. Damage to quite small areas tends to have serious effects, which would be hard to explain if nine tenths of the whole were spare.

Where the figure came from is less clear. It is sometimes attributed to Einstein, as most things are. More plausibly, early researchers reported that they understood only a small part of the brain, and the sentence lost its first half on the way to the public.

To some extent the myth may even be useful, if it encourages people to learn. It would be more encouraging still if the other ninety per cent had been used to check it.`},

{id:'e-c1-4',lv:'C1',t:'Affect, effect and other traps',en:'Words that people mix up',can:'Choose the right one of two similar words, also if you grew up with English.',
g:['Pairs that even native speakers confuse',['<b>affect</b> is the verb, <b>effect</b> the noun: The noise <b>affects</b> me. It has an <b>effect</b>.','<b>its</b> = belonging to it. <b>it\'s</b> = it is or it has. Try saying "it is". If that works, write it\'s.','<b>fewer</b> things you can count, <b>less</b> of what you can\'t: <b>fewer</b> cars, <b>less</b> traffic.','<b>lie, lay, lain</b>: I <b>lie</b> down. <b>lay, laid, laid</b>: I <b>lay</b> it on the table. The past of the first is the present of the second.','<b>could have</b>, never "could of". It only sounds like of.','<b>I</b> does, <b>me</b> gets: Ben and <b>I</b> went. She saw Ben and <b>me</b>. Take Ben away, and you hear it.'],[['This','Not that'],['They\'re over there with their dog.','they are / place / belonging'],['the principal reason','a moral principle'],['a stationary car','writing paper is stationery'],['I advise you','that is good advice'],['a compliment on your hat','wine complements cheese'],['imply (the speaker)','infer (the listener)'],['disinterested: neutral','uninterested: bored'],['practise (verb)','practice (noun). American: always practice']]],
w:`to affect|to change or influence, a verb
effect|a change that something causes, a noun
to imply|to say without saying it directly
to infer|to conclude from what you see or hear
principle|a basic rule or belief
principal|most important, or the head of a school
disinterested|having nothing to gain, so fair
complement|something that completes another thing
compliment|a nice remark about somebody
to lose|not to have any more, with one o
loose|not tight, with two
historic|important in history`,
r:{t:'A letter to the editor',x:`Sir,
I write to complain about your newspaper's English, which has had a depressing effect on my breakfast.
On Monday your sports writer told us that the team "could of won". On Tuesday a shop was praised for its "stationary", which I should hope it is. On Wednesday there were "less people" on the trains. Fewer, sir, fewer. I do not infer that your staff are ignorant. I merely imply it.
My wife says that language changes and that I should lie down. She has a point. "Nice" once meant foolish, and nobody writes to the papers about it. But if it's all the same to you, I would rather it changed after nine o'clock, when I have finished my toast.
Yours faithfully,
Col. A. Pemberton (retd.)
P.S. The crossword on Thursday was excellent. Please pass on my complements.`,q:[['What does the colonel say about the staff?',['He concludes that they are ignorant','They write too much about sport','He hints that they are ignorant'],2],['Why does he mention the word "nice"?',['It shows that meanings change','It is used too often','His wife dislikes it'],0],['What is funny about the P.S.?',['There is no crossword on Thursdays','He makes the kind of mistake he complains about','He isn\'t really retired'],1]]},
d:`The weather {affects} my mood.|change: the verb
The medicine had no {effect}.|a change: the noun
The dog wagged {its} tail.|belonging to it
There are {fewer} cars on Sundays.|You can count them.
You should {have} told me.|It sounds like "of".
She invited Ben and {me}.|I or me?
Yesterday I {lay} in bed until noon.|lie, in the past
Don't {lose} your ticket!|not have it any more`,
o:`Ben and I are going to the cinema.=Ben and I are going to the cinema.|Correct it: Me and Ben are going to the cinema.
There were fewer people than last year.|Correct it: There were less people than last year.
We could have won.=We could've won.|Correct it: We could of won.`,
say:'Write a short, funny letter of complaint about a small thing that annoys you. Use affect, effect, fewer and its correctly. 150 words.',talk:'Discussing with a friend whether spelling still matters',
m:`Dear Neighbour,

I am writing about your wind chimes. They are, I am told, a gift, and I should like to compliment whoever gave them to you on their sense of humour.

When you first hung them up, I assumed that their effect would wear off. It has not. In a light breeze they sound like somebody gently dropping cutlery. In a storm they sound like somebody throwing it. My cat, who used to sleep on your side of the house, has lost its trust in the world and now lives in the wardrobe. I myself have slept fewer hours this month than I did when my children were babies.

I do not wish to imply that you chose this on principle. But if they could hang somewhere that affects only people who love them, such as your living room, we would all be grateful.

With kind regards, and some tiredness,
Sam Reid`},

{id:'e-c1-5',lv:'C1',t:'Having said that',en:'Denser sentences',can:'Pack more into a sentence and still keep it clear.',
g:['Participles and noun phrases',['<b>-ing</b> and <b>-ed</b> clauses shorten a sentence: <b>Living</b> alone, she talked to her plants. <b>Built</b> in 1890, the bridge still stands.','Earlier action: <b>having done</b>. <b>Having read</b> the letter, he burnt it.','The hidden subject has to be the subject of the main part. "Walking home, the rain started" says that the rain was walking.','Formal writing turns verbs into nouns: <b>They decided quickly</b> becomes <b>their quick decision</b>. That joins ideas well, but too much of it makes fog.','<b>with</b> + noun + -ing adds a picture: <b>with</b> the engine <b>running</b>, <b>with</b> his eyes closed.'],[['Two sentences','One'],['She was tired. She went home.','Being tired, she went home.'],['He had finished. He left.','Having finished, he left.'],['The book was written in prison. It is funny.','Written in prison, the book is funny.'],['They refused. This surprised us.','Their refusal surprised us.'],['If it is used well, it lasts for years.','Used well, it lasts for years.']]],
w:`concise|short, with nothing unnecessary
refusal|the act of saying no
failure|the act of not succeeding
arrival|the moment when somebody comes
growth|the process of getting bigger
given that|because we know that
having said that|but it is also true that
provided that|only if
albeit|although, before a word or short phrase
thereby|and in this way
lengthy|longer than it should be
dense|with very much in a small space`,
r:{t:'The man who measured the coast',x:`Asked how long the coast of Britain is, most people would expect a number. Lewis Fry Richardson, having compared the lengths of borders in several encyclopedias, found that even those disagreed, in some cases by a fifth.
The explanation, published only after his death, is disarmingly simple. Measured with a ruler of a hundred kilometres, the coast is about 2,800 kilometres long. Measured with one half that length, it grows by some 600, the shorter ruler following bays that the longer one had skipped. With every smaller ruler the coast gets longer, apparently without end.
Richardson, a pacifist, had come across the problem while studying whether the length of a shared border makes war more likely. Having failed to find a clear answer to that, he had stumbled on a question of a different kind. Taken up years later by Benoît Mandelbrot, it helped to found a new branch of geometry, thereby proving that a failed search is not always a wasted one.`,q:[['Why did the encyclopedias disagree?',['They had used different scales of measurement','The coast had changed','They had copied mistakes'],0],['What was Richardson originally looking for?',['A new geometry','The length of a ruler','A link between borders and war'],2],['What does the writer think of Richardson\'s failed search?',['It was a waste of time','It led to something valuable','It was published too early'],1]]},
d:`{Having} finished the letter, she read it again.|after she had …
{Built} in 1890, the bridge is still in use.|build
Not {knowing} what to say, I smiled.|know
Their {refusal} to answer made us angry.|refuse, as a noun
He fell asleep with the television {running}.|run
{Given} that it's late, we should stop.|because we know it
You can borrow it, {provided} that you bring it back.|only if
{Seen} from above, the lake looks like a heart.|see`,
o:`Having lost his key, he climbed through the window.|Begin with "Having": He had lost his key, so he climbed through the window.
Written in 1920, the book is still popular.|Begin with "Written": The book was written in 1920. It is still popular.
Not wanting to wake her, I left a note.|Begin with "Not wanting": I didn't want to wake her, so I left a note.`,
say:'Tell the history of a building, object or invention in about 170 words. Use three participle clauses, and check who their subject is.',talk:'Guiding visitors round a building with a strange history',
m:`Seen from the street, the Corner House looks like any other Victorian bank. Look up, though, and you will notice a stone pig sitting on the roof, its back turned to the town hall.

Built in 1887, the bank stands on land that had belonged to a butcher named Amos Tull. Having refused three offers, he finally agreed to sell on one condition: that his trade should be remembered on the building "for as long as it stands". The bank, assuming that nobody would ever read the contract again, forgot about it. Tull did not. Armed with a good lawyer and a great deal of patience, he took the bank to court, and won.

The architect, ordered to add a pig to a finished building, put it where he hoped that nobody would see it. It has since survived two wars, four banks and a fire. The town hall has asked several times whether it might be turned round. Given the wording of the contract, nobody has dared to touch it.`},

{id:'e-c2-1',lv:'C2',t:'Not bad at all',en:'Irony, understatement and idiom',can:'Hear what is meant behind what is said, and do it yourself.',
g:['Saying less than you mean',['British English loves <b>understatement</b>. "Not bad" can be high praise. "Slightly disappointing" may mean a catastrophe.','<b>Double negatives</b> leave a door open: <b>not unhappy</b> isn\'t the same as happy. It is happy with one eyebrow raised.','<b>Irony</b> says the opposite and trusts you to notice: "Lovely weather," in a storm. In writing nobody hears your voice, so context has to do the work.','<b>Idioms</b> are fixed. You can <i>let the cat out of the bag</i>, but not the dog. Changing one on purpose is a joke. Changing one by accident is also a joke, but not yours.','A worn idiom (<i>at the end of the day, think outside the box</i>) makes writing tired. If you have seen it a hundred times, find your own.'],[['They say','They may mean'],['That\'s an interesting idea.','I don\'t like it.'],['With respect, …','You are wrong.'],['I\'ll bear it in mind.','I have already forgotten it.'],['It\'s a bit of a nuisance.','It\'s a disaster.'],['You must come for dinner.','This is a polite goodbye.'],['I\'m sure it\'s my fault.','It is your fault.']]],
w:`understatement|saying less than you mean, for effect
to take something with a pinch of salt|not to believe it completely
to let the cat out of the bag|to tell a secret by accident
to beat about the bush|to avoid saying the main thing
tongue-in-cheek|not meant seriously
deadpan|joking with a completely serious face
wry|dryly amusing, often about something bad
to damn with faint praise|to praise so weakly that it is criticism
nuance|a very small difference in meaning
cliché|a phrase used so often that it has no force
euphemism|a soft word for something unpleasant
self-deprecating|making jokes about yourself`,
r:{t:'A slight problem with the engines',x:`On the night of 24 June 1982 a British Airways jumbo jet flew into a cloud of volcanic ash south of Java. One after another, all four engines stopped. The captain, Eric Moody, then made an announcement that has been quoted ever since. He told the passengers that there was "a small problem", that all four engines had stopped, and that the crew were doing their best to get them going again. He trusted, he said, that they were not in too much distress.
It is tempting to see only comedy in this. But consider the alternatives. A captain who tells 248 people exactly how he feels has 249 problems. The understatement deceived nobody: the facts were all there, in plain words. What it told them was something else, namely that the person at the front was still the sort of person who finishes his sentences.
The engines restarted at around four thousand metres. The windscreen had been scratched blind by the ash, and Moody later compared the landing to negotiating one's way up a badger's backside. He was, by then, off duty.`,q:[['What does the writer say the understatement achieved?',['It hid the danger','It entertained the passengers','It showed that the captain was in control of himself'],2],['"Has 249 problems" means that …',['his own panic would add to everybody else\'s','there were 249 people on board','the engines were not the real problem'],0],['What is the effect of the last sentence?',['It criticises his language','It suggests, drily, that restraint had been part of the job','It explains why he was tired'],1]]},
d:`Take his stories with a pinch of {salt}.|an idiom
Stop beating about the {bush}. What do you want?|an idiom
She let the {cat} out of the bag.|an idiom
"We are letting you go" is a {euphemism} for "you're fired".|a soft word
The review {damned} him with faint praise.|an idiom: d…
It wasn't {un}pleasant, but I wouldn't go again.|two letters
At the end of the day, it's a {cliché/cliche}.|a tired phrase
With all due {respect}, that is nonsense.|You're wrong, politely.`,
o:`It is not the best idea I have ever heard.=It's not the best idea I have ever heard.=It's not the best idea I've ever heard.=It isn't the best idea I've ever heard.|Say it by understatement, with "not the best": It is a terrible idea.
I was not exactly delighted.=I wasn't exactly delighted.|Say it by understatement, with "not exactly": I was furious. (delighted)
She is not without talent.=She's not without talent.|Say it with "not without": She has some talent.`,
say:'Something went badly wrong on a trip, at work or in the kitchen. Tell it drily, and never say how bad it was. 180 words.',talk:'Two British colleagues discuss a disastrous meeting, very politely',
m:`I had been asked to bring a dessert, and it seemed a good moment to try something with flames.

The recipe described itself as "foolproof", which I now think was a challenge. It called for a splash of brandy. I have quite a generous idea of a splash. The pudding caught fire at once, as intended. Shortly afterwards, so did the napkin that had been arranged around it, which had not been mentioned in the recipe.

Our host behaved impeccably. He remarked that he had never really liked those curtains, and fetched a bucket. The pudding itself was hardly affected by any of this, except that it was now under water. Somebody's aunt tried a spoonful and said that it was certainly unusual.

The fire brigade were with us by nine. They were charming, and one of them asked for the recipe, though possibly for a report. I have since been invited back. I was told not to go to any trouble, and that they would be perfectly happy if I just brought myself, without, as the message put it, "anything else".`},

{id:'e-c2-2',lv:'C2',t:'Fog and how to clear it',en:'Plain style and editing',can:'Turn heavy writing into clear writing without losing anything.',
g:['Five cuts',['<b>Find the verb.</b> "Make a decision about" is "decide". "Carry out an inspection of" is "inspect".','<b>Find the person.</b> "Mistakes were made" hides somebody. "We made mistakes" doesn\'t.','<b>Cut the run-up.</b> "It is important to note that", "the fact that", "in order to" can nearly always go.','<b>Prefer the short word</b> if it says the same: use, not utilise. help, not facilitate. about, not with regard to.','<b>Read it aloud.</b> Where you run out of breath, put a full stop.','Clear is not the same as simple. Keep the hard word if it is the exact one. Cut it if it is only wearing a tie.'],[['Fog','Clear'],['due to the fact that','because'],['at this moment in time','now'],['in the event that','if'],['a large number of','many'],['is able to','can'],['has the potential to','may'],['prior to','before'],['We will revert to you in due course.','We\'ll answer by Friday.']]],
w:`jargon|special words that outsiders don't understand
redundant|not needed, because it says the same again
verbose|using more words than necessary
to trim|to cut off a little where it is too much
draft|a version that is not finished
succinct|short and clear
to utilise|a longer way to say use
pompous|sounding more important than it is
legible|clear enough to read, of handwriting
readable|easy and pleasant to read
to omit|to leave out
jumble|a lot of things mixed together without order`,
r:{t:'Orwell\'s last rule',x:`When George Orwell set out his rules for writing in 1946, he ended the list with one that undid all the others: break every one of them rather than write something ugly. It is the rule most often left out by people who quote him, usually because they have run out of space.
The omission matters. His command to cut every word that can be cut is excellent advice for a civil servant and terrible advice for a poet, and most of us are a little of each. Cut everything that can be cut and what remains is a telegram. Language has other jobs than delivery. It reassures, it delays, it makes room for the other person. "I was wondering whether you might possibly have a moment" contains eight unnecessary words and one apology, and the apology is the point.
So the useful question is not whether a word can go, but what goes with it. If the answer is nothing, cut. If the answer is the tone, the doubt or the joke, leave it alone. Fog is what you write when you haven't asked.`,q:[['Why does the writer bring up Orwell\'s last rule?',['To show that rules for writing have limits','To show that Orwell wrote badly','To prove that nobody reads Orwell'],0],['What is the "I was wondering" sentence an example of?',['Jargon','Words that carry politeness, not information','A mistake by civil servants'],1],['When should a word be cut?',['Whenever that is possible','When it is long','When nothing is lost with it'],2]]},
d:`"Due to the fact that" is a long way to say "{because/since/as}".|one word
"At this moment in time" means "{now}".|one word
"Prior to" means "{before}".|one word
"In the event that" means "{if}".|one word
"We carried out an inspection of the roof" means "We {inspected} the roof".|find the verb
"Free gift" is {redundant}: gifts are always free.|says it twice
"Utilise" is usually just "{use}".|the short word
"Mistakes were made" hides who {made} them.|find the person`,
o:`We decided to close the office.|Find the verb: We made a decision to close the office.
If you need help, call us.=Call us if you need help.|Clear the fog: In the event that you are in need of assistance, please make contact with us by telephone.
Many people could not come because of the snow.=Many people couldn't come because of the snow.=Because of the snow, many people could not come.=Because of the snow, many people couldn't come.|Clear the fog: A large number of people were not able to come due to the fact that it was snowing. (the snow)`,
say:'Find a foggy text: a letter from an office, terms and conditions, a work email. Describe what makes it foggy, and rewrite its worst sentence. 180 words.',talk:'An editor goes through a text with its proud author',
m:`The letter was from my landlord's office, and it began: "Further to our previous correspondence, please be advised that access to the property will be required in order to facilitate the carrying out of works to the boiler."

Three things make this hard to read. First, nobody is in it. Access will be required, works will be carried out, and no human being seems to be involved on either side. Second, the verbs have been buried inside nouns, so that "repair" has become "the carrying out of works". And third, it leaves out the only thing I needed to know, which is when.

Here is my version: "We need to come in and repair your boiler. Would Tuesday at ten suit you?"

Something is lost, admittedly. The original sounds as though it couldn't possibly be argued with, and I suspect that was its purpose. But a letter that wants to be let into somebody's kitchen might do better to knock. I sent them my version. They replied that my comments had been noted, and the boiler was repaired on Thursday, without warning.`},

{id:'e-c2-3',lv:'C2',t:'Lest we forget',en:'Formal and older forms',can:'Understand very formal English, and use the forms that are still alive.',
g:['The subjunctive and its relatives',['After <b>suggest, demand, insist, recommend, It is vital that</b>: the verb alone, for everybody. They demanded that he <b>leave</b>. It is vital that she <b>be</b> told. In British English, <b>should leave</b> is just as good.','Unreal: <b>If I were</b>, <b>as it were</b>, <b>Were it not for</b> you, I\'d be lost.','Fixed phrases kept it alive: <b>so be it, come what may, far be it from me, God forbid, be that as it may, suffice it to say</b>.','<b>lest</b> = so that … not: He whispered, <b>lest</b> she wake.','<b>whom</b> after a preposition: the man <b>to whom</b> I spoke. In speech: the man I spoke to.','Use these where the occasion carries them. In an email about the fridge they are comedy.'],[['Everyday','Formal'],['They asked him to resign.','They asked that he resign.'],['If it wasn\'t for you …','Were it not for you …'],['Anyway, …','Be that as it may, …'],['so that he wouldn\'t forget','lest he forget'],['the people I work with','the people with whom I work'],['whatever happens','come what may'],['I don\'t want to criticise, but …','Far be it from me to criticise, but …']]],
w:`lest|so that something bad does not happen
henceforth|from now on
notwithstanding|in spite of, often in law
hitherto|until now
hereby|with these words, in official texts
to resign|to give up your job
to adjourn|to stop a meeting until later
binding|that must be obeyed, by law
archaic|very old and no longer in normal use
ceremonial|used at formal public events
vital|absolutely necessary
to waive|to give up a right or not insist on a rule`,
r:{t:'The mace and the door',x:`Once a year, when the monarch opens Parliament, an official known as Black Rod walks to the House of Commons to summon its members. As he or she arrives, the door is slammed shut. Black Rod must knock three times with a staff before being let in.
The custom recalls 1642, when Charles I entered the chamber with soldiers and demanded that five members be handed over. They had fled. The Speaker, asked where they were, replied that he had neither eyes to see nor tongue to speak in that place save as the House directed him. No monarch has set foot in the Commons since.
Were it merely theatre, one might suggest that it be dropped. It is slow, it requires tights, and everyone knows how it ends. But that is perhaps the point. A door slammed annually, lest anyone forget that it can be, is worth more than a clause that nobody has read. Be that as it may, the members do then walk over and listen. They chat on the way. Tradition demands that, too.`,q:[['What does the slammed door stand for?',['The rudeness of politicians','The independence of the Commons from the monarch','The fear of soldiers'],1],['What did the Speaker\'s answer amount to?',['A polite refusal','A lie','A threat'],0],['What is the writer\'s view of the custom?',['It should be dropped','It is pure theatre','Its very repetition gives it value'],2]]},
d:`I insist that he {be} told the truth.|be, after "insist that"
They demanded that she {leave/should leave} at once.|leave, after "demand that"
He spoke quietly, {lest} he wake the child.|so that he wouldn't
{Were} it not for your help, we would have failed.|If it weren't
The woman to {whom} I spoke was very kind.|after a preposition
{Come} what may, we will finish this.|a fixed phrase
Far {be} it from me to complain, but the soup is cold.|a fixed phrase
Be that as it {may}, we have to decide today.|a fixed phrase`,
o:`I suggest that he see a doctor.=I suggest that he should see a doctor.=I suggest he see a doctor.|Begin with "I suggest that": He should see a doctor.
Were I in your position, I would refuse.=Were I in your position, I'd refuse.|Begin with "Were": If I were in your position, I would refuse.
The person to whom I wrote never replied.|Make it formal, with "to whom": The person I wrote to never replied.`,
say:'Write the rules of an invented club in very formal English, for something completely unimportant. 180 words.',talk:'A very formal committee discusses who ate the biscuits',
m:`Constitution of the Third Floor Biscuit Committee

1. The Committee exists to ensure that there be biscuits.

2. Every member shall, in turn, provide one packet a week. Should a member fail to do so, it is vital that the matter be raised gently, lest morale suffer.

3. The last biscuit shall not be taken without the words "Does anybody want this?" These words must be spoken aloud, and at least one other person must be awake.

4. Members to whom the tin is offered are requested to choose with their eyes and not with their fingers.

5. Plain biscuits are to be treated with the same respect as chocolate ones, notwithstanding any private views.

6. No biscuit that has been "rested" on a desk may be returned to the tin. Far be it from the Committee to name names, but Kevin knows.

7. Were the tin ever to be found empty on a Monday, the Committee would meet at once, and would remain in session, come what may, until somebody went to the shop.

8. These rules are binding. They may be waived on birthdays.`},

{id:'e-c2-4',lv:'C2',t:'The pause that means something',en:'Punctuation as style',can:'Use the semicolon, colon, dash and comma to steer how a text is read.',
g:['Traffic signs for the voice',['A <b>full stop</b> ends the thought. It is the most underrated mark in English.','A <b>semicolon</b> joins two complete sentences that lean on each other: He talked; she listened. It also separates long items in a list.','A <b>colon</b> points: what follows explains or delivers what came before.','A pair of <b>commas</b>, <b>dashes</b> or <b>brackets</b> sets something aside. Commas are neutral, dashes raise their voice, brackets lower it.','Two complete sentences joined by only a comma is a <b>comma splice</b>: It was late, we went home. Use a full stop, a semicolon or a joining word.','Commas change meaning. My brother, who lives in Rome, … (I have one brother.) My brother who lives in Rome … (I have several.)','<b>Apostrophes</b>: the dog\'s bowl (one dog), the dogs\' bowl (several), the 1990s (none).'],[['Sentence','What it does'],['Let\'s eat, Grandma.','speaks to her'],['Let\'s eat Grandma.','is a crime'],['The guests, who were late, missed dinner.','all of them'],['The guests who were late missed dinner.','only those'],['She knew one thing: he had lied.','points at the thing'],['He apologised; nobody believed him.','lets two facts look at each other']]],
w:`semicolon|; between two sentences that belong together
colon|: points to what comes next
apostrophe|' shows a missing letter or an owner
brackets|( ) hold something less important
dash|a long line that sets something apart
hyphen|- joins two words into one
comma splice|two sentences joined only by a comma
clause|a part of a sentence with its own verb
ellipsis|three dots for what is left out
quotation marks|" " around somebody's words
parenthesis|a remark put inside a sentence
pace|how fast or slowly a text moves`,
r:{t:'The five-million-dollar comma',x:`In 2014 a group of drivers in Maine took the dairy they worked for to court over unpaid overtime. State law listed the kinds of work for which no overtime was due: the canning, processing, preserving, freezing, drying, marketing, storing, packing for shipment or distribution of perishable foods.
Note what is missing. There is no comma after "shipment". Did the law mean two activities, packing and distribution? Or one, packing, for either shipment or distribution? The drivers distributed milk; they packed nothing. If there were two activities, they were out of luck. If there was one, they were owed four years of money.
The judges spent twenty-nine pages on the question. Since the law was unclear, they concluded, it had to be read in the workers' favour. The dairy settled for five million dollars, and the state rewrote the list, this time with semicolons.
Teachers who have spent their lives telling children that commas matter may allow themselves a small smile. It should, however, be a careful one: with the comma, the drivers would have lost.`,q:[['Why did the missing comma matter?',['It made the list unreadable','It changed whether distributing was a separate item','It showed that the law was out of date'],1],['Why did the judges decide for the drivers?',['The law was ambiguous and had to favour them','They had packed the milk','The comma had been deleted on purpose'],0],['Why should the teachers\' smile be "careful"?',['Judges dislike jokes','Semicolons are better','A correct comma would have cost the drivers their money'],2]]},
d:`He talked{;} she listened.|a sign between two complete sentences that lean on each other
There is one rule{:} be kind.|the sign that points to what comes next
The two {dogs'} bowls were empty.|dogs, and what belongs to them
This is my {sister's} car. I have only one sister.|sister
It was popular in the {1990s}.|the years from 1990 to 1999
"It was late, we went home" is a comma {splice}.|the name of the mistake
Let's eat{,} Grandma!|one sign saves her life
My mother{,} who is eighty, still swims every day.|extra information begins`,
o:`The children's shoes are in the hall.|Write it with an apostrophe: The shoes of the children are in the hall.
It was late, so we went home.|Repair the comma splice with "so": It was late, we went home.
She had one fear: silence.|Join with a colon: She had one fear. It was silence.`,
say:'Describe somebody waiting, in about 180 words. Use one semicolon, one colon and one very short sentence, each for a reason.',talk:'Explaining to a friend why one comma changed a contract',
m:`The bench faces the departures board, and he has chosen it for that reason, although he could recite the board by now. Platform two, platform six, platform two. He has a newspaper; he isn't reading it. Every few minutes he turns a page, because that is what people with newspapers do.

He has brought flowers. This was a mistake, he thinks. They are wrapped in a great deal of paper that crackles whenever he breathes, and a child across the way has been watching them with open interest for some time.

There are things he has planned to say. He practised them in the car: the traffic, the new kitchen, how well she looks. He has been careful to leave out the last four years, and it has occurred to him only now that she will have planned her sentences too, and that hers may not leave them out.

The board clatters. Platform six.

He stands up, sits down, and stands up again. The child waves at the flowers. After a moment, as though it were the easiest thing in the world, he waves back.`},

{id:'e-c2-5',lv:'C2',t:'Changing somebody\'s mind',en:'Rhetoric and honest argument',can:'Argue well, and see how others try to persuade you.',
g:['Old tools that still work',['<b>Three of a kind</b> feels complete: <i>faster, cheaper, better</i>. Two feels like a choice, four like a list.','<b>Contrast</b> sharpens: not X but Y. Use it once. By the third time it is a machine noise.','<b>Repetition</b> at the start of sentences builds pressure: <i>We asked. We waited. We were told to wait.</i>','<b>Concede first.</b> State the other side so well that its supporters would nod. Then answer it. This is called steelmanning, and it is the opposite of a <b>straw man</b>.','A <b>rhetorical question</b> works only if the reader\'s answer is yours. Otherwise they answer it, and you have lost them.','Know the tricks: attacking the person, only two choices where there are five, "everybody knows", and a sad story in place of a number.'],[['Trick','Sounds like'],['straw man','So you want no rules at all?'],['false choice','Either we build it, or the town dies.'],['attack on the person','You would say that, as a driver.'],['slippery slope','First this, and soon nobody may own a dog.'],['everybody knows','It is common sense.'],['honest','You are right about the cost. Here is why I\'d still do it.']]],
w:`to persuade|to make somebody believe or do something by giving reasons
to concede|to admit that the other side is right about something
fallacy|a mistake in an argument that makes it invalid
straw man|a weak version of the other side's argument
to refute|to prove that an argument is wrong
credible|that can be believed
premise|the statement an argument starts from
bias|an opinion that makes you unfair, often without noticing
anecdote|a short personal story
compelling|so strong that you want to agree
to backfire|to have the opposite result of what was planned
common ground|what both sides already agree on`,
r:{t:'In praise of losing an argument',x:`I have been trying to remember the last time I saw somebody lose an argument. I don't mean stop arguing. People stop all the time; they have buses to catch. I mean the moment in which a person looks at a fact, turns it over, and says: oh. I hadn't thought of that.
It is rarer than it should be, and we are partly to blame, those of us who like to win. We treat an argument as a door to be forced, and are then surprised to find furniture piled up behind it. Nobody was ever humiliated into agreement. They were humiliated into silence, which looks similar from outside and lasts until they are alone.
The best persuader I have known was a vet in a farming village. She never told anyone that they were wrong. She would describe what she saw, mention what she had seen elsewhere, and ask what they made of it. Then she would be quiet for what felt like a week. By the end the farmer had usually explained to her what she had come to tell him. "Good idea," she would say, and get her bag.
I once asked whether it bothered her never to get the credit. She thought about it. "The cow got better," she said.`,q:[['What does the "furniture" stand for?',['The facts','The defences people build when they are attacked','Old-fashioned opinions'],1],['How did the vet persuade people?',['By letting them reach the conclusion themselves','By repeating the facts','By staying away for a week'],0],['What does her last answer show?',['That she was proud','That farmers aren\'t grateful','That the result mattered more to her than being right'],2]]},
d:`"So you want no rules at all?" is a {straw} man.|a weak version of the other side
You have to {concede} that the plan is cheap. Even its enemies say so.|admit
One sad story is an {anecdote}, not evidence.|a short personal story
His attack {backfired}: now even more people support her.|had the opposite result
Start from common {ground}, where you both agree.|a fixed phrase
"Either we build it or the town dies" is a false {choice/dilemma}.|only two ways?
If the {premise} is wrong, the conclusion is worthless.|where the argument starts
A good argument is {compelling} even to people who dislike it.|so strong that you want to agree`,
o:`You are right about the cost, but the plan is still worth it.=You're right about the cost, but the plan is still worth it.|Concede first, in one sentence: The plan is worth it. (you / right / the cost)
We asked, we waited, and we were ignored.=We asked, we waited and we were ignored.|Three of a kind, with "we" every time: We asked and waited, but nobody listened. (ignored)
Nobody was ever shouted into agreement.|Make it passive and begin with "Nobody": Shouting has never made anybody agree. (shout into agreement)`,
say:'Choose an opinion you disagree with. Make the best honest case for it in 100 words, then answer it in another 100.',talk:'Arguing for the side you don\'t believe in, and being good at it',
m:`The case for abolishing homework is stronger than it sounds. Children already spend some thirty hours a week at school, a working week by any measure, and are then asked to work again at the kitchen table. Those with a quiet room and a patient parent do well there. Those without fall further behind, so that a task meant to help the weak quietly rewards the lucky. In primary schools the research finds little benefit. And what is lost is easily named: play, sleep, and an evening in which nobody has to ask whether it's finished.

I find all of this true, and I would still keep homework, albeit less of it. What it teaches isn't fractions. It is how to begin something alone, when nobody is watching and something nicer is possible. That skill has to be met somewhere, and better at twelve, with low stakes, than at nineteen with high ones. The unfairness is real, but the cure is a warm library that stays open until six, not an empty bag. Abolish homework and the quiet rooms will still be there, along with the piano lessons. We will simply have stopped noticing who has none.`}
]});
