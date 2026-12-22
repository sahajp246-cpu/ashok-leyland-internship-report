import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { KTX2Loader } from 'three/addons/loaders/KTX2Loader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const scenes = [];
const MAT = {};
function material(color, roughness=.48, metalness=.18){return new THREE.MeshStandardMaterial({color,roughness,metalness});}
function box(parent,name,size,pos,mat,opts={}){const m=new THREE.Mesh(new THREE.BoxGeometry(...size),mat);m.name=name;m.position.set(...pos);m.castShadow=true;m.receiveShadow=true;if(opts.visible!==undefined)m.visible=opts.visible;parent.add(m);return m;}
function cylinder(parent,name,r1,r2,h,pos,mat,axis='y',segments=32){const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,segments),mat);m.name=name;m.position.set(...pos);if(axis==='z')m.rotation.x=Math.PI/2;if(axis==='x')m.rotation.z=Math.PI/2;m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function roundedBody(parent,mat){const g=new THREE.Group();g.position.y=2.15;parent.add(g);const body=new THREE.Mesh(new RoundedBoxGeometry(9.2,2.65,2.4,5,.16),mat);body.name='rounded coach body';body.castShadow=true;body.receiveShadow=true;g.add(body);return g;}
function makeBus(scene,kind){
 const bus=new THREE.Group();scene.add(bus);bus.rotation.y=-.10;
 const black=MAT.black, rubber=MAT.rubber, glass=MAT.glass, chrome=MAT.chrome, white=MAT.white, steel=MAT.steel, light=MAT.light;
 const chassis=new THREE.Group();bus.add(chassis);
 box(chassis,'main chassis rail',[8.7,.22,.18],[0,.92,-.77],steel);box(chassis,'main chassis rail',[8.7,.22,.18],[0,.92,.77],steel);
 for(let x=-3.5;x<=3.51;x+=1.05)box(chassis,'cross member',[.16,.16,1.5],[x,.91,0],steel);
 const mechanical=new THREE.Group();mechanical.name='mechanical assemblies';chassis.add(mechanical);
 cylinder(mechanical,'engine block',.42,.42,1.1,[-2.1,1.37,0],steel,'z');box(mechanical,'coolant radiator',[.64,.82,.16],[-3.45,1.53,0],chrome);box(mechanical,'coolant reservoir',[.42,.4,.48],[-2.9,1.42,.54],white);
 box(mechanical,'EATS / traction motor',[.88,.58,.7],[-.55,1.32,0],steel);cylinder(mechanical,'propeller shaft',.095,.095,2.4,[.5,1.18,0],chrome,'x');
 box(mechanical,'fuel tank',[1.04,.48,.72],[1.72,1.28,.55],chrome);box(mechanical,'battery pack',[.78,.38,.68],[2.55,1.3,-.5],black);box(mechanical,'steering box',[.48,.42,.4],[3.0,1.42,.15],steel);
 const wheels=new THREE.Group();bus.add(wheels);for(const x of [-3.15,3.05])for(const z of [-1.29,1.29]){cylinder(wheels,'tyre',.62,.62,.34,[x,.64,z],rubber,'z',40);cylinder(wheels,'hub',.3,.3,.37,[x,.64,z+(z>0?.2:-.2)],chrome,'z',32);cylinder(wheels,'hub inset',.13,.13,.39,[x,.64,z+(z>0?.21:-.21)],black,'z',24);}
 const bodyMat=kind==='paint'?white:material(0xd7d7d5,.33,.12);const body=roundedBody(bus,bodyMat);
 const trim=new THREE.Group();trim.name='trim and interior';body.add(trim);
 // Parts that visibly travel into position as the scroll stage changes.
 const animatedParts=new THREE.Group();animatedParts.name='scroll-driven assembly';bus.add(animatedParts);
 // side glazing, large panoramic windows and interior seats
 const windows=[];for(let i=0;i<7;i++){const x=-3.65+i*1.04;const pane=box(animatedParts,'flying window '+(i+1),[.89,.85,.045],[x,2.8,1.215],glass,{visible:false});pane.userData.target=new THREE.Vector3(x,2.8,1.215);pane.userData.spawn=new THREE.Vector3(x+((i%2)?-3.5:3.5),4.5+(i%3)*.7,1.215);box(trim,'window frame',[.035,.91,.07],[x-.47,.65,1.23],chrome);windows.push(pane);}
 box(trim,'front windshield',[1.7,1.06,.045],[4.48,.63,.06],glass);
 const seats=[];for(let i=0;i<6;i++){const x=-3.25+i*1.15;const seat=new THREE.Group();seat.name='seat '+(i+1)+' assembly';animatedParts.add(seat);box(seat,'seat cushion',[.65,.13,.62],[0,0,0],black);box(seat,'seat back',[.15,.65,.62],[-.22,.36,0],black);seat.position.set(x,1.7,.05);seat.userData.target=new THREE.Vector3(x,1.7,.05);seat.userData.spawn=new THREE.Vector3(x,4.8+(i%2)*.55,.05);seat.visible=false;seats.push(seat);}
 box(trim,'interior aisle',[7.8,.08,.55],[-.1,-.79,0],chrome);
 box(trim,'front fascia',[.3,1.45,2.42],[4.54,-.28,0],white);box(trim,'front grille',[.08,.48,.78],[4.71,-.55,0],black);
 for(const z of [-.82,.82]){box(trim,'headlamp',[.08,.2,.38],[4.72,-.22,z],light);box(trim,'mirror arm',[.55,.055,.055],[4.08,.75,z*1.35],black);box(trim,'mirror housing',[.18,.34,.1],[3.82,.79,z*1.52],black);}
 box(trim,'front bumper',[.22,.18,2.35],[4.65,-.94,0],chrome);box(trim,'rear bumper',[.2,.18,2.3],[-4.68,-.92,0],chrome);
 // roof and headliner are separated so overhead/interior views can expose the cabin.
 const roof=box(body,'roof',[9.22,.16,2.42],[0,1.36,0],white);const roofGlass=box(body,'roof skylight',[3.9,.035,1.1],[-.2,1.45,0],glass);
 const doors=new THREE.Group();body.add(doors);box(doors,'passenger door',[.12,1.63,.75],[3.12,-.48,1.19],glass);
 const paintCoat=box(body,'paint finish',[9.23,2.68,.045],[0,0,1.215],material(0xe4e4e2,.28,.28));
 // staged visibility and assembly motion
 chassis.scale.y=kind==='chassis'?1:1;const hiddenParts=[...mechanical.children,...trim.children,roof,roofGlass,paintCoat];
 const wheelParts=[...wheels.children];
 return {bus,body,chassis,mechanical,trim,roof,roofGlass,paintCoat,wheels,animatedParts,windows,seats,all:[...hiddenParts,...wheelParts]};
}
function makeScene(el,kind){
 if(!el)return null;
 el.classList.add('has-3d');const canvas=document.createElement('canvas');canvas.className='three-canvas';canvas.setAttribute('aria-hidden','true');el.prepend(canvas);
 const compact=matchMedia('(max-width:680px)').matches;let renderer;try{renderer=new THREE.WebGLRenderer({canvas,antialias:!compact,alpha:true,powerPreference:'low-power'});}catch{return null;}
 renderer.setPixelRatio(Math.min(devicePixelRatio||1,compact?1.1:1.4));renderer.shadowMap.enabled=!compact;renderer.shadowMap.type=THREE.PCFShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x070707);scene.fog=new THREE.Fog(0x070707,18,42);
 scene.add(new THREE.HemisphereLight(0xffffff,0x252525,2.2));const key=new THREE.DirectionalLight(0xffffff,3.1);key.position.set(5,9,7);key.castShadow=true;key.shadow.mapSize.set(1024,1024);scene.add(key);const rim=new THREE.DirectionalLight(0xffffff,1.8);rim.position.set(-7,5,-5);scene.add(rim);
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(200,200),material(0x101010,.8,0));ground.rotation.x=-Math.PI/2;ground.position.y=-.02;ground.receiveShadow=true;scene.add(ground);
 const grid=new THREE.GridHelper(120,60,0x777777,0x292929);grid.position.y=.005;scene.add(grid);
 MAT.black??=material(0x111111,.42,.4);MAT.rubber??=material(0x080808,.93,0);MAT.glass??=new THREE.MeshPhysicalMaterial({color:0x272727,roughness:.12,metalness:.2,transparent:true,opacity:.88,clearcoat:.8});MAT.chrome??=material(0xbcbcbc,.2,.8);MAT.white??=material(0xd9d9d7,.35,.18);MAT.steel??=material(0x5d5d5d,.54,.7);MAT.light??=new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xffffff,emissiveIntensity:.7});
 const model=makeBus(scene,kind);model.bus.scale.setScalar(.82);
 const realBus=new THREE.Group();realBus.position.y=1.55;realBus.visible=false;scene.add(realBus);let realLoaded=false;
 const ktx2=new KTX2Loader().setTranscoderPath('./basis/').detectSupport(renderer);const gltfLoader=new GLTFLoader();gltfLoader.setKTX2Loader(ktx2);gltfLoader.setMeshoptDecoder(MeshoptDecoder);gltfLoader.load('./city-bus-cc0.glb',g=>{const root=g.scene;const bounds=new THREE.Box3().setFromObject(root);const size=bounds.getSize(new THREE.Vector3());const center=bounds.getCenter(new THREE.Vector3());root.position.sub(center);const fit=Math.min(6.2/Math.max(size.x,size.z),2.35/size.y);root.scale.setScalar(fit);root.rotation.y=Math.abs(size.z)>Math.abs(size.x)?Math.PI/2:0;root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;const mats=Array.isArray(o.material)?o.material:[o.material];o.material=mats.map(src=>{const mat=src.clone();if(mat.color){const c=mat.color,r=.2126*c.r+.7152*c.g+.0722*c.b;c.setRGB(r,r,r);}mat.roughness=Math.max(mat.roughness??.5,.32);return mat;});}});realBus.add(root);realLoaded=true;realBus.visible=true;el.dataset.modelSource='tevy-cc0-generic';},undefined,e=>{realLoaded=false;el.dataset.modelSource='procedural-fallback';el.dataset.modelError=e?.message||String(e);});
 const camera=new THREE.PerspectiveCamera(40,1,.1,100);let target=new THREE.Vector3(0,0,0),desiredPos=new THREE.Vector3(11,7,13);camera.position.copy(desiredPos);
 const state={step:kind==='trim'?1:0,kind,model,camera,scene,renderer,el,canvas,target,desiredPos,autoAngle:0,desiredYaw:0,assemblyProgress:0,inView:false};
 const visibilityObserver=new IntersectionObserver(entries=>{state.inView=entries[0]?.isIntersecting||false;},{rootMargin:'120px'});visibilityObserver.observe(el);
 function reveal(){const n=state.step,m=model;if(kind==='trim'){
  m.chassis.visible=true;m.mechanical.visible=false;m.trim.visible=n>=2;m.roof.visible=n<3||(n>=5&&n!==7);m.roofGlass.visible=n<3||(n>=5&&n!==7);m.paintCoat.visible=n>=5;
  m.wheels.visible=true;
 }else{
  m.body.visible=n>=4;m.chassis.visible=n>=2;m.mechanical.visible=n>=5;m.trim.visible=n>=7;m.roof.visible=n<4;m.roofGlass.visible=n<4;m.paintCoat.visible=n>=3;m.wheels.visible=n>=5;
  const full=n>=5; m.chassis.visible=n>=2; m.mechanical.visible=full; m.body.visible=n>=4;
 }
 }
 state.update=(n,p=1)=>{state.step=n;reveal();const yawMap=kind==='trim'?{1:-.18,2:.42,3:1.08,4:1.72,5:2.36,6:3.02,7:3.72,8:4.35,9:5.02}:{1:-.4,2:.28,3:.84,4:1.48,5:2.14,6:2.88,7:3.5,8:4.25,9:5.05};state.desiredYaw=yawMap[n]??0;
  // Stage 1: mat slides into the floor; Stage 2: glazing flies in; Stage 7: seats drop and lock.
  const progress=kind==='trim'?n:Math.max(0,n-2);state.assemblyProgress=progress;
  model.windows.forEach((part,i)=>{const active=kind==='trim'?n>=2:n>=7;part.visible=active;const amount=kind==='trim'?(n===2?p:n>2?1:0):n>=7?1:0;part.userData.progress=active?Math.max(0,Math.min(1,amount*1.55-i*.075)):0;});
  model.seats.forEach((part,i)=>{const active=n>=7;part.visible=active;const amount=n===7?p:n>7?1:0;part.userData.progress=active?Math.max(0,Math.min(1,amount*1.55-i*.075)):0;});
 };
 state.setCamera=name=>{const poses={top:[[0,19,.01],[0,0,0]],threequarter:[[9,7,13],[0,0,0]],interior:[[-2,7,10],[0,0,0]],front:[[13,6,.2],[.2,0,0]],side:[[-1.6,6,18],[0,0,0]],pit:[[-2,1.7,10],[0,0,0]],road:[[12,8,14],[0,0,0]]};const p=poses[name]||poses.threequarter;state.desiredPos.set(...p[0]);state.target.set(...p[1]);camera.up.set(0,name==='top'?0:1,name==='top'?-1:0);const shell=model.body.children[0];if(name==='interior'){shell.material.transparent=true;shell.material.opacity=.22;shell.material.depthWrite=false;}else{shell.material.transparent=false;shell.material.opacity=1;shell.material.depthWrite=true;}};
 reveal();const resize=()=>{const r=el.getBoundingClientRect();if(!r.width||!r.height)return;renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix();};new ResizeObserver(resize).observe(el);resize();
 let last=0;renderer.setAnimationLoop(t=>{if(!el.isConnected){renderer.setAnimationLoop(null);visibilityObserver.disconnect();return;}if(!state.inView)return;const f=Math.min(.08,(t-last)/1000||.016);last=t;if(!reduceMotion&&!document.body.classList.contains('reduce')){camera.position.lerp(state.desiredPos,1-Math.exp(-f*3.6));camera.lookAt(state.target);model.bus.rotation.y+=(state.desiredYaw-model.bus.rotation.y)*(1-Math.exp(-f*4.8));if(realLoaded)realBus.rotation.y+=(state.desiredYaw-realBus.rotation.y)*(1-Math.exp(-f*4.8));}
  // Spring each part toward its stage-derived endpoint for an actual attachment motion.
  for(const [parts,axis] of [[model.windows,'window'],[model.seats,'seat']])for(const part of parts){const goal=part.userData.progress??0;const current=part.userData.current??0;const next=reduceMotion||document.body.classList.contains('reduce')?goal:current+(goal-current)*(1-Math.exp(-f*8));part.userData.current=next;part.position.copy(part.userData.spawn).lerp(part.userData.target,next);if(axis==='window')part.rotation.y=(1-next)*((part.id%2)?-.7:.7);else part.rotation.x=(1-next)*.28;}
 renderer.render(scene,camera);});return state;
}
const trim=makeScene(document.querySelector('#trimVisual'),'trim');const build=makeScene(document.querySelector('.other-visual'),'build');
window.updateThreeTrim=(n,p=1)=>{if(!trim)return;trim.update(n,p);trim.setCamera(({1:'top',2:'threequarter',3:'interior',4:'front',5:'interior',6:'front',7:'top',8:'pit',9:'front'})[n]);};
window.updateThreeBuild=n=>{if(!build)return;build.update(n);build.setCamera(({1:'top',2:'threequarter',3:'side',4:'interior',5:'threequarter',6:'side',7:'interior',8:'front',9:'road'})[n]);};window.updateThreeTrim(1);window.updateThreeBuild(1);
window.addEventListener('beforeunload',()=>{for(const s of scenes)s.renderer.dispose();});






