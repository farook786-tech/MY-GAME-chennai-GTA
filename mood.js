// Road ambience and a speed-linked engine bed. No external audio files.
let engine,amp,night=.12;
function motor(speed){
 if(!ac)return;
 if(!engine){
 let filter=ac.createBiquadFilter();filter.type='lowpass';filter.frequency.value=195;
 engine=ac.createOscillator();engine.type='sawtooth';amp=ac.createGain();amp.gain.value=0;
 engine.connect(filter);filter.connect(amp);amp.connect(ac.destination);engine.start();
 }
 let rpm=36+speed*3.2+(ride===1?15:0);
 engine.frequency.setTargetAtTime(rpm+Math.sin(t*14)*1.3,ac.currentTime,.057);
 amp.gain.setTargetAtTime(speed?.032+.001*speed:0,ac.currentTime,.08)
}
const hemi=S.children.find(c=>c.isHemisphereLight),headlights=new T.SpotLight(0xffdfaa,0,26,.56,.6,1.3);
S.add(headlights,headlights.target);
const glow=document.createElement('canvas');glow.width=glow.height=64;
let brush=glow.getContext('2d'),grad=brush.createRadialGradient(32,32,0,32,32,32);
grad.addColorStop(0,'#fffbe8');grad.addColorStop(.1,'#ffbd68bc');grad.addColorStop(.4,'#ff91233b');grad.addColorStop(1,'#ea5c0000');brush.fillStyle=grad;brush.fillRect(0,0,64,64);
const haloMat=new T.SpriteMaterial({map:new T.CanvasTexture(glow),transparent:true,depthWrite:false,blending:T.AdditiveBlending});
const lamps=[];
for(let j=-144;j<=144;j+=16){let lamp=new T.Sprite(haloMat);lamp.position.set(-3.7,5.78,j);lamp.scale.setScalar(5);S.add(lamp);lamps.push(lamp)}
const baseFog=new T.Color(0xee9d68),darkFog=new T.Color(0x273452);
sky.material.uniforms.twilight={value:0};
sky.material.fragmentShader='uniform float twilight;'+sky.material.fragmentShader.replace('gl_FragColor=vec4(c+', 'gl_FragColor=vec4(mix(c,vec3(.036,.069,.165)+vec3(.46,.115,.095)*exp(-d.y*9.),twilight)+(1.-twilight)*');
function ambience(dt){
 let v=field?0:story?[.33,.58,.87,.93,.61,.09][idx%6]:.5-.46*Math.cos(roamTime*.035);
 night+=(v-night)*Math.min(1,dt*2.3);
 sky.material.uniforms.twilight.value=night;S.fog.color.copy(baseFog).lerp(darkFog,night);
 sun.intensity=3.25-2.91*night;hemi.intensity=1.53-.62*night;
 hemi.color.setRGB(1-night*.61,.82-night*.29,.72+night*.24);
 haloMat.opacity=night+.13;lamps.forEach(o=>o.visible=o.position.distanceTo(C.position)<78);
 let a=ride>=0?-rides[ride].rotation.y:yaw;
 headlights.position.set(x+Math.sin(a)*1.85,1.2,z-Math.cos(a)*1.85);
 headlights.target.position.set(x+Math.sin(a)*10,0,z-Math.cos(a)*10);
 headlights.intensity=ride>=0&&!lite?night*74:0;
 let f=ride>=0?59+Math.min(12,Math.abs(pace)*.52):56;
 C.fov+=(f-C.fov)*Math.min(1,dt*5);C.updateProjectionMatrix()
}
