export function initInvite(root){
  const $=s=>root.querySelector(s);
  const hint=$('.hint'),again=$('.again'),share=$('.share'),mute=$('.mute'),cv=$('.fx'),ctx=cv.getContext('2d'),hit=$('.hit');
  let phase='closed',taps=0,tt=0,P=[],raf=0,W=0,H=0,alive=true,dpr=Math.min(window.devicePixelRatio||1,2),spawn=0;
  const timers=[];const later=(f,ms)=>{const t=setTimeout(f,ms);timers.push(t);return t};
  const R=(a,b)=>a+Math.random()*(b-a);
  function size(){const r=root.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
  size();window.addEventListener('resize',size);
  function setPhase(p){phase=p;root.classList.remove('p1','opening-ph','reveal-ph');if(p==='opening')root.classList.add('opening-ph');if(p==='reveal')root.classList.add('reveal-ph');
    hint.textContent=p==='closed'?'اضغط على الشاشة مرتين':'';hint.classList.toggle('hidden',p!=='closed'&&p!=='p1');again.classList.toggle('hidden',p!=='reveal');share.classList.toggle('hidden',p!=='reveal');mute.classList.toggle('hidden',p==='closed')}
  let au=null;function music(){try{if(!au){au=new Audio('music.mp3?v=8');au.loop=true;au.volume=.7}au.play().catch(()=>{})}catch(e){}}
  mute.addEventListener('click',()=>{if(!au)music();else{au.muted=!au.muted}mute.textContent=(au&&au.muted)?'🔇':'🔊'});
  const petals=n=>{for(let i=0;i<n;i++){const c=['#c8102e','#e0344c','#a1122b','#ff5d73','#f6d56e'][i%5],x=R(0,W),vy=R(1,2.4),s=R(7,13),r=R(0,6),vr=R(-.05,.05),ph=R(0,6);let t=-R(0,60);
    P.push({draw(g){t++;if(t<0)return true;const y=-20+t*vy;if(y>H+30)return false;g.save();g.translate(x+Math.sin(t/30+ph)*36,y);g.rotate(r+vr*t);g.scale(1,Math.abs(Math.cos(t/25+ph))*.6+.4);g.fillStyle=c;g.beginPath();g.ellipse(0,0,s,s*.6,0,0,7);g.fill();g.restore();return true}})}};
  const sparkles=(n,box)=>{for(let i=0;i<n;i++){const x=R(box[0],box[2])*W,y=R(box[1],box[3])*H,s=R(3,9),ph=R(0,6),life=R(70,150);let t=-R(0,90);
    P.push({draw(g){t++;if(t<0)return true;if(t>life)return false;g.save();g.translate(x,y-t*.15);g.globalAlpha=Math.sin(t/life*3.14)*(.55+.45*Math.abs(Math.sin(t/5+ph)));g.fillStyle='#fff3c4';g.shadowColor='#ffcf5a';g.shadowBlur=10;g.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4,r=k%2?s*.26:s;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.fill();g.restore();return true}})}};
  function loop(){ if(!alive)return;ctx.clearRect(0,0,W,H);P=P.filter(p=>p.draw(ctx));
    if(phase==='reveal'||phase==='opening'){spawn++;if(spawn%38===0){sparkles(7,[.15,.2,.85,.8])}if(spawn%200===0)petals(3)}
    raf=(P.length||phase!=='closed')?requestAnimationFrame(loop):0}
  function start(){if(!raf)raf=requestAnimationFrame(loop)}
  function tap(){ if(phase!=='closed')return;taps++;clearTimeout(tt);
    root.classList.remove('k');void root.offsetWidth;root.classList.add('k');
    if(taps===1){hint.textContent='اضغط مرة كمان ✨';sparkles(8,[.25,.3,.75,.7]);start();tt=later(()=>{taps=0;root.classList.remove('k');hint.textContent='اضغط على الشاشة مرتين'},4000)}
    else{taps=0;root.classList.remove('k');music();setPhase('opening');sparkles(24,[.2,.2,.8,.8]);start();
      later(()=>{if(phase==='opening'){setPhase('reveal');sparkles(40,[.2,.25,.8,.75]);petals(8)}},3800)}}
  hit.addEventListener('click',tap);
  again.addEventListener('click',()=>{P=[];taps=0;root.classList.remove('k');setPhase('closed')});
  setPhase('closed');
  if(location.hash==='#open'){setPhase('reveal');start()}
  root.__tap=tap;window.__tap=tap;
  return ()=>{alive=false;timers.forEach(clearTimeout);window.removeEventListener('resize',size)};
}
