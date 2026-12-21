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
  {"id":"main-002","cards":["boss","temptation","secret"],"category":"normal","text":"твой начальник провинится и сделает для тебя все, что ты захочешь."},
  {"id":"main-004","cards":["gold","temptation","portfolio"],"category":"normal","text":"ты много заработаешь на чужих извращениях. Главное, не вставляй это в портфолио."},
  {"id":"main-005","cards":["gold","bed","architect"],"category":"A","text":"ты переспишь с очень богатым человеком. Вероятнее всего, это будешь ты сам."},
  {"id":"main-006","cards":["ai","client","secret"],"category":"A","text":"в твоей жизни появится заказчик, который не знает про ИИ. Не вздумай ему рассказать!"},
  {"id":"main-007","cards":["ai","overtime","undo"],"category":"normal","text":"ты наконец-то научишься генерировать в ИИ правдоподобные отговорки, почему не можешь работать в выходные."},
  {"id":"main-008","cards":["team","optimization","ai"],"category":"normal","text":"твоего любимого коллегу заменит ИИ. К счастью, он будет обучен на вашей переписке, и сплетничать станет в разы интереснее."},
  {"id":"main-009","cards":["gold","gold","gold"],"category":"normal","text":"тебя ждет золотой дождь... К сожалению, пока непонятно, в каком именно смысле."},
  {"id":"main-010","cards":["event","gold","client"],"category":"normal","text":"тебя ждет событие, которое разделит жизнь на «до» и «после». Наконец-то оплатят допник."},
  {"id":"hike","cards":["journey","team","optimization"],"category":"A","text":"вы с командой отправитесь в поход, где потеряете того самого душного коллегу."},
  {"id":"main-012","cards":["optimization","nature","gold"],"category":"A","text":"ты станешь фермером и будешь зарабатывать на кабачках больше, чем на архитектуре."},
  {"id":"main-014","cards":["tower","brick","undo"],"category":"A","text":"ты разберешь себя на детали и соберешь заново. Не факт, что станет лучше."},
  {"id":"main-015","cards":["gold","optimization","boss"],"category":"A","text":"тебе выдадут премию веточкой. Зато без задержек, и ей можно будет тыкать в руководителя."},
  {"id":"main-018","cards":["gamble","gold","boss"],"category":"A","text":"твой руководитель проиграет вашу команду в казино. Но ты от этого только выиграешь."},
  {"id":"main-019","cards":["team","fame","event"],"category":"normal","text":"вашу переписку с коллегой украдёт Netflix и снимет по ней реалити-шоу с Кардашьянами."},
  {"id":"main-020","cards":["architect","circus","overtime"],"category":"A","text":"ты станешь клоуном и научишься жонглировать семью проектами одновременно."},
  {"id":"main-021","cards":["boss","journey","fog"],"category":"A","text":"твое начальство уйдет за хлебом и найдет себе другую архитектурную семью."},
  {"id":"main-022","cards":["journey","fame","portfolio"],"category":"normal","text":"на пересадке в Стамбуле ты встретишь Бьярке Ингельса и зачем-то покажешь ему своё портфолио. Ну зачем."},
  {"id":"main-023","cards":["team","love","bed"],"category":"normal","text":"ты встретишь коллегу, который чисто работает в общей модели. Родишь ему четыре компонента."},
  {"id":"main-025","cards":["boss","brick","journey"],"category":"A","text":"Госдума заблокирует все зарубежные референсы, придется собирать презентации из Армении."},
  {"id":"main-026","cards":["tower","journey","fog"],"category":"normal","text":"ты будешь летать в облаках. Почти как ЖК «Файв»."},
  {"id":"main-027","cards":["architect","fame","tower"],"category":"A","text":"ты станешь главным архитектором Москвы и соединишь все ЖК скай-мостами."},
  {"id":"main-028","cards":["architect","fame","temptation"],"category":"A","text":"ты выиграешь премию «Архитектурная грязнулька года»."},
  {"id":"main-029","cards":["gold","secret","gypsies"],"category":"A","text":"ты выпустишь авторский курс «Как смотреть рилсы на работе и зарабатывать»."},
  {"id":"main-030","cards":["brick","event","fame"],"category":"A","text":"ты спроектируешь настолько удачную площадь, что на ней даже разрешат один маленький митинг."},
  {"id":"main-031","cards":["team","fog","event"],"category":"A","text":"ты наконец-то почистишь папку на сервере и найдешь пропавшего стажера."},
  {"id":"main-033","cards":["secret","bed","fame"],"category":"A","text":"окажется, что ты лунатишь по ночам и тайно ведешь анонимный тг канал про архитектуру."},
  {"id":"main-034","cards":["fame","architect","abuse"],"category":"A","text":"Архитектурные излишества снимут видеоролик по местам твоих детских травм."},
  {"id":"main-035","cards":["secret","optimization","portfolio"],"category":"A","text":"ты получишь полезную суперспособность — сжимать все вокруг в pdf файл. Абсолютно все."},
  {"id":"main-036","cards":["temptation","portfolio","boss"],"category":"cringe","text":"ты случайно отправишь на согласование свои нюдсы вместе с АГР. Введут новые требования к ракурсам."},
  {"id":"main-037","cards":["discovery","secret","architect"],"category":"A","text":"все узнают твою страшную тайну, ты на каждом новом проекте гуглишь, сколько м² в 1 га."},
  {"id":"main-038","cards":["overtime","optimization","temptation"],"category":"A","text":"ты наконец-то найдешь баланс между переработками и просмотром рилс."},
  {"id":"main-040","cards":["architect","gold","fame"],"category":"A","text":"ты, как ЖК «Бадаевский», встанешь на ноги и обзаведешься совершенно неадекватной самооценкой."},
  {"id":"main-041","cards":["brick","circus","cuckoo"],"category":"A","text":"для проектирования в стиле эмотек потребуется заключение психиатра."},
  {"id":"main-042","cards":["fame","team","illusion"],"category":"A","text":"одно российское бюро самостоятельно присудит себе Притцкеровскую премию. За новаторство."},
  {"id":"main-044","cards":["journey","circus","bed"],"category":"A","text":"пойдешь на АРХ Москву за вдохновением, а подцепишь герпес."},
  {"id":"main-045","cards":["temptation","brick","boss"],"category":"normal","text":"твои извращенные фантазии будут так же легко одобрять, как экспертиза одобрила Лахту 2."},
  {"id":"main-046","cards":["discovery","secret","undo"],"category":"A","text":"ты установишь первый контакт с внеземной цивилизацией. Как обычно, не туда отправишь ссылку на созвон."},
  {"id":"main-047","cards":["cuckoo","team","bed"],"category":"A","text":"твоим сонным параличом станет коллега, который вечно ноет, что у него виснет модель."},
  {"id":"main-048","cards":["client","temptation","contract"],"category":"A","text":"ты заключишь договор с дьяволом, условия окажутся выгоднее, чем с девелопером."},
  {"id":"main-049","cards":["architect","contract","illusion"],"category":"A","text":"ты попадешь в параллельную вселенную, где архитекторы сначала подписывают договор, а потом начинают проектировать. Что за дикость."},
  {"id":"main-050","cards":["temptation","fame","optimization"],"category":"cringe","text":"производители секс-игрушек заменят архитекторов и начнут выигрывать конкурсы на новые ЖК."},
  {"id":"main-051","cards":["cuckoo","optimization","cuckoo"],"category":"A","text":"ты избавишься от перфекционизма и полностью откроешься для нового психического заболевания."},
  {"id":"main-052","cards":["cuckoo","bed","gypsies"],"category":"A","text":"твоим сонным параличом станет спикер с урбан-форума, который никак не может переключить слайд."},
  {"id":"main-053","cards":["client","nature","free"],"category":"normal","text":"напуганные кризисом заказчики спрячутся в норы. Придется выманивать бесплатными концепциями."},
  {"id":"main-054","cards":["client","love","optimization"],"category":"A","text":"ты встретишь заказчика, которого трудно найти, легко потерять и невозможно заставить подписать акт."},
  {"id":"main-055","cards":["client","fog","love"],"category":"A","text":"твой постоянный заказчик перестанет отвечать. Ты начнешь перечитывать старые правки и вспоминать, как вам было хорошо вместе."},
  {"id":"main-056","cards":["client","illusion","love"],"category":"A","text":"твой бывший заказчик выложит сторис с другими архитекторами, а ночью напишет, что хочет вернуться к тебе и завести маленький проект."},
  {"id":"main-057","cards":["client","nature","optimization"],"category":"A","text":"при виде акта выполненных работ заказчики будут отбрасывать юрлицо, как ящерицы хвост."},
  {"id":"main-058","cards":["ai","bed","overtime"],"category":"normal","text":"ты успешно интегрируешь ИИ во все рабочие процессы, а в ночь перед сдачей будешь все переделывать."},
  {"id":"main-059","cards":["ai","architect","overtime"],"category":"A","text":"ИИ будет составлять ТЗ, ИИ будет делать проекты, а ты — выгорать и просить отпуск."},
  {"id":"main-060","cards":["deadline","architect","optimization"],"category":"normal","text":"дедлайн по твоему проекту совпадет с первым рабочим днем в другом бюро. Совершенно случайно."},
  {"id":"main-061","cards":["portfolio","architect","infinity"],"category":"normal","text":"можно бесконечно смотреть на огонь, воду и как ты пытаешься доделать портфолио."},
  {"id":"main-063","cards":["fog","deadline","fog"],"category":"A","text":"звезды не верят, что случится что-то хорошее, но верят, что закончится плохое. "},
  {"id":"main-064","cards":["love","contract","gold"],"category":"normal","text":"у тебя завяжутся отношения с новым проектом. Опять запорхают бабочки в животе и появятся деньги на жилье."},
  {"id":"main-065","cards":["client","abuse","overtime"],"category":"A","text":"твой заказчик пришлет тебе правки со словами: «ты, правда, очень хороший архитектор, но дело не в тебе, дело во мне». "},
  {"id":"main-066","cards":["boss","cuckoo","abuse"],"category":"A","text":"твой руководитель начнет ходить к психологу и будет еще убедительнее доказывать, почему ты во всем виноват."},
  {"id":"main-067","cards":["abuse","contract","abuse"],"category":"A","text":"ты выйдешь из токсичных отношений с заказчиком и сразу попадешь в такие же, но с более высоким бюджетом."},
  {"id":"main-068","cards":["ai","client","ai"],"category":"A","text":"ты будешь обсуждать с ИИ, какой красивый проект ты сделал, пока твой заказчик обсуждает с ИИ, какой ужасный проект он получил."},
  {"id":"main-069","cards":["boss","deadline","event"],"category":"A","text":"твой руководитель наконец-то откроет файл, который был срочно ему нужен полгода назад."},
  {"id":"main-070","cards":["free","nature","client"],"category":"A","text":"от тебя будет пахнуть бесплатными проектами. Это привлечет пару медведей и одного заказчика. "},
  {"id":"main-072","cards":["optimization","gold","illusion"],"category":"A","text":"архитекторам запретят жаловаться на отсутствие проектов, чтобы не дискредитировать рост экономики. "},
  {"id":"main-073","cards":["temptation","gold","fame"],"category":"cringe","text":"на созвоне ты забудешь выключить камеру и так начнется твоя карьера вебкам модели. "},
  {"id":"main-074","cards":["ai","gypsies","gold"],"category":"A","text":"ты начнешь зарабатывать на курсах по «внедрению ИИ в рабочие процессы», так и не понимая, что делает ИИ. "},
  {"id":"extra-001","cards":["overtime","bed","gold"],"category":"normal","text":"ты узнаешь, сколько стоишь за ночь. Твои переработки наконец-то начнут оплачивать!"},
  {"id":"extra-003","cards":["deadline","client","brick"],"category":"A","text":"заказчик внесет правки в последний момент, за это ты ударишь его кирпичом."},
  {"id":"extra-004","cards":["architect","overtime","nature"],"category":"normal","text":"твое профессиональное выгорание перерастет в природный катаклизм, из-за чего отключат интернет и закроют аэропорты."},
  {"id":"extra-005","cards":["team","ai","undo"],"category":"A","text":"твоя коллега случайно загрузит вашу переписку в Chat GPT и остановит развитие искусственного интеллекта на пять лет. "},
  {"id":"extra-011","cards":["client","temptation","team"],"category":"normal","text":"ты уведешь чужого заказчика и разрушишь чью-то архитектурную семью. "},
  {"id":"extra-012","cards":["tower","gold","love"],"category":"A","text":"ты встретишь свою любовь в лапомойке элитного ЖК. Оба будете мыть там ноги."},
  {"id":"extra-014","cards":["ai","architect","boss"],"category":"normal","text":"выяснится, что главным архитектором Москвы все это время был ИИ, free-версия."},
  {"id":"extra-016","cards":["gypsies","fame","gold"],"category":"A","text":"одно российское бюро запустит однодневный курс по скромной скромности. За скромные 190 тыс. рублей."},
  {"id":"extra-017","cards":["tower","circus","abuse"],"category":"cringe","text":"у ЖК «Бадаевский» помимо ножек, отрастут ручки и начнут щипать прохожих."},
  {"id":"extra-020","cards":["tower","brick","architect"],"category":"A","text":"ты демонтируешь свои ржавые принципы. Но это будет последнее, что представляло в тебе хоть какую-то ценность. "},
  {"id":"extra-022","cards":["temptation","boss","tower"],"category":"cringe","text":"владелец сети секс-шопов станет главным архитектором Москвы и достойно продолжит дело предшественников."},
  {"id":"oracle-082","cards":["free","architect","brick"],"category":"normal","text":"Мегабудка запустит бесплатную образовательную программу для стажеров. Научат штукатурить стены в новостройках. "},
  {"id":"oracle-083","cards":["discovery","team","abuse"],"category":"A","text":"у тебя в команде появится скандальная коллега, из-за которой офис признают дог-френдли. "},
  {"id":"oracle-084","cards":["boss","deceit","team"],"category":"A","text":"ты так и будешь молча смотреть, как начальство заманивает \"очень интересными проектами\" малолетних архитекторов. "},
  {"id":"oracle-085","cards":["boss","event","cuckoo"],"category":"A","text":"твой работодатель наконец-то расширит пакет ДМС. В нём появится нарколог! "},
  {"id":"batch1-1","cards":["secret","deadline","undo"],"category":"A","batch":1,"text":"ты откроешь тайну - оказывается, никто не умрет, если отправить альбом на день позже..."},
  {"id":"batch1-2","cards":["nature","team","secret"],"category":"A","batch":1,"text":"к тебе офис наймут служебную собаку, чтобы по запаху найти твои потерянные линки."},
  {"id":"batch1-3","cards":["team","optimization","secret"],"category":"A","batch":1,"text":"твой коллега уйдёт из архитектуры в монастырь, не сохранив линки на сервер. Бог простит, ты - нет."},
  {"id":"batch1-4","cards":["temptation","undo","overtime"],"category":"normal","batch":1,"text":"ты научишься противостоять любым искушениям, кроме желания еще немного поправить проект перед сдачей."},
  {"id":"batch1-5","cards":["architect","illusion","ai"],"category":"A","batch":1,"text":"твои галлюцинации начнут совпадать с галлюцинациями ИИ."},
  {"id":"batch1-6","cards":["team","abuse","journey"],"category":"A","batch":1,"text":"коллега, который орет на весь офис, наконец-то отправится на удаленку. Но его все равно будет слышно."},
  {"id":"batch1-7","cards":["tower","brick","gold"],"category":"A","batch":1,"text":"в премиальных ЖК Москвы появятся помещения для мытья денег."},
  {"id":"batch1-8","cards":["boss","letter","optimization"],"category":"A","batch":1,"text":"Госдума введет налог на отправку буклетов тяжелее 50 мб."},
  {"id":"batch1-9","cards":["team","gold","fame"],"category":"A","batch":1,"text":"тг канал мегабудки выиграет золото на чемпионате по снобизму."},
  {"id":"batch1-10","cards":["boss","contract","circus"],"category":"A","batch":1,"text":"в России ограничат количество улыбающихся людей на визуализациях."},
  {"id":"batch1-11","cards":["boss","discovery","ai"],"category":"A","batch":1,"text":"твое начальство освоит искусственный интеллект, с естественным до сих пор будут сложности."},
  {"id":"batch1-12","cards":["undo","discovery","optimization"],"category":"A","batch":1,"text":"ты изобретешь машину времени, вернешься в 2017 и наконец-то оптимизируешь бюджет проекта."}
];

function oracle(entries, storage) {
  const key='yama.architect.history.v1';
  const ids=new Set(entries.map(p=>p.id));
  const texts=new Set(entries.map(p=>p.text.trim().replace(/\s+/g,' ').toLowerCase()));
  if(!entries.length||ids.size!==entries.length||texts.size!==entries.length||
    entries.some(p=>!p.id||!p.text.trim()||p.cards.length!==3||p.cards.some(k=>!Object.hasOwn(CARDS,k))))
    throw new Error('Проверьте id, уникальность текстов и названия карт в predictions.js');
  const batch=Math.max(0,...entries.map(p=>p.batch||0));
  const batchKey=key+'.batch';
  const weight=p=>p.category==='A'?6:p.category==='cringe'?1:4;
  let memory=[],local=!!storage,returning=false,handled=0;
  function history(){
    if(local)try{
      const data=JSON.parse(storage.getItem(key)||'[]');
      returning=Array.isArray(data)&&data.some(id=>typeof id==='string');
      memory=Array.isArray(data)?[...new Set(data.filter(id=>ids.has(id)))]:[];
      if(batch)handled=Number(storage.getItem(batchKey))||0;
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
    // Только первый завершенный расклад после обновления гарантирует новинку.
    if(returning&&batch>handled&&!restart){
      const fresh=pool.filter(p=>p.batch===batch);
      if(fresh.length)pool=fresh;
    }
    let ticket=Math.random()*pool.reduce((sum,p)=>sum+weight(p),0);
    const result=pool.find(p=>(ticket-=weight(p))<0)||pool.at(-1);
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
        handled=batch;
        returning=true;
        if(local)try{
          storage.setItem(key,JSON.stringify(memory));
          if(batch)storage.setItem(batchKey,String(batch));
        }catch{local=false}
        return result;
      }
    };
  }
  return {round};
}
