// B19 detailed districts. Separate visual layer; the district engines own the buildings.
(()=>{
 'use strict';
 const cfg={"sd":[{"fid":0,"cx":2235.19736453,"cz":3392.33749128,"id":775819962,"mid":[2231.675,3401.71]},{"fid":1,"cx":2248.59487466,"cz":3398.23559895,"id":775819961,"mid":[2246.0550000000003,3406.9]},{"fid":2,"cx":2263.95092328,"cz":3403.38601661,"id":775819960,"mid":[2261.3,3411.8599999999997]},{"fid":3,"cx":2277.9307752,"cz":3406.46091127,"id":775819959,"mid":[2276.715,3416.12]},{"fid":4,"cx":2346.37345279,"cz":3401.98099552,"id":1208696165,"mid":[2347.81,3394.0]},{"fid":5,"cx":2363.14089603,"cz":3402.56415175,"id":775170763,"mid":[2364.12,3397.0950000000003]},{"fid":6,"cx":2387.8312514,"cz":3397.78905767,"id":775170762,"mid":[2382.05,3397.77]},{"fid":7,"cx":2432.50178895,"cz":3450.6578778,"id":775446177,"mid":[2443.6549999999997,3450.4849999999997]},{"fid":8,"cx":2461.94190159,"cz":3400.03883439,"id":775446178,"mid":[2471.55,3405.19]}],"hg":[{"fid":9,"cx":-304.19783,"cz":-868.54568,"id":769405240,"height":5.8},{"fid":10,"cx":-335.94521,"cz":-838.84296,"id":766346160,"height":5.8},{"fid":11,"cx":-270.67609,"cz":-899.29762,"id":768650372,"height":5.8},{"fid":12,"cx":-335.20252,"cz":-1073.54177,"id":770419338,"height":5.8},{"fid":13,"cx":-255.37411,"cz":-880.29263,"id":766340652,"height":5.8},{"fid":14,"cx":-341.07237,"cz":-859.89519,"id":766340645,"height":5.8},{"fid":15,"cx":-335.97165,"cz":-860.11368,"id":766340645,"height":5.8},{"fid":16,"cx":-398.28747,"cz":-701.20173,"id":766342351,"height":5.8},{"fid":18,"cx":-234.26001,"cz":-837.53315,"id":769407019,"height":5.8},{"fid":19,"cx":-216.38999,"cz":-805.74792,"id":769407018,"height":5.8},{"fid":20,"cx":-273.80475,"cz":-1042.2349,"id":766033355,"height":5.8},{"fid":21,"cx":-314.02151,"cz":-998.54933,"id":768682084,"height":5.8},{"fid":22,"cx":-22.74684,"cz":-606.14134,"id":766035806,"height":5.8},{"fid":23,"cx":-95.18058,"cz":-793.89144,"id":766323202,"height":5.8},{"fid":24,"cx":-94.09109,"cz":-789.83425,"id":766323202,"height":5.8},{"fid":25,"cx":-41.99256,"cz":-699.23878,"id":766035811,"height":5.8},{"fid":26,"cx":-165.58612,"cz":-711.45299,"id":768682646,"height":5.8},{"fid":27,"cx":-100.33399,"cz":-624.42767,"id":1251969665,"height":7.6},{"fid":29,"cx":-324.38565,"cz":-862.25712,"id":766340646,"height":5.8},{"fid":30,"cx":-377.26881,"cz":-850.31097,"id":769402409,"height":5.8},{"fid":31,"cx":-134.46397,"cz":-1139.25746,"id":766038969,"height":5.8},{"fid":32,"cx":-367.47703,"cz":-840.01251,"id":766340648,"height":5.8},{"fid":34,"cx":-274.03609,"cz":-861.52818,"id":766340641,"height":5.8}]};
 const zone=document.currentScript.dataset.zone;
 if(!cfg[zone] || window.streetDetail31 || typeof scene==='undefined' || !window.decodeFacade)return;
 const T=window.THREE;
 const layer=new T.Group();layer.name='streetDetail31';scene.add(layer);
 const url=new URL('../../city/'+zone+'.js?v=21',document.currentScript.src);
 const data=cfg[zone], ids=new Set(data.map(d=>d.id)), meshes=new Map();
 const lighting=[];
 const state=window.streetDetail31={zone,meshes,status:'waiting'};
 // Keep the old tile walls, roofs and colliders. Suppress only generated storefront details.
 if(zone==='sd'&&window.streetFront08){
   const old=window.streetFront08.draw;
   window.streetFront08.draw=function(g,b,near){
     return old.call(this,g,b,near&&(!ids.has(b.id)||state.status==='error'));
   };
 }
 function compose(q,info){
   const m=window.decodeFacade(T,q.data);
   const box=new T.Box3().setFromObject(m),c=box.getCenter(new T.Vector3());
   const s=q.width/(box.max.x-box.min.x);
   if(!(s>0&&s<4))throw Error('facade scale');
   const group=new T.Group();
   m.position.set(-c.x,0,-c.z);group.add(m);group.scale.setScalar(s);
   group.position.set(q.center[0],q.y,q.center[1]);
   group.rotation.y=Math.atan2(q.front[0],q.front[1]);
   group.name='detail-'+q.fid;group.userData.osm=info.id;
   // Detailed maps have their own eaves, unrelated to the integrated map's nominal limit.
   const height=zone==='sd' ? blocksGrid.get(xyKey(...info.mid,40))?.find(b=>b.id===info.id)?.h : info.height;
   if(!height)throw Error('missing target');
   const exceeds=q.y+box.max.y*s>height-.025;
   const clip=exceeds?new T.Plane(new T.Vector3(0,-1,0),height-.025):null;
   if(exceeds)renderer.localClippingEnabled=true;
   m.traverse(n=>{
     if(!n.isMesh)return;
     // Preserve the window plane and width. Limit only the projections on the narrow pavement.
     if(q.fid===0||q.fid===3){
       const pos=n.geometry.attributes.position;
       for(let i=0;i<pos.count;i++){
         const z=pos.getZ(i);
         if(z<=0)continue;
         if(q.fid===0&&pos.getY(i)<.07)pos.setZ(i,z*.47);
         if(q.fid===3)pos.setZ(i,z*(.058+.032*(2.935+pos.getX(i))));
       }
       pos.needsUpdate=true;n.geometry.computeBoundingSphere();n.geometry.computeBoundingBox();
     }
     if(zone==='hg'&&!n.material.userData.streetLight){
       const mat=n.material;
       mat.userData.streetLight=true;
       const initial=mat.emissive.clone(),fill=mat.color.clone().multiply(new T.Color(1,.75,.51));
       lighting.push(f=>mat.emissive.copy(fill).multiplyScalar(f*.21/Math.max(1,mat.emissiveIntensity)).add(initial));
     }
     n.castShadow=!n.material.transparent;n.receiveShadow=true;
     if(clip){n.material.clippingPlanes=[clip];n.material.clipShadows=true;}
   });
   group.userData.height=height;group.userData.clip=exceeds;
   group.updateMatrixWorld(true);
   return group;
 }
 function load(){
   state.status='pending';
   const tag=document.createElement('script'); tag.src=url.href;
   tag.onerror=()=>state.status='error';
   tag.onload=async()=>{
     try{
       const raw=atob(window.streetZip31),a=new Uint8Array(raw.length);
       for(let i=0;i<raw.length;i++)a[i]=raw.charCodeAt(i);
       const src=await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream('gzip'))).json();
       window.streetZip31=null;window.FRONTS31=src;
       const groups=data.filter(d=>zone!=='hg'||d.fid!==22).map(d=>{
         const q=src.find(q=>q.fid===d.fid);
         if(!q||Math.hypot(q.center[0]-d.cx,q.center[1]-d.cz)>.01)throw Error('facade version');
         return [q,compose(q,d)];
       });
       for(const [q,m]of groups){
         layer.add(m);meshes.set(q.fid,m);q.data=null;
         // A single pedestrian courtyard. Its rear edge meets the existing building.
         if(q.boundary)addSolid04([...q.boundary,q.boundary[0]],[],0,2.8,'detail-courtyard-'+q.fid);
       }
       state.status='ready';sync();
     }catch(err){state.status='error';console.warn('Street detail',err.message);}
   };
   document.head.appendChild(tag);
 }
 let oldNight=-1;
 function sync(){
   if(lighting.length){
     const night=Math.min(1,Math.max(0,1-sun.intensity*1.8));
     if(Math.abs(oldNight-night)>.005){
       oldNight=night;
       for(const update of lighting)update(night);
     }
   }
   for(const q of data){
     const dist=Math.hypot(x-q.cx,z-q.cz);
     if(dist<360&&state.status==='waiting')load();
     const m=meshes.get(q.fid);if(m)m.visible=dist<235;
   }
 }
 const old=scene.onBeforeRender;
 scene.onBeforeRender=function(...args){
   old?.apply(this,args);
   sync();
 };
})();
