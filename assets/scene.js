import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js';
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;const isMobile=matchMedia('(max-width: 650px)').matches;
const canvas=document.querySelector('#apartment-canvas');const revealCanvas=document.querySelector('#reveal-canvas');if(canvas){
const scene=new THREE.Scene();scene.background=null;const camera=new THREE.PerspectiveCamera(35,1,.1,100);camera.position.set(13,12,17);const renderer=new THREE.WebGLRenderer({canvas,antialias:!isMobile,alpha:true,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio,isMobile?1.5:2));renderer.shadowMap.enabled=!isMobile;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.18;
scene.add(new THREE.HemisphereLight(0xffffff,0x778a86,2.1));const sun=new THREE.DirectionalLight(0xffffff,2.5);sun.position.set(-4,12,8);sun.castShadow=!isMobile;sun.shadow.mapSize.set(isMobile?512:2048,isMobile?512:2048);sun.shadow.camera.left=-12;sun.shadow.camera.right=12;sun.shadow.camera.top=12;sun.shadow.camera.bottom=-12;sun.shadow.bias=-0.0004;scene.add(sun);
const home=new THREE.Group();scene.add(home);const mat=(color,roughness=0.85)=>new THREE.MeshStandardMaterial({color,roughness});const cream=mat(0xf1e9dd),floor=mat(0xd7bda1),wall=mat(0xfaf7f1),wood=mat(0x8a6249),sofa=mat(0xc4d0c8),teal=mat(0x3f7471),glass=new THREE.MeshStandardMaterial({color:0x9dbdb7,transparent:true,opacity:.35,metalness:.2,roughness:.2}),metal=mat(0x424b4c,.4),rug=mat(0xe6dfd4),leaf=mat(0x507963);
function box(parent,w,h,d,x,y,z,m,cast=true){const a=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);a.position.set(x,y,z);a.castShadow=cast;a.receiveShadow=true;parent.add(a);return a}function cyl(parent,r,h,x,y,z,m){const a=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,24),m);a.position.set(x,y,z);a.castShadow=true;parent.add(a);return a}
// Open-front architectural cutaway, with partitioned living room, kitchen and bedroom.
box(home,10,.24,7,0,-.12,0,floor);box(home,10,3.3,.18,0,1.65,-3.5,wall);box(home,.18,3.3,7,-5,1.65,0,wall);box(home,.18,3.3,7,5,1.65,0,wall);box(home,3.4,3.3,.14,3.3,1.65,.2,wall);box(home,.15,3.3,3.6,1.65,1.65,-1.75,wall);
// Living room: sofa, cushions, rug, coffee table, television and console.
box(home,4.0,.04,2.7,-2.4,.03,1.35,rug);box(home,2.7,.48,.9,-2.7,.46,.35,sofa);box(home,2.7,.72,.22,-2.7,.82,-.12,sofa);box(home,.25,.55,.95,-4.16,.52,.35,sofa);box(home,.25,.55,.95,-1.24,.52,.35,sofa);box(home,.6,.14,.55,-3.35,.77,.32,cream);box(home,.6,.14,.55,-2.2,.77,.32,cream);box(home,1.5,.1,.75,-2.7,.4,1.8,wood);box(home,.08,.36,.08,-3.3,.2,1.55,metal);box(home,.08,.36,.08,-2.1,.2,2.05,metal);box(home,2.1,.12,.4,-2.4,.35,-3.12,wood);box(home,1.9,1.1,.07,-2.4,1.65,-3.38,metal);box(home,1.1,.06,.75,-2.65,.5,2.9,cream);
// Kitchen: cabinetry, peninsula, backsplash and bar stools.
box(home,2.6,.9,.55,.2,.5,-3.07,teal);box(home,2.6,.08,.66,.2,1,-3.07,cream);box(home,1.2,.8,.45,.15,2.55,-3.15,wood);box(home,1.9,.85,.72,.35,.5,-1.3,wood);box(home,2,.1,.82,.35,1,-1.3,cream);for(const x of [-.25,.8]){cyl(home,.22,.08,x,.75,-.3,metal);cyl(home,.06,.65,x,.4,-.3,wood)}
// Bedroom: platform bed, headboard, side tables and wardrobe.
box(home,2.4,.45,2.8,3.4,.42,1.8,wood);box(home,2.22,.25,2.65,3.4,.78,1.8,cream);box(home,2.35,.9,.16,3.4,1.05,.28,teal);box(home,.85,.1,.5,2.95,1,1.15,wall);box(home,.85,.1,.5,3.85,1,1.15,wall);box(home,.65,.55,.65,1.95,.35,1.6,wood);box(home,1.3,2.5,.55,4.25,1.25,-2.9,wood);
// Large windows, indoor greenery and decorative lighting.
for(const x of [-3.8,-2.6]){box(home,1.05,1.75,.035,x,2.05,-3.37,glass,false);box(home,.045,1.8,.07,x,2.05,-3.32,metal,false)}cyl(home,.3,.5,-4.4,.28,2.8,cream);for(let i=0;i<5;i++){const l=cyl(home,.09,.85,-4.4+(i-2)*.12,.85,2.8,leaf);l.rotation.z=(i-2)*.35}
const doorPivot=new THREE.Group();doorPivot.position.set(1.65,0,2.5);home.add(doorPivot);box(doorPivot,.09,2.45,1.12,0,1.23,.56,wood);box(doorPivot,.11,.08,.11,-.11,1.2,1.05,metal);box(home,.13,2.6,.15,1.65,1.3,2.5,metal);
// Stage 1 hybrid cinematic enhancement: all architectural elements are procedural.
const walnut=new THREE.MeshStandardMaterial({color:0x70503a,roughness:.58}),brass=new THREE.MeshStandardMaterial({color:0xb79b66,metalness:.7,roughness:.28}),marble=new THREE.MeshStandardMaterial({color:0xe9e6de,roughness:.26,metalness:.04}),linen=new THREE.MeshStandardMaterial({color:0xded7c9,roughness:1}),slate=new THREE.MeshStandardMaterial({color:0x293a40,roughness:.44}),warmLight=new THREE.MeshStandardMaterial({color:0xffe5b1,emissive:0xffd394,emissiveIntensity:.65});
// Floating plinth and subtle border for an architectural presentation.
box(home,10.4,.14,7.4,0,-.32,0,slate);box(home,10.15,.035,7.15,0,-.225,0,brass,false);
// Parquet-like timber in living room, deliberately low-poly for mobile performance.
for(let i=0;i<13;i++){const x=-4.75+i*.39;box(home,.012,.012,6.7,x,.013,0,walnut,false)}
// Architectural feature wall: fluted walnut panels and warm art-light.
for(let i=0;i<16;i++)box(home,.045,2.15,.075,-4.65+i*.18,1.42,-3.34,walnut,false);
box(home,1.65,.72,.065,-2.45,1.83,-3.255,slate,false);
box(home,1.35,.055,.085,-2.45,2.27,-3.19,brass,false);
// Sofa upholstery: layered seats, back cushions and piping details.
for(const x of [-3.55,-2.7,-1.85]){box(home,.76,.16,.75,x,.79,.38,linen);box(home,.72,.55,.13,x,1.08,-.05,sofa)}
for(const x of [-4.06,-1.35])box(home,.16,.07,.85,x,.24,.4,walnut);
// Rounded coffee-table top, decor and sculptural vase.
const coffeeTop=new THREE.Mesh(new THREE.CylinderGeometry(.78,.78,.09,40),marble);coffeeTop.position.set(-2.7,.53,1.78);coffeeTop.scale.z=.65;coffeeTop.castShadow=true;home.add(coffeeTop);
cyl(home,.09,.18,-2.25,.68,1.72,brass);cyl(home,.11,.23,-2.25,.88,1.72,cream);
// Pendant trio above the kitchen peninsula.
for(const x of [-.25,.35,.95]){box(home,.012,.7,.012,x,2.93,-1.25,metal,false);const shade=new THREE.Mesh(new THREE.ConeGeometry(.21,.3,24),brass);shade.position.set(x,2.5,-1.25);shade.rotation.z=Math.PI;home.add(shade);const bulb=new THREE.Mesh(new THREE.SphereGeometry(.075,12,10),warmLight);bulb.position.set(x,2.34,-1.25);home.add(bulb)}
// Kitchen cabinet lines, backsplash, hob and faucet.
box(home,2.55,.65,.035,.2,1.52,-3.37,marble,false);
for(const x of [-.8,-.1,.6,1.3])box(home,.025,.66,.025,x,.55,-2.765,brass,false);
for(const x of [-.15,.55]){const hob=new THREE.Mesh(new THREE.TorusGeometry(.16,.016,8,24),slate);hob.rotation.x=-Math.PI/2;hob.position.set(x,1.065,-1.3);home.add(hob)}
box(home,.04,.34,.04,1.03,1.26,-3.02,brass);box(home,.28,.035,.04,.9,1.42,-3.02,brass);
// Bedroom details: throw, pillows, side lighting and headboard panels.
box(home,2.18,.045,.7,3.4,.935,2.65,teal);for(const x of [2.95,3.85])box(home,.65,.17,.46,x,1.03,1.14,linen);
for(const x of [2.35,4.45]){box(home,.035,.52,.035,x,1.65,.38,brass,false);const orb=new THREE.Mesh(new THREE.SphereGeometry(.13,12,10),warmLight);orb.position.set(x,1.35,.38);home.add(orb)}
for(let i=0;i<7;i++)box(home,.035,2.4,.07,3.65+i*.19,1.25,-2.58,walnut,false);
// Architectural glazing and accent mullions.
for(const x of [-4.45,-3.45,-2.45])box(home,.035,2.25,.09,x,1.83,-3.28,brass,false);
box(home,3.5,.045,.08,-3.15,2.95,-3.29,brass,false);
// Planter leaves with more natural silhouettes.
for(let i=0;i<7;i++){const frond=new THREE.Mesh(new THREE.SphereGeometry(.13,8,6),leaf);frond.scale.set(.65,2.2,.55);frond.position.set(-4.4+Math.sin(i*2.4)*.27,1.05+Math.cos(i)*.12,2.8+Math.cos(i*2.1)*.21);frond.rotation.z=Math.sin(i*2.4)*.5;home.add(frond)}
// Soft interior practical light and a focus light for the cinematic reveal.
const practical=new THREE.PointLight(0xffdfb5,isMobile?.65:1.15,7,2);practical.position.set(-2.2,2.8,.4);home.add(practical);
const focus=new THREE.SpotLight(0xffead4,isMobile?1.2:2.2,15,Math.PI/4,.75,1.3);focus.position.set(-1.4,6,4);focus.target.position.set(-2.5,.5,.5);home.add(focus,focus.target);
const fit=()=>{const w=canvas.clientWidth,h=canvas.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()};new ResizeObserver(fit).observe(canvas);fit();
let progress=0;const track=document.querySelector('.scroll-track');const progressBar=document.querySelector('.scene-progress span');const sticky=document.querySelector('.sticky-scene');const originalParent=canvas.parentElement;const overlay=document.querySelector('.scene-overlay h2');function scroll(){if(!track)return;const r=track.getBoundingClientRect();const shouldMove=r.top<=innerHeight*.2 && r.bottom>0;if(shouldMove && canvas.parentElement!==sticky)sticky.prepend(canvas);if(!shouldMove && canvas.parentElement!==originalParent)originalParent.prepend(canvas);progress=THREE.MathUtils.clamp(-r.top/(r.height-innerHeight),0,1);if(progressBar)progressBar.style.width=`${Math.round(progress*100)}%`;if(overlay)overlay.textContent=progress>.65?'Step inside. Feel at home.':progress>.25?'A door to better living.':'Explore a space designed for you.'}addEventListener('scroll',scroll,{passive:true});scroll();
let frame=0;function animate(){frame=requestAnimationFrame(animate);const t=reduced?0:progress;doorPivot.rotation.y=-THREE.MathUtils.smoothstep(t,.18,.65)*1.42;const smooth=t*t*(3-2*t);const from=new THREE.Vector3(isMobile?16:13,12,17),mid=new THREE.Vector3(8.2,7.2,11.5),to=new THREE.Vector3(-1.5,3.1,5.7);camera.position.copy(smooth<.52?from.lerp(mid,smooth/.52):mid.lerp(to,(smooth-.52)/.48));camera.lookAt(new THREE.Vector3(-.2,1,0).lerp(new THREE.Vector3(-2.6,1.05,.45),smooth));camera.fov=35-7*smooth;camera.updateProjectionMatrix();home.rotation.y=reduced?0:Math.sin(performance.now()*.00016)*.025*(1-t);renderer.render(scene,camera)}animate();document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAnimationFrame(frame);else animate()});
}
