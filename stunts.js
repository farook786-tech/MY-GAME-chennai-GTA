// Roadside stunt ramps. The slope is part of the road; launch speed determines airtime.
const ramps=[[0,-18],[-60,67],[-120,38],[-90,-84],[-30,103]];
let lift=0,vertical=0,air=0,launchV=0,previousZ=39,grounded=true,steerTilt=0,airRide=-1;
for(let [u,v] of ramps){
 let ramp=group();ramp.position.set(u,0,v);
 part(ramp,'#344453',0,.525,0,2.85,.12,5.12,cube,.196);
 for(let s of [-1,1]){
  part(ramp,'#eeb443',1.32*s,.61,0,.12,.1,5.13,cube,.196);
  for(let i=-1;i<=1;i++)part(ramp,'#fff0cb',s*.44,.648-.251*i,1.26*i,.16,.032,1.25,cube,.196,s*.92);
 }
}
function land(){
 if(airRide>=0){rides[airRide].rotation.x=rides[airRide].rotation.z=0;rides[airRide].position.y=0}
 hero.rotation.z=0;airRide=-1;vertical=lift=air=steerTilt=0;grounded=true
}
function stunt(dt,turn){
 if(ride<0||ride!==airRide){land();airRide=ride;previousZ=z}
 if(ride<0)return;
 let car=rides[ride],slope=ramps.find(([a,b])=>Math.abs(x-a)<1.43&&Math.abs(z-b)<2.51);
 if(grounded){
  if(slope)lift=clamp((slope[1]+2.5-z)*.2,0,1);
  else if(lift>.08){
    grounded=false;vertical=z<previousZ&&lift>.61?Math.abs(pace)*.25:0;
    launchV=Math.abs(pace);air=0
  }
 }else{
  air+=dt;vertical-=dt*12.4;lift+=vertical*dt;
  if(lift<=0){
   lift=vertical=0;grounded=true;
   if(air>.51){let m=Math.round(air*launchV);boost=Math.min(100,boost+28);fx(112,.28);hint('Jump  /  '+m+' m   •   +28 boost',2)}
  }
 }
 steerTilt+=((onBike(ride)?-.29:-.04)*turn*Math.min(1,Math.abs(pace)/7)-steerTilt)*Math.min(1,dt*9);
 car.rotation.order='YXZ';car.rotation.x=grounded?(slope?.196:0):clamp(vertical*.042,-.24,.31);car.rotation.z=steerTilt;
 car.position.y=lift;
 if(onBike(ride)){hero.rotation.order='YXZ';hero.rotation.z=steerTilt}
 previousZ=z
}
let heat=0,wanted=false,policeClock=0;
function pursuitAI(dt){
 if(!free||story||mode!=='play')return;
 if(!wanted){
 if(heat<2)return;
 wanted=true;trail=[userPos()];sceneTime=coolOff=policeClock=0;
 let pos=[[x,z+18],[x-18,z],[x,z-18],[x+18,z]].find(a=>valid(...a,1))||[x,z];
 pursuer.position.set(pos[0],0,pos[1]);pursuer.visible=true;hint('Patrol responding • Lose the lights',2)
 }
 sceneTime+=dt;let clear=pursuit(dt);let d=gap(userPos(),loc(pursuer));
 policeClock=d<4?policeClock+dt:0;
 $('year').textContent='★ ★   /   Traffic patrol';
 $('goal').textContent='Escape  •  '+Math.round(coolOff/3.4*100)+'%   /   '+Math.round(d)+' m away';
 if(clear||policeClock>3){wanted=false;pursuer.visible=false;heat=0;hint(clear?'Clear  •  Patrol lost':'Stopped  •  Warning issued',2);if(!clear){stun=1.4;pace=0}}
}
