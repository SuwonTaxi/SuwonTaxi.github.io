// Visible bank rails with matching segment solids and a water-interior fallback.
// Ground-height crossings were cut out in the builder. Keep the deck and its pavement clear.
;(()=>{
 const data=window.water17Data
 if(!data||window.waterFence17)return
 const {ceil,floor,sin,cos,hypot,atan2,min,max,abs,PI}=Math
 const group=new T.Group(),segments=[],chunks=new Map(),cells=new Map()
 group.name='Waterside railings 17';scene.add(group)
 // Keep the channel visible where a separate park surface sits above the terrain.
 const vertices=[],indices=[]
 for(const poly of data.overlay||[]){
  const rings=poly.map(r=>{
   const pts=[]
   for(let i=0;i<r.length-2;i+=2)pts.push(new T.Vector2(r[i],r[i+1]))
   return pts
  })
  const off=vertices.length/3
  for(const tri of T.ShapeUtils.triangulateShape(rings[0],rings.slice(1)))for(const i of tri)indices.push(i+off)
  for(const ring of rings)for(const p of ring)vertices.push(p.x,.086,p.y)
 }
 if(indices.length){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setIndex(indices);g.computeVertexNormals()
  const surface=new T.MeshLambertMaterial({color:0x457e89,side:T.DoubleSide})
  surface.onBeforeCompile=s=>{
   s.vertexShader='varying vec2 bankUV;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n bankUV=position.xz;')
   s.fragmentShader='varying vec2 bankUV;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    float wave=sin(4.5*bankUV.x+sin(1.7*bankUV.y)*2.+bankUV.y*12.)+sin(bankUV.y*16.8+sin(bankUV.x*3.2)*1.9);
    diffuseColor.rgb*=1.+(.06*wave+.23*smoothstep(1.6,2.,wave))*(1.-smoothstep(23.,88.,length(vViewPosition)));
   `)
  }
  const river=new T.Mesh(g,surface)
  river.receiveShadow=true;river.name='Park streams';group.add(river)
 }
 const key=(a,b)=>a*8192+b
 function insert(index,k,o){
  const row=index.get(k)
  if(row)row.push(o);else index.set(k,[o])
 }
 function inside(p,x,z){
  let hit=false
  for(let i=0,j=p.length-2;i<p.length;j=i,i+=2){
   if((p[i+1]>z)!==(p[j+1]>z)&&x<(p[j]-p[i])*(z-p[i+1])/(p[j+1]-p[i+1])+p[i])hit=!hit
  }
  return hit
 }
 for(const [id,poly]of data.guards.entries()){
  const main=poly[0]
  let x0=1e6,z0=1e6,x1=-1e6,z1=-1e6
  for(let i=0;i<main.length;i+=2){
   x0=min(x0,main[i]);x1=max(x1,main[i]);z0=min(z0,main[i+1]);z1=max(z1,main[i+1])
  }
  for(let i=floor(x0/48);i<=floor(x1/48);i++)for(let j=floor(z0/48);j<=floor(z1/48);j++)insert(cells,key(i,j),poly)
  for(const ring of poly)for(let j=2;j<ring.length;j+=2){
   const u=ring[j-2],v=ring[j-1],a=ring[j]-u,b=ring[j+1]-v,L=hypot(a,b)
   if(L<.026)continue
   const n=ceil(L/16),dx=a/L,dz=b/L,w=.089,H=1.17
   for(let t=0;t<n;t++){
    const x=u+t*a/n,z=v+t*b/n,X=x+a/n,Z=z+b/n,l=L/n
    const pos=(i,j)=>[x+dx*i-dz*j,z+dz*i+dx*j]
    const ref='water17/'+segments.length,A=pos(-.036,-w)
    const s={id,x,z,X,Z,ref,L:l,dx,dz,angle:atan2(-b,a),u:(x+X)*.5,v:(z+Z)*.5}
    addSolid04([A,pos(l+.036,-w),pos(l+.036,w),pos(-.036,w),A],[],-.14,H,ref)
    segments.push(s)
    insert(chunks,key(floor(s.u/64),floor(s.v/64)),s)
   }
  }
 }
 function wet(x,z){
  for(const p of cells.get(key(floor(x/48),floor(z/48)))||[]){
   if(inside(p[0],x,z)&&!p.some((r,i)=>i>0&&inside(r,x,z)))return true
  }
  return false
 }
 function waterBlocked(x,z,dir,y,ox,oz){
  if(y>1.38||y<-.62||!wet(x,z))return false
  return !wet(ox,oz)
 }
 const geom=new T.BoxGeometry(),mat=new T.MeshLambertMaterial(),node=new T.Object3D(),buf=[]
 let mesh,lastX=1e8,lastZ=1e8,quality=-1,n=0
 const stats={nearby:0,instances:0}
 function draw(o,near,full){
  const {u,v,L,dx,dz,angle}=o
  const count=ceil(L/2.46),step=L/count
  function B(t,h,w,b,d,color){
   const p=buf[n++]??={m:new T.Matrix4(),c:new T.Color()}
   node.position.set(u+t*dx,h,v+t*dz);node.rotation.set(0,angle,0);node.scale.set(w,b,d)
   node.updateMatrix();p.m.copy(node.matrix);p.c.setHex(color)
  }
  const steel=o.id%3===2?0x465756:0x394e50
  B(0,.033,L+.025,.206,.251,0x949283)
  B(0,1.123,L+.06,.094,.123,0x655140)
  B(0,.39,L+.013,.049,.069,steel)
  if(full)B(0,.81,L+.015,.045,.078,steel)
  for(let i=0;i<count;i++){
   const t=i*step-L/2
   B(t,.604,.105,1.109,.105,steel)
   if(near){
    B(t,.152,.163,.128,.183,0x646965)
    B(t,.984,.116,.068,.11,0xd5b062)
    if(step>.7)for(let j=1;j<=4;j++)B(t+j*step/5,.696,.033,.727,.034,steel)
   }
  }
 }
 function update(x,z,Q){
  if(abs(x-lastX)<14&&abs(z-lastZ)<14&&Q===quality)return
  lastX=x;lastZ=z;quality=Q;n=0;stats.nearby=0
  const R=[132,207,262][Q]||190
  for(let i=floor((x-R)/64);i<=floor((x+R)/64);i++)for(let j=floor((z-R)/64);j<=floor((z+R)/64);j++){
   for(const o of chunks.get(key(i,j))||[]){
    const d=hypot(x-o.u,z-o.v)
    if(d>R)continue
    stats.nearby++;draw(o,d<(Q?52:28),d<125)
   }
  }
  stats.instances=n
  if(!n){if(mesh)mesh.visible=false;return}
  if(!mesh||mesh.instanceMatrix.count<n){
   if(mesh){group.remove(mesh);mesh.dispose()}
   mesh=new T.InstancedMesh(geom,mat,2**ceil(Math.log2(n+48)))
   mesh.name='Waterfront handrails';mesh.frustumCulled=false;mesh.receiveShadow=true
   mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);group.add(mesh)
  }
  mesh.visible=true;mesh.castShadow=Q>0;mesh.count=n
  for(let i=0;i<n;i++){mesh.setMatrixAt(i,buf[i].m);mesh.setColorAt(i,buf[i].c)}
  mesh.instanceMatrix.needsUpdate=mesh.instanceColor.needsUpdate=true
 }
 const prev=scene.onBeforeRender
 scene.onBeforeRender=function(...args){prev?.apply(this,args);if(args[2]===cam)update(cam.position.x,cam.position.z,graphics)}
 window.waterFence17={group,segments,wet,waterBlocked,update,stats}
 window.outdoor17.waterBlocked=waterBlocked
 update(x,z,graphics)
})()
