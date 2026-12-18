// Иллюстрации для расклада и открытки.
const CARDS = {
  architect: {name:'Архитектор', image:'cards/architect.webp'},
  fame: {name:'Слава', image:'cards/fame.webp'},
  deceit: {name:'Обман', image:'cards/deceit.webp'},
  boss: {name:'Начальство', image:'cards/boss.webp'},
  temptation: {name:'Искушение', image:'cards/temptation.webp'},
  secret: {name:'Тайное знание', image:'cards/secret.webp'},
  ai: {name:'ИИ', image:'cards/ai.webp'},
  nature: {name:'Природа', image:'cards/nature.webp'},
  gold: {name:'Золото', image:'cards/gold.webp'},
  portfolio: {name:'Портфолио', image:'cards/portfolio.webp'},
  bed: {name:'Кровать', image:'cards/bed.webp'},
  client: {name:'Заказчик', image:'cards/client.webp'},
  overtime: {name:'Переработки', image:'cards/overtime.webp'},
  undo: {name:'Ctrl Z', image:'cards/undo.webp'},
  team: {name:'Коллеги', image:'cards/team.webp'},
  optimization: {name:'Оптимизация', image:'cards/optimization.webp'},
  event: {name:'Событие', image:'cards/event.webp'},
  journey: {name:'Путешествие', image:'cards/journey.webp'},
  tower: {name:'Башня', image:'cards/tower.webp'},
  brick: {name:'Кирпич', image:'cards/brick.webp'},
  gamble: {name:'Азарт', image:'cards/gamble.webp'},
  circus: {name:'Цирк', image:'cards/circus.webp'},
  fog: {name:'Туман', image:'cards/fog.webp'},
  love: {name:'Любовь', image:'cards/love.webp'},
  gypsies: {name:'Цыгане', image:'cards/gypsies.webp'},
  abuse: {name:'Абьюз', image:'cards/abuse.webp'},
  discovery: {name:'Открытие', image:'cards/discovery.webp'},
  cuckoo: {name:'Кукуха', image:'cards/cuckoo.webp'},
  illusion: {name:'Иллюзия', image:'cards/illusion.webp'},
  contract: {name:'Договор', image:'cards/contract.webp'},
  free: {name:'Бесплатно', image:'cards/free.webp'},
  deadline: {name:'Дедлайн', image:'cards/deadline.webp'},
  infinity: {name:'Бесконечность', image:'cards/infinity.webp'},
  letter: {name:'Письмо', image:'cards/letter.webp'}
};

// Все записи участвуют в одном розыгрыше. Сохраняйте id при редактировании текста.
const PREDICTIONS = [
  {id:'main-001', cards:["architect","fame","deceit"],
   text:"одно новаторское бюро украдет у тебя проект, но ты ничего не докажешь."},
  {id:'main-002', cards:["boss","temptation","secret"],
   text:"твой начальник провинится и сделает для тебя все, что ты захочешь."},
  {id:'main-004', cards:["gold","temptation","portfolio"],
   text:"ты много заработаешь на чужих извращениях. Главное, не вставляй это в портфолио."},
  {id:'main-005', cards:["gold","bed","architect"],
   text:"ты переспишь с очень богатым человеком. Вероятнее всего, это будешь ты сам."},
  {id:'main-006', cards:["ai","client","secret"],
   text:"в твоей жизни появится заказчик, который не знает про ИИ. Не вздумай ему рассказать!"},
  {id:'main-007', cards:["ai","overtime","undo"],
   text:"ты наконец-то научишься генерировать в ИИ правдоподобные отговорки, почему не можешь работать в выходные."},
  {id:'main-008', cards:["team","optimization","ai"],
   text:"твоего любимого коллегу заменит ИИ. К счастью, он будет обучен на вашей переписке, и сплетничать станет в разы интереснее."},
  {id:'main-009', cards:["gold","gold","gold"],
   text:"тебя ждет золотой дождь... К сожалению, пока непонятно, в каком именно смысле."},
  {id:'main-010', cards:["event","gold","client"],
   text:"тебя ждет событие, которое разделит жизнь на «до» и «после». Наконец-то оплатят допник."},
  {id:'hike', cards:["journey","team","optimization"],
   text:"вы с командой отправитесь в поход, где потеряете того самого душного коллегу."},
  {id:'main-012', cards:["optimization","nature","gold"],
   text:"ты станешь фермером и будешь зарабатывать на кабачках больше, чем на архитектуре."},
  {id:'main-013', cards:["team","nature","secret"],
   text:"вы с коллегами уедете в деревню и откроете там бюро. Вскоре вас признают религиозной сектой."},
  {id:'main-014', cards:["tower","brick","undo"],
   text:"ты разберешь себя на детали и соберешь заново. Не факт, что станет лучше."},
  {id:'main-015', cards:["gold","optimization","boss"],
   text:"тебе выдадут премию веточкой. Зато без задержек, и ей можно будет тыкать в руководителя."},
  {id:'main-016', cards:["brick","temptation","gold"],
   text:"в твоем офисе откроют публичный дом. Наконец-то переработки начнут оплачивать!"},
  {id:'main-017', cards:["boss","gold","event"],
   text:"ты получишь зарплату за начальника, а начальник — за тебя. На следующий день он уволится."},
  {id:'main-018', cards:["gamble","gold","boss"],
   text:"твой руководитель проиграет вашу команду в казино. Но ты от этого только выиграешь."},
  {id:'main-019', cards:["team","fame","event"],
   text:"вашу переписку с коллегой украдёт Netflix и снимет по ней реалити-шоу с Кардашьянами."},
  {id:'main-020', cards:["architect","circus","overtime"],
   text:"ты станешь клоуном и научишься жонглировать семью проектами одновременно."},
  {id:'main-021', cards:["boss","journey","fog"],
   text:"твое начальство уйдет за хлебом и найдет себе другую архитектурную семью."},
  {id:'main-022', cards:["journey","fame","portfolio"],
   text:"на пересадке в Стамбуле ты встретишь Бьярке Ингельса и зачем-то покажешь ему своё портфолио. Ну зачем."},
  {id:'main-023', cards:["team","love","bed"],
   text:"ты встретишь коллегу, который чисто работает в общей модели. Родишь ему четыре компонента."},
  {id:'main-025', cards:["boss","brick","journey"],
   text:"Госдума заблокирует все зарубежные референсы, придется собирать презентации из Армении."},
  {id:'main-026', cards:["tower","journey","fog"],
   text:"ты будешь летать в облаках. Почти как ЖК «Файв»."},
  {id:'main-027', cards:["architect","fame","tower"],
   text:"ты станешь главным архитектором Москвы и соединишь все ЖК скай-мостами."},
  {id:'main-028', cards:["architect","fame","temptation"],
   text:"ты выиграешь премию «Архитектурная грязнулька года»."},
  {id:'main-029', cards:["gold","secret","gypsies"],
   text:"ты выпустишь авторский курс «Как смотреть рилсы на работе и зарабатывать»."},
  {id:'main-030', cards:["brick","event","fame"],
   text:"ты спроектируешь настолько удачную площадь, что на ней даже разрешат один маленький митинг."},
  {id:'main-031', cards:["team","fog","event"],
   text:"ты наконец-то почистишь папку на сервере и найдешь пропавшего стажера."},
  {id:'main-032', cards:["fame","architect","secret"],
   text:"ты узнаешь, что Петр Монич работает проктологом. Вот откуда у него эти инсайды."},
  {id:'main-033', cards:["secret","bed","fame"],
   text:"окажется, что ты лунатишь по ночам и тайно ведешь анонимный тг канал про архитектуру."},
  {id:'main-034', cards:["fame","architect","abuse"],
   text:"Архитектурные излишества снимут видеоролик по местам твоих детских травм."},
  {id:'main-035', cards:["secret","optimization","portfolio"],
   text:"ты получишь полезную суперспособность — сжимать все вокруг в pdf файл. Абсолютно все."},
  {id:'main-036', cards:["temptation","portfolio","boss"],
   text:"ты случайно отправишь на согласование свои нюдсы вместе с АГР. Введут новые требования к ракурсам."},
  {id:'main-037', cards:["discovery","secret","architect"],
   text:"все узнают твою страшную тайну, ты на каждом новом проекте гуглишь, сколько м² в 1 га."},
  {id:'main-038', cards:["overtime","optimization","temptation"],
   text:"ты наконец-то найдешь баланс между переработками и просмотром рилс."},
  {id:'main-039', cards:["tower","temptation","fame"],
   text:"Pornhub вручит премию \"Открытие года\" небоскрёбу ONE."},
  {id:'main-040', cards:["architect","gold","fame"],
   text:"ты, как ЖК «Бадаевский», встанешь на ноги и обзаведешься совершенно неадекватной самооценкой."},
  {id:'main-041', cards:["brick","circus","cuckoo"],
   text:"для проектирования в стиле эмотек потребуется заключение психиатра."},
  {id:'main-042', cards:["fame","team","illusion"],
   text:"одно российское бюро самостоятельно присудит себе Притцкеровскую премию. За новаторство."},
  {id:'main-043', cards:["secret","optimization","circus"],
   text:"ты узнаешь, каково быть архитектором будущего. В настоящем работы не будет."},
  {id:'main-044', cards:["journey","circus","bed"],
   text:"пойдешь на АРХ Москву за вдохновением, а подцепишь герпес."},
  {id:'main-045', cards:["temptation","brick","boss"],
   text:"твои извращенные фантазии будут так же легко одобрять, как экспертиза одобрила Лахту 2."},
  {id:'main-046', cards:["discovery","secret","undo"],
   text:"ты установишь первый контакт с внеземной цивилизацией. Как обычно, не туда отправишь ссылку на созвон."},
  {id:'main-047', cards:["cuckoo","team","bed"],
   text:"твоим сонным параличом станет коллега, который вечно ноет, что у него виснет модель."},
  {id:'main-048', cards:["client","temptation","contract"],
   text:"ты заключишь договор с дьяволом, условия окажутся выгоднее, чем с девелопером."},
  {id:'main-049', cards:["architect","contract","illusion"],
   text:"ты попадешь в параллельную вселенную, где архитекторы сначала подписывают договор, а потом начинают проектировать. Что за дикость."},
  {id:'main-050', cards:["temptation","fame","optimization"],
   text:"производители секс-игрушек заменят архитекторов и начнут выигрывать конкурсы на новые ЖК."},
  {id:'main-051', cards:["cuckoo","optimization","cuckoo"],
   text:"ты избавишься от перфекционизма и полностью откроешься для нового психического заболевания."},
  {id:'main-052', cards:["cuckoo","bed","gypsies"],
   text:"твоим сонным параличом станет спикер с урбан-форума, который никак не может переключить слайд."},
  {id:'main-053', cards:["client","nature","free"],
   text:"напуганные кризисом заказчики спрячутся в норы. Придется выманивать бесплатными концепциями."},
  {id:'main-054', cards:["client","love","optimization"],
   text:"ты встретишь заказчика, которого трудно найти, легко потерять и невозможно заставить подписать акт."},
  {id:'main-055', cards:["client","fog","love"],
   text:"твой постоянный заказчик перестанет отвечать. Ты начнешь перечитывать старые правки и вспоминать, как вам было хорошо вместе."},
  {id:'main-056', cards:["client","illusion","love"],
   text:"твой бывший заказчик выложит сторис с другими архитекторами, а ночью напишет, что хочет вернуться к тебе и завести маленький проект."},
  {id:'main-057', cards:["client","nature","optimization"],
   text:"при виде акта выполненных работ заказчики будут отбрасывать юрлицо, как ящерицы хвост."},
  {id:'main-058', cards:["ai","bed","overtime"],
   text:"ты успешно интегрируешь ИИ во все рабочие процессы, а в ночь перед сдачей будешь все переделывать."},
  {id:'main-059', cards:["ai","architect","overtime"],
   text:"ИИ будет составлять ТЗ, ИИ будет делать проекты, а ты — выгорать и просить отпуск."},
  {id:'main-060', cards:["deadline","architect","optimization"],
   text:"дедлайн по твоему проекту совпадет с первым рабочим днем в другом бюро. Совершенно случайно."},
  {id:'main-061', cards:["portfolio","architect","infinity"],
   text:"можно бесконечно смотреть на огонь, воду и как ты пытаешься доделать портфолио."},
  {id:'main-063', cards:["fog","deadline","fog"],
   text:"звезды не верят, что случится что-то хорошее, но верят, что закончится плохое."},
  {id:'main-064', cards:["love","contract","gold"],
   text:"у тебя завяжутся отношения с новым проектом. Опять запорхают бабочки в животе и появятся деньги на жилье."},
  {id:'main-065', cards:["client","abuse","overtime"],
   text:"твой заказчик пришлет тебе правки со словами: «ты, правда, очень хороший архитектор, но дело не в тебе, дело во мне»."},
  {id:'main-066', cards:["boss","cuckoo","abuse"],
   text:"твой руководитель начнет ходить к психологу и будет еще убедительнее доказывать, почему ты во всем виноват."},
  {id:'main-067', cards:["abuse","contract","abuse"],
   text:"ты выйдешь из токсичных отношений с заказчиком и сразу попадешь в такие же, но с более высоким бюджетом."},
  {id:'main-068', cards:["ai","client","ai"],
   text:"ты будешь обсуждать с ИИ, какой красивый проект ты сделал, пока твой заказчик обсуждает с ИИ, какой ужасный проект он получил."},
  {id:'main-069', cards:["boss","deadline","event"],
   text:"твой руководитель наконец-то откроет файл, который был срочно ему нужен полгода назад."},
  {id:'main-070', cards:["free","nature","client"],
   text:"от тебя будет пахнуть бесплатными проектами. Это привлечет пару медведей и одного заказчика."},
  {id:'main-072', cards:["optimization","gold","illusion"],
   text:"архитекторам запретят жаловаться на отсутствие проектов, чтобы не дискредитировать рост экономики."},
  {id:'main-073', cards:["temptation","gold","fame"],
   text:"на созвоне ты забудешь выключить камеру и так начнется твоя карьера вебкам модели."},
  {id:'main-074', cards:["ai","gypsies","gold"],
   text:"ты начнешь зарабатывать на курсах по «внедрению ИИ в рабочие процессы», так и не понимая, что делает ИИ."},
  {id:'extra-001', cards:["overtime","bed","gold"],
   text:"ты узнаешь, сколько стоишь за ночь. Твои переработки наконец-то начнут оплачивать!"},
  {id:'extra-003', cards:["deadline","client","brick"],
   text:"заказчик внесет правки в последний момент, за это ты ударишь его кирпичом."},
  {id:'extra-004', cards:["architect","overtime","nature"],
   text:"твое профессиональное выгорание перерастет в природный катаклизм, из-за чего отключат интернет и закроют аэропорты."},
  {id:'extra-005', cards:["team","ai","undo"],
   text:"твоя коллега случайно загрузит вашу переписку в Chat GPT и остановит развитие искусственного интеллекта на пять лет."},
  {id:'extra-011', cards:["client","temptation","team"],
   text:"ты уведешь чужого заказчика и разрушишь чью-то архитектурную семью."},
  {id:'extra-012', cards:["tower","gold","love"],
   text:"ты встретишь свою любовь в лапомойке элитного ЖК. Оба будете мыть там ноги."},
  {id:'extra-014', cards:["ai","architect","boss"],
   text:"выяснится, что главным архитектором Москвы все это время был ИИ, free-версия."},
  {id:'extra-016', cards:["gypsies","fame","gold"],
   text:"одно российское бюро запустит однодневный курс по скромной скромности. За скромные 190 тыс. рублей."},
  {id:'extra-017', cards:["tower","circus","abuse"],
   text:"у ЖК «Бадаевский» помимо ножек, отрастут ручки и начнут щипать прохожих."},
  {id:'extra-020', cards:["tower","brick","architect"],
   text:"ты демонтируешь свои ржавые принципы. Но это будет последнее, что представляло в тебе хоть какую-то ценность."},
  {id:'extra-022', cards:["temptation","boss","tower"],
   text:"владелец сети секс-шопов станет главным архитектором Москвы и достойно продолжит дело предшественников."},
  {id:'oracle-082', cards:["free","architect","brick"],
   text:"одно российское бюро запустит бесплатную образовательную программу для стажеров. Научат штукатурить стены в новостройках."},
  {id:'oracle-083', cards:["discovery","team","abuse"],
   text:"у тебя в команде появится скандальная коллега, из-за которой офис признают дог-френдли."},
  {id:'oracle-084', cards:["boss","deceit","team"],
   text:"ты так и будешь молча смотреть, как начальство заманивает \"очень интересными проектами\" малолетних архитекторов."},
  {id:'oracle-085', cards:["boss","event","cuckoo"],
   text:"твой работодатель наконец-то расширит пакет ДМС. В нём появится нарколог!"}
];

function oracle(entries, storage) {
  const key='yama.architect.history.v1';
  const ids=new Set(entries.map(p=>p.id));
  const texts=new Set(entries.map(p=>p.text.trim().replace(/\s+/g,' ').toLowerCase()));
  if(!entries.length||ids.size!==entries.length||texts.size!==entries.length||
    entries.some(p=>!p.id||!p.text.trim()||p.cards.length!==3||p.cards.some(k=>!Object.hasOwn(CARDS,k))))
    throw new Error('Проверьте id, уникальность текстов и названия карт в predictions.js');
  let memory=[],local=!!storage;
  function history(){
    if(local)try{
      const data=JSON.parse(storage.getItem(key)||'[]');
      memory=Array.isArray(data)?[...new Set(data.filter(id=>ids.has(id)))]:[];
    }catch(e){if(e.name==='SyntaxError')memory=[];else local=false}
    return memory;
  }
  function round(){
    const seen=new Set(history()),restart=seen.size===ids.size;
    const last=memory.at(-1);
    if(restart)seen.clear();
    let pool=entries.filter(p=>!seen.has(p.id));
    if(restart&&pool.length>1)pool=pool.filter(p=>p.id!==last);
    // Результат выбирается один раз, до первого касания колоды.
    const result=pool[Math.floor(Math.random()*pool.length)];
    let depth=0;
    return {
      cards:result.cards,
      choose(){
        if(depth>=3)throw new RangeError('Три карты уже выбраны');
        return result.cards[depth++];
      },
      finish(){
        if(depth!==3)throw new Error('Сначала откройте три карты');
        depth++;
        const previous=history();
        const completed=new Set(previous.length===ids.size?[]:previous);
        completed.add(result.id);
        memory=[...completed];
        if(local)try{storage.setItem(key,JSON.stringify(memory))}catch{local=false}
        return result;
      }
    };
  }
  return {round};
}
