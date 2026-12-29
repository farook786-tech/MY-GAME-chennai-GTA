// Player identity stays on the device. Renaming does not reset checkpoints.
let nameKey='secondBell.player.v1';
let playerName='',afterName=null;
function cleanName(raw){
 const s=raw.normalize('NFC').replace(/[\u0000-\u001f\u007f-\u009f\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g,'').trim().replace(/\s+/g,' ');
 return s.length<=48 && /[\p{L}\p{N}]/u.test(s) && /^[\p{L}\p{M}\p{N} ._'’\u200c\u200d-]+$/u.test(s)?s:''
}
try{playerName=cleanName(localStorage.getItem(nameKey)||'')}catch{}
function cast(text){return text.replace(/\{player\}/g,()=>playerName||'Player')}
function playerBadge(){
 $('rename').textContent=playerName?'✎  '+playerName:'＋  Set player name';
}
function identify(next,edit=false){
 if(playerName&&!edit){next();return}
 afterName=next;
 $('nameScreen').hidden=false;
 $('nick').value=playerName;
 $('nameError').textContent='';
 $('nameTitle').textContent=playerName?'Change your name':'What’s your name?';
 $('confirmName').textContent=edit?'Save name':'Play  →';
 $('nick').focus();$('nick').select()
}
function closeName(){
 $('nick').blur();$('nameScreen').hidden=true;afterName=null
}
$('cancelName').onclick=closeName;
$('nameForm').onsubmit=e=>{
 e.preventDefault();
 let value=cleanName($('nick').value);
 if(!value){$('nameError').textContent='Use a name or nickname with letters or numbers.';$('nick').focus();return}
 playerName=value;
 try{localStorage.setItem(nameKey,value)}catch{}
 playerBadge();
 if(story&&stage){$('caller').textContent=cast(job()[1]);$('words').textContent=cast(stage.line)}
 const next=afterName;closeName();if(next)next();else if(mode==='menu')menu()
};
$('rename').onclick=()=>identify(null,true);
playerBadge();
