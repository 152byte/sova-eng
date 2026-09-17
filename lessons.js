const LESSONS=[
{
  title:"Занятие 1 · Present Tenses",
  topics:[
    {id:"tobe",title:"to be",formula:"am · is · are",color:"#2b52dd",
      rule:"<b>am</b> — для <b>I</b> · <b>is</b> — для <b>he / she / it</b> · <b>are</b> — для <b>you / we / they</b>.",
      items:[{q:"I {am} a student."},{q:"My best friend {is} very kind."},{q:"We {are} in the same class."},{q:"They {are} at home now."},{q:"She {is} ten years old."},{q:"The books {are} on the table."},{q:"It {is} a sunny day today."},{q:"I {am} not tired at all."},{q:"You {are} ready for the test."},{q:"London {is} the capital of the UK."}]},
    {id:"present-simple",title:"Present Simple",formula:"V₁ / V₁+s · do/does",color:"#e8524a",
      rule:"Регулярные действия и факты. Для <b>he/she/it</b> добавляем <b>-s</b>. Вопросы и отрицания — через <b>do / does</b>.",
      items:[{q:"She (go) {goes} to school every day."},{q:"I (like) {like} pizza with cheese."},{q:"He (play) {plays} football on Sundays."},{q:"We (live) {live} in a big city."},{q:"My cat (sleep) {sleeps} all day long."},{q:"They {don't|do not} (watch) {watch} TV in the morning."},{q:"{Do} you speak English?"},{q:"She {doesn't|does not} like coffee."},{q:"Where {does} he work?"},{q:"The lesson (start) {starts} at 9 o'clock."}]},
    {id:"present-continuous",title:"Present Continuous",formula:"am/is/are + V-ing",color:"#2fa36b",
      rule:"Происходит <b>прямо сейчас</b>: <b>am/is/are + V-ing</b>. Подсказки: now, at the moment, Look!, Listen!",
      items:[{q:"I {am} reading a book now."},{q:"She {is} watching TV at the moment."},{q:"They {are} playing football right now."},{q:"Look! It {is} raining outside."},{q:"We {are} having lunch at the moment."},{q:"He is (read) {reading} an interesting book now."},{q:"Listen! Someone is (sing) {singing}."},{q:"I am (listen) {listening} to music right now."},{q:"Be quiet! The baby {is} sleeping."},{q:"Why {are} you laughing?"}]},
    {id:"present-perfect",title:"Present Perfect",formula:"have/has + V₃",color:"#ff9f2e",
      rule:"Результат к настоящему: <b>have/has + V₃</b>. Подсказки: already, just, ever, never, yet.",
      items:[{q:"I {have} finished my homework."},{q:"She {has} visited London twice."},{q:"We {have} seen this film already."},{q:"He {has} lost his keys again."},{q:"They have (do) {done} all their work."},{q:"I have (read) {read} this book."},{q:"She has (eat) {eaten} breakfast."},{q:"{Have} you ever been to Paris?"},{q:"He has never (try) {tried} sushi."},{q:"We have (be) {been} friends for years."}]},
    {id:"present-perfect-continuous",title:"Pres. Perf. Continuous",formula:"have/has been + V-ing",color:"#7a4de8",
      rule:"Началось в прошлом и <b>длится до сих пор</b>: <b>have/has been + V-ing</b>. Подсказки: for, since, all day.",
      items:[{q:"I {have} been waiting for 20 minutes."},{q:"She {has} been studying all day."},{q:"We have {been} reading this book since Monday."},{q:"They have been (play) {playing} football since morning."},{q:"How long {have} you been learning English?"},{q:"It has been (rain) {raining} all day."},{q:"He has been (work) {working} for ten hours."},{q:"I have been (talk) {talking} to you for ten minutes!"},{q:"She has been (cry) {crying} — her eyes are red."},{q:"We have been (live) {living} here since 2015."}]}
  ]
},
{
  title:"Занятие 2 · Past Tenses",
  topics:[
    {id:"tobe-past",title:"to be (Past)",formula:"was · were",color:"#2b52dd",rule:"<b>was</b> — для <b>I/he/she/it</b> · <b>were</b> — для <b>you/we/they</b>.",items:[{q:"I {was} at school yesterday."},{q:"She {was} very tired last night."},{q:"We {were} in the park on Sunday."},{q:"They {were} happy to see us."},{q:"He {was} a good student."},{q:"It {was} cold yesterday morning."},{q:"You {were} late for the lesson."},{q:"The books {were} on the shelf."},{q:"I {was} not at home at 5 p.m."},{q:"{Were} they at the cinema?"}]},
    {id:"ps-ex1",title:"Past Simple 1 · утв/отриц",formula:"V₂ / didn't + V₁",color:"#e8524a",rule:"Утверждения — V₂. Отрицания — <b>didn't + V₁</b>.",items:[{q:"We (to play) {played} chess with Tomas yesterday."},{q:"Natalie (to stay) {stayed} at the hotel."},{q:"She (not to know) {didn't know|did not know} my address."},{q:"They (to see) {saw} something interesting."},{q:"I (not to understand) {didn't understand|did not understand} those words."},{q:"You (to hear) {heard} the order."},{q:"Our parents (not to trust) {didn't trust|did not trust} doctors."},{q:"Helen (to have) {had} an idea."},{q:"He (not to feel) {didn't feel|did not feel} any difference."},{q:"I (to know) {knew} it!"}]},
    {id:"ps-ex2",title:"Past Simple 2 · вопросы",formula:"Did + S + V₁?",color:"#e8524a",rule:"Вопросы: <b>Did + подлежащее + V₁</b>.",items:[{q:"{Did} she (to ask) {ask} any questions?"},{q:"{Did} you (to see) {see} them running?"},{q:"{Did} Alice (to come back) {come back} home?"},{q:"{Did} they (to notice) {notice} anything?"},{q:"When {did} Sandy (to buy) {buy} this necklace?"},{q:"How much {did} you (to pay) {pay} for water?"},{q:"What {did} you (to find) {find} on the ground?"},{q:"Why {did} you (to cry) {cry}?"}]},
    {id:"ps-ex3",title:"Past Simple 3 · всё вместе",formula:"3 формы",color:"#e8524a",rule:"Смешанная тренировка Past Simple.",items:[{q:"I (to make) {made} a mistake."},{q:"We (to break) {broke} the rules."},{q:"Denise (to share) {shared} her Birthday photos."},{q:"People (not to like) {didn't like|did not like} the stranger."},{q:"{Did} I (to say) {say} anything wrong?"},{q:"{Did} your aunt (to watch) {watch} that movie yesterday?"},{q:"You (not to promise) {didn't promise|did not promise} Danny to help."},{q:"She (to cut) {cut} a sheet of paper."}]},
    {id:"ps-ex4",title:"Past Simple 4 · ошибки",formula:"клик-текст",color:"#e8524a",mode:"click",rule:"Выдели ошибки, нажимая на слова. Всего <b>5 ошибок</b>.",items:[{q:"Rick didn't [woke|wake] up the next day. He [sleeped|slept] all week. When he woke up there was no one around. He came out of his room and [go|went] outside. The street looked empty. 'What happened?' He asked himself. 'Where did everyone [went|go]?' Then he noticed someone around the corner. A woman lay on the ground. She did not [looked|look] alive. But then she moved."}]},
    {id:"pc-ex1",title:"Past Cont. 1 · утв/отриц",formula:"was/were + V-ing",color:"#2fa36b",rule:"Действие длилось в момент в прошлом. <b>was/were + V-ing</b>.",items:[{q:"She (to take) {was taking} an English lesson at seven o'clock last evening."},{q:"Hi, Lucy! We (to talk) {were} just {talking} about you."},{q:"Alfred (not to sing) {wasn't singing|was not singing}, he (to scream) {was screaming}."},{q:"I (to talk) {was talking} to Michael when he asked me about my father."},{q:"The plane (to take off) {was taking off} when a passenger felt sick."},{q:"I was in the car, but I (not to drive) {wasn't driving|was not driving}."},{q:"Ben (to kid) {was} just {kidding}, he didn't want to hurt you."},{q:"No, I (not to sleep) {wasn't sleeping|was not sleeping} when you gave me a call."}]},
    {id:"pc-ex2",title:"Past Cont. 2 · вопросы",formula:"Was/Were + S + V-ing?",color:"#2fa36b",rule:"Вопрос: <b>Was/Were + подлежащее + V-ing?</b>",items:[{q:"What (to do) {were} you {doing} from six to seven o'clock last evening?"},{q:"(to work) {Were} they {working} when you came with inspection?"},{q:"Which star (to shine) {was shining} brighter last night?"},{q:"What (to feel) {were} you {feeling}?"},{q:"(to talk) {Was} she {talking} about me before I came in?"}]},
    {id:"pc-ex3",title:"Past Cont. 3 · vs Simple",formula:"when / while",color:"#2fa36b",rule:"Past Continuous — фон (долгое). Past Simple — прерывающее (короткое).",items:[{q:"They (to discuss) {were discussing} something when I looked at the window."},{q:"While we (to watch) {were watching} the movie I (to understand) {understood} I had already watched it."},{q:"Kelly (to wear) {was wearing} her new dress when Alan (to meet) {met} her."},{q:"When I (to meet) {met} your mother, she (to read) {was reading} a book in the park."},{q:"Norman (to go) {went} to work every day. He (not to want) {didn't want|did not want} days off."},{q:"We (to talk) {were talking} about our teacher when she said: '(to talk) {Were} you {talking} about me?'"}]},
    {id:"pc-ex4",title:"Past Cont. 4 · выбор",formula:"перевод",color:"#2fa36b",rule:"Длительное = Continuous, короткое = Simple.",items:[{q:"Я слушал Хелен, когда ты перебил её. → I {was listening} to Helen when you interrupted her."},{q:"Она читала, когда зазвонил телефон. → She {was reading} a book when the phone rang."},{q:"Мы ужинали, когда он пришёл. → We {were having} dinner when he came."},{q:"Я гулял, когда начался дождь. → I {was walking} when it started to rain."}]},
    {id:"pc-ex5",title:"Past Cont. 5 · ошибки",formula:"клик-текст",color:"#2fa36b",mode:"click",rule:"Отметь слова с ошибками.",items:[{q:"When Jim [looking|was looking] a job, Nick told him to ask Mr. Ryan. Nick said that Mr. Ryan [needing|needed] a good driver. But when Jim came to his office, Mr. Ryan said that they weren't [hire|hiring] at that time."},{q:"Jim asked Mr. Ryan if someone else needed a driver. Mr. Ryan said, \"You know, I [were|was] just thinking about Mr. Jason. You should ask him.\""},{q:"Jim thanked him and [coming|came] to Mr. Jason. 'Actually, Jim, I [looking|am looking] for a truck driver', he said."},{q:"\"No problem, I can drive anything. Here is my driving license.\""},{q:"While Mr. Jason [read|was reading] his CV and license, Jim said, \"I have ten years experience.\""},{q:"\"Okay, then.\""}]},
    {id:"pp-ex1",title:"Past Perfect 1 · форма",formula:"had + V₃",color:"#ff9f2e",rule:"<b>had + V₃</b> — «позапрошедшее» время.",items:[{q:"I (to forget) {had forgotten} your name."},{q:"We (to take) {had taken} a break."},{q:"She (to check) {had checked} my homework."},{q:"I (not to lose) {had not lost} a map."},{q:"He (not to build) {had not built} a house."},{q:"We (not to spend) {had not spent} our money."},{q:"(to translate) {Had} you {translated} the article?"},{q:"(to take) {Had} Steven {taken} a picture?"},{q:"What (to tell) {had} you {told} Mary?"}]},
    {id:"pp-ex2",title:"Past Perfect 2 · vs Simple",formula:"had+V₃ / V₂",color:"#ff9f2e",rule:"Past Perfect — действие ДО другого действия в прошлом.",items:[{q:"He (to give) {had given} you a chance you (not to use) {didn't use|did not use}."},{q:"Chloe (to be) {was} happy because she (to find) {had found} her ring."},{q:"He (not to find) {didn't find|did not find} the key that he (to lose) {had lost}."},{q:"After we (to fix) {had fixed} the equipment, something (to go) {went} wrong."},{q:"When I (to come) {came} to the hospital, Alex (to leave) {had} already {left}."},{q:"I (to feel) {felt} bad after I (to drink) {had drunk} a bottle of juice."},{q:"A robber (to escape) {had} already {escaped} when police (to arrive) {arrived}."}]},
    {id:"pp-ex3",title:"Past Perfect 3 · вопр/отриц",formula:"все формы",color:"#ff9f2e",rule:"Past Perfect в вопросах и отрицаниях.",items:[{q:"(to tell) {Had} you {told} Helen that you (to lose) {had lost} her dog?"},{q:"(to leave) {Had} your friend already {left} when you (to come in) {came in}?"},{q:"(to join) {Had} she {joined} the team after the captain (to ask) {had asked} her?"},{q:"After Lily (not to answer) {had not answered} the call, he (to go) {went} to her house."},{q:"My car (not to start) {didn't start|did not start} because I (not to check) {had not checked} the engine."},{q:"(to read) {Had} your boss {read} your plan before you (to order) {ordered} materials?"},{q:"(to give) {Had} Norman {given} you hints before you (to begin) {began} the puzzle?"}]},
    {id:"pp-ex4",title:"Past Perfect 4 · ошибки",formula:"клик-текст",color:"#ff9f2e",mode:"click",rule:"Отметь все слова с ошибками.",items:[{q:"Harry wanted to invite her to the ball, but Victor [has|had] already invited her."},{q:"When she [come|came] to the castle, her brother's wedding [is|had] already turned into battle."},{q:"Sarah had heard the same words that Kyle had told her years ago and understood that she was safe."},{q:"He explained who exactly on the train [committed|had committed] the crime."},{q:"She felt sad after she [reads|had read] his letter."}]},
    {id:"ppc-ex1",title:"Past Perf.Cont. 1 · утв",formula:"had been + V-ing",color:"#7a4de8",rule:"<b>had been + V-ing</b>. Без сокращений!",items:[{q:"I (to work) {had been working} for three hours before you called."},{q:"She (to study) {had been studying} all night before the exam."},{q:"We (to wait) {had been waiting} for a long time before the bus arrived."},{q:"He (to live) {had been living} there for five years before moving."},{q:"They (to talk) {had been talking} for hours before the meeting ended."},{q:"Anna (to prepare) {had been preparing} the report before the boss came."},{q:"Tom (to play) {had been playing} football before it started to rain."},{q:"We (to discuss) {had been discussing} the problem before we found a solution."},{q:"She (to work) {had been working} at that company for ten years before she quit."},{q:"I (to think) {had been thinking} about that idea before you mentioned it."}]},
    {id:"ppc-ex2",title:"Past Perf.Cont. 2 · отриц",formula:"had not been + V-ing",color:"#7a4de8",rule:"Отрицание: <b>had not been + V-ing</b>.",items:[{q:"I (not to sleep) {had not been sleeping} well before the trip."},{q:"She (not to feel) {had not been feeling} well before the meeting."},{q:"We (not to work) {had not been working} long before the break."},{q:"He (not to study) {had not been studying} enough before the test."},{q:"They (not to live) {had not been living} there long before they moved again."},{q:"Anna (not to use) {had not been using} the program before that day."},{q:"Tom (not to pay) {had not been paying} attention before the teacher spoke."},{q:"We (not to talk) {had not been talking} about this issue before yesterday."},{q:"She (not to practice) {had not been practicing} before the competition."},{q:"They (not to wait) {had not been waiting} long before the train arrived."}]},
    {id:"ppc-ex3",title:"Past Perf.Cont. 3 · вопр",formula:"Had+S+been+V-ing?",color:"#7a4de8",rule:"Вопрос: <b>Had + S + been + V-ing?</b>",items:[{q:"(to work) {Had} you {been working} long before he came?"},{q:"(to study) {Had} she {been studying} before the exam started?"},{q:"(to wait) {Had} they {been waiting} long before the bus arrived?"},{q:"(to live) {Had} he {been living} there long before moving?"},{q:"(to talk) {Had} you {been talking} before I entered the room?"},{q:"(to prepare) {Had} Anna {been preparing} before the presentation?"},{q:"(to play) {Had} Tom {been playing} before it got dark?"},{q:"(to discuss) {Had} we {been discussing} this topic before?"},{q:"(to work) {Had} she {been working} there long before she quit?"},{q:"(to travel) {Had} they {been traveling|been travelling} before they settled down?"}]},
    {id:"ppc-ex4",title:"Past Perf.Cont. 4 · микс",formula:"все формы",color:"#7a4de8",rule:"Смешанные формы Past Perfect Continuous.",items:[{q:"By the time I arrived, they (to wait) {had been waiting} for over an hour."},{q:"I (not to sleep) {had not been sleeping} well before the exam."},{q:"(to work) {Had} she {been working} long before she got promoted?"},{q:"We (to drive) {had been driving} for three hours before we stopped."},{q:"He (not to pay) {had not been paying} attention before the accident."},{q:"(to argue) {Had} they {been arguing} before you arrived?"},{q:"She (to practice) {had been practicing} piano before the concert."},{q:"I (not to think) {had not been thinking} about the consequences."},{q:"(to work) {Had} Tom {been working} there long before he quit?"},{q:"They (to build) {had been building} the house for months before it was finished."}]}
  ]
},
{
  title:"Занятие 3 · Future Tenses",
  topics:[
    {id:"fs-ex1",title:"Future Simple 1 · утв/отриц",formula:"will / won't + V₁",color:"#2b52dd",rule:"Утверждения: <b>will + V₁</b>. Отрицания: <b>won't + V₁</b>.",items:[{q:"I (not to change) {won't change|will not change} my opinion."},{q:"Alice (to show) {will show} you your new residence."},{q:"David (not to bother) {won't bother|will not bother} you."},{q:"She (to take care) {will take care} of your dog."},{q:"Alice and David (to be) {will be} at the meeting tomorrow."},{q:"They (to miss) {will miss} you."},{q:"I (to come back) {will come back}."},{q:"Someone (to pay) {will pay} for this!"},{q:"I think, you (not to be) {won't be|will not be} disappointed."}]},
    {id:"fs-ex2",title:"Future Simple 2 · вопросы",formula:"Will + S + V₁?",color:"#2b52dd",rule:"Вопрос: <b>Will + подлежащее + V₁?</b>",items:[{q:"{Will} you (to marry) {marry} me?"},{q:"{Will} your boss (to approve) {approve} it?"},{q:"{Will} she ever (to see) {see} her home again?"},{q:"{Will} Tina and her brother (to be) {be} at the party?"},{q:"What {will} Rita (to ask) {ask} me to do?"},{q:"Where {will} we (to live) {live}?"},{q:"How many books {will} he (to read) {read} this summer?"},{q:"How {will} I (to know) {know} it's the right place?"},{q:"How long {will} it (to take) {take} to get my parcel?"}]},
    {id:"fs-ex3",title:"Future Simple 3 · выбор",formula:"правильная форма",color:"#2b52dd",rule:"После will — только V₁ без частиц!",items:[{q:"Я стану футболистом. → I (to become) {will become|'ll become} a football player."},{q:"Она не придёт. → She (not to come) {won't come|will not come}."},{q:"Ты поможешь мне? → {Will} you (to help) {help} me?"},{q:"Мы не опоздаем. → We (not to be) {won't be|will not be} late."},{q:"Он купит новую машину. → He (to buy) {will buy|'ll buy} a new car."}]},
    {id:"fs-ex4",title:"Future Simple 4 · ошибки",formula:"клик-текст",color:"#2b52dd",mode:"click",rule:"Отметь все слова с ошибками. Всего <b>5 ошибок</b>.",items:[{q:"Alex will [goes|go] to college next year. He will [learns|learn] to drive and he will [gets|get] his license. He [don't|won't] fail the exam. His father will [buys|buy] him a car."}]},
    {id:"fc-ex1",title:"Future Cont. 1 · форма",formula:"will be + V-ing",color:"#e8524a",rule:"<b>will be + V-ing</b> — действие будет длиться в момент в будущем.",items:[{q:"Tomorrow at eight o'clock I (to work) {will be working} at the warehouse."},{q:"This time next Tuesday Andrew (to give) {will be giving} his first lesson."},{q:"They (to dance) {will be dancing} all night."},{q:"I (not to sleep) {will not be sleeping|won't be sleeping} at midnight."},{q:"(to walk) {Will} you {be walking} at nine o'clock?"},{q:"What (to do) {will} he {be doing} at this time tomorrow?"},{q:"The players (to practice) {will be practicing} on this field in an hour."}]},
    {id:"fc-ex2",title:"Future Cont. 2 · vs Simple",formula:"когда какое?",color:"#e8524a",rule:"Future Continuous — процесс в момент. Future Simple — факт.",items:[{q:"They (to do) {will be doing} the same thing when we come here again."},{q:"Robert (to explain) {will explain} you the rules."},{q:"Robert (to explain) {will be explaining} him the rules all day."},{q:"She (to send) {will send} me a parcel."},{q:"She (to send) {will be sending} a parcel at six o'clock. You (to meet) {will meet} her at the post office."}]},
    {id:"fc-ex3",title:"Future Cont. 3 · выбор",formula:"перевод",color:"#e8524a",rule:"В конкретный момент = Future Continuous.",items:[{q:"Завтра в девять мы будем ждать их у дерева. → Tomorrow at nine, we {will be waiting} for them by that tree."},{q:"Я буду спать в 11 вечера. → I {will be sleeping} at 11 p.m."},{q:"Она будет готовить, когда ты придёшь. → She {will be cooking} when you arrive."},{q:"Мы посмотрим фильм вечером. → We {will watch} a film in the evening."}]},
    {id:"fc-ex4",title:"Future Cont. 4 · текст",formula:"заполни диалог",color:"#e8524a",mode:"text",rule:"Заполни пробелы в диалоге.",items:[{q:"Your loyal men (to wait) {will be waiting} for you with a boat. They (to bring) {will bring} you to our allies. But what (to happen) {will happen} to the city? Our defence (to fall) {will fall} shortly. The enemy (to loot) {will be looting} the city all night. (to come) {Will} you {come} with me, sir Alfred? No, I (to stay) {will stay} here. I (to hold) {will hold} them off until you are safe. I (to forget) {will never forget} you."}]},
    {id:"fp-ex1",title:"Future Perfect 1 · форма",formula:"will have + V₃",color:"#ff9f2e",rule:"Действие завершится <b>К</b> моменту в будущем.",items:[{q:"By the time you finish school, you (to read) {will have read} a lot of books."},{q:"I (to finish) {will have finished} the letter by two o'clock."},{q:"(to visit) {Will} she {have visited} all the states by the time she leaves the USA?"},{q:"John and Kathy (to be) {will have been} together for 15 years next winter."},{q:"(to repair) {Will} you {have repaired} the radio by the time we need it?"}]},
    {id:"fp-ex2",title:"Future Perfect 2 · ошибки",formula:"клик-текст",color:"#ff9f2e",mode:"click",rule:"Отметь ошибки в Past Participle (V₃).",items:[{q:"By the time you arrive, I will have [clean|cleaned] the house. She will have [prepare|prepared] dinner by 7 p.m. They will have [leave|left] before we get there. He will have [write|written] the report by tomorrow. We will have [build|built] the shed by next week."}]},
    {id:"fp-ex3",title:"Future Perfect 3 · выбор",formula:"перевод",color:"#ff9f2e",rule:"Не всегда нужен Future Perfect!",items:[{q:"Я посмотрю все фильмы к твоему возвращению. → I {will have watched} all the movies by the time you come back."},{q:"Ты должен мне помочь. → You {will have to help} me."},{q:"Она закончит работу к пяти. → She {will have finished} work by five."},{q:"Я позвоню тебе завтра. → I {will call} you tomorrow."}]},
    {id:"fpc-ex1",title:"Fut. Perf. Cont. 1 · утв",formula:"will have been + V-ing",color:"#7a4de8",rule:"<b>will have been + V-ing</b>. Без сокращений!",items:[{q:"I (to work) {will have been working} here for five years by next month."},{q:"She (to study) {will have been studying} for three hours by 8 p.m."},{q:"We (to live) {will have been living} here for ten years in July."},{q:"They (to wait) {will have been waiting} for over an hour by the time you arrive."},{q:"He (to work) {will have been working} on this project for six months next week."},{q:"Anna (to prepare) {will have been preparing} for the exam for two weeks by tomorrow."},{q:"Tom (to drive) {will have been driving} for four hours by noon."},{q:"We (to build) {will have been building} this house for a year by the end of the year."},{q:"She (to teach) {will have been teaching} at this school for five years in September."},{q:"They (to rehearse) {will have been rehearsing} for weeks by the time the show starts."}]},
    {id:"fpc-ex2",title:"Fut. Perf. Cont. 2 · отриц",formula:"will not have been + V-ing",color:"#7a4de8",rule:"<b>will not have been + V-ing</b>. Без сокращений!",items:[{q:"I (not to work) {will not have been working} here for long by next month."},{q:"She (not to study) {will not have been studying} for very long by 6 p.m."},{q:"We (not to live) {will not have been living} here for many years in July."},{q:"They (not to wait) {will not have been waiting} long by the time you call."},{q:"He (not to work) {will not have been working} on this task for long next week."},{q:"Anna (not to prepare) {will not have been preparing} for very long by tomorrow."},{q:"Tom (not to drive) {will not have been driving} for many hours by noon."},{q:"We (not to build) {will not have been building} the house for long by the end of the month."},{q:"She (not to teach) {will not have been teaching} here for many years in September."},{q:"They (not to rehearse) {will not have been rehearsing} for long by the time the show begins."}]},
    {id:"fpc-ex3",title:"Fut. Perf. Cont. 3 · вопр",formula:"Will+S+have been+V-ing?",color:"#7a4de8",rule:"<b>Will + S + have been + V-ing?</b>",items:[{q:"(to work) {Will} you {have been working} here for five years by next month?"},{q:"(to study) {Will} she {have been studying} for three hours by 8 p.m.?"},{q:"(to wait) {Will} they {have been waiting} long by the time we arrive?"},{q:"(to work) {Will} he {have been working} on this project for six months next week?"},{q:"(to prepare) {Will} Anna {have been preparing} for two weeks by tomorrow?"},{q:"(to drive) {Will} Tom {have been driving} for four hours by noon?"},{q:"(to build) {Will} we {have been building} the house for a year by December?"},{q:"(to teach) {Will} she {have been teaching} here for five years in September?"},{q:"(to rehearse) {Will} they {have been rehearsing} for weeks by the time the show starts?"},{q:"(to live) {Will} you {have been living} here for ten years next year?"}]},
    {id:"fpc-ex4",title:"Fut. Perf. Cont. 4 · микс",formula:"все формы",color:"#7a4de8",rule:"Смешанные формы Future Perfect Continuous.",items:[{q:"By 2026, I (to work) {will have been working} here for ten years."},{q:"I (not to study) {will not have been studying} for long by 6 p.m."},{q:"(to live) {Will} she {have been living} here for five years by July?"},{q:"They (to travel) {will have been traveling|will have been travelling} for months by the time they return."},{q:"He (not to work) {will not have been working} here for long next week."},{q:"(to build) {Will} we {have been building} this house for a year by December?"},{q:"She (to teach) {will have been teaching} here for five years in September."},{q:"I (not to wait) {will not have been waiting} long by the time you arrive."},{q:"(to drive) {Will} Tom {have been driving} for four hours by noon?"},{q:"They (to rehearse) {will have been rehearsing} for weeks by the time the show begins."}]}
  ]
},
{
  title:"Занятие 4 · Conditionals",
  topics:[
    {id:"cond-0",title:"Zero Conditional 1 · форма",formula:"If + Present, Present",color:"#2fa36b",
      rule:"<b>Факты, законы природы, привычки</b>. В обеих частях — Present Simple. <b>If/When</b> взаимозаменяемы.",
      items:[
        {q:"If you (heat) {heat} ice, it (melt) {melts}."},
        {q:"If water (reach) {reaches} 100°C, it (boil) {boils}."},
        {q:"Plants (die) {die} if they (not get) {don't get|do not get} water."},
        {q:"If I (eat) {eat} too much, I (feel) {feel} sick."},
        {q:"If you (mix) {mix} red and blue, you (get) {get} purple."},
        {q:"Ice (float) {floats} if you (put) {put} it in water."},
        {q:"If the sun (shine) {shines}, the grass (grow) {grows}."},
        {q:"Metal (expand) {expands} if you (heat) {heat} it."},
        {q:"If you (press) {press} this button, the machine (start) {starts}."},
        {q:"Cats (purr) {purr} if they (be) {are} happy."}
      ]},
    {id:"cond-0-ex2",title:"Zero Conditional 2 · выбор",formula:"Present ↔ Present",color:"#2fa36b",
      rule:"Выбери правильную форму. Помни: в Zero Conditional обе части в Present Simple.",
      items:[
        {q:"Если идёт дождь, трава становится мокрой. → If it {rains}, the grass {gets} wet."},
        {q:"Если ты не спишь, ты устаёшь. → If you {don't sleep|do not sleep}, you {get} tired."},
        {q:"Дети плачут, когда они голодны. → Children {cry} when they {are} hungry."},
        {q:"Если нагревать масло, оно становится горячим. → If you {heat} oil, it {becomes} hot."},
        {q:"Змеи кусаются, если их напугать. → Snakes {bite} if you {scare} them."}
      ]},
    {id:"cond-1",title:"First Conditional 1 · форма",formula:"If + Present, will + V₁",color:"#2b52dd",
      rule:"<b>Реальное будущее</b>. В части <b>if</b> — Present Simple (даже про будущее!), в главной — <b>will + V₁</b>.",
      items:[
        {q:"If it (rain) {rains} tomorrow, I (stay) {will stay|'ll stay} at home."},
        {q:"She (call) {will call|'ll call} you if she (have) {has} time."},
        {q:"If you (not hurry) {don't hurry|do not hurry}, you (miss) {will miss|'ll miss} the bus."},
        {q:"{Will} you (help) me if I (ask) {ask} nicely?"},
        {q:"If he (study) {studies} hard, he (pass) {will pass|'ll pass} the exam."},
        {q:"We (go) {will go|'ll go} to the beach if the weather (be) {is} nice."},
        {q:"If you (see) {see} Anna, {tell} her I called."},
        {q:"They (not come) {won't come|will not come} if it (snow) {snows}."},
        {q:"If I (win) {win} the lottery, I (buy) {will buy|'ll buy} a house."},
        {q:"What {will} you (do) if it (rain) {rains}?"}
      ]},
    {id:"cond-1-ex2",title:"First Conditional 2 · вопросы",formula:"Will + S + V₁ if...?",color:"#2b52dd",
      rule:"Вопросы в First Conditional: <b>Will</b> в главной части, <b>Present</b> в if-части.",
      items:[
        {q:"{Will} you (be) {be} angry if I (tell) {tell} the truth?"},
        {q:"What {will} she (say) {say} if she (find) {finds} out?"},
        {q:"{Will} they (come) {come} to the party if we (invite) {invite} them?"},
        {q:"Where {will} you (go) {go} if it (rain) {rains}?"},
        {q:"{Will} he (help) {help} us if we (ask) {ask} him?"},
        {q:"What {will} (happen) if you (not study) {don't study|do not study}?"},
        {q:"{Will} she (marry) {marry} you if you (propose) {propose}?"},
        {q:"How {will} you (feel) {feel} if you (fail) {fail} the test?"}
      ]},
    {id:"cond-1-ex3",title:"First Conditional 3 · vs Zero",formula:"Present↔Present vs will+V₁",color:"#2b52dd",
      rule:"Zero — всегда правда (факт). First — конкретная ситуация в будущем.",
      items:[
        {q:"If you (heat) {heat} water to 100°C, it (boil) {boils}."},
        {q:"If you (heat) {heat} the soup, I (eat) {will eat|'ll eat} it."},
        {q:"If I (drink) {drink} coffee at night, I (not sleep) {don't sleep|do not sleep}."},
        {q:"If I (drink) {drink} coffee tonight, I (not sleep) {won't sleep|will not sleep}."},
        {q:"If babies (be) {are} hungry, they (cry) {cry}."},
        {q:"If the baby (cry) {cries}, I (pick) {will pick|'ll pick} her up."}
      ]},
    {id:"cond-1-ex4",title:"First Conditional 4 · ошибки",formula:"клик-текст",color:"#2b52dd",mode:"click",
      rule:"Отметь все ошибки в тексте про Машу. Всего <b>5 ошибок</b>.",
      items:[
        {q:"If Masha [will study|studies] hard, she [passes|will pass] the exam. If she [will pass|passes], her parents [will be|are] happy. If she [won't study|doesn't study], she [fails|will fail]. Her friend said: 'If you [will need|need] help, I [will help|help] you.'"}
      ]},
    {id:"cond-2",title:"Second Conditional 1 · форма",formula:"If + Past, would + V₁",color:"#e8524a",
      rule:"<b>Нереальное настоящее/будущее</b> — мечты, гипотезы. В if-части Past Simple, в главной <b>would + V₁</b>. После <b>if I</b> часто <b>were</b> (не was).",
      items:[
        {q:"If I (have) {had} more money, I (travel) {would travel|'d travel} the world."},
        {q:"She (be) {would be|'d be} happy if she (live) {lived} near the sea."},
        {q:"If I (be) {were} you, I (not do) {wouldn't do|would not do} that."},
        {q:"{Would} you (marry) me if I (ask) {asked}?"},
        {q:"If he (know) {knew} the answer, he (tell) {would tell|'d tell} us."},
        {q:"We (buy) {would buy|'d buy} a bigger house if we (win) {won} the lottery."},
        {q:"If I (can) {could} fly, I (visit) {would visit|'d visit} every country."},
        {q:"They (not be) {wouldn't be|would not be} so tired if they (sleep) {slept} more."},
        {q:"If I (be) {were} rich, I (help) {would help|'d help} poor people."},
        {q:"What {would} you (do) if you (see) {saw} a ghost?"}
      ]},
    {id:"cond-2-ex2",title:"Second Conditional 2 · выбор",formula:"нереальное настоящее",color:"#e8524a",
      rule:"Выбери правильную форму Second Conditional.",
      items:[
        {q:"Если бы я был президентом, я бы снизил налоги. → If I {were|was} president, I {would lower|'d lower} taxes."},
        {q:"Если бы у неё была машина, она бы ездила на работу. → If she {had} a car, she {would drive|'d drive} to work."},
        {q:"Что бы ты сделал, если бы нашёл миллион? → What {would} you {do} if you {found} a million dollars?"},
        {q:"Если бы он говорил по-испански, он бы жил в Мадриде. → If he {spoke} Spanish, he {would live|'d live} in Madrid."},
        {q:"Если бы мы жили в Париже, мы бы ели круассаны. → If we {lived} in Paris, we {would eat|'d eat} croissants."}
      ]},
    {id:"cond-2-ex3",title:"Second Conditional 3 · перевод",formula:"RU → EN",color:"#e8524a",
      rule:"Переведи на английский, используя Second Conditional.",
      items:[
        {q:"Если бы я знал, я бы сказал. → If I {knew}, I {would tell|'d tell} you."},
        {q:"Если бы она была здесь, мы бы повеселились. → If she {were|was} here, we {would have|'d have} fun."},
        {q:"Я бы купил остров, если бы был богат. → I {would buy|'d buy} an island if I {were|was} rich."},
        {q:"Если бы ты спросил, я бы помог. → If you {asked}, I {would help|'d help}."},
        {q:"Если бы они не опоздали, мы бы начали вовремя. → If they {weren't|were not|didn't be} late, we {would start|'d start} on time."}
      ]},
    {id:"cond-2-ex4",title:"Second Conditional 4 · ошибки",formula:"клик-текст",color:"#e8524a",mode:"click",
      rule:"Отметь ошибки в тексте. Всего <b>5 ошибок</b>.",
      items:[
        {q:"If I [will have|had] a million dollars, I [will buy|would buy] a yacht. If I [were|was] you, I [won't|wouldn't] quit my job. My friend says: 'If I [am|were] rich, I [will travel|would travel] every month.'"}
      ]},
    {id:"cond-3",title:"Third Conditional 1 · форма",formula:"If + Past Perfect, would have + V₃",color:"#ff9f2e",
      rule:"<b>Нереальное прошлое</b> — сожаления. В if-части <b>Past Perfect (had + V₃)</b>, в главной <b>would have + V₃</b>.",
      items:[
        {q:"If I (study) {had studied} harder, I (pass) {would have passed|'d have passed} the exam."},
        {q:"She (come) {would have come|'d have come} if she (know) {had known} about the party."},
        {q:"If they (leave) {had left} earlier, they (not miss) {wouldn't have missed|would not have missed} the train."},
        {q:"{Would} you (help) {have helped} him if he (ask) {had asked}?"},
        {q:"If I (see) {had seen} you, I (say) {would have said|'d have said} hello."},
        {q:"We (win) {would have won|'d have won} if we (practice) {had practiced} more."},
        {q:"If he (not drink) {hadn't drunk|had not drunk} so much, he (not crash) {wouldn't have crashed|would not have crashed} the car."},
        {q:"I (call) {would have called|'d have called} you if I (have) {had had} your number."},
        {q:"If she (listen) {had listened} to me, she (not lose) {wouldn't have lost|would not have lost} her job."},
        {q:"What {would} you (do) if you (be) {had been} there?"}
      ]},
    {id:"cond-3-ex2",title:"Third Conditional 2 · смешанные",formula:"все формы",color:"#ff9f2e",
      rule:"Утверждения, отрицания, вопросы в Third Conditional.",
      items:[
        {q:"If I (know) {had known}, I (tell) {would have told|'d have told} you."},
        {q:"She (not be) {wouldn't have been|would not have been} late if she (wake) {had woken} up earlier."},
        {q:"{Would} they (invite) {have invited} us if we (meet) {had met} them before?"},
        {q:"If we (not miss) {hadn't missed|had not missed} the bus, we (arrive) {would have arrived|'d have arrived} on time."},
        {q:"What {would} you (do) if you (lose) {had lost} your wallet?"},
        {q:"If he (take) {had taken} the job, he (move) {would have moved|'d have moved} to London."},
        {q:"They (marry) {would have married|'d have married} if their parents (agree) {had agreed}."},
        {q:"If you (tell) {had told} me, I (help) {would have helped|'d have helped}."}
      ]},
    {id:"cond-3-ex3",title:"Third Conditional 3 · перевод",formula:"RU → EN",color:"#ff9f2e",
      rule:"Переведи, используя Third Conditional (сожаления о прошлом).",
      items:[
        {q:"Если бы я знал, я бы пришёл. → If I {had known}, I {would have come|'d have come}."},
        {q:"Она бы не упала, если бы была осторожна. → She {wouldn't have fallen|would not have fallen} if she {had been} careful."},
        {q:"Если бы мы выиграли, мы бы праздновали. → If we {had won}, we {would have celebrated|'d have celebrated}."},
        {q:"Что бы ты сделал, если бы увидел это? → What {would} you {have done} if you {had seen} it?"},
        {q:"Если бы он не ушёл, мы бы поговорили. → If he {hadn't left|had not left}, we {would have talked|'d have talked}."}
      ]},
    {id:"cond-3-ex4",title:"Third Conditional 4 · ошибки",formula:"клик-текст",color:"#ff9f2e",mode:"click",
      rule:"Отметь ошибки. Всего <b>5 ошибок</b>.",
      items:[
        {q:"If I [had know|had known] about the meeting, I [will come|would have come]. She [would has|would have] helped if you [had asked|have asked]. If they [would have left|had left] earlier, they [won't have|wouldn't have] missed the flight. What [will|would] you [have done|did] if it [had happened|happened]?"}
      ]},
    {id:"cond-mix",title:"Mixed Conditionals · микс",formula:"все 4 типа",color:"#7a4de8",
      rule:"Смешай все кондишинали! Определи тип по контексту: факт=0, реальное будущее=1, нереальное настоящее=2, сожаление о прошлом=3.",
      items:[
        {q:"If you (freeze) {freeze} water, it (become) {becomes} solid."},
        {q:"If it (rain) {rains} tomorrow, we (cancel) {will cancel|'ll cancel} the picnic."},
        {q:"If I (be) {were|was} a bird, I (fly) {would fly|'d fly} to Africa."},
        {q:"If I (listen) {had listened}, I (not fail) {wouldn't have failed|would not have failed} the test."},
        {q:"If babies (be) {are} tired, they (cry) {cry}."},
        {q:"If you (call) {call} me, I (answer) {will answer|'ll answer}."},
        {q:"If I (speak) {spoke} Japanese, I (move) {would move|'d move} to Tokyo."},
        {q:"If she (not miss) {hadn't missed|had not missed} the train, she (be) {would have been|'d have been} on time."},
        {q:"If you (mix) {mix} yellow and blue, you (get) {get} green."},
        {q:"If he (not hurry) {doesn't hurry|does not hurry}, he (be) {will be|'ll be} late."}
      ]},
    {id:"cond-mix-2",title:"Mixed Conditionals 2 · смешанные типы",formula:"2↔3 (продвинутый)",color:"#7a4de8",
      rule:"<b>Mixed</b>: прошлое условие → настоящее результат (3→2) или настоящее условие → прошлое результат (2→3).",
      items:[
        {q:"Если бы я выучил китайский, я бы работал в Пекине. → If I {had learned} Chinese, I {would be working|'d be working} in Beijing now."},
        {q:"Если бы она была осторожнее, она бы не сломала вазу. → If she {were|was} more careful, she {wouldn't have broken|would not have broken} the vase."},
        {q:"Если бы я не опоздал на автобус, я бы сейчас был на работе. → If I {hadn't missed|had not missed} the bus, I {would be|'d be} at work now."},
        {q:"Если бы он говорил по-французски, он бы получил работу в Париже (тогда). → If he {spoke} French, he {would have got|would have gotten|'d have got} the job in Paris."},
        {q:"Если бы мы сэкономили больше денег, мы бы были в отпуске сейчас. → If we {had saved} more money, we {would be|'d be} on vacation now."}
      ]},
    {id:"kfc",title:"попиздим",formula:"разговорные темы",color:"#e0217a",mode:"kfc",
      rule:"хаваем ножки",
      items:[
        {q:"If you could travel anywhere in the world, where would you go and why? (Second Conditional)"},
        {q:"What will you do if the weather is nice this weekend? (First Conditional)"},
        {q:"If you had studied harder last year, what would you have changed? (Third Conditional)"},
        {q:"If you were the teacher for a day, what would you change? (Second Conditional)"}
      ]}
  ]
},
{
  title:"Занятие 5 · Advanced Confusing Words",
  topics:[
    {id:"cw-big-match",title:"ееееебанись",formula:"введи номер",color:"#e0217a",mode:"match",
      rule:"Сопоставь сложные слова с их определениями. Введи <b>номер</b> определения напротив каждого слова.",
      pairs:[
        {word:"lay",def:"to put something down (requires an object: lay the book on the table)"},
        {word:"lie",def:"to recline or be in a horizontal position (no object: lie down)"},
        {word:"rise",def:"to go up by itself (no object: the sun rises)"},
        {word:"raise",def:"to lift something up (requires an object: raise your hand)"},
        {word:"complement",def:"to complete or enhance something (the wine complements the meal)"},
        {word:"compliment",def:"to praise or say something nice about someone"},
        {word:"principal",def:"main, most important / head of a school"},
        {word:"principle",def:"a fundamental rule, belief, or moral standard"},
        {word:"stationary",def:"not moving, fixed in one place"},
        {word:"stationery",def:"writing materials (paper, envelopes, pens)"},
        {word:"assure",def:"to tell someone confidently that something is true (remove doubt)"},
        {word:"ensure",def:"to make certain that something will happen"},
        {word:"insure",def:"to protect financially with an insurance policy"},
        {word:"disinterested",def:"impartial, unbiased, having no personal stake"},
        {word:"uninterested",def:"bored, not interested in something"},
        {word:"imply",def:"to suggest something indirectly (the speaker implies)"},
        {word:"infer",def:"to deduce or conclude from evidence (the listener infers)"},
        {word:"farther",def:"physical distance (farther down the road)"},
        {word:"further",def:"additional, more (further information, further discussion)"},
        {word:"lose",def:"to no longer have something (lose your keys, lose a game)"},
        {word:"loose",def:"not tight, not firmly fixed (a loose button, loose clothing)"},
        {word:"precedent",def:"an earlier event used as an example or guide"},
        {word:"preceding",def:"coming before in time or order (the preceding chapter)"},
        {word:"eminent",def:"famous, respected, distinguished (an eminent scientist)"},
        {word:"imminent",def:"about to happen very soon (danger is imminent)"},
        {word:"persecute",def:"to harass or treat someone cruelly, especially for their beliefs"},
        {word:"prosecute",def:"to take legal action against someone in court"},
        {word:"prescribe",def:"to authorize medical treatment or recommend a rule"},
        {word:"proscribe",def:"to forbid, ban, or condemn something"},
        {word:"discreet",def:"careful, tactful, keeping secrets"},
        {word:"discrete",def:"separate, distinct, individual (discrete categories)"},
        {word:"elicit",def:"to draw out a response or information from someone"},
        {word:"illicit",def:"illegal or forbidden by law/custom"},
        {word:"appraise",def:"to assess the value or quality of something"},
        {word:"apprise",def:"to inform or notify someone about something"},
        {word:"censor",def:"to suppress or delete unacceptable parts of media"},
        {word:"censure",def:"to express strong official disapproval or criticism"},
        {word:"emigrate",def:"to leave one's own country to live elsewhere permanently"},
        {word:"immigrate",def:"to come into a foreign country to live there permanently"},
        {word:"historic",def:"famous or important in history (a historic event)"},
        {word:"historical",def:"related to the study of history (a historical novel)"},
        {word:"accept",def:"to receive or agree to something willingly"},
        {word:"except",def:"excluding, not including (everyone except John)"},
        {word:"allusion",def:"an indirect reference to something"},
        {word:"illusion",def:"a false perception or belief, something deceptive"}
      ]}
  ]
}
];