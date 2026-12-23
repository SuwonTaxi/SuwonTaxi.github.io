// School edges in local east/south metres. Gates and rail designs are game props.
// Each low wall has the same plan as its solid. No filled school-site collider.
;(()=>{
 'use strict'
 const data=window.campus17Data
 if(!data||window.schoolFence17)return
 const {sites}=data,segments=[],group=new T.Group()
 group.name='School street edges 17';scene.add(group)
 const {PI,min,max,ceil,atan2,hypot,abs,floor}=Math
 const palettes=[
  [0x9e6551,0xdac7aa,0x405b55,0x64786e,0x827c70],
  [0xc7b597,0xe0dbcc,0x344e56,0x4a626d,0x7d7f7d],
  [0x854e45,0xc3baac,0x36494d,0x344749,0x797570],
  [0x9d9282,0xd5d2c8,0x3f5e4c,0x506d57,0x77776d],
  [0xb37854,0xe2c797,0x35484e,0x4b5960,0x858279],
  [0x938e85,0xcdc9be,0x304146,0x455558,0x807f79]
 ]
 const parts=[],cells=new Map()
 const civicSegments=[]
 for(const [id,ports,edges]of sites.concat(data.civic||[])){
  const civic=id===705494858,selected=civic?civicSegments:segments
  const style=civic?5:Math.abs(id)%5
  for(const [kind,x,z,X,Z]of edges){
   const length=hypot(X-x,Z-z)
   if(length<.025)continue
   const dx=(X-x)/length,dz=(Z-z)/length,w=kind===2?.15:kind===1?.105:.14
   const ref=(civic?'civic17/':'school17/')+id+'/'+selected.length
   const at=(d,s)=>[x+dx*d-dz*s,z+dz*d+dx*s]
   const a=at(-.025,-w)
   addSolid04([a,at(length+.025,-w),at(length+.025,w),at(-.025,w),a],[],0,kind===2?1.97:kind===1?1.74:1.63,ref)
   selected.push({id,kind,ref,x,z,X,Z})
   const n=ceil(length/17)
   for(let j=0;j<n;j++){
    const [u,v]=at(length*(j+.5)/n,0),key=floor(u/80)*8192+floor(v/80)
    if(!cells.has(key))cells.set(key,[])
    cells.get(key).push({u,v,dx,dz,L:length/n,angle:atan2(-dz,dx),style,kind,first:j===0,last:j===n-1})
   }
  }
 }
 const geo=new T.BoxGeometry(),mat=new T.MeshLambertMaterial(),tmp=new T.Object3D()
 let mesh,N=0,lastX=1e7,lastZ=1e7,quality=-1
 const metrics={visible:0,inst:0}
 function panel(p,near,mid){
  const {L,dx,dz,angle,style,kind,u,v}=p,[brick,cap,steel,rail,stone]=palettes[style],D=L*.5
  function box(pos,y,len,h,w,tint,depth=0){
   const b=parts[N++]??={m:new T.Matrix4(),c:new T.Color()}
   tmp.position.set(u+dx*pos-dz*depth,y,v+dz*pos+dx*depth)
   tmp.rotation.set(0,angle,0);tmp.scale.set(len,h,w)
   tmp.updateMatrix();b.m.copy(tmp.matrix);b.c.setHex(tint)
  }
  function pillar(t,width,H){
   box(t,H/2,width,H,.32,brick)
   box(t,H+.04,width+.039,.08,.37,cap)
   if(near&&width>.2){
    box(t,.18,width+.016,.32,.337,stone)
    for(let j=.42;j<H-.05;j+=.23)box(t,j,width+.009,.017,.327,cap)
    box(t,H-.16,width+.024,.048,.36,cap)
   }
  }
  if(kind===2){pillar(0,min(.27,L+.04),1.88);return}
  if(kind===1){
   if(p.first)pillar(-D+min(.15,D),min(.34,L),1.92)
   if(p.last&&L>.61)pillar(D-.15,.34,1.92)
   box(0,.355,L,.46,.091,steel)
   box(0,1.67,L,.091,.116,steel)
   box(0,.62,L,.07,.103,cap)
   const n=max(1,ceil(L/(mid?.138:.31)))
   for(let j=0;j<n;j++)box(-D+L*(j+.5)/n,.993,.044,1.38,.049,rail)
   if(L>1.8){
    box(0,.934,.1,1.55,.132,steel);box(0,1.2,.33,.135,.158,0xe9b442)
    for(let side of [-1,1])box(side*L*.32,.34,.32,.079,.11,0xe6ca78)
   }
   return
  }
  const base=[.48,.35,.59,.31,.45,.475][style],h=[1.50,1.58,1.49,1.54,1.61,1.63][style]
  box(0,base*.5-.012,L+.02,base+.054,.266,style===2||style===0?brick:stone)
  box(0,base+.047,L+.015,.079,.30,cap)
  box(0,h,L+.026,.073,.083,steel)
  if(mid)box(0,base+.175,L,.05,.068,steel)
  const n=max(1,ceil(L/2.72))
  for(let j=0;j<n;j++){
   const t=-D+L*j/n
   if(j%(style===5?4:3)===0&&L>1&&style!==1&&style!==3)pillar(t,.285,h+.09)
   else box(t,h*.51,.101,h+.085,.16,steel)
  }
  if(p.last)box(D-.038,h*.5,.094,h+.049,.139,steel)
  const k=max(1,ceil(L/(near?.155:mid?.229:.48)))
  for(let j=0;j<k;j++){
   const t=-D+L*(j+.5)/k
   box(t,(h+base+.067)*.5,near?.036:mid?.044:.06,h-base-.052,.042,rail)
  }
  if(near){
   for(let t=-D+.83;t<D;t+=1.31)box(t,base*.5,.014,base,.269,0x645f5b)
   if(style===0||style===2)for(let j=.13;j<base;j+=.126)box(0,j,L,.012,.269,cap)
   if(style===3||style===1||style===5)box(0,h-.213,L,.034,.062,rail)
  }
 }
 function update(X,Z,Q){
  if(abs(X-lastX)<16&&abs(Z-lastZ)<16&&Q===quality)return
  lastX=X;lastZ=Z;quality=Q
  const R=[128,191,253][Q]||180
  N=0;metrics.visible=0
  for(let i=floor((X-R)/80);i<=floor((X+R)/80);i++)for(let j=floor((Z-R)/80);j<=floor((Z+R)/80);j++){
   const group=cells.get(i*8192+j);if(!group)continue
   for(const p of group){
    const d=hypot(p.u-X,p.v-Z)
    if(d>R)continue
    metrics.visible++
    panel(p,d<(Q===0?32:62),d<(Q===2?146:93))
   }
  }
  metrics.inst=N
  if(!N){if(mesh)mesh.visible=false;return}
  if(!mesh||mesh.instanceMatrix.count<N){
   if(mesh){group.remove(mesh);mesh.dispose()}
   mesh=new T.InstancedMesh(geo,mat,2**ceil(Math.log2(N+48)))
   mesh.name='School railings and gates';mesh.frustumCulled=false;mesh.receiveShadow=true
   mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);group.add(mesh)
  }
  mesh.visible=true;mesh.count=N;mesh.castShadow=Q>0
  for(let i=0;i<N;i++){mesh.setMatrixAt(i,parts[i].m);mesh.setColorAt(i,parts[i].c)}
  mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true
 }
 const prev=scene.onBeforeRender
 scene.onBeforeRender=function(...args){prev?.apply(this,args);if(args[2]===cam)update(cam.position.x,cam.position.z,graphics)}
 window.civicFence17={segments:civicSegments,group,update,metrics};window.schoolFence17={sites,segments,group,update,metrics}
 update(x,z,graphics)
})()
