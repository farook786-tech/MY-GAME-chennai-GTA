// Local economy. Import the previous checkpoint once, then keep spending separate from retries.
const ledger=new Map();
function account(){
 if(!ledger.has(role)){
  let rec;try{rec=JSON.parse(localStorage.getItem(worldKey+'.garage'))}catch{}
  ledger.set(role,rec||{money:profile().wallet||0,owned:[],jacket:'',gun:false,best:0})
 }
 return ledger.get(role)
}
function deposit(n){
 const a=account();if(n<0&&a.money< -n)return false;
 wallet=a.money=Math.max(0,a.money+n);
 try{localStorage.setItem(worldKey+'.garage',JSON.stringify(a))}catch{}
 return true
}
const items=[
 ['saffron','Saffron raincoat',250,'Golden jacket • Equipped on foot','#edaf27'],
 ['orchid','Orchid jacket',350,'Violet jacket • Equipped on foot','#a957d6'],
 ['sport','Kadal 250',650,'Sports bike • 94 km/h • Quick turns','#25e7ba',10],
 ['coupe','Coral GT',1200,'Sports car • 86 km/h • Rear wing','#ff6454',11],
 ['pulse','Pulse blaster',500,'Arcade weapon • 12 shots per charge','#74c9ff']
];
const available=i=>i<10||account().owned.includes(i===10?'sport':'coupe');
const capacity=()=>account().gun?12:8;
const onBike=i=>i===1||i===10;
function kit(){
 const a=account(),coat=items.find(o=>o[0]===a.jacket);
 costume.forEach(o=>o.material.color.set(coat?coat[4]:castList[episode?0:role].shirt));
 hero.userData.tint=coat?coat[4]:castList[episode?0:role].color;
 gun.children.forEach(m=>m.material.color.set(a.gun?'#47c8ff':'#263342'));
 tracer.material.color.set(a.gun?'#63ffff':'#ffcd53')
}
function shop(back=menu,msg='Win races or clear the harbour yard to earn rupees.'){
 deposit(0);state('store');$('store').hidden=false;
 $('storeTitle').textContent=nick(role)+'   /   ₹'+wallet;
 $('shopInfo').textContent=msg;$('stock').replaceChildren();
 for(const [id,title,price,description,col,i] of items){
  const a=account(),have=a.owned.includes(id),active=a.jacket===id||id==='pulse'&&a.gun;
  const row=document.createElement('button');row.style.setProperty('--paint',col);
  row.innerHTML='<span><b>'+title+'</b><small>'+description+'</small></span><strong>'+(have?(i?'Drive':active?'Unequip':'Equip'):'₹'+price)+'</strong>';
  row.onclick=()=>{
   if(!have){
    if(wallet<price)return shop(back,'Earn ₹'+(price-wallet)+' more to buy '+title+'.');
    a.owned.push(id);deposit(-price);fx(830,.2)
   }
   if(i){
    if(!have)return shop(back,title+' is yours. Tap Drive or find it in Garage.');
    if(story){const points=roads.flatMap(u=>cross.map(v=>[u,v])).sort((a,b)=>gap(a,userPos())-gap(b,userPos()));
     mount(i,...points.find(p=>rides.every((v,k)=>i===k||gap(p,loc(v))>5)),0)}
    else{roam();mount(i,...parking[i],0)}
    state('play');horn();return
   }
   if(id==='pulse'){a.gun=!a.gun;bullets=capacity();reloading=0}else a.jacket=active?'':id;
   deposit(0);kit();shop(back,title+(active?' removed.':' equipped.'))
  };$('stock').append(row)
 }
 $('storeBack').onclick=back
}
// Cinematic sequences. Choices stay on the device and carry across the three accounts.
let bonds={};try{bonds=JSON.parse(localStorage.getItem('bell.links.5'))||{}}catch{}
function remember(k,v){bonds[k]=v;try{localStorage.setItem('bell.links.5',JSON.stringify(bonds))}catch{}}
function sceneStory(frames,finish,tag='Chennai',i=0){
 const [art,speaker,line,options,sound]=frames[i];
 state('cinema');$('film').hidden=false;
 $('frameArt').className='panel'+art;
 $('filmStamp').textContent=tag+'   /   '+(i+1)+' of '+frames.length;
 $('filmSpeaker').textContent=cast(speaker);$('filmText').textContent=cast(line);
 $('filmActions').replaceChildren();$('filmBack').hidden=!i;
 const next=()=>i+1<frames.length?sceneStory(frames,finish,tag,i+1):finish();
 function actionButton(label,fn){let b=document.createElement('button');b.textContent=label;b.onclick=fn;$('filmActions').append(b)}
 if(options)for(const [label,run] of options)actionButton(label,()=>{run();next()});
 else actionButton(i===frames.length-1?'Continue →':'Next →',next);
 $('filmBack').onclick=()=>sceneStory(frames,finish,tag,i-1);
 $('filmBack').hidden=!i||!!frames[i-1][3];
 $('filmSkip').hidden=frames.slice(i).some(f=>f[3]);
 $('filmSkip').onclick=finish;
 $('film').scrollTop=0;
 if(sound)lineAudio(sound);
}
function nick(i){if(i===role)return playerName||castList[i].name;try{return localStorage.getItem(i?'secondBell.name.'+i:'secondBell.player.v1')||castList[i].name}catch{return castList[i].name}}
function opening(done){
 const a=nick(0),y=nick(1),v=nick(2);
 const frames=[
 [[0,'{player}  •  2017','“Miss, en height-ku yaarum enna team-la edukkala. Naan ball eduthuttu varavaa?”'],
 [0,'Coach','“Nee ground-ku veliya nikka pirakkala. Indha whistle-a pidi. Innikki team-a nee select pannu.”'],
 [0,'Coach  •  Ten years later','“Namma school ground-a vikka paakuraanga. Andha pazhaya match video-la original gate number irukku. Adhu dhaan namma proof.”',null,'coach:0'],
 [1,y,'“Gate-a kazhatti oru orange van-la ethittaanga. Un coach-oda camera-vum adhe van-la irukku. Naan photo eduthutten.”']],
 [[1,'{player}  •  Marina','“Amma kadaiya idikkumbodhu naan chinna ponnu. Oru photo kooda engakitta illa. Ippo school gate-a kazhatturaanga. Indha vaati en kaiyila camera irukku.”'],
 [1,'Tea seller','“Kannadiya paaru ma. Van number theriyudhu. Aana en ponnu andha garage-la vela seiraa. Ava mugam paper-la vara koodaadhu.”'],
 [2,v,'“Ava peru Revathi. En apprentice. Ava thappu pannala. Van saavi rendu irukku. Adha naan prove panren.”']],
 [[2,'Revathi  •  Garage','“Anna, police vaasalla nikkaraanga. Gate-a thirudina van unga perla irukkaam. Nethu raathiri enga irundheenga?”'],
 [2,'{player}','“Appa-va hospital-ku koottittu ponen. Saaviya owner-kitta kuduthutten. Appo indha second key eppadi vandhuchu?”'],
 [1,y,'“Naan photo eduthen. Driver mugam clear illa. Un logbook-um en photo-vum serndhaa unmai theriyum.”']]
 ][role];
 const picks=[['Call Vicky','Call Yazhini'],['Protect Revathi','Show Coach privately'],['Trust Revathi','Tell the inspector']][role];
 const answers=[
 [[2,v,'“Nee enna nambinadhe podhum. Van left side-la blue paint irukkum. Adha miss pannadha.”'],[1,y,'“Naan lighthouse-la wait panren. Nee van-a pidi. Case-a enga podraanga nu paakaren.”']],
 [[1,'Tea seller','“Nandri ma. Revathi shift slip-a unakku tharen. Kannadi-la irukkura number-a mattum photo edu.”'],[0,'Coach','“Original-a school safe-la vekkalaam. Mudhalla reflection-a photo edu. Apram tea kadaikku vaa.”']],
 [[2,'Revathi','“Naan ungalukku witness-aa varen. Bench-la key irukku. Adha eduthu ignition mark-oda compare pannunga.”'],[2,'Inspector','“Saaviya eduthu scratch-a check pannu. Matching proof irundhaa case-a thirumba open panren.”']]
 ][role];
 let last=[role,'',''];
 frames.push([role,'{player}', ['“Van kelambudhu. Yaar kitta help kekkalaam?”','“Indha photo-ve enakku per vaangi tharum. Aana Revathi velai?”','“Enna namburadhukku yaar irukkaa?”'][role],picks.map((name,n)=>[name,()=>{remember('first'+role,n);Object.assign(last,answers[n])}])],last);
 sceneStory(frames,done,'The night the gate disappeared')
}
function crossroad(done){
 const faces=[0,1,2],a=nick(0),y=nick(1),v=nick(2);
 const lines=[[2,v,bonds.first0===0?'“Annikki ellaarum enna thirudannu sonnaanga. Nee mattum enakku call panna.”':'“Yazhini edutha reflection illaama naan innum station-la iruppen.”'],
 [1,y,bonds.first1===0?'“Naan Revathi face-a crop pannitten. Ava kudutha slip-la time irukku.”':'“Coach safe-la original irukku. Oru copy thaan court-ku pogum.”'],
 [0,a,bonds.first2===0?'“Revathi varaa. Match video-la irukkura neramum shift time-um match aagudhu.”':'“Inspector saaviya verify pannitaaru. Video-la irukkura gate-um idhe dhaan.”']];
 const result=[role,'',''];
 lines.push([faces[role],'{player}','“Naalaikku notice otta poraanga. Innikki namma kaiyila oru choice.”',[['Publish the proof',()=>{remember('route'+role,0);Object.assign(result,[1,y,'“Naan faces-a maraichu print panren. Paper office-la meet pannalaam.”'])}],['Take it to court',()=>{remember('route'+role,1);Object.assign(result,[2,v,'“Original-a naan eduthuttu varen. Court gate-la wait pannu.”'])}]]],result);
 sceneStory(lines,done,'The three of us  /  Midnight')
}
function combinedEnd(){
 const all=castList.every((_,i)=>roleStorage(i).idx===24);
 let votes=[0,1,2].filter(i=>bonds['route'+i]===0).length;
 const press=all?votes>=2:bonds['route'+role]===0;
 const lines=[[1,nick(1),'“En photo-la gate therinjadhu. Aana adhu namma school-odadhu nu prove pannadhu un district match video.”'],
 [2,nick(2),'“Duplicate key-um Revathi shift log-um driver yaaru nu kaattiduchu. En mela irundha case close aachu.”'],
 [0,nick(0),press?'“Paper padichittu ooru motham court-ku vandhuchu. Pazhaya students witness-aa ninnaanga. Ground namakku thirumba kedaichiduchu.”':'“Seal panna original-a judge paarthaaru. Sale deed cancel aachu. Namma witnesses peru veliya pogala.”'],
 [3,'Saturday  •  2031','School gate thirumba thirakkudhu. Oru paiyan veliya nikkiraan. “Anna, naan short. Enna team-la eduppaangala?”'],
 [3,'Coach','“Moonu perum inga vaanga. Ivanukku badhil solla vendiyadhu neengadhaan.”']];
 const last=[3,'',''];
 lines.push([3,'{player}','Yaar mudhal whistle-a oodhuvaa?',[['Make him captain',()=>{remember('last'+role,0);Object.assign(last,[3,'The captain','Whistle-a avan kaiyila kuduthom. Avan team-la mudhalla choose pannadhu Coach-a. Moonu perum sirichom.'])}],['Let him choose',()=>{remember('last'+role,1);Object.assign(last,[3,'The photograph','“Innikki naan photo edukkaren!” Avan camera-la naanga moonu perum mudhal muraiyaa ore frame-la.'])}]]],last);
 if(all)lines.push([3,'Three lives  /  One ground','Monday photo class. Wednesday workshop. Saturday sports lab. Gate-la moonu saavi. Onnu kooda ini duplicate illa.']);
 sceneStory(lines,personalEnd,all?'All three stories complete':'The second bell')
}
const linesByLead=[
`Coach|Camera mattum thaan irukku. Card enga?|Ponaa pogattum, case-la seal irukku paaru. Gate number-oda match aagudhu!
Amma|Amma, indha school photo innum vechirukkiya?|Fees katta mudiyama azhudha naal nyabagam irukku. Appa receipt-a register-la vechaaru.
Professor|Sir, seal rendu vera maadhiri theriyudhe?|Oru moolaiya paaru. Pudhu seal-la date thappu. Yaar print pannaanga nu thedu.
Vicky|Avanga enna follow pannanga. Print safe-aa irukkuma?|Tea dabba keezha vechitten. Namma driver-a mattum kaanom.
Driver|Card neenga edutheengala?|Illa thambi. Helper-a kaapathu. Avan bayandhu odittaan.
Coach|Video-la pole maraikkudhu, miss.|Unna vida Nila adhigama matches record pannuvaa. Ava angle-la paaru.
Nila|Namma pesi evlo naal aachu. En match un phone-la innum irukka?|Un voice irundhuchu. Adhaan delete panna mudiyala. Aiyo, en bag vera van-la pogudhu!
Editor|Yen kadaisi frame mattum illa?|Kaasa kuduthavanukku adhu pidikkala. En car pinnadi vandhaa puriyum.
Inspector|Indha envelope podhaadhaa?|Nerla paatha oruthar irukkaaru. Avare pesa ready. Avara pathirama kootitu vaa.
Appa|Innum yen thoongala pa?|Nee bike-a niruthura satham kekkaama enakku thookam varaadhu.
Appa|Innikki dosa naan vaangi tharen. Special-aa sollunga.|Nee school bag kettappo rendu maasam wait panna vechen. Innikki enakku menu kudukkara.
Junior captain|Yaaru unna veliya poga sonnadhu?|Van-la vandha anna. Gate-la notice ottinaaru. Adutha school-kku poraaru.
Yazhini|Photo edutha time exact-aa theriyuma?|Time kekkura moonaavadhu call idhu. En peru kooda oru vaati kelu!
Yazhini|Oru nimisham phone-a silent panren.|Adhu podhum. Indha tea mudiyura varaikkum namma rendu per mattum.
Coach|Miss, garage address avangalukku therinjiduchu.|Pasanga ellam veetukku poittaanga. Medal bag-a mudhalla eduthuko.
Surveyor|Idhu unga kaiyezhuthu dhaane?|En peru. Aana en kai illa. Ledger-la page ezha paaru.
Yazhini|Interview save aachaa?|Current poiduchu. Oru battery kedaichaa kadaisi frame-a edukka mudiyum.
Vicky|Decoy pochu. Original enga?|Nee tea kudikkumbodhu muzhangai vechaye, andha dabba kulla.
Vicky|Kadhava yen thirandhu vecha?|Naan lock pannittu vandhen da. Spare key kaanom!
Junior captain|Video namakku edhiraa irukku. Kaattalaama?|Kaattunga anna. Poi solli indha ground-a eppadi kaapaatharadhu?
Yazhini|Court order vandhuduchu. Ippo enna photo?|Mudhalla en kaiya pidi. Indha sunset-a oru naal camera illaama paakalaam.
Yazhini|Rendu key edhukku?|Onnu namma veedu. Innoru key en studio. Saturday lab-ku Appa kitta oru surprise irukku.
Student|Veliya yen nikkara?|Anna, naan konjam short. Enna team-la eduppaangala?
Student|Indha whistle yaaroda theriyuma?|Ungalodadhu nu Coach sonnaanga. Naan oru vaati oodhalaama?`,
`Amma|Un kadai irundha edam enga ma?|Indha kallukku pakkathula. Nee photo eduthu vai. Naan sonnaa yaarum namba maataanga.
Editor|Number-a crop pannina naan photo thara maatten.|Appo un byline-um varaadhu. Proof sheet-a andha paiyan eduthuttu poittaan.
Vicky|Indha paint unga garage-la irukku. Yaar night shift?|Revathi. Ava peru veliya vandhaa ava velai poidum. Bus stop-la paaru.
Revathi|Naan record panna maatten. Nee sollu.|Saavi irundhadhu office-la. En shift slip-la time paarunga.
Engineer|Rendu camera-la rendu time. Edha nambaradhu?|Station duty log-a paaru. Oru clock pathu nimisham fast.
Coach|District final negative innum irukkaa?|Nee substitute-aa irundha naal dhaane? Team cover pinnadi irukku.
Nila|Un mugatha crop pannitu fence mattum use pannalaama?|Adhu podhum. Avan sirikkura part-a mattum enakku anuppu.
Headmistress|Oru naal portrait booth vekkalaama?|Pasanga fees katta mudiyaadhu ma. Print kaasu school kudukkum.
Engineer|Current illa. Exhibition cancel pannalaama?|Enna avasaram? Battery connect pannitten. Vaasala thora.
Engineer|Amma kadai pona naal-lendhu naan photo edukka aarambichen.|Ippo andha camera oru school-a kaapathum. Glass-la paaru. Adhe van!
Selvi|Akka unga photo venumaa?|En photo vendaam. Avanga edutha fence irundha edatha kaattu.
Surveyor|Rendu signature. Neenga rendu peraa vandheenga?|Naan mattum thaan. Gate register-a photo edu.
Editor|Revathi peru caption-la illa dhaane?|Nee sonna maadhiri eduthutten. Date mattum irukku. Print pannalaam.
Captain|Paper-la un team-a paathiya?|Akka, enga amma mudhal vaati naan aaduradha paathaanga.
Court clerk|Print podhuma?|Original negative venum. Un timestamp thaan mukkiyam.
Captain|Replay-la line clear-aa theriyudhaa?|Aama akka. Avangalukku point. Kai kudukkumbodhu oru photo edunga.
Amma|En peru padichiya ma?|Rendu paper vaanginen. Onnu enakku. Inn onnu un mudhal student-ku.
Engineer|Lab pakkathula oru photo school vekkalaam nu irukken.|Un peru potta board-a naan maattavaa?
Student|Unakku enna photo edukkanum?|Ellarum irukkaanga. Neenga mattum illa. Camera thareengala?
Student|Indha gallery yaar open panna poraanga?|Neenga camera kudutheengale. Naan dhaan!`,
`Engineer|Andha van-a nethu naan ottinen. Nee enna namburiya?|Saaviya paathen. Police kitta naam rendu perum serndhu pesalaam.
Appa|Indha bill-la unga initial onnu dhaan irukku.|Naan rendu poduven. Idhu namma invoice illa.
Revathi|Nee thaniyaa bayandhutiyaa?|Bayam dhaan. Aana naan mechanic. Enna assistant-nu sollaadheenga.
Revathi|Indha bus velai nee paaru. Naan tools tharen.|Appo mudhalla torch-a inga pidinga anna.
Driver|Unakku enna aachu?|En helper-a thedu. Locker key avan kitta irukku.
Engineer|School-la unna height vechu kindal pannen. Sorry da.|Adhu valichadhu. Innikki nee vandhu sonnadhum enakku mukkiyam.
Dealer|Indha auto Appa-odadhu. Evlo venum?|Engine start pannina pazhaya rate-ke tharen.
Appa|Auto-va thirumba vaangitten pa. Oru ride polaama?|Innikki naan passenger. Nee ottu.
Contractor|Kadan irukku. Aana logbook-a vikka maatten.|Appo en offer-a marandhudu. Photo edukkadha!
Yazhini|Photo-la blue patch irukku paaru.|Batch number kuduthaa delivery date-a naan kandupidikkaren.
Supplier|Dispatch list-a oru vaati kaattunga.|Manager adha eduthuttu kelambittaaru. Avar van-a pidi.
Revathi|Key thiruppavaa?|Ippo start pannunga. Indha thadavai report-la en peru podunga.
Driver|Brake leak aagudhu. Saaviya edunga.|Ledger ulla irukku. Naan wait panren. Nee spare eduthu vaa.
Selvi|Akka, recorder work aagudhaa?|Un apprentice sari pannittaa. En kural varudhu paaru.
Inspector|Right hand-la kattu. Left-la sign pannalaama?|Pannunga. Revathi witness-aa irukkaanga.
Referee|Laptop ready. Rendu perukkum kaattalaama?|Rendu captain-um inga varattum. Mudivu avanga edukkatum.
Painter|Board-la rendu peru podanum.|Rendu perukkum ore size ezhuthu dhaane?
Revathi|Salary pathi pesalaama?|Salary appuram. Partnership pathi pesalaam.
Student|Enna satham kekkudhu?|Belt satham anna. Naan paakkavaa?
Revathi|Indha spare key yaar kitta kudukkalaam?|Andha ponnu kitta kodunga. Inime ava thaan workshop-a thorappaa.`];
const encounters=new Map();
routes.forEach((route,i)=>{let j=0;const pairs=linesByLead[i].split('\n');for(const job of route)for(const s of job[2])if(s.type==='talk')encounters.set(s,pairs[j++].split('|'))});
function conversation(){
 const words=encounters.get(stage);if(!words)return false;
 let [who,ask,reply]=words;
 const face=who==='Vicky'?2:who==='Yazhini'?1:who==='Engineer'?0:role;
 const speaker=['Engineer','Yazhini','Vicky'].indexOf(who);
 if(speaker>=0)who=nick(speaker);
 const next=job()[2][step+1];
 const shots=[[role+4,'{player}',ask],[speaker<0?role:face+4,who,reply]];
 if(next)shots.push([role+4,'Next  /  '+next.where.toUpperCase(),next.title+'  •  '+next.line.replace(next.title+'. ','')]);
 sceneStory(shots,()=>{state('play');complete()},stage.title);
 return true
}
let race=null,waypoint=null;
const gates=[[-150,-60],[-210,-60],[-210,0],[-210,60],[-150,60],[-150,0]];
const districts=[['Marina',-1,41],['School',-60,30],['Harbour fight',-105,111],['West circuit',-150,0],['Garage',-90,60],['Clinic',-15,141],['Kho-kho',-45,-6],['Police',-105,21],['Army camp',-102,-99],['Press',-60,-30],['Court',-120,30]];
function raceMenu(){
 const best=account().best;
 card('WEST CHENNAI  /  360 M','West circuit','Six gold gates in order. Start driving to begin. Finish within 35 seconds for ₹800, otherwise earn ₹400.'+(best?' Best lap '+best.toFixed(2)+'s.':''),
 [...[1,2,0,10,11].filter(available).map(i=>[fleet[i],()=>{roam();mount(i,-150,0,0);race={i,n:0,time:0,running:false};objective=gates[0];navTimer=0;state('play');hint('Drive straight • Turn left at gate 1',4)}]),['Shop',()=>shop(raceMenu)],['Menu',menu]])
}
function navigateCity(dt){
 if(race){
  if(ride!==race.i||!bodywork[ride]){race=null;raceMenu();return}
  if(Math.abs(pace)>.1)race.running=true;
  if(race.running)race.time+=dt;
  if(gap(userPos(),objective)<7){
   fx(770,.2);navTimer=0;
   if(++race.n===gates.length){
    const {i,time}=race,a=account(),prize=time<=35?800:400;
    race=null;a.best=Math.min(time,a.best||Infinity);deposit(prize);
    card('Finish   /   +₹'+prize,time.toFixed(2)+' seconds',fleet[i]+'  •  Best '+a.best.toFixed(2)+'s  •  ₹'+wallet,[['Race again',raceMenu],['Shop',()=>shop(menu)],['Free roam',roam],['Menu',menu]]);return
   }
   objective=gates[race.n]
  }
  $('year').textContent='West circuit   /   '+race.time.toFixed(1)+' s';
  $('goal').textContent='Gate '+(race.n+1)+'/6   •   '+Math.ceil(gap(userPos(),objective))+' m   /   '+['Left ahead','Left ahead','Straight','Left ahead','Left ahead','Finish'][race.n];
  $('act').textContent='Quit race'
 }else{
  pursuitAI(dt);objective=waypoint.slice(1);
  $('goal').textContent=waypoint[0]+'   /   '+Math.ceil(gap(userPos(),objective))+' m';
  if(gap(userPos(),objective)<5){hint('Reached '+waypoint[0]);waypoint=null;hideStory();return}
 }
 marker.visible=ring.visible=true;marker.position.set(objective[0],0,objective[1]);gold.color.set(0xffbf41);
 arrow.position.y=3;arrow.rotation.y=t;traceRoad(dt);radar(...objective)
}
function cityMap(){
 state('atlas');$('atlas').hidden=false;
 const dest=story||race?objective:waypoint?.slice(1),back=()=>state('play');
 const ctx=$('plan').getContext('2d'),px=a=>2*(a+230),pz=b=>2*(b+170);
 ctx.fillStyle='#132d33';ctx.fillRect(0,0,510,680);ctx.fillStyle='#175e70';ctx.fillRect(476,0,34,680);
 ctx.fillStyle='#56737c';for(let a of allRoads)ctx.fillRect(px(a)-6,18,12,644);
 for(let b of cross)ctx.fillRect(26,pz(b)-6,444,12);
 function line(points,col,w){ctx.beginPath();for(let [u,v] of points)ctx.lineTo(px(u),pz(v));ctx.lineWidth=w;ctx.strokeStyle=col;ctx.stroke()}
 line([gates[5],...gates],'#ff815d',6);
 if(dest)line([userPos(),...aimPath(userPos(),dest)],'#ffd065',8);
 function pin(u,v,c,str){ctx.fillStyle=c;ctx.beginPath();ctx.arc(px(u),pz(v),17,0,7);ctx.fill();ctx.fillStyle='#081919';ctx.font='bold 21px Arial';ctx.textAlign='center';ctx.fillText(str,px(u),pz(v)+7)}
 const list=$('landmarks');list.replaceChildren();$('atlas').scrollTop=0;
 function option(s,fn){const b=document.createElement('button');b.textContent=s;b.onclick=fn;list.append(b)}
 $('mapNote').textContent=(race?'Gate '+(race.n+1):story?stage.title+' / '+locationLabel():waypoint?.[0]||'Pick a destination')+'  •  Cyan = you   /   Gold = route';
 option('Resume',back);
 if(!race){option('Shop',()=>shop(cityMap));option('Garage',()=>garage(cityMap))}
 if(!story&&!race){
  option('Race',raceMenu);option('Side stories',extras);
  if(waypoint){option('Travel now',()=>{land();mount(-1,...waypoint.slice(1),0);waypoint=null;hideStory();back()});option('Clear GPS',()=>{waypoint=null;hideStory();cityMap()})}
 }
 if(race)option('Quit race',()=>{race=null;raceMenu()});
 option('Menu',menu);
 districts.forEach(([name,u,v],i)=>{
  pin(u,v,'#fcf0d3',i+1);
  option((i+1)+'  '+name,()=>{if(race||story){$('mapNote').textContent=name+'   /   '+Math.round(gap(userPos(),[u,v]))+' m • Mission route locked';return}
   waypoint=[name,u,v];navTimer=0;objective=[u,v];cityMap()})
 });
 if(dest)pin(...dest,'#ffb233','★');pin(x,z,'#50fff1','↑↗→↘↓↙←↖'[(Math.round(yaw*4/pi)%8+8)%8]);
 $('mapClose').onclick=back
}
$('rad').onclick=()=>{if(mode==='play'&&free&&!field)cityMap()};
$('shopBtn').onclick=()=>shop();$('raceBtn').onclick=raceMenu;
