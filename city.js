const $=id=>document.getElementById(id),T=THREE,S=new T.Scene(),C=new T.PerspectiveCamera(56,1,.08,310);
function createRenderer(){
 const canvas=$('world');
 try{return new T.WebGLRenderer({canvas,antialias:true,alpha:false})}catch{
  const screen=canvas.cloneNode();canvas.replaceWith(screen);
  const g=screen.getContext('2d');
  let ratio=1;
  function rect(a,b,w,h,col){g.fillStyle=col;g.fillRect(a-w/2,b-h/2,w,h)}
  function disk(a,b,r,col,outline=false){
   g.beginPath();g.arc(a,b,r,0,Math.PI*2);
   if(outline){g.strokeStyle=col;g.lineWidth=.14;g.stroke()}else{g.fillStyle=col;g.fill()}
  }
  function person(o,col){
   if(!o.visible)return;
   const {x:a,z:b}=o.position;
   disk(a,b,.47,'#142337');disk(a,b,.38,col);disk(a,b,.19,'#ffe1bc')
  }
  function car(o,col,i){
   if(!o.visible)return;
   let w=onBike(i)?.7:i===3?2.25:1.75,h=vehicleRadius[i]*2;
   g.save();g.translate(o.position.x,o.position.z);g.rotate(-o.rotation.y);
   rect(.09,.14,w+.24,h+.25,'#132331');rect(0,0,w,h,col);
   rect(0,-h*.22,w*.84,h*.19,'#234154');rect(0,h*.31,w*.82,h*.13,'#32465a');
   for(const s of [-1,1]){rect(s*w*.31,-h*.47,w*.25,.15,'#fff7ba');rect(s*w*.31,h*.47,w*.25,.14,'#ff5235')}
   g.restore()
  }
  function render(){
   const W=screen.width,H=screen.height,court=field&&actType!=='route',wide=court&&wideCourt();
   const k=court?Math.min(W/(wide?25:17),H/(wide?19:28)):Math.min(W/26,H/(ride<0?25:44));
   g.fillStyle=court?'#163843':'#53796e';g.fillRect(0,0,W,H);g.save();
   g.translate(W/2,H*(court?.54:.62));g.scale(k,k);g.rotate(court?(wide?-pi/2:0):-yaw);g.translate(court?45:-x,court?15:-z);
   if(!court){
    rect(60,0,106,700,'#d6b582');rect(116,0,200,700,'#24849a');
    for(const a of allRoads)rect(a,0,10,314,'#304152');
    for(const a of cross)rect(-105,a,220,10,'#304152');
    for(const a of allRoads)for(let b=-157;b<157;b+=4)rect(a,b,.11,2,'#f1ce8c');
    for(const a of cross)for(let b=-214;b<5;b+=4)rect(b,a,2,.11,'#f1ce8c');
    for(const [a,b] of blocks){
     rect(a+.45,b+.65,17.5,17.5,'#29414a');rect(a,b,17.24,17.24,'#ede0c1');
     rect(a,b,16.5,16.5,['#aa7968','#7f939c','#c49975'][Math.abs(a+b)/30%3]);
     rect(a+3,b-3,6,5,'#645d60');rect(a+3,b-3.4,5.8,4.7,'#d3b399');disk(a-5,b+4,1.3,'#405367')
    }
    for(const a of [7,127])rect(a===7?-105:-15,a,8,2,'#bd7248');
    for(const a of [-112,-98])for(const b of [-105,105])for(const s of [-5,5])rect(a,b+s,2.76,6,'#87614d');
    for(const [a,b] of ramps)rect(a,b,2.8,2,'#e59947');
    disk(-15,135,2,'#18c693');rect(-15,135,2.6,.7,'white');rect(-15,135,.7,2.6,'white')
   }
   rect(-45,-15,13,17.4,'#fff3cd');rect(-45,-15,12.7,17.1,'#ae593b');rect(-45,-15,.12,17,'#ffeabc');
   for(const q of seats)rect(-45,q.o.position.z,12.7,.07,'#ffd2a4');
   if(court){
    seats.forEach(q=>person(q.o,'#ff752a'));defenders.forEach(q=>person(q.o,'#26e2cf'));
    if(passCue.visible)disk(-45,passCue.position.z,.63,'#69ff88',true)
   }else{
    traffic.forEach((o,i)=>car(o,i%2?'#fbac58':'#cfdbdb',2));
    rides.forEach((o,i)=>car(o,i===ride?'#ffbc36':'#4ad5e8',i));
    walkers.forEach(o=>person(o,'#ddd'));officers.forEach(q=>person(q.o,'#619aff'));
    rivals.forEach(q=>person(q.o,'#ff5346'));car(quarry,'#ff681e',6);car(pursuer,'#e64849',7);
    for(const o of [bag,contact,fugitive])person(o,'#ffb84a');
    for(const o of beacons)if(o.visible)disk(o.position.x,o.position.z,.17,'#ffcb58');
    if(marker.visible)disk(marker.position.x,marker.position.z,1.8+.22*Math.sin(5*t),'#ffcd44',true)
   }
   if(court||ride<0)person(hero,hero.userData.tint||'#ff9e32');
   disk(x,z,court||ride<0?.61:vehicleRadius[ride]+.23,'#ffdc51',true);
   if(!court){g.translate(x,z);g.rotate(yaw);let a=ride<0?1:vehicleRadius[ride]+.73;g.beginPath();g.moveTo(0,-a-.6);g.lineTo(-.42,-a);g.lineTo(.42,-a);g.fillStyle='white';g.fill()}
   g.restore()
  }
  return {render,shadowMap:{},setPixelRatio(v){ratio=v},setSize(w,h){screen.width=w*ratio;screen.height=h*ratio;screen.style.width=w+'px';screen.style.height=h+'px'}}
 }
}
const R=createRenderer();
let lite=false;
try{lite=localStorage.getItem('bellLite')==='yes'}catch{}
function resize(){R.setPixelRatio(Math.min(devicePixelRatio,lite?1:1.45,Math.sqrt((lite?640000:1540000)/(innerWidth*innerHeight))));R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()}
resize();addEventListener('resize',resize);
S.background=new T.Color(0xffc491);S.fog=new T.FogExp2(0xee9d68,.009);
S.add(new T.HemisphereLight(0xffe7db,0x9e8495,1.48));
let sun=new T.DirectionalLight(0xffc37e,3.25);sun.position.set(25,38,-35);S.add(sun);
let sky=new T.Mesh(new T.SphereGeometry(260,32,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,
vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:'varying vec3 v;void main(){vec3 d=normalize(v); float l=length(d-normalize(vec3(.38,.145,-1.))); vec3 c=mix(vec3(1.,.56,.27),vec3(.082,.21,.33),smoothstep(.0,.65,d.y)); gl_FragColor=vec4(c+vec3(1.,.68,.29)*(.45*exp(-6.*l)+1.-smoothstep(.037,.039,l)),1.);}'
}));S.add(sky);
let seed=344;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const cube=new T.BoxGeometry(),tube=new T.CylinderGeometry(.5,.5,1,12),orb=new T.SphereGeometry(.5,12,9),batches=new Map(),mat=new T.MeshStandardMaterial({roughness:.86});
function group(parent=S){let g=new T.Group();parent.add(g);return g}
function part(g,color,x,y,z,w,h,d,geo=cube,rx=0,ry=0,rz=0){
 let o=g?new T.Mesh(geo,new T.MeshStandardMaterial({color})):new T.Object3D();
 o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(rx,ry,rz);
 if(g)(o.castShadow=true,o.receiveShadow=true,g.add(o));else{if(!batches.has(geo))batches.set(geo,[]);o.updateMatrix();batches.get(geo).push([o.matrix,new T.Color(color)])}return o
}
const b=(...a)=>part(null,...a);
function sign(txt,x,y,z,angle=0,w=6,h=1.1,bg='#164c51'){
 let cv=document.createElement('canvas');cv.width=512;cv.height=96;let ctx=cv.getContext('2d');ctx.fillStyle=bg;ctx.fillRect(0,0,512,96);ctx.fillStyle='#fff1cb';ctx.textAlign='center';ctx.font='bold 46px sans-serif';ctx.fillText(txt,256,64,490);
 let tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;
 let panel=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,side:T.DoubleSide}));panel.position.set(x,y,z);panel.rotation.y=angle;S.add(panel)
}
const blocks=[],roads=[-120,-90,-60,-30,0],cross=Array.from({length:11},(_,i)=>i*30-150),pi=Math.PI;
b('#ddac73',-63,-.26,0,156,.4,350);
b('#2297aa',107,-.3,0,184,.35,480);
for(let i=0;i<210;i++)b(i%3?'#74cacc':'#fbe5be',15+rand()*42,-.108,rand()*230-115,.055,.02,rand()*8);
b('#ceae93',-66,-.13,0,146,.2,330);
for(let x of roads){
 b('#464755',x,-.06,0,10,.12,320);
 for(let k of [-1,1])b('#ffe1a2',x+k*4.7,.006,0,.09,.012,320);
 for(let z=-159;z<160;z+=5)b('#eee0c3',x,.012,z,.12,.016,2);
}
for(let z of cross){
 b('#474854',-61,-.02,z,132,.08,10);
 for(let x=-124;x<-4;x+=5)b('#fff1d0',x,.028,z,2,.01,.12);
 for(let x of roads)for(let k=-4;k<=4;k++)b('#e1d6bc',x+k,.026,z+5,.52,.014,1.65)
}
const frond=new T.BufferGeometry();
{
 let pos=[],faces=[];
 for(let i=0;i<=14;i++){
 let f=i/14,dy=1.18*Math.sin(f*2.94)-.79*f,w=.41*Math.pow(Math.sin(f*pi),.7);
 pos.push(0,dy,3.6*f,-w,dy-.14,3.6*f,w,dy-.14,3.6*f);
 if(i){let j=i*3;faces.push(j-3,j,j-2,j-2,j,j+1,j-3,j-1,j,j-1,j+2,j)}
 }
 let back=[...faces].reverse();frond.setAttribute('position',new T.Float32BufferAttribute(pos,3));frond.setIndex(faces.concat(back));let normal=[];for(let i=0;i<pos.length/3;i++)normal.push(0,1,0);frond.setAttribute('normal',new T.Float32BufferAttribute(normal,3));
}
function palm(x,z){
 let h=5.4+rand()*3;
 b('#79503d',x,h/2,z,.27,h,.27,tube);
 for(let j=0;j<8;j++)b('#513930',x,h-j*.44,z,.29,.045,.29,tube);
 for(let i=0;i<14;i++){
 let a=i*2.4;
 b(['#254733','#41633a','#657e38'][i%3],x,h-.12,z,1,1,.65+.43*rand(),frond,0,a,0);
 }
}
for(let z=-152;z<=152;z+=8){
 palm(7,z);b('#f1d4a9',5.7,.24,z,1.2,.48,7.96);
 for(let j=0;j<4;j++)b(j%2?'#322e36':'#f5ad39',5.08,.21,z-3+j*2,.08,.41,1.98);
 if(z%16===0){b('#3b4647',-5.6,3,z,.14,6,.14,tube);b('#333940',-4.6,6,z,2.1,.15,.18);b('#ffdc77',-3.7,5.9,z,.72,.16,.32)}
}
for(let i=0;i<8;i++)b(i%2?'#fff0d9':'#cc402f',11,i*2.8+1.4,-47,4-i*.2,2.81,4-i*.2,tube);
b('#253745',11,22.5,-47,4,.4,4,tube);b('#ffc643',11,23.6,-47,2.2,2,2.2,tube);b('#a33126',11,24.8,-47,3,.55,3,tube);
for(let z=-80;z<=80;z+=20){b('#9b4633',12,.35,z,1.7,.72,5,orb,0,.55);b('#296f8a',12,.56,z,1.44,.52,4.8,orb,0,.55)}
let colors=['#dd9972','#80aaa6','#edca8c','#f6d9bb','#b6bdcb','#b9745a'];
for(let x of [-135,-105,-75,-45,-15])for(let z=-135;z<=135;z+=30){
 if(x===-105&&[105,-105,15].includes(z)||x===-15&&z===135){
 let port=z===105,base=z===-105;
 b(port?'#686476':base?'#777352':'#919082',x,.006,z,19,.035,19);
 if(port||base){
 for(let side of [-1,1])for(let j of [-1,1]){
 let c=port?(j===1?'#973e29':'#214457'):'#434e36';
 b(c,x+side*7,1.22,z+j*5,2.7,2.44,6);
 for(let k=-6;k<7;k++)b('#252f37',x+side*5.63,1.21,z+j*5+k*.46,.06,2.3,.06)
 }
 }
 sign(port?'HARBOUR  /  YARD 09':base?'ARMY  /  CAMP 04':z===15?'TRAFFIC POLICE':'MARINA  /  CLINIC',x,3.7,z-9,0,9,1.5,port?'#903c25':base?'#334931':'#205165');
 for(let k of [-4,4])b('#313a42',x+k,1.9,z-9,.15,3.8,.15);
 if(z===135||z===15){b('#f4e1c4',x,1.43,z-8,8,2.86,2);b('#263546',x,1.62,z-6.97,5.7,1.33,.09)}
 continue
 }
 if(x===-45&&z===-15){
 b('#ba7144',x,.01,z,19,.06,19);
 for(let k=-3.5;k<=3.5;k++)b('#ffe0ab',x,.05,z+k*1.8,14,.02,.1);
 for(let side of [-1,1]){b('#fff4d6',x+7*side,.05,z,.1,.02,18);b('#fff4d6',x,.05,z+9*side,14,.02,.1)}
 b('#fddca6',x,.05,z,.2,.02,17);continue
 }
 blocks.push([x,z]);
 for(let i of [-1,1])for(let j of [-1,1]){
 let a=x+i*4.3,d=z+j*4.3,n=1+Math.floor(rand()*4),h=n*3.1+.6;
 b(colors[Math.floor(rand()*6)],a,h/2,d,8.5,h,8.5);
 b('#fae7cc',a,h,d,8.8,.28,8.8);b('#384953',a,h+.95,d,1.8,1.88,1.8,tube);
 for(let k=0;k<n;k++){
 for(let l of [-2.35,0,2.35]){
 let glass=rand()<.19?'#ffc472':'#334e5a';
 b(glass,a+l,1.66+k*3.1,d+4.27*j,1.48,1.74,.1);
 b(glass,a+4.27*i,1.66+k*3.1,d+l,.1,1.74,1.48)
 }
 b('#fff0d7',a,2.86+k*3.1,d+4.45*j,8.45,.14,.6);
 b('#f8d9ac',a+4.45*i,2.86+k*3.1,d,.6,.14,8.4)
 }
 if(i===1&&j===1&&x>-90&&Math.abs(z)<90)sign(['FILTER KAAPI','MALAR STORES','ANBU TEA','CHENNAI BAKES','MARINA BOOKS'][Math.floor(rand()*5)],a,3.12,d+4.8,0,7.5,1.1,rand()>.5?'#9b3928':'#15505e');
 }
 palm(x+9.3,z-6)
}
sign('MARINA   ↑',-2.5,5,-15,0,5,1.3);b('#43505a',-5,2.65,-15,.13,5.4,.13);
sign('AI & DS   /   LAB',-40,3,-24.6,pi/2);
sign('KHO KHO CLUB',-41,2.7,-5,0);for(let a of [-43,-39])b('#4c3940',a,1.2,-5,.12,2.5,.12);
for(let z=-152;z<=152;z+=8)b('#3a414e',3.9,.024,z+1.3,.21,.008,5.8,cube,0,-1.05);
// Street frontage, power cables, vendors and distant skyline
for(let i=0;i<70;i++){
 let h=9+rand()*32;
 b('#54424a',-107+rand()*76,h*.5,(i%2?1:-1)*(174+rand()*40),3+rand()*5,h,6)
}
for(let u of roads)for(let j=-150;j<150;j+=30){
 let a=u-5.68;
 b('#483b35',a,3.65,j,.19,7.3,.19,tube);
 b('#393538',a,7,j,1.55,.11,.1);
 for(let k=0;k<3;k++)for(let n=0;n<10;n++){
 let y=q=>7.13-4*(.68+k*.13)*q*(1-q);
 b('#28242a',a-.55+k*.55,(y(n/10)+y((n+1)/10))/2,j+n*3+1.5,.027,.029,3.036,cube,-Math.atan((y((n+1)/10)-y(n/10))/3))
 }
 for(let dir of [-1,1]){
 if(u<-60||Math.abs(j)>90||u===0&&dir===1||u===-30&&j===-30&&dir<0||u===-60&&j===-30&&dir>0)continue;
 let x=u+dir*6.28;
 for(let k of [11,19]){
 let zz=j+k;
 b('#29323e',x,1.34,zz,.24,2.68,6.7);
 for(let q=0;q<12;q++)b(q%3?'#39424a':'#564c46',x-dir*.14,.21+q*.201,zz,.05,.047,6.66);
 for(let q=-5;q<=5;q++)b(q%2?'#d0864f':'#f4d094',x-dir*.54,2.91,zz+q*.607,1.3,.09,.61,cube,0,0,dir*.19);
 b('#ffcf78',x-dir*.32,2.62,zz,.1,.075,4.4);
 for(let q of [-3.4,3.4])b('#705548',x-dir*.14,1.43,zz+q,.25,2.86,.23);
 if(dir===-1&&u===0)sign(['மலர் டீ கடை','SARAVANA STORES','அன்பு உணவகம்','PAPER MART','METRO BAKES','சென்னை'][Math.floor(rand()*6)],x+.31,3.63,zz,pi/2,6.6,1.12,k===11?'#793323':'#29574c')
 }
 }
}
for(let z of [-73,-32,24,66]){
 b('#70452d',6.72,.81,z,1.44,.26,2.5);
 b('#b34522',6.72,2.17,z,2.2,.19,2.93);
 for(let s of [-1,1]){
 b('#202934',6.72,.43,z+s*.82,.81,.125,.81,tube,0,0,pi/2);
 b('#e4ac6b',6.72,1.43,z+s*1.08,.071,1.48,.071)
 }
 for(let i=0;i<24;i++)b(i%3?'#e79f25':'#638442',6.26+rand(),1,z-1+rand()*2,.22,.199,.24,orb)
}
R.shadowMap.enabled=!lite;R.shadowMap.type=T.PCFShadowMap;
sun.castShadow=!lite;sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.035;sun.shadow.bias=-.0005;
Object.assign(sun.shadow.camera,{left:-24,right:24,bottom:-24,top:24,near:1,far:125});sun.shadow.camera.updateProjectionMatrix();S.add(sun.target);
let texCanvas=document.createElement('canvas');texCanvas.width=texCanvas.height=512;
let cx=texCanvas.getContext('2d'),buf=cx.createImageData(512,512);
for(let i=0;i<buf.data.length;i+=4){let v=166+rand()*89;buf.data.set([v,v,v,255],i)}
cx.putImageData(buf,0,0);
for(let j=0;j<340;j++){cx.fillStyle='rgba(33,23,19,.12)';cx.fillRect(rand()*512,rand()*512,rand()*6,rand()*110)}
let grain=new T.CanvasTexture(texCanvas);grain.wrapS=grain.wrapT=T.RepeatWrapping;
mat.onBeforeCompile=s=>{
 s.uniforms.grain={value:grain};
 s.vertexShader='varying vec3 pos;\n'+s.vertexShader.replace('#include <project_vertex>','pos=(instanceMatrix*vec4(transformed,1.)).xyz;\n#include <project_vertex>');
 s.fragmentShader='varying vec3 pos; uniform sampler2D grain;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec2 co=pos.xz+pos.y*vec2(.86,.73);
 float n=texture2D(grain,co*.12).x;
 float wear=texture2D(grain,co*.037).x;
 diffuseColor.rgb*=pow(n*wear,1.46)*1.12;
 if(pos.x>15. && pos.y<0.){diffuseColor.rgb=vec3(.045,.30,.36)*(.84+.35*n)+vec3(.44,.2,.08)*smoothstep(.88,.99,texture2D(grain,pos.xz*vec2(.19,.01)).r);}
 if(pos.y<.06&&pos.y>=0.){
 float stripes=smoothstep(.7,.98,texture2D(grain,co*vec2(.115,.018)).r);
 float ray=pow(max(0.,dot(normalize(pos-cameraPosition),normalize(vec3(.38,0.,-1.)))),18.);
 diffuseColor.rgb+=vec3(.48,.147,.034)*ray*stripes;
 }`);
};
for(let z of [-22.7,-7.3]){b('#ff8e26',-45,1.56,z,.18,.22,.18,tube);b('#ff8a35',-45,.115,z,.53,.075,.53,tube)}
for(let i=0;i<2;i++){
 let a=-37.3+i*.9;
 b('#414656',a,.21+i*.21,-15,.86,.42+i*.42,15);
 for(let j=0;j<21;j++){
 let zz=-22+j*.68;
 b(['#23567d','#fff1c7','#da6121','#3a7264'][(i+j)%4],a,.74+i*.42,zz,.45,.59,.43,orb);
 b('#7f4c34',a,1.12+i*.42,zz,.25,.3,.26,orb);
 b('#191b23',a,1.2+i*.42,zz,.28,.21,.28,orb)
 }}
for(let z of [-22.7,-7.3])b('#f6d6a2',-45,.82,z,.105,1.6,.105,tube);
for(let i=0;i<6;i++){
 let a=-33.7,z=-20.5+i*2.15;
 b('#3a3530',a,.42,z,.66,.85,.65,tube);b('#ffaf56',a,.88,z,.67,.11,.67,tube)
}
const allRoads=[-210,-150,...roads];
b('#68836b',-176,-.18,0,80,.26,326);
for(let a of [-210,-150]){
 b('#343e4c',a,-.06,0,11,.12,320);
 for(let j=-157;j<158;j+=4){
  b('#faf2cf',a,.01,j,.15,.02,2);
  for(let k of [-1,1])b(j%8===-1||j%8===7?'#ff583c':'#fff9de',a+5*k,.01,j,.58,.02,4)
 }
}
for(let z of cross){
 b('#404958',-170,-.02,z,92,.08,10);
 for(let j=-213;j<-125;j+=5)b('#ffdb94',j,.027,z,2,.01,.15)
}
for(let i=0;i<16;i++)for(let j=0;j<3;j++)b((i+j)%2?'#121d33':'#fff7d4',-154.5+i*.6,.045,j*.6,.6,.02,.6);
for(let a of [-150,-210])for(let z of [-60,0,60]){
 for(let d of [-1,1])b('#ff5b38',a+d*5,2.6,z,.45,5.2,.5);
 b('#172839',a,5.2,z,10.6,.95,.6);
 for(let i=-4;i<=4;i++)b(i%2?'#ff6937':'#fff0cb',a+i,5.2,z,.85,.45,.64)
}
for(let z=-135;z<150;z+=30){
 blocks.push([-180,z]);
 for(let i=0;i<6;i++)b(i%2?'#2b5068':'#f3b265',-180,i*.36,z,16-i*2,.72,16);
 b('#18414f',-180,3,z,6,1,16)
}
// Divide fixed scenery into city blocks to cull distant geometry on mobile.
for(let [geo,items] of batches){
 const chunks=new Map();
 for(let item of items){let m=item[0].elements,key=Math.floor(m[12]/48)+','+Math.floor(m[14]/48);
 if(!chunks.has(key))chunks.set(key,[]);chunks.get(key).push(item)}
 for(let list of chunks.values()){let mesh=new T.InstancedMesh(geo,mat,list.length);list.forEach(([m,color],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,color)});mesh.castShadow=mesh.receiveShadow=true;S.add(mesh)}}
function shadow(g,w,d){let o=new T.Mesh(new T.CircleGeometry(1,20),new T.MeshBasicMaterial({color:0x201428,transparent:true,opacity:.37,depthWrite:false}));o.rotation.x=-pi/2;o.position.y=.045;o.scale.set(w,d,1);g.add(o)}
// Anatomical profile rings in local metres. Each moving segment has its own pivot.
function human(shirt,simple=false){
 let g=group(),skin='#925238',hair='#181419',pants='#232d3a',joints=[],body=group(g),spine=group(body);
 shadow(g,.37,.22);body.position.y=.92;
 function loft(parent,col,sections,n=14){
  let pts=[],ix=[];
  sections.forEach(([y,w,d,z=0],j)=>{for(let i=0;i<n;i++){
    let a=i*2*pi/n;pts.push(w*Math.sin(a),y,z+d*Math.cos(a));
    if(j){let k=(j-1)*n+i,l=(j-1)*n+(i+1)%n;ix.push(k,l,k+n,l,l+n,k+n)}
  }});
  let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setIndex(ix);geo.computeVertexNormals();
  let o=new T.Mesh(geo,new T.MeshStandardMaterial({color:col}));parent.add(o);return o
 }
 loft(spine,shirt,[[-.085,0,0],[-.075,.185,.127],[.015,.184,.128],[.04,.173,.121],[.065,.181,.13],[.15,.163,.12],[.31,.203,.132,-.016],[.414,.216,.108],[.454,.163,.093],[.485,.065,.064]]);
 part(spine,skin,0,.504,0,.14,.18,.145,tube);
 loft(spine,'#87321c',[[.437,.112,.105],[.495,.094,.085],[.504,.089,.079]]);
 let head=group(spine);head.position.set(0,.52,-.025);
 loft(head,skin,[[-.01,.03,.04,-.068],[.02,.074,.085,-.028],[.096,.102,.109],[.165,.105,.111],[.221,.085,.093],[.25,0,0]]);
 part(head,hair,0,.205,.015,.236,.18,.25,orb);
 part(head,hair,0,.136,.075,.208,.173,.125,orb);
 if(!simple){
 for(let i=0;i<34;i++){
 let a=i*2.4,u=i<19?1:.74;
 part(head,i%3?'#20191a':'#30201a',u*.088*Math.sin(a),.197+rand()*.058+.048*(1-u),.009+u*.097*Math.cos(a),.06+rand()*.05,.074,.086,orb,rand(),a,.35)
 }
 part(head,skin,0,.093,-.111,.034,.061,.045,orb,.25);
 part(head,'#552e2a',0,.049,-.111,.06,.008,.009,orb);
 let bag=group(spine);bag.position.set(0,.004,.172);
 loft(bag,'#142334',[[-.067,0,0],[-.052,.14,.081],[-.012,.16,.104],[.293,.152,.098],[.366,.114,.072],[.388,0,0]]);
 loft(bag,'#2e4150',[[-.017,.126,.031,.09],[.022,.138,.058,.09],[.14,.13,.049,.09],[.157,.123,.023,.09]]);
 part(bag,'#b78750',0,.202,.1,.068,.046,.009);
 part(bag,'#ad815b',0,.12,.144,.23,.007,.006);
 for(let s of [-1,1]){
 part(bag,'#ba8a52',s*.125,.263,.065,.013,.123,.016);
 part(spine,'#192637',s*.14,.314,.012,.058,.322,.244,orb,0,0,-s*.12);
 part(spine,'#192637',s*.153,.245,-.089,.039,.31,.03,cube,.22,0,-s*.12)
 }}
 for(let s of [-1,1]){
 part(head,skin,s*.098,.102,.012,.035,.071,.037,orb);
 if(!simple){part(head,hair,s*.043,.129,-.103,.059,.012,.012,orb,0,-s*.35,s*.1);part(head,'#231915',s*.043,.112,-.104,.033,.012,.012,orb)}
 let leg=group(body),calf=group(leg),arm=group(spine),fore=group(arm);
 leg.position.set(.093*s,0,0);calf.position.y=-.439;arm.position.set(.219*s,.386,0);fore.position.y=-.292;
 loft(leg,pants,[[-.485,.044,.046],[-.425,.065,.073],[-.366,.061,.075],[-.16,.084,.1],[-.042,.095,.109],[.038,.08,.083],[.07,0,0]]);
 loft(calf,pants,[[-.393,.057,.068],[-.348,.055,.063],[-.325,.061,.064],[-.24,.058,.065,.012],[-.132,.072,.085,.019],[-.056,.061,.076],[0,.066,.072],[.052,.037,.036]]);
 loft(calf,'#253343',[[-.444,.065,.139,-.047],[-.422,.068,.14,-.047],[-.384,.064,.116,-.031],[-.35,.057,.059],[ -.34,0,0]]);
 part(calf,'#d2c4ad',0,-.441,-.047,.145,.044,.301,orb);
 arm.rotation.z=s*.14;
 loft(arm,shirt,[[-.298,.052,.056],[-.239,.069,.073],[-.196,.068,.072],[-.176,.061,.064],[-.064,.078,.083],[.005,.074,.084],[.043,.048,.06],[.06,0,0]]);
 part(arm,shirt,0,-.24,0,.15,.05,.15,tube);
 loft(fore,skin,[[-.252,.031,.032],[-.176,.035,.04],[-.083,.052,.054],[0,.051,.057],[.044,.044,.04]]);
 part(fore,skin,0,-.297,-.012,.074,.158,.085,orb,.13);
 if(!simple){part(fore,skin,-s*.021,-.278,-.052,.038,.076,.036,orb,.4);if(s<0)part(fore,'#171d21',0,-.218,0,.08,.03,.078,tube)}
 joints.push({s,leg,calf,arm,fore})
 }
 g.pose={body,head,spine,joints};let phase=0;
 g.move=(speed,dt,biking=false,dancing=false)=>{
 let f=Math.min(1,speed/2),fast=speed>3;
 phase+=dt*(fast?12:7)*f;
 body.position.y=biking?.96:.92+f*.032*Math.sin(phase*2)+.004*Math.sin(t*3);
 spine.rotation.x=biking?-.43:-f*(fast?.25:.085);
 spine.rotation.y=.138*f*Math.cos(phase);
 head.rotation.y=.075*Math.sin(t*1.55);
 joints.forEach(({s,leg,calf,arm,fore})=>{
 let p=phase+(s>0?pi:0);if(dancing){body.position.x=.11*Math.sin(t*4);body.position.y=.89+Math.sin(t*8)*.026}else body.position.x=0;
 leg.position.x=s*(biking?.185:.093);leg.rotation.z=biking?s*.34:0;
 leg.rotation.x=dancing?.15+.48*Math.max(0,s*Math.sin(t*4)):biking?1.28:.07+f*Math.sin(p)*(fast?.87:.53);
 calf.rotation.x=dancing?-.22-.61*Math.max(0,s*Math.sin(t*4)):biking?-1.56:-.14-f*Math.max(0,Math.cos(p))*(fast?1.27:.79);
 arm.rotation.x=biking?1.05:-.12-f*Math.sin(p)*(fast?.88:.46);
 fore.rotation.x=biking?.31:.32+f*(fast?.94:.26);
 arm.rotation.z=s*(dancing?1.34+Math.sin(t*5)*.84:.135)
 })
 };return g
}
let hero=human('#bd542a'),runner=human('#1c8085',true);
function coachwork(g,col,profile){
 let pos=[],indices=[],n=12;
 profile.forEach(([z,w,low,high],j)=>{
 let f=.08;
 [[-w+f,low],[-w,low+f],[-w,(low+high)*.5],[-w+.03,high-f],[-w+.12,high],[0,high+.045],[w-.12,high],[w-.03,high-f],[w,(low+high)*.5],[w,low+f],[w-f,low],[0,low]].forEach(([x,y],i)=>{
 pos.push(x,y,z);let a=j*n+i,b=j*n+(i+1)%n;if(j)indices.push(a-n,b-n,a,b-n,b,a)
 })
 });
 for(let i=1;i<n-1;i++){let k=n*(profile.length-1);indices.push(0,i,i+1,k,k+i+1,k+i)}
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(indices);geo.computeVertexNormals();
 let o=new T.Mesh(geo,new T.MeshStandardMaterial({color:col,side:T.DoubleSide,roughness:.37,metalness:.24}));o.castShadow=true;g.add(o)
}
function vehicle(type,col){
 let g=group(),auto=type===1,bike=type===2,w=bike?.42:auto?1.55:1.86,l=bike?1.95:auto?2.68:3.9;
 shadow(g,w*.8,l*.57);
 for(let s of [-1,1])for(let k of bike?[0]:[-1,1]){
 if(auto&&s<0&&k===1)continue;
 let xx=auto&&s<0?0:k*w*.45;
 part(g,'#17202b',xx,.34,s*l*.34,.64,.21,.64,tube,0,0,pi/2);
 part(g,'#aab0ae',xx,.34,s*l*.34,.33,.225,.33,tube,0,0,pi/2)
 }
 if(bike){
 part(g,col,0,.69,0,.52,.53,1.25,orb);part(g,'#282130',0,.93,.18,.44,.16,.9);
 part(g,'#303442',0,.89,-.59,.11,.81,.12,tube,.26);part(g,'#192337',0,1.25,-.48,.9,.08,.1);
 for(let s of [-1,1]){
 part(g,'#28242a',s*.21,.46,.42,.13,.74,.13,tube,1.32);
 part(g,'#ad9f8c',s*.21,.54,.78,.122,.08,.122,tube,1.32);
 part(g,'#171f2b',s*.395,1.335,-.47,.03,.22,.036,tube,0,0,s*.38);
 part(g,'#3c5062',s*.44,1.44,-.48,.194,.103,.045,orb);
 part(g,'#ed8d28',s*.18,.78,.69,.087,.053,.042)
 }
 part(g,'#ffcf64',0,.68,.835,.247,.116,.03);
 part(g,'#262833',0,.606,.67,.196,.25,.041,cube,-.56);
 part(g,col,0,.805,.52,.42,.232,.65,orb);
 part(g,'#fff3bf',0,1,-.69,.33,.32,.2,orb);part(g,'#fa443e',0,.84,.839,.27,.086,.058).material.emissive.set('#fa2112')
 }else{
 let end=l/2;
 if(auto){
 coachwork(g,col,[[-1.34,.51,.29,.9],[-.87,.73,.31,1.02],[.92,.8,.31,1.04],[1.34,.76,.32,1.02]]);
 coachwork(g,'#1a2330',[[-1.19,.52,.9,1.1],[-.79,.68,.92,1.81],[.95,.78,.91,1.86],[1.28,.73,.91,1.65]]);
 part(g,'#465662',0,1.42,1.29,1,.34,.024);
 part(g,'#1b1e24',0,1.42,1.307,.91,.28,.021);
 for(let q=0;q<4;q++)part(g,'#482e25',0,.68+q*.065,1.351,.76,.028,.019);
 part(g,'#225942',0,.966,1.35,1.41,.061,.02)
 }else{
 coachwork(g,col,[[-1.95,.74,.28,.75],[-1.72,.91,.26,.87],[-.92,.94,.25,.94],[1.32,.95,.25,.99],[1.95,.84,.31,.91]]);
 coachwork(g,'#243743',[[-1.09,.85,.8,.93],[-.43,.73,.86,1.47],[.84,.74,.86,1.5],[1.59,.85,.84,1]]);
 coachwork(g,col,[[-.45,.71,1.425,1.48],[.25,.75,1.46,1.52],[.88,.73,1.43,1.5]]);
 for(let side of [-1,1]){
 part(g,'#121d27',side*.787,1.19,.14,.086,.57,.09,cube,0,0,side*.21);
 part(g,col,side*.98,1,-.82,.24,.13,.205,orb);
 for(let iz of [-.12,.98])part(g,'#202531',side*.949,.84,iz,.02,.05,.2)
 }
 part(g,'#14232c',0,.717,1.96,1.65,.105,.013);
 part(g,'#eeeeee',0,.785,1.97,.13,.066,.03,orb)
 }
 for(let s of [-1,1]){
 part(g,'#17202b',0,.355,s*end,w*.88,.115,.076);
 for(let k of [-1,1]){
 let lens=part(g,s>0?'#ed3418':'#fff2c0',k*w*.334,.716,s*(end+.02),auto?.14:.46,auto?.25:.133,.066);
 lens.material.emissive.set(s>0?'#e01e0c':'#ffd587');
 part(g,'#ffe8a3',k*w*.334,.75,s*(end+.058),auto?.088:.36,.025,.013);
 }}
 part(g,'#f3cb6e',0,.517,end+.034,.43,.146,.022);
 for(let i=0;i<7;i++)part(g,'#37373c',(i-3)*.046,.517,end+.048,.021,.071,.01)
 }
 return g
}
let fill=new T.DirectionalLight(0xffeadc,.48);fill.position.set(0,4,10);S.add(fill);
let rides=[vehicle(1,'#ffb416'),vehicle(2,'#db4932'),vehicle(0,'#4289a0')];
let traffic=roads.map((a,i)=>{let g=vehicle(i%2,['#c04936','#ffb22c','#e1e1d6'][i%3]);g.position.set(a+2.6,0,40*i-40);return g});
let marker=group(),gold=new T.MeshBasicMaterial({color:0xffbd54});
let ring=new T.Mesh(new T.TorusGeometry(1.58,.085,7,40),gold);ring.rotation.x=pi/2;ring.position.y=.12;marker.add(ring);
let arrow=new T.Mesh(new T.OctahedronGeometry(.43),gold);arrow.scale.y=1.6;marker.add(arrow);

const walkers=['#536c84','#bc8942','#668067','#854940','#475c6e'].map(c=>human(c,true));
