// Three connected accounts of the same school-ground case.
const castList=[
 {name:'Arun',job:'AI engineer',color:'#ff9956',shirt:'#bd542a',title:'The stolen frame',blurb:'Coach gave me a place on the team. Now I have to save our ground.',key:'sb.streets.4'},
 {name:'Yazhini',job:'Photojournalist',color:'#64e2d2',shirt:'#137c7f',title:'The reflection',blurb:'I caught a theft in a reflection. I have to prove it without exposing my witness.',key:'sb.streets.4.yazhini'},
 {name:'Vicky',job:'Mechanic',color:'#94bbff',shirt:'#305692',title:'The wrong key',blurb:'I returned the van before the theft. Someone copied my key and framed me.',key:'sb.streets.4.vicky'}
];
const routes=[jobs],stories=[chapterText];
let role=0;
const checkScenes={
 1:{
 '0.0':['The van is behind you. Which part of the frame actually shows it?',['The lighthouse','Tea shop window','School jersey'],1,'The reflection shows part of a plate. The tea seller saw the rest.'],
 '2.4':['The editor wants the van cropped out. Which copy do you keep as proof?',['Uncut original','Cropped front page','A screenshot'],0,'The full frame keeps the plate and the shop clock together.'],
 '5.2':['The wall clock reads 8:00. The camera reads 8:10. What goes in your caption?',['8:10 sharp','9:00 sharp','8:00 with clock offset noted'],2,'The duty log can confirm the time.'],
 '7.4':['Nila agreed to share the fence detail, but asked to stay anonymous.',['Publish her selfie','Crop to the fence','Print her name'],1,'The boundary is clear and Nila stays out of the picture.'],
 '13.2':['Selvi agrees to the fence photo only. What do you publish?',['The empty boundary','Her address','Her portrait'],0,'She trusts you with the rest of her story.'],
 '17.3':['Which proof can go to print without breaking your promise?',['The original shift list','The signed time sheet','The redacted caption'],2,'The source stays safe. The dates remain visible.'],
 '20.2':['The captains disagree. Which image answers where the foot landed?',['The crowd','The wide shot with the line','The scoreboard'],1,'Both teams see the same frame before the decision.']
 },
 2:{
 '0.1':['The van started without a broken lock. What should you compare?',['Seat fabric','Tyre tread','Both workshop keys'],2,'The spare has fresh file marks. Someone made a copy.'],
 '3.4':['The belt is on. The bus still squeals. What should Revathi inspect?',['Belt alignment','Window glass','The radio'],0,'Revathi spots a loose pulley and gets the bus ready.'],
 '9.4':['The old auto stalls at idle. Which part did you bring to check?',['Headlamp','Carburettor','Mirror'],1,'The engine settles into its old rhythm.'],
 '14.4':['The school bus has lights but will not crank. What did you replace?',['Tyres','Wiper','Starter motor'],2,'The engine catches. Revathi signs off the inspection.'],
 '15.4':['The repaired brake line still leaks. What now?',['Keep the car parked','Drive faster','Ignore it'],0,'You stop the car leaving until Revathi confirms a dry line.'],
 '23.3':['Your student hears the same squeal as Revathi did. What should she check first?',['Paint','Belt alignment','Horn'],1,'She finds the fault herself. Pass her the spare key.']
 }};
function inspectClue(){
 const test=!episode&&checkScenes[role]?.[idx+'.'+step];
 if(!test)return false;
 const [question,answers,right,result]=test;
 if(role===1){noise(.08,4200,.57);noise(.12,3300,.36,.12);$('veil').animate?.([{background:'#fff'},{background:'transparent'}],{duration:310})}
 const draw=(retry=false)=>card(role===1?'Yazhini  /  Contact sheet':'Vicky  /  Workshop log',stage.title,(retry?'Look again.  ':'')+question,
 answers.map((label,i)=>[label,()=>{if(i!==right){fx(120);draw(true);return}
 card('Clue confirmed',answers[i],result,[['Continue →',()=>{state('play');complete()}]])}]).concat([['Back',()=>state('play')]]));
 draw();return true
}
function roleFinale(){
 const photographer=role===1;
 card('Chennai  /  2031   •   '+castList[role].job,photographer?'Both sides of the lens':'A name on the board',
 photographer?'“Akka, konjam siringa!” My first student takes my portrait. The ground is safe. Selvi and Revathi open our free photography school. The first print on the wall carries her credit, not mine.':'Revathi opens the shutters. Two names painted above the door, a row of toolboxes below. Appa arrives in his old auto. “Inime yaaru boss?” he asks. We point to the students.',
 [['Choose another story',()=>{menu();showCast()}],['Memories',()=>album(23,roleFinale)],['Replay',()=>card('Replay','Start again?','Only this character’s progress will reset.',[['Cancel',roleFinale],['Restart',()=>{try{localStorage.removeItem(worldKey);remember('route'+role,null);remember('first'+role,null)}catch{}launch()}]])],['Menu',menu]])
}
function roleStorage(i){try{return JSON.parse(localStorage.getItem(castList[i].key))||{}}catch{return {}}}
function showCast(){
 const panel=$('castPanel');panel.hidden=false;
 $('castGrid').replaceChildren();
 castList.forEach((c,i)=>{
  const d=roleStorage(i),button=document.createElement('button');
  button.className='portrait';button.style.setProperty('--accent',c.color);button.style.setProperty('--slot',(i*50)+'%');
  button.innerHTML='<span class="photo"></span><span class="bio"><small>'+c.job+'</small><strong>'+c.name+'</strong><span class="hook">'+c.blurb+'</span><span class="progress">'+(d.idx===24?'View ending':d.x!==undefined?'Resume · '+(d.idx+1)+' / 24':'24 chapters')+'  →</span></span>';
  button.onclick=()=>{panel.hidden=true;chooseRole(i);menu();identify(launch)};
  $('castGrid').append(button)
 })
}
const gear=castList.map(()=>group(hero.pose.spine)),headGear=castList.map(()=>group(hero.pose.head));
const costume=[];
hero.traverse(o=>{if(o.material?.color?.getHexString()==='bd542a')costume.push(o)});
const oldPack=hero.pose.spine.children.find(o=>o.isGroup&&o.position.z===.172);
const oldStraps=hero.pose.spine.children.filter(o=>o.material?.color?.getHexString()==='192637');
part(headGear[1],'#171319',0,.18,.133,.143,.146,.17,orb);
part(headGear[1],'#edaf40',0,.15,.192,.093,.064,.08,orb);
part(headGear[1],'#171319',0,.025,.206,.137,.306,.113,orb,-.28);
for(const side of [-1,1]){
 part(headGear[1],'#ffdf99',side*.107,.071,.016,.027,.029,.027,orb);
 part(gear[1],'#e5ad49',side*.112,.31,-.113,.026,.30,.026,cube,-.27,0,-side*.24);
 part(gear[2],'#f6c338',side*.115,.318,.11,.16,.038,.027);
 part(gear[2],'#f6c338',side*.115,.318,-.132,.16,.038,.027)
}
part(gear[1],'#161e27',0,.168,-.174,.234,.137,.10);
part(gear[1],'#112237',0,.168,-.24,.106,.084,.106,tube,Math.PI/2);
part(gear[1],'#43798b',0,.168,-.285,.081,.01,.081,tube,Math.PI/2);
part(gear[1],'#f1b84a',0,.25,.134,.053,.5,.033,cube,0,0,-.62);
part(gear[1],'#54382b',.147,.023,.159,.22,.196,.105);
part(headGear[2],'#182c4a',0,.252,.008,.33,.232,.354,orb);
part(headGear[2],'#1a2d45',0,.218,-.134,.314,.038,.245,orb);
part(headGear[2],'#30201b',0,.027,-.047,.171,.105,.147,orb);
part(gear[2],'#e6ac3c',0,.27,.14,.355,.034,.026);
part(gear[2],'#412819',0,.025,.065,.394,.074,.202);
function dress(i){
 hero.userData.tint=castList[i].color;
 costume.forEach(o=>o.material.color.set(castList[i].shirt));
 if(oldPack)oldPack.visible=i===0;oldStraps.forEach(o=>o.visible=i===0);
 gear.forEach((g,k)=>{g.visible=headGear[k].visible=k===i});
}
function chooseRole(i){
 role=i;worldKey=castList[i].key;nameKey=i?'secondBell.name.'+i:'secondBell.player.v1';
 playerName='';
 try{localStorage.setItem('bell.view',String(i));playerName=cleanName(localStorage.getItem(nameKey)||'')}catch{}
 if(!playerName&&role)playerName=castList[role].name;
 playerBadge();dress(i)
}
$('castBack').onclick=()=>{$('castPanel').hidden=true};
$('roles').onclick=showCast;
let initial=0;try{initial=Number(localStorage.getItem('bell.view'))}catch{}
chooseRole([0,1,2].includes(initial)?initial:0)

routes.push([
 [
  "The reflection",
  "Yazhini",
  [
   {
    "type": "photo",
    "where": "beach",
    "title": "Frame the van reflection",
    "line": "Frame the van reflection. Go on foot. Frame the evidence inside the gold ring."
   },
   {
    "type": "take",
    "where": "tea",
    "title": "Ask the shopkeeper",
    "line": "Ask the shopkeeper. Walk up to the item and tap Pick up."
   },
   {
    "type": "drive",
    "where": "field",
    "title": "Check the entrance",
    "line": "Check the entrance. Drive through the gold ring."
   },
   {
    "type": "photo",
    "where": "field",
    "title": "Match the broken hinge",
    "line": "Match the broken hinge. Go on foot. Frame the evidence inside the gold ring."
   }
  ]
 ],
 [
  "A line in the sand",
  "Yazhini",
  [
   {
    "type": "drive",
    "where": "pier",
    "title": "Find the old coast road",
    "line": "Find the old coast road. Drive through the gold ring."
   },
   {
    "type": "talk",
    "where": "pier",
    "title": "Meet Amma",
    "line": "Meet Amma. Approach on foot and tap Talk."
   },
   {
    "type": "photo",
    "where": "pier2",
    "title": "Record the shoreline",
    "line": "Record the shoreline. Go on foot. Frame the evidence inside the gold ring."
   },
   {
    "type": "take",
    "where": "home",
    "title": "Collect the old street map",
    "line": "Collect the old street map. Walk up to the item and tap Pick up."
   },
   {
    "type": "photo",
    "where": "school",
    "title": "Match the boundary",
    "line": "Match the boundary. Go on foot. Frame the evidence inside the gold ring."
   }
  ]
 ],
 [
  "The editor’s price",
  "Yazhini",
  [
   {
    "type": "drive",
    "where": "press",
    "title": "Face the editor",
    "line": "Face the editor. Drive through the gold ring."
   },
   {
    "type": "talk",
    "where": "press",
    "title": "Refuse the crop",
    "line": "Refuse the crop. Approach on foot and tap Talk."
   },
   {
    "type": "foot",
    "where": "press",
    "title": "Stop the print runner",
    "line": "Stop the print runner. Leave the vehicle and run after the courier."
   },
   {
    "type": "take",
    "where": "market",
    "title": "Recover the proof sheet",
    "line": "Recover the proof sheet. Walk up to the item and tap Pick up."
   },
   {
    "type": "photo",
    "where": "studio",
    "title": "Scan the full frame",
    "line": "Scan the full frame. Go on foot. Frame the evidence inside the gold ring."
   }
  ]
 ],
 [
  "Another camera",
  "Yazhini",
  [
   {
    "type": "drive",
    "where": "light",
    "title": "Reach the lighthouse",
    "line": "Reach the lighthouse. Drive through the gold ring."
   },
   {
    "type": "photo",
    "where": "light",
    "title": "Photograph the tyre marks",
    "line": "Photograph the tyre marks. Go on foot. Frame the evidence inside the gold ring."
   },
   {
    "type": "tail",
    "where": "beach",
    "title": "Follow the second van",
    "line": "Follow the second van. Follow the van without getting too close."
   },
   {
    "type": "photo",
    "where": "garage",
    "title": "Capture the blue paint",
    "line": "Capture the blue paint. Go on foot. Frame the evidence inside the gold ring."
   },
   {
    "type": "talk",
    "where": "garage",
    "title": "Question Vicky",
    "line": "Question Vicky. Approach on foot and tap Talk."
   }
  ]
 ],
 [
  "No byline",
  "Yazhini",
  [
   {
    "type": "drive",
    "where": "bus",
    "title": "Reach the night stop",
    "line": "Reach the night stop. Drive through the gold ring."
   },
   {
    "type": "collect",
    "where": "bus",
    "title": "Pick up the apprentice",
    "line": "Pick up the apprentice. Bring a vehicle and brake at the pickup."
   },
   {
    "type": "drive",
    "where": "studio",
    "title": "Take her to safety",
    "line": "Take her to safety. Drive through the gold ring."
   },
   {
    "type": "talk",
    "where": "studio",
    "title": "Hear her account",
    "line": "Hear her account. Approach on foot and tap Talk."
   },
   {
    "type": "take",
    "where": "studio",
    "title": "Collect the shift stub",
    "line": "Collect the shift stub. Walk up to the item and tap Pick up."
   }
  ]
 ],
 [
  "The second clock",
  "Yazhini",
  [
   {
    "type": "drive",
    "where": "lab",
    "title": "Reach the image lab",
    "line": "Reach the image lab. Drive through the gold ring."
   },
   {
    "type": "talk",
    "where": "lab",
    "title": "Ask the engineer",
    "line": "Ask the engineer. Approach on foot and tap Talk."
   },
   {
    "type": "photo",
    "where": "lab",
    "title": "Compare both clocks",
    "line": "Compare both clocks. Go on foot. Frame the evidence inside the gold ring."
   },
   {
    "type": "drive",
    "where": "station",
    "title": "Check the duty log",
    "line": "Check the duty log. Drive through the gold ring."
   },
   {
    "type": "photo",
    "where": "station",
    "title": "Record the real time",
    "line": "Record the real time. Go on foot. Frame the evidence inside the gold ring."
   }
  ]
 ],
 [
  "A match in the rain",
  "Yazhini",
  [
   {
    "type": "drive",
    "where": "school",
    "title": "Reach the sports room",
    "line": "Reach the sports room. Drive through the gold ring."
   },
   {
    "type": "talk",
    "where": "field",
    "title": "Meet Coach",
    "line": "Meet Coach. Approach on foot and tap Talk."
   },
   {
    "type": "take",
    "where": "school",
    "title": "Find the negative",
    "line": "Find the negative. Walk up to the item and tap Pick up."
   },
   {
    "type": "drive",
    "where": "studio",
    "title": "Return to the darkroom",
    "line": "Return to the darkroom. Drive through the gold ring."
   },
   {
    "type": "photo",
    "where": "studio",
    "title": "Develop the gate number",
    "line": "Develop the gate number. Go on foot. Frame the evidence inside the gold ring."
   }
  ]
 ],
 [
  "Nila’s choice",
  "Yazhini",
  [
   {
    "type": "collect",
    "where": "bus",
    "title": "Meet Nila by car",
    "line": "Meet Nila by car. Bring a vehicle and brake at the pickup."
   },
   {
    "type": "drive",
    "where": "cafe",
    "title": "Take her for coffee",
    "line": "Take her for coffee. Drive through the gold ring."
   },
   {
    "type": "talk",
    "where": "cafe",
    "title": "Agree on the crop",
    "line": "Agree on the crop. Approach on foot and tap Talk."
   },
   {
    "type": "take",
    "where": "cafe",
    "title": "Receive her phone",
    "line": "Receive her phone. Walk up to the item and tap Pick up."
   },
   {
    "type": "photo",
    "where": "lab",
    "title": "Make an anonymous still",
    "line": "Make an anonymous still. Go on foot. Frame the evidence inside the gold ring."
   }
  ]
 ],
 [
  "Blue envelope",
  "Yazhini",
  [
   {
    "type": "take",
    "where": "studio",
    "title": "Take the envelope",
    "line": "Take the envelope. Walk up to the item and tap Pick up."
   },
   {
    "type": "photo",
    "where": "studio",
    "title": "Document the warning",
    "line": "Document the warning. Go on foot. Frame the evidence inside the gold ring."
   },
   {
    "type": "drive",
    "where": "station",
    "title": "File a complaint",
    "line": "File a complaint. Drive through the gold ring."
   },
   {
    "type": "collect",
    "where": "station",
    "title": "Pick up an officer",
    "line": "Pick up an officer. Bring a vehicle and brake at the pickup."
   },
   {
    "type": "drive",
    "where": "home",
    "title": "Check on Amma",
    "line": "Check on Amma. Drive through the gold ring."
   }
  ]
 ],
 [
  "Unmarked",
  "Yazhini",
  [
   {
    "type": "tail",
    "where": "home",
    "title": "Follow the unmarked van",
    "line": "Follow the unmarked van. Follow the van without getting too close."
   },
   {
    "type": "photo",
    "where": "office",
    "title": "Capture the visitor log",
    "line": "Capture the visitor log. Go on foot. Frame the evidence inside the gold ring."
   },
   {
    "type": "foot",
    "where": "office",
    "title": "Catch the clerk",
    "line": "Catch the clerk. Leave the vehicle and run after the courier."
   },
   {
    "type": "take",
    "where": "bridge",
    "title": "Retrieve the receipt",
    "line": "Retrieve the receipt. Walk up to the item and tap Pick up."
   },
   {
    "type": "escape",
    "where": "bridge",
    "title": "Shake the patrol",
    "line": "Shake the patrol. Stay more than 26 metres ahead of the patrol."
   }
  ]
 ],
 [
  "My studio",
  "Yazhini",
  [
   {
    "type": "talk",
    "where": "school",
    "title": "Ask for a portrait day",
    "line": "Ask for a portrait day. Approach on foot and tap Talk."
   },
   {
    "type": "drive",
    "where": "market",
    "title": "Visit the printer",
    "line": "Visit the printer. Drive through the gold ring."
   },
   {
    "type": "take",
    "where": "market",
    "title": "Collect photo paper",
    "line": "Collect photo paper. Walk up to the item and tap Pick up."
   },
   {
    "type": "drive",
    "where": "school",
    "title": "Return before assembly",
    "line": "Return before assembly. Drive through the gold ring."
   },
   {
    "type": "photo",
    "where": "field",
    "title": "Take the team portrait",
    "line": "Take the team portrait. Go on foot. Frame the evidence inside the gold ring."
   }
  ]
 ],
 [
  "A borrowed light",
  "Yazhini",
  [
   {
    "type": "collect",
    "where": "lab",
    "title": "Collect the engineer",
    "line": "Collect the engineer. Bring a vehicle and brake at the pickup."
   },
   {
    "type": "drive",
    "where": "studio",
    "title": "Power the exhibition",
    "line": "Power the exhibition. Drive through the gold ring."
   },
   {
    "type": "take",
    "where": "studio",
    "title": "Unpack the projector",
    "line": "Unpack the projector. Walk up to the item and tap Pick up."
   },
   {
    "type": "photo",
    "where": "studio",
    "title": "Test the wall image",
    "line": "Test the wall image. Go on foot. Frame the evidence inside the gold ring."
   },
   {
    "type": "talk",
    "where": "studio",
    "title": "Open the doors",
    "line": "Open the doors. Approach on foot and tap Talk."
   }
  ]
 ],
 [
  "Tea without a lens",
  "Yazhini",
  [
   {
    "type": "drive",
    "where": "tea",
    "title": "Reach the tea stall",
    "line": "Reach the tea stall. Drive through the gold ring."
   },
   {
    "type": "talk",
    "where": "tea",
    "title": "Tell him about Amma",
    "line": "Tell him about Amma. Approach on foot and tap Talk."
   },
   {
    "type": "photo",
    "where": "tea",
    "title": "Record the new plate",
    "line": "Record the new plate. Go on foot. Frame the evidence inside the gold ring."
   },
   {
    "type": "chase",
    "where": "tea",
    "title": "Catch the van",
    "line": "Catch the van. Get within five metres of the van."
   },
   {
    "type": "take",
    "where": "garage",
    "title": "Find the false plate",
    "line": "Find the false plate. Walk up to the item and tap Pick up."
   }
  ]
 ],
 [
  "The woman at the pier",
  "Yazhini",
  [
   {
    "type": "drive",
    "where": "pier2",
    "title": "Reach the fish market",
    "line": "Reach the fish market. Drive through the gold ring."
   },
   {
    "type": "talk",
    "where": "pier2",
    "title": "Listen to Selvi",
    "line": "Listen to Selvi. Approach on foot and tap Talk."
   },
   {
    "type": "photo",
    "where": "pier2",
    "title": "Record the missing fence",
    "line": "Record the missing fence. Go on foot. Frame the evidence inside the gold ring."
   },
   {
    "type": "collect",
    "where": "pier",
    "title": "Escort Selvi",
    "line": "Escort Selvi. Bring a vehicle and brake at the pickup."
   },
   {
    "type": "drive",
    "where": "studio",
    "title": "Bring her to the studio",
    "line": "Bring her to the studio. Drive through the gold ring."
   }
  ]
 ],
 [
  "A safe copy",
  "Yazhini",
  [
   {
    "type": "foot",
    "where": "studio",
    "title": "Catch the lookout",
    "line": "Catch the lookout. Leave the vehicle and run after the courier."
   },
   {
    "type": "take",
    "where": "bus",
    "title": "Recover the drive",
    "line": "Recover the drive. Walk up to the item and tap Pick up."
   },
   {
    "type": "drive",
    "where": "lab",
    "title": "Copy the interview",
    "line": "Copy the interview. Drive through the gold ring."
   },
   {
    "type": "photo",
    "where": "lab",
    "title": "Verify the last frame",
    "line": "Verify the last frame. Go on foot. Frame the evidence inside the gold ring."
   },
   {
    "type": "escape",
    "where": "lab",
    "title": "Lose the tail",
    "line": "Lose the tail. Stay more than 26 metres ahead of the patrol."
   }
  ]
 ],
 [
  "The silent yard",
  "Yazhini",
  [
   {
    "type": "drive",
    "where": "roof",
    "title": "Approach the yard",
    "line": "Approach the yard. Drive through the gold ring."
   },
   {
    "type": "fight",
    "where": "harbour",
    "title": "Reach the containers",
    "line": "Reach the containers. Approach on foot or use the quiet entrance."
   },
   {
    "type": "photo",
    "where": "harbour",
    "title": "Capture the school crest",
    "line": "Capture the school crest. Go on foot. Frame the evidence inside the gold ring."
   },
   {
    "type": "take",
    "where": "harbour",
    "title": "Collect the numbered tag",
    "line": "Collect the numbered tag. Walk up to the item and tap Pick up."
   },
   {
    "type": "drive",
    "where": "press",
    "title": "Bring the evidence",
    "line": "Bring the evidence. Drive through the gold ring."
   }
  ]
 ],
 [
  "Two names",
  "Yazhini",
  [
   {
    "type": "talk",
    "where": "office",
    "title": "Find the surveyor",
    "line": "Find the surveyor. Approach on foot and tap Talk."
   },
   {
    "type": "photo",
    "where": "office",
    "title": "Photograph the register",
    "line": "Photograph the register. Go on foot. Frame the evidence inside the gold ring."
   },
   {
    "type": "tail",
    "where": "office",
    "title": "Trail the records van",
    "line": "Trail the records van. Follow the van without getting too close."
   },
   {
    "type": "take",
    "where": "depot",
    "title": "Recover the duplicate seal",
    "line": "Recover the duplicate seal. Walk up to the item and tap Pick up."
   },
   {
    "type": "photo",
    "where": "depot",
    "title": "Compare the impression",
    "line": "Compare the impression. Go on foot. Frame the evidence inside the gold ring."
   }
  ]
 ],
 [
  "The correction",
  "Yazhini",
  [
   {
    "type": "drive",
    "where": "press",
    "title": "Stop the print run",
    "line": "Stop the print run. Drive through the gold ring."
   },
   {
    "type": "foot",
    "where": "press",
    "title": "Catch the typesetter",
    "line": "Catch the typesetter. Leave the vehicle and run after the courier."
   },
   {
    "type": "take",
    "where": "mill",
    "title": "Collect the printing plate",
    "line": "Collect the printing plate. Walk up to the item and tap Pick up."
   },
   {
    "type": "photo",
    "where": "press",
    "title": "Check the corrected caption",
    "line": "Check the corrected caption. Go on foot. Frame the evidence inside the gold ring."
   },
   {
    "type": "talk",
    "where": "press",
    "title": "Approve the proof",
    "line": "Approve the proof. Approach on foot and tap Talk."
   }
  ]
 ],
 [
  "Night edition",
  "Yazhini",
  [
   {
    "type": "drive",
    "where": "garage",
    "title": "Collect the spare van",
    "line": "Collect the spare van. Drive through the gold ring."
   },
   {
    "type": "chase",
    "where": "garage",
    "title": "Stop the decoy",
    "line": "Stop the decoy. Get within five metres of the van."
   },
   {
    "type": "take",
    "where": "market",
    "title": "Find the real bundles",
    "line": "Find the real bundles. Walk up to the item and tap Pick up."
   },
   {
    "type": "drive",
    "where": "school",
    "title": "Deliver the papers",
    "line": "Deliver the papers. Drive through the gold ring."
   },
   {
    "type": "talk",
    "where": "field",
    "title": "Meet the junior captain",
    "line": "Meet the junior captain. Approach on foot and tap Talk."
   }
  ]
 ],
 [
  "Under oath",
  "Yazhini",
  [
   {
    "type": "drive",
    "where": "court",
    "title": "Attend the hearing",
    "line": "Attend the hearing. Drive through the gold ring."
   },
   {
    "type": "talk",
    "where": "court",
    "title": "Speak to the clerk",
    "line": "Speak to the clerk. Approach on foot and tap Talk."
   },
   {
    "type": "take",
    "where": "studio",
    "title": "Get the original negative",
    "line": "Get the original negative. Walk up to the item and tap Pick up."
   },
   {
    "type": "photo",
    "where": "lab",
    "title": "Verify the date",
    "line": "Verify the date. Go on foot. Frame the evidence inside the gold ring."
   },
   {
    "type": "drive",
    "where": "court",
    "title": "Submit the full sequence",
    "line": "Submit the full sequence. Drive through the gold ring."
   }
  ]
 ],
 [
  "Blackout",
  "Yazhini",
  [
   {
    "type": "take",
    "where": "studio",
    "title": "Take the spare reader",
    "line": "Take the spare reader. Walk up to the item and tap Pick up."
   },
   {
    "type": "drive",
    "where": "field",
    "title": "Reach the replay desk",
    "line": "Reach the replay desk. Drive through the gold ring."
   },
   {
    "type": "photo",
    "where": "field",
    "title": "Capture the disputed line",
    "line": "Capture the disputed line. Go on foot. Frame the evidence inside the gold ring."
   },
   {
    "type": "talk",
    "where": "field",
    "title": "Show both captains",
    "line": "Show both captains. Approach on foot and tap Talk."
   },
   {
    "type": "photo",
    "where": "field",
    "title": "Frame the handshake",
    "line": "Frame the handshake. Go on foot. Frame the evidence inside the gold ring."
   }
  ]
 ],
 [
  "First page",
  "Yazhini",
  [
   {
    "type": "take",
    "where": "court",
    "title": "Collect the order",
    "line": "Collect the order. Walk up to the item and tap Pick up."
   },
   {
    "type": "drive",
    "where": "press",
    "title": "Reach the newsroom",
    "line": "Reach the newsroom. Drive through the gold ring."
   },
   {
    "type": "photo",
    "where": "press",
    "title": "Check the front page",
    "line": "Check the front page. Go on foot. Frame the evidence inside the gold ring."
   },
   {
    "type": "drive",
    "where": "pier",
    "title": "Take a copy to Selvi",
    "line": "Take a copy to Selvi. Drive through the gold ring."
   },
   {
    "type": "talk",
    "where": "home",
    "title": "Read it with Amma",
    "line": "Read it with Amma. Approach on foot and tap Talk."
   }
  ]
 ],
 [
  "My own key",
  "Yazhini",
  [
   {
    "type": "talk",
    "where": "beach",
    "title": "Plan the new studio",
    "line": "Plan the new studio. Approach on foot and tap Talk."
   },
   {
    "type": "drive",
    "where": "market",
    "title": "Find a carpenter",
    "line": "Find a carpenter. Drive through the gold ring."
   },
   {
    "type": "take",
    "where": "market",
    "title": "Collect the frames",
    "line": "Collect the frames. Walk up to the item and tap Pick up."
   },
   {
    "type": "drive",
    "where": "studio",
    "title": "Set up the gallery",
    "line": "Set up the gallery. Drive through the gold ring."
   },
   {
    "type": "photo",
    "where": "studio",
    "title": "Test the first print",
    "line": "Test the first print. Go on foot. Frame the evidence inside the gold ring."
   }
  ]
 ],
 [
  "Behind the camera",
  "Yazhini",
  [
   {
    "type": "take",
    "where": "studio",
    "title": "Pack a spare camera",
    "line": "Pack a spare camera. Walk up to the item and tap Pick up."
   },
   {
    "type": "drive",
    "where": "school",
    "title": "Reach the first class",
    "line": "Reach the first class. Drive through the gold ring."
   },
   {
    "type": "talk",
    "where": "field",
    "title": "Meet the new photographer",
    "line": "Meet the new photographer. Approach on foot and tap Talk."
   },
   {
    "type": "photo",
    "where": "field",
    "title": "Show her the light",
    "line": "Show her the light. Go on foot. Frame the evidence inside the gold ring."
   },
   {
    "type": "talk",
    "where": "studio",
    "title": "Open the gallery",
    "line": "Open the gallery. Approach on foot and tap Talk."
   }
  ]
 ]
]);
stories.push([
 "Marina-la en mudhal exhibition-ku photo eduthuttu irundhen. Tea kadai kannadi-la oru orange van therinjadhu. Adhula irundhu namma school gate-a erakkinaanga. Camera-va keezha vekkaama irundhadhu nalla vela.",
 "En amma inga meen vithaanga. Enga kadai irundha edathai oru naal map-la kaanom. Adhe maadhiri school ground-um kaanaama pogak koodaadhu.",
 "Editor en photo-va vaanga ready. Aana van number-a cut panna solraaru. Naan original-a en kaiyile vechukka mudivu pannen.",
 "Coach phone pannanga. Avanga camera thirudu pochu. Naan edutha reflection-la driver mugam theriyala. Vandi endha vazhiya pochu nu theriyum.",
 "Vicky enakku workshop log kaattinaan. Annaikku night shift-la irundhadhu oru ponnu. Ava peru paper-la vara koodaadhu nu promise pannen.",
 "Rendu photo-la rendu neram. Appa pazhaya camera-la time pathu nimisham fast-aa odum. Adhe thappu inga nadandhirukkaa?",
 "District match annaikku naan substitute. Enakku chance varala. Aana naan edutha team photo-la original gate number irukku. Andha negative-a thedanum.",
 "Nila-kitta second angle irukku. Ava face-a use panna vendaam nu sonnaa. Ava sammadham illaama oru frame kooda veliya pogaadhu.",
 "Photo kudutha rendu naal-la en studio vaasalla blue cover. Ulla en veettu photo. Bayamaa irundhuchu. Amma sonnanga, “Thaniya pogadha. Aana ninnudaadha.”",
 "Police station lendhu same van varudhu. Adhu enga pogudhu nu naan kandupidikka poren. En address-a yaar kuduthaanga?",
 "Studio rent-ku vecha kaasu case-ku pochu. School pasanga passport photo eduka vandhaanga. Avanga sirippu enakku pudhu idea kuduthuchu.",
 "Current illaama first exhibition cancel aagura maadhiri irundhuchu. Lab-la irundha engineer battery kondu vandhaan. “Nee light-a paaru. Wire naan paathukkaren.”",
 "Avan kooda pesumbodhu enakku camera thevai padala. Tea aari pochu. Aana glass-la therinja reflection-la thirumba andha van.",
 "Meen vikkura Selvi akka night-la gate-a maathinadha paathirukkaanga. Avanga solla virumburadha mattum record panna sonnaanga.",
 "Selvi akka voice record aagiduchu. Backup drive kaanom. Studio pakkathula ninna paiyan bus stop pakkam odinaan.",
 "Harbour-la pazhaya gate irukku. Enakku oru photo podhum. Sandai vendaamna Phone-la Quiet entrance select pannu.",
 "Sale paper-la rendu signatures. Surveyor oruthar mattum thaan vandhaaru nu gate register solludhu. Innoru peru yaaru?",
 "Editor ippo en photo-va full-aa poda ready. Aana apprentice peru caption-la irukku. Naan kudutha vaaka kaapaathanum.",
 "Paper van-a yaaro divert pannitaanga. Vidiyarathukulla copies school-ku poganum. Vicky enakku spare van kuduthaan.",
 "Court-la “Nee yen indha photo edutha?” nu kettaanga. “En ooru maari poradha marakka koodaadhu,” nu sonnen.",
 "Match nadakkumbodhu network pochu. Naan memory card-a kaiyila eduthuttu odinen. Rendu team-kum replay paakka urimai irukku.",
 "Court ground-a school-kku thiruppi kuduthuchu. First page-la en peru. Adhukku keezha Selvi akka sonna vaarthaigal. Amma paper-a rendu copy vaanginaanga.",
 "Avan Saturday lab aarambikkalaam nu sonnaan. Naan pakkathula oru photo school venumnu sonnen. Rendu perukkum thani saavi.",
 "2031. Oru ponnu en photo exhibition-la en mugatha thedinaa. “Akka, unga photo enga?” Indha vaati camera-va ava kaiyila kuduthen."
]);

routes.push([
 [
  "The wrong key",
  "Vicky",
  [
   {
    "type": "take",
    "where": "garage",
    "title": "Find the spare key",
    "line": "Find the spare key. Walk up to the item and tap Pick up."
   },
   {
    "type": "photo",
    "where": "garage",
    "title": "Check the ignition marks",
    "line": "Check the ignition marks. Go on foot. Frame the evidence inside the gold ring."
   },
   {
    "type": "drive",
    "where": "tea",
    "title": "Go to the tea stall",
    "line": "Go to the tea stall. Drive through the gold ring."
   },
   {
    "type": "talk",
    "where": "tea",
    "title": "Meet the engineer",
    "line": "Meet the engineer. Approach on foot and tap Talk."
   }
  ]
 ],
 [
  "The first invoice",
  "Vicky",
  [
   {
    "type": "take",
    "where": "garage",
    "title": "Collect the invoice",
    "line": "Collect the invoice. Walk up to the item and tap Pick up."
   },
   {
    "type": "drive",
    "where": "home",
    "title": "Reach Appa’s house",
    "line": "Reach Appa’s house. Drive through the gold ring."
   },
   {
    "type": "talk",
    "where": "home",
    "title": "Ask about the signature",
    "line": "Ask about the signature. Approach on foot and tap Talk."
   },
   {
    "type": "photo",
    "where": "home",
    "title": "Compare the stamp",
    "line": "Compare the stamp. Go on foot. Frame the evidence inside the gold ring."
   },
   {
    "type": "drive",
    "where": "station",
    "title": "Submit the mismatch",
    "line": "Submit the mismatch. Drive through the gold ring."
   }
  ]
 ],
 [
  "Running late",
  "Vicky",
  [
   {
    "type": "foot",
    "where": "station",
    "title": "Catch the courier",
    "line": "Catch the courier. Leave the vehicle and run after the courier."
   },
   {
    "type": "take",
    "where": "press",
    "title": "Recover the copy",
    "line": "Recover the copy. Walk up to the item and tap Pick up."
   },
   {
    "type": "drive",
    "where": "garage",
    "title": "Check the workshop",
    "line": "Check the workshop. Drive through the gold ring."
   },
   {
    "type": "talk",
    "where": "garage",
    "title": "Speak to Revathi",
    "line": "Speak to Revathi. Approach on foot and tap Talk."
   },
   {
    "type": "collect",
    "where": "garage",
    "title": "Pick up Revathi",
    "line": "Pick up Revathi. Bring a vehicle and brake at the pickup."
   }
  ]
 ],
 [
  "Grease pencil",
  "Vicky",
  [
   {
    "type": "drive",
    "where": "bus",
    "title": "Reach the broken bus",
    "line": "Reach the broken bus. Drive through the gold ring."
   },
   {
    "type": "take",
    "where": "market",
    "title": "Get a fan belt",
    "line": "Get a fan belt. Walk up to the item and tap Pick up."
   },
   {
    "type": "drive",
    "where": "bus",
    "title": "Bring the belt",
    "line": "Bring the belt. Drive through the gold ring."
   },
   {
    "type": "talk",
    "where": "bus",
    "title": "Let Revathi lead",
    "line": "Let Revathi lead. Approach on foot and tap Talk."
   },
   {
    "type": "photo",
    "where": "bus",
    "title": "Check the repair",
    "line": "Check the repair. Go on foot. Frame the evidence inside the gold ring."
   }
  ]
 ],
 [
  "Last passenger",
  "Vicky",
  [
   {
    "type": "collect",
    "where": "bus",
    "title": "Pick up the injured driver",
    "line": "Pick up the injured driver. Bring a vehicle and brake at the pickup."
   },
   {
    "type": "drive",
    "where": "clinic",
    "title": "Reach emergency care",
    "line": "Reach emergency care. Drive through the gold ring."
   },
   {
    "type": "talk",
    "where": "clinic",
    "title": "Hear the driver out",
    "line": "Hear the driver out. Approach on foot and tap Talk."
   },
   {
    "type": "foot",
    "where": "pier2",
    "title": "Catch his helper",
    "line": "Catch his helper. Leave the vehicle and run after the courier."
   },
   {
    "type": "take",
    "where": "light",
    "title": "Take the locker key",
    "line": "Take the locker key. Walk up to the item and tap Pick up."
   }
  ]
 ],
 [
  "The locker",
  "Vicky",
  [
   {
    "type": "drive",
    "where": "roof",
    "title": "Reach the harbour",
    "line": "Reach the harbour. Drive through the gold ring."
   },
   {
    "type": "fight",
    "where": "harbour",
    "title": "Get past the guards",
    "line": "Get past the guards. Approach on foot or use the quiet entrance."
   },
   {
    "type": "take",
    "where": "harbour",
    "title": "Open locker nine",
    "line": "Open locker nine. Walk up to the item and tap Pick up."
   },
   {
    "type": "escape",
    "where": "harbour",
    "title": "Escape the pursuit",
    "line": "Escape the pursuit. Stay more than 26 metres ahead of the patrol."
   },
   {
    "type": "drive",
    "where": "lab",
    "title": "Deliver the memory card",
    "line": "Deliver the memory card. Drive through the gold ring."
   }
  ]
 ],
 [
  "A dent I remember",
  "Vicky",
  [
   {
    "type": "talk",
    "where": "lab",
    "title": "Apologise to the engineer",
    "line": "Apologise to the engineer. Approach on foot and tap Talk."
   },
   {
    "type": "drive",
    "where": "field",
    "title": "Visit the old ground",
    "line": "Visit the old ground. Drive through the gold ring."
   },
   {
    "type": "photo",
    "where": "field",
    "title": "Identify the dent",
    "line": "Identify the dent. Go on foot. Frame the evidence inside the gold ring."
   },
   {
    "type": "drive",
    "where": "garage",
    "title": "Open the service bay",
    "line": "Open the service bay. Drive through the gold ring."
   },
   {
    "type": "take",
    "where": "garage",
    "title": "Find the dent record",
    "line": "Find the dent record. Walk up to the item and tap Pick up."
   }
  ]
 ],
 [
  "Night shift",
  "Vicky",
  [
   {
    "type": "drive",
    "where": "garage",
    "title": "Return to the workshop",
    "line": "Return to the workshop. Drive through the gold ring."
   },
   {
    "type": "foot",
    "where": "garage",
    "title": "Stop the intruder",
    "line": "Stop the intruder. Leave the vehicle and run after the courier."
   },
   {
    "type": "take",
    "where": "cafe",
    "title": "Retrieve the logbook",
    "line": "Retrieve the logbook. Walk up to the item and tap Pick up."
   },
   {
    "type": "photo",
    "where": "cafe",
    "title": "Copy the correct date",
    "line": "Copy the correct date. Go on foot. Frame the evidence inside the gold ring."
   },
   {
    "type": "drive",
    "where": "station",
    "title": "Take the log to police",
    "line": "Take the log to police. Drive through the gold ring."
   }
  ]
 ],
 [
  "Borrowed plates",
  "Vicky",
  [
   {
    "type": "drive",
    "where": "market",
    "title": "Find the plate shop",
    "line": "Find the plate shop. Drive through the gold ring."
   },
   {
    "type": "tail",
    "where": "market",
    "title": "Follow the owner",
    "line": "Follow the owner. Follow the van without getting too close."
   },
   {
    "type": "photo",
    "where": "depot",
    "title": "Record the spare plates",
    "line": "Record the spare plates. Go on foot. Frame the evidence inside the gold ring."
   },
   {
    "type": "take",
    "where": "depot",
    "title": "Collect the stencil",
    "line": "Collect the stencil. Walk up to the item and tap Pick up."
   },
   {
    "type": "escape",
    "where": "depot",
    "title": "Lose the escort",
    "line": "Lose the escort. Stay more than 26 metres ahead of the patrol."
   }
  ]
 ],
 [
  "One honest fare",
  "Vicky",
  [
   {
    "type": "drive",
    "where": "mill",
    "title": "Reach the scrap yard",
    "line": "Reach the scrap yard. Drive through the gold ring."
   },
   {
    "type": "talk",
    "where": "mill",
    "title": "Negotiate a price",
    "line": "Negotiate a price. Approach on foot and tap Talk."
   },
   {
    "type": "take",
    "where": "market",
    "title": "Get a carburettor",
    "line": "Get a carburettor. Walk up to the item and tap Pick up."
   },
   {
    "type": "drive",
    "where": "garage",
    "title": "Return to the lift",
    "line": "Return to the lift. Drive through the gold ring."
   },
   {
    "type": "photo",
    "where": "garage",
    "title": "Check the restored auto",
    "line": "Check the restored auto. Go on foot. Frame the evidence inside the gold ring."
   }
  ]
 ],
 [
  "A seat for Appa",
  "Vicky",
  [
   {
    "type": "collect",
    "where": "home",
    "title": "Pick up Appa",
    "line": "Pick up Appa. Bring a vehicle and brake at the pickup."
   },
   {
    "type": "drive",
    "where": "beach",
    "title": "Drive to Marina",
    "line": "Drive to Marina. Drive through the gold ring."
   },
   {
    "type": "talk",
    "where": "beach",
    "title": "Share the news",
    "line": "Share the news. Approach on foot and tap Talk."
   },
   {
    "type": "take",
    "where": "tea",
    "title": "Collect two teas",
    "line": "Collect two teas. Walk up to the item and tap Pick up."
   },
   {
    "type": "drive",
    "where": "home",
    "title": "Take Appa home",
    "line": "Take Appa home. Drive through the gold ring."
   }
  ]
 ],
 [
  "On credit",
  "Vicky",
  [
   {
    "type": "talk",
    "where": "office",
    "title": "Reject the offer",
    "line": "Reject the offer. Approach on foot and tap Talk."
   },
   {
    "type": "photo",
    "where": "office",
    "title": "Document the envelope",
    "line": "Document the envelope. Go on foot. Frame the evidence inside the gold ring."
   },
   {
    "type": "drive",
    "where": "garage",
    "title": "Secure the logbook",
    "line": "Secure the logbook. Drive through the gold ring."
   },
   {
    "type": "collect",
    "where": "garage",
    "title": "Collect Revathi",
    "line": "Collect Revathi. Bring a vehicle and brake at the pickup."
   },
   {
    "type": "drive",
    "where": "station",
    "title": "Report the bribe",
    "line": "Report the bribe. Drive through the gold ring."
   }
  ]
 ],
 [
  "A photo of blue paint",
  "Vicky",
  [
   {
    "type": "talk",
    "where": "tea",
    "title": "Meet Yazhini",
    "line": "Meet Yazhini. Approach on foot and tap Talk."
   },
   {
    "type": "take",
    "where": "garage",
    "title": "Find the paint tin",
    "line": "Find the paint tin. Walk up to the item and tap Pick up."
   },
   {
    "type": "photo",
    "where": "garage",
    "title": "Record the batch number",
    "line": "Record the batch number. Go on foot. Frame the evidence inside the gold ring."
   },
   {
    "type": "drive",
    "where": "mill",
    "title": "Visit the supplier",
    "line": "Visit the supplier. Drive through the gold ring."
   },
   {
    "type": "talk",
    "where": "mill",
    "title": "Request the dispatch list",
    "line": "Request the dispatch list. Approach on foot and tap Talk."
   }
  ]
 ],
 [
  "Spare wheel",
  "Vicky",
  [
   {
    "type": "chase",
    "where": "mill",
    "title": "Intercept the supplier",
    "line": "Intercept the supplier. Get within five metres of the van."
   },
   {
    "type": "take",
    "where": "bridge",
    "title": "Check the spare wheel",
    "line": "Check the spare wheel. Walk up to the item and tap Pick up."
   },
   {
    "type": "drive",
    "where": "depot",
    "title": "Search the warehouse",
    "line": "Search the warehouse. Drive through the gold ring."
   },
   {
    "type": "photo",
    "where": "depot",
    "title": "Record the shipment",
    "line": "Record the shipment. Go on foot. Frame the evidence inside the gold ring."
   },
   {
    "type": "escape",
    "where": "depot",
    "title": "Get clear",
    "line": "Get clear. Stay more than 26 metres ahead of the patrol."
   }
  ]
 ],
 [
  "Before the tow",
  "Vicky",
  [
   {
    "type": "drive",
    "where": "school",
    "title": "Reach the bus",
    "line": "Reach the bus. Drive through the gold ring."
   },
   {
    "type": "take",
    "where": "garage",
    "title": "Fetch the starter motor",
    "line": "Fetch the starter motor. Walk up to the item and tap Pick up."
   },
   {
    "type": "drive",
    "where": "school",
    "title": "Return with the part",
    "line": "Return with the part. Drive through the gold ring."
   },
   {
    "type": "talk",
    "where": "school",
    "title": "Start the bus",
    "line": "Start the bus. Approach on foot and tap Talk."
   },
   {
    "type": "photo",
    "where": "school",
    "title": "Log the inspection",
    "line": "Log the inspection. Go on foot. Frame the evidence inside the gold ring."
   }
  ]
 ],
 [
  "Seven kilometres",
  "Vicky",
  [
   {
    "type": "chase",
    "where": "office",
    "title": "Stop the records car",
    "line": "Stop the records car. Get within five metres of the van."
   },
   {
    "type": "talk",
    "where": "bridge",
    "title": "Warn the driver",
    "line": "Warn the driver. Approach on foot and tap Talk."
   },
   {
    "type": "take",
    "where": "garage",
    "title": "Collect a brake hose",
    "line": "Collect a brake hose. Walk up to the item and tap Pick up."
   },
   {
    "type": "drive",
    "where": "bridge",
    "title": "Return to the car",
    "line": "Return to the car. Drive through the gold ring."
   },
   {
    "type": "photo",
    "where": "bridge",
    "title": "Check the repair",
    "line": "Check the repair. Go on foot. Frame the evidence inside the gold ring."
   }
  ]
 ],
 [
  "No power",
  "Vicky",
  [
   {
    "type": "collect",
    "where": "garage",
    "title": "Pick up Revathi",
    "line": "Pick up Revathi. Bring a vehicle and brake at the pickup."
   },
   {
    "type": "drive",
    "where": "lab",
    "title": "Get the power pack",
    "line": "Get the power pack. Drive through the gold ring."
   },
   {
    "type": "take",
    "where": "lab",
    "title": "Collect the converter",
    "line": "Collect the converter. Walk up to the item and tap Pick up."
   },
   {
    "type": "drive",
    "where": "studio",
    "title": "Restore the recorder",
    "line": "Restore the recorder. Drive through the gold ring."
   },
   {
    "type": "talk",
    "where": "studio",
    "title": "Check on the witness",
    "line": "Check on the witness. Approach on foot and tap Talk."
   }
  ]
 ],
 [
  "The decoy",
  "Vicky",
  [
   {
    "type": "take",
    "where": "tea",
    "title": "Secure the real file",
    "line": "Secure the real file. Walk up to the item and tap Pick up."
   },
   {
    "type": "drive",
    "where": "cafe",
    "title": "Pass the decoy",
    "line": "Pass the decoy. Drive through the gold ring."
   },
   {
    "type": "tail",
    "where": "cafe",
    "title": "Follow the scout",
    "line": "Follow the scout. Follow the van without getting too close."
   },
   {
    "type": "escape",
    "where": "cafe",
    "title": "Lead the patrol away",
    "line": "Lead the patrol away. Stay more than 26 metres ahead of the patrol."
   },
   {
    "type": "drive",
    "where": "garage",
    "title": "Lock the workshop",
    "line": "Lock the workshop. Drive through the gold ring."
   }
  ]
 ],
 [
  "Inside the yard",
  "Vicky",
  [
   {
    "type": "take",
    "where": "garage",
    "title": "Find the missing lock",
    "line": "Find the missing lock. Walk up to the item and tap Pick up."
   },
   {
    "type": "drive",
    "where": "roof",
    "title": "Trace the van",
    "line": "Trace the van. Drive through the gold ring."
   },
   {
    "type": "fight",
    "where": "harbour",
    "title": "Break out of the yard",
    "line": "Break out of the yard. Approach on foot or use the quiet entrance."
   },
   {
    "type": "take",
    "where": "harbour",
    "title": "Recover the evidence",
    "line": "Recover the evidence. Walk up to the item and tap Pick up."
   },
   {
    "type": "drive",
    "where": "clinic",
    "title": "Reach the clinic",
    "line": "Reach the clinic. Drive through the gold ring."
   }
  ]
 ],
 [
  "Left-handed",
  "Vicky",
  [
   {
    "type": "talk",
    "where": "clinic",
    "title": "Give a statement",
    "line": "Give a statement. Approach on foot and tap Talk."
   },
   {
    "type": "collect",
    "where": "clinic",
    "title": "Collect Revathi",
    "line": "Collect Revathi. Bring a vehicle and brake at the pickup."
   },
   {
    "type": "drive",
    "where": "court",
    "title": "File both signatures",
    "line": "File both signatures. Drive through the gold ring."
   },
   {
    "type": "foot",
    "where": "court",
    "title": "Catch the false witness",
    "line": "Catch the false witness. Leave the vehicle and run after the courier."
   },
   {
    "type": "take",
    "where": "station",
    "title": "Get the case receipt",
    "line": "Get the case receipt. Walk up to the item and tap Pick up."
   }
  ]
 ],
 [
  "The long way round",
  "Vicky",
  [
   {
    "type": "take",
    "where": "lab",
    "title": "Pack the laptop",
    "line": "Pack the laptop. Walk up to the item and tap Pick up."
   },
   {
    "type": "drive",
    "where": "pier2",
    "title": "Reach the coast road",
    "line": "Reach the coast road. Drive through the gold ring."
   },
   {
    "type": "drive",
    "where": "field",
    "title": "Deliver the replay",
    "line": "Deliver the replay. Drive through the gold ring."
   },
   {
    "type": "talk",
    "where": "field",
    "title": "Meet the referee",
    "line": "Meet the referee. Approach on foot and tap Talk."
   },
   {
    "type": "photo",
    "where": "field",
    "title": "Record the result",
    "line": "Record the result. Go on foot. Frame the evidence inside the gold ring."
   }
  ]
 ],
 [
  "A clean record",
  "Vicky",
  [
   {
    "type": "take",
    "where": "station",
    "title": "Collect clearance",
    "line": "Collect clearance. Walk up to the item and tap Pick up."
   },
   {
    "type": "drive",
    "where": "press",
    "title": "Visit the sign painter",
    "line": "Visit the sign painter. Drive through the gold ring."
   },
   {
    "type": "talk",
    "where": "press",
    "title": "Order a new board",
    "line": "Order a new board. Approach on foot and tap Talk."
   },
   {
    "type": "take",
    "where": "market",
    "title": "Pick up the lettering",
    "line": "Pick up the lettering. Walk up to the item and tap Pick up."
   },
   {
    "type": "drive",
    "where": "garage",
    "title": "Bring the sign home",
    "line": "Bring the sign home. Drive through the gold ring."
   }
  ]
 ],
 [
  "Partners",
  "Vicky",
  [
   {
    "type": "talk",
    "where": "garage",
    "title": "Hear Revathi’s plan",
    "line": "Hear Revathi’s plan. Approach on foot and tap Talk."
   },
   {
    "type": "drive",
    "where": "office",
    "title": "Visit the registrar",
    "line": "Visit the registrar. Drive through the gold ring."
   },
   {
    "type": "take",
    "where": "office",
    "title": "Collect the partnership deed",
    "line": "Collect the partnership deed. Walk up to the item and tap Pick up."
   },
   {
    "type": "drive",
    "where": "home",
    "title": "Show Appa the papers",
    "line": "Show Appa the papers. Drive through the gold ring."
   },
   {
    "type": "collect",
    "where": "home",
    "title": "Bring Appa along",
    "line": "Bring Appa along. Bring a vehicle and brake at the pickup."
   }
  ]
 ],
 [
  "The spare key",
  "Vicky",
  [
   {
    "type": "take",
    "where": "garage",
    "title": "Pack the tool kit",
    "line": "Pack the tool kit. Walk up to the item and tap Pick up."
   },
   {
    "type": "drive",
    "where": "school",
    "title": "Reach the school bus",
    "line": "Reach the school bus. Drive through the gold ring."
   },
   {
    "type": "talk",
    "where": "school",
    "title": "Meet the trainees",
    "line": "Meet the trainees. Approach on foot and tap Talk."
   },
   {
    "type": "photo",
    "where": "school",
    "title": "Check their first repair",
    "line": "Check their first repair. Go on foot. Frame the evidence inside the gold ring."
   },
   {
    "type": "talk",
    "where": "field",
    "title": "Hand over the spare key",
    "line": "Hand over the spare key. Approach on foot and tap Talk."
   }
  ]
 ]
]);
stories.push([
 "Orange van-a naan thaan ottinen. Delivery mudichittu key-a owner-kitta kuduthen. Aana ippo adhe van-la thiruttu. Police enna theduraanga. En garage-la oru duplicate key irukku.",
 "Appa vittuttu pona garage idhu. Avar oru vela mudichaa bill-la rendu initial poduvaaru. Fake invoice-la onnu thaan irukku.",
 "Inspector en statement-a ezhudhinaaru. Veliya vandhadhum courier adha eduthuttu odittaan. Naan odinaalum garage-la irukkura apprentice thaniyaa iruppaa.",
 "Revathi bus engine-a pirichu thirumba maattuvaa. Avala tea vaanga mattum anuppina en thappu ippo puriyudhu. Inga irundhu ava thaan lead mechanic.",
 "Bus sari aachu. Aana kadaisi passenger left side seat-la blood stain paathirukkaaru. Van driver-a clinic-ku kootittu poganum.",
 "Harbour gate security enna paathaa therinjidum. Appa pazhaya delivery route north gate vazhiya pogum. Phone-la Quiet entrance irukku.",
 "School time-la oru paiyan height-a vechu kindal pannen. Ippo avan thaan card-a recover pannaan. Sorry solla varusham aachu.",
 "Dent repair bill-la date thappu. Revathi night shift log-la correct-aa ezhuthi vechirukkaa. Adha eduka yaaro vandhirukkaanga.",
 "Van number-a maathina plate kadai market-la irukku. Owner pesama kelambittaaru. Avar vandi pinnadi povom.",
 "Appa auto vithu thaan indha garage-a kaapaathinaaru. Ippo adhe auto scrap yard-la irukku. Avarukku theriyama thirumba vaanga poren.",
 "Avar kai nadungudhu. Steering pudikka bayapadraaru. “Pa, innikku passenger seat ungalukku,” nu sonnen.",
 "Garage loan balance innum irukku. Contractor oru offer kuduthaan. Logbook-a kuduthaa kadan close. Revathi enna paathaa. Naan cover-a thiruppi kuduthen.",
 "Yazhini oru photo kaattinaa. Adhula paint colour en workshop shade. Andha batch yaarukku pochu nu naan prove pannanum.",
 "Supplier manager escape aagittaan. Avan van-la spare wheel pinnadi oru paper irukku nu helper sonnaan.",
 "School bus-a tow panna vandhuttaanga. Engine fault nu fake complaint. Revathi tools eduthuttu nikkuraa. Pasanga namma mela nambikkai vechirukkaanga.",
 "Ledger kondu pora car-oda brake line leak aagudhu. Driver-ku adhu theriyadhu. Avana nirutha mudinja book-um aalum safe.",
 "Studio-la power cut. Naan bus battery use pannalaam nu sonnen. Revathi correct voltage converter kooda eduthuttu vandhaa.",
 "Inspector empty bag-a engineer-kitta kuduthaaru. Real file en tea kadai bench keezha irukku. Avanga attention-a naan thiruppanum.",
 "Spare key missing. Harbour-la maatikitten. Friend-a call panniten. Avan vara varaikkum naanum summa nikka poradhilla.",
 "Right hand-la kattu. Left hand-la statement ezhudhinen. Indha vaati en peru pakkathula Revathi witness-aa sign pannaa.",
 "Match day. Network pochu. Ground gate munnadi traffic. Replay laptop-a bike-la kondu poga shortcut enakku theriyum.",
 "School ground case mudinjadhu. En mela irundha complaint-um close aachu. Garage board-la ini ore oru peru irukka koodaadhu.",
 "Revathi-kku salary hike nu sonnen. Ava sirichaa. “Partnership agreement padichittu pesalaama?” Mudhal muraiyaa naan employee seat-la ukkaandhen.",
 "2031. Saturday lab-ku tools kondu vandhen. Oru ponnu school bus engine epdi work aagum nu kettaa. Revathi avalukku oru key kuduthaa."
]);

// The photographer can work from further away. The mechanic has a roadside kit.
function skillOptions(){
 if(episode)return [];
 if(role===2)return [['Roadside repair',()=>{
  const n=ride>=0?ride:nearest();
  if(n<0){state('play');hint('Stand beside a vehicle first',3);return}
  if(bodywork[n]===100){state('play');hint('Engine already healthy',2);return}
  bodywork[n]=100;stun=0;state('play');noise(.19,3300,.26);noise(.19,4300,.3,.23);hint(fleet[n]+' repaired • No charge',3)
 }]];
 if(role===1)return [['Contact sheet',()=>{
  const snaps=routes[1].flatMap((ch,i)=>ch[2].filter((s,k)=>s.type==='photo'&&(i<idx||i===idx&&k<step)).map(s=>s.title));
  card('Yazhini  /  '+snaps.length+' photos','Evidence log',snaps.length?snaps.map((label,i)=>(i+1)+'  ·  '+label).join('\n'):'Walk within 13 m of a gold photo marker and tap Photo. Each shot is logged here.',[['Phone',phone]])
 }]];
 return []
}
