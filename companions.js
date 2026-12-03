// Local, independently draggable SVG characters. No tracking, timers or animation library.
(() => {
  'use strict';
  const host=document.querySelector('#companions'), toggle=document.querySelector('#cat-switch');
  const coarse=matchMedia('(pointer:coarse)'), small=matchMedia('(max-width:720px)'), reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const clamp=(n,lo,hi)=>Math.max(lo,Math.min(n,Math.max(lo,hi)));
  const cats=[];let visible=!coarse.matches&&!small.matches, raf=0, pointer=null;
  // Both artworks share one ground line. A slightly tighter viewBox on the
  // short-haired silver point equalizes seated height without stretching it.
  const art = [
    {name:'silver', view:'12 24 312 312', eye:[127,114,118,60]},
    {name:'ragdoll',view:'0 0 336 336', eye:[100,94,128,59]}
  ];
  function portrait(i){
    const {name,view,eye:[x,y,w,h]}=art[i], dir='cat-'+name;
    const blueGlaze='<defs><radialGradient id="silver-iris"><stop offset="0" stop-color="#67b9ef" stop-opacity=".96"/><stop offset=".78" stop-color="#70bef0" stop-opacity=".96"/><stop offset="1" stop-color="#70bef0" stop-opacity="0"/></radialGradient></defs><g style="mix-blend-mode:color" fill="url(#silver-iris)"><ellipse cx="153.3" cy="149.7" rx="17.2" ry="18"/><ellipse cx="219.3" cy="137.7" rx="16.6" ry="18.2"/></g>';
    return `<svg viewBox="${view}" aria-hidden="true" style="isolation:isolate"><g class="head"><image href="${dir}.webp" width="336" height="336"/><svg class="pupil" x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${2*w} ${2*h} ${w} ${h}" overflow="hidden"><image href="${dir}-eyes.webp" width="${5*w}" height="${5*h}"/></svg>${i===0?blueGlaze:''}</g></svg>`;
  }
  function size(c){return c.el.offsetWidth|| (small.matches?60:81);}
  function home(c){
    const w=size(c);return {x:innerWidth-w-(c.i?44:44+w*.88), y:innerHeight-w-(c.i?9:11)};
  }
  function constrain(c){
    const w=size(c);c.x=clamp(c.x,2,innerWidth-w-2);c.y=clamp(c.y,2,innerHeight-w-4);
  }
  function reset(c){c.custom=false;Object.assign(c,home(c));c.dx=c.dy=0;constrain(c);}
  function tick(){
    raf=0;if(!visible||document.hidden)return;
    let again=false;
    for(const c of cats){
      const w=size(c),p=pointer,free=p&&!c.drag&&!reduced.matches;
      const aimX=free?(p.x/Math.max(1,innerWidth)*2-1)*(c.i?13:18):0;
      const aimY=free?(p.y/Math.max(1,innerHeight)*2-1)*(c.i?7:10):0;
      c.dx+=(aimX-c.dx)*.18;c.dy+=(aimY-c.dy)*.18;
      const x=clamp(c.x+c.dx,1,innerWidth-w-1),y=clamp(c.y+c.dy,1,innerHeight-w-4);
      c.el.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0)';
      const vx=p?p.x-(x+w*.5):0,vy=p?p.y-(y+w*.46):0;
      const norm=Math.max(100,Math.hypot(vx,vy));
      const gx=Math.round(2+2*vx/norm),gy=Math.round(2+2*vy/norm),[, ,pw,ph]=art[c.i].eye;
      if(c.gaze!==gx+gy*5){c.gaze=gx+gy*5;c.eye.setAttribute('viewBox',[gx*pw,gy*ph,pw,ph].join(' '));}
      c.head.setAttribute('transform','rotate('+(free?2*vx/norm:0).toFixed(2)+' 167 326)');
      if(Math.abs(aimX-c.dx)+Math.abs(aimY-c.dy)>.16)again=true;
    }
    if(again)request();
  }
  function request(){if(!raf&&visible&&!document.hidden)raf=requestAnimationFrame(tick);}
  function display(){
    host.hidden=!visible;toggle.setAttribute('aria-pressed',String(visible));
    toggle.setAttribute('aria-label',visible?'Hide desk cats':'Show desk cats');toggle.title=toggle.getAttribute('aria-label');
    if(visible){for(const c of cats){if(!c.custom)reset(c);}request();}
  }
  for(const [i,name] of ['Silver shaded point cat','Ragdoll cat'].entries()){
    const el=document.createElement('button');el.type='button';el.className='desk-cat';el.innerHTML=portrait(i);
    el.title=name+' · Drag to move';el.setAttribute('aria-label',name+'. Drag or use arrow keys to move. Press Escape to return to the corner.');
    host.append(el);
    const c={i,el,eye:el.querySelector('.pupil'),head:el.querySelector('.head'),drag:null,custom:false,dx:0,dy:0};cats.push(c);reset(c);
    el.addEventListener('pointerdown',e=>{if(e.button!==0||c.drag)return;const rect=el.getBoundingClientRect();c.drag={id:e.pointerId,ox:e.clientX-rect.x,oy:e.clientY-rect.y};c.x=rect.x;c.y=rect.y;c.custom=true;c.dx=c.dy=0;el.setPointerCapture(e.pointerId);});
    el.addEventListener('pointermove',e=>{if(c.drag?.id===e.pointerId){c.x=e.clientX-c.drag.ox;c.y=e.clientY-c.drag.oy;constrain(c);request();}});
    el.addEventListener('lostpointercapture',()=>{c.drag=null;request();});
    el.addEventListener('keydown',e=>{const v={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]};if(e.key==='Escape'){reset(c);}else if(v[e.key]){e.preventDefault();c.x+=v[e.key][0];c.y+=v[e.key][1];c.custom=true;constrain(c);}else return;request();});
  }
  toggle.onclick=()=>{visible=!visible;display();};
  addEventListener('pointermove',e=>{if(!visible)return;pointer={x:e.clientX,y:e.clientY};request();},{passive:true});
  document.documentElement.addEventListener('pointerleave',()=>{pointer=null;request();});
  addEventListener('resize',()=>{for(const c of cats)c.custom?constrain(c):reset(c);request();});
  document.addEventListener('visibilitychange',request);display();
})();
