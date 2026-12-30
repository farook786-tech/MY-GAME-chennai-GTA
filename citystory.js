let story=false,step=0,seconds=0,wallet=0,stage=null,nav=[],navTimer=0,voiceTime=0,first=true,handleTime=0,tracked=0,coolOff=0,trail=[],parked=false,boost=100,turbo=false,braking=false,objective=null,awaitAction=false,boosted=false,chapterBanner=0,sceneTime=0;
let worldKey='sb.streets.4';
const quarry=buildTruck(6),pursuer=buildTruck(7),contact=human('#efc16c',true),bag=group(),fugitive=human('#ce4c2e',true);
part(bag,'#d97729',0,.36,0,.78,.58,.46);part(bag,'#282329',0,.41,0,.8,.06,.47);part(bag,'#23232a',0,.697,0,.27,.096,.11);
const actors=[quarry,pursuer,contact,bag,fugitive];
quarry.children.forEach(m=>{if(m.material?.color?.getHex()===0x28698c)m.material.color.set('#ff6022')});
const beacons=Array.from({length:19},()=>{let o=new T.Mesh(new T.CylinderGeometry(.133,.14,.04,8),new T.MeshBasicMaterial({color:0xffc35d}));S.add(o);return o});
let followRoute=[],leg=0,guide=[],cursor=0;
const gap=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),loc=o=>[o.position.x,o.position.z],userPos=()=>[x,z];
function hideStory(){
 actors.concat(beacons).forEach(o=>o.visible=false);
 for(let k of ['call','banner','drivePad'])$(k).hidden=true;
 turbo=braking=false;marker.visible=false;awaitAction=false
}
function stopJob(){dress(role);episode='';episodeSave=null;story=false;stage=null;hideStory()}
function profile(){try{return JSON.parse(localStorage.getItem(worldKey))||{}}catch{return {}}}
function checkpoint(){
 if(!story)return;
 const save={idx,step,wallet,seconds,x,z,yaw,ride,boosted,parkedRides:rides.map(o=>[o.position.x,o.position.z,o.rotation.y])};
 if(episode){episodeSave=save;return}
 try{localStorage.setItem(worldKey,JSON.stringify(save))}catch{hint('Storage unavailable',2)}
}
function mount(i,a,b,dir){
 land();ride=i;x=a;z=b;yaw=dir;pace=0;hero.visible=i<0||onBike(i);
 if(i>=0){rides[i].position.set(x,0,z);rides[i].rotation.y=-yaw;rides[i].visible=true;bodywork[i]=100}
}
function launch(brief=true){
 let data=episodeSave||profile();if(data.idx===jobs.length)return ending();
 reset();free=story=true;field=standalone=false;
 idx=data.idx||0;step=data.step||0;seconds=data.seconds||0;wallet=data.wallet||0;boosted=!!data.boosted;
 boost=100;
 if(data.x!==undefined)mount(data.ride,data.x,data.z,data.yaw);
 else if(role===1){mount(-1,0,32,0);rides[2].position.set(-2.7,0,32)}
 else if(role===2){mount(-1,-90,62,0);rides[9].position.set(-87.3,0,62)}
 else mount(1,0,39,0);
 if(Array.isArray(data.parkedRides))data.parkedRides.forEach(([a,b,h],i)=>{
 if(i!==ride&&rides[i]&&valid(a,b)){rides[i].position.set(a,0,b);rides[i].rotation.y=h}
 });
 state('play');deposit(0);kit();prepare();if(brief)chapter()
}
function ending(){combinedEnd()}
function personalEnd(){
 if(role)return roleFinale();
 let d=profile();
 card('Chennai   /   2031','One more mark','The school stays open. {player} and Yazhini hang the old doorframe at their free Saturday lab. Under the last pencil line, Amma writes “Made room for someone else.”\n\n'+Math.floor((d.seconds||0)/60)+' min in the city   •   ₹'+account().money+' saved',[['Free roam',roam],['Memories',()=>album(23,ending)],['Replay',()=>card('Story','Start over?','Only the engineer’s story will reset.',[['Cancel',ending],['Restart',()=>{try{localStorage.removeItem(worldKey);remember('route'+role,null);remember('first'+role,null)}catch{}launch()}]])],['Menu',menu]])
}
function radio(who,msg,duration=6){$('caller').textContent=cast(who);$('words').textContent=cast(msg);$('call').hidden=false;voiceTime=duration;
 if(episode)lineAudio(episode+':'+step);
 else if(!role&&!idx&&stage)lineAudio('coach:'+(step+1));else localRead(msg);
}
function title(str){$('banner').textContent=str;$('banner').hidden=false;chapterBanner=2.6}
function prepare(){
 hideStory();stage=job()[2][step];objective=places[stage.where].slice();navTimer=handleTime=tracked=coolOff=sceneTime=0;nav=[];trail=[];
 let [a,b]=objective;
 for(let o of actors)o.position.set(a,0,b);
 if(!episode&&role&&idx===0&&step<2){
   quarry.visible=true;
   if(role===1)quarry.position.set(step===0?1:-27,0,step===0?23:55);
   else quarry.position.set(-91,0,56);
 }
 contact.visible=['talk','collect'].includes(stage.type);bag.visible=stage.type==='take';
 if(episode==='yaz'&&step===2){contact.visible=true;contact.position.set(a+1.6,0,b)}
 if(stage.type==='fight'){
 rivals.forEach((q,i)=>{q.o.position.set(-105+3*(i-1),0,103-i*2);q.life=100;q.knock=0;q.timer=1+i;q.o.visible=true});bullets=capacity();reloading=0
 }
 if(['tail','chase','foot'].includes(stage.type)){
 let nx=clamp(Math.round(a/30)*30,-120,0),nz=clamp(Math.round(b/30)*30,-150,150);
 let sx=nx<=-60?60:-60,sz=nz<0?60:-60;
 if(stage.type==='foot'){sx/=2;sz/=2}
 followRoute=[[nx,nz],[nx,nz+sz],[nx+sx,nz+sz],[nx+sx,nz],[nx,nz]];
 if(stage.type==='chase'&&idx===0){followRoute=[[0,19],[0,-60],[-60,-60],[-60,60],[0,60]]}
 let o=stage.type==='foot'?fugitive:quarry;o.visible=true;o.position.set(followRoute[0][0],0,followRoute[0][1]);leg=1;parked=true;objective=loc(o);
 if(gap(userPos(),objective)<8){o.position.z+=Math.sign(sz)*14;objective=loc(o)}
 }
 if(stage.type==='escape'){
 trail=[userPos()];pursuer.visible=true;
 let options=[[x,z+14],[x,z-14],[x-14,z],[x+14,z]];
 let p=options.find(a=>valid(...a,1.15))||[x,z];pursuer.position.set(p[0],0,p[1]);
 }
 chapterBanner=0;
 radio(job()[1],stage.line);hint(instruction(),6);
 checkpoint()
}
function complete(){
 if(!story||mode!=='play')return;
 let last=stage;step++;fx(640,.19);
 if(step===job()[2].length){
 if(episode)return episodeEnd();
 let bonus=600+idx*80;deposit(bonus);idx++;step=0;health=100;boost=100;
 if(ride>=0)bodywork[ride]=100;
 checkpoint();hint('Mission complete   +₹'+bonus+'   •   Saved',3);
 if(idx>=jobs.length){stopJob();ending();return}
 prepare();chapter(bonus);return
 }else if(last.type==='collect')hint('Passenger aboard',2);
 prepare()
}
function aimPath(from,to){
 // Calculate a short route along the road grid, clipping only visible shortcuts.
 const clear=(a,b)=>{let n=Math.ceil(gap(a,b)/2);for(let i=1;i<n;i++)if(!valid(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,1.12))return false;return true};
 if(clear(from,to))return [to];
 function corners(p){
 let out=[];for(let a of allRoads)for(let b of cross){let n=[a,b];if(gap(p,n)<40&&clear(p,n))out.push(n)}
 if(!out.length)out.push([clamp(Math.round(p[0]/30)*30,-120,0),clamp(Math.round(p[1]/30)*30,-150,150)]);
 return out
 }
 let start=corners(from),end=corners(to),best=Infinity,path=[to];
 for(let a of start)for(let b of end){
 let n=gap(from,a)+gap(to,b)+Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1]);
 if(n<best){best=n;path=[a,[a[0],b[1]],b,to]}
 }
 return path.filter((a,i)=>i===path.length-1||gap(a,path[i+1])>.8)
}
function traceRoad(dt){
 navTimer-=dt;
 if(navTimer<=0){nav=aimPath(userPos(),objective);navTimer=.25}
 let last=userPos(),i=0,remain=2.4;
 for(let p of nav){
 let d=gap(last,p);while(remain<d&&i<beacons.length){
 let beacon=beacons[i++];beacon.visible=true;beacon.position.set(last[0]+(p[0]-last[0])*remain/d,.108,last[1]+(p[1]-last[1])*remain/d);remain+=2.7
 }remain-=d;last=p
 }
 while(i<beacons.length)beacons[i++].visible=false
}
function moveTo(o,p,v,dt){
 let a=p[0]-o.position.x,b=p[1]-o.position.z,d=Math.hypot(a,b),step=Math.min(d,dt*v);
 if(d>.001){o.position.x+=step*a/d;o.position.z+=step*b/d;o.rotation.y+=wrap(Math.atan2(-a,-b)-o.rotation.y)*Math.min(1,dt*9)}
 return d-step<.1
}
function follow(dt,type){
 let walk=type==='foot',tailing=type==='tail',o=walk?fugitive:quarry,d=gap(userPos(),loc(o));
 if((idx||step||Math.abs(pace)>.5||!parked)&&d<(walk?13:37)&&(walk?ride<0:ride>=0))parked=false;
 if(d>48)parked=true;
 let v=walk?3.05:tailing?6.5:idx===0?6:8.5;
 if(!parked&&moveTo(o,followRoute[leg],v,dt))leg=(leg+1)%followRoute.length;
 if(walk)o.move(parked?0:v,dt);
 objective=loc(o);
 if(tailing){
 if(ride>=0&&!parked&&d>=6&&d<=36)tracked+=dt;
 return tracked>=12
 }
 return (walk?ride<0:ride>=0)&&d<(walk?2.4:5.7)&&!parked
}
function pursuit(dt){
 let last=trail[trail.length-1]||userPos();
 if(gap(last,userPos())>1.4)trail.push(userPos());
 if(trail.length>100)trail.shift();
 if(trail.length>1&&moveTo(pursuer,trail[0],7.65,dt))trail.shift();
 flashLights(pursuer);let dist=gap(loc(pursuer),userPos());
 if(dist>26)coolOff+=dt;else coolOff=Math.max(0,coolOff-dt);
 if(dist<3.7&&sceneTime>3&&ride>=0)hurt(7,'Patrol contact');
 objective=loc(pursuer);
 return coolOff>3.4
}
function mission(dt){
 if(mode!=='play'||!story)return;
 seconds+=dt;sceneTime+=dt;chapterBanner-=dt;voiceTime-=dt;
 $('banner').hidden=chapterBanner<=0;$('call').hidden=voiceTime<=0;
 let type=stage.type,done=false,close=false,label='',d=gap(userPos(),objective);
 if(['tail','chase','foot'].includes(type))done=follow(dt,type);
 if(type==='escape')done=pursuit(dt);
 if(type==='fight'){
  let gateDistance=Math.hypot(x+105,z-96);
  done=rivals.every(q=>q.life<=0);
  if(!episode&&gateDistance<3.4&&ride<0&&rivals.every(q=>q.life===100)){
    done=true;hint('Quiet entry  /  +₹350',3);deposit(350);
    rivals.forEach(q=>{q.life=0;q.o.visible=false})
  }
 }
 if(type==='drive'||type==='collect'){close=d<6&&ride>=0&&grounded&&Math.abs(pace)<3.5;label=type==='drive'?'Arrive':'Board'}

 if(type==='talk'||type==='take'||type==='photo'){
 close=d<(type==='photo'?(role===1&&!episode?13:8):4.6)&&ride<0;
 label=type==='talk'?'Talk':type==='take'?'Pick up':role===2&&!episode&&checkScenes[2][idx+'.'+step]?'Inspect':'Photo';
 if(close)contact.rotation.y=Math.atan2(objective[0]-x,objective[1]-z)
 }
 awaitAction=close;
 if(done){complete();return}
 d=gap(userPos(),objective);
 let needRide=['chase','tail','escape','collect','drive'].includes(type)&&ride<0;
 let needFoot=['take','talk','photo','foot','fight'].includes(type)&&ride>=0&&d<14;
 let sub=ride>=0&&bodywork[ride]<=0?'Phone → Call a bike':needRide?'Phone → Call a bike':needFoot?'Stop & exit':label&&ride>=0&&d<6&&!close?'Brake → '+label:type==='tail'?((d<6?'Back off':d>36?'Close in':'Stay 6–36 m away')+' · '+Math.floor(tracked)+'/12s'):type==='escape'?('Open a 26 m gap · '+Math.round(coolOff/3.4*100)+'%'):type==='fight'?(objective[1]===96?'North entrance':rivals.filter(q=>q.life>0).length+' guards'):close?label+' now':Math.ceil(d)+' m';
 $('year').textContent=episode?'SIDE  /  '+job()[0]:(idx+1)+' / '+jobs.length+'   •   '+job()[0]+'   /   ₹'+wallet;
 $('goal').textContent=(step+1)+'/'+job()[2].length+'  '+stage.title+'  ·  '+sub;
 if(close)$('act').textContent=label;
 $('act').classList.toggle('ready',close);
 if(type==='take'||type==='talk'||type==='photo'){
  if(needFoot&&Math.abs(pace)>4) $('goal').textContent=stage.title+'  ·  Brake → Exit';
  else if(ride<0&&!close&&d>35&&nearest()<0)$('goal').textContent+=' • Phone → Call a bike'
 }
 marker.visible=type!=='fight'||objective[1]===96;marker.position.set(objective[0],0,objective[1]);ring.visible=type!=='escape';arrow.position.y=(quarry.visible||pursuer.visible?3.8:2.8)+Math.sin(t*3)*.16;arrow.rotation.y=t;
 gold.color.set(type==='escape'?0xff4949:0xffbf41);
 if(type!=='escape')traceRoad(dt);
 radar(...objective)
}
function interact(){
 if(!story||!awaitAction)return false;
 if(stage.type==='drive'||stage.type==='collect'){if(ride<0||Math.abs(pace)>=3.5)return false;pace=0;complete();return true}
 if(ride>=0)return false;
 if(stage.type==='talk'){hero.rotation.y=Math.atan2(x-objective[0],z-objective[1]);if(conversation())return true}
 if(stage.type==='photo'&&inspectClue())return true;
 if(stage.type==='photo'){noise(.08,4300,.61);noise(.1,3000,.32,.105);$('veil').animate?.([{background:'#fff'},{background:'transparent'}],{duration:350});fx(260,.07)}
 complete();return true
}
function album(i,back){
 let ch=role?['Chapter '+(i+1),routes[role][i][0],castList[role].job,stories[role][i]]:book[i],limit=Math.min(23,profile().idx||0),buttons=[['Back',back]];
 if(i>0)buttons.push(['Previous',()=>album(i-1,back)]);
 if(i<limit)buttons.push(['Next',()=>album(i+1,back)]);
 card('Memories  /  '+ch[0]+'  •  '+ch[2],ch[1],ch[3],buttons)
}
function phone(){
 if(!story)return cityMap();
 pace=0;
 let go=()=>state('play');
 let options=[['Return',go],['Edit name',()=>identify(phone,true)],['Memories',()=>album(Math.min(idx,23),phone)],['Call a bike',()=>{let spots=[[x+3,z],[x-3,z],[x,z+3],[x,z-3],[x,z]].filter(a=>valid(...a,1));let a=spots.find(p=>rides.every((v,i)=>i===1||gap(p,loc(v))>vehicleRadius[i]+.8));if(!a){go();hint('Move towards the road and call again',3);return}mount(1,...a,yaw);go()}],['Retry checkpoint',()=>launch(false)],['Story recap',()=>chapter(0,phone)]];
 options.push(...(!episode?[['Replay opening',()=>opening(phone)]]:[]),['City map',cityMap],['Shop',()=>shop(phone)],['Replay call',()=>{go();radio(job()[1],stage.line,8)}],['Garage',()=>garage(phone)]);if(episode)options.splice(2,1);if(episode)options.splice(options.findIndex(o=>o[0]==='Story recap'),1);options.push(...skillOptions());if(stage.type==='fight'&&!episode)options.push(['Quiet entrance',()=>{go();objective=[-105,96];navTimer=0;radio('Vicky','Use the north entrance on foot. Keep your weapon down.',7)}]);
 if(wallet>=900&&!boosted)options.push(['Tune engine ₹900',()=>{boosted=true;deposit(-900);checkpoint();go()}]);
 if(wallet>=250)options.push(['Repair & heal ₹250',()=>{deposit(-250);health=100;if(ride>=0)bodywork[ride]=100;checkpoint();go()}]);
 card('{player}   /   ₹'+wallet+'   •   '+Math.floor(seconds/60)+' min',job()[0],job()[1]+'  —  '+stage.line+'\n\n'+stage.title+'   /   '+locationLabel()+'\n'+instruction(),options)
}

const chapterText=[
 "Chennai, 2006-la porandhen. En height pathi school-la neraya kindal pannanga. “Un vegatha paaru,” nu Coach enna Kho-kho team-la serthaanga. Ippo andha ground-a vikka poraanga.",
 "Camera kedaichiduchu. Aana memory card enga? Van-a pona vaaram ottina driver Vicky. Avan police-kitta pesa ready.",
 "Vicky kudutha copy-la school land number irukku. Adha verify panna en pazhaya register venum. Anju varaikkum CBSE fees katta Amma raathiri full-aa thaichaanga. Appa andha receipts-a innum vechirukkaaru.",
 "Marks koranjadhum school enakku TC kuduthanga. Pudhu school-la thaan Coach-a sandhichen. Andha ground-a kaapaatha ippo oru clue irukku. Camera case-la blue paint. Vicky garage-la adhe colour.",
 "Contractor-a follow pannom. Aana avan driver-a bus stop-la vittutu poitaan. Driver safe-aa irundha thaan card enga nu theriyum.",
 "Driver-oda helper kudutha key-la “9” nu irukku. Harbour locker-la thaan card. Guards-kitta sandai vendaamna Phone-la Quiet entrance select pannu.",
 "Card kedaichiduchu. Naan zonal, district win panni state-ku select aanen. Corona-la tournament ninnuduchu. Andha kadaisi match video-la ground fence theriyudhu. Innoru angle venum.",
 "Lockdown-la Nila kooda daily call. College varaikkum love pannom. Ippo rendu perum vera vazhila porom. Ava phone-la irundha original clip-a kudukka Chennai vandhirukkaa.",
 "Nila video-la full fence theriyudhu. Paper-la potta clip-la andha part-a cut pannirukkaanga. Editor-kitta yaar kaasu kuduthaanga?",
 "Envelope-la municipal seal. Inspector-kitta oru witness irukkaaru. Avar pesuradha record panna studio-ku kootitu poganum.",
 "Appa enna doctor-a paakanumnu aasa pattaaru. Bio kedaikkaama school maathinen. 11th-la bunk panni maatikitten. Marks kammi. NEET, JEE rendum clear aagala. Ippo AI engineer-aa vaangura mudhal sambalam. Ammakku oru surprise.",
 "Veetla ellarum sirichittu irundhom. Appo Coach call. Pasangala ground-a vittu veliya poga solli notice vandhirukku. Yaar anuppinaanga nu kandupidikkanum.",
 "12th annual day-la naan aadina dance-a photo eduthadhu Yazhini. Ippo ava photographer. Fence-a maathina raathiri edutha photo ava kitta irukku.",
 "Yazhini photo-la van number clear-aa theriyudhu. Yaaro backup-a thedi garage-kulla vandhirukkaanga. Vicky phone edukka maatraan.",
 "Innikki raathiri ground-a kaali panna poraanga. Team kit, medals, school records ellam safe-aa eduthu vekkanum. Amma veetla idam senjirukkaanga.",
 "Surveyor solraaru, “Sale deed-la irukkuradhu en kaiyezhuthu illa.” Original ledger-la yaar peru irukku nu paakkanum.",
 "Ledger police kitta irukku. Aana witness interview naduvula power cut. Recorder-la save aana kadaisi frame-a recover panna oru technician venum.",
 "Original proof ready. Press office varaikkum namma pinnadi varavangala thisai thiruppanum. Inspector oru empty case vechirukkaaru.",
 "Plan work aachu. Aana garage key missing. Vicky-a yaaro harbour-ku kootitu poitaanga. Avana mudhalla kandupidikkanum.",
 "Vicky statement ready. Court-ku original card-um venum. Namma munnaadi fake copy poi sera koodaadhu.",
 "Court decision vara varaikkum juniors-ku oru match. Current pochu. College second year-la naan senja offline replay app ippo use aagum. Laptop-a eduthuttu vaa.",
 "Replay paarthadhum namma captain point-a opposite team-ku kuduthaan. Yazhini andha handshake-a capture pannittaa. Ippo court order-a vaangi unmaiya publish pannalaam.",
 "Ground school-kku thaan! Yazhiniyum naanum serndhu oru veedu eduthom. Ava studio pakkathula free Saturday lab aarambikka porom. Amma oru pazhaya porula kondu vara sonnaanga.",
 "2031. Appa en height-a pencil-la mark panna doorframe ippo lab vaasalla irukku. Oru paiyan veliya nikkiraan. “Anna, naan konjam short. Enna team-la eduppaangala?”"
];

function locationLabel(){
 return ({light:'Lighthouse',pier2:'Fishing boats',roof:'Harbour gate',field:'School ground',press:'Print shop',station:'Police station',tea:'Tea shop',beach:'Marina Beach',bus:'Bus stop',office:'Survey office'})[stage.where]||stage.where.toUpperCase()
}
function instruction(){
 if(!episode&&stage.type==='photo'){
  if(role===1)return '13 m lens • Exit → Photo. Phone-la Contact sheet paaru.';
  if(role===2&&checkScenes[2][idx+'.'+step])return 'Vandiya niruthu. Exit → Inspect. Fault-a kandupidi.'
 }
 return ({
 chase:'Stick ↑ or W to drive. Orange van-kitta 5 m varaikkum po.',
 take:'Gold dots-a follow pannu. Exit → bag pakkathula Pick up.',
 talk:'Gold ring pakkathula Exit. Nadandhu poi Talk press pannu.',
 photo:'Exit first. Gold ring-kulla nadandhu poi Photo press pannu.',
 foot:'Exit → Run. Avan pakkathula 2 m varaikkum po.',
 drive:'Gold dots follow pannu. Brake → Arrive tap pannu.',
 collect:'Vehicle-la gold ring-kulla Brake pannu. Board tap pannu.',
 tail:'Van pinnadi 6–36 m gap-la 12 seconds drive pannu.',
 escape:'Red patrol-a vittu 26 m thalli 4 seconds drive pannu.',
 fight:episode?'Hold Fire to shoot • 8 shots • Auto reload':'Phone → Quiet entrance. North gate-ku nadandhu po.'
 })[stage.type]
}
function chapter(bonus=0,back=null){
 if(!episode&&!back&&step===0){
  if(!idx&&bonds['first'+role]==null)return opening(()=>chapter(bonus));
  if(idx===11&&bonds['route'+role]==null)return crossroad(()=>{prepare();chapter(bonus)})
 }
 const prologue=!role&&idx===0&&step===0;
 const proceed=()=>{pace=0;state('play');radio(job()[1],stage.line,8);hint(instruction(),6)};
 const brief=()=>card('Chennai  /  '+locationLabel()+'  •  '+(step+1)+' of '+job()[2].length,
 stage.title, (prologue?'Coach: “{player}, namma ground school-ukku sondham nu prove panna pazhaya video venum. Camera-va orange van-la thookittu poraanga!”':stage.line)+'\n\n'+instruction(),
 [[prologue?'Start chase →':'Play →',proceed],['Back',()=>chapter(bonus,back)]]);
 card((bonus?'Saved  +₹'+bonus+'   /   ':'')+'Chapter '+(idx+1)+' of 24  •  '+(prologue?'{player}':job()[1]),
 prologue?'En ground, en kadhai':job()[0],(deliveries.includes(stage)?stage.line+'\n\nAdhukku appuram… ':'')+stories[role][idx],
 back?[['Back',back]]:[[prologue?'Coach calls →':'Next objective →',brief],['Play now',proceed],['Menu',menu]]);if(prologue)lineAudio('coach:0')
}

// Standalone episodes share the driving and combat rules, never the campaign save.
let episode='',episodeSave=null;
const sideJobs={
 vicky:['Harbour rescue','Vicky',[
 yard('Macha, harbour-la maatikitten. Moonu peru vazhiya marachittu nikkaraanga.'),
 item('harbour','Take the evidence','Super da! Andha pai-la thaan aadhaaram irukku. Adha eduthuttu vaa.'),
 rescue('roof','Pick up Vicky','Naan gate-kitta nikkaren. Vandiya kondu vaa, ingendhu kelambalaam.'),
 lose('roof','Macha, pinnaadi oru vandi varudhu! Nammala vida maataanga pola!'),
 drive('tea','Reach the tea stall','Appaada! Oru vazhiya thappichom. Vaa, kadaiyila poi oru tea kudikkalaam.')]],
 yaz:['Marina date','Yazhini',[
 rescue('studio','Pick up Yazhini','Innaikku camera-ku leave. Ennai koottittu kadarkaraikku poriya?'),
 drive('beach','Drive to Marina','Idho vandhutten. Kadarkarai varaikkum konjam medhuvaa pogalaama?'),
 photo('beach','Take a sunset photo','Inga niruthu. Andha velichathula namma rendu perum oru photo eduthukkalaam.'),
 meet('light','Walk to the lighthouse','Unkooda irukkumbodhu neram porathe theriyala. Naalaikkum varuviya?')]]
};
const deliveries=[drive('press','Deliver the photo','Yazhini newsroom-la wait panraa. Photo print aana witnesses varuvaanga.'),drive('court','Protect the witness','Vicky court gate-la irukkaan. Sealed copy-a avan kitta kodu.')];
function job(){
 if(episode)return sideJobs[episode];
 const j=routes[role][idx],branch=bonds['route'+role];
 if(idx===11&&branch!=null)return [j[0],j[1],[deliveries[branch],...j[2]]];
 return j
}
function extras(){
 card('Chennai  /  Side stories','One evening in Chennai','Play as the engineer in these two side stories. Vicky needs help at the harbour. Yazhini wants an evening away from work. Pick either story. Your main checkpoint stays safe.',
 [['Harbour rescue',()=>episodeIntro('vicky')],['Marina date',()=>episodeIntro('yaz')],['Drive a vehicle',()=>garage(menu)],['Menu',menu]])
}
function episodeIntro(id){
 const rescue=id==='vicky';
 card('Side story  /  '+sideJobs[id][1],sideJobs[id][0],
 rescue?'Vicky-a kaapaathu. Red markers thaan rivals. Fire targets the closest rival. Hold to shoot, or use Punch nearby. After the yard is clear, pick up the bag and take the truck to the gate.':'Yazhini studio pakkathula wait panraa. Car-la gold ring-kulla brake pannu. Marina-la oru photo eduthuttu rendu perum lighthouse varaikkum nadandhu polaam.',
 [['Start →',()=>{
  roam();dress(0);episode=id;story=true;step=seconds=0;deposit(0);kit();idx=rescue?5:12;episodeSave=null;
  if(rescue){mount(-1,-105,111,0);rides[9].position.set(-102,0,112)}
  else mount(2,-90,0,0);
  state('play');prepare()
 }],['Back',extras]])
}
function episodeEnd(){
 let id=episode;deposit(500);stopJob();pace=0;
 if(id==='vicky'){
 card('Harbour rescue  /  +₹500','Tea with Vicky','“Enna da, tea-ku ivlo risk eduthom?” Vicky sirikkiraan. Evidence safe. Rendu tea, oru bench, adutha adventure-ku konjam time.',[['Marina date',()=>episodeIntro('yaz')],['Free roam',roam],['Menu',menu]]);
 }else{
 const dateEnd=tea=>{card('Marina  /  +₹500',tea?'Two teas, tomorrow':'A photograph for two',tea?'“Naalaikku idhe neram. Aana indha thadavai tea ennoda selavu!”':'You send her the photo. She makes it her wallpaper. “Indha moment-a marakka maatten.”',[['Harbour rescue',()=>episodeIntro('vicky')],['Free roam',roam],['Menu',menu]]);if(tea)lineAudio('yaz:4')};
 card('Yazhini  /  Marina','Naalaikkum varuviya?','The lighthouse comes on. Yazhini puts her camera away and waits for your answer.',[['Tea tomorrow?',()=>dateEnd(true)],['Send our photo',()=>dateEnd(false)]]);
 lineAudio('yaz:3')
 }
}
function garage(back){
 card('Garage  /  '+fleet.filter((_,i)=>available(i)).length+' rides','Choose your ride','Select a vehicle. Use the left stick to accelerate and turn. Hold Brake to stop. Tap Exit to walk.',
 [...fleet.map((n,i)=>[n,()=>{
  if(!story){roam();mount(i,...parking[i],0)}
  else{
   let nearby=roads.flatMap(a=>cross.map(b=>[a,b])).sort((a,b)=>gap(a,userPos())-gap(b,userPos()));
   let position=nearby.find(p=>rides.every((o,j)=>j===i||gap(p,loc(o))>5));
   mount(i,...position,0)
  }
  state('play');hint(fleet[i]+'  •  ↑ Drive  /  ↓ Reverse',3);horn()
 }]).filter((_,i)=>available(i)),['Shop',()=>shop(()=>garage(back))],['Back',back]])
}
