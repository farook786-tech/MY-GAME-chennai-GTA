// One user-activated audio graph for the city, UI, voice and engine.
let ac,mix,engineBus,loopSource,loopId=-1,clips={},voice,voiceEnd=0,silent=false,footClock=0,brakeClock=0,voiceKey='';
try{silent=localStorage.getItem('bellMute')==='1'}catch{}
function unlock(){
 try{
 const Context=window.AudioContext||window.webkitAudioContext;
 if(!Context)return;
 if(!ac){
  ac=new Context();mix=ac.createGain();mix.connect(ac.destination);mix.gain.value=silent?0:.86;
  engineBus=ac.createGain();engineBus.gain.value=0;engineBus.connect(mix);
 }
 loadSounds();
 if(ac.state!=='running')ac.resume().catch(()=>{})
 }catch{}
}
for(const event of ['pointerdown','touchend','click','keydown'])document.addEventListener(event,unlock,true);
function fx(f,d=.13,end=f*.43,level=.105,shape='sine',delay=0){
 if(!ac||!mix||silent)return;
 let src=ac.createOscillator(),g=ac.createGain(),at=ac.currentTime+delay;
 src.type=shape;src.frequency.setValueAtTime(f,at);src.frequency.exponentialRampToValueAtTime(end,at+d);
 g.gain.setValueAtTime(level,at);g.gain.exponentialRampToValueAtTime(.0001,at+d);
 src.connect(g);g.connect(mix);src.start(at);src.stop(at+d)
}
function noise(duration,freq,volume,delay=0){
 if(!ac||!mix||silent)return;
 const b=ac.createBuffer(1,Math.ceil(ac.sampleRate*duration),ac.sampleRate),a=b.getChannelData(0);
 for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;
 const src=ac.createBufferSource(),filter=ac.createBiquadFilter(),g=ac.createGain(),at=ac.currentTime+delay;
 src.buffer=b;filter.frequency.value=freq;g.gain.setValueAtTime(volume,at);g.gain.exponentialRampToValueAtTime(.0001,at+duration);
 src.connect(filter);filter.connect(g);g.connect(mix);src.start(at)
}
function impact(shot){
 noise(shot?.39:.19,shot?7000:920,shot?.85:.62);fx(shot?300:154,.22,46,.42,'triangle');
 if(shot){noise(.32,1550,.26,.08);noise(.08,4900,.15,.21)}
}
const tones=new Map();
function horn(){
 if(ride<0)return;
 const f=[505,680,425,146,330,540,365,415,184,113,740,280][ride];
 fx(f,.5,f*.97,.13,'square');fx(f*1.24,.48,f*1.22,.1,'triangle')
}
function engineSound(i){
 if(tones.has(i))return tones.get(i);
 const [clip,hz,beats,rumble]=[[1,91,13,.32],[0,143,23,.14],[2,73,32,.06],[3,42,18,.32],[2,66,25,.18],[4,88,29,.13],[4,59,21,.24],[2,96,34,.09],[5,38,15,.34],[5,45,12,.42],[0,178,39,.12],[2,109,44,.08]][i];
 const sr=ac.sampleRate,out=ac.createBuffer(1,sr*3,sr),wave=out.getChannelData(0),sample=clips.engines?.getChannelData(0);
 let gravel=0;
 for(let n=0;n<wave.length;n++){
  let t=n/sr,p=2*Math.PI*t,phase=hz*p+.3*Math.sin(beats*p),pulse=(1+Math.cos(p*beats))*.5;
  gravel=.92*gravel+.08*(Math.random()*2-1);
  const core=.16*Math.sin(phase)+.094*Math.sin(phase*2)+.06*Math.sin(phase*3);
  const edge=Math.min(1,n/600,(wave.length-1-n)/600);
  wave[n]=edge*.42*(sample?.[sr*3*clip+n]||0)+(.48+.5*pulse)*core+rumble*pulse*(gravel+.17*Math.sin(phase*5))
 }
 tones.set(i,out);return out
}
let narration=null;
function localRead(message){
 stopLine();
 if(silent||!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;
 try{
  const voices=speechSynthesis.getVoices().filter(v=>v.localService&&v.lang.startsWith('en'));
  const selected=voices.find(v=>/^en[-_]IN/i.test(v.lang))||voices[0];
  if(!selected)return;
  const speech=narration=new SpeechSynthesisUtterance(cast(message));speech.voice=selected;speech.lang=selected.lang;
  speech.rate=.97;speech.volume=.9;speech.onend=speech.onerror=()=>{if(speech===narration)narration=null};speechSynthesis.speak(speech)
 }catch{}
}
function stopLine(){
 if(narration){narration=null;try{speechSynthesis.cancel()}catch{}}
 voiceKey='';voiceEnd=0;
 if(voice){voice.onended=null;voice.stop();voice=null}
}
function lineAudio(key){
 stopLine();if(!key||silent)return;
 voiceKey=key;
 let [id,i]=key.split(':');if(!ac||!clips[id])return;
 let v=voice=ac.createBufferSource();v.buffer=clips[id];v.connect(mix);
 v.onended=()=>{if(voice===v){voice=null;voiceKey=''}};
 voiceEnd=ac.currentTime+6;v.start(0,Number(i)*6,6)
}
function motor(speed){
 if(!ac||!engineBus)return;
 const at=ac.currentTime,on=speed>0&&bodywork[ride]>0&&mode==='play';
 const id=on?ride:-1;
 if(loopSource&&loopId!==id){loopSource.stop();loopSource=null;loopId=-1}
 if(on&&!loopSource){
  const src=loopSource=ac.createBufferSource();loopId=id;
  src.buffer=engineSound(id);src.loop=true;src.connect(engineBus);src.start()
 }
 const rpm=on?Math.min(1.65,Math.abs(pace)/km[ride]):0;
 const shift=onBike(ride)?5:ride===0?3:4;
 const pitch=.81+.65*rpm+.24*(rpm*shift%1);
 if(loopSource)loopSource.playbackRate.setTargetAtTime(pitch,at,.08);
 engineBus.gain.setTargetAtTime(on?(.43+.31*rpm)*((voiceEnd>at||narration) ? .35 : 1):0,at,.055);
 if(on&&braking&&rpm>.32&&at>brakeClock){if([3,8,9].includes(ride))noise(.8,1500,.44);else{noise(.32,3000,.23);fx(1020,.26,570,.04)};brakeClock=at+.75}
 if(mode==='play'&&ride<0&&Math.abs(pace)>.8&&at>footClock){noise(.13,1250,.26);fx(140,.09,67,.1);footClock=at+.33-Math.min(.15,Math.abs(pace)*.022)}
}
function audioToggle(){
 silent=!silent;if(mix)mix.gain.value=silent?0:.86;
 try{localStorage.setItem('bellMute',silent?'1':'0')}catch{}
 if(silent)stopLine();else{loadSounds();fx(680,.2)}
 $('audioBtn').textContent=silent?'Sound off':'Sound on';
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&ac){stopLine();ac.suspend().catch(()=>{})}});

let heldFire=false;
let mode='menu',idx=0,free=false,x=-2,z=41,yaw=0,ride=-1,t=0,sprint=false,joy=[0,0],keys={},toast=0,previous,cd=0,dash=0,pace=0;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),wrap=v=>Math.atan2(Math.sin(v),Math.cos(v));
let actType='',points=0,activeTime=0,roundTime=60,field=false;
function award(){points++;fx(480,.14)}
function miss(){fx(112,.09)}
function target(){return 0}
const spec={chase:['Chaser','Tap Kho near a green teammate.'],escape:['Defence','Dodge teal. Use Burst for speed.']};
function reset(){race=waypoint=null;deposit(0);kit();
 x=-1;z=41;yaw=0;ride=-1;hero.visible=true;hero.scale.setScalar(1);hero.rotation.y=0;hero.move(0,0);
 land();wanted=false;heat=0;resetStreet();
}
function state(s){$('store').hidden=$('atlas').hidden=$('film').hidden=true;
 lastStill=null;mode=s;heldFire=false;
 if(s!=='play'){stopLine();motor(0)}
 stickId=look=null;
 toast=0;$('tip').hidden=true;
 if(s!=='play')pace=0;
 let sport=field&&actType!=='route';
 $('hud').classList.toggle('sport',sport);
 $('task').append($('status'));
 (sport?$('hud'):$('task')).append($('tip'));$('act').classList.remove('ready');
 $('status').hidden=$('mapBtn').hidden=$('fight').hidden=!free;
 if(s!=='play'){tracer.visible=false;gun.visible=false;$('veil').style.boxShadow='';if(!field)clearTeam()}
 turbo=braking=false; $('drivePad').hidden=!(s==='play'&&free&&ride>=0);$('mapBtn').textContent=story?'Phone':'Map';
 $('home').hidden=s!=='menu';$('card').hidden=!['dialog','pause'].includes(s);$('hud').hidden=s!=='play';keys={};joy=[0,0];$('nub').style.transform='';sprint=false;
}
function menu(){
 stopJob();standalone=false;free=false;field=false;reset();state('menu');
 let d=profile();
 $('save').textContent=d.idx===24?'Finale   /   Second Bell':d.x!==undefined?castList[role].job+'  /  '+routes[role][d.idx][0]:castList[role].job+'  /  '+castList[role].title;
 $('start').textContent=d.x===undefined?'Choose story →':'Continue →';
 $('roles').textContent=d.x===undefined?'Play '+(playerName||castList[role].name):'Switch character';
 $('motto').textContent=['Namma school ground-a kaapaathanum.','Oru photo. Oru saatchi. Oru vaaku.','En garage. En peru. En poruppu.'][role];
 $('home').dataset.role=role
}
function card(tag,title,line,buttons,s='dialog'){
 state(s);$('stamp').textContent=cast(tag);$('heading').textContent=cast(title);$('line').textContent=cast(line);$('choices').replaceChildren();
 buttons.forEach(([text,fn],i)=>{let btn=document.createElement('button');btn.textContent=text;if(!i)btn.className='hot';btn.onclick=fn;$('choices').appendChild(btn)});$('card').firstElementChild.scrollTop=0
}
function roam(){stopJob();standalone=field=false;free=true;reset();boost=100;boosted=false;state('play');hint('Find a ride or tap Map for fast travel',4)}
function done(){finishHalf()}
function pause(){
 if(mode!=='play')return;
 previous=mode;
 card('Chennai  /  paused',standalone?'Kho-kho':story?job()[0]:'Free roam',(field?spec[actType][1]+'\n':'')+(field&&actType!=='route'?'Gold = you. Move with the stick or arrow keys. E or Space for action.':'WASD or joystick to move. Drag to look. E for action. Story checkpoints save automatically.'),[['Resume',resume],...(field&&actType==='chase'?[[strict?'Use assisted turns':'Use pole turns',()=>{strict=!strict;heading=0;resume()}]]:[]),[lite?'Enable shadows':'Low graphics',toggleGraphics],...(story?[['Phone',phone],['Switch character',()=>{menu();showCast()}],['Free roam',roam]]:free?[['Reset',roam]]:[]),[silent?'Sound on':'Mute',()=>{audioToggle();resume()}],['Menu',menu]],'pause')
}
function toggleGraphics(){
 lite=!lite;R.shadowMap.enabled=sun.castShadow=!lite;resize();
 try{localStorage.setItem('bellLite',lite?'yes':'no')}catch{}
 resume()
}
function resume(){state(previous);pace=0}
$('pause').onclick=pause;$('start').onclick=()=>profile().x===undefined?showCast():identify(launch);$('roles').onclick=()=>profile().x===undefined?identify(launch):showCast();$('free').onclick=()=>identify(roam);
function hint(str,n=2){$('tip').textContent=str;toast=n}
function nearest(){let best=-1,d=3.1;rides.forEach((o,i)=>{if(!available(i))return;let r=Math.hypot(o.position.x-x,o.position.z-z);if(r<d){best=i;d=r}});return best}
function valid(a,b,r=.48){
 if((Math.abs(b-105)<8+r&&Math.abs(Math.abs(a+105)-7)<1.38+r&&Math.abs(b-105)>2-r)||(Math.abs(b+105)<8+r&&Math.abs(Math.abs(a+105)-7)<1.38+r&&Math.abs(b+105)>2-r))return false;
 if(Math.abs(a+105)<4+r&&Math.abs(b-7)<1+r||Math.abs(a+15)<4+r&&Math.abs(b-127)<1+r)return false;
 return a>-215+r&&a<5-r&&Math.abs(b)<157-r&&!blocks.some(([u,v])=>Math.abs(a-u)<8.62+r&&Math.abs(b-v)<8.62+r)}
function action(){
 if(mode!=="play")return;if(field&&actType!=="route"){fieldButton();return}
 if(race){race=null;raceMenu();return}
 if(interact())return;
 if(ride>=0){
 if(!grounded||lift>.18){hint('Land before exiting',1);return}
 land();
 let exitAngle=story&&objective?Math.atan2(objective[1]-z,objective[0]-x):yaw;
 for(let i=0;i<12;i++){let angle=exitAngle+(i%2?1:-1)*Math.ceil(i/2)*pi/6;
 let a=x+2.6*Math.cos(angle),b=z+2.6*Math.sin(angle);if(valid(a,b)&&rides.every((v,i)=>!available(i)||i===ride||Math.hypot(v.position.x-a,v.position.z-b)>vehicleRadius[i]+.34)){x=a;z=b;ride=-1;pace=0;hero.visible=true;if(story&&objective)yaw=Math.atan2(objective[0]-x,z-objective[1]);hero.rotation.y=-yaw;return}}
 return
 }
 let n=nearest();
 if(n>=0&&(free||idx>=16)){pace=0;yaw=-rides[n].rotation.y;fx(120,.4);ride=n;let p=rides[n].position;x=p.x;z=p.z;hero.visible=onBike(n);sprint=false;hint('Up to drive • Left/right to turn • Down to reverse')}
 else sprint=!sprint
}
// A second finger often has no compatibility click while the stick owns the first.
$('act').onpointerdown=e=>{if(e.button===0){e.preventDefault();action()}};
$('act').onclick=e=>{if(e.detail===0)action()};
let stick=$('stick'),look=null,prev=0,stickId=null;
function drag(e){let r=stick.getBoundingClientRect(),a=(e.clientX-r.left-r.width/2)/(r.width*.34),b=(e.clientY-r.top-r.height/2)/(r.height*.34),s=Math.max(1,Math.hypot(a,b));joy=[a/s,-b/s];$('nub').style.transform='translate('+joy[0]*39+'px,'+(-joy[1]*39)+'px)'}
stick.onpointerdown=e=>{if(stickId!==null)return;stickId=e.pointerId;stick.setPointerCapture(e.pointerId);drag(e)};
stick.onpointermove=e=>{if(stickId===e.pointerId&&stick.hasPointerCapture(e.pointerId))drag(e)};
stick.onpointerup=stick.onpointercancel=stick.onlostpointercapture=e=>{if(e.pointerId!==stickId)return;stickId=null;joy=[0,0];$('nub').style.transform=''};
$('world').onpointerdown=e=>{if(mode==='play'&&(!field||actType==='route')){look=e.pointerId;prev=e.clientX;$('world').setPointerCapture(look)}};
$('world').onpointermove=e=>{if(e.pointerId===look){yaw+=(e.clientX-prev)*.009;prev=e.clientX}};
$('world').onlostpointercapture=()=>look=null;
addEventListener('keydown',e=>{if(!$('castPanel').hidden){if(e.key==='Escape')$('castBack').click();return}if(!$('nameScreen').hidden){if(e.key==='Escape')closeName();return}keys[e.code]=1;if(!e.repeat){if(e.code==='KeyE'||(field&&actType!=='route'&&e.code==='Space')){e.preventDefault();action()}if(e.code==='KeyH'&&mode==='play')horn();if(e.code==='KeyF'&&mode==='play'&&!$('fight').hidden)strike(false);if(e.code==='Space'&&free&&mode==='play'&&!$('fight').hidden){e.preventDefault();strike(true)}if(e.code==='KeyM'&&free&&mode==='play')phone();if(e.code==='Escape')mode==='pause'?resume():pause();}});
addEventListener('blur',()=>{heldFire=false;keys={};joy=[0,0];look=stickId=null;turbo=braking=false;$('nub').style.transform=''});
addEventListener('keyup',e=>delete keys[e.code]);document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
function radar(a,b){
 let ctx=$('rad').getContext('2d');ctx.clearRect(0,0,196,196);ctx.save();ctx.translate(98,98);ctx.rotate(-yaw);ctx.fillStyle='#597182';
 for(let i of allRoads)ctx.fillRect((i-x)*1.6-8,-400,16,800);
 for(let i of cross)ctx.fillRect(-400,(i-z)*1.6-8,800,16);
 ctx.fillStyle='#268898';ctx.fillRect((14-x)*1.6,-400,300,800);
 function dot(u,v,r,col){let d=Math.max(1,Math.hypot(u-x,v-z)/53);ctx.fillStyle=col;ctx.beginPath();ctx.arc((u-x)*1.6/d,(v-z)*1.6/d,r,0,7);ctx.fill()}
 if((free||idx>=16)&&(!field||actType==="route"))rides.forEach((o,i)=>{if(i!==ride&&available(i))dot(o.position.x,o.position.z,5,'#70faff')});
 if(free){for(let q of rivals)if(q.life)dot(q.o.position.x,q.o.position.z,5,'#ef5944');
 officers.forEach(q=>dot(q.o.position.x,q.o.position.z,4,q.m?'#aee980':'#658eff'));dot(-15,135,7,'#50eb8c')}
 if(wanted)dot(pursuer.position.x,pursuer.position.z,8,'#fa4535');
 for(let p of ramps)if(gap(userPos(),p)<50)dot(...p,3,'#fafaff');
 if(story||race||waypoint){
 ctx.strokeStyle='#ffbc4b';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,0);
 if(stage?.type!=='escape')for(let p of nav)ctx.lineTo((p[0]-x)*1.6,(p[1]-z)*1.6);
 ctx.stroke();dot(a,b,9,stage?.type==='escape'?'#ff5555':'#ffbe29')
 }
 ctx.restore();ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(98,84);ctx.lineTo(108,109);ctx.lineTo(98,105);ctx.lineTo(88,109);ctx.fill()
}
let aiX,aiZ;
function begin(){
 activeTime=points=dash=cd=0;field=true;state('play');hero.visible=true;ride=-1;pace=0;setupKho();
 hint(actType==='chase'?'Gold is you • Chase teal • Green = pass':'Gold is you • Dodge teal • Burst to sprint',3)
}
function play(dt){
 toast-=dt;$('tip').hidden=toast<=0;
 let arena=field&&actType!=='route';
 let dx=joy[0]+(keys.KeyD||0)-(keys.KeyA||0),dy=joy[1]+(keys.KeyW||0)-(keys.KeyS||0);
 if(arena){dx+=(keys.ArrowRight||0)-(keys.ArrowLeft||0);dy+=(keys.ArrowUp||0)-(keys.ArrowDown||0)}
 if(arena){
 // Move directly in screen coordinates. Turning the avatar must never steer the feet.
 let len=Math.hypot(dx,dy),gain=len>.13?Math.min(1,(len-.13)/.87)/len:0;
 let vx=(wideCourt()?dy:dx)*gain,vz=(wideCourt()?dx:-dy)*gain;
 let speed=dash>0?8:actType==='chase'?5.65:4.85,oldX=x,oldZ=z;
 updateKho(dt,x+vx*speed*dt,z+vz*speed*dt);
 pace=Math.hypot(x-oldX,z-oldZ)/dt;
 if(pace>.05)hero.rotation.y+=wrap(Math.atan2(oldX-x,oldZ-z)-hero.rotation.y)*Math.min(1,dt*24);
 hero.move(pace,dt);return
 }else if(ride<0)yaw+=dt*2.1*((keys.ArrowRight||0)-(keys.ArrowLeft||0));
 if(free&&(stun>0||ride>=0&&!bodywork[ride]))dx=dy=0;
 let u=x,w=z,steer=0;
 if(ride>=0){
 let car=rides[ride],forward=clamp(dy+(keys.ArrowUp||0)-(keys.ArrowDown||0),-1,1);
 let turn=clamp(dx+(keys.ArrowRight||0)-(keys.ArrowLeft||0),-1,1);
 if(stun>0||!bodywork[ride])forward=0;
 let stop=braking||keys.KeyS&&keys.KeyW||keys.KeyB;
 let juice=forward>=0&&(turbo||keys.ShiftLeft)&&boost>1&&!stop&&bodywork[ride]>0&&stun<=0;
 boost=clamp(boost+dt*(juice?-32:7),0,100);
 let desired=stop?0:juice?km[ride]*1.6:forward<-.1?forward*6:forward*km[ride]*(boosted?1.18:1);
 pace+=clamp(desired-pace,-dt*(stop?38:16),dt*(juice?23:12));
 let drift=clamp(2.2-.042*Math.abs(pace),.98,2.2)*(stop?1.36:1);
 steer=turn;car.rotation.y-=turn*dt*drift*(pace<-.5?-1:1);
 yaw+=wrap(-car.rotation.y-yaw)*Math.min(1,dt*5.8);
 u-=Math.sin(car.rotation.y)*pace*dt;w-=Math.cos(car.rotation.y)*pace*dt;
 $('boostBtn').textContent='⚡ '+Math.ceil(boost);
 }else{
 let m=Math.min(1,Math.hypot(dx,dy)),angle=yaw+Math.atan2(dx,dy);
 pace+=((m>.1?m:0)*(sprint||keys.ShiftLeft?6.5:4.1)-pace)*Math.min(1,dt*15);
 if(m>.08)hero.rotation.y+=wrap(-angle-hero.rotation.y)*Math.min(1,dt*16);
 u-=Math.sin(hero.rotation.y)*pace*dt;w-=Math.cos(hero.rotation.y)*pace*dt
 }
 let r=ride<0?.45:onBike(ride)?.73:1.45;
  let clear=(a,b)=>!rides.some((v,i)=>available(i)&&i!==ride&&Math.hypot(a-v.position.x,b-v.position.z)<vehicleRadius[i]+r*.6&&Math.hypot(a-v.position.x,b-v.position.z)<Math.hypot(x-v.position.x,z-v.position.z));
 let blocked=false;
 if(valid(u,z,r)&&clear(u,z))x=u;else if(Math.abs(u-x)>.023)blocked=true;
 if(valid(x,w,r)&&clear(x,w))z=w;else if(Math.abs(w-z)>.023)blocked=true;
 if(blocked&&ride>=0)crash(Math.abs(pace));
  hero.move(ride>=0?0:pace,dt,onBike(ride));
 if(ride>=0){rides[ride].position.set(x,0,z);hero.rotation.y=rides[ride].rotation.y}
 stunt(dt,steer);if(free)street(dt);if(mode!=='play')return;
 $('drivePad').hidden=ride<0;
 $('act').textContent=ride>=0?'Exit':nearest()>=0?'Ride':sprint?'Walk':'Run';
 if(heldFire&&!$('fight').hidden)strike(true);if(story){mission(dt);return}
 $('year').textContent='Free roam   /   ₹'+wallet;if(race||waypoint){navigateCity(dt);return}
 $('goal').textContent=fleet[ride]||(combat?'Harbour • '+rivals.filter(q=>q.life).length+' rivals':nearest()>=0?'Ride '+fleet[nearest()]:x<-87?'West Chennai':z>110?'Clinic Road':'Marina');
 pursuitAI(dt);radar(0,0)
}
let lastStill=null,last=performance.now();
function frame(now){
 let delta=Math.min(.15,(now-last)*.001),dt=Math.min(.065,delta);last=now;if(mode!=='pause')t+=dt;
 if(mode==='menu'){requestAnimationFrame(frame);return}
 if(mode!=='play'&&lastStill===mode){requestAnimationFrame(frame);return}
 lastStill=mode;
  let arena=field&&actType!=='route';
 if(mode==='play'){
 if(arena){let remain=delta;while(remain>1e-6&&mode==='play'){let step=Math.min(1/60,remain);play(step);tick(step);remain-=step}}
 else{play(dt);if(field)tick(dt)}
 }
 if(!story&&!race&&!waypoint)marker.visible=false;if(!arena)runner.visible=false;
 hero.position.set(x,onBike(ride)?.024+lift:0,z);
 if(mode!=='play')hero.move(0,dt,onBike(ride));
 if(arena){
 if(wideCourt()){let d=Math.max(15.7,22/C.aspect);C.position.set(-45-d*.51,d,-15);C.lookAt(-45,0,-15)}
 else {let dist=Math.max(22.6,15.4/C.aspect);C.position.set(-45,dist,-11);C.lookAt(-45,0,-15.7)}
 }else{
 let d=ride<0?3.36:(ride===3||ride===9)?9.4:onBike(ride)?4.6:6.45;
 for(let s=.25;s<d;s+=.25)if(!valid(x-Math.sin(yaw)*s,z+Math.cos(yaw)*s,.22)&&x-Math.sin(yaw)*s<4.5&&x-Math.sin(yaw)*s>-214.5&&Math.abs(z+Math.cos(yaw)*s)<156.5){d=Math.max(.45,s-.25);break}
 C.position.set(x-Math.sin(yaw)*d,((ride===3||ride===9)?2.6:1.37)+d*.28+lift*.58,z+Math.cos(yaw)*d);C.lookAt(x+Math.sin(yaw)*1.6,1.12+lift*.69,z-Math.cos(yaw)*1.6)
 }
 sky.position.copy(C.position);sun.position.set(x+18,27,z-43);sun.target.position.set(x,0,z);
 if(mode==='play'&&!arena){streetAI(dt);if(free&&shake>0)C.position.x+=shake*Math.sin(t*98)}
  if(mode==='play'&&!arena)walkers.forEach((o,i)=>{
 let a=i%2===0?-5.24:4.52,b=((t*1.15+42*i)%178)-89;
 o.visible=Math.hypot(x-a,z-b)<34;
 if(o.visible){o.position.set(a,0,b);o.rotation.y=pi;o.move(1.8,dt)}
 });else walkers.forEach(o=>o.visible=false);

 motor(mode==='play'&&ride>=0?Math.abs(pace)+1:0);ambience(dt);effects(dt);R.render(S,C);requestAnimationFrame(frame)
}
function tick(dt){activeTime+=dt;if(activeTime>=roundTime)done()}
$('khoBtn').onclick=()=>identify(startMatch);$('mapBtn').onclick=phone;
$('fist').onpointerdown=()=>strike(false);$('fire').onpointerdown=e=>{heldFire=true;e.currentTarget.setPointerCapture(e.pointerId);strike(true)};
$('fire').onpointerup=$('fire').onlostpointercapture=$('fire').onpointercancel=()=>heldFire=false;
$('horn').onpointerdown=horn;
$('audioBtn').textContent=silent?'Sound off':'Sound on';
$('audioBtn').onclick=audioToggle;
$('garage').onclick=()=>identify(()=>garage(menu));
$('extras').onclick=()=>identify(extras);
for(let id of ['boostBtn','brakeBtn']){
 let o=$(id);let set=v=>{if(id==='boostBtn')turbo=v;else braking=v};
 o.onpointerdown=e=>{o.setPointerCapture(e.pointerId);set(true)};
 o.onpointerup=o.onpointercancel=o.onlostpointercapture=()=>set(false)
}
menu();requestAnimationFrame(frame)

const fetching=new Set(),cooldowns={},attempts={};
function loadSounds(){
 if(!ac||silent)return;
 for(const id of ['engines','coach','vicky','yaz']){
  if(clips[id]||fetching.has(id)||Date.now()<cooldowns[id])continue;
  fetching.add(id);
  const abort=new AbortController(),deadline=setTimeout(()=>abort.abort(),12000);
  fetch(id+'.mp3',{signal:abort.signal}).then(r=>{if(!r.ok)throw Error();return r.arrayBuffer()}).then(b=>ac.decodeAudioData(b)).then(buffer=>{
    clips[id]=buffer;
    if(voiceKey.startsWith(id+':')&&!voice)lineAudio(voiceKey)
  }).catch(()=>{cooldowns[id]=Date.now()+4500;if((attempts[id]=(attempts[id]||0)+1)<3)setTimeout(loadSounds,5000)}).finally(()=>{clearTimeout(deadline);fetching.delete(id)})
 }
}
function enableOffline(){
 if(!('serviceWorker' in navigator)||!window.isSecureContext||location.protocol==='file:')return;
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(()=>{
  if(!$('offlineReady')){const label=document.createElement('span');label.id='offlineReady';label.textContent=' • OFFLINE READY';$('foot').append(label)}
 }).catch(()=>{})
}
enableOffline();
window.addEventListener('online',()=>{for(const key in cooldowns)cooldowns[key]=attempts[key]=0;loadSounds();enableOffline()});
