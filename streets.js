// Vehicle fleet, pedestrian encounters and patrols
const fleet=['Auto','Motorbike','Sedan','City bus','4×4','Ambulance','Delivery van','Patrol SUV','Army carrier','Cargo truck'];
const parking=[[-4,36],[3,33],[-3,49],[-30,39],[-4,22],[-15,137],[-90,92],[-105,17],[-105,-102],[-90,111]];
const km=[11,19,16,10,15,14,12,17,11,12],vehicleRadius=[1.24,.68,1.72,2.68,1.73,2,2,1.8,2.2,2.75];
function buildTruck(i){
 let g=group(),bus=i===3||i===9,med=i===5,pol=i===7,mil=i===8,van=i===6||med,len=bus?6.5:mil?4.9:van?4.4:3.96,h=bus?2.98:mil?2.5:van?2.36:1.86,w=bus?2.32:2.05,paint=['','','','#ae372c','#b36a34','#eee8d4','#28698c','#e9e6da','#515e3f','#cb5a24'][i];
 let add=(...a)=>part(g,...a);shadow(g,w*.76,len*.58);
 add('#263239',0,.46,0,w,.29,len);
 add(paint,0,.94,0,w,.94,len);
 add(bus?'#f1c671':paint,0,h-.07,0,w,.15,len);
 add('#243947',0,1.4+(h-1.54)/2,0,w-.09,h-1.54,len-.08);
 for(let s of [-1,1]){
 for(let k of [-1,1]){
 let ax=s*w*.48,az=k*len*.326;
 add('#171920',ax,.44,az,.86,.25,.86,tube,0,0,pi/2);add('#929595',ax,.44,az,.51,.27,.51,tube,0,0,pi/2);
 add(paint,s*(w/2-.04),h/2+.62,k*(len/2-.05),.09,h-1.24,.11);
 let lamp=add(k<0?'#ffffcc':'#d93121',s*w*.338,.87,k*(len/2+.008),.38,.18,.04);lamp.material.emissive.set(k<0?'#ffe294':'#ff2a12')
 }
 add('#19252d',0,.48,s*len*.5,w,.16,.09);
 add('#e6ac4b',0,.697,s*(len/2+.03),.52,.17,.014);
 for(let u=0;u<(bus?6:2);u++)add(paint,s*w*.487,h/2+.625,-len*.5+(u+1)*len/(bus?7:3),.09,h-1.24,.085);
 if(med||pol||bus)add(med?'#c33028':pol?'#1b3f77':'#f3c874',s*w*.502,1.14,0,.018,.17,len);
 if(med){add('#c13529',s*w*.504,1.78,.78,.04,.66,.18);add('#c13529',s*w*.504,1.78,.78,.04,.18,.66)}
 }
 if(mil||van)add(mil?'#444b31':paint,0,(h+1.35)/2,len*.17,w,h-1.35,len*.68);
 if(mil)for(let j=-1;j<3;j++)add('#2f3826',0,h-.58,j*.91+.48,w+.06,1.25,.11);
 if(pol||med)for(let s of [-1,1]){let light=add(s>0?'#e33527':'#2b7fff',s*.34,h+.115,-.81,.65,.2,.27);light.userData.flash=s;light.material.emissive.copy(light.material.color)}
 if(i===9){
  add('#49575a',0,2,.97,2.5,2.88,4.8);
  for(let j=0;j<13;j++)add('#899797',0,2,-1.3+j*.37,2.56,2.93,.075);
  add('#d6c7a0',0,1.99,3.39,2.35,2.66,.06);
  for(let j of [-1,1]){add('#542e22',j*.68,2,3.45,.06,2.55,.06);add('#f9593b',j*.93,.78,3.48,.32,.2,.05)}
 }
 return g
}
for(let i=3;i<fleet.length;i++)rides.push(buildTruck(i));
const officers=[],rivals=[];
function uniform(military){
 let o=human(military?'#656e42':'#eee8d3',true);
 part(o.pose.head,military?'#444f29':'#fff8dd',0,.253,.005,.248,.125,.253,tube);
 part(o.pose.head,'#192431',0,.202,-.112,.2,.019,.13);
 part(o.pose.spine,'#352b23',0,.065,0,.378,.064,.262);
 for(let k of [-1,1])part(o.pose.spine,military?'#323f2b':'#e76c21',k*.123,.275,-.117,.04,.33,.04);
 return o
}
for(let [a,b,m] of [[-4,30,0],[-31,1,0],[-109,19,0],[-102,-98,1],[-109,-98,1],[-92,-118,1]]){
 let o=uniform(m);o.position.set(a,0,b);officers.push({o,a,b,m})
}
for(let i=0;i<3;i++){
 let o=human(['#b74531','#7a2831','#a35139'][i],true);
 let bar=group(o);bar.position.y=2.05;
 part(bar,'#22252b',0,0,0,.86,.12,.02);
 let hp=part(bar,'#ff503b',0,0,.02,.8,.07,.025);rivals.push({o,hp,bar,i})
}
const tracer=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(),new T.Vector3()]),new T.LineBasicMaterial({color:0xffd653}));
S.add(tracer);tracer.visible=false;
let gun=group(hero.pose.joints[1].fore);
part(gun,'#253039',0,-.395,0,.066,.235,.085);part(gun,'#3d4345',0,-.331,.055,.054,.085,.145);
gun.visible=false;
let health,bodywork,attackCd,reloading,bullets,iframes,stun,shake,aggro,hitFx,cash,comboHits,standalone=false,combat=false,roamTime=0;
let extraCars=[buildTruck(3),buildTruck(7),buildTruck(8),vehicle(0,'#2796aa'),buildTruck(5)];
extraCars.forEach((o,i)=>{o.position.set(roads[i]-2.15,0,[-102,-42,79,9,80][i]);o.rotation.y=pi;traffic.push(o)});
function resetStreet(){
 health=100;bodywork=fleet.map(()=>100);bullets=8;attackCd=reloading=iframes=stun=shake=aggro=hitFx=comboHits=roamTime=0;cash=0;combat=false;gun.visible=false;
 parking.forEach(([a,b],i)=>{rides[i].position.set(a,0,b);rides[i].rotation.y=0});
 rivals.forEach(({o,i},k)=>{let q=rivals[k];o.position.set(-105+3*(i-1),0,103-i*2);q.life=100;q.timer=.5+i;q.knock=0;o.rotation.x=0;o.visible=false});
}
function flashLights(g){for(let o of g.children)if(o.userData.flash)o.material.emissiveIntensity=Math.sin(t*15)*o.userData.flash>0?3:.08}
function hurt(n,why){
 if(iframes>0||!free)return;
 iframes=1.7;shake=.33;health=Math.max(0,health-n);fx(75,.36);hint(why+'  −'+n+' HP',1.35);
 if(health===0){pace=0;card('Marina clinic','Back on your feet','You can recover and continue from your last checkpoint.',[['Recover',()=>{if(story)launch(false);else{roam();x=-15;z=141;yaw=0}}],['Menu',menu]])}
}
function crash(speed){
 if(!free||stun>0||speed<2.5||iframes>0)return;
 if(ride>=0){if(!story&&speed>6)heat++;bodywork[ride]=Math.max(0,bodywork[ride]-Math.round(speed*1.35));aggro=9}
 noise(.56,3900,.76);fx(155,.48,38,.46,'triangle');impactBurst();pace=0;stun=.54;hurt(Math.round(speed*(ride<0?1.6:.9)),'Impact');
 if(ride>=0&&!bodywork[ride])hint('Engine disabled • Exit or recover via '+(story?'Phone':'Map')+'',3)
}
function streetAI(dt){
 traffic.forEach((g,i)=>{
 let pos=g.position,dir=i>=5?1:-1,vel=5+i%5,range=i===5?3.2:1.74;
 let near=Math.hypot(pos.x-x,pos.z-z);
 g.visible=near<72;
 if(g.visible)flashLights(g);
 let red=i<5?Math.sin(t*1.9)>0:Math.sin(t*1.9)<0;
 if(red&&i%5===4&&Math.abs(pos.z-(30-dir*6))<.45)vel=0;
 let jam=rides.some((v,j)=>j!==ride&&Math.abs(v.position.x-(roads[i%5]-dir*2.15))<1.88&&Math.abs(v.position.z-pos.z)<range+vehicleRadius[j]+4.1);
 if(jam)pos.x+=(roads[i%5]-pos.x)*dt*4;
 else pos.x+=(roads[i%5]-dir*2.15-pos.x)*dt*2;
 pos.z+=dt*vel*dir*(jam?.53:1);
 if(Math.abs(pos.z)>160)pos.z=-dir*159;
 if(free&&!(story&&!idx&&!step&&parked)&&lift<.8&&Math.abs(x-pos.x)<(ride<0?1.13:1.68)&&Math.abs(z-pos.z)<range+(ride<0?.2:vehicleRadius[ride]*.72)&&iframes<=0&&vel+Math.abs(pace)>2.5){
 crash(vel+Math.abs(pace)*.56);
 let dest=x+(pos.x>x?-1:1)*1.9;
 if(valid(dest,z,ride<0?.48:ride===1?.73:1.45))x=dest
 }
 });
 rides.forEach((o,i)=>{o.visible=Math.hypot(x-o.position.x,z-o.position.z)<76;if(o.visible)flashLights(o)});
 officers.forEach(({o,a,b,m},i)=>{
 let d=Math.hypot(a-x,b-z),react=free&&d<24&&aggro>0;
 o.visible=d<53;if(!o.visible)return;
 let xx=react?x:a+(m?Math.sin(t*.5+i)*2:0),zz=react?z:b+(m?Math.cos(t*.5+i)*3:0);
 let p=o.position,angle=Math.atan2(xx-p.x,zz-p.z),s=Math.hypot(xx-p.x,zz-p.z)>(react?2:.12)?(react?3.5:1.5):0;
 if(s){let u=p.x+dt*s*Math.sin(angle),w=p.z+dt*s*Math.cos(angle);if(valid(u,w)){p.x=u;p.z=w}o.rotation.y=pi+angle}
 else if(!m)o.rotation.y=pi/2;
 o.move(s,dt);if(!m&&!react)o.pose.joints[0].arm.rotation.z=-1.25-.76*Math.sin(t*1.9);
 if(react&&!s){aggro=0;pace=0;stun=1.25;hint(m?'Army patrol • Stop for inspection':'Traffic police • Collision warning',2)}
 });
}
function strike(shoot){
 if(!free||mode!=='play'||ride>=0||attackCd>0||reloading>0)return;
 if(shoot&&bullets===0){reloading=1.25;hint('Reloading…',1);return}
 let target=null,d=shoot?23:2.05;
 for(let q of rivals){
 let p=q.o.position,range=Math.hypot(x-p.x,z-p.z);
 if(q.life>0&&range<d&&Math.abs(x+105)<12&&Math.abs(z-105)<13){target=q;d=range}
 }
 if(target){
 let p=target.o.position;let dir=Math.atan2(p.x-x,z-p.z);hero.rotation.y=-dir;yaw=dir;
 comboHits++;target.life=Math.max(0,target.life-(shoot?45:comboHits%3===0?55:32));target.knock=.29;target.timer=Math.max(.45,target.timer);
 if(!target.life){cash+=100;hint(rivals.every(r=>!r.life)?'Yard clear • +300 pts':'Opponent down • +100',1.6)}
 }else if(!combat)hint('Red markers are rivals',2);
 attackCd=shoot?.32:.42;hitFx=shoot?.16:-.26;
 if(shoot){
 bullets--;impact(true);if(!bullets){reloading=1.45;noise(.15,4100,.35,.53);noise(.12,4600,.39,1.14)}
 let p=target?target.o.position:{x:x+Math.sin(yaw)*15,z:z-Math.cos(yaw)*15};
 tracer.geometry.setFromPoints([new T.Vector3(x,1.31,z),new T.Vector3(p.x,1.21,p.z)]);tracer.frustumCulled=false;
 }else impact(false)
}
function street(dt){
 roamTime+=dt;
 attackCd=Math.max(0,attackCd-dt);iframes=Math.max(0,iframes-dt);aggro=Math.max(0,aggro-dt);stun=Math.max(0,stun-dt);shake=Math.max(0,shake-dt);
 if(reloading>0){reloading-=dt;if(reloading<=0)bullets=8}
 hitFx-=Math.sign(hitFx)*Math.min(dt,Math.abs(hitFx));tracer.visible=hitFx>.096;gun.visible=hitFx>0&&ride<0;
 if(hitFx&&ride<0){
 let j=hero.pose.joints[1];j.arm.rotation.x=1.52;j.fore.rotation.x=.08;j.arm.rotation.z=.035
 }
 combat=Math.abs(x+105)<12&&Math.abs(z-105)<13;
 if(Math.hypot(x+15,z-135)<5){health=Math.min(100,health+dt*16);if(ride>=0)bodywork[ride]=Math.min(100,bodywork[ride]+dt*23)}
 for(let q of rivals){
 let p=q.o.position,d=Math.hypot(p.x-x,p.z-z);
 q.o.visible=d<38&&q.life>0;if(!q.o.visible)continue;
 q.bar.rotation.y=-q.o.rotation.y-yaw;q.hp.scale.x=.8*q.life/100;
 let a=Math.atan2(x-p.x,z-p.z);q.o.rotation.y=pi+a;
 q.knock-=dt;q.timer-=dt;
 let speed=combat&&ride<0&&d>1.33&&q.knock<=0?1.28+q.i*.22:0;
 p.x=clamp(p.x+Math.sin(a)*speed*dt,-110,-100);p.z=clamp(p.z+Math.cos(a)*speed*dt,97,113);
 q.o.move(speed,dt);q.o.pose.spine.rotation.x=q.knock>0?.46:-.1;
 if(combat&&d<1.73&&ride<0&&q.timer<=0&&q.knock<=0){hurt(9,'Hit');q.timer=1.65}
 if(q.timer>1.38)q.o.pose.joints[0].arm.rotation.x=1.52
 }
 $('life').textContent='♥ '+Math.ceil(health)+(ride>=0?'  |  Ride '+Math.ceil(bodywork[ride])+'%  ·  '+Math.round(Math.abs(pace)*3.6)+' km/h':combat?'   •   '+cash+' pts':'')+(aggro>0?'   ⚠':'');
 $('hp').style.width=health+'%';$('veil').style.boxShadow=shake>0?'inset 0 0 60px #e43b2e':'';
 $('fight').hidden=ride>=0||story&&!combat;$('fire').textContent=reloading>0?'Reload':'Fire  '+bullets;
}
function cityMap(){
 let options=[['Marina',-1,41],['Harbour fight',-105,111],['Army camp',-102,-99],['Police',-105,21],['Clinic',-15,141],['Kho-kho',-45,-6]];
 card('Free roam   /   Fast travel','Chennai','Cyan dots are parked rides. Fight the red rivals at Harbour. The clinic restores health. Open Garage to drive any vehicle.',[...options.map(([n,a,b])=>[n,()=>{ride=-1;hero.visible=true;x=a;z=b;yaw=pace=0;state('play');if(n==='Harbour fight')hint('Face the red rivals • Punch or Fire to lock on',3)}]),['Garage',()=>garage(cityMap)],['Side stories',extras],['Back',()=>state('play')],['Menu',menu]])
}
// Small pooled debris burst and smoke trail for a damaged engine.
const sparks=Array.from({length:15},()=>{let m=new T.Mesh(cube,new T.MeshBasicMaterial({color:0xffc555}));m.scale.set(.036,.035,.17);m.visible=false;S.add(m);return m});
const smoke=Array.from({length:6},()=>{let m=new T.Mesh(orb,new T.MeshBasicMaterial({color:0x3c4042,transparent:true,opacity:.3,depthWrite:false}));m.visible=false;S.add(m);return m});
function impactBurst(){
 let angle=ride<0?yaw:-rides[ride].rotation.y;
 sparks.forEach((o,i)=>{o.visible=true;o.position.set(x+Math.sin(angle),.78,z-Math.cos(angle));o.rotation.y=i*2.4;o.userData.age=0;o.userData.v=1+Math.random()*2.8})
}
function effects(dt){
 sparks.forEach(o=>{
 if(!o.visible)return;let a=o.userData.age+=dt;
 o.position.y+=dt*(o.userData.v-a*12);o.position.x+=dt*3*Math.sin(o.rotation.y);o.position.z+=dt*3*Math.cos(o.rotation.y);o.visible=free&&mode==='play'&&o.position.y>.06&&a<.65
 });
 smoke.forEach((o,i)=>{
 o.visible=free&&mode==='play'&&ride>=0&&bodywork[ride]<45;
 if(!o.visible)return;
 let a=(t*.62+i/6)%1,d=-rides[ride].rotation.y;
 o.position.set(x+Math.sin(d)+a*.42,1.12+a*1.95,z-Math.cos(d));o.scale.setScalar(.33+a*.75);o.material.opacity=(1-a)*.46
 })
}
