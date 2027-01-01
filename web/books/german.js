// The German workbook, from zero to B2. How a chapter is written is in wiki/Making-a-Workbook.md.
// w: words, "German, plural|English". d: gaps, "{answer/another}|English (hint)". o: sentences, "German|English".
// r: a text and its questions, [question, options, index of the right one]. say: the writing task. m: a model answer.
(window.BOOKS ??= []).unshift({id:'german',name:'German',title:'German from zero to B2',lang:'de',genders:true,keys:['ä','ö','ü','ß'],
levels:[['A0','The basics: sounds, numbers, coffee, time'],['A1','First conversations'],['A2','Everyday life'],['B1','Independent: stories, opinions, plans'],['B2','Confident: debate, news, work']],
hours:{A0:20,A1:100,A2:220,B1:400,B2:650},
check:['I covered everything the task asked for','The verb is in second place, or last after weil, dass or wenn','Every noun has a capital letter','Articles and endings fit'],
along:{
A0:[['Learn German A1 in 25 minutes','Video, 25 min crash course','https://www.youtube.com/watch?v=mNX1wpIQ4Uk'],['Getting started with German 1','OpenLearn, 6 hours','https://www.open.edu/openlearn/languages/getting-started-german-1/content-section-overview'],['Getting started with German 2','OpenLearn, 6 hours: breakfast, likes and dislikes','https://www.open.edu/openlearn/languages/getting-started-german-2/content-section-overview']],
A1:[['A1 free course by Learn German','YouTube playlist, 66 videos','https://www.youtube.com/playlist?list=PLF9mJC4RrjIhS4MMm0x72-qWEn1LRvPuW'],['Getting started with German 3','OpenLearn, 8 hours: shopping, TV, permission','https://www.open.edu/openlearn/languages/getting-started-german-3/content-section-overview'],['Beginners\' German: food and drink','OpenLearn, 6 hours','https://www.open.edu/openlearn/languages/beginners-german-food-and-drink/content-section-0'],['Beginners\' German: places and people','OpenLearn, 5 hours','https://www.open.edu/openlearn/languages/german/beginners-german-places-and-people/content-section-0']],
A2:[['DW Learn German','Free video courses from Deutsche Welle','https://learngerman.dw.com/']],
B1:[['Understanding spoken German','OpenLearn, 6 hours: people in Hamburg and Passau','https://www.open.edu/openlearn/languages/intermediate-german-understanding-spoken-german/content-section-0'],['The world of work','OpenLearn, 8 hours','https://www.open.edu/openlearn/languages/intermediate-german-the-world-work/content-section-0']],
B2:[['Language, culture and history','OpenLearn, 12 hours','https://www.open.edu/openlearn/languages/german/advanced-german-language-culture-and-history/content-section-0'],['Regional landscapes','OpenLearn, 15 hours','https://www.open.edu/openlearn/languages/german/advanced-german-regional-landscapes/content-section-0']]},
writing:[
{id:'w1',lv:'A0',t:'Fill in a form',k:'Form',n:15,q:'Copy the headings and fill in a registration form for yourself, or for an invented person.',s:['Vorname and Nachname','Alter','Adresse and Stadt','Telefonnummer in words','Sprachen'],p:['Vorname: …','Ich wohne in …','Ich spreche …'],
m:`Vorname: Sam
Nachname: Reid
Alter: einunddreißig
Adresse: Parkstraße 12
Stadt: Glasgow
Telefonnummer: null eins vier eins, fünf fünf fünf, null eins zwei drei
Sprachen: Ich spreche Englisch und ein bisschen Deutsch.`},
{id:'w2',lv:'A0',t:'Shopping list and a note',k:'Note',n:25,q:'You are ill. Leave your flatmate a note asking them to buy four things.',s:['A greeting','Four things with amounts','Say thank you'],p:['Hallo …,','Kannst du bitte … kaufen?','Ich brauche …','Vielen Dank!'],
m:`Hallo Mia,
ich bin krank. Kannst du bitte einkaufen? Ich brauche zwei Flaschen Wasser, ein Brot, sechs Eier und ein Kilo Äpfel. Das Geld liegt in der Küche.
Vielen Dank!
Sam`},
{id:'w3',lv:'A1',t:'Postcard from a holiday',k:'Postcard',n:40,q:'Write a postcard to a friend.',s:['Where you are','The weather','What you do every day','When you come home'],p:['Liebe … / Lieber …,','Das Wetter ist …','Jeden Tag …','Viele Grüße'],
m:`Liebe Anna,
viele Grüße aus Spanien! Ich bin seit Montag hier. Das Wetter ist super, es ist sehr warm. Jeden Tag schwimme ich im Meer und esse viel Eis. Abends gehen wir in ein kleines Restaurant. Am Sonntag komme ich zurück.
Bis bald
Dein Sam`},
{id:'w4',lv:'A1',t:'Invitation to a party',k:'Message',n:40,q:'Invite a friend to your birthday.',s:['Day and time','Where','What you will do','What they should bring'],p:['Ich habe am … Geburtstag.','Kommst du?','Wir wollen …','Kannst du … mitbringen?'],
m:`Hallo Ben!
Ich habe am Freitag Geburtstag und mache am Samstag eine Party. Kommst du? Wir fangen um sieben Uhr bei mir zu Hause an. Wir wollen zusammen kochen und Musik hören. Kannst du bitte einen Salat mitbringen? Du darfst auch gern deine Freundin mitbringen.
Viele Grüße
Sam`},
{id:'w5',lv:'A1',t:'What happened today?',k:'Diary',n:50,q:'Write a diary entry about today in the past.',s:['How the day began','Two things you did','Something good or bad'],p:['Heute habe ich …','Danach …','Am Abend war …','Das war …'],
m:`Heute habe ich bis neun Uhr geschlafen. Danach habe ich gefrühstückt und meiner Mutter eine E-Mail geschrieben. Am Nachmittag habe ich eine Stunde Deutsch gelernt. Dann habe ich mit Ben gekocht. Die Suppe war leider zu salzig! Am Abend haben wir einen Film gesehen. Das war ein schöner Tag.`},
{id:'w6',lv:'A2',t:'Saying sorry and moving a date',k:'Message',n:60,q:'You can\'t meet your friend on Saturday. Apologise, give the reason and suggest something else.',s:['An apology','The reason, with weil','A new suggestion','A question'],p:['Es tut mir leid, aber …','weil ich …','Wie wäre es mit …?','Passt dir das?'],
m:`Liebe Mia,
es tut mir leid, aber ich kann am Samstag nicht kommen, weil ich arbeiten muss. Meine Kollegin ist krank geworden, und ich habe es erst heute erfahren. Ich habe mich so auf unser Treffen gefreut!
Wie wäre es mit Sonntag? Ich könnte um elf Uhr bei dir sein, und wir könnten zusammen frühstücken. Ich bringe die Brötchen mit. Passt dir das, oder hast du schon etwas vor?
Liebe Grüße
Sam`},
{id:'w7',lv:'A2',t:'A complaint to a shop',k:'Formal email',n:80,q:'You ordered something online and it arrived broken.',s:['What you ordered and when','What is wrong','What you want','A polite ending'],p:['Sehr geehrte Damen und Herren,','am … habe ich … bestellt.','Leider …','Ich möchte das Gerät umtauschen.','Mit freundlichen Grüßen'],
m:`Sehr geehrte Damen und Herren,
am 3. März habe ich in Ihrem Onlineshop eine Kaffeemaschine bestellt. Gestern ist das Paket angekommen. Leider ist die Kanne kaputt, und die Maschine macht ein sehr lautes Geräusch, wenn man sie einschaltet.
Ich möchte das Gerät deshalb umtauschen. Könnten Sie mir bitte ein neues schicken und mir sagen, wie ich das alte zurückschicken soll? Wenn das nicht möglich ist, hätte ich gern mein Geld zurück. Im Anhang finden Sie zwei Fotos und die Rechnung.
Mit freundlichen Grüßen
Sam Reid`},
{id:'w8',lv:'A2',t:'Tell a story from four words',k:'Story',n:80,q:'Write a short story in the past that uses these words: Schlüssel, Nacht, Hund, Nachbar.',s:['All four words','zuerst, dann, plötzlich, am Ende','At least two verbs with sein'],p:['Es war …','Plötzlich …','Zum Glück …','Am Ende …'],
m:`Es war schon spät in der Nacht, als ich nach Hause kam. Zuerst suchte ich meinen Schlüssel, aber er war nicht in der Tasche. Dann bin ich zum Auto zurückgelaufen. Plötzlich hörte ich etwas hinter mir. Es war ein großer, schwarzer Hund! Ich bin stehen geblieben und hatte ziemlich Angst. Der Hund ist langsam zu mir gekommen und hatte etwas im Maul: meinen Schlüssel! Da kam auch mein Nachbar um die Ecke und lachte. „Bruno findet alles“, sagte er. Am Ende haben wir zusammen noch einen Tee getrunken.`},
{id:'w9',lv:'B1',t:'Report on an event',k:'Informal email',n:100,q:'You went to a concert or event last weekend. Tell a friend who couldn\'t come.',s:['Describe it','Say what you liked most and why','Suggest meeting up'],p:['Schade, dass du nicht dabei warst!','Am besten hat mir … gefallen, weil …','Hast du Lust, … zu …?'],
m:`Liebe Jana,
schade, dass du am Samstag nicht dabei warst! Das Konzert war großartig. Wir standen fast ganz vorn, und die Band hat über zwei Stunden gespielt. Zwischendurch fing es an zu regnen, aber das war allen egal.
Am besten hat mir das letzte Lied gefallen, weil plötzlich alle ihre Handys hochgehalten haben. Es sah aus wie ein Sternenhimmel. Nur das Essen war viel zu teuer.
Ich habe viele Fotos gemacht, die ich dir unbedingt zeigen muss. Hast du Lust, nächste Woche zu mir zu kommen? Ich könnte am Mittwoch etwas kochen.
Liebe Grüße
Sam`},
{id:'w10',lv:'B1',t:'Forum post: phones at school',k:'Opinion',n:100,q:'Should phones be banned at schools? Post your opinion in an online forum.',s:['Your opinion','Two reasons','An example','An answer to the other side'],p:['Meiner Meinung nach …','Einerseits …, andererseits …','Ich habe selbst erlebt, dass …','Deshalb finde ich, dass …'],
m:`Meiner Meinung nach sollte man Handys an Schulen nicht ganz verbieten, aber im Unterricht gehören sie in die Tasche. Einerseits lenken sie stark ab. Ich habe selbst erlebt, dass die halbe Klasse Nachrichten geschrieben hat, während der Lehrer etwas erklärte. Andererseits kann man mit dem Handy auch gut lernen, zum Beispiel Wörter nachschlagen oder kurze Videos drehen.
Manche sagen, dass Eltern ihre Kinder immer erreichen müssen. Das verstehe ich, aber dafür gibt es das Sekretariat. Deshalb finde ich, dass Handys nur in der Pause oder mit Erlaubnis benutzt werden sollten. Wie ist das an euren Schulen?`},
{id:'w11',lv:'B1',t:'Instructions for a hobby',k:'Instructions',n:100,q:'Explain how to do something you are good at: building a PC, baking bread, making a game.',s:['What you need','The steps, in passive or with man','One warning','A tip'],p:['Zuerst wird …','Danach muss man …','Achten Sie darauf, dass …','Um … zu …'],
m:`So backst du ein einfaches Brot
Du brauchst 500 Gramm Mehl, etwas Hefe, Salz und 350 Milliliter Wasser. Zuerst werden alle Zutaten in einer großen Schüssel gemischt. Danach muss man den Teig etwa zehn Minuten mit den Händen kneten, bis er weich ist. Anschließend wird die Schüssel mit einem Tuch bedeckt, und der Teig ruht eine Stunde. Dann wird er zu einem Brot geformt und bei 220 Grad 35 Minuten gebacken.
Achte darauf, dass das Wasser nicht zu heiß ist, sonst geht der Teig nicht auf. Mein Tipp: Um eine knusprige Kruste zu bekommen, stell eine kleine Schale Wasser mit in den Ofen.`},
{id:'w12',lv:'B2',t:'Application letter',k:'Formal letter',n:180,q:'Apply for a job you would really like to do.',s:['Where you saw it','Experience and strengths','Why this company','Closing with availability'],p:['mit großem Interesse habe ich …','Zu meinen Stärken zählen …','Darüber hinaus verfüge ich über …','Über eine Einladung zu einem Gespräch freue ich mich.'],
m:`Sehr geehrter Herr Dr. Albrecht,
mit großem Interesse habe ich auf Ihrer Webseite gelesen, dass Sie eine Mitarbeiterin für das Besucherzentrum Ihres Museums suchen. Da ich Geschichte liebe und gern mit Menschen arbeite, bewerbe ich mich um diese Stelle.
Nach Abschluss meines Studiums habe ich drei Jahre in einer Buchhandlung gearbeitet. Dort war ich nicht nur für den Verkauf verantwortlich, sondern habe auch Lesungen organisiert. Darüber hinaus verfüge ich über Erfahrung mit Schulklassen, weil ich am Wochenende Stadtführungen für Kinder anbiete.
Zu meinen Stärken zählen Geduld und Zuverlässigkeit. Auch wenn es hektisch wird, bleibe ich freundlich. Neben Englisch, meiner Muttersprache, spreche ich Deutsch auf dem Niveau B2.
An Ihrem Haus gefällt mir besonders, dass Sie Geschichte zum Anfassen zeigen. Daran würde ich gern mitwirken. Ich könnte zum 1. Mai anfangen. Über eine Einladung zu einem Gespräch freue ich mich sehr.
Mit freundlichen Grüßen
Maya Reid`},
{id:'w13',lv:'B2',t:'Essay: living without a car',k:'Forum essay',n:150,q:'"City centres should be closed to private cars." Write a discussion piece.',s:['Introduce the topic','Reasons for and against','Other solutions','Your conclusion'],p:['In letzter Zeit wird viel darüber diskutiert, ob …','Ein weiteres Argument dafür ist …','Dagegen spricht jedoch …','Zusammenfassend lässt sich sagen, dass …'],
m:`In letzter Zeit wird viel darüber diskutiert, ob private Autos aus den Innenstädten verschwinden sollten. Diese Frage betrifft nicht nur die Umwelt, sondern auch die Art, wie wir zusammenleben.
Für ein Verbot spricht, dass die Luft sauberer und die Straßen sicherer würden. Ein weiteres Argument dafür ist der gewonnene Platz: Wo heute Autos parken, könnten Bäume und Cafés stehen.
Dagegen spricht jedoch, dass manche Menschen auf ihr Auto angewiesen sind, etwa wegen einer Behinderung oder ihrer Arbeit. Auch viele Geschäfte befürchten, Kunden zu verlieren.
Statt eines strengen Verbots wären höhere Parkgebühren denkbar, verbunden mit günstigeren Bussen und Ausnahmen für alle, die sie brauchen.
Zusammenfassend lässt sich sagen, dass weniger Autos den Städten guttun würden. Voraussetzung ist aber, dass es vorher eine echte Alternative gibt.`},
{id:'w14',lv:'B2',t:'A difficult message to your boss',k:'Formal message',n:100,q:'You made a mistake that delayed a project. Write to your boss.',s:['What happened','Show understanding','What you have done about it','A suggestion for the future'],p:['leider muss ich Ihnen mitteilen, dass …','Ich bedauere sehr, dass …','Ich hätte … müssen.','Um so etwas künftig zu vermeiden, …'],
m:`Sehr geehrte Frau Winter,
leider muss ich Ihnen mitteilen, dass sich das Projekt um etwa eine Woche verzögert. Der Grund dafür ist ein Fehler von mir: Ich habe dem Kunden eine alte Version der Pläne geschickt und es erst heute bemerkt.
Ich bedauere sehr, dass dadurch zusätzliche Arbeit entsteht, und verstehe, wenn Sie verärgert sind. Ich hätte die Dateien vor dem Versand noch einmal prüfen müssen.
Die richtigen Pläne habe ich dem Kunden bereits geschickt und ihn angerufen. Er ist mit dem neuen Termin einverstanden. Um so etwas künftig zu vermeiden, schlage ich vor, dass wichtige Dateien immer von einer zweiten Person kontrolliert werden.
Gern bespreche ich alles Weitere persönlich mit Ihnen.
Mit freundlichen Grüßen
Sam Reid`}],
units:[
{id:'a0-1',lv:'A0',t:'Das Alphabet',en:'Letters and sounds',can:'Pronounce German words from their spelling and spell your name.',
g:['German is spelled the way it sounds',['Once you know these sounds, you can read almost any word aloud. Press the speaker on each word below and repeat it.','<b>ä ö ü</b> are their own sounds. For ö, say "ay" and round your lips. For ü, say "ee" and round your lips. <b>ß</b> is a sharp s.','No German keyboard? Write <b>ae, oe, ue, ss</b>. This app accepts them too.'],[['Letters','Sounds like','Example'],['w','v','Wasser'],['v','f','Vater'],['z','ts','Zeit'],['s + vowel','z','Sonne'],['sch','sh','Schule'],['sp / st (start)','shp / sht','Sport, Stadt'],['ei','eye','eins'],['ie','ee','vier'],['eu / äu','oy','neun'],['ch after a, o, u','Scottish loch','acht'],['ch after e, i','soft hiss','ich'],['j','y','ja']]],
w:`die Schule, -n|school
die Sonne|sun
der Sport|sport
das Bild, -er|picture
der Vogel, ¨-|bird
die Zeitung, -en|newspaper
der Löffel, -|spoon
die Tür, -en|door
das Mädchen, -|girl
der Junge, -n|boy
das Feuer, -|fire
buchstabieren|to spell
schreiben|to write
sprechen|to speak`,
r:{t:'Wie schreibt man das?',x:`Mann: Wie ist Ihr Name, bitte?
Frau: Ich heiße Julia Weiß.
Mann: Wie schreibt man das?
Frau: W, E, I, Eszett.
Mann: Danke. Und wie heißt die Straße?
Frau: Vogelstraße. V wie Vogel.`,q:[['What is the woman\'s surname?',['Weiß','Vogel','Julia'],0],['Which letter does she call "Eszett"?',['z','ß','s'],1],['How is the V in "Vogel" said?',['Like v','Like w','Like f'],2]]},
d:`Wie {schreibt} man das?|How do you spell that? (literally: write)
Ich {heiße} Julia.|My name is Julia.
Die {Sonne} scheint.|The sun is shining.
Die {Tür} ist offen.|The door is open.
Das {Mädchen} spielt.|The girl is playing.
V {wie} Vogel.|V as in Vogel.`,
o:`Wie schreibt man das?|How do you spell that?
Ich heiße Julia Weiß.|My name is Julia Weiß.
Sprechen Sie bitte langsam.|Please speak slowly.`,
say:'Write out your full name and street, then spell them aloud in German. Add three German words you already know.',talk:'Giving your name and address and spelling them',
m:`Mein Name ist Julia Weiß. J, U, L, I, A, und dann W, E, I, Eszett. Ich wohne in der Vogelstraße. V wie Vogel. Drei Wörter: Kindergarten, Schule, Zeitung.`},

{id:'a0-2',lv:'A0',t:'Eins, zwei, drei',en:'Numbers 0 to 100',can:'Count, give your age and say phone numbers.',
g:['Count like "four and twenty"',['Learn 0 to 12 by heart. From 13 to 19 add <b>-zehn</b>: <i>dreizehn, vierzehn</i>. Watch <b>sechzehn</b> and <b>siebzehn</b>, which lose letters.','From 21 on, the small number comes <b>first</b>: 24 is <i>vier-und-zwanzig</i>, one single word. It is always <b>ein</b>undzwanzig, never "eins".','On the phone people often say <b>zwo</b> instead of zwei, so it isn\'t confused with drei.'],[['','',''],['0 null','1 eins','2 zwei'],['3 drei','4 vier','5 fünf'],['6 sechs','7 sieben','8 acht'],['9 neun','10 zehn','11 elf'],['12 zwölf','16 sechzehn','17 siebzehn'],['20 zwanzig','30 dreißig','40 vierzig'],['50 fünfzig','60 sechzig','70 siebzig'],['80 achtzig','90 neunzig','100 hundert']]],
trainer:'num',
w:`null|zero
eins|one
zwei|two
drei|three
vier|four
fünf|five
sechs|six
sieben|seven
acht|eight
neun|nine
zehn|ten
elf|eleven
zwölf|twelve
zwanzig|twenty
dreißig|thirty
hundert|hundred
die Zahl, -en|number
das Jahr, -e|year
das Alter|age`,
r:{t:'Wie ist deine Nummer?',x:`Ali: Wie alt bist du, Sara?
Sara: Ich bin vierundzwanzig. Und du?
Ali: Ich bin einunddreißig. Wie ist deine Handynummer?
Sara: Null eins sieben sechs, achtundzwanzig, fünfzig, zwölf.
Ali: Noch einmal, bitte!
Sara: Null eins sieben sechs, zwei acht, fünf null, eins zwei.`,q:[['How old is Sara?',['42','24','34'],1],['How old is Ali?',['31','13','30'],0],['What are the last two digits of Sara\'s number?',['21','20','12'],2]]},
d:`Ich bin {zwanzig} Jahre alt.|I am 20 years old.
Zwei und drei ist {fünf}.|Two and three is five.
Zehn minus drei ist {sieben}.|Ten minus three is seven.
Ein Jahr hat {zwölf} Monate.|A year has twelve months.
Er ist {einundzwanzig}.|He is 21. (write it as one word)
Meine Oma ist {fünfundsiebzig}.|My gran is 75.
Der Bus hat die Nummer {sechzehn}.|The bus is number 16.
Hundert minus {eins} ist neunundneunzig.|A hundred minus one is ninety-nine.`,
o:`Wie alt bist du?|How old are you?
Ich bin vierundzwanzig Jahre alt.|I am twenty-four years old.
Wie ist deine Handynummer?|What is your mobile number?`,
say:'Write these out in words: your age, your house number, today\'s date as a number, and the ages of two other people.',talk:'Swapping ages and phone numbers',
m:`Ich bin vierundzwanzig Jahre alt. Meine Hausnummer ist siebzehn. Heute ist der Erste. Mein Bruder ist einunddreißig und meine Oma ist fünfundsiebzig.`},

{id:'a0-3',lv:'A0',t:'Was kostet das?',en:'Big numbers and prices',can:'Understand prices and pay the right amount.',
g:['Hundreds, thousands, euros and cents',['Numbers simply join up: 345 is <i>dreihundertfünfundvierzig</i>. 2027 as a year is <i>zweitausendsiebenundzwanzig</i>.','Prices use a comma: <b>3,50 €</b> is <i>drei Euro fünfzig</i>. <b>Euro</b> has no plural s after a number.','A dot marks thousands: <b>1.200</b> is one thousand two hundred, not one point two.'],[['Written','Spoken'],['2,80 €','zwei Euro achtzig'],['14,99 €','vierzehn Euro neunundneunzig'],['101','hunderteins'],['250','zweihundertfünfzig'],['1.000','tausend'],['1.999 (year)','neunzehnhundertneunundneunzig']]],
trainer:'price',
w:`tausend|thousand
der Euro, -s|euro
der Cent, -s|cent
das Kleingeld|small change
die Karte, -n|card
bar|in cash
zahlen|to pay
viel|much, a lot
wenig|little, not much
halb|half
ein Kilo|a kilo
ein Stück|a piece
die Flasche, -n|bottle
die Tüte, -n|bag`,
r:{t:'Auf dem Markt',x:`Verkäuferin: Guten Morgen! Was darf es sein?
Kunde: Ein Kilo Äpfel, bitte. Was kosten die Tomaten?
Verkäuferin: Zwei Euro neunzig das Kilo.
Kunde: Dann ein halbes Kilo, bitte.
Verkäuferin: Das macht zusammen vier Euro fünfundzwanzig.
Kunde: Kann ich mit Karte zahlen?
Verkäuferin: Leider nur bar. Brauchen Sie eine Tüte?
Kunde: Nein, danke.`,q:[['What does a kilo of tomatoes cost?',['€2.19','€2.90','€9.20'],1],['What is the total?',['€4.25','€4.52','€5.24'],0],['How does he have to pay?',['By card','By phone','In cash'],2]]},
d:`Was {kostet} das?|What does that cost?
Das macht {drei} Euro fünfzig.|That comes to €3.50.
Kann ich mit {Karte} zahlen?|Can I pay by card?
Ich zahle {bar}.|I'm paying in cash.
Ein {halbes} Kilo, bitte.|Half a kilo, please.
Ich habe kein {Kleingeld}.|I have no change.
Das ist zu {viel}.|That is too much.
{Hundert} Gramm Käse, bitte.|100 grams of cheese, please.`,
o:`Kann ich mit Karte zahlen?|Can I pay by card?
Was kosten die Tomaten?|What do the tomatoes cost?
Das macht zusammen neun Euro.|That comes to nine euros altogether.`,
say:'Write a shopping list with five items. Put the amount and the price of each in words.',talk:'Buying fruit and vegetables at a market',
m:`Ein Kilo Äpfel: zwei Euro neunzig. Zwei Flaschen Wasser: ein Euro zwanzig. Ein Brot: drei Euro fünfzig. Hundert Gramm Käse: zwei Euro. Ein halbes Kilo Tomaten: ein Euro fünfundvierzig.`},

{id:'a0-4',lv:'A0',t:'Einen Kaffee, bitte',en:'Coffee, bakery and snacks',can:'Order coffee and something from the bakery without panic.',
g:['Five phrases that work at any counter',['<b>Ich hätte gern …</b> (I\'d like), <b>Für mich …, bitte</b> (for me), or just <b>Einen Kaffee, bitte.</b>','Masculine drinks take <b>einen</b>: <i>einen Kaffee, einen Tee</i>. Neuter take <b>ein</b>: <i>ein Wasser</i>. Feminine take <b>eine</b>: <i>eine Cola, eine Schokolade</i>.','You will hear <b>Zum Hieressen oder zum Mitnehmen?</b> (eat in or take away), <b>Sonst noch etwas?</b> (anything else) and <b>Stimmt so</b> is what you say for "keep the change".'],[['You want','Say'],['a white coffee','einen Milchkaffee'],['a cappuccino','einen Cappuccino'],['tap water','Leitungswasser'],['sparkling / still','mit / ohne Kohlensäure'],['oat milk','mit Hafermilch'],['to take away','zum Mitnehmen']]],
w:`der Milchkaffee, -s|white coffee
die Milch|milk
der Zucker|sugar
die heiße Schokolade|hot chocolate
die Tasse, -n|cup
das Glas, ¨-er|glass
die Brezel, -n|pretzel
das Stück Kuchen|piece of cake
das belegte Brötchen|filled roll
die Bäckerei, -en|bakery
die Speisekarte, -n|menu
das Trinkgeld|tip
zum Mitnehmen|to take away
mit|with
ohne|without
noch etwas|something else
lecker|tasty`,
r:{t:'In der Bäckerei',x:`Verkäufer: Hallo! Was bekommen Sie?
Kundin: Einen Milchkaffee und eine Brezel, bitte.
Verkäufer: Zum Hieressen oder zum Mitnehmen?
Kundin: Zum Mitnehmen.
Verkäufer: Mit Zucker?
Kundin: Nein, ohne Zucker, bitte.
Verkäufer: Sonst noch etwas?
Kundin: Nein, das ist alles.
Verkäufer: Vier Euro achtzig, bitte.
Kundin: Fünf. Stimmt so.`,q:[['What does she order to eat?',['Cake','A pretzel','A roll'],1],['Where will she have it?',['She takes it away','In the bakery','At a table outside'],0],['How much tip does she leave?',['Nothing','80 cents','20 cents'],2]]},
d:`{Einen} Kaffee, bitte.|A coffee, please.
{Ein} Wasser, bitte.|A water, please.
Ich hätte {gern} ein Stück Kuchen.|I would like a piece of cake.
Einen Tee {ohne} Zucker, bitte.|A tea without sugar, please.
Kaffee {mit} Milch?|Coffee with milk?
Zum {Mitnehmen}, bitte.|To take away, please.
Die {Speisekarte}, bitte.|The menu, please.
Stimmt {so}.|Keep the change.`,
o:`Ich hätte gern einen Milchkaffee.|I would like a white coffee.
Haben Sie auch Hafermilch?|Do you have oat milk too?
Eine Brezel zum Mitnehmen, bitte.|A pretzel to take away, please.`,
say:'Write your perfect order: a drink exactly how you like it, something to eat, and how you pay.',talk:'Ordering at a busy bakery',
m:`Hallo! Ich hätte gern einen Cappuccino mit Hafermilch, ohne Zucker, und ein Stück Kuchen. Zum Mitnehmen, bitte. Kann ich mit Karte zahlen? Danke, tschüss!`},

{id:'a0-5',lv:'A0',t:'Hilfe! Noch einmal, bitte',en:'Survival phrases',can:'Keep a conversation alive when you don\'t understand.',
g:['Learn these as whole phrases',['Don\'t take them apart yet. Say each one until it comes out by itself. They keep people speaking German to you instead of switching to English.','Emergency numbers in Germany: <b>112</b> for ambulance and fire, <b>110</b> for the police.'],[['English','German'],['Sorry, excuse me','Entschuldigung'],['I don\'t understand','Ich verstehe nicht'],['Once more, please','Noch einmal, bitte'],['More slowly, please','Langsamer, bitte'],['What does … mean?','Was bedeutet …?'],['How do you say …?','Wie sagt man …?'],['My German is not good yet','Mein Deutsch ist noch nicht gut'],['Where is the toilet?','Wo ist die Toilette?']]],
w:`Entschuldigung|sorry, excuse me
noch einmal|once more
langsam|slow, slowly
ein bisschen|a little
bedeuten|to mean
sagen|to say
die Frage, -n|question
die Antwort, -en|answer
das Wort, ¨-er|word
die Toilette, -n|toilet
der Ausgang, ¨-e|exit
der Eingang, ¨-e|entrance
die Polizei|police
offen|open
geschlossen|closed
kein Problem|no problem`,
r:{t:'Ein bisschen Deutsch',x:`Frau: Entschuldigung, wissen Sie, wo der Eingang ist?
Sie: Tut mir leid, ich verstehe nicht. Noch einmal, bitte?
Frau: Wo ist der Eingang?
Sie: Ah! Der Eingang ist dort links.
Frau: Danke! Sie sprechen gut Deutsch.
Sie: Danke, nur ein bisschen. Was bedeutet "geschlossen"?
Frau: Das bedeutet "nicht offen".`,q:[['What is the woman looking for?',['The toilet','The entrance','The exit'],1],['Where is it?',['On the left','On the right','Straight ahead'],0],['What does "geschlossen" mean?',['Open','Empty','Closed'],2]]},
d:`Ich {verstehe} nicht.|I don't understand.
Noch {einmal}, bitte.|Once more, please.
Können Sie bitte {langsam} sprechen?|Can you speak slowly, please?
Was {bedeutet} das?|What does that mean?
Wie {sagt} man das auf Deutsch?|How do you say that in German?
Ich spreche ein {bisschen} Deutsch.|I speak a little German.
Wo ist die {Toilette}?|Where is the toilet?
Ich habe eine {Frage}.|I have a question.`,
o:`Wie sagt man das auf Deutsch?|How do you say that in German?
Ich spreche nur ein bisschen Deutsch.|I only speak a little German.
Können Sie das bitte wiederholen?|Can you repeat that please?`,
say:'Write a short scene: somebody asks you something, you don\'t understand, and you rescue the conversation with three of these phrases.',talk:'A stranger asks you something and you don\'t catch it',
m:`Mann: Wo ist hier die Apotheke?
Ich: Entschuldigung, ich verstehe nicht. Noch einmal, bitte?
Mann: Wo ist die Apotheke?
Ich: Langsamer, bitte. Was bedeutet „Apotheke“?
Mann: Da kauft man Tabletten.
Ich: Ah! Dort links.`},

{id:'a0-6',lv:'A0',t:'Montag, Dienstag …',en:'Days, months and seasons',can:'Say dates, days and birthdays.',
g:['am, im and dates',['<b>am</b> for days and dates: <i>am Montag, am 3. Mai</i>. <b>im</b> for months and seasons: <i>im Juli, im Winter</i>. All days, months and seasons are <b>der</b>.','Dates use ordinal numbers, and the dot means "th": 1. erste, 2. zweite, 3. dritte, 4. vierte, 7. siebte, and from 20 on <b>-ste</b>.','<i>Heute ist der <b>dritte</b> Mai. Ich habe am <b>dritten</b> Mai Geburtstag.</i>'],[['Days','Months','Seasons'],['Montag, Dienstag','Januar, Februar, März','der Winter'],['Mittwoch, Donnerstag','April, Mai, Juni','der Frühling'],['Freitag, Samstag','Juli, August, September','der Sommer'],['Sonntag','Oktober, November, Dezember','der Herbst']]],
w:`der Montag|Monday
der Dienstag|Tuesday
der Mittwoch|Wednesday
der Donnerstag|Thursday
der Freitag|Friday
der Samstag|Saturday
der Sonntag|Sunday
der Frühling|spring
der Sommer|summer
der Herbst|autumn
der Winter|winter
der Monat, -e|month
der Tag, -e|day
der Geburtstag, -e|birthday
morgen|tomorrow
übermorgen|the day after tomorrow`,
r:{t:'Wann hast du Geburtstag?',x:`Emma: Wann hast du Geburtstag, Luis?
Luis: Am zwölften Juli. Im Sommer! Und du?
Emma: Am ersten Februar. Im Winter ist es immer kalt.
Luis: Und was machst du am Freitag?
Emma: Am Freitag habe ich keine Zeit, aber am Samstag.
Luis: Prima, dann bis Samstag!`,q:[['When is Luis\'s birthday?',['12 July','2 July','12 June'],0],['When is Emma\'s birthday?',['In January','In February','In summer'],1],['Which day do they meet?',['Friday','Sunday','Saturday'],2]]},
d:`{Am} Montag habe ich Zeit.|On Monday I have time.
{Im} Sommer ist es warm.|In summer it is warm.
Nach Dienstag kommt {Mittwoch}.|After Tuesday comes Wednesday.
Der erste Monat ist der {Januar}.|The first month is January.
Heute ist der {dritte} Mai.|Today is the third of May.
Ich habe {im} August Geburtstag.|My birthday is in August.
Eine Woche hat {sieben} Tage.|A week has seven days.
Im {Winter} ist es kalt.|In winter it is cold.`,
o:`Wann hast du Geburtstag?|When is your birthday?
Am Samstag habe ich Zeit.|On Saturday I have time.
Im Winter ist es hier sehr kalt.|In winter it is very cold here.`,
say:'Write your plan for the week, one short sentence per day. Add when your birthday is.',talk:'Finding a day to meet',
m:`Am Montag arbeite ich. Am Dienstag lerne ich Deutsch. Am Mittwoch spiele ich Fußball. Am Donnerstag koche ich. Am Freitag habe ich frei. Am Samstag kommt Anna. Am Sonntag schlafe ich lange. Ich habe am dritten Mai Geburtstag.`},

{id:'a0-7',lv:'A0',t:'Wie spät ist es?',en:'Telling the time',can:'Ask for and understand times, both ways of saying them.',
g:['Two systems, both in daily use',['<b>Official</b> (trains, appointments): 24 hours. 15:30 is <i>fünfzehn Uhr dreißig</i>.','<b>Everyday</b>: 12 hours with <b>nach</b> (past), <b>vor</b> (to), <b>Viertel</b> and <b>halb</b>.','The trap: <b>halb vier</b> is <b>3:30</b>, half way to four. Being an hour late is a classic beginner mistake.'],[['Time','Everyday','Official'],['3:00','drei Uhr','drei / fünfzehn Uhr'],['3:10','zehn nach drei','drei Uhr zehn'],['3:15','Viertel nach drei','drei Uhr fünfzehn'],['3:30','halb vier','drei Uhr dreißig'],['3:45','Viertel vor vier','drei Uhr fünfundvierzig'],['3:50','zehn vor vier','drei Uhr fünfzig']]],
trainer:'time',
w:`die Stunde, -n|hour
die Minute, -n|minute
das Viertel, -|quarter
der Mittag, -e|midday
die Mitternacht|midnight
der Vormittag, -e|morning (before noon)
der Nachmittag, -e|afternoon
die Nacht, ¨-e|night
pünktlich|on time
jetzt|now
bald|soon
später|later
von … bis|from … to
vor|before, to
nach|after, past`,
r:{t:'Der Termin',x:`Frau Wolf: Praxis Doktor Lang, guten Tag.
Herr Maier: Guten Tag, ich brauche einen Termin.
Frau Wolf: Geht es morgen um halb zehn?
Herr Maier: Leider nein, ich arbeite von acht bis zwölf.
Frau Wolf: Und am Nachmittag? Um Viertel nach drei?
Herr Maier: Ja, das geht.
Frau Wolf: Gut, morgen um fünfzehn Uhr fünfzehn.`,q:[['What time is "halb zehn"?',['10:30','9:30','9:10'],1],['Until when does Mr Maier work?',['12:00','8:00','15:15'],0],['When is the appointment?',['3:45 pm','9:30 am','3:15 pm'],2]]},
d:`Wie {spät} ist es?|What time is it?
Es ist {halb} acht.|It is 7:30.
Es ist Viertel {nach} drei.|It is 3:15.
Es ist Viertel {vor} sechs.|It is 5:45.
Der Zug fährt {um} neun Uhr.|The train leaves at nine.
Ich arbeite {von} acht bis fünf.|I work from eight to five.
Halb {zwei} ist 1:30.|(1:30 in everyday German)
Eine Stunde hat sechzig {Minuten}.|An hour has sixty minutes.`,
o:`Es ist Viertel nach drei.|It is quarter past three.
Ich arbeite von acht bis fünf.|I work from eight to five.
Der Film beginnt um halb neun.|The film starts at half past eight.`,
say:'Write five things you do on a normal day with the time in words, everyday style.',talk:'Booking an appointment by phone',
m:`Um halb acht trinke ich Kaffee. Um Viertel vor neun fahre ich zur Arbeit. Um zwölf Uhr esse ich. Um Viertel nach fünf bin ich zu Hause. Um elf Uhr schlafe ich.`},

{id:'a0-8',lv:'A0',t:'Rot, grün, blau',en:'Colours, sizes, likes and dislikes',can:'Say what you like, describe things simply and ask for your size.',
g:['gern, mögen and simple descriptions',['To like <b>doing</b> something, add <b>gern</b> after the verb: <i>Ich koche gern.</i> To dislike it: <b>nicht gern</b>.','To like a <b>thing</b>, use <b>mögen</b>: <i>ich mag, du magst, er mag, wir mögen</i>.','After <i>ist</i>, colours and adjectives never change: <i>Die Jacke ist blau. Das Haus ist groß.</i>'],[['I like …','German'],['coffee','Ich mag Kaffee.'],['cooking','Ich koche gern.'],['cooking most of all','Am liebsten koche ich.'],['not …','Ich mag keinen Fisch.'],['this','Das gefällt mir.']]],
w:`rot|red
blau|blue
grün|green
gelb|yellow
schwarz|black
weiß|white
grau|grey
braun|brown
rosa|pink
lila|purple
groß|big, tall
klein|small
neu|new
alt|old
gut|good
schlecht|bad
mögen|to like
gern|gladly (like doing)`,
r:{t:'Im Laden',x:`Verkäuferin: Kann ich helfen?
Kunde: Ja, ich suche ein T-Shirt. Ich mag Blau und Schwarz.
Verkäuferin: Das hier ist neu. Welche Größe haben Sie?
Kunde: Größe M. Haben Sie es auch in Schwarz?
Verkäuferin: In Schwarz nur in L, in Blau auch in M.
Kunde: L ist zu groß. Dann nehme ich Blau.`,q:[['What is he looking for?',['A jacket','A T-shirt','Shoes'],1],['What is the problem with black?',['It only comes in L','It is too expensive','He dislikes it'],0],['What does he take?',['Black, L','Nothing','Blue, M'],2]]},
d:`Die Sonne ist {gelb}.|The sun is yellow.
Ich {mag} Kaffee.|I like coffee. (mögen)
Ich koche {gern}.|I like cooking.
{Magst} du Musik?|Do you like music? (du)
Das T-Shirt ist zu {groß}.|The T-shirt is too big.
Der Schnee ist {weiß}.|The snow is white.
Haben Sie das in {Schwarz}?|Do you have that in black?
Mein Auto ist nicht neu, es ist {alt}.|My car isn't new, it's old.`,
o:`Haben Sie das auch in Blau?|Do you have that in blue too?
Ich spiele gern am Computer.|I like playing on the computer.
Die Jacke ist zu klein.|The jacket is too small.`,
say:'Write four things you like, two you don\'t, and describe three things near you with a colour and a size.',talk:'Talking about likes and dislikes',
m:`Ich mag Kaffee und Musik. Ich koche gern und ich spiele gern am Computer. Ich mag keinen Fisch und ich putze nicht gern. Meine Tasse ist rot und klein. Der Tisch ist braun und groß. Mein Handy ist schwarz und neu.`},

{id:'a1-1',lv:'A1',t:'Hallo!',en:'Meeting people',can:'Say hello, give your name and say where you come from.',
g:['The verb sein (to be)',['German changes the verb for each person. <b>Sein</b> is irregular and you will use it every day, so learn it by heart.','<b>du</b> is for friends, family and children. <b>Sie</b>, with a capital S, is polite: shops, offices, strangers.','Nouns always take a capital letter: <i>der Name, die Stadt</i>.'],[['Person','sein'],['ich (I)','bin'],['du (you)','bist'],['er / sie / es','ist'],['wir (we)','sind'],['ihr (you all)','seid'],['sie / Sie (they / you)','sind']]],
w:`hallo|hello
guten Morgen|good morning
guten Tag|good day, hello
tschüss|bye
auf Wiedersehen|goodbye
bitte|please, you're welcome
danke|thank you
ja|yes
nein|no
der Name, -n|name
die Frau, -en|woman, Mrs
der Mann, ¨-er|man
der Freund, -e|friend (male), boyfriend
die Freundin, -nen|friend (female), girlfriend
das Land, ¨-er|country
müde|tired`,
r:{t:'Am ersten Tag',x:`Lena: Hallo! Ich bin Lena. Und wer bist du?
Tom: Hallo, Lena. Ich bin Tom. Ich bin aus Schottland.
Lena: Schön! Bist du Student?
Tom: Nein, ich bin Programmierer. Und du?
Lena: Ich bin Lehrerin. Das ist Jonas. Er ist mein Freund.
Tom: Hallo, Jonas! Seid ihr aus Berlin?
Lena: Ja, wir sind aus Berlin.`,q:[['Where is Tom from?',['Berlin','Scotland','Austria'],1],['What does Lena do?',['She is a teacher','She is a student','She is a programmer'],0],['Who is from Berlin?',['Only Jonas','Tom and Lena','Lena and Jonas'],2]]},
d:`Ich {bin} müde.|I am tired.
Du {bist} nett.|You are nice. (du)
Das {ist} mein Freund.|That is my friend.
Wir {sind} aus Schottland.|We are from Scotland.
{Seid} ihr Studenten?|Are you all students?
Sie {sind} sehr freundlich, Frau Klein.|You are very kind, Mrs Klein. (polite)
Lena {ist} aus Berlin.|Lena is from Berlin.
{Guten} Morgen, Herr Weber!|Good morning, Mr Weber!`,
o:`Ich bin aus Schottland.|I am from Scotland.
Wer ist die Frau?|Who is the woman?
Wir sind heute sehr müde.|We are very tired today.`,
say:'Introduce yourself in four sentences: name, where you are from, what you are, and one friend.',talk:'Meeting someone new at a party',
m:`Hallo! Ich bin Sam. Ich bin aus Schottland. Ich bin Programmierer. Das ist meine Freundin Lena, sie ist Lehrerin.`},

{id:'a1-2',lv:'A1',t:'Ich lerne Deutsch',en:'Talking about what you do',can:'Say what you do, where you live and ask simple questions.',
g:['Regular verbs, and the verb in second place',['Take off <b>-en</b> and add the ending. If the stem ends in -t or -d, add an extra e: <i>du arbeitest, er arbeitet</i>.','In a statement the verb is always the <b>second idea</b>: <i>Heute lerne ich Deutsch.</i> The subject simply moves behind the verb.','Yes/no questions start with the verb: <i>Wohnst du hier?</i> Other questions start with a question word: wer, was, wo, woher, wohin, wann, wie, warum.'],[['Person','lernen','arbeiten'],['ich','lerne','arbeite'],['du','lernst','arbeitest'],['er / sie / es','lernt','arbeitet'],['wir','lernen','arbeiten'],['ihr','lernt','arbeitet'],['sie / Sie','lernen','arbeiten']]],
w:`lernen|to learn
wohnen|to live (somewhere)
arbeiten|to work
kommen|to come
spielen|to play
machen|to do, to make
heißen|to be called
verstehen|to understand
die Sprache, -n|language
die Stadt, ¨-e|city, town
das Spiel, -e|game
der Computer, -|computer
wo|where
woher|where from
wann|when
heute|today`,
r:{t:'Ein Profil',x:`Ich heiße Mia und wohne in Hamburg. Ich komme aus Irland. Ich arbeite in einem Café und lerne Deutsch.
Heute lerne ich mit Paul. Paul kommt aus Köln und spricht sehr schnell. Ich verstehe nicht alles, aber das ist okay.
Abends spielen wir oft Computerspiele. Was machst du gern?`,q:[['Where does Mia live now?',['Ireland','Hamburg','Cologne'],1],['Why is Paul hard to follow?',['He speaks fast','He speaks quietly','He speaks English'],0],['What do they do in the evenings?',['Work in the café','Watch films','Play computer games'],2]]},
d:`Ich {lerne} Deutsch.|I am learning German. (lernen)
Wo {wohnst} du?|Where do you live? (wohnen)
Er {arbeitet} in Berlin.|He works in Berlin. (arbeiten)
{Woher} kommst du?|Where do you come from?
Heute {spielen} wir ein Spiel.|Today we are playing a game. (spielen)
Wie {heißen} Sie?|What is your name? (polite, heißen)
Ihr {macht} viel Sport.|You all do a lot of sport. (machen)
{Verstehst} du mich?|Do you understand me? (verstehen)`,
o:`Heute lerne ich Deutsch.|Today I am learning German.
Woher kommst du?|Where do you come from?
Abends spielen wir oft Computerspiele.|In the evenings we often play computer games.`,
say:'Write five sentences about yourself: where you live, what you work as or study, and what you do in the evenings. Start one sentence with "Heute".',talk:'Small talk about work and hobbies',
m:`Ich wohne in Glasgow. Ich arbeite in einem Büro. Heute lerne ich Deutsch. Abends koche ich und höre Musik. Am Wochenende spiele ich mit Freunden Computerspiele.`},

{id:'a1-3',lv:'A1',t:'Im Café',en:'Ordering food and drink',can:'Order, ask the price and pay.',
g:['der, die, das and haben',['Every noun has a gender. Learn the article as part of the word: not <i>Tisch</i>, but <i>der Tisch</i>.','Useful patterns: nouns in <b>-ung, -heit, -keit, -schaft, -ion</b> are die. Nouns in <b>-chen</b> and <b>-lein</b> are das. Most nouns in <b>-e</b> are die.','Order with <b>Ich hätte gern …</b> or <b>Ich möchte …</b>. Both are polite, and both take the accusative, which you meet properly in the next unit: masculine <i>ein</i> becomes <i>einen</i>.'],[['','the','a / an'],['masculine','der Kaffee','ein Kaffee'],['feminine','die Suppe','eine Suppe'],['neuter','das Brot','ein Brot'],['plural','die Brötchen','(none)']]],
w:`der Kaffee, -s|coffee
der Tee, -s|tea
das Wasser|water
das Bier, -e|beer
der Saft, ¨-e|juice
das Brot, -e|bread
das Brötchen, -|bread roll
der Kuchen, -|cake
der Käse|cheese
die Suppe, -n|soup
der Apfel, ¨-|apple
das Ei, -er|egg
die Rechnung, -en|bill
haben|to have
kosten|to cost
zusammen|together`,
r:{t:'Zwei Kaffee, bitte',x:`Kellnerin: Guten Tag! Was möchten Sie?
Gast: Ich hätte gern einen Kaffee und ein Stück Kuchen.
Kellnerin: Mit Milch und Zucker?
Gast: Nur mit Milch, bitte. Haben Sie auch Suppe?
Kellnerin: Ja, heute haben wir Tomatensuppe.
Gast: Gut, dann auch eine Suppe, bitte.
Kellnerin: Gern. Das macht zusammen zwölf Euro fünfzig.`,q:[['How does the guest take the coffee?',['Black','With milk','With milk and sugar'],1],['Which soup is there today?',['Tomato','Potato','Onion'],0],['What is the total?',['€2.50','€20.50','€12.50'],2]]},
d:`{Der} Kaffee ist heiß.|The coffee is hot.
{Die} Suppe ist gut.|The soup is good.
{Das} Brot ist frisch.|The bread is fresh.
Ich {habe} Hunger.|I am hungry. (haben)
{Hast} du Durst?|Are you thirsty? (haben, du)
Was {kostet} das?|What does that cost?
Die {Rechnung}, bitte!|The bill, please!
Ich hätte gern {einen} Tee.|I would like a tea.`,
o:`Ich hätte gern einen Kaffee.|I would like a coffee.
Was kostet der Kuchen?|What does the cake cost?
Haben Sie heute Suppe?|Do you have soup today?`,
say:'Write a short café conversation: greet, order two things, ask a question, and ask for the bill.',talk:'Ordering in a café',
m:`Gast: Guten Tag! Ich hätte gern einen Tee und ein Brötchen mit Käse.
Kellner: Gern. Mit Milch?
Gast: Nein, danke. Haben Sie auch Kuchen?
Kellner: Ja, Apfelkuchen.
Gast: Gut, dann ein Stück Apfelkuchen, bitte.
…
Gast: Die Rechnung, bitte!
Kellner: Das macht neun Euro achtzig.`},

{id:'a1-4',lv:'A1',t:'Meine Familie',en:'Family and things you have',can:'Talk about your family, your pets and what you own.',
g:['The accusative: who gets the action',['The thing that is seen, had, bought or eaten goes in the <b>accusative</b>. Only the masculine changes: <i>der → den, ein → einen, kein → keinen, mein → meinen</i>.','<b>kein</b> means "no / not a" and replaces <i>ein</i>: <i>Ich habe keinen Hund.</i> Use <b>nicht</b> for everything else: <i>Ich komme nicht.</i>','Also accusative: after <b>für, ohne, durch, gegen, um</b>.'],[['','Nominative','Accusative'],['masc.','der / ein / mein Hund','den / einen / meinen Hund'],['fem.','die / eine / meine Katze','die / eine / meine Katze'],['neut.','das / ein / mein Kind','das / ein / mein Kind'],['plural','die / meine Kinder','die / meine Kinder']]],
w:`die Familie, -n|family
die Mutter, ¨-|mother
der Vater, ¨-|father
die Eltern (Pl.)|parents
der Bruder, ¨-|brother
die Schwester, -n|sister
das Kind, -er|child
die Großmutter, ¨-|grandmother
der Hund, -e|dog
die Katze, -n|cat
das Haus, ¨-er|house
das Auto, -s|car
kaufen|to buy
brauchen|to need
kennen|to know (a person)
lieben|to love`,
r:{t:'Ein Familienfoto',x:`Das ist meine Familie. Links siehst du meine Mutter und meinen Vater. Sie haben ein Haus und einen Garten.
Ich habe einen Bruder und eine Schwester. Mein Bruder heißt Felix. Er hat zwei Kinder, aber kein Auto.
Meine Schwester hat keine Kinder. Sie hat einen Hund und drei Katzen! Ich habe keinen Hund, denn meine Wohnung ist klein.`,q:[['Who has no car?',['Felix','The sister','The parents'],0],['How many pets does the sister have?',['Three','Four','One'],1],['Why does the writer have no dog?',['It costs too much','He prefers cats','The flat is small'],2]]},
d:`Ich habe {einen} Bruder.|I have a brother.
Er hat {keine} Schwester.|He has no sister.
Siehst du {den} Hund?|Do you see the dog?
Ich kaufe {ein} Auto.|I am buying a car.
Wir haben {keinen} Hund.|We don't have a dog.
Kennst du {meinen} Vater?|Do you know my father?
Das Geschenk ist für {meine} Mutter.|The present is for my mother.
Ich gehe nicht ohne {den} Hund.|I'm not going without the dog.`,
o:`Meine Schwester hat einen Hund.|My sister has a dog.
Ich habe leider kein Auto.|Unfortunately I have no car.
Kennst du meinen Bruder?|Do you know my brother?`,
say:'Describe your family or a made-up one in six sentences. Say what each person has and does not have.',talk:'Showing someone your family photos',
m:`Meine Familie ist klein. Ich habe eine Mutter und einen Vater, aber keine Schwester. Mein Bruder heißt Tom. Er hat einen Hund und ein altes Auto. Meine Eltern haben ein Haus und einen Garten. Ich habe keinen Hund, aber ich habe eine Katze.`},

{id:'a1-5',lv:'A1',t:'Mein Tag',en:'Daily routine and time',can:'Tell the time and describe your day.',
g:['Separable verbs and vowel changes',['Some verbs split. The front part goes to the <b>end</b>: <i>aufstehen → Ich stehe um sieben auf.</i> Common front parts: an-, auf-, aus-, ein-, mit-, ab-, zurück-.','Some strong verbs change their vowel, but only for <b>du</b> and <b>er/sie/es</b>: fahren → du fährst, sehen → er sieht, essen → sie isst.','Time: <b>um</b> acht Uhr, <b>am</b> Montag, <b>am</b> Abend, <b>im</b> Januar. Careful: <b>halb acht</b> is 7:30, half way to eight.'],[['Infinitive','ich','du','er / sie / es'],['fahren','fahre','fährst','fährt'],['schlafen','schlafe','schläfst','schläft'],['essen','esse','isst','isst'],['sehen','sehe','siehst','sieht'],['sprechen','spreche','sprichst','spricht'],['nehmen','nehme','nimmst','nimmt']]],
w:`aufstehen|to get up
einkaufen|to go shopping
fernsehen|to watch TV
anfangen|to begin
anrufen|to phone
schlafen|to sleep
essen|to eat
fahren|to drive, to go (by vehicle)
der Morgen, -|morning
der Abend, -e|evening
die Woche, -n|week
die Uhr, -en|clock, o'clock
das Frühstück, -e|breakfast
früh|early
spät|late
immer|always`,
r:{t:'Ein Montag',x:`Am Montag stehe ich um halb sieben auf. Ich frühstücke und trinke einen Kaffee. Um acht Uhr fährt mein Bus.
Die Arbeit fängt um halb neun an. Mittags esse ich mit meiner Kollegin Anna. Sie isst immer Salat.
Um fünf Uhr kaufe ich ein. Am Abend rufe ich meine Mutter an oder sehe fern. Ich schlafe meistens um elf Uhr.`,q:[['When does the writer get up?',['6:30','7:30','6:00'],0],['When does work start?',['9:30','8:30','8:00'],1],['What happens at five?',['A phone call','Watching TV','Shopping'],2]]},
d:`Ich stehe um sieben Uhr {auf}.|I get up at seven. (aufstehen)
Der Film {fängt} um acht an.|The film starts at eight. (anfangen)
Er {fährt} mit dem Bus.|He goes by bus. (fahren)
{Schläfst} du lange?|Do you sleep long? (schlafen, du)
{Am} Montag arbeite ich nicht.|On Monday I don't work.
{Um} neun Uhr kommt Paul.|Paul is coming at nine.
Sie {isst} immer Salat.|She always eats salad. (essen)
Ich rufe dich morgen {an}.|I'll phone you tomorrow. (anrufen)`,
o:`Am Abend rufe ich meine Mutter an.|In the evening I phone my mother.
Wann stehst du auf?|When do you get up?
Um acht Uhr fährt mein Bus.|My bus goes at eight o'clock.`,
say:'Describe a normal day from getting up to going to sleep. Use at least three separable verbs and four times.',talk:'Comparing daily routines with a flatmate',
m:`Ich stehe um sieben Uhr auf und frühstücke. Um halb neun fange ich mit der Arbeit an. Mittags esse ich einen Salat. Um fünf Uhr kaufe ich ein. Am Abend rufe ich meine Freundin an oder sehe fern. Um elf Uhr schlafe ich.`},

{id:'a1-6',lv:'A1',t:'In der Stadt',en:'Getting around',can:'Ask for directions and say how you travel.',
g:['The dative after mit, zu, bei, von, aus, nach, seit',['These prepositions <b>always</b> take the dative: <b>aus, bei, mit, nach, seit, von, zu</b>.','Short forms: zu dem = <b>zum</b>, zu der = <b>zur</b>, bei dem = <b>beim</b>, von dem = <b>vom</b>.','<b>nach</b> Berlin, <b>nach</b> Hause (cities, most countries, home). <b>zum</b> Bahnhof, <b>zur</b> Post (places). <b>zu</b> Anna (people).'],[['','Nominative','Dative'],['masc.','der / ein Bus','dem / einem Bus'],['fem.','die / eine Bahn','der / einer Bahn'],['neut.','das / ein Auto','dem / einem Auto'],['plural','die Freunde','den Freunden (+n)']]],
w:`der Bahnhof, ¨-e|train station
der Zug, ¨-e|train
der Bus, -se|bus
die U-Bahn, -en|underground
das Fahrrad, ¨-er|bicycle
die Straße, -n|street
die Haltestelle, -n|stop (bus, tram)
die Fahrkarte, -n|ticket
der Supermarkt, ¨-e|supermarket
die Post|post office
die Apotheke, -n|pharmacy
links|left
rechts|right
geradeaus|straight ahead
weit|far
zu Fuß|on foot`,
r:{t:'Wo ist der Bahnhof?',x:`Touristin: Entschuldigung, wie komme ich zum Bahnhof?
Mann: Gehen Sie hier geradeaus und dann links. Zu Fuß sind es zwanzig Minuten.
Touristin: Das ist weit. Fährt auch ein Bus?
Mann: Ja, mit dem Bus Nummer 5 sind es nur sechs Minuten. Die Haltestelle ist bei der Post.
Touristin: Wo kaufe ich eine Fahrkarte?
Mann: Beim Fahrer oder mit dem Handy.
Touristin: Vielen Dank!`,q:[['How long is the walk?',['5 minutes','6 minutes','20 minutes'],2],['Where is the bus stop?',['By the post office','By the station','By the pharmacy'],0],['Where can she buy a ticket?',['Only at the station','From the driver or by phone','At the supermarket'],1]]},
d:`Ich fahre mit {dem} Bus.|I go by bus.
Wie komme ich {zum} Bahnhof?|How do I get to the station?
Wir gehen {zur} Post.|We are going to the post office.
Sie fährt mit {der} U-Bahn.|She takes the underground.
Im Sommer fahre ich {nach} Berlin.|In summer I'm going to Berlin.
Ich komme {aus} Schottland.|I come from Scotland.
Er wohnt {bei} seinen Eltern.|He lives with his parents. (at their place)
Ich lerne {seit} einem Jahr Deutsch.|I have been learning German for a year.`,
o:`Wie komme ich zum Bahnhof?|How do I get to the station?
Ich fahre mit dem Fahrrad.|I go by bike.
Gehen Sie hier geradeaus und dann links.|Go straight ahead here and then left.`,
say:'Explain to a visitor how to get from your home to the nearest shop or station.',talk:'Asking a stranger for directions',
m:`Gehen Sie hier geradeaus bis zur Apotheke. Dann gehen Sie rechts. Nach hundert Metern kommt ein Supermarkt. Zum Bahnhof fahren Sie am besten mit dem Bus Nummer 4. Die Haltestelle ist bei der Post.`},

{id:'a1-7',lv:'A1',t:'Ich kann, ich muss',en:'Abilities, plans and rules',can:'Say what you can, must, want to and are allowed to do.',
g:['Modal verbs send the other verb to the end',['The modal takes second place and the main verb goes to the <b>very end</b>, as an infinitive: <i>Ich muss heute lange arbeiten.</i>','ich and er/sie/es have the same form, with no ending: <i>ich kann, er kann</i>.','Trap: <b>nicht müssen</b> means "don\'t have to". For "must not", use <b>nicht dürfen</b>.'],[['','ich / er','du','wir / sie / Sie'],['können (can)','kann','kannst','können'],['müssen (must)','muss','musst','müssen'],['wollen (want to)','will','willst','wollen'],['dürfen (may)','darf','darfst','dürfen'],['sollen (should)','soll','sollst','sollen'],['möchten (would like)','möchte','möchtest','möchten']]],
w:`können|can, to be able to
müssen|must, to have to
wollen|to want to
dürfen|may, to be allowed to
sollen|to be supposed to
helfen|to help
schwimmen|to swim
kochen|to cook
rauchen|to smoke
warten|to wait
die Zeit, -en|time
die Arbeit, -en|work
das Kino, -s|cinema
die Hausaufgabe, -n|homework
vielleicht|perhaps
leider|unfortunately`,
r:{t:'Hast du Zeit?',x:`Nina: Hallo Ben! Willst du heute Abend ins Kino gehen?
Ben: Ich möchte gern, aber ich kann leider nicht. Ich muss arbeiten.
Nina: Schade. Kannst du am Samstag?
Ben: Ja, am Samstag muss ich nicht arbeiten.
Nina: Super! Wir können zuerst zusammen kochen.
Ben: Gute Idee. Darf ich meinen Bruder mitbringen?
Nina: Natürlich! Er soll Hunger mitbringen.`,q:[['Why can\'t Ben come tonight?',['He is ill','He has to work','He has no money'],1],['What do they do first on Saturday?',['Cook','Watch a film','Visit his brother'],0],['What does Ben ask?',['Whether to bring food','Whether to come early','Whether he may bring his brother'],2]]},
d:`Ich {kann} gut schwimmen.|I can swim well.
Du {musst} warten.|You must wait.
Hier {darf} man nicht rauchen.|You are not allowed to smoke here.
Wir {wollen} ins Kino gehen.|We want to go to the cinema.
{Kannst} du mir helfen?|Can you help me?
Am Sonntag {muss} ich nicht arbeiten.|On Sunday I don't have to work.
Ich {möchte} einen Tee trinken.|I would like to drink a tea.
Der Arzt sagt, ich {soll} viel schlafen.|The doctor says I should sleep a lot.`,
o:`Ich muss heute lange arbeiten.|I have to work long today.
Kannst du mir bitte helfen?|Can you help me please?
Hier darf man nicht rauchen.|You may not smoke here.`,
say:'Invite a friend to something, say what you want to do, and explain one thing you have to do first.',talk:'Arranging to meet a friend at the weekend',
m:`Hallo Ben! Willst du am Samstag mit mir ins Kino gehen? Ich möchte den neuen Film sehen. Vorher muss ich leider noch arbeiten, aber um sieben kann ich da sein. Wir können danach etwas essen. Kannst du kommen?`},

{id:'a1-8',lv:'A1',t:'Gestern',en:'Talking about the past',can:'Say what you did yesterday.',
g:['The perfect tense with haben',['For the past in conversation, use <b>haben + participle</b>. The participle goes to the end: <i>Ich habe gestern Pizza gegessen.</i>','Regular verbs: <b>ge…t</b> (gemacht, gespielt, gearbeitet). Strong verbs: <b>ge…en</b>, often with a new vowel (gegessen, getrunken, geschrieben). Verbs in -ieren and verbs beginning be-, ver-, er-, ent- take no ge-: <i>studiert, besucht, verstanden</i>.','For sein and haben, people say <b>war</b> and <b>hatte</b>: <i>Ich war müde. Ich hatte keine Zeit.</i>'],[['Infinitive','Participle'],['machen','gemacht'],['kaufen','gekauft'],['essen','gegessen'],['trinken','getrunken'],['sehen','gesehen'],['lesen','gelesen'],['schreiben','geschrieben'],['besuchen','besucht']]],
w:`gestern|yesterday
letzte Woche|last week
das Wochenende, -n|weekend
trinken|to drink
lesen|to read
schreiben|to write
sehen|to see
hören|to hear, to listen to
besuchen|to visit
finden|to find
das Buch, ¨-er|book
der Film, -e|film
die Musik|music
das Wetter|weather
schön|beautiful, nice
langweilig|boring`,
r:{t:'Mein Wochenende',x:`Am Samstag war das Wetter schlecht. Ich habe lange geschlafen und dann ein Buch gelesen. Am Nachmittag habe ich meine Oma besucht. Wir haben Kuchen gegessen und viel gelacht.
Am Sonntag hatte ich viel Zeit. Ich habe mit Freunden gekocht. Danach haben wir einen alten Film gesehen. Er war leider langweilig, aber der Abend war schön.`,q:[['What was the weather like on Saturday?',['Bad','Good','Hot'],0],['Who did the writer visit?',['Friends','Grandma','Parents'],1],['What was boring?',['The book','The evening','The film'],2]]},
d:`Ich habe Pizza {gegessen}.|I ate pizza. (essen)
Wir {haben} einen Film gesehen.|We saw a film.
Was hast du gestern {gemacht}?|What did you do yesterday? (machen)
Ich {war} gestern krank.|I was ill yesterday. (sein)
Sie {hatte} keine Zeit.|She had no time. (haben)
Er hat ein Buch {gelesen}.|He read a book. (lesen)
Ich habe meine Oma {besucht}.|I visited my grandma. (besuchen)
Hast du die E-Mail {geschrieben}?|Did you write the email? (schreiben)`,
o:`Was hast du gestern gemacht?|What did you do yesterday?
Am Sonntag haben wir einen Film gesehen.|On Sunday we watched a film.
Das Wetter war leider schlecht.|The weather was unfortunately bad.`,
say:'Write about last weekend in six sentences, using the perfect tense plus war and hatte.',talk:'Chatting on Monday about the weekend',
m:`Am Samstag habe ich lange geschlafen. Dann habe ich mit meinem Bruder gekocht. Das Essen war sehr gut. Am Abend haben wir einen Film gesehen. Am Sonntag hatte ich keine Zeit, denn ich habe gelernt. Das Wetter war schlecht.`},

{id:'a2-1',lv:'A2',t:'Die Wohnung',en:'Your home and where things are',can:'Describe a flat and say where things are or where you put them.',
g:['Two-way prepositions: where, or where to?',['<b>an, auf, hinter, in, neben, über, unter, vor, zwischen</b> take two cases.','<b>Wo?</b> (position, nothing moves there) → dative: <i>Das Buch liegt auf dem Tisch.</i><br><b>Wohin?</b> (movement to a new place) → accusative: <i>Ich lege das Buch auf den Tisch.</i>','in dem = <b>im</b>, in das = <b>ins</b>, an dem = <b>am</b>, an das = <b>ans</b>.'],[['Where to? (accusative)','Where? (dative)'],['stellen (stand something)','stehen (be standing)'],['legen (lay something)','liegen (be lying)'],['hängen, hängte','hängen, hing'],['setzen (sit something)','sitzen (be sitting)']]],
w:`die Wohnung, -en|flat
das Zimmer, -|room
die Küche, -n|kitchen
das Bad, ¨-er|bathroom
der Tisch, -e|table
der Stuhl, ¨-e|chair
das Bett, -en|bed
der Schrank, ¨-e|cupboard, wardrobe
das Fenster, -|window
die Wand, ¨-e|wall
die Miete, -n|rent
der Nachbar, -n|neighbour
umziehen|to move house
mieten|to rent
stellen|to put (upright)
gemütlich|cosy`,
r:{t:'Endlich umgezogen',x:`Ich habe eine neue Wohnung! Sie liegt im dritten Stock und hat zwei Zimmer. Die Miete ist nicht billig, aber die Küche ist groß und hell.
Mein Bett steht neben dem Fenster. An der Wand hängt ein altes Poster. Den Schreibtisch habe ich zwischen das Regal und die Tür gestellt.
Nur der Schrank ist ein Problem: Er passt nicht ins Schlafzimmer und steht jetzt im Flur. Mein Nachbar hat mir beim Umzug geholfen.`,q:[['Which floor is the flat on?',['Second','Third','Fourth'],1],['Where is the bed?',['Next to the window','Under the poster','By the door'],0],['What is wrong with the wardrobe?',['It is broken','It was expensive','It does not fit in the bedroom'],2]]},
d:`Das Buch liegt auf {dem} Tisch.|The book is on the table.
Ich lege das Buch auf {den} Tisch.|I put the book on the table.
Die Lampe hängt über {dem} Bett.|The lamp hangs over the bed.
Wir gehen {ins} Kino.|We are going to the cinema.
Er ist {im} Bad.|He is in the bathroom.
Stell den Stuhl an {die} Wand!|Put the chair against the wall!
Die Katze schläft unter {der} Decke.|The cat sleeps under the blanket.
Ich {stelle} die Flasche in den Schrank.|I put the bottle in the cupboard. (upright)`,
o:`Das Bild hängt an der Wand.|The picture hangs on the wall.
Ich stelle den Stuhl neben das Bett.|I put the chair next to the bed.
Wir sind letzte Woche umgezogen.|We moved house last week.`,
say:'Describe your room so that somebody could draw it. Say where at least six things are.',talk:'Viewing a flat with a landlord',
m:`Mein Zimmer ist klein, aber gemütlich. Das Bett steht links an der Wand. Neben dem Bett steht ein kleiner Tisch, und auf dem Tisch steht eine Lampe. Der Schreibtisch steht vor dem Fenster. Über dem Schreibtisch hängt ein Poster. Meine Schuhe liegen leider immer unter dem Bett. Der Schrank steht zwischen der Tür und dem Regal.`},

{id:'a2-2',lv:'A2',t:'Mir geht es nicht gut',en:'Body and health',can:'Explain a problem at the doctor\'s or pharmacy.',
g:['Dative people, and reflexive verbs',['Some verbs take the dative: <b>helfen, danken, gefallen, gehören, passen, schmecken, wehtun</b>. <i>Der Kopf tut mir weh. Das gefällt mir.</i>','Reflexive verbs need <b>sich</b>: <i>Ich fühle mich schlecht. Er freut sich.</i>','If there is another object, the person becomes dative: <i>Ich wasche <b>mir</b> die Hände.</i>'],[['Nominative','Accusative','Dative'],['ich','mich','mir'],['du','dich','dir'],['er / es','ihn / es','ihm'],['sie (she)','sie','ihr'],['wir','uns','uns'],['ihr','euch','euch'],['sie / Sie','sie / Sie','ihnen / Ihnen']]],
w:`der Kopf, ¨-e|head
der Bauch, ¨-e|stomach, belly
der Rücken, -|back
der Hals, ¨-e|neck, throat
der Arzt, ¨-e|doctor (male)
die Ärztin, -nen|doctor (female)
der Termin, -e|appointment
das Rezept, -e|prescription, recipe
die Tablette, -n|tablet, pill
das Fieber|fever
die Erkältung, -en|cold (illness)
krank|ill
gesund|healthy
wehtun|to hurt
sich fühlen|to feel
sich ausruhen|to rest`,
r:{t:'Beim Arzt',x:`Ärztin: Guten Morgen. Was fehlt Ihnen?
Patient: Mir tut der Hals weh und ich fühle mich sehr müde.
Ärztin: Seit wann haben Sie die Schmerzen?
Patient: Seit drei Tagen. Gestern hatte ich auch Fieber.
Ärztin: Öffnen Sie bitte den Mund. Ja, das ist eine Erkältung.
Patient: Muss ich Medikamente nehmen?
Ärztin: Nein. Ruhen Sie sich aus und trinken Sie viel Tee. Kommen Sie wieder, wenn es am Freitag nicht besser ist.`,q:[['What hurts?',['His head','His throat','His back'],1],['How long has it hurt?',['Three days','Since yesterday','A week'],0],['What should he do?',['Take tablets','Go to hospital','Rest and drink tea'],2]]},
d:`Mir {tut} der Kopf weh.|My head hurts. (wehtun)
Ich fühle {mich} nicht gut.|I don't feel well.
Kannst du {mir} helfen?|Can you help me?
Das Buch gefällt {ihm}.|He likes the book.
Wasch {dir} die Hände!|Wash your hands!
Wie geht es {Ihnen}?|How are you? (polite)
Wir freuen {uns} auf den Urlaub.|We are looking forward to the holiday.
Die Jacke gehört {ihr}.|The jacket belongs to her.`,
o:`Ich fühle mich heute nicht gut.|I don't feel well today.
Mein Rücken tut mir weh.|My back hurts.
Die Suppe schmeckt mir sehr gut.|The soup tastes very good to me.`,
say:'Write a message to your boss: you are ill, what is wrong, since when, and when you will be back.',talk:'Making an appointment and describing symptoms',
m:`Guten Morgen Herr Lang, ich kann heute leider nicht kommen. Ich fühle mich seit gestern nicht gut. Mir tut der Hals weh und ich habe Fieber. Heute Nachmittag gehe ich zum Arzt. Ich hoffe, dass ich am Donnerstag wieder da bin. Viele Grüße, Sam Reid`},

{id:'a2-3',lv:'A2',t:'Unterwegs',en:'Travel and holidays',can:'Talk about a journey and deal with trains and hotels.',
g:['The perfect tense with sein',['Use <b>sein</b>, not haben, when someone moves from A to B or changes state: gehen, fahren, fliegen, kommen, aufstehen, einschlafen, passieren, werden. Also <b>bleiben</b> and <b>sein</b> itself.','Separable verbs put <b>ge</b> in the middle: <i>ab<b>ge</b>fahren, ein<b>ge</b>kauft, an<b>ge</b>kommen</i>.','Order in a sentence: <b>time, manner, place</b>. <i>Ich bin gestern mit dem Zug nach Köln gefahren.</i>'],[['Infinitive','Perfect'],['gehen','ist gegangen'],['fahren','ist gefahren'],['fliegen','ist geflogen'],['bleiben','ist geblieben'],['ankommen','ist angekommen'],['passieren','ist passiert']]],
w:`die Reise, -n|journey, trip
der Urlaub, -e|holiday
der Flughafen, ¨-|airport
der Koffer, -|suitcase
das Gepäck|luggage
die Unterkunft, ¨-e|accommodation
die Verspätung, -en|delay
das Gleis, -e|platform, track
der Strand, ¨-e|beach
der Berg, -e|mountain
abfahren|to depart
ankommen|to arrive
umsteigen|to change (trains)
bleiben|to stay
buchen|to book
verpassen|to miss (a train)`,
r:{t:'Eine lange Fahrt',x:`Letzten Sommer bin ich mit dem Zug nach Wien gefahren. Ich bin früh aufgestanden, aber der erste Zug hatte vierzig Minuten Verspätung. Deshalb habe ich in Nürnberg meinen Anschluss verpasst.
Zum Glück ist eine Stunde später noch ein Zug gekommen. Ich bin erst um Mitternacht angekommen und sofort eingeschlafen.
Ich bin fünf Tage geblieben. Wien hat mir sehr gut gefallen, besonders die Kaffeehäuser.`,q:[['Why did the writer miss the connection?',['He overslept','The first train was late','He was on the wrong platform'],1],['When did he arrive?',['At midnight','At noon','The next morning'],0],['What did he like most?',['The museums','The mountains','The coffee houses'],2]]},
d:`Ich {bin} nach Wien gefahren.|I went to Vienna.
Wir {haben} ein Hotel gebucht.|We booked a hotel.
Der Zug ist pünktlich {angekommen}.|The train arrived on time. (ankommen)
Sie ist zu Hause {geblieben}.|She stayed at home. (bleiben)
Was {ist} passiert?|What happened?
Er hat den Bus {verpasst}.|He missed the bus. (verpassen)
Wir sind in München {umgestiegen}.|We changed in Munich. (umsteigen)
Um wie viel Uhr {bist} du aufgestanden?|What time did you get up?`,
o:`Ich bin gestern mit dem Zug nach Köln gefahren.|I went to Cologne by train yesterday.
Der Zug ist zu spät angekommen.|The train arrived late.
Wie lange bist du geblieben?|How long did you stay?`,
say:'Tell the story of a trip where something went wrong. Use at least four verbs with sein.',talk:'Your train is cancelled: talk to the information desk',
m:`Letztes Jahr bin ich mit dem Zug nach Hamburg gefahren. Ich bin früh aufgestanden, aber dann bin ich im Zug eingeschlafen. Ich bin erst in Kiel aufgewacht! Dort bin ich ausgestiegen und habe auf den nächsten Zug gewartet. Ich bin drei Stunden zu spät angekommen, aber die Stadt hat mir sehr gut gefallen.`},

{id:'a2-4',lv:'A2',t:'Weil, dass, wenn',en:'Giving reasons and opinions',can:'Say what you think and why.',
g:['Subordinate clauses: the verb goes last',['After <b>weil, dass, wenn, ob, obwohl, als</b> the verb moves to the end: <i>Ich bleibe zu Hause, <b>weil</b> ich krank <b>bin</b>.</i>','If that clause comes first, the main clause starts with its verb: <i>Wenn es regnet, <b>bleibe</b> ich zu Hause.</i>','<b>und, aber, oder, denn, sondern</b> change nothing. <b>deshalb, trotzdem, dann</b> take first place, so the verb follows at once: <i>Ich bin krank, deshalb bleibe ich hier.</i>'],[['Word','Meaning','Verb position'],['weil','because','end'],['dass','that','end'],['wenn','if, whenever','end'],['denn','because','normal'],['deshalb','that\'s why','straight after']]],
w:`die Meinung, -en|opinion
der Grund, ¨-e|reason
glauben|to believe
denken|to think
hoffen|to hope
finden, dass|to think that
weil|because
dass|that
wenn|if, when(ever)
obwohl|although
deshalb|that's why
trotzdem|nevertheless
wichtig|important
richtig|right, correct
falsch|wrong
die Umwelt|environment`,
r:{t:'Auto oder Fahrrad?',x:`Jana: Ich fahre immer mit dem Rad, weil es gesund ist und nichts kostet.
Erik: Ich finde, dass man auf dem Land ein Auto braucht. Der Bus kommt nur zweimal am Tag.
Jana: Das stimmt. Aber in der Stadt ist es anders. Wenn alle mit dem Auto fahren, gibt es nur Stau.
Erik: Du hast recht, obwohl ich bei Regen trotzdem lieber im Auto sitze.
Jana: Ich habe eine gute Jacke. Deshalb ist der Regen kein Problem für mich.`,q:[['Why does Jana cycle?',['It is healthy and free','It is faster than the bus','She has no licence'],0],['Why does Erik want a car?',['He likes driving fast','The bus rarely comes','He has children'],1],['What solves the rain for Jana?',['The bus','Staying at home','A good jacket'],2]]},
d:`Ich bleibe hier, {weil} ich müde bin.|I'm staying here because I am tired.
Ich glaube, {dass} er recht hat.|I believe that he is right.
{Wenn} es regnet, nehme ich den Bus.|If it rains I take the bus.
Ich bin krank, {deshalb} bleibe ich zu Hause.|I am ill, that's why I'm staying home.
Er geht raus, {obwohl} es kalt ist.|He goes out although it is cold.
Weißt du, {ob} sie kommt?|Do you know whether she is coming?
Es ist teuer. {Trotzdem} kaufe ich es.|It is expensive. I'm buying it anyway.
Ich lerne Deutsch, weil ich in Berlin arbeiten {will}.|I'm learning German because I want to work in Berlin.`,
o:`Ich bleibe zu Hause, weil ich krank bin.|I'm staying home because I'm ill.
Wenn es regnet, nehme ich den Bus.|When it rains I take the bus.
Ich finde, dass du recht hast.|I think that you are right.`,
say:'City or countryside: where is it better to live? Give your opinion with at least three reasons.',talk:'A friendly disagreement about cars and bikes',
m:`Ich finde, dass es in der Stadt besser ist. Ich wohne gern hier, weil ich kein Auto brauche. Außerdem gibt es viele Geschäfte und Kinos. Wenn ich Ruhe brauche, gehe ich in den Park. Auf dem Land ist es schön, obwohl der Bus nicht oft fährt. Trotzdem möchte ich nicht dort leben.`},

{id:'a2-5',lv:'A2',t:'Besser, schneller, billiger',en:'Shopping and comparing',can:'Compare products and say which one you prefer.',
g:['Comparatives and superlatives',['Add <b>-er</b> to compare and use <b>als</b>: <i>Der Zug ist schneller als der Bus.</i> For equals, <b>so … wie</b>: <i>so groß wie ich</i>.','The superlative is <b>am …sten</b>: <i>Das Flugzeug ist am schnellsten.</i> Before a noun: <i>das schnellste Auto</i>.','Many short words add an umlaut: alt → älter, groß → größer, warm → wärmer.'],[['Basic','Comparative','Superlative'],['gut','besser','am besten'],['viel','mehr','am meisten'],['gern','lieber','am liebsten'],['hoch','höher','am höchsten'],['nah','näher','am nächsten'],['teuer','teurer','am teuersten']]],
w:`das Geschäft, -e|shop, business
der Preis, -e|price
das Angebot, -e|offer
die Größe, -n|size
die Qualität, -en|quality
das Geld|money
die Kasse, -n|till, checkout
billig|cheap
teuer|expensive
bezahlen|to pay
umtauschen|to exchange (goods)
anprobieren|to try on
vergleichen|to compare
empfehlen|to recommend
besser|better
genug|enough`,
r:{t:'Der neue Laptop',x:`Verkäufer: Kann ich Ihnen helfen?
Kundin: Ja, ich suche einen Laptop. Dieser hier gefällt mir, aber er ist teurer als die anderen.
Verkäufer: Er ist auch der schnellste. Dieses Modell ist billiger und fast so gut wie das teure.
Kundin: Und welcher Akku hält länger?
Verkäufer: Der vom billigeren Modell. Er hält zwei Stunden länger.
Kundin: Das ist mir am wichtigsten. Dann nehme ich lieber den.
Verkäufer: Gute Wahl. Sie können ihn 14 Tage umtauschen.`,q:[['What is special about the expensive laptop?',['It is the lightest','It is the fastest','It has the best battery'],1],['What matters most to the customer?',['Battery life','Price','Size'],0],['How long can she exchange it?',['7 days','30 days','14 days'],2]]},
d:`Der Zug ist {schneller} als der Bus.|The train is faster than the bus. (schnell)
Ich trinke {lieber} Tee als Kaffee.|I prefer tea to coffee. (gern)
Das ist das {beste} Café der Stadt.|That is the best café in town. (gut)
Sie ist so groß {wie} ich.|She is as tall as I am.
Im Sommer ist es {wärmer}.|In summer it is warmer. (warm)
Dieser Film hat mir {am} besten gefallen.|I liked this film best.
Er ist älter {als} sein Bruder.|He is older than his brother.
Mein Handy war {teurer} als deins.|My phone was more expensive than yours. (teuer)`,
o:`Dieser Laptop ist billiger als der andere.|This laptop is cheaper than the other one.
Welches Handy können Sie mir empfehlen?|Which phone can you recommend to me?
Am liebsten trinke ich schwarzen Kaffee.|Most of all I like drinking black coffee.`,
say:'Compare two phones, games or cities. Use at least four comparatives and one superlative.',talk:'Buying electronics with advice from a shop assistant',
m:`Mein altes Handy war kleiner und leichter als mein neues. Das neue ist aber schneller und hat eine bessere Kamera. Der Akku hält auch länger. Leider war es viel teurer. Das beste Handy hat meine Schwester, aber das ist mir zu groß.`},

{id:'a2-6',lv:'A2',t:'Was ziehe ich an?',en:'Clothes, looks and descriptions',can:'Describe people and clothes in detail.',
g:['Adjective endings',['After the noun there is no ending: <i>Die Jacke ist rot.</i> Before the noun there is: <i>die rot<b>e</b> Jacke</i>.','Shortcut: if the article already shows the gender (der, die, das, den …), the adjective takes <b>-e</b> in the basic singular forms and <b>-en</b> everywhere else.','If <b>ein</b> shows nothing, the adjective has to: <i>ein rot<b>er</b> Rock, ein rot<b>es</b> Hemd</i>. With no article at all: <i>kalt<b>es</b> Wasser, mit kalt<b>em</b> Wasser</i>.'],[['','masc.','fem.','neut.','plural'],['Nom.','der rote / ein roter','die / eine rote','das rote / ein rotes','die roten / rote'],['Acc.','den / einen roten','die / eine rote','das rote / ein rotes','die roten / rote'],['Dat.','dem / einem roten','der / einer roten','dem / einem roten','den roten / roten']]],
w:`die Kleidung|clothing
das Hemd, -en|shirt
die Hose, -n|trousers
das Kleid, -er|dress
der Rock, ¨-e|skirt
die Jacke, -n|jacket
der Schuh, -e|shoe
der Pullover, -|jumper
die Brille, -n|glasses
die Farbe, -n|colour
das Haar, -e|hair
anziehen|to put on
tragen|to wear, to carry
aussehen|to look (appear)
bequem|comfortable
eng|tight, narrow`,
r:{t:'Die Hochzeit',x:`Am Samstag heiratet meine beste Freundin, und ich habe nichts Passendes! Mein schwarzes Kleid ist zu eng, und der blaue Rock ist schon alt.
Gestern war ich mit meinem kleinen Bruder in der Stadt. In einem winzigen Laden habe ich ein grünes Kleid gefunden. Es sieht toll aus und ist auch noch bequem.
Dazu trage ich meine weißen Schuhe. Mein Bruder kommt in einem alten Anzug von unserem Großvater.`,q:[['What is wrong with the black dress?',['It is old','It is too tight','It is dirty'],1],['What colour is the new dress?',['Green','White','Blue'],0],['What is the brother wearing?',['A new jacket','Jeans','Grandfather\'s old suit'],2]]},
d:`Ich suche eine {warme} Jacke.|I'm looking for a warm jacket. (warm)
Der {rote} Pullover gefällt mir.|I like the red jumper. (rot)
Er trägt einen {schwarzen} Hut.|He is wearing a black hat. (schwarz)
Das ist ein {schönes} Kleid.|That is a beautiful dress. (schön)
Sie kommt mit ihrem {neuen} Freund.|She is coming with her new boyfriend. (neu)
Die {alten} Schuhe sind bequem.|The old shoes are comfortable. (alt)
Ein {kleiner} Hund sitzt vor der Tür.|A small dog is sitting at the door. (klein)
Ich trinke gern {kaltes} Wasser.|I like drinking cold water. (kalt)`,
o:`Sie trägt heute ein grünes Kleid.|She is wearing a green dress today.
Der alte Mann hat eine große Brille.|The old man has big glasses.
Ich habe mir neue Schuhe gekauft.|I bought myself new shoes.`,
say:'Describe a person, or an avatar, from head to toe. Put an adjective in front of every noun.',talk:'Shopping for an outfit',
m:`Mein Avatar hat lange, rote Haare und grüne Augen. Er trägt einen schwarzen Hut und eine runde Brille. Dazu hat er eine weite, graue Jacke an. Unter der Jacke sieht man ein weißes Hemd. Er trägt eine enge, blaue Hose und schwere, schwarze Schuhe.`},

{id:'a2-7',lv:'A2',t:'Im Beruf',en:'Work and future plans',can:'Describe your job, your past and your plans.',
g:['werden, and modals in the past',['<b>werden + infinitive</b> is the future: <i>Ich werde mich bewerben.</i> With a time word, people usually just use the present: <i>Morgen arbeite ich nicht.</i>','On its own, <b>werden</b> means "to become": <i>Sie wird Ärztin.</i>','Modals in the past lose the umlaut: <b>konnte, musste, durfte, wollte, sollte</b>. <i>Als Kind wollte ich Pilot werden.</i>'],[['','werden','konnte'],['ich','werde','konnte'],['du','wirst','konntest'],['er / sie / es','wird','konnte'],['wir','werden','konnten'],['ihr','werdet','konntet'],['sie / Sie','werden','konnten']]],
w:`der Beruf, -e|profession
die Firma, Firmen|company
der Chef, -s|boss
die Kollegin, -nen|colleague (female)
das Gehalt, ¨-er|salary
die Ausbildung, -en|training, apprenticeship
das Studium, Studien|degree, studies
die Erfahrung, -en|experience
die Bewerbung, -en|application
die Besprechung, -en|meeting
die Stelle, -n|job, position
verdienen|to earn
sich bewerben|to apply
kündigen|to resign, to give notice
selbstständig|self-employed, independent
die Zukunft|future`,
r:{t:'Ein neuer Anfang',x:`Als Kind wollte ich Tierarzt werden, aber ich konnte kein Blut sehen. Nach der Schule musste ich mich entscheiden und habe eine Ausbildung zum Koch gemacht.
Zehn Jahre habe ich in Restaurants gearbeitet. Die Arbeit war schön, aber ich durfte fast nie am Wochenende freinehmen.
Jetzt lerne ich abends programmieren. Nächstes Jahr werde ich mich bei kleinen Firmen bewerben. Vielleicht werde ich später sogar selbstständig.`,q:[['Why did he not become a vet?',['He could not stand blood','He was afraid of dogs','It took too long'],0],['What bothered him as a cook?',['The pay','Hardly any free weekends','The boss'],1],['What will he do next year?',['Open a restaurant','Go to university','Apply to small companies'],2]]},
d:`Nächstes Jahr {werde} ich eine neue Stelle suchen.|Next year I will look for a new job.
Als Kind {wollte} ich Pilot werden.|As a child I wanted to become a pilot.
Gestern {musste} ich lange arbeiten.|Yesterday I had to work late.
Sie {wird} Ärztin.|She is going to be a doctor.
Wir {konnten} leider nicht kommen.|Unfortunately we couldn't come.
Ich bewerbe {mich} um die Stelle.|I'm applying for the position.
Früher {durfte} man hier rauchen.|People used to be allowed to smoke here.
{Wirst} du kündigen?|Will you resign? (du)`,
o:`Als Kind wollte ich Pilot werden.|As a child I wanted to become a pilot.
Nächstes Jahr werde ich mich bewerben.|Next year I will apply.
Ich musste gestern lange arbeiten.|I had to work late yesterday.`,
say:'Write about your working life: what you wanted to be, what you do now, and what you will do in five years.',talk:'A relaxed first job interview',
m:`Als Kind wollte ich Pilotin werden, aber ich durfte nicht einmal allein Bus fahren. Nach der Schule musste ich schnell Geld verdienen. Deshalb habe ich in einem Laden gearbeitet. Heute bin ich Programmiererin, und die Arbeit gefällt mir. In fünf Jahren werde ich vielleicht selbstständig sein.`},

{id:'a2-8',lv:'A2',t:'Könnten Sie bitte …?',en:'Being polite, making wishes',can:'Make polite requests, give advice and say what you would like.',
g:['würde, könnte, hätte, wäre',['For wishes and polite requests, German uses the <b>Konjunktiv II</b>. With most verbs: <b>würde + infinitive</b>. <i>Ich würde gern reisen.</i>','haben, sein and the modals have their own forms: <b>hätte, wäre, könnte, sollte, müsste, dürfte</b>.','Advice: <i>Du <b>solltest</b> mehr schlafen. An deiner Stelle <b>würde</b> ich warten.</i>'],[['','hätte','wäre','könnte','würde'],['ich / er','hätte','wäre','könnte','würde'],['du','hättest','wärst','könntest','würdest'],['wir / Sie','hätten','wären','könnten','würden'],['ihr','hättet','wärt','könntet','würdet']]],
w:`die Hilfe|help
der Vorschlag, ¨-e|suggestion
der Rat|advice
der Wunsch, ¨-e|wish
das Problem, -e|problem
die Entschuldigung, -en|apology
höflich|polite
möglich|possible
schade|a pity
stören|to disturb
reparieren|to repair
sich beschweren|to complain
vorschlagen|to suggest
bestellen|to order
abholen|to pick up, to collect
funktionieren|to work, to function`,
r:{t:'Eine E-Mail an die Hausverwaltung',x:`Sehr geehrte Frau Krüger,
ich wohne seit März in der Lindenstraße 8. Seit Montag funktioniert die Heizung im Bad nicht mehr. Könnten Sie bitte jemanden schicken, der sie repariert?
Am besten wäre ein Termin am Nachmittag, weil ich vormittags arbeite. Wenn das nicht möglich ist, könnte ich den Schlüssel bei meiner Nachbarin lassen.
Ich würde mich über eine schnelle Antwort freuen.
Mit freundlichen Grüßen
Daniel Roth`,q:[['What is broken?',['The heating','The shower','The key'],0],['When does he prefer an appointment?',['Morning','Afternoon','Weekend'],1],['What is his backup plan?',['Repair it himself','Stay home from work','Leave the key with a neighbour'],2]]},
d:`{Könnten} Sie mir bitte helfen?|Could you please help me? (polite)
Ich {hätte} gern ein Zimmer.|I would like a room.
Das {wäre} toll!|That would be great!
Ich {würde} gern nach Japan reisen.|I would like to travel to Japan.
Du {solltest} zum Arzt gehen.|You should go to the doctor.
An deiner Stelle {würde} ich warten.|In your place I would wait.
{Könntest} du das Fenster schließen?|Could you close the window? (du)
Wenn ich Zeit {hätte}, würde ich kommen.|If I had time I would come.`,
o:`Könnten Sie mir bitte helfen?|Could you please help me?
An deiner Stelle würde ich warten.|If I were you I would wait.
Ich würde gern einen Termin machen.|I would like to make an appointment.`,
say:'Write a polite email to your landlord: something is broken, ask for a repair and suggest two times.',talk:'Complaining politely at a hotel reception',
m:`Sehr geehrter Herr Vogt,
seit gestern funktioniert in meiner Küche das Licht nicht mehr. Könnten Sie bitte jemanden schicken, der es repariert? Am Dienstag wäre ich ab 16 Uhr zu Hause. Am Freitag hätte ich den ganzen Tag Zeit. Würden Sie mir bitte kurz antworten?
Vielen Dank und freundliche Grüße
Sam Reid`},

{id:'b1-1',lv:'B1',t:'Damals',en:'Memories and written stories',can:'Read and write about the past in the simple past tense.',
g:['The Präteritum',['In books, news and stories the past is the <b>Präteritum</b>. In speech you mostly need it for <i>war, hatte</i>, the modals, and a few more such as <i>gab, wusste, dachte, ging</i>.','Regular verbs add <b>-te</b>: <i>machte, arbeitete</i>. Strong verbs change their vowel, and ich and er have no ending: <i>ich ging, er kam</i>.','<b>als</b> for one time in the past: <i>Als ich zehn war …</i> <b>wenn</b> for every time: <i>(Immer) wenn wir dort waren …</i>'],[['Infinitive','Präteritum','Perfect'],['gehen','ging','ist gegangen'],['kommen','kam','ist gekommen'],['sehen','sah','hat gesehen'],['geben','gab','hat gegeben'],['finden','fand','hat gefunden'],['schreiben','schrieb','hat geschrieben'],['wissen','wusste','hat gewusst'],['denken','dachte','hat gedacht']]],
w:`die Kindheit|childhood
die Erinnerung, -en|memory
das Dorf, ¨-er|village
das Erlebnis, -se|experience (event)
das Gefühl, -e|feeling
der Streit|argument, quarrel
aufwachsen|to grow up
sich erinnern an (+ Akk.)|to remember
erzählen|to tell
passieren|to happen
vergessen|to forget
verschwinden|to disappear
damals|back then
plötzlich|suddenly
früher|in the past, earlier
glücklich|happy`,
r:{t:'Der Schlüssel',x:`Als ich acht Jahre alt war, lebten wir in einem kleinen Dorf. Hinter unserem Haus stand ein alter Turm, und niemand wusste, wem er gehörte.
Eines Tages fand mein Bruder im Garten einen rostigen Schlüssel. Wir dachten sofort an den Turm und rannten los. Der Schlüssel passte nicht, aber die Tür war gar nicht abgeschlossen.
Drinnen gab es nur Staub, zwei Stühle und ein Schachbrett. Jemand hatte mitten im Spiel aufgehört. Das vergaß ich nie.`,q:[['Who owned the tower?',['The parents','Nobody knew','A neighbour'],1],['How did they get in?',['The door was not locked','With the key','Through a window'],0],['What did they find?',['Money','An old man','An unfinished chess game'],2]]},
d:`Als Kind {wohnte} ich auf dem Land.|As a child I lived in the country. (wohnen)
Er {ging} nach Hause.|He went home. (gehen)
Es {gab} keinen Strom.|There was no electricity. (geben)
{Als} ich zehn war, zogen wir um.|When I was ten, we moved.
Immer {wenn} es regnete, spielten wir drinnen.|Whenever it rained, we played inside.
Ich {wusste} die Antwort nicht.|I didn't know the answer. (wissen)
Plötzlich {kam} ein Mann herein.|Suddenly a man came in. (kommen)
Sie {schrieb} ihm einen langen Brief.|She wrote him a long letter. (schreiben)`,
o:`Als ich klein war, lebten wir in einem Dorf.|When I was small we lived in a village.
Ich erinnere mich gern an meine Kindheit.|I like remembering my childhood.
Plötzlich ging das Licht aus.|Suddenly the light went out.`,
say:'Write a childhood memory in the Präteritum, about 80 words. Use als, plötzlich and damals.',talk:'Swapping childhood stories',
m:`Als ich sieben war, wohnten wir damals noch bei meinen Großeltern. Hinter dem Haus gab es einen kleinen See. Eines Tages fanden mein Bruder und ich dort ein altes Boot. Wir setzten uns hinein und ruderten los. Plötzlich stand Wasser im Boot! Wir schrien, und mein Großvater kam sofort. Er zog uns an Land und lachte, aber meine Oma war wütend. Ich durfte eine Woche lang nicht an den See. Das Boot habe ich nie vergessen.`},

{id:'b1-2',lv:'B1',t:'Der Mensch, der …',en:'People and relationships',can:'Describe people and things precisely, joining ideas together.',
g:['Relative clauses',['The relative pronoun takes its <b>gender from the noun</b> and its <b>case from its job in the clause</b>. The verb goes last, and there is always a comma.','<i>Der Mann, <b>der</b> dort steht …</i> (subject)<br><i>Der Mann, <b>den</b> ich kenne …</i> (object)<br><i>Der Mann, <b>dem</b> ich helfe …</i> (dative)<br><i>Der Mann, <b>mit dem</b> ich arbeite …</i> (after mit)','After <i>alles, nichts, etwas</i> use <b>was</b>; for places you can use <b>wo</b>.'],[['','masc.','fem.','neut.','plural'],['Nom.','der','die','das','die'],['Acc.','den','die','das','die'],['Dat.','dem','der','dem','denen'],['Gen.','dessen','deren','dessen','deren']]],
w:`die Beziehung, -en|relationship
die Freundschaft, -en|friendship
das Vertrauen|trust
der Charakter, -e|character
die Eigenschaft, -en|quality, trait
ehrlich|honest
zuverlässig|reliable
geduldig|patient
neugierig|curious
schüchtern|shy
stolz|proud
sich verlieben in (+ Akk.)|to fall in love with
sich streiten|to argue
sich verstehen mit|to get on with
vertrauen (+ Dat.)|to trust
unterstützen|to support`,
r:{t:'Meine beste Freundin',x:`Karla ist die Freundin, der ich alles erzählen kann. Wir haben uns in einem Kurs kennengelernt, den ich eigentlich gar nicht besuchen wollte.
Sie ist ein Mensch, der nie laut wird, auch wenn wir uns streiten. Was ich an ihr am meisten schätze, ist ihre Ehrlichkeit: Sie sagt Dinge, die andere nur denken.
Letztes Jahr ist sie nach Leipzig gezogen, wo ihre Schwester wohnt. Seitdem telefonieren wir jeden Sonntag.`,q:[['How did they meet?',['At work','On a course','Through her sister'],1],['What does the writer value most?',['Honesty','Humour','Patience'],0],['Why Leipzig?',['For a job','For love','Her sister lives there'],2]]},
d:`Das ist der Mann, {der} nebenan wohnt.|That is the man who lives next door.
Der Film, {den} wir gesehen haben, war gut.|The film that we saw was good.
Die Frau, {der} ich geholfen habe, ist Ärztin.|The woman I helped is a doctor.
Das Haus, in {dem} wir wohnen, ist alt.|The house we live in is old.
Die Leute, mit {denen} ich arbeite, sind nett.|The people I work with are nice.
Das ist alles, {was} ich weiß.|That is all I know.
Ich suche ein Spiel, {das} nicht so teuer ist.|I'm looking for a game that isn't so expensive.
Die Stadt, {wo} ich geboren bin, ist klein.|The town where I was born is small.`,
o:`Das ist die Frau, die nebenan wohnt.|That is the woman who lives next door.
Der Film, den wir gesehen haben, war gut.|The film we saw was good.
Ich habe Freunde, denen ich vertrauen kann.|I have friends I can trust.`,
say:'Describe a good friend in about 80 words with at least four relative clauses.',talk:'Talking about what makes a good friend',
m:`Mein Freund Jonas ist ein Mensch, der immer pünktlich ist. Ich habe ihn in der Firma kennengelernt, in der wir beide früher gearbeitet haben. Er ist der Einzige, dem ich meine Wohnungsschlüssel gebe. Seine Witze, die nicht immer gut sind, bringen mich trotzdem zum Lachen. Am meisten schätze ich, dass er zuhört. Wenn ich ein Problem habe, das ich allein nicht lösen kann, rufe ich ihn an.`},

{id:'b1-3',lv:'B1',t:'Wie wird das gemacht?',en:'Processes and how things work',can:'Explain how something is made or done.',
g:['The passive',['The passive puts the action first, not who does it: <b>werden + participle</b>. <i>Das Brot <b>wird</b> jeden Morgen <b>gebacken</b>.</i>','Past: <b>wurde + participle</b>. Perfect: <b>ist … worden</b> (not geworden).','With a modal: <i>Die Tür muss <b>geschlossen werden</b>.</i> The doer comes with <b>von</b>. In everyday speech, <b>man</b> is often simpler: <i>Man backt das Brot morgens.</i>'],[['Tense','Example'],['Present','Der Brief wird geschrieben.'],['Past','Der Brief wurde geschrieben.'],['Perfect','Der Brief ist geschrieben worden.'],['With modal','Der Brief muss geschrieben werden.'],['Finished state','Der Brief ist geschrieben.']]],
w:`das Gerät, -e|device
die Herstellung|production
der Schritt, -e|step
die Anleitung, -en|instructions
das Material, -ien|material
die Fabrik, -en|factory
herstellen|to produce
entwickeln|to develop
benutzen|to use
verbinden|to connect
schneiden|to cut
mischen|to mix
hinzufügen|to add
zuerst|first
anschließend|afterwards
schließlich|finally`,
r:{t:'Vom Baum zur Tafel',x:`Schokolade beginnt auf einem Baum. Die Kakaofrüchte werden von Hand geerntet und geöffnet. Anschließend werden die Bohnen einige Tage gelagert und in der Sonne getrocknet.
In der Fabrik werden sie geröstet und gemahlen. Zucker und, je nach Sorte, Milchpulver werden hinzugefügt. Danach muss die Masse stundenlang gerührt werden, damit sie fein wird.
Früher wurde Schokolade nur getrunken. Die erste feste Tafel wurde erst im 19. Jahrhundert hergestellt.`,q:[['How is the fruit harvested?',['By machine','By hand','It falls by itself'],1],['Why is the mass stirred for hours?',['To make it fine','To cool it down','To add colour'],0],['How was chocolate consumed in the past?',['As a powder','As a bar','As a drink'],2]]},
d:`Das Brot {wird} jeden Tag gebacken.|The bread is baked every day.
Das Haus {wurde} 1920 gebaut.|The house was built in 1920.
Die Daten müssen gespeichert {werden}.|The data must be saved.
Der Brief ist schon geschrieben {worden}.|The letter has already been written.
Das Programm wurde {von} einer Studentin entwickelt.|The program was developed by a student.
Die Teile werden {verbunden}.|The parts are connected. (verbinden)
Hier {darf} nicht geraucht werden.|Smoking is not allowed here. (dürfen)
Wann wurde das Gerät {repariert}?|When was the device repaired? (reparieren)`,
o:`Das Haus wurde im Jahr 1920 gebaut.|The house was built in 1920.
Die Datei muss zuerst gespeichert werden.|The file must be saved first.
Hier wird nur Deutsch gesprochen.|Only German is spoken here.`,
say:'Explain how something is made or installed, in five or six steps, using the passive and zuerst, danach, anschließend, schließlich.',talk:'Explaining a technical process to a beginner',
m:`Zuerst wird das Programm von der Webseite heruntergeladen. Danach wird die Datei geöffnet, und die Sprache wird ausgewählt. Anschließend muss der Ordner bestimmt werden, in dem alles gespeichert wird. Dann werden die Dateien kopiert, was ein paar Minuten dauert. Schließlich wird der Computer neu gestartet. Achtung: Vorher sollten alle anderen Programme geschlossen werden.`},

{id:'b1-4',lv:'B1',t:'Um etwas zu erreichen',en:'Goals and plans',can:'Talk about goals, intentions and what you find hard or easy.',
g:['zu + infinitive, um … zu, damit',['After many verbs, nouns and adjectives, a second verb takes <b>zu</b>: <i>Ich versuche, mehr <b>zu lesen</b>. Es ist schwer, früh auf<b>zu</b>stehen.</i> Modals never take zu.','Purpose, same person: <b>um … zu</b>. <i>Ich spare, um ein Auto zu kaufen.</i>','Purpose, different people: <b>damit</b>. <i>Ich spreche langsam, damit du mich verstehst.</i> Also: <b>ohne … zu</b>, <b>statt … zu</b>.'],[['Structure','Example'],['Lust haben','Ich habe Lust, ins Kino zu gehen.'],['anfangen','Er fängt an zu kochen.'],['um … zu','… um Geld zu sparen.'],['ohne … zu','… ohne etwas zu sagen.'],['statt … zu','… statt zu arbeiten.'],['damit','… damit alle es hören.']]],
w:`das Ziel, -e|goal, destination
der Plan, ¨-e|plan
die Gelegenheit, -en|opportunity
der Erfolg, -e|success
die Entscheidung, -en|decision
die Lust (auf)|desire, mood (for)
versuchen|to try
beschließen|to decide
planen|to plan
aufhören|to stop
erreichen|to reach, to achieve
schaffen|to manage, to accomplish
sparen|to save (money)
sich vornehmen|to resolve to do
schwierig|difficult
regelmäßig|regularly`,
r:{t:'Gute Vorsätze',x:`Jedes Jahr nehme ich mir vor, mehr Sport zu machen, und jedes Jahr höre ich im Februar wieder auf. Dieses Mal habe ich beschlossen, es anders zu versuchen.
Statt mich im Fitnessstudio anzumelden, gehe ich jeden Morgen zehn Minuten spazieren. Das ist leicht genug, um es auch an schlechten Tagen zu schaffen.
Meine Nachbarin kommt mit, damit wir uns gegenseitig motivieren. Ich habe gelernt: Man muss klein anfangen, um etwas zu erreichen.`,q:[['What usually happens in February?',['She joins a gym','She gives up','She gets ill'],1],['Why only ten minutes?',['It works even on bad days','The doctor advised it','She has a dog'],0],['Why does the neighbour come along?',['She is lonely','She knows the way','They motivate each other'],2]]},
d:`Ich versuche, mehr {zu} lesen.|I'm trying to read more.
Ich lerne Deutsch, {um} in Wien zu arbeiten.|I'm learning German in order to work in Vienna.
Ich spreche laut, {damit} alle mich hören.|I speak loudly so that everyone hears me.
Er ging, {ohne} etwas zu sagen.|He left without saying anything.
Hast du Lust, ins Kino zu {gehen}?|Do you feel like going to the cinema?
Es ist schwer, früh {aufzustehen}.|It is hard to get up early. (aufstehen)
{Statt} zu lernen, spielt er.|Instead of studying he plays.
Sie hat aufgehört {zu} rauchen.|She stopped smoking.`,
o:`Ich spare, um ein Auto zu kaufen.|I'm saving to buy a car.
Er ging, ohne etwas zu sagen.|He left without saying anything.
Ich habe keine Lust, heute zu kochen.|I don't feel like cooking today.`,
say:'Write about a goal for this year: what, why, how, and what makes it hard. About 90 words.',talk:'Making a plan for the new year with a friend',
m:`Dieses Jahr habe ich mir vorgenommen, besser Deutsch zu lernen. Ich lerne, um mit meinen Freunden in Leipzig sprechen zu können. Jeden Morgen versuche ich, zwanzig Minuten zu üben, statt im Bett auf mein Handy zu schauen. Abends schreibe ich ein paar Sätze. Meine Freundin korrigiert sie, damit ich keine Fehler lerne. Es ist schwer, nach der Arbeit noch Energie zu haben. Trotzdem habe ich beschlossen, nicht aufzuhören.`},

{id:'b1-5',lv:'B1',t:'Trotz des Regens',en:'Weather, events and causes',can:'Explain causes and circumstances in a more formal way.',
g:['The genitive',['The genitive shows belonging: <i>das Auto mein<b>es</b> Vater<b>s</b>, die Farbe <b>der</b> Tür</i>. Masculine and neuter nouns add <b>-s</b> or <b>-es</b>. Names just add s with no apostrophe: <i>Annas Hund</i>.','It follows <b>wegen</b> (because of), <b>trotz</b> (despite), <b>während</b> (during), <b>innerhalb</b> (within), <b>statt</b> (instead of).','In speech people often say <i>von</i> + dative or <i>wegen dem Regen</i>. In writing, keep the genitive.'],[['','Nominative','Genitive'],['masc.','der / ein Mann','des / eines Mannes'],['fem.','die / eine Frau','der / einer Frau'],['neut.','das / ein Kind','des / eines Kindes'],['plural','die Leute','der Leute'],['adjective','der alte Mann','des alten Mannes']]],
w:`der Sturm, ¨-e|storm
das Gewitter, -|thunderstorm
der Regen|rain
der Schnee|snow
die Temperatur, -en|temperature
die Veranstaltung, -en|event
die Ursache, -n|cause
die Folge, -n|consequence
der Schaden, ¨-|damage
stattfinden|to take place
absagen|to cancel
verschieben|to postpone
wegen|because of
trotz|despite
während|during, while
innerhalb|within`,
r:{t:'Stadtfest fällt ins Wasser',x:`Wegen eines schweren Gewitters musste das Stadtfest am Samstag unterbrochen werden. Während des Konzerts auf dem Marktplatz fiel kurz nach 21 Uhr der Strom aus.
Trotz des Regens blieben viele Besucher und sangen ohne Mikrofon weiter. Verletzt wurde niemand. Die Höhe des Schadens ist noch nicht bekannt.
Das Feuerwerk wird innerhalb der nächsten zwei Wochen nachgeholt, teilte eine Sprecherin der Stadt mit.`,q:[['Why was the festival interrupted?',['A fire','A thunderstorm','Too many people'],1],['What did many visitors do?',['Kept singing','Went home','Called for help'],0],['What about the fireworks?',['They took place','They are cancelled','They are postponed'],2]]},
d:`{Wegen} des Sturms fällt die Schule aus.|Because of the storm there is no school.
{Trotz} der Kälte gehen wir spazieren.|Despite the cold we go for a walk.
Das ist das Auto {meines} Vaters.|That is my father's car.
{Während} des Films habe ich geschlafen.|I slept during the film.
Die Farbe {der} Tür gefällt mir.|I like the colour of the door.
Am Ende des {Jahres} ziehen wir um.|At the end of the year we're moving. (Jahr)
Das ist {Annas} Hund.|That is Anna's dog.
Die Meinung {der} Leute ist mir egal.|I don't care about people's opinion.`,
o:`Wegen des Sturms wurde das Fest abgesagt.|Because of the storm the festival was cancelled.
Trotz des Regens sind wir gewandert.|Despite the rain we went hiking.
Das Ende des Films war traurig.|The end of the film was sad.`,
say:'Write a short news report about an event that went wrong because of the weather. Use wegen, trotz and während.',talk:'Reporting an incident to a local journalist',
m:`Gartenfest endet im Keller
Wegen eines heftigen Sturms musste das Sommerfest des Musikvereins am Sonntag abgebrochen werden. Während der Rede des Bürgermeisters flog ein Zelt über den Platz. Verletzt wurde niemand. Trotz des schlechten Wetters wollten die meisten Gäste nicht nach Hause gehen. Die Musiker spielten deshalb im Keller der Schule weiter. Die Höhe des Schadens ist noch nicht bekannt.`},

{id:'b1-6',lv:'B1',t:'Wenn ich könnte …',en:'Technology and imagining things',can:'Say what you would do if things were different.',
g:['Unreal conditions',['If it is not real, both halves use the <b>Konjunktiv II</b>: <i>Wenn ich mehr Zeit <b>hätte</b>, <b>würde</b> ich mehr lesen.</i>','You can drop wenn and start with the verb: <i><b>Hätte</b> ich mehr Zeit, würde ich mehr lesen.</i>','Common verbs have short forms worth knowing: <b>ich wüsste, käme, ginge, gäbe, bräuchte</b>. Wishes: <i>Wenn ich <b>nur</b> mehr Geld hätte!</i>'],[['Real','Unreal'],['ich habe','ich hätte'],['ich bin','ich wäre'],['ich kann','ich könnte'],['ich weiß','ich wüsste'],['es gibt','es gäbe'],['ich komme','ich käme / würde kommen'],['ich kaufe','ich würde kaufen']]],
w:`die Technik|technology
die Erfindung, -en|invention
das Netz, -e|network, net
die Datei, -en|file
der Bildschirm, -e|screen
das Passwort, ¨-er|password
der Vorteil, -e|advantage
der Nachteil, -e|disadvantage
herunterladen|to download
speichern|to save (data)
löschen|to delete
aktualisieren|to update
sich vorstellen|to imagine
erfinden|to invent
ersetzen|to replace
abhängig von|dependent on`,
r:{t:'Ein Tag ohne Internet',x:`Was wäre, wenn es morgen kein Internet gäbe? Ich könnte nicht arbeiten, und wahrscheinlich wüsste ich nicht einmal, wann mein Bus fährt.
Andererseits hätte ich plötzlich viel Zeit. Ich würde endlich die Bücher lesen, die seit Jahren im Regal stehen. Vielleicht käme sogar mein Nachbar vorbei, weil ihm langweilig wäre.
Für einen Tag wäre das schön. Müsste ich aber eine ganze Woche ohne Netz leben, würde ich wohl verrückt werden.`,q:[['What might the writer not know?',['The weather','When the bus goes','The neighbour\'s name'],1],['What would the writer finally do?',['Read books','Tidy up','Sleep'],0],['How does the writer feel about a whole week offline?',['Delighted','Indifferent','It would drive them mad'],2]]},
d:`Wenn ich reich {wäre}, würde ich reisen.|If I were rich I would travel. (sein)
Wenn ich Zeit hätte, {würde} ich dir helfen.|If I had time I would help you.
{Hätte} ich mehr Geld, würde ich umziehen.|If I had more money I would move. (no wenn)
Wenn ich das {wüsste}, würde ich es dir sagen.|If I knew that I would tell you. (wissen)
Was würdest du {machen}?|What would you do?
Wenn es kein Internet {gäbe}, wäre alles anders.|If there were no internet everything would be different. (geben)
Ich {könnte} mir das nie leisten.|I could never afford that.
Wenn du hier {wärst}, könnten wir feiern.|If you were here we could celebrate. (sein)`,
o:`Wenn ich mehr Zeit hätte, würde ich mehr lesen.|If I had more time I would read more.
Was würdest du an meiner Stelle tun?|What would you do in my place?
Ich kann mir ein Leben ohne Handy nicht vorstellen.|I can't imagine a life without a phone.`,
say:'You can change one thing about the world for a year. What would you change, and what would happen? About 100 words.',talk:'Imagining life without the internet',
m:`Wenn ich eine Sache ändern könnte, würde ich die Arbeitswoche auf vier Tage verkürzen. Die Menschen hätten mehr Zeit für ihre Familien und wären weniger gestresst. Viele würden vielleicht ein Instrument lernen oder Nachbarn helfen. Natürlich gäbe es auch Probleme: Krankenhäuser bräuchten mehr Personal, und manche Läden müssten früher schließen. Nach einem Jahr wüssten wir aber, ob es funktioniert. Ich selbst würde am Freitag wandern gehen, und mein Handy bliebe zu Hause.`},

{id:'b1-7',lv:'B1',t:'Worauf freust du dich?',en:'Feelings and interests',can:'Talk about feelings, interests and worries with the right prepositions.',
g:['Verbs with fixed prepositions, and da- / wo- words',['Learn verb, preposition and case together: <i>warten <b>auf</b> + Akk., träumen <b>von</b> + Dat.</i>','For <b>things</b>, replace preposition + it with <b>da(r)-</b>: <i>Ich freue mich <b>darauf</b>.</i> Ask with <b>wo(r)-</b>: <i><b>Worauf</b> wartest du?</i>','For <b>people</b>, keep the preposition: <i><b>Auf wen</b> wartest du? Ich warte <b>auf ihn</b>.</i>'],[['Verb','Preposition'],['sich freuen','auf + Akk. (future), über + Akk. (now)'],['warten','auf + Akk.'],['denken','an + Akk.'],['sich interessieren','für + Akk.'],['Angst haben','vor + Dat.'],['träumen','von + Dat.'],['sich kümmern','um + Akk.'],['teilnehmen','an + Dat.']]],
w:`die Angst, ¨-e|fear
die Freude, -n|joy
die Stimmung, -en|mood, atmosphere
die Sorge, -n|worry
das Interesse, -n|interest
sich freuen auf|to look forward to
sich ärgern über|to be annoyed about
sich interessieren für|to be interested in
sich kümmern um|to take care of
sich gewöhnen an|to get used to
träumen von|to dream of
teilnehmen an|to take part in
achten auf|to pay attention to
enttäuscht|disappointed
aufgeregt|excited, nervous
überrascht|surprised`,
r:{t:'Vor dem Auftritt',x:`Morgen spielt unsere Band zum ersten Mal vor Publikum. Alle fragen mich, ob ich mich darauf freue. Ehrlich gesagt habe ich vor allem Angst davor, den Text zu vergessen.
Unser Schlagzeuger kümmert sich um die Technik, und meine Schwester achtet darauf, dass wir pünktlich sind. Ich denke die ganze Zeit an das erste Lied.
Früher habe ich nur davon geträumt, auf einer Bühne zu stehen. An die Aufregung muss ich mich wohl erst gewöhnen.`,q:[['What is the writer afraid of?',['The audience','Forgetting the lyrics','Being late'],1],['Who looks after the equipment?',['The drummer','The sister','The writer'],0],['What does the writer still have to get used to?',['The stage lights','The band','The excitement'],2]]},
d:`Ich warte {auf} den Bus.|I am waiting for the bus.
Ich interessiere mich {für} Geschichte.|I am interested in history.
Er hat Angst {vor} Hunden.|He is afraid of dogs.
{Worauf} freust du dich?|What are you looking forward to?
Ich denke oft {an} dich.|I often think of you.
Das Konzert ist morgen. Ich freue mich {darauf}.|The concert is tomorrow. I'm looking forward to it.
Sie träumt {von} einem eigenen Haus.|She dreams of her own house.
{Wovon} redest du?|What are you talking about?`,
o:`Ich freue mich sehr auf den Urlaub.|I'm really looking forward to the holiday.
Wofür interessierst du dich?|What are you interested in?
Ich muss mich erst daran gewöhnen.|I have to get used to it first.`,
say:'Write about something you look forward to, something you are afraid of and something that annoys you. About 90 words.',talk:'Calming a nervous friend before a big day',
m:`Ich freue mich schon sehr auf den Sommer, denn dann besuche ich Freunde in Österreich. Am meisten freue ich mich darauf, in den Bergen zu wandern. Ein bisschen Angst habe ich allerdings vor dem Flug. Ich denke dann immer an alles, was passieren könnte. Worüber ich mich wirklich ärgere, sind Menschen, die im Zug laut telefonieren. Daran werde ich mich wohl nie gewöhnen. Zum Glück kann ich mich auf meine Kopfhörer verlassen.`},

{id:'b1-8',lv:'B1',t:'Nachdem das passiert war',en:'Telling what happened in order',can:'Tell a longer story with a clear order of events.',
g:['Plusquamperfekt and time clauses',['For what happened <b>before</b> another past event: <b>hatte / war + participle</b>. <i>Nachdem ich gegessen <b>hatte</b>, ging ich los.</i>','<b>nachdem</b> (after) always needs the earlier tense. <b>bevor</b> (before), <b>während</b> (while), <b>bis</b> (until), <b>seit(dem)</b> (since), <b>sobald</b> (as soon as): verb at the end.','Glue for stories: zuerst, kurz darauf, inzwischen, schließlich, zum Schluss.'],[['First','Then'],['Nachdem er angerufen hatte,','kam sie sofort.'],['Ich hatte den Zug verpasst,','also wartete ich.'],['Bevor wir losfuhren,','tankten wir.'],['Seit sie dort wohnt,','ist sie glücklich.']]],
w:`der Unfall, ¨-e|accident
die Nachricht, -en|message, news
der Zeuge, -n|witness
die Versicherung, -en|insurance
das Ereignis, -se|event
bemerken|to notice
verlieren|to lose
melden|to report
retten|to rescue
erfahren|to find out
entdecken|to discover
nachdem|after
bevor|before
sobald|as soon as
inzwischen|meanwhile
schließlich|in the end`,
r:{t:'Die verlorene Tasche',x:`Nachdem ich aus dem Zug gestiegen war, bemerkte ich, dass meine Tasche fehlte. Ich hatte sie unter den Sitz gestellt und dann vergessen.
Ich meldete den Verlust sofort am Schalter. Bevor ich das Formular ausgefüllt hatte, klingelte schon mein Handy. Eine Frau hatte die Tasche gefunden und darin meine Nummer entdeckt.
Sie war inzwischen zwei Stationen weitergefahren, wartete dort aber auf mich. Seitdem steht meine Nummer in jeder Tasche.`,q:[['Where had the bag been?',['On the platform','Under the seat','In the toilet'],1],['How did the woman reach the writer?',['She found the number in the bag','Through the ticket office','She knew the writer'],0],['What did the writer learn?',['Never take trains','Always take a taxi','Put your number in every bag'],2]]},
d:`Nachdem ich gegessen {hatte}, ging ich los.|After I had eaten I set off.
Der Zug {war} schon abgefahren.|The train had already left.
{Bevor} du gehst, ruf mich an.|Before you go, call me.
{Seit} ich hier wohne, bin ich glücklich.|Since I have lived here I've been happy.
Warte, {bis} ich fertig bin.|Wait until I am ready.
{Während} ich koche, höre ich Radio.|While I cook I listen to the radio.
Er war müde, weil er schlecht geschlafen {hatte}.|He was tired because he had slept badly.
{Nachdem} sie angekommen war, rief sie an.|After she had arrived she phoned.`,
o:`Nachdem ich gegessen hatte, ging ich spazieren.|After I had eaten I went for a walk.
Der Zug war leider schon abgefahren.|Unfortunately the train had already left.
Bevor wir losfahren, müssen wir tanken.|Before we set off we need to fill up.`,
say:'Tell the story of something you lost, missed or broke, about 120 words. Use nachdem, bevor and während.',talk:'Reporting lost property',
m:`Letzte Woche habe ich meinen Schlüssel verloren. Nachdem ich eingekauft hatte, stand ich vor der Tür und suchte in allen Taschen. Der Schlüssel war weg! Bevor ich den Schlüsseldienst anrief, ging ich noch einmal zum Supermarkt zurück. Während ich dort mit der Kassiererin sprach, kam ein Junge herein. Er hatte den Schlüssel auf dem Parkplatz gefunden. Ich war so froh, dass ich ihm ein Eis kaufte. Inzwischen hatte meine Nachbarin meine Milch aus dem Flur in ihren Kühlschrank gestellt. Seitdem hat sie einen Ersatzschlüssel.`},

{id:'b2-1',lv:'B2',t:'Je mehr, desto besser',en:'Society and city life',can:'Weigh up two sides in well-connected sentences.',
g:['Two-part connectors',['<b>je</b> + comparative + verb at the end, <b>desto</b> + comparative + verb: <i>Je länger ich lerne, desto leichter wird es.</i>','<b>zwar …, aber …</b> concedes a point first: <i>Das ist zwar teuer, aber gut.</i>','<b>nicht nur …, sondern auch …</b> adds weight. <b>entweder … oder</b>, <b>weder … noch</b> and <b>sowohl … als auch</b> cover either/or, neither/nor and both.'],[['Connector','Meaning'],['je … desto / umso','the … the'],['zwar … aber','admittedly … but'],['nicht nur … sondern auch','not only … but also'],['sowohl … als auch','both … and'],['weder … noch','neither … nor'],['entweder … oder','either … or'],['einerseits … andererseits','on the one hand … on the other']]],
w:`die Gesellschaft, -en|society
die Bevölkerung|population
der Einwohner, -|inhabitant
der Wohnraum|living space
die Entwicklung, -en|development
der Zusammenhang, ¨-e|connection, context
die Herausforderung, -en|challenge
der Verkehr|traffic
das Viertel, -|district, quarter
die Lebensqualität|quality of life
zunehmen|to increase
abnehmen|to decrease
sich leisten können|to be able to afford
beitragen zu|to contribute to
bezahlbar|affordable
ländlich|rural`,
r:{t:'Zurück aufs Land?',x:`Jahrzehntelang zogen junge Menschen vor allem in die Großstädte. Dort gab es nicht nur mehr Arbeitsplätze, sondern auch ein größeres kulturelles Angebot. Je stärker jedoch die Mieten steigen, desto attraktiver werden kleinere Orte im Umland.
Wer von zu Hause arbeiten kann, ist weder auf die Nähe zum Büro noch auf die tägliche Fahrt angewiesen. Zwar fehlen auf dem Land oft Ärzte und schnelles Internet, aber dafür gibt es Platz und Ruhe.
Ob daraus ein dauerhafter Trend wird, hängt sowohl von der Politik als auch von den Arbeitgebern ab.`,q:[['What makes smaller places more attractive?',['Better schools','Rising rents in the cities','More culture'],1],['What is often missing in the country?',['Doctors and fast internet','Space','Jobs in farming'],0],['What does the trend depend on?',['Only on politics','On the weather','On politics and employers'],2]]},
d:`Je mehr ich übe, {desto/umso} besser werde ich.|The more I practise, the better I get.
Er spricht nicht nur Deutsch, {sondern} auch Polnisch.|He speaks not only German but also Polish.
Sie mag {weder} Kaffee noch Tee.|She likes neither coffee nor tea.
Die Wohnung ist {zwar} klein, aber gemütlich.|The flat is admittedly small, but cosy.
{Entweder} wir gehen jetzt, oder wir bleiben hier.|Either we go now or we stay here.
{Sowohl} die Kinder als auch die Eltern waren müde.|Both the children and the parents were tired.
{Je} später der Abend, desto schöner die Gäste.|The later the evening, the nicer the guests. (saying)
Einerseits ist es praktisch, {andererseits} ist es teuer.|On the one hand it's practical, on the other it's expensive.`,
o:`Je länger ich hier wohne, desto besser gefällt es mir.|The longer I live here the more I like it.
Die Stadt ist zwar laut, aber lebendig.|The city is loud, admittedly, but lively.
Ich habe weder Zeit noch Geld.|I have neither time nor money.`,
say:'City or country? Write a balanced discussion of about 130 words with at least four two-part connectors and a clear conclusion.',talk:'Discussing rising rents with a neighbour',
m:`Ob man besser in der Stadt oder auf dem Land lebt, hängt stark von der eigenen Lebenssituation ab. In der Stadt findet man nicht nur mehr Arbeitsplätze, sondern auch ein größeres kulturelles Angebot. Zwar sind die Wege kurz, aber die Mieten steigen seit Jahren. Je zentraler man wohnt, desto teurer wird es. Auf dem Land gibt es dagegen sowohl Platz als auch Ruhe. Allerdings fehlen dort oft Ärzte, und ohne Auto kommt man weder zur Arbeit noch zum Einkaufen. Einerseits verstehe ich Familien, die hinausziehen, andererseits würde mir persönlich die Stadt fehlen. Ich halte deshalb eine kleinere Stadt mit gutem Bahnanschluss für die beste Lösung.`},

{id:'b2-2',lv:'B2',t:'Er sagte, er sei …',en:'Media and reported speech',can:'Understand news reports and report what others said.',
g:['Indirect speech: Konjunktiv I',['News uses the <b>Konjunktiv I</b> to report words without confirming them: <i>Der Minister sagte, er <b>habe</b> nichts gewusst.</i>','Form: stem + e, est, e, en, et, en. Only <b>sein</b> is irregular: <i>er sei, sie seien</i>. You mostly need the er/sie form.','If the form looks like the normal present, use the Konjunktiv II: <i>Sie sagten, sie <b>hätten</b> keine Zeit.</i> Past: <i>er <b>habe</b> gesehen, er <b>sei</b> gegangen</i>. In speech, the normal form with dass is fine.'],[['Direct','Reported'],['„Ich bin krank."','Er sagt, er sei krank.'],['„Ich habe Zeit."','Sie sagt, sie habe Zeit.'],['„Ich kann kommen."','Er sagt, er könne kommen.'],['„Wir haben gewonnen."','Sie sagen, sie hätten gewonnen.'],['„Kommst du?"','Sie fragt, ob er komme.'],['„Warte!"','Er sagt, sie solle warten.']]],
w:`die Schlagzeile, -n|headline
der Bericht, -e|report
die Quelle, -n|source
die Behauptung, -en|claim
die Öffentlichkeit|the public
das Gerücht, -e|rumour
der Journalist, -en|journalist
die Aussage, -n|statement
behaupten|to claim
betonen|to emphasise
bestätigen|to confirm
ablehnen|to reject
veröffentlichen|to publish
überprüfen|to check
angeblich|allegedly
glaubwürdig|credible`,
r:{t:'Museum bestreitet Vorwürfe',x:`Die Direktorin des Stadtmuseums hat Berichte zurückgewiesen, nach denen ein wertvolles Gemälde verschwunden sei. Das Bild befinde sich in der Werkstatt und werde dort restauriert, sagte sie am Dienstag.
Eine Zeitung hatte zuvor behauptet, das Werk sei seit Monaten nicht mehr auffindbar. Die Direktorin betonte, man habe die Redaktion schon im März informiert.
Auf die Frage, wann das Gemälde wieder zu sehen sei, antwortete sie, das könne sie noch nicht sagen.`,q:[['Where is the painting, according to the director?',['Stolen','In the workshop','Sold'],1],['What did the newspaper claim?',['It could not be found for months','It was a fake','It had been damaged'],0],['When will it be on show again?',['In March','On Tuesday','She cannot say yet'],2]]},
d:`Er sagt, er {sei} krank.|He says he is ill. (sein, Konjunktiv I)
Sie behauptet, sie {habe} nichts gesehen.|She claims she saw nothing. (haben)
Der Sprecher sagte, man {könne} noch nichts sagen.|The spokesman said nothing could be said yet. (können)
Die Zeugen sagten, sie {hätten} nichts gehört.|The witnesses said they had heard nothing. (haben)
Sie fragte, {ob} er Zeit habe.|She asked whether he had time.
Laut Bericht {seien} zwei Personen verletzt.|According to the report two people are injured. (sein, plural)
Er sagte, sie {solle} warten.|He told her to wait. (sollen)
Sie erklärte, das Problem {werde} bald gelöst.|She explained the problem would soon be solved. (werden)`,
o:`Er behauptet, er habe nichts gewusst.|He claims he knew nothing.
Sie sagte, sie sei zu Hause gewesen.|She said she had been at home.
Der Bericht wurde gestern veröffentlicht.|The report was published yesterday.`,
say:'Write a news report of about 120 words on a dispute. Report what two people said, using the Konjunktiv I.',talk:'Discussing whether a news story is credible',
m:`Streit um neuen Skatepark
Im Streit um den geplanten Skatepark am Nordring hat sich am Montag erstmals die Bürgermeisterin geäußert. Der Park sei dringend nötig, sagte sie, denn für Jugendliche gebe es in diesem Viertel kaum Angebote. Die Kosten seien bereits im Haushalt eingeplant.
Ein Sprecher der Anwohner widersprach. Man habe nichts gegen Jugendliche, betonte er, aber niemand habe die Nachbarn gefragt. Er befürchte, dass es abends zu laut werde. Die Stadt müsse deshalb einen anderen Ort suchen.
Die Bürgermeisterin kündigte an, sie werde noch in diesem Monat zu einem Gespräch einladen. Eine Entscheidung sei nicht vor März zu erwarten.`},

{id:'b2-3',lv:'B2',t:'Das lässt sich lösen',en:'Problems and solutions',can:'Describe problems and possible solutions with variety.',
g:['Four ways around the passive',['<b>sich lassen + infinitive</b>: <i>Das Problem <b>lässt sich lösen</b>.</i> (can be solved)','<b>sein + zu + infinitive</b>: <i>Die Aufgabe <b>ist</b> bis Freitag <b>zu erledigen</b>.</i> (must or can be done)','<b>-bar</b> and <b>-lich</b>: <i>lösbar, lesbar, verständlich</i>. And <b>man</b>: <i>Man kann das lösen.</i>','<b>lassen</b> also means having something done: <i>Ich lasse mein Auto reparieren.</i> In the perfect: <i>Ich habe es reparieren <b>lassen</b>.</i>'],[['Passive','Alternative'],['kann gelöst werden','lässt sich lösen'],['kann gelöst werden','ist zu lösen'],['kann gelöst werden','ist lösbar'],['muss erledigt werden','ist zu erledigen'],['wird repariert (for me)','ich lasse es reparieren']]],
w:`die Lösung, -en|solution
der Fehler, -|mistake, bug
die Störung, -en|fault, disruption
der Aufwand|effort, expense
die Voraussetzung, -en|requirement
die Maßnahme, -n|measure
das Verfahren, -|procedure
lösen|to solve
beheben|to fix (a fault)
vermeiden|to avoid
verbessern|to improve
verursachen|to cause
feststellen|to establish, to notice
machbar|feasible
überflüssig|superfluous
vorübergehend|temporary`,
r:{t:'Störung im System',x:`Seit Montagmorgen lässt sich die Buchungsseite nur schwer erreichen. Wie das Technikteam feststellte, wurde der Fehler durch ein Update verursacht. Der Schaden sei behebbar, hieß es, allerdings sei der Aufwand größer als gedacht.
Alle Daten sind vor dem Neustart zu sichern. Kunden, die dringend buchen müssen, können sich telefonisch helfen lassen.
Künftig sollen Updates zuerst getestet werden, damit sich solche Ausfälle vermeiden lassen.`,q:[['What caused the problem?',['An attack','An update','A power cut'],1],['What has to happen before the restart?',['All data must be backed up','Customers must be called','A new server'],0],['What will change in future?',['No more updates','Booking only by phone','Updates are tested first'],2]]},
d:`Das Problem {lässt} sich leicht lösen.|The problem can easily be solved.
Die Aufgabe ist bis morgen zu {erledigen}.|The task is to be done by tomorrow. (erledigen)
Ich lasse mir die Haare {schneiden}.|I'm having my hair cut. (schneiden)
Die Schrift ist kaum {lesbar}.|The writing is hardly legible. (lesen)
Der Fehler ist leicht {zu} finden.|The mistake is easy to find.
Ich habe mein Auto reparieren {lassen}.|I had my car repaired.
Das {lässt} sich nicht vermeiden.|That can't be avoided.
{Man} kann das nicht ändern.|That can't be changed. (one)`,
o:`Das Problem lässt sich nicht so einfach lösen.|The problem can't be solved that easily.
Ich muss mein Fahrrad reparieren lassen.|I need to have my bike repaired.
Der Fehler ist leicht zu beheben.|The fault is easy to fix.`,
say:'Describe a technical or everyday problem and two solutions in about 130 words. Avoid the normal passive: use lassen, sein + zu and -bar.',talk:'Reporting a software bug to support',
m:`In unserem Haus fällt seit Wochen das Internet aus, vor allem am Abend. Die Ursache ließ sich zunächst nicht feststellen. Inzwischen wissen wir, dass das Signal im Erdgeschoss zwar gut messbar ist, im dritten Stock aber kaum noch ankommt.
Dafür gibt es zwei Lösungen. Die erste ist sofort machbar: Der Router ist an einer höheren Stelle aufzustellen, möglichst im Treppenhaus. Dadurch ließe sich das Problem wahrscheinlich deutlich verringern. Die zweite ist aufwendiger: Wir könnten ein Kabel bis in den dritten Stock verlegen lassen. Die Kosten sind noch zu klären, sie dürften aber bezahlbar sein. Ich schlage vor, zuerst die einfache Lösung zu testen.`},

{id:'b2-4',lv:'B2',t:'Nach Abschluss des Studiums',en:'Applications and formal style',can:'Write and understand formal German: applications, reports, notices.',
g:['Noun style',['Formal German turns verbs into nouns: <i>nachdem ich das Studium abgeschlossen hatte</i> → <b>nach Abschluss des Studiums</b>.','The conjunction becomes a preposition: weil → <b>wegen / aufgrund</b>, obwohl → <b>trotz</b>, wenn → <b>bei</b>, bevor → <b>vor</b>, nachdem → <b>nach</b>, um zu → <b>zu / zwecks</b>.','Every infinitive can be a neuter noun: <i>das Lesen, beim Arbeiten</i>. In conversation, use verbs instead: noun style sounds stiff.'],[['With a verb','With a noun'],['weil es stark regnete','wegen starken Regens'],['obwohl er krank war','trotz seiner Krankheit'],['wenn man kocht','beim Kochen'],['bevor wir abfahren','vor der Abfahrt'],['während sie studierte','während ihres Studiums'],['um die Qualität zu verbessern','zur Verbesserung der Qualität']]],
w:`der Abschluss, ¨-e|degree, completion
die Fähigkeit, -en|ability
die Kenntnis, -se|knowledge
die Verantwortung|responsibility
die Anforderung, -en|requirement
der Lebenslauf, ¨-e|CV
das Vorstellungsgespräch, -e|job interview
die Zusammenarbeit|cooperation
die Teilnahme|participation
verfügen über|to have at one's disposal
sich auszeichnen durch|to stand out for
erwerben|to acquire
übernehmen|to take on
aufgrund|due to
belastbar|resilient
teamfähig|able to work in a team`,
r:{t:'Ihre Bewerbung',x:`Sehr geehrte Frau Dr. Hartmann,
mit großem Interesse habe ich Ihre Stellenanzeige gelesen. Nach Abschluss meiner Ausbildung zum Fachinformatiker habe ich drei Jahre in einem mittelständischen Betrieb gearbeitet.
Dort war ich für die Entwicklung und Pflege interner Programme verantwortlich. Aufgrund der engen Zusammenarbeit mit anderen Abteilungen bin ich es gewohnt, technische Inhalte verständlich zu erklären.
Ich verfüge über sehr gute Kenntnisse in Java und lerne mich schnell in neue Themen ein. Über die Einladung zu einem Gespräch würde ich mich sehr freuen.
Mit freundlichen Grüßen
Milan Petrovic`,q:[['What was he responsible for?',['Sales','Developing and maintaining internal programs','Training staff'],1],['Why is he good at explaining?',['He worked closely with other departments','He was a teacher','He wrote manuals'],0],['What does he hope for?',['A higher salary','A reply by phone','An invitation to an interview'],2]]},
d:`{Nach} dem Essen gehen wir spazieren.|After the meal we go for a walk.
{Aufgrund} des schlechten Wetters fällt das Spiel aus.|Due to the bad weather the match is cancelled.
Beim {Kochen} höre ich Musik.|I listen to music while cooking. (kochen)
Trotz {seiner} Krankheit ging er zur Arbeit.|Despite his illness he went to work.
Vor {der} Abfahrt tanken wir.|We fill up before departure.
Ich verfüge {über} gute Kenntnisse in Java.|I have good knowledge of Java.
Das {Rauchen} ist hier verboten.|Smoking is forbidden here. (rauchen)
{Während} meines Studiums habe ich gejobbt.|During my studies I had a part-time job.`,
o:`Nach Abschluss der Ausbildung suchte ich eine Stelle.|After finishing my training I looked for a job.
Ich verfüge über gute Kenntnisse in Englisch.|I have a good knowledge of English.
Aufgrund eines Unfalls ist die Straße gesperrt.|Due to an accident the road is closed.`,
say:'Write a formal application of about 150 words for a job you would like. Include experience, strengths and a closing.',talk:'A demanding job interview',
m:`Sehr geehrte Frau Sommer,
mit großem Interesse habe ich Ihre Anzeige für eine Stelle als Softwareentwicklerin gelesen. Nach Abschluss meiner Ausbildung war ich vier Jahre bei einem kleinen Spielestudio tätig. Dort war ich für die Entwicklung und Pflege der Werkzeuge verantwortlich, mit denen unser Team täglich arbeitete.
Aufgrund der engen Zusammenarbeit mit Grafik und Ton kann ich technische Zusammenhänge verständlich erklären. Ich verfüge über sehr gute Kenntnisse in Java und C#. Zu meinen Stärken zählen Geduld bei der Fehlersuche und die Fähigkeit, mich schnell in neue Themen einzuarbeiten.
An Ihrem Unternehmen reizt mich besonders, dass Sie Ihre Programme offen zugänglich machen. Ich könnte die Stelle ab dem 1. April antreten. Über die Einladung zu einem Gespräch würde ich mich sehr freuen.
Mit freundlichen Grüßen
Maya Reid`},

{id:'b2-5',lv:'B2',t:'Die schmelzenden Gletscher',en:'Nature and the environment',can:'Read dense texts and pack information into one phrase.',
g:['Participles as adjectives',['<b>Partizip I</b> (infinitive + d) is active and ongoing: <i>das schlafend<b>e</b> Kind</i> (the sleeping child). <b>Partizip II</b> is passive or finished: <i>das verkauft<b>e</b> Haus</i> (the house that was sold).','Both take normal adjective endings. They can carry a whole clause in front of the noun: <i>die <b>seit Jahren steigenden</b> Preise</i> = die Preise, die seit Jahren steigen.','To read one: find the article, jump to the noun, then read what is in between.'],[['Long form','Short form'],['das Wasser, das kocht','das kochende Wasser'],['die Fehler, die gemacht wurden','die gemachten Fehler'],['der Zug, der um acht ankommt','der um acht ankommende Zug'],['das Haus, das letztes Jahr gebaut wurde','das letztes Jahr gebaute Haus']]],
w:`das Klima|climate
der Klimawandel|climate change
der Gletscher, -|glacier
die Art, -en|species, kind
der Lebensraum, ¨-e|habitat
der Strom|electricity
die Energie, -n|energy
der Müll|rubbish
der Verbrauch|consumption
schützen vor|to protect from
bedrohen|to threaten
verschmutzen|to pollute
verringern|to reduce
erneuerbar|renewable
nachhaltig|sustainable
steigend|rising`,
r:{t:'Wenn das Eis geht',x:`Die seit Jahrzehnten steigenden Temperaturen verändern die Alpen sichtbar. Wo früher mächtige Gletscher lagen, findet man heute oft nur noch graues Geröll.
Besonders betroffen sind an kaltes Wasser angepasste Arten. Sie weichen in höher gelegene Bäche aus, doch irgendwann endet jeder Berg.
Auch der Mensch spürt die Folgen: Durch das auftauende Gestein werden Hänge instabil, und im Sommer fehlt das langsam schmelzende Eis als Wasserspeicher. Die geplanten Maßnahmen kommen nach Ansicht vieler Fachleute spät, aber nicht zu spät.`,q:[['Which species are hit hardest?',['Those at low altitude','Those adapted to cold water','All birds'],1],['Why do slopes become unstable?',['The rock is thawing','Too many tourists','Heavy snow'],0],['What do many experts think of the measures?',['Useless','Too expensive','Late, but not too late'],2]]},
d:`Das {schlafende} Kind hört nichts.|The sleeping child hears nothing. (schlafen)
Die {steigenden} Preise machen mir Sorgen.|The rising prices worry me. (steigen)
Das {verkaufte} Haus steht leer.|The house that was sold is empty. (verkaufen)
Gib das Salz in das {kochende} Wasser.|Put the salt in the boiling water. (kochen)
Die {gefundene} Tasche gehört mir.|The bag that was found is mine. (finden)
Ich suche eine gut {bezahlte} Stelle.|I'm looking for a well-paid job. (bezahlen)
Wir müssen die Umwelt {vor} Verschmutzung schützen.|We must protect the environment from pollution.
Die im Sommer {geschlossene} Schule wird renoviert.|The school, closed in summer, is being renovated. (schließen)`,
o:`Die steigenden Preise machen vielen Menschen Sorgen.|The rising prices worry many people.
Wir müssen den Verbrauch deutlich verringern.|We must reduce consumption significantly.
Viele Arten sind vom Klimawandel bedroht.|Many species are threatened by climate change.`,
say:'Write about an environmental problem where you live: cause, consequences and what should be done. About 140 words, with three participles used as adjectives.',talk:'Debating what individuals can do for the climate',
m:`In meiner Stadt ist der Fluss zwar sauberer als früher, aber nach starkem Regen treibt regelmäßig Müll darin. Die Ursache ist bekannt: Das veraltete Kanalsystem ist für die zunehmenden Regenmengen nicht gebaut. Sobald es voll ist, fließt das verschmutzte Wasser direkt in den Fluss.
Die Folgen sieht man am Ufer. Zwischen den Steinen liegt angeschwemmtes Plastik, und der Lebensraum vieler Fische und Vögel ist bedroht.
Was sollte man tun? Erstens müssen größere Becken gebaut werden, die das Regenwasser auffangen. Zweitens sollten weniger Flächen mit Beton bedeckt werden, damit der Boden mehr aufnehmen kann. Drittens können wir alle unseren Verbrauch an Plastik verringern. Nichts davon ist billig, aber ein lebendiger Fluss ist es wert.`},

{id:'b2-6',lv:'B2',t:'Er soll reich sein',en:'Guessing, rumours and certainty',can:'Show how sure you are, and tell fact from hearsay.',
g:['Modal verbs with a second meaning',['<b>soll</b> = people say: <i>Er <b>soll</b> reich sein.</i> <b>will</b> = he claims about himself: <i>Er <b>will</b> nichts gesehen haben.</i>','How sure are you? <b>muss</b> (almost certain), <b>müsste</b> (very likely), <b>dürfte</b> (probably), <b>könnte</b> (possibly), <b>kann nicht</b> (impossible).','For the past: modal + <b>participle + haben/sein</b>. <i>Sie <b>muss</b> den Zug <b>verpasst haben</b>.</i>'],[['Sentence','Meaning'],['Er muss zu Hause sein.','I\'m almost certain'],['Er dürfte zu Hause sein.','probably'],['Er könnte zu Hause sein.','possibly'],['Er kann nicht zu Hause sein.','impossible'],['Er soll zu Hause sein.','so I\'ve heard'],['Er will zu Hause gewesen sein.','so he claims']]],
w:`die Vermutung, -en|assumption
der Verdacht|suspicion
der Beweis, -e|proof
das Geheimnis, -se|secret
die Spur, -en|trace, clue
der Täter, -|culprit
vermuten|to suspect, to assume
bezweifeln|to doubt
lügen|to lie
verdächtigen|to suspect (someone)
zugeben|to admit
sich herausstellen|to turn out
wahrscheinlich|probably
offenbar|apparently
vermutlich|presumably
keinesfalls|under no circumstances`,
r:{t:'Wer war im Büro?',x:`Am Freitagabend ist aus dem Büro ein Prototyp verschwunden. Die Tür war nicht beschädigt, also muss der Täter einen Schlüssel gehabt haben.
Herr Brandt will um diese Zeit im Kino gewesen sein. An den Film kann er sich allerdings kaum erinnern. Frau Seidel soll Geldprobleme haben, aber das ist nur ein Gerücht.
Die Putzfrau dürfte die Letzte im Gebäude gewesen sein. Am Montag stellte sich heraus: Der Chef hatte das Gerät selbst mitgenommen und vergessen, es jemandem zu sagen.`,q:[['Why must the culprit have had a key?',['The alarm was off','The door was undamaged','The light was on'],1],['How sure is it that Mr Brandt was at the cinema?',['It is only his own claim','It is proven','It is impossible'],0],['What had really happened?',['The cleaner took it','It was never there','The boss had taken it himself'],2]]},
d:`Er {soll} sehr reich sein.|He is said to be very rich.
Sie {will} nichts gesehen haben.|She claims to have seen nothing.
Das Licht ist an, sie {muss} zu Hause sein.|The light is on, she must be at home.
Er {dürfte} jetzt etwa vierzig sein.|He is probably about forty now.
Das {kann} nicht stimmen!|That can't be right!
Sie muss den Zug verpasst {haben}.|She must have missed the train.
Er {könnte} recht haben.|He could be right. (possibly)
Der Film soll gut {sein}.|The film is supposed to be good.`,
o:`Sie muss den Zug verpasst haben.|She must have missed the train.
Das neue Restaurant soll sehr gut sein.|The new restaurant is said to be very good.
Er dürfte inzwischen zu Hause sein.|He is probably home by now.`,
say:'Write a mini crime story of about 140 words. At least five guesses or rumours, each with a different modal verb.',talk:'Solving a small mystery at the office together',
m:`Auf der Party von Frau Adler ist eine teure Uhr verschwunden. Der Täter muss sich im Haus ausgekannt haben, denn die Uhr lag in einer versteckten Schublade. Herr Busch will den ganzen Abend in der Küche gewesen sein. Der Koch sagt jedoch, er habe ihn dort nie gesehen. Herr Busch soll außerdem hohe Schulden haben, aber das ist nur ein Gerücht. Seine Frau könnte etwas bemerkt haben, sie wirkte sehr nervös. Der Hund dagegen kann keinen Fremden gerochen haben, sonst hätte er gebellt.
Am nächsten Morgen klärte sich alles auf: Die Uhr lag im Hundekorb. Der Hund muss sie aus der offenen Schublade genommen haben. Und Herr Busch? Er hatte heimlich im Garten geraucht und schämte sich dafür.`},

{id:'b2-7',lv:'B2',t:'Zur Diskussion stellen',en:'Politics, debate and set phrases',can:'Take part in a discussion and argue clearly.',
g:['Fixed noun and verb pairs',['Formal German likes set pairs where the noun carries the meaning: <b>eine Entscheidung treffen</b> = entscheiden. Learn them as one unit.','The verb is often one of <i>stellen, nehmen, kommen, bringen, treffen, führen, leisten</i>.','Arguing: <i>Ich bin der Ansicht, dass … / Dagegen spricht, dass … / Ich stimme Ihnen zwar zu, aber … / Im Großen und Ganzen …</i>'],[['Phrase','Simple verb'],['eine Entscheidung treffen','entscheiden'],['eine Frage stellen','fragen'],['Kritik üben an + Dat.','kritisieren'],['zur Verfügung stellen','to make available'],['in Frage stellen','bezweifeln'],['Rücksicht nehmen auf + Akk.','to be considerate of'],['einen Beitrag leisten zu','beitragen'],['zum Ausdruck bringen','ausdrücken']]],
w:`die Regierung, -en|government
die Wahl, -en|election, choice
die Partei, -en|party (political)
das Gesetz, -e|law
das Recht, -e|right, law
die Mehrheit, -en|majority
die Ansicht, -en|view, opinion
der Standpunkt, -e|standpoint
die Forderung, -en|demand
zustimmen (+ Dat.)|to agree with
widersprechen (+ Dat.)|to contradict
fordern|to demand
überzeugen|to convince
sich einigen auf|to agree on
umstritten|controversial
gerecht|fair, just`,
r:{t:'Streit um den Parkplatz',x:`Der Stadtrat hat gestern eine umstrittene Entscheidung getroffen: Der Parkplatz am Fluss soll zu einer Grünfläche werden. Eine knappe Mehrheit stimmte dem Plan zu.
Die Geschäftsleute übten scharfe Kritik. Man nehme keine Rücksicht auf Kunden, die auf das Auto angewiesen seien. Befürworter halten dagegen, dass der Park einen Beitrag zur Lebensqualität leiste.
Schließlich einigte man sich auf einen Kompromiss: Ein Teil der Plätze bleibt erhalten, und die Busse fahren künftig häufiger.`,q:[['How clear was the vote?',['Unanimous','A narrow majority','It was postponed'],1],['What do business people criticise?',['No consideration for car-dependent customers','The cost of the park','Too many buses'],0],['What is the compromise?',['No park at all','A bigger car park','Some spaces stay and buses run more often'],2]]},
d:`Wir müssen heute eine Entscheidung {treffen}.|We have to make a decision today.
Darf ich eine Frage {stellen}?|May I ask a question?
Man sollte {Rücksicht} auf andere nehmen.|One should be considerate of others.
Ich bin {der} Ansicht, dass das falsch ist.|I am of the opinion that this is wrong.
Ich stimme {Ihnen} zu.|I agree with you. (polite)
Jeder kann einen Beitrag {leisten}.|Everyone can make a contribution.
Die Opposition übte {Kritik} am neuen Gesetz.|The opposition criticised the new law.
Der Raum steht Ihnen zur {Verfügung}.|The room is at your disposal.`,
o:`Ich bin der Ansicht, dass das Gesetz gerecht ist.|I am of the view that the law is fair.
In diesem Punkt muss ich Ihnen widersprechen.|On this point I have to contradict you.
Wir müssen bald eine Entscheidung treffen.|We have to make a decision soon.`,
say:'"Public transport should be free." Write a discussion piece of about 150 words: for, against, your view. Use four noun-verb phrases.',talk:'A formal debate: should public transport be free?',
m:`Seit Jahren wird darüber diskutiert, ob Busse und Bahnen kostenlos sein sollten. Befürworter sind der Ansicht, dass dies einen wichtigen Beitrag zum Klimaschutz leisten würde. Außerdem nähme man damit Rücksicht auf Menschen mit wenig Geld.
Kritiker stellen diesen Nutzen in Frage. Dagegen spreche vor allem, dass die Kosten sehr hoch seien. Wenn die Züge schon heute voll sind, müsse man zuerst mehr Personal und Fahrzeuge zur Verfügung stellen.
Beide Seiten haben gute Argumente. Meiner Meinung nach hilft ein kostenloses Ticket wenig, wenn auf dem Land nur zweimal am Tag ein Bus fährt. Die Politik sollte deshalb zuerst die Entscheidung treffen, das Angebot auszubauen, und danach die Preise deutlich senken. Im Großen und Ganzen halte ich die Idee aber für richtig.`},

{id:'b2-8',lv:'B2',t:'Hätte ich das gewusst!',en:'Regrets, nuance and sounding natural',can:'Talk about missed chances and sound like a person, not a textbook.',
g:['The unreal past, als ob and little words',['What would have happened: <b>hätte / wäre + participle</b>. <i>Wenn ich das <b>gewusst hätte</b>, <b>wäre</b> ich <b>gekommen</b>.</i>','With a modal, two infinitives close the sentence: <i>Du <b>hättest</b> mich <b>anrufen können</b>.</i>','<b>als ob</b> + Konjunktiv II: <i>Er tut, als ob er schlafen würde.</i>','Particles add tone: <b>doch</b> (come on, you know), <b>mal</b> (softens a request), <b>ja</b> (as we both know), <b>eben/halt</b> (that\'s just how it is), <b>denn</b> (friendly interest in a question).'],[['Plain','With a particle'],['Komm!','Komm doch mal!'],['Wie heißt du?','Wie heißt du denn?'],['Das ist teuer.','Das ist ja teuer!'],['So ist das.','So ist das eben.'],['Hilf mir!','Hilf mir mal bitte!']]],
w:`die Chance, -n|chance
die Reue|remorse
der Zufall, ¨-e|coincidence
das Schicksal, -e|fate
die Ausrede, -n|excuse
das Missverständnis, -se|misunderstanding
bereuen|to regret
verzeihen (+ Dat.)|to forgive
sich entschließen|to decide
nachgeben|to give in
so tun, als ob|to pretend
beinahe|almost
sonst|otherwise
ausgerechnet|of all things, of all people
jedenfalls|in any case
immerhin|at least, after all`,
r:{t:'Beinahe',x:`Wenn der Bus an jenem Dienstag pünktlich gewesen wäre, hätte ich Jakob nie kennengelernt. Ausgerechnet an diesem Tag hatte ich meinen Schirm vergessen, und ausgerechnet er hatte einen zu großen.
Wir taten beide so, als ob wir den Fahrplan lesen würden. „Der kommt ja doch nicht mehr", sagte er schließlich.
Ich hätte einfach ein Taxi nehmen können. Stattdessen sind wir zu Fuß gegangen, und ich habe es nie bereut. Manchmal frage ich mich, wie viele solcher Begegnungen man wohl verpasst, nur weil alles nach Plan läuft.`,q:[['What made the meeting possible?',['A concert','The late bus','A mutual friend'],1],['What did they both pretend to do?',['Read the timetable','Make a phone call','Sleep'],0],['What is the closing thought?',['Plans matter','Buses are unreliable','We miss encounters when everything goes to plan'],2]]},
d:`Wenn ich das gewusst {hätte}, wäre ich gekommen.|If I had known that I would have come.
Ich {wäre} gern länger geblieben.|I would have liked to stay longer.
Du hättest mich anrufen {können}.|You could have called me.
Er tut so, als {ob} er schlafen würde.|He pretends to be asleep.
Das hätte ich nicht sagen {sollen}.|I shouldn't have said that.
Komm {doch} mal vorbei!|Do come round some time!
Was machst du {denn} hier?|What are you doing here? (surprised, friendly)
Beinahe {hätte} ich den Zug verpasst.|I almost missed the train.`,
o:`Ich hätte dich gestern anrufen sollen.|I should have called you yesterday.
Er tut so, als ob er nichts wüsste.|He acts as if he knew nothing.
Ohne dich hätte ich das nie geschafft.|Without you I would never have managed it.`,
say:'Write about a decision or coincidence that changed something. What would have happened otherwise? About 150 words, with three particles.',talk:'Late-night talk about regrets and lucky coincidences',
m:`Eigentlich wollte ich damals gar nicht zu dem Treffen gehen. Ich war müde, und es regnete ja auch noch. Meine Mitbewohnerin sagte aber: „Komm doch mal mit, du sitzt ständig zu Hause!“ Hätte sie das nicht gesagt, wäre mein Leben wohl ganz anders verlaufen.
An diesem Abend lernte ich nämlich Carla kennen, die gerade eine kleine Firma gegründet hatte. Wir redeten stundenlang, als ob wir uns schon ewig kennen würden. Zwei Monate später arbeitete ich bei ihr. Wäre ich an jenem Abend zu Hause geblieben, hätte ich mich vermutlich nie getraut zu kündigen.
Natürlich hätte auch alles schiefgehen können. Aber so ist das eben: Manchmal muss man einfach losgehen. Ich habe es jedenfalls nie bereut.`}]});
