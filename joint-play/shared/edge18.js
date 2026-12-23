// Shared ground-side protection. Every physical segment has a visible object.
// Keep profile-specific access polygons in the generator, not in this renderer.
;(()=>{
 const db=window.edge18Data
 if(!db||window.edge18)return
 const {hypot,sin,cos,abs,atan2,floor,min,max,ceil}=Math
 const group=new T.Group(),grid=new Map(),key=(i,j)=>i*8192+j,bin=48
 group.name='Walk edges and planted boundaries';scene.add(group)
 let k=0
 for(const row of db.lines){
  const [style,a,b,A,B]=row,x=a/100,z=b/100,X=A/100,Z=B/100,l=hypot(X-x,Z-z)
  if(!(l>.05))continue
  const u=(X+x)/2,v=(Z+z)/2,dx=(X-x)/l,dz=(Z-z)/l,id=key(floor(u/bin),floor(v/bin))
  const w=[.236,.079,.145][style],h=[.71,1.054,.804][style]
  const P=(t,d)=>[x+dx*t-dz*d,z+dz*t+dx*d]
  const ring=[P(-.048,-w),P(l+.048,-w),P(l+.048,w),P(-.048,w)]
  addSolid04([...ring,ring[0]],[],-.19,h,'edge18/'+k)
  const o={style,u,v,dx,dz,l,yaw:atan2(-dz,dx),i:k++,shade:Math.abs((a*8609+b*179)>>4)%5}
  if(!grid.has(id))grid.set(id,[])
  grid.get(id).push(o)
 }
 const stats={count:k,displayed:0,instances:0}
 const node=new T.Object3D(),mat=new T.MeshLambertMaterial(),box=new T.BoxGeometry(),leaf=new T.IcosahedronGeometry(.5,0)
 const batches=[box,leaf].map(geo=>({geo,mesh:null,n:0,buf:[]}))
 const leaves=[0x54683c,0x465c3a,0x657841,0x586b42,0x6d7847]
 function draw(s,d,q){
  const {style,i,u,v,dx,dz,yaw,l,shade}=s,h=l/2,near=d<(q?48:31)
  const pos=(t,m,y,L,H,W,C,plant=0,r=0)=>{
   const b=batches[plant],p=b.buf[b.n++]??={matrix:new T.Matrix4(),ink:new T.Color()}
   node.position.set(u+t*dx-dz*m,y,v+t*dz+dx*m);node.rotation.set(0,yaw+r,0)
   node.scale.set(L,H,W);node.updateMatrix();p.matrix.copy(node.matrix);p.ink.setHex(C)
  }
  // Low masonry planting boxes alternate with railings to keep sight lines.
  if(style===0){
   const stone=[0x817d73,0x89847c,0x99948d,0x88857b,0x857f72][shade]
   pos(0,0,.198,l+.026,.436,.506,stone)
   pos(0,0,.426,l+.046,.083,.575,0xbbb5a7)
   pos(0,0,.557,l+.026,.258,.461,leaves[shade])
   if(near){
    const n=ceil(l/.89)
    for(let j=0;j<n;j++){
     const f=sin((j+i*3)*22.47)
     pos((j+.5)*l/n-h,.03*f,.627,l/n*1.47,.432+f*.082,.609+f*.066,leaves[(j+shade)%5],1,.14*f)
    }
    for(let j=2.42;j<l;j+=2.42)pos(j-h,0,.205,.026,.392,.514,0x645e56)
   }
   return
  }
  const park=style===1
  const count=ceil(l/(park?2.17:1.25)),step=l/count,y=park?1.012:.737
  pos(0,0,.073,l+.044,.18,park?.229:.304,park?0x9d998e:0xa8a5a0)
  if(park){
   pos(0,0,y,l+.064,.092,.135,0x79573b)
   pos(0,0,.414,l+.037,.061,.075,0x394e4b)
   if(d<96)pos(0,0,.702,l+.058,.051,.073,0x3f534e)
  }
  for(let j=0;j<=count;j++){
   const t=step*j-h
   pos(t,0,park?.536:.398,park?.115:.204,park?1:.796,park?.115:.21,park?0x334744:0x495457)
   if(near||!park){
    pos(t,0,park?.903:.646,park?.123:.21,.066,park?.125:.22,park?0xc7a261:0xedd99a)
    if(near)pos(t,0,.173,park?.186:.255,.186,park?.172:.259,0x777671)
   }
  }
 }
 let lx=1e6,lz=1e6,q0=-1
 function update(x,z,q){
  if(abs(x-lx)<10&&abs(z-lz)<10&&q===q0)return
  lx=x;lz=z;q0=q
  const r=[102,151,207][q]||151
  stats.instances=stats.displayed=0
  for(const b of batches)b.n=0
  for(let i=floor((x-r-18)/bin);i<=floor((x+r+18)/bin);i++)for(let j=floor((z-r-18)/bin);j<=floor((z+r+18)/bin);j++){
   for(const s of grid.get(key(i,j))||[]){
    const d=hypot(x-s.u,z-s.v)-s.l*.5
    if(d>r)continue
    stats.displayed++;draw(s,d,q)
   }
  }
  for(const b of batches){
   if(!b.n){if(b.mesh)b.mesh.visible=false;continue}
   if(!b.mesh||b.mesh.instanceMatrix.count<b.n){
    if(b.mesh){group.remove(b.mesh);b.mesh.dispose()}
    b.mesh=new T.InstancedMesh(b.geo,mat,2**ceil(Math.log2(b.n+64)))
    b.mesh.frustumCulled=false;b.mesh.receiveShadow=true
    b.mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);group.add(b.mesh)
   }
   let m=b.mesh;m.visible=true;m.count=b.n;m.castShadow=q===2
   for(let i=0;i<b.n;i++){m.setMatrixAt(i,b.buf[i].matrix);m.setColorAt(i,b.buf[i].ink)}
   m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=true
   stats.instances+=m.count
  }
 }
 const prev=scene.onBeforeRender
 scene.onBeforeRender=function(...args){prev?.apply(this,args);if(args[2]===cam)update(cam.position.x,cam.position.z,graphics)}
 window.edge18={group,stats,update}
 update(x,z,graphics)
})()
