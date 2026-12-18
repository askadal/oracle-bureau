const $=s=>document.querySelector(s);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const wait=ms=>new Promise(resolve=>setTimeout(resolve,reduced.matches?15:ms));
const scene=$('#scene'), deck=$('#deck'),home=$('#home'),result=$('#result'),reading=$('#reading');
const oracleBook=oracle(PREDICTIONS, {getItem:k=>localStorage.getItem(k),setItem:(k,v)=>localStorage.setItem(k,v)});
let chosen=[],left=[],round,revealed,prediction,state='home',postcard;
const change=s=>scene.dataset.state=state=s;
// Один импульс в момент принятого нажатия. Анимации не вызывают вибрацию.
function vibrate(ms){
  try { navigator.vibrate?.(ms); } catch { /* Вибрация может быть отключена. */ }
}
// В WebKit тактильный отклик может дать прямое касание системного переключателя.
// Он занимает ровно область кнопки и не хранит никаких настроек.
function touchTarget(button){
  if(typeof navigator.vibrate==='function'||!navigator.maxTouchPoints)return button;
  const tick=document.createElement('input');
  if(!('switch' in tick))return button;
  const target=document.createElement('span');
  for(const a of button.attributes)target.setAttribute(a.name,a.value);
  target.setAttribute('role','button');
  target.tabIndex=0;
  target.append(...button.childNodes);
  tick.type='checkbox';tick.setAttribute('switch','');tick.className='touch-tick';
  tick.tabIndex=-1;tick.setAttribute('aria-hidden','true');
  target.append(tick);
  target.onkeydown=e=>{
    if(e.key!==' '&&e.key!=='Enter')return;
    e.preventDefault();
    if(!e.repeat&&!target.inert)target.click();
  };
  button.replaceWith(target);
  return target;
}
function setReady(card,enabled){
  card.classList.toggle('ready',enabled);
  card.inert=!enabled;
  if(card instanceof HTMLButtonElement)card.disabled=!enabled;
}
function makeCard(i){
  let card=document.createElement('button');
  card.className='card';
  card.setAttribute('aria-label','Карта '+(i+1));
  card.innerHTML='<span class="float"><span class="flip"><span class="halo" aria-hidden="true"></span><span class="rim" aria-hidden="true"></span><span class="face back"><img alt="" draggable="false"></span><span class="face front"></span></span></span>';
  card.querySelector('.back img').src=art.back;
  card=touchTarget(card);
  setReady(card,false);
  card.onclick=e=>pick(card,e.detail===0);
  deck.append(card);return card;
}
function place(el,x,y,angle,z=1,opacity=1){
  const s=el.style;
  s.setProperty('--x',x+'px');s.setProperty('--y',y+'px');s.setProperty('--angle',angle+'deg');s.setProperty('--zoom',z);s.opacity=opacity;
}
// Боковые карты ниже, чтобы даже двухстрочное название оставалось открытым.
function resultCard(i,width){
  return {x:(i-1)*width*.735,y:-width*(i===1?.73:.28),w:width*(i===1?1:.916)};
}
function layout(){
  if(state==='home')return;
  const w=deck.clientWidth,h=deck.clientHeight,portrait=w<=h,n=left.length;
  const size=portrait?Math.min(w*.275,h*.138,180):Math.min(w*.148,h*.293,258);
  const showing=state==='show';
  const final=state==='final';
  if(final){
    const quote=$('#quote');
    quote.classList.toggle('long',quote.offsetHeight>parseFloat(getComputedStyle(quote).lineHeight)*5.5);
  }
  // Рисуем в размере раскрытой карты, чтобы при повороте сохранялись тонкие линии.
  const full=Math.min(w*.68,h*.374,340);
  deck.style.setProperty('--size',full+'px');
  deck.style.setProperty('--deck-scale',size/full);
  left.forEach((card,i)=>{
    const offset=i-(n-1)/2;
    card.style.zIndex=String(5-Math.floor(Math.abs(offset)));
    if(state==='starting'||state==='gather'||final){
      place(card,0,final?-h*.17:0,offset*2,.7,0);return;
    }
    let x,y,a;
    if(portrait){
      const cols=n===4?2:3,row=Math.floor(i/cols),count=row?n-cols:Math.min(cols,n);
      const pos=i-row*cols-(count-1)*.5;
      x=pos*size*(cols===2?1.23:1.13);
      y=(n>3?(row?.97:-.94):.05)*size+h*.034+Math.abs(pos)*size*.058;
      a=pos*(n===4?8:5);
    }else{
      x=offset*size*1.17;y=h*.012+offset*offset*size*.065;a=offset*6;
    }
    if(showing && portrait){
      const side=i%2===0?-1:1;
      x=side*w*.402;
      y=h*((i<2?-.135:.135)+.025*side);
      a=side*9;
    }
    place(card,x*(showing&&!portrait?1.13:1),y,a,showing?.83:1,showing?.16:1);
  });
  const cw=final?parseFloat(getComputedStyle(result).paddingTop)/1.505:0;
  const paperY=final?result.offsetTop+$('.paper').offsetTop-h/2:0;
  chosen.forEach((card,i)=>{
    card.style.zIndex=String(final&&i===1?13:10+i);
    if(final){
      const pos=resultCard(i,cw);
      place(card,pos.x,paperY+pos.y,0,pos.w/size);
    }else if(state==='gather'){
      place(card,(i-1)*7,0,(i-1)*4,.94);
    }else if(showing && card===revealed){
      place(card,0,0,0,full/size);
    }else place(card,0,h*.27,0,.33,0);
  });
}
addEventListener('resize',layout);
new ResizeObserver(()=>{if(state==='final')layout()}).observe(result);
// Подпись не вращается вместе с картой и не перехватывает наведение.
const cardName=$('#cardName');
let namedCard=null;
function positionName(){
  if(!namedCard)return;
  const r=namedCard.getBoundingClientRect();
  const width=cardName.offsetWidth;
  cardName.style.left=Math.max(8,Math.min(innerWidth-width-8,r.left+(r.width-width)/2))+'px';
  cardName.style.top=Math.max(8,r.top-cardName.offsetHeight-9)+'px';
}
function nameCard(card){
  namedCard?.classList.remove('named');
  namedCard=card;
  cardName.hidden=!card;
  if(!card)return;
  card.classList.add('named');
  cardName.textContent=CARDS[card.dataset.key].name;
  positionName();
}
function enableName(card){
  card.inert=false;
  if(card instanceof HTMLButtonElement)card.disabled=false;
  card.querySelector('.touch-tick')?.remove();
  card.onpointerenter=e=>{if(e.pointerType==='mouse')nameCard(card)};
  card.onpointerleave=e=>{if(e.pointerType==='mouse'&&namedCard===card)nameCard(null)};
  card.onfocus=()=>{if(card.matches(':focus-visible'))nameCard(card)};
  card.onblur=()=>{if(namedCard===card)nameCard(null)};
  card.onclick=e=>nameCard(namedCard===card&&e.pointerType==='touch'?null:card);
  card.ontransitionend=positionName;
}
addEventListener('resize',positionName);
addEventListener('scroll',positionName,{passive:true});
document.addEventListener('pointerdown',e=>{if(namedCard&&!namedCard.contains(e.target))nameCard(null)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')nameCard(null)});
function prompt(){
  const n=chosen.length;
  $('#progress').textContent='Карта '+(n+1)+' из 3';
  $('#prompt h2').textContent='Выберите '+['первую','вторую','третью'][n]+' карту';
  $('#picked').replaceChildren(...chosen.map(card=>{
    const span=document.createElement('span');span.textContent=CARDS[card.dataset.key].name;return span;
  }));
}
function ready(focus){
  change('choose');
  left.forEach(c=>setReady(c,true));
  if(focus)left[0].focus({preventScroll:true});
}
function animate(node,frames,duration,delay,easing){
  return node.animate(frames,{duration,delay,easing,fill:'both'});
}
async function start(focus){
  if(state!=='home')return;
  if(!focus)vibrate(30);
  change('starting');home.inert=true;round=oracleBook.round();
  art.prepare(round.cards);
  await art.cover.decode().catch(()=>{});
  sky.enter();
  reading.hidden=false;left=Array.from({length:5},(_,i)=>makeCard(i));
  prompt();
  for(const card of left)card.style.transition='none';
  change('deal');layout();
  if(reduced.matches){
    home.hidden=true;left.forEach(c=>c.style.transition='');ready(focus);return;
  }
  // Непрерывное вертикальное движение. Положение карт по X и масштаб заданы раскладом.
  const exitNodes=[$('.welcome'),...document.querySelectorAll('#title span'),$('.invitation')];
  const exits=exitNodes.map((el,i)=>animate(el,[
    {transform:'translateY(0)',opacity:1,filter:'blur(0px)'},
    {offset:.29,transform:'translateY(-3.5vh)',opacity:.78,filter:'blur(1.5px)'},
    {transform:'translateY(-42vh)',opacity:0,filter:'blur(11px)'}
  ],580,i*51,'cubic-bezier(.52,0,.8,.44)'));
  const mobile=deck.clientWidth<=deck.clientHeight;
  const entrance=left.map((card,i)=>{
    const order=(mobile?[1,0,2,3,4]:[3,1,0,2,4])[i];
    return animate(card,[
      {translate:'0 68vh',opacity:0,filter:'blur(5px)'},
      {offset:.57,translate:'0 13vh',opacity:.88,filter:'blur(1px)'},
      {translate:'0 0',opacity:1,filter:'blur(0px)'}
    ],1080,745+order*65,'cubic-bezier(.22,.6,.18,1)');
  });
  entrance.push(animate($('#prompt'),[
    {opacity:0,translate:'0 34px',filter:'blur(5px)'},
    {opacity:1,translate:'0 0',filter:'blur(0px)'}
  ],630,1340,'cubic-bezier(.2,.65,.25,1)'));
  await Promise.all(exits.map(a=>a.finished));home.hidden=true;exits.forEach(a=>a.cancel());
  await Promise.all(entrance.map(a=>a.finished));entrance.forEach(a=>a.cancel());
  left.forEach(card=>card.style.transition='');ready(focus);
}

touchTarget($('#start')).onclick=e=>start(e.detail===0);
document.addEventListener('keydown',e=>{
  if(state==='choose'&&['ArrowRight','ArrowLeft','ArrowUp','ArrowDown'].includes(e.key)){
    e.preventDefault();const step=['ArrowLeft','ArrowUp'].includes(e.key)?-1:1;
    left[(left.indexOf(document.activeElement)+step+left.length)%left.length].focus({preventScroll:true});
  }
});
// Лицевая сторона видна со второй половины поворота. Касание не выбирает
// следующую карту автоматически, а удержание продлевает показ.
function showFront(card){
  if(reduced.matches)return wait(2940);
  const turn=card.querySelector('.flip').getAnimations().find(a=>a.animationName==='turn');
  const visible=()=>!turn||turn.playState==='finished'||turn.effect.getComputedTiming().progress>=.5;
  return new Promise(resolve=>{
    const listeners=new AbortController(),options={signal:listeners.signal,capture:true};
    let held=null,expired=false,press=null;
    const timer=setTimeout(()=>{
      expired=true;
      if(held===null)finish();
    },2940);
    function finish(){
      listeners.abort();
      clearTimeout(timer);
      if(turn?.playState==='running')turn.finish();
      resolve();
    }
    function lift(e){
      if(e.pointerId!==undefined&&e.pointerId!==press?.id)return;
      const tap=e.type==='pointerup'&&press&&
        Math.hypot(e.clientX-press.x,e.clientY-press.y)<20;
      press=null;
      held=null;
      if(expired||(tap&&visible()))finish();
    }
    window.addEventListener('pointerdown',e=>{
      if(!e.isPrimary){press=null;held=null;if(expired)finish();return}
      if(e.button!==0||e.target.closest('a,button,[role=button]'))return;
      // На телефоне после отпускания пальца событие click может не прийти.
      press={id:e.pointerId,x:e.clientX,y:e.clientY};
      const r=card.getBoundingClientRect();
      if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)held=e.pointerId;
    },options);
    for(const name of ['pointerup','pointercancel','blur','pagehide'])window.addEventListener(name,lift,options);
    document.addEventListener('visibilitychange',lift,options);
    window.addEventListener('keydown',e=>{
      if(e.repeat||!['Enter',' '].includes(e.key)||e.target.closest('a,button,[role=button]')||!visible())return;
      e.preventDefault();
      finish();
    },options);
  });
}
// Замыкаем торец сверху и снизу. Радиус скругления равен 8,4% ширины.
function roundRim(rim){
  const radius=8.4,segments=6,step=Math.PI/(2*segments);
  const edge=(x,y,length,angle)=>{
    const strip=document.createElement('i');
    strip.style.cssText='left:'+x+';top:'+y+';height:'+length+'cqw;transform:translate(-50%,-50%) rotateZ('+angle+'rad) rotateY(90deg)';
    rim.append(strip);
  };
  edge('50%','0%',100-radius*2+.16,-Math.PI/2);
  edge('50%','100%',100-radius*2+.16,Math.PI/2);
  for(let corner=0;corner<4;corner++){
    const right=corner===0||corner===3,bottom=corner<2;
    for(let i=0;i<segments;i++){
      const theta=corner*Math.PI/2+(i+.5)*step;
      const x=right?100-radius:radius;
      const dy=(bottom?-radius:radius)+Math.sin(theta)*radius;
      edge(x+Math.cos(theta)*radius+'%',bottom?'calc(100% - '+(-dy)+'cqw)':dy+'cqw',
        2*radius*Math.tan(step/2)+.18,theta);
    }
  }
}
async function pick(card,focus){
  if(state!=='choose'||!left.includes(card))return;
  if(!focus)vibrate(15);
  change('show');
  left.forEach(c=>setReady(c,false));
  const index=left.indexOf(card),key=round.choose(),data=CARDS[key];
  card.dataset.key=key;
  const face=art.front(key).cloneNode();
  card.querySelector('.front').replaceChildren(face);
  // Дополнительные грани нужны только на время поворота выбранной карты.
  const relief=document.createElement('span');
  relief.className='relief';
  relief.setAttribute('aria-hidden','true');
  relief.innerHTML='<i></i><i></i><i></i><i></i>';
  const rim=card.querySelector('.rim');
  if(!reduced.matches){
    card.querySelector('.flip').append(relief);
    roundRim(rim);
  }
  card.setAttribute('aria-label',data.name);
  left.splice(index,1);chosen.push(card);revealed=card;
  layout();
  await Promise.all([wait(100),face.decode().catch(()=>{
    face.alt=data.name;
  })]);
  card.classList.add('open','revealing');
  await showFront(card);
  card.classList.remove('revealing');
  relief.remove();
  rim.replaceChildren();
  if(chosen.length<3){
    prompt();change('deal');layout();await wait(520);ready(focus);
  }else{
    change('gather');layout();
    await wait(700);
    prediction=round.finish();
    $('#quote').textContent=prediction.text;
    result.hidden=false;change('final');layout();
    chosen.forEach(enableName);
    sky.burst(result.offsetLeft+result.offsetWidth/2,result.offsetTop+$('.paper').offsetTop,200);
    $('#forecast').focus({preventScroll:true});
    const item=prediction;
    $('#share').disabled=true;
    makePostcard(item).catch(()=>{}).finally(()=>{
      if(prediction===item)$('#share').disabled=false;
    });
  }
}
$('#again').onclick=async function(e){
  if(state!=='final')return;
  nameCard(null);change('exit');
  result.style.animation='light .38s reverse forwards';
  deck.style.transition='opacity .4s';deck.style.opacity=0;
  await wait(410);
  chosen=[];left=[];deck.replaceChildren();deck.style.opacity='';
  result.hidden=true;result.style.animation='';reading.hidden=true;
  $('#picked').replaceChildren();home.hidden=false;home.inert=false;
  prediction=null;postcard=null;URL.revokeObjectURL($('#download').href);
  change('home');sky.reset();window.scrollTo(0,0);
  if(!e.detail)$('#start').focus({preventScroll:true});
};
// На GitHub Pages сохраняем путь репозитория. Исключаем метки и якоря.
const SITE_URL=(()=>{
  const url=new URL(location.href);
  if(!/^https?:$/.test(url.protocol)||['localhost','127.0.0.1','[::1]'].includes(url.hostname))
    return 'https://yama-arch-oracle-2027.ivtitov15.chatgpt.site/';
  url.search=url.hash='';
  url.pathname=url.pathname.replace(/\/index\.html$/i,'/');
  return url.href;
})();
async function makePostcard(item){
  $('#download').hidden=true;
  const canvas=document.createElement('canvas'),g=canvas.getContext('2d');
  canvas.width=1080;canvas.height=1620;
  const back=g.createRadialGradient(550,360,0,540,680,1190);
  back.addColorStop(0,'#39225d');back.addColorStop(1,'#05030f');
  g.fillStyle=back;g.fillRect(0,0,1080,1620);
  for(let i=0;i<950;i++){
    const x=Math.random()*1080,y=Math.random()*1620;
    if(y>1400&&x>75&&x<1005)continue;
    g.globalAlpha=Math.random()*.68;g.fillStyle=['#a47aff','#f8baff','#71edff','#ffd384'][i%4];
    g.fillRect(x,y,Math.random()*3+1,Math.random()**5*48+3);
  }
  g.globalAlpha=1;
  const paper=g.createLinearGradient(0,520,0,1400);
  paper.addColorStop(0,'#281b3f');paper.addColorStop(1,'#120d20');
  g.fillStyle=paper;g.lineWidth=2;
  for(const inset of [0,14]){
    g.beginPath();g.roundRect(56+inset,497+inset,968-inset*2,902-inset*2,46-inset);
    if(!inset)g.fill();g.strokeStyle=inset?'#544361':'#9581b1';g.stroke();
  }
  const images=chosen.map(c=>c.querySelector('.front img'));
  await document.fonts.ready;
  if(prediction!==item)return;
  g.textAlign='center';g.imageSmoothingQuality='high';
  for(const i of [0,2,1]){
    const pos=resultCard(i,296);
    const w=pos.w,h=w*1418/916,x=540+pos.x-w/2,y=497+pos.y-h/2;
    g.save();g.beginPath();g.roundRect(x,y,w,h,w*.084);
    g.shadowColor='#dde5ff99';g.shadowBlur=27;g.fillStyle='#37224f';g.fill();
    g.shadowBlur=0;g.clip();g.drawImage(images[i],x,y,w,h);g.restore();
  }
  g.font='30px Manrope,sans-serif';g.fillStyle='#dec5ff';g.fillText($('#forecast').textContent,540,712);
  g.fillStyle='white';let lines=[],size=68;
  do{
    g.font=(size-=2)+'px Forum,serif';lines=[''];
    for(const word of item.text.split(' ')){
      const row=(lines.at(-1)+' '+word).trim();
      if(g.measureText(row).width>800)lines.push(word);else lines[lines.length-1]=row;
    }
  }while(lines.length*size*1.17>426&&size>28);
  lines.forEach((s,i)=>g.fillText(s,540,1000+(i-(lines.length-1)/2)*size*1.17,805));
  const rule=g.createLinearGradient(236,0,844,0);
  rule.addColorStop(0,'transparent');rule.addColorStop(.5,'#e6d6ff');rule.addColorStop(1,'transparent');
  g.fillStyle=rule;g.fillRect(236,1261,266,3);g.fillRect(578,1261,266,3);
  g.fillStyle='#e6d6ff';g.beginPath();g.moveTo(540,1244);
  for(const [x,y] of [[558,1262],[540,1280],[522,1262],[540,1244]])g.quadraticCurveTo(540,1262,x,y);
  g.fill();
  g.font='36px Manrope,sans-serif';g.fillStyle='#e1d3ff';g.fillText('Бюро архитектурных предсказаний  ·  ЯМА',540,1490);
  const address=new URL(SITE_URL);
  g.font='28px Manrope,sans-serif';g.fillStyle='#c9b8e4';
  g.fillText(address.host+address.pathname,540,1547,950);
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
  if(prediction!==item||!blob)return;
  postcard=new File([blob],'ЯМА-2027.png',{type:'image/png'});
  $('#download').href=URL.createObjectURL(blob);$('#download').hidden=false;
}
$('#share').onclick=async()=>{
  const forecast=$('#forecast').textContent+'\n'+prediction.text;
  const title='Бюро архитектурных предсказаний';
  const caption=title+'\n'+SITE_URL;
  const text=postcard?caption:title+'\n\n'+forecast+'\n\n'+SITE_URL;
  const files=postcard?[postcard]:[];
  let copy;
  try {copy=navigator.clipboard.writeText(text).then(()=>true,()=>false)}catch{copy=Promise.resolve(false)}
  if(navigator.share){
    const options=postcard?[{title,text:caption,files},{title,url:SITE_URL,files}]:[{title,text:forecast,url:SITE_URL}];
    for(const payload of options){
      if(navigator.canShare&&!navigator.canShare(payload))continue;
      try{await navigator.share(payload);return}
      catch(e){if(e.name==='AbortError')return}
    }
  }
  let copied=await copy;
  if(!copied){
    const t=document.createElement('textarea');t.value=text;t.style.cssText='position:fixed;opacity:0;top:0';
    document.body.append(t);t.select();try{copied=document.execCommand('copy')}catch{}t.remove();
  }
  $('#message').textContent=copied?'Ссылка скопирована':'Поделиться предсказанием';
  $('#shareText').textContent=text;
  $('#telegram').href='https://t.me/share/url?url='+encodeURIComponent(SITE_URL)+'&text='+encodeURIComponent(forecast);
  $('#sheet').showModal();
};
$('#sheet').onclick=e=>{
  const box=$('#sheet').getBoundingClientRect();
  if(e.target===$('#sheet')&&(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom))$('#sheet').close();
};
