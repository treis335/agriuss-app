"use client";
import {useEffect,useRef} from "react";
import * as THREE from "three";
type Booth={id:string;status:"Disponível"|"Reservado"|"Ocupado";category:string;x:number;y:number;kind:string};
type Props={booths:Booth[];selectedId:string;selectedZone:string;zoom:number;onSelectStand:(id:string)=>void;onSelectZone:(id:string)=>void;autoTour:boolean};
const colors={Disponível:0xb8d68b,Reservado:0xe8c36c,Ocupado:0x9ca99a};
function material(color:number,roughness=.86){return new THREE.MeshStandardMaterial({color,roughness})}
export default function FairMap3D({booths,selectedId,selectedZone,zoom,onSelectStand,onSelectZone,autoTour}:Props){
 const host=useRef<HTMLDivElement>(null), api=useRef<{camera:THREE.PerspectiveCamera;target:THREE.Vector3;renderer:THREE.WebGLRenderer}|null>(null),radiusRef=useRef(48),zoomRef=useRef(zoom),standObjects=useRef<Map<string,THREE.Group>>(new Map()),zoneObjects=useRef<Map<string,THREE.Group>>(new Map());
 useEffect(()=>{
  const root=host.current;if(!root)return;
  let disposed=false,frame=0,dragging=false,moved=false,lastX=0,lastY=0,theta=-.68,phi=1.02;
  standObjects.current.clear();zoneObjects.current.clear();const scene=new THREE.Scene();scene.background=new THREE.Color(0xdce6d5);scene.fog=new THREE.Fog(0xdce6d5,48,105);
  const camera=new THREE.PerspectiveCamera(42,1,.1,180);const target=new THREE.Vector3(0,0,0);
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.8));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;root.appendChild(renderer.domElement);
  api.current={camera,target,renderer};
  scene.add(new THREE.HemisphereLight(0xf4f5dc,0x596c50,2.1));
  const sun=new THREE.DirectionalLight(0xfff1d4,3.2);sun.position.set(-18,34,15);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-35;sun.shadow.camera.right=35;sun.shadow.camera.top=35;sun.shadow.camera.bottom=-35;scene.add(sun);
  const fill=new THREE.DirectionalLight(0xb9d7ff,.8);fill.position.set(20,12,-18);scene.add(fill);
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(46,34),material(0x91ad7d));ground.rotation.x=-Math.PI/2;ground.position.y=-.12;ground.receiveShadow=true;scene.add(ground);
  const addBox=(x:number,y:number,z:number,w:number,h:number,d:number,color:number,cast=true)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material(color));m.position.set(x,y,z);m.castShadow=cast;m.receiveShadow=true;scene.add(m);return m};
  
  const road=(x:number,z:number,w:number,d:number)=>{addBox(x,.015,z,w,.06,d,0xb6b5a2,false);for(let n=-Math.floor(w/3);n<Math.floor(w/3);n++)addBox(x+n*3,.052,z,.9,.012,.07,0xe7e1c9,false)};
  road(0,-8,40,2.7);road(0,1,40,2.5);road(0,10,40,2.3);
  addBox(-19,.12,0,.35,.24,27,0xd4c9a7,false);addBox(19,.12,0,.35,.24,27,0xd4c9a7,false);
  const textSprite=(text:string,color="#fff")=>{const c=document.createElement("canvas");c.width=512;c.height=96;const ctx=c.getContext("2d")!;ctx.fillStyle="rgba(28,48,34,.78)";ctx.roundRect(4,4,504,88,18);ctx.fill();ctx.font="bold 34px Arial";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillStyle=color;ctx.fillText(text,256,49);const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false}));sp.scale.set(6.2,1.16,1);return sp};
  const label=(text:string,x:number,z:number)=>{const sp=textSprite(text);sp.position.set(x,2.5,z);scene.add(sp)};
  label("AVENIDA PRINCIPAL",0,-9.6);label("ALAMEDA DOS EXPOSITORES",0,2.2);label("ENTRADA",0,13.2);
  const standMeshes:THREE.Object3D[]=[];
  booths.forEach(b=>{const x=(b.x-50)*.39,z=(b.y-50)*.27;const group=new THREE.Group();group.position.set(x,0,z);const w=b.kind==="large"?3.6:2.55,d=b.kind==="large"?2.6:2.2;
   const base=new THREE.Mesh(new THREE.BoxGeometry(w,.16,d),material(0xe7e2cf));base.position.y=.12;base.castShadow=true;base.receiveShadow=true;group.add(base);
   const poleMat=material(0xeee9d9);[[-w/2+.12,-d/2+.12],[w/2-.12,-d/2+.12],[-w/2+.12,d/2-.12],[w/2-.12,d/2-.12]].forEach(([px,pz])=>{const pole=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,1.65,8),poleMat);pole.position.set(px,.98,pz);pole.castShadow=true;group.add(pole)});
   const roof=new THREE.Mesh(new THREE.ConeGeometry(Math.max(w,d)*.78,.78,4),material(colors[b.status]));roof.rotation.y=Math.PI/4;roof.position.y=2;roof.scale.set(1,1,.8);roof.castShadow=true;group.add(roof);
   const sign=textSprite(b.id,b.status==="Disponível"?"#d8f3a5":"#fff");sign.position.set(0,3.05,0);sign.scale.set(2.1,.42,1);group.add(sign);
   group.userData={kind:"stand",id:b.id};standObjects.current.set(b.id,group);group.traverse(o=>{o.userData={...o.userData,standId:b.id}});scene.add(group);standMeshes.push(group);
  });
  const tree=(x:number,z:number)=>{const g=new THREE.Group();const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.13,.2,1.15,7),material(0x72583d));trunk.position.y=.55;g.add(trunk);[1.1,1.65,2.1].forEach((y,i)=>{const crown=new THREE.Mesh(new THREE.IcosahedronGeometry(1.05-i*.13,1),material(i===1?0x527a48:0x648b55));crown.position.set(0,y,0);crown.castShadow=true;g.add(crown)});g.position.set(x,0,z);scene.add(g)};
  [[-18,-13],[-15,12],[18,-12],[17,11],[-19,4],[19,4],[-11,-14],[11,14]].forEach(([x,z])=>tree(x,z));
  const zone=(id:string,name:string,x:number,z:number,color:number,w:number,d:number)=>{const g=new THREE.Group();const pad=new THREE.Mesh(new THREE.BoxGeometry(w,.14,d),material(color));pad.position.y=.08;pad.castShadow=true;pad.receiveShadow=true;g.add(pad);const title=textSprite(name);title.position.y=2.2;title.scale.set(w*.9,.72,1);g.add(title);g.position.set(x,0,z);g.userData={kind:"zone",id};zoneObjects.current.set(id,g);scene.add(g);standMeshes.push(g);return g};
  zone("maquinas","EXPOSIÇÃO DE MÁQUINAS",-12,.2,0xb5a77d,7,5);zone("gastronomia","GASTRONOMIA",13,9,0xc9a76e,7,4.5);zone("atividades","PALCO / ATIVIDADES",-13,9,0x9aaf80,6,4);
  const tractor=(x:number,z:number)=>{const g=new THREE.Group();const green=material(0x527b3d),dark=material(0x26372b),glass=new THREE.MeshStandardMaterial({color:0x9dc6c2,metalness:.1,roughness:.2});const body=new THREE.Mesh(new THREE.BoxGeometry(2.2,.72,1.1),green);body.position.y=.9;body.castShadow=true;g.add(body);const hood=new THREE.Mesh(new THREE.BoxGeometry(.85,.55,1.02),material(0x6d984b));hood.position.set(.9,1.05,0);g.add(hood);const cabin=new THREE.Mesh(new THREE.BoxGeometry(.95,1.05,.95),glass);cabin.position.set(-.25,1.65,0);cabin.castShadow=true;g.add(cabin);[-.72,.72].forEach(px=>[-.65,.65].forEach(pz=>{const wheel=new THREE.Mesh(new THREE.CylinderGeometry(px<0?.48:.31,px<0?.48:.31,.22,16),dark);wheel.rotation.x=Math.PI/2;wheel.position.set(px,.48,pz);wheel.castShadow=true;g.add(wheel)}));g.position.set(x,0,z);scene.add(g);return g};
  const tractors=[tractor(-13,-3),tractor(-8,-3.5)];tractors[1].scale.setScalar(.78);
  const barn=addBox(0,1.1,-13,5,2.2,2.8,0x9b7854);barn.rotation.y=.08;
  const roof=new THREE.Mesh(new THREE.ConeGeometry(3.9,1.4,4),material(0x9b4936));roof.rotation.y=Math.PI/4;roof.position.set(0,2.75,-13);roof.scale.set(1,1,.65);roof.castShadow=true;scene.add(roof);
  const clickable=standMeshes;const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();
  const resize=()=>{const w=root.clientWidth||800,h=root.clientHeight||600;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false)};resize();
  const updateCamera=()=>{const radius=radiusRef.current;camera.position.set(target.x+radius*Math.sin(phi)*Math.sin(theta),target.y+radius*Math.cos(phi),target.z+radius*Math.sin(phi)*Math.cos(theta));camera.lookAt(target)};
  updateCamera();
  const down=(e:PointerEvent)=>{dragging=true;moved=false;lastX=e.clientX;lastY=e.clientY;root.setPointerCapture(e.pointerId);root.classList.add("is-dragging")};
  const move=(e:PointerEvent)=>{if(!dragging)return;const dx=e.clientX-lastX,dy=e.clientY-lastY;if(Math.abs(dx)+Math.abs(dy)>2)moved=true;theta-=dx*.006;phi=THREE.MathUtils.clamp(phi+dy*.005,.38,1.42);lastX=e.clientX;lastY=e.clientY;updateCamera()};
  const up=(e:PointerEvent)=>{if(!dragging)return;dragging=false;root.classList.remove("is-dragging");if(!moved){const rect=renderer.domElement.getBoundingClientRect();pointer.x=((e.clientX-rect.left)/rect.width)*2-1;pointer.y=-((e.clientY-rect.top)/rect.height)*2+1;raycaster.setFromCamera(pointer,camera);const hit=raycaster.intersectObjects(clickable,true)[0];if(hit){let o:THREE.Object3D|null=hit.object;while(o&&!o.userData.kind&&!o.userData.standId)o=o.parent;if(o?.userData.standId)onSelectStand(o.userData.standId);else if(o?.userData.kind==="zone")onSelectZone(o.userData.id)}}};
  const wheel=(e:WheelEvent)=>{e.preventDefault();radiusRef.current=THREE.MathUtils.clamp(radiusRef.current+e.deltaY*.025,25,72);updateCamera()};
  renderer.domElement.addEventListener("pointerdown",down);renderer.domElement.addEventListener("pointermove",move);renderer.domElement.addEventListener("pointerup",up);renderer.domElement.addEventListener("pointercancel",up);renderer.domElement.addEventListener("wheel",wheel,{passive:false});
  const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(root);
  const clock=new THREE.Clock();
  const animate=()=>{if(disposed)return;frame=requestAnimationFrame(animate);const t=clock.getElapsedTime();if(autoTour&&!dragging){theta=-.68+Math.sin(t*.09)*.09;updateCamera()}tractors.forEach((v,i)=>{v.position.y=.035+Math.sin(t*1.6+i)*.035});renderer.render(scene,camera)};animate();
  return ()=>{disposed=true;cancelAnimationFrame(frame);resizeObserver.disconnect();renderer.domElement.removeEventListener("pointerdown",down);renderer.domElement.removeEventListener("pointermove",move);renderer.domElement.removeEventListener("pointerup",up);renderer.domElement.removeEventListener("pointercancel",up);renderer.domElement.removeEventListener("wheel",wheel);scene.traverse(o=>{if(o instanceof THREE.Mesh)o.geometry.dispose();if(o instanceof THREE.Mesh||o instanceof THREE.Sprite){const m=o.material;if(Array.isArray(m))m.forEach(x=>x.dispose());else m.dispose()}});renderer.dispose();renderer.domElement.remove();api.current=null};
 },[booths,onSelectStand,onSelectZone,autoTour]);
 useEffect(()=>{const previous=zoomRef.current;zoomRef.current=zoom;radiusRef.current=THREE.MathUtils.clamp(radiusRef.current*previous/zoom,25,72);const current=api.current;if(current){const direction=current.camera.position.clone().sub(current.target).normalize();current.camera.position.copy(current.target.clone().add(direction.multiplyScalar(radiusRef.current)));current.camera.lookAt(current.target)}},[zoom]);
 useEffect(()=>{standObjects.current.forEach((group,id)=>{const active=id===selectedId;group.scale.setScalar(active?1.12:1);group.traverse(o=>{if(o instanceof THREE.Mesh&&o.material instanceof THREE.MeshStandardMaterial){o.material.emissive.setHex(active?0x314b16:0x000000);o.material.emissiveIntensity=active?.28:0}})});zoneObjects.current.forEach((group,id)=>{group.scale.setScalar(id===selectedZone?1.1:1)});},[selectedId,selectedZone]);
 return <div className="fair-map-3d-scene"><div className="fair-map-3d-hint"><span>✥</span> Arraste para rodar · scroll para aproximar · toque num espaço para explorar</div><div className="fair-map-3d-host" ref={host} role="img" aria-label="Planta tridimensional interativa e conceptual da feira agrícola"/></div>
}
