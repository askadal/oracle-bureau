// Полноэкранный поток. Три атласа содержат 72 последовательных кадра исходной GIF.
const sky=(()=>{
  const surface=document.getElementById('sky'),g=surface.getContext('2d',{alpha:false});
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x));
  const curve=(x,a,b)=>smooth((x-a)/(b-a)),mix=(a,b,t)=>a+(b-a)*t;
  const rand=Math.random,tau=2*Math.PI;
  const textures=['lights0.webp','lights1.webp','lights2.webp'].map(url=>{
    const img=new Image();img.src=url;return img;
  });
  const colors=['#8c44ff','#3e65ff','#ff3bae','#27ccff','#ff9768','#64ffca','#f592ff','#d9c4ff','#894bff'];
  function streak(col){
    const c=document.createElement('canvas'),b=c.getContext('2d');c.width=64;c.height=192;
    const gradient=b.createRadialGradient(0,0,0,0,0,1);
    for(const [x,a] of [[0,'ff'],[.11,'ad'],[.33,'52'],[.69,'14'],[1,'00']])gradient.addColorStop(x,col+a);
    b.translate(32,96);b.scale(32,96);b.fillStyle=gradient;b.fillRect(-1,-1,2,2);
    b.fillStyle=col;b.beginPath();b.ellipse(0,0,.066,.78,0,0,tau);b.fill();
    const core=b.createLinearGradient(0,-.8,0,.8);
    core.addColorStop(0,'#ffffff00');core.addColorStop(.28,'#fff');core.addColorStop(.68,'#fff');core.addColorStop(1,'#ffffff00');
    b.fillStyle=core;b.fillRect(-.037,-.8,.074,1.6);return c;
  }
  const flares=colors.map(streak);
  let w,h,unit,mobile,stars=[],specks=[],hits=[],last=-1,epoch=performance.now(),entered=null,resetAt=null;
  let backdrop,mask,hasImages=false,animationId,loadedAt=0,previousFlight=0;
  let lanes=[],pitch;
  function size(){
    const dpi=Math.min(devicePixelRatio,innerWidth<innerHeight?1.85:1.35,Math.sqrt(2950000/(innerWidth*innerHeight)));
    if(w===innerWidth&&h===innerHeight&&surface.width===Math.round(w*dpi))return;
    w=innerWidth;h=innerHeight;mobile=w<h;
    unit=Math.min(1.65,Math.max(.7,h/820));
    surface.width=Math.round(w*dpi);surface.height=Math.round(h*dpi);
    g.setTransform(dpi,0,0,dpi,0,0);
    backdrop=g.createRadialGradient(w/2,h*.46,0,w/2,h*.5,Math.max(w,h)*.69);
    backdrop.addColorStop(0,'#100821');backdrop.addColorStop(.52,'#05030f');backdrop.addColorStop(1,'#010105');
    // Одна мягкая эллиптическая тень сохраняет контраст текста без границ или вырезов.
    g.save();g.translate(w*.5,h*.535);g.scale(w*(mobile?.68:.53),h*.465);
    mask=g.createRadialGradient(0,0,0,0,0,1);
    for(const [p,a] of [[0,.985],[.35,.96],[.58,.85],[.78,.44],[1,0]])mask.addColorStop(p,'rgba(6,3,17,'+a+')');
    g.restore();
    pitch=Math.max(w/17,Math.min(w*(mobile?.233:.176),h*(mobile?.101:.221)));
    lanes=Array.from({length:Math.ceil(w/pitch)+2},(_,i)=>({
      x:(i-.61)*pitch,phase:(i*28.45+i*i*3.71)%72,speed:.89+.09*Math.sin(i*4.77),
      lift:.054+.031*Math.sin(i*2.48),flip:i%3===0
    }));
    const count=Math.floor(Math.min(1400,.96*Math.sqrt(w*h)));
    stars=Array.from({length:count},(_,i)=>({x:w*rand(),y:rand(),a:rand()*tau,c:i%9,r:.3+rand()**3*1.12}));
    specks=Array.from({length:count},(_,i)=>{
      const x=rand(),y=rand(),z=rand(),m=rand(),size=unit*(.52+z*.89);
      return {x:x*w,y,z,m,a:rand()*tau,c:i%9,size,
        edge:curve(Math.abs(x-.5),mobile?.35:.22,mobile?.51:.43),
        drift:.045+z*z*.37,flight:.85+z*1.95,len:size*(3+m**2.4*56),
        tail:size*(32+169*m),width:(9+m*13)*size};
    });
    if(reduce.matches)paint(performance.now());
  }
  // В атласах уже учтена мягкая маска по краям каждой полосы.
  // Два соседних кадра рисуем прямо на экране с компенсацией движения.
  function field(clock,alpha){
    if(!hasImages||alpha<=0)return;
    const width=pitch*176/120;
    for(const lane of lanes){
      const at=clock*lane.speed+lane.phase,n=Math.floor(at),f=at-n;
      if(lane.flip){g.save();g.translate(lane.x+width,0);g.scale(-1,1)}
      for(let j=0;j<=1;j++){
        const frame=(n+j)%72;
        g.globalAlpha=alpha*(j?f:1-f);
        g.drawImage(textures[Math.floor(frame/24)],frame%6*176,Math.floor(frame%24/6)*480+10+(f-j)*10,
          176,460,lane.flip?0:lane.x,-lane.lift*h,width,h*1.12);
      }
      if(lane.flip)g.restore();
    }
  }
  function flare(x,y,l,b,c,a){
    if(a<.018||x<-b||x>w+b||y<-l||y>h+l)return;
    g.globalAlpha=clamp(a);g.drawImage(flares[c],x-b*.5,y-l*.5,b,l);
  }
  const fract=x=>x-Math.floor(x);
  const backgroundSpeed=.8;
  function paint(now){
    const t=(now-epoch)*.001*backgroundSpeed;
    const elapsed=entered===null?-1:(now-entered)*.001;
    const away=resetAt!==null?1-curve((now-resetAt)*.001,0,.84):curve(elapsed,.55,1.66);
    // Общая кривая скорости для всех слоёв. Ширина и положение полос по X постоянны.
    const u=clamp(elapsed/1.74),jump=smooth(smooth(u));
    const speed=Math.sin(u*Math.PI)**3,travel=previousFlight+jump;
    const clock=t*25+travel*66;
    g.globalCompositeOperation='source-over';g.globalAlpha=1;g.fillStyle=backdrop;g.fillRect(0,0,w,h);
    g.globalCompositeOperation='lighter';
    field(clock,(.61-.37*away-.22*speed)*(reduce.matches?1:curve(now-loadedAt,0,480)));
    g.save();g.globalCompositeOperation='source-over';g.globalAlpha=1-.89*speed;
    g.translate(w*.5,h*.535);g.scale(w*(mobile?.68:.53),h*.465);
    g.fillStyle=mask;g.fillRect(-2,-2,4,4);g.restore();
    for(const s of stars){
      const x=s.x,y=fract(s.y-travel*s.r*.59-t*.004*s.r)*h;
      const lum=.5+.38*Math.sin(t*(.72+s.r)+s.a);
      const r=unit*s.r;
      g.globalAlpha=lum*.65;g.fillStyle=colors[s.c];g.fillRect(x,y,r,r);
      if(r>unit*1.28)flare(x,y,r*9,r*7,s.c,lum*.52);
    }
    for(const p of specks){
      const f=fract(p.y-t*p.drift-travel*p.flight);
      const y=f*(h+280)-140;
      const sparkle=.09+.91*Math.pow(.5+.5*Math.sin(t*(1+p.z*6)+p.a),2);
      let intensity=mix(.036,.96,Math.max(p.edge,.75*curve(f,.64,1),1-curve(f,0,.42)));
      intensity=mix(intensity*(1-.58*away),.86,speed);
      const len=p.len+speed*p.tail;
      const a=sparkle*intensity*(.28+.86*p.z);
      flare(p.x,y,len,p.width,p.c,a);
      if(a>.44&&p.m>.61)flare(p.x,y,len*1.54,33*p.size,p.c,a*.34);
    }
    for(const p of hits){
      const v=clamp((now-p.start)/p.life),r=(1-(1-v)**3)*p.r;
      flare(p.x+Math.cos(p.a)*r,p.y+Math.sin(p.a)*r-v*v*52,p.size,p.size*.73,p.c,(1-v)**1.5);
    }
    if(hits.length)hits=hits.filter(p=>now-p.start<p.life);
    g.globalAlpha=1;g.globalCompositeOperation='source-over';
  }
  function frame(now){
    if(reduce.matches||document.hidden)return;
    if(now-last>13){paint(now);last=now}
    animationId=requestAnimationFrame(frame);
  }
  function wake(){
    cancelAnimationFrame(animationId);
    if(reduce.matches)paint(performance.now());else animationId=requestAnimationFrame(frame);
  }
  size();wake();
  Promise.all(textures.map(img=>img.decode())).then(()=>{hasImages=true;loadedAt=performance.now();wake()}).catch(()=>{});
  window.addEventListener('resize',size);document.addEventListener('visibilitychange',wake);reduce.addEventListener('change',wake);
  return {
    enter(){
      entered=performance.now();resetAt=null;
      if(reduce.matches){entered-=3000;paint(performance.now())}
    },
    reset(){
      hits=[];previousFlight++;entered=null;resetAt=performance.now();
      if(reduce.matches){resetAt=null;paint(performance.now())}
    },
    burst(x,y,r=200){
      if(reduce.matches)return;
      for(let i=0;i<88;i++)hits.push({x,y,start:performance.now(),r:r*(.3+rand()),a:rand()*tau,life:650+rand()*890,size:rand()**2*46+6,c:i%9});
    }
  };
})();
