// Local live match. Eight seated chasers, a moving chaser and three defenders.
let firstRole=0,strict=false,queued=0,blockedTime=0,botDirection=0;
let half=0,our=0,their=0,side=1,heading=0,kLock=0,grace=0,drain=0,stamina=100,streak=0,chain=0;
const seats=[],defenders=[];
function kit(col){let o=human(col,true);o.visible=false;return o}
for(let i=0;i<8;i++){
 let o=kit('#de6128');o.position.set(-45,0,-21.3+1.8*i);
 let p=o.pose;p.body.position.y=.48;p.spine.rotation.x=-.17;
 p.joints.forEach(j=>{j.leg.rotation.x=1.57;j.calf.rotation.x=-1.63;j.arm.rotation.x=.67;j.fore.rotation.x=.53});
 seats.push({o,dir:i%2?1:-1})
}
for(let i=0;i<3;i++)defenders.push({o:i===0?runner:kit('#098795'),i});
const halos=[0,1,2,3].map((_,i)=>{
 let r=new T.Mesh(new T.RingGeometry(.47,.59,24),new T.MeshBasicMaterial({color:i===0?'#ffb435':'#50ffdf',side:T.DoubleSide}));r.rotation.x=-pi/2;r.visible=false;S.add(r);return r
});
const passCue=new T.Mesh(new T.RingGeometry(.57,.71,20),new T.MeshBasicMaterial({color:0xbaff58,side:T.DoubleSide}));
S.add(passCue);passCue.rotation.x=-pi/2;passCue.visible=false;
const wideCourt=()=>C.aspect>1.17;
function clearTeam(){passCue.visible=false;
 seats.forEach(q=>q.o.visible=false);defenders.forEach(q=>q.o.visible=false);halos.forEach(r=>r.visible=false)
}
function startMatch(){
 menu();standalone=true;strict=false;firstRole=0;half=0;our=their=0;
 card('School finals   /   Local vs AI','Kho-kho','You control the gold ring. As chaser, tag teal runners and tap Kho near the green teammate to cross lanes. As defender, dodge the teal chaser. Two 60-second halves. Assisted turns are on by default. Switch to pole turns in Pause.',[['Chase first',()=>{firstRole=0;matchHalf()}],['Defend first',()=>{firstRole=1;matchHalf()}],['Menu',menu]])
}
function matchHalf(){
 roundTime=60;actType=half!==firstRole?'escape':'chase';begin()
}
function finishHalf(){
 clearTeam();field=false;
 if(!half){
 half=1;let switchingToChase=firstRole===1;
 card('Half time   /   You '+our+' – '+their+' CPU','Switch sides',switchingToChase?'Now chase the teal runners. Get close to tag. A green ring shows the teammate for a Kho pass.':'You are defending now. Cross the middle lane freely. Burst uses energy. Every CPU tag costs one point.',[[switchingToChase?'Chase':'Defend',matchHalf],['Menu',menu]])
 }
 else card('Final score   /   '+our+' – '+their,our>their?'Champions':our===their?'Draw':'Close the gap','Your team made '+our+' tags and conceded '+their+'.',[['Rematch',startMatch],['Menu',menu]])
}
function formation(){
 defenders.forEach(({o,i},j)=>{
 o.visible=true;o.position.set([-40,-50,-41][i],0,[-20,-15,-9][i]);defenders[j].out=false
 })
}
function setupKho(){
 clearTeam();queued=blockedTime=botDirection=0;pace=0;hero.rotation.y=0;yaw=0;side=1;heading=0;grace=1;dash=cd=kLock=streak=chain=0;stamina=100;
 let attack=actType==='chase';
 seats.forEach(q=>q.o.pose.spine.children[0].material.color.set(attack?'#de6128':'#098795'));
 x=attack?-43:-49;z=attack?-7.1:-11;aiX=-43;aiZ=-21;
 hero.scale.setScalar(1);seats.forEach((q,i)=>{q.dir=i%2?1:-1;q.o.visible=true;q.o.rotation.y=-q.dir*pi/2});
 if(attack)formation();else{runner.visible=true;runner.position.set(aiX,0,aiZ)}
 $('act').textContent=attack?'Kho':'Burst';$('act').classList.remove('ready');
}
function passIndex(a,b,limit=1.94,forward=0){
 let best=-1,d=limit;
 seats.forEach(({o,dir},i)=>{
   if((a+45)*dir>=0||forward*(o.position.z-b)<-.4)return;
   let range=Math.hypot(a+45,b-o.position.z);
   if(range<d){best=i;d=range}
 });return best
}
function nearSeat(a,b){return passIndex(a,b)}
function giveKho(k,ai){
 let q=seats[k];side=q.dir;heading=0;kLock=.59;chain++;fx(600,.16);
 if(ai){botDirection=0;aiX=-45+side*.86;aiZ=q.o.position.z}
 else{queued=0;blockedTime=0;x=-45+side*.86;z=q.o.position.z;pace=0;hero.rotation.y=-side*pi/2;hint('KHO!  •  '+chain+' passes',.74)}
}
function fieldButton(){
 if(actType==='escape'){
 if(cd<=0&&stamina>=32){dash=.78;stamina-=32;cd=2.5;fx(210)}else hint('Burst recharging',.65)
 return
 }
 let k=nearSeat(x,z);
 if(k>=0&&kLock<=0)giveKho(k,false);
 else{queued=.85;hint('Kho queued • Move to green',.8)}
}
function updateKho(dt,u,w){
 cd=Math.max(0,cd-dt);dash-=dt;kLock-=dt;grace-=dt;stamina=Math.min(100,stamina+dt*7);
 let attack=actType==='chase',speed=3.2+Math.min(.94,activeTime*.019);
 queued=Math.max(0,queued-dt);
 u=clamp(u,-51.91,-38.09);w=clamp(w,-23.96,-6.04);
 if(attack){
 let pole=w<=-22.7||w>=-7.3;
 let blocked=false;
 if(pole){heading=0;side=u<-45?-1:1}
 else{
 if((u+45)*side<.45){u=-45+side*.45;blocked=true}
 if(strict){
 if(!heading&&Math.abs(w-z)>dt*1.1)heading=Math.sign(w-z);
 if(heading*(w-z)<0){w=z;blocked=true}
 }else heading=0
 }
 x=u;z=w;
 blockedTime=blocked?blockedTime+dt:0;
 if(blockedTime>.32&&toast<=0)hint(strict?'Turn at the end pole or give Kho':'Cross at a pole or tap Kho near green',1);
 let ready=nearSeat(x,z);
 if(queued>0&&kLock<=0&&ready>=0)giveKho(ready,false);
 for(let q of defenders){
 if(q.out)continue;
 let p=q.o.position,dist=Math.hypot(p.x-x,p.z-z);
 let angle=activeTime*(.69+.09*q.i)+q.i*2.1;
 let tx=-45+5.8*Math.sin(angle),tz=-15+7.25*Math.cos(1.5*angle+q.i);
 if(dist<3.1){tx=p.x+(p.x-x)*2.2;tz=p.z+(p.z-z)*2.2}
 if(Math.abs(p.x+45)>5.84&&Math.abs(tx+45)>6)tx=-45;
 if(Math.abs(p.z+15)>7.95&&Math.abs(tz+15)>8)tz=-15;
 let d=Math.atan2(tx-p.x,tz-p.z);
 p.x=clamp(p.x+Math.sin(d)*speed*dt,-51,-39);p.z=clamp(p.z+Math.cos(d)*speed*dt,-23.2,-6.8);
 q.o.rotation.y=pi+d;q.o.move(speed,dt);
 if(dist<1.28&&grace<=0&&((p.x+45)*(x+45)>=0||pole||Math.abs(p.x+45)<.16)){
 q.o.visible=false;q.out=true;grace=.45;award();if(standalone)our++;hint('Tag!  +1',.72)
 }
 }
 if(defenders.every(q=>q.out)){formation();grace=1.1;hint('Next three defenders',1)}
 let k=nearSeat(x,z),best=passIndex(x,z,Infinity,strict?heading:0);
 let can=k>=0&&kLock<=0;
 passCue.visible=best>=0||k>=0;
 if(passCue.visible)passCue.position.set(-45,.075,seats[k>=0?k:best].o.position.z);
 $('act').textContent=can?'KHO!':queued>0?'Ready…':'Kho';$('act').classList.toggle('ready',can);
 $('goal').textContent='Chaser  ·  '+(!strict?'Assisted':heading===0?'Choose direction':heading<0?(wideCourt()?'← Left':'↑ Upfield'):(wideCourt()?'Right →':'↓ Downfield'))+'  ·  '+chain+' passes';
 }else{
 x=u;z=w;
 // Plan to a reachable teammate ahead, or finish the run round the pole.
 let opposite=side*(x+45)<0,behind=(z-aiZ)*botDirection<-.22;
 let tx=x,tz=z,pass=-1,turn=false;
 if(opposite){
 let cost=Infinity;
 seats.forEach(({dir,o},i)=>{
 let sz=o.position.z;
 if(dir===side||botDirection*(sz-aiZ)<-.12)return;
 let path=Math.hypot(aiX+45,aiZ-sz)+Math.hypot(x+45,z-sz);
 if(path<cost){pass=i;cost=path}
 });
 if(pass>=0){tx=-45+side*.71;tz=seats[pass].o.position.z}
 else turn=true
 }else if(behind)turn=true;
 if(turn){tx=aiX;tz=botDirection>0?-6.98:-23.02}
 let len=Math.hypot(tx-aiX,tz-aiZ),step=Math.min(len,dt*speed);
 if(!botDirection&&Math.abs(tz-aiZ)>.08)botDirection=Math.sign(tz-aiZ);
 if(len>.001){
 runner.rotation.y=Math.atan2(aiX-tx,aiZ-tz);
 aiX+=(tx-aiX)*step/len;aiZ+=(tz-aiZ)*step/len
 }
 if(turn&&len-step<.04){botDirection=0;if(opposite){side=-side;aiX=-45+side*.68}}
 else if(pass>=0&&len-step<.23&&kLock<=0)giveKho(pass,true);
 if(Math.hypot(x-aiX,z-aiZ)<1.16&&grace<=0&&((aiX+45)*(x+45)>=-.03||Math.abs(aiZ+15)>7.7)){
 if(standalone)their++;miss();streak=0;grace=1.7;aiX=x<-45?-40:-50;aiZ=z<-15?-8:-22;side=aiX<-45?-1:1;botDirection=0;hint('Tagged • Play on',1)
 }else{streak+=dt;if(streak>=3){award();streak-=3}}
 runner.position.set(aiX,0,aiZ);runner.move(step/dt,dt);
 let wait=Math.max(cd,(32-stamina)/7);
 $('act').textContent=wait>0?wait.toFixed(1)+'s':'Burst';$('act').classList.toggle('ready',wait<=0);
 $('goal').textContent='Defender • '+Math.round(stamina)+'% energy'+(standalone?'':'  ·  '+points+'/'+target()+' pts')
 }
 halos[0].visible=true;halos[0].position.set(x,.084,z);
 defenders.forEach(({o},i)=>{let r=halos[i+1];r.visible=o.visible;r.position.set(o.position.x,.08,o.position.z)});
 $('year').textContent=(standalone?'YOU '+our+' : '+their+' CPU':spec[actType][0]+' '+points+'/'+target())+'   /   '+Math.ceil(roundTime-activeTime)+'s';
}
