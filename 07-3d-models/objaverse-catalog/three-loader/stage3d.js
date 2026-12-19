// 质感 A：three.js 真 3D 层（真实材质、灯光、软阴影、雾 = 景深感，2D 合成时再加泛光）
// 用法（scene.html 里已接好）：const c = S3D.bars({...}); 再用 S3D.put(ctx, c) 合成到 2D 画布
import * as THREE from './three.module.js';
const W=1080,H=1440;
const R=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
R.setSize(W,H,false);R.setPixelRatio(1);R.outputColorSpace=THREE.SRGBColorSpace;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.15;
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.setClearColor(0x000000,0);
const cam=new THREE.PerspectiveCamera(32,W/H,.1,200);

// 地面四周渐隐成透明：远处直接露出 2D 舞台底色，不再出现地面边缘那道暗带
const FADE=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),r=g.createRadialGradient(128,128,0,128,128,128);r.addColorStop(0,'#fff');r.addColorStop(.35,'#fff');r.addColorStop(.8,'#000');r.addColorStop(1,'#000');g.fillStyle=r;g.fillRect(0,0,256,256);const t=new THREE.CanvasTexture(c);return t})();
function stage(){const s=new THREE.Scene();s.fog=new THREE.Fog(0x0a0912,18,46);
 s.add(new THREE.AmbientLight(0xffffff,.25));s.add(new THREE.HemisphereLight(0x8f7bff,0x1a0f24,.55));
 const key=new THREE.SpotLight(0xffffff,260,60,Math.PI/5,.55,1.6);key.position.set(-6,14,10);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.radius=6;key.shadow.bias=-.0005;s.add(key);s.add(key.target);
 const p1=new THREE.PointLight(0x7a5cff,70,40,1.6);p1.position.set(-9,9,-12);s.add(p1);
 const p2=new THREE.PointLight(0xff6fb4,45,40,1.6);p2.position.set(9,9,-12);s.add(p2);
 const fl=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshStandardMaterial({color:0x14101f,roughness:.5,metalness:.25,alphaMap:FADE,transparent:true,depthWrite:false}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;s.add(fl);return s}

// 相机：围绕 (0,ty,0)，d 距离，pitch 俯角，yaw 水平角
function place(c){const {d=16,pitch=.35,yaw=0,ty=2.5}=c||{};cam.position.set(Math.sin(yaw)*Math.cos(pitch)*d,ty+Math.sin(pitch)*d,Math.cos(yaw)*Math.cos(pitch)*d);cam.lookAt(0,ty,0);cam.updateMatrixWorld();cam.updateProjectionMatrix()}
function project(x,y,z){const v=new THREE.Vector3(x,y,z).project(cam);return [(v.x+1)/2*W,(1-v.y)/2*H,v.z]}

const SLOTS={};function snap(slot){const c=SLOTS[slot]||(SLOTS[slot]=Object.assign(document.createElement('canvas'),{width:W,height:H}));const g=c.getContext('2d');g.clearRect(0,0,W,H);g.drawImage(R.domElement,0,0);return c}

// ---------- 3D 柱状排行 ----------
const MAT={grey:new THREE.MeshStandardMaterial({color:0x3e3c4c,roughness:.38,metalness:.25}),
 hi:new THREE.MeshPhysicalMaterial({color:0x8e72ff,emissive:0x4a2ccf,emissiveIntensity:.55,roughness:.18,metalness:.1,clearcoat:1,clearcoatRoughness:.1}),
 off:new THREE.MeshStandardMaterial({color:0x2a2838,roughness:.55,metalness:.2}),
 on:new THREE.MeshPhysicalMaterial({color:0x2bd46b,emissive:0x0f6b3a,emissiveIntensity:.5,roughness:.25,clearcoat:.8}),
 miss:new THREE.MeshPhysicalMaterial({color:0xff5a4a,emissive:0x9a1e14,emissiveIntensity:.9,roughness:.2,clearcoat:1})};
let BS=null,BK='';
function bars(o){const n=o.items.length,key=n+'|'+o.hi;if(BK!==key){BS=stage();BS.userData.m=[];const gap=1.6;
  for(let i=0;i<n;i++){const geo=new THREE.BoxGeometry(1,1,1);geo.translate(0,.5,0);const m=new THREE.Mesh(geo,i===o.hi?MAT.hi:MAT.grey);m.castShadow=true;m.receiveShadow=true;m.position.x=(i-(n-1)/2)*gap;BS.add(m);BS.userData.m.push(m)}BK=key}
 const mx=Math.max(...o.items.map(x=>x[1]));BS.userData.m.forEach((m,i)=>{m.scale.y=Math.max(.001,6*o.items[i][1]/mx*(o.grow?o.grow[i]:1))});
 place(o.cam);R.render(BS,cam);
 return {c:snap(o.slot||'a'),top:i=>{const m=BS.userData.m[i];return project(m.position.x,m.scale.y+.35,0)},base:i=>project(BS.userData.m[i].position.x,0,.9)}}

// ---------- 3D 考卷格子 ----------
let GS=null,GK='';
function grid(o){const C=o.cols||8,n=o.total,key=n+'|'+C;if(GK!==key){GS=stage();GS.userData.m=[];const s=1.12,rows=Math.ceil(n/C);
  for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(1,.22,1),MAT.off);m.castShadow=true;m.receiveShadow=true;m.position.set((i%C-(C-1)/2)*s,.11,(Math.floor(i/C)-(rows-1)/2)*s);GS.add(m);GS.userData.m.push(m)}GK=key}
 GS.userData.m.forEach((m,i)=>{const st=o.state[i]||0;m.material=st==2?MAT.miss:st==1?MAT.on:MAT.off;m.position.y=.11+(st==2?.55*(o.lift||1):st==1?.12:0)});
 place(o.cam);R.render(GS,cam);
 return {c:snap(o.slot||'a'),at:i=>{const m=GS.userData.m[i];return project(m.position.x,m.position.y+.2,m.position.z)}}}

// 合成到 2D：本体 + 泛光（亮部模糊叠加）
const MK=Object.assign(document.createElement('canvas'),{width:W,height:H}),mg=MK.getContext('2d');
function put(g,c,alpha=1,bloom=.45){// 边缘渐隐，让 3D 地面融进 2D 舞台底，不出现分界线
 mg.globalCompositeOperation='source-over';mg.clearRect(0,0,W,H);mg.drawImage(c,0,0);mg.globalCompositeOperation='destination-in';
 const rg=mg.createRadialGradient(W/2,H*.48,260,W/2,H*.48,820);rg.addColorStop(0,'rgba(0,0,0,1)');rg.addColorStop(1,'rgba(0,0,0,0)');mg.fillStyle=rg;mg.fillRect(0,0,W,H);c=MK;
 g.save();g.globalAlpha*=alpha;g.drawImage(c,0,0);if(bloom>0){g.globalCompositeOperation='lighter';g.globalAlpha*=bloom;g.filter='brightness(.9) contrast(3) blur(22px)';g.drawImage(c,0,0);g.filter='none'}g.restore()}

window.S3D={bars,grid,put,project};
