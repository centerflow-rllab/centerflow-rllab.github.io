/* Project two ribbons into the outer margins. The scroll position is the only video clock. */
(()=>{
 const hero=document.querySelector('.hero'), stage=document.querySelector('#cinema-wall');
 if(!hero||!stage)return;
 const logo=hero.querySelector('video'), reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const fallback=()=>document.documentElement.classList.add('static-opening');
 if(!logo||reduced.matches||navigator.connection?.saveData)return fallback();
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 if(!ctx)return fallback();
 canvas.id='tides';canvas.setAttribute('aria-hidden','true');hero.prepend(canvas);
 const film=document.createElement('video'),landing=document.createElement('div');
 landing.id='landing';landing.setAttribute('aria-hidden','true');
 film.muted=true;film.playsInline=true;film.preload='none';film.disablePictureInPicture=true;
 film.addEventListener('error',()=>{landing.hidden=true;fallback()},{once:true});
 landing.append(film);stage.prepend(landing);
 const clip=x=>Math.min(1,Math.max(0,x)),smooth=x=>clip(x)**2*(3-2*clip(x));
 const sine=Math.sin,cos=Math.cos;
 let height=0,width=0,scale=1,room=0,last=0,raf=0,aim=0,requested=false,prior=0,cycles=0;
 function size(){
    width=hero.clientWidth;height=Math.min(hero.offsetHeight,1140);scale=Math.min(devicePixelRatio||1,2);
    if(width<=670)return;
    canvas.style.height=height+'px';
    canvas.width=Math.ceil(width*scale);canvas.height=Math.ceil(height*scale);
    ctx.setTransform(scale,0,0,scale,0,0);
    room=Math.min(width*.316,Math.max(153,(width-704)*.57));
 }
 function wave(side,time,p){
    // Project a twisting sheet in 3D. Both edges fade to white before the body copy.
    const east=side===1;
    const base=east?'47,104,190':'207,91,54',secondary=east?'110,149,210':'231,140,87';
    const u=(east?1.1:0)+time*.22+p*2.28;
    const soft=ctx.createLinearGradient(0,0,room,0);
    soft.addColorStop(0,'rgba('+base+',.42)');soft.addColorStop(.53,'rgba('+base+',.26)');
    soft.addColorStop(.78,'rgba('+secondary+',.105)');soft.addColorStop(1,'rgba('+base+',0)');
    ctx.save();if(east){ctx.translate(width,0);ctx.scale(-1,1)}
    ctx.strokeStyle=soft;ctx.lineWidth=.81;
    const dy=62*sine(.68*u+side)+p*172;
    const center=310+(east?46:-6)+dy;
    function pos(a,b){
       const theta=4.45*a+u*.73+2.04*b;
       const turn=1.13*cos(3.95*a+u*.78)+b*1.12;
       const z=123*sine(turn)*b+68*cos(theta+.45);
       const k=1000/(1000-z);
       const h=108*sine(5.19*a-1.6+.53*u)+119*cos(3.6*a+u*.61+.2)*b+39*sine(theta)+13*b;
       return [((a-.19)*k+.19)*room,center+k*h-142*a,z];
    }
    for(let j=0;j<=35;j++){
      const b=j/17.5-1;
      ctx.beginPath();
      for(let i=0;i<=98;i++){
        let [x,y]=pos(i/84-.12,b);
        if(!i)ctx.moveTo(x,y);else ctx.lineTo(x,y)
      }
      ctx.globalAlpha=.42+.23*cos(j*.34);ctx.stroke();
    }
    ctx.fillStyle='rgb('+base+')';
    for(let j=0;j<490;j++){
      const a=((j*.61803+time*.022+p*.31)%1.25)-.13,b=sine(j*29.37);
      const [x,y,z]=pos(a,b);
      const orbit=10+54*(.5+.5*sine(j*17.2));
      const size=.47+1.08*(.5+.5*sine(j*24+1))**5+z*.002;
      ctx.globalAlpha=(.35+.28*sine(1.32*j+time*.55))*(1-smooth((a-.38)/.57));
      ctx.beginPath();ctx.arc(x,y+orbit*cos(j*47+time*.19),Math.max(.24,size),0,6.284);ctx.fill()
    }
    ctx.restore()
 }
 function seek(){
    if(film.readyState>0&&!film.seeking&&Math.abs(film.currentTime-aim)>.021)film.currentTime=aim;
 }
 film.addEventListener('loadedmetadata',seek);
 film.addEventListener('seeked',seek);
 function cue(){
    const rect=landing.getBoundingClientRect(),vh=innerHeight;
    if(rect.top<vh+380&&rect.bottom>-380&&!requested){
      requested=true;film.preload='auto';film.src='assets/opening/hangar.mp4';
    }
    if(rect.bottom<-20||rect.top>vh+30)return;
    const p=clip((vh-rect.top)/(vh*.96+rect.height*.26));
    aim=4.78*p;
    landing.style.setProperty('--reveal',smooth(p/.34).toFixed(3));seek()
 }
 function paint(ms){
    raf=0;
    if(document.hidden||reduced.matches)return;
    const top=hero.getBoundingClientRect().top;
    if(width<=670||top+height<0||top>innerHeight)return;
    if(ms-last>32||!last){
       last=ms;
       const p=clip((60-top)/height);
       if(logo.currentTime<prior-10&&Number.isFinite(logo.duration))cycles+=logo.duration;
       prior=logo.currentTime;
       const t=prior+cycles;
       ctx.clearRect(0,0,width,height);
       wave(-1,t,p);wave(1,t,p)
    }
    if(!logo.paused&&!logo.ended)request()
 }
 function request(){if(!raf)raf=requestAnimationFrame(paint)}
 function scroll(){if(reduced.matches)return;last=0;cue();request()}
 function resize(){size();scroll()}
 window.addEventListener('scroll',scroll,{passive:true});
 window.addEventListener('resize',resize,{passive:true});
 document.addEventListener('visibilitychange',scroll);
 logo.addEventListener('play',scroll);
 logo.addEventListener('pause',scroll);
 logo.addEventListener('seeked',scroll);
 reduced.addEventListener('change',resize);
 resize()
})();
