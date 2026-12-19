// 质感 A：加载现成 3D 模型（.glb），用猫学长同一套灯光/雾/地面渲染，再用 S3D.put 合成到 2D 画布
// 用法：await M3D.load('watch','assets/models/old_wrist_watch.glb',{size:6});
//      const c=M3D.render({id:'watch',rx,ry,rz,y,cam:{d,pitch,yaw,ty},nodes:{minute:{rz:-a}},anim:t});  S3D.put(ctx,c)
// nodes：按模型里的节点名单独转动（如手表的 hour / minute / second 指针）；anim：模型自带动画播放到第 t 秒
import * as THREE from './three.module.js';
import {GLTFLoader} from './loaders/GLTFLoader.js';
const W=1080,H=1440;
const R=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});
R.setSize(W,H,false);R.setPixelRatio(1);R.outputColorSpace=THREE.SRGBColorSpace;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.15;
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.setClearColor(0x000000,0);
const cam=new THREE.PerspectiveCamera(32,W/H,.1,200);
const FADE=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),r=g.createRadialGradient(128,128,0,128,128,128);r.addColorStop(0,'#fff');r.addColorStop(.35,'#fff');r.addColorStop(.8,'#000');r.addColorStop(1,'#000');g.fillStyle=r;g.fillRect(0,0,256,256);return new THREE.CanvasTexture(c)})();
function stage(floor=true){const s=new THREE.Scene();s.fog=new THREE.Fog(0x0a0912,18,46);
 s.add(new THREE.AmbientLight(0xffffff,.35));s.add(new THREE.HemisphereLight(0x8f7bff,0x1a0f24,.6));
 const key=new THREE.SpotLight(0xffffff,320,60,Math.PI/5,.55,1.6);key.position.set(-6,14,10);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.radius=6;key.shadow.bias=-.0005;s.add(key);s.add(key.target);
 const fill=new THREE.DirectionalLight(0xffffff,.8);fill.position.set(6,4,12);s.add(fill);
 const p1=new THREE.PointLight(0x7a5cff,90,40,1.6);p1.position.set(-9,9,-12);s.add(p1);
 const p2=new THREE.PointLight(0xff6fb4,60,40,1.6);p2.position.set(9,9,-12);s.add(p2);
 if(floor){const fl=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.MeshStandardMaterial({color:0x14101f,roughness:.5,metalness:.25,alphaMap:FADE,transparent:true,depthWrite:false}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;s.add(fl)}
 return s}
function place(c){const {d=16,pitch=.35,yaw=0,ty=2.5}=c||{};cam.position.set(Math.sin(yaw)*Math.cos(pitch)*d,ty+Math.sin(pitch)*d,Math.cos(yaw)*Math.cos(pitch)*d);cam.lookAt(0,ty,0);cam.updateMatrixWorld();cam.updateProjectionMatrix()}
const M={};const loader=new GLTFLoader();
// o.size：模型（或 o.focus 指定的那个部件）最长边缩放到多少单位（柱状图一根柱宽 = 1）；o.lift：离地高度
// o.focus：节点名，以这个部件为中心和尺寸基准（如手表只看表头 'body_r_low'，表带可以出画）
async function load(id,url,o={}){const g=await loader.loadAsync(url);const root=g.scene;root.updateMatrixWorld(true);
 let fo=root;if(o.focus){root.traverse(n=>{if(n.name===o.focus)fo=n});if(fo===root)throw new Error('M3D: 没有节点 '+o.focus)}
 const box=new THREE.Box3().setFromObject(fo),sz=box.getSize(new THREE.Vector3()),ct=box.getCenter(new THREE.Vector3());
 const k=(o.size||6)/Math.max(sz.x,sz.y,sz.z);const pivot=new THREE.Group();root.position.sub(ct);pivot.add(root);pivot.scale.setScalar(k);
 const holder=new THREE.Group();holder.add(pivot);holder.position.y=(o.lift??(sz.y*k/2+.05));
 root.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});
 const s=stage(o.floor!==false);s.add(holder);
 const nodes={};root.traverse(n=>{if(n.name){nodes[n.name]=n;n.userData.r0=n.rotation.clone()}});
 const mixer=g.animations.length?new THREE.AnimationMixer(root):null,acts=mixer?g.animations.map(a=>mixer.clipAction(a)):[];acts.forEach(a=>a.play());
 M[id]={s,holder,nodes,mixer,clips:g.animations.map(a=>a.name),names:Object.keys(nodes)};return M[id]}
const SLOTS={};function snap(slot){const c=SLOTS[slot]||(SLOTS[slot]=Object.assign(document.createElement('canvas'),{width:W,height:H}));const g=c.getContext('2d');g.clearRect(0,0,W,H);g.drawImage(R.domElement,0,0);return c}
function render(o){const m=M[o.id];if(!m)throw new Error('M3D: 模型未加载 '+o.id);
 m.holder.rotation.set(o.rx||0,o.ry||0,o.rz||0);if(o.y!=null)m.holder.position.y=o.y;if(o.x!=null)m.holder.position.x=o.x;
 for(const [n,r] of Object.entries(o.nodes||{})){const nd=m.nodes[n];if(!nd)throw new Error('M3D: 没有节点 '+n+'，可用：'+m.names.join(','));const r0=nd.userData.r0;nd.rotation.set(r0.x+(r.rx||0),r0.y+(r.ry||0),r0.z+(r.rz||0))}
 if(m.mixer&&o.anim!=null)m.mixer.setTime(o.anim);
 place(o.cam);R.render(m.s,cam);return snap(o.slot||'m')}
window.M3D={load,render,models:M};
