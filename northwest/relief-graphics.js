/* Shared terrain offset. Existing structure heights stay relative to the underlying surface. */
window.ReliefGraphics55=(()=>{
 'use strict'
 const limit=(a,b)=>Math.min(Math.max(0,a),b)
 function sample(g,x,z){
  let u=limit((x-g.x0)/g.step,g.nx-1),v=limit((z-g.z0)/g.step,g.nz-1)
  let i=Math.min(g.nx-2,Math.floor(u)),j=Math.min(g.nz-2,Math.floor(v)),k=j*g.nx+i
  u-=i;v-=j
  const a=g.values,t=a[k],b=a[k+1],c=a[k+g.nx],d=a[k+g.nx+1]
  return u+v<=1?t+(b-t)*u+(c-t)*v:d+(c-d)*(1-u)+(b-d)*(1-v)
 }
 // Split large faces before displacing them. A single elevation at each end of a
 // 250-m road strip would let the paint, terrain and ramps cross one another.
 // Split x, z and then each cell diagonal. Every resulting face follows a single
 // linear piece of the same height field used by the camera and road query.
 function cut(poly,axis,line){
  const low=[],high=[]
  let a=poly[poly.length-1],h=(axis===1?a[0]+a[2]:a[axis])-line
  for(const p of poly){
   let r=(axis===1?p[0]+p[2]:p[axis])-line
   if(h*r<0){
    const q=[],u=h/(h-r)
    for(let n=0;n<a.length;n++)q[n]=a[n]+(p[n]-a[n])*u
    if(axis!==1)q[axis]=line
    low.push(q);high.push(q)
   }
   if(r<=0)low.push(p)
   if(r>=0)high.push(p)
   h=r;a=p
  }
  return [low,high]
 }
 function split(g,poly,emit,index=0){
  if(poly.length<3)return
  if(index===3){emit(poly);return}
  const axis=index===0?0:index===1?2:1,base=axis===0?g.x0:axis===2?g.z0:g.x0+g.z0
  let lo=Infinity,hi=-Infinity
  for(const a of poly){
   const s=axis===1?a[0]+a[2]:a[axis]
   if(s<lo)lo=s
   if(s>hi)hi=s
  }
  let line=base+(Math.floor((lo+1e-6-base)/g.step)+1)*g.step
  for(;line<hi-1e-6;line+=g.step){
   const [a,b]=cut(poly,axis,line)
   split(g,a,emit,index+1);poly=b
  }
  split(g,poly,emit,index+1)
 }
 function tessellate(T,g,geo){
  const attrs=Object.entries(geo.attributes)
  if(!attrs.length||attrs[0][0]!=='position'||attrs.some(([,a])=>a.isInterleavedBufferAttribute||a.normalized))return
  if(geo.groups.length||geo.index||geo.drawRange.start||isFinite(geo.drawRange.count))return
  const p=geo.attributes.position.array,n=p.length,tmp=attrs.map(()=>[])
  function read(i){
   let a=[]
   for(let j=0;j<attrs.length;j++){
    const x=attrs[j][1]
    for(let k=0;k<x.itemSize;k++)a.push(x.array[i*x.itemSize+k])
   }
   return a
  }
  function push(q){
   let i=0
   for(let j=0;j<attrs.length;j++)for(let k=0;k<attrs[j][1].itemSize;k++)tmp[j].push(q[i++])
  }
  const emit=poly=>{for(let i=2;i<poly.length;i++){push(poly[0]);push(poly[i-1]);push(poly[i])}}
  let count=0
  const s=g.step,ix=1/s
  for(let i=0;i<n;i+=9){
   const a=p[i],b=p[i+2],c=p[i+3],d=p[i+5],e=p[i+6],f=p[i+8]
   const j=i/3
   // Skip uncut triangles without creating any per-vertex objects.
   const u=Math.floor((a-g.x0)*ix),v=Math.floor((b-g.z0)*ix)
   const x=g.x0+u*s,z=g.z0+v*s
   const top=geo.attributes.anchorRel55?.array[2*j+1]
   if((top>0&&Math.min(p[i+1],p[i+4],p[i+7])>=top)||
      (c>=x&&c<=x+s&&e>=x&&e<=x+s&&d>=z&&d<=z+s&&f>=z&&f<=z+s&&
      (Math.max(a+b,c+d,e+f)<=x+z+s||Math.min(a+b,c+d,e+f)>=x+z+s))){
    for(let h=0;h<attrs.length;h++){
     const row=attrs[h][1]
     for(let m=j*row.itemSize;m<(j+3)*row.itemSize;m++)tmp[h].push(row.array[m])
    }
   }else{split(g,[read(j),read(j+1),read(j+2)],emit);count++}
  }
  if(!count)return
  for(let i=0;i<attrs.length;i++){
   const [name,a]=attrs[i]
   geo.setAttribute(name,new T.BufferAttribute(new a.array.constructor(tmp[i]),a.itemSize))
  }
  geo.computeBoundingSphere()
 }
 // R86. A translated GLB once had only its existing corners displaced. Cut
 // its lower faces in world space at the SAME triangles as the terrain. Leave
 // original UVs, anchor levels, local axes, material and collision hull intact.
 function fitBase86(T,g,o){
  const geo=o.geometry, p=geo.attributes.position, index=geo.index?.array
  if(!p||!p.count||geo.groups.length||geo.drawRange.start||isFinite(geo.drawRange.count))return 0
  if(!geo.boundingBox)geo.computeBoundingBox()
  const m=o.matrixWorld.elements, box=geo.boundingBox
  // Select foundation-touching faces only. Upper floors and roof triangles stay untouched.
  const highest=.28
  if(m[1]===0&&m[9]===0&&m[5]>=0&&box.min.y*m[5]+m[13]>=highest)return 0
  const attrs=Object.entries(geo.attributes)
  if(attrs.some(([,a])=>a.isInterleavedBufferAttribute||(!a.normalized&&!(a.array instanceof Float32Array))||a.count!==p.count))return 0
  const additions=attrs.map(()=>[]), ids=[], n=index?index.length:p.count, v=p.array
  let changes=0, start=0, next=p.count
  function untouched(stop){
   if(index){for(let i=start;i<stop;i++)ids.push(index[i])}
   else for(let i=start;i<stop;i++)ids.push(i)
  }
  function row(a,x,y,z){
   const q=[x,y,z]
   for(const [,b] of attrs)for(let i=0;i<b.itemSize;i++)q.push(b.array[a*b.itemSize+i])
   return q
  }
  function add(q){
   let k=3
   for(let j=0;j<attrs.length;j++)for(let i=0;i<attrs[j][1].itemSize;i++)additions[j].push(q[k++])
   return next++
  }
  function emit(points){
   const a=add(points[0]);let b=add(points[1])
   for(let i=2;i<points.length;i++){const c=add(points[i]);ids.push(a,b,c);b=c}
  }
  function crosses(lo,hi,origin){
   return origin+(Math.floor((lo+1e-5-origin)/g.step)+1)*g.step<hi-1e-5
  }
  for(let k=0;k<n;k+=3){
   const i=index?index[k]:k,j=index?index[k+1]:k+1,l=index?index[k+2]:k+2
   const a=i*3,b=j*3,c=l*3
   const ay=m[1]*v[a]+m[5]*v[a+1]+m[9]*v[a+2]+m[13]
   const by=m[1]*v[b]+m[5]*v[b+1]+m[9]*v[b+2]+m[13]
   const cy=m[1]*v[c]+m[5]*v[c+1]+m[9]*v[c+2]+m[13]
   if(Math.min(ay,by,cy)>=highest)continue
   const ax=m[0]*v[a]+m[4]*v[a+1]+m[8]*v[a+2]+m[12]
   const bx=m[0]*v[b]+m[4]*v[b+1]+m[8]*v[b+2]+m[12]
   const cx=m[0]*v[c]+m[4]*v[c+1]+m[8]*v[c+2]+m[12]
   const az=m[2]*v[a]+m[6]*v[a+1]+m[10]*v[a+2]+m[14]
   const bz=m[2]*v[b]+m[6]*v[b+1]+m[10]*v[b+2]+m[14]
   const cz=m[2]*v[c]+m[6]*v[c+1]+m[10]*v[c+2]+m[14]
   if(!crosses(Math.min(ax,bx,cx),Math.max(ax,bx,cx),g.x0)&&
      !crosses(Math.min(az,bz,cz),Math.max(az,bz,cz),g.z0)&&
      !crosses(Math.min(ax+az,bx+bz,cx+cz),Math.max(ax+az,bx+bz,cx+cz),g.x0+g.z0))continue
   untouched(k);start=k+3;changes++
   split(g,[row(i,ax,ay,az),row(j,bx,by,bz),row(l,cx,cy,cz)],emit)
  }
  if(!changes)return 0
  untouched(n)
  for(let j=0;j<attrs.length;j++){
   const [key,a]=attrs[j],out=new a.array.constructor(a.array.length+additions[j].length)
   out.set(a.array);out.set(additions[j],a.array.length)
   geo.setAttribute(key,new T.BufferAttribute(out,a.itemSize,a.normalized))
  }
  geo.setIndex(ids)
  return changes
 }
 function building86(o){
  if(o.parent?.userData?.unit60!=null||o.name==='Plinth82'||o.name?.startsWith('shell47-'))return true
  if(o.geometry.attributes.anchorRel55)for(let a=o.parent;a;a=a.parent)if(a.name?.startsWith('Exterior82 ')||a.userData.parcel90!=null)return true
  return false
 }


 function groundTiles(T,scene,grid,source,floor,ready){
  const n=16,tile=grid.step*n,original=source.geometry.attributes.position.array
  const boxes=[],cache=new Map()
  for(let i=0;i<original.length;i+=9){
   let a=[...original.subarray(i,i+3)],b=[...original.subarray(i+3,i+6)],c=[...original.subarray(i+6,i+9)]
   boxes.push([Math.min(a[0],b[0],c[0]),Math.max(a[0],b[0],c[0]),Math.min(a[2],b[2],c[2]),Math.max(a[2],b[2],c[2]),[a,b,c]])
  }
  source.visible=false
  if(floor)floor.visible=false
  const draw=new T.Group()
  draw.name='Terrain 55 · visible blocks'
  scene.add(draw)
  const push=(out,a,b,c)=>out.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2])
  function addTo(group,out,layer){
   if(!out.length)return
   let geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(out,3))
   geo.computeVertexNormals()
   let obj=new T.Mesh(geo,layer.material)
   obj.receiveShadow=layer.receiveShadow
   obj.name='Terrain 55 · '+(layer===source?'ground':'floor')
   ready.add(geo);group.add(obj)
  }
  function build(i,j){
   const a=grid.x0+i*tile,b=grid.z0+j*tile,c=a+tile,d=b+tile
   const out=[],group=new T.Group()
   const emit=q=>{for(let l=2;l<q.length;l++)push(out,q[0],q[l-1],q[l])}
   for(let k=0;k<boxes.length;k++){
    const r=boxes[k]
    if(r[0]>=c||r[1]<=a||r[2]>=d||r[3]<=b)continue
    let q=r[4]
    if(r[0]<a)q=cut(q,0,a)[1]
    if(r[1]>c&&q.length)q=cut(q,0,c)[0]
    if(r[2]<b&&q.length)q=cut(q,2,b)[1]
    if(r[3]>d&&q.length)q=cut(q,2,d)[0]
    split(grid,q,emit)
   }
   addTo(group,out,source)
   if(floor){
    const arr=[],h=floor.geometry.attributes.position.getY(0),s=grid.step
    for(let ix=0;ix<n;ix++)for(let iz=0;iz<n;iz++){
     const x=a+s*ix,z=b+s*iz
     arr.push(x,h,z,x,h,z+s,x+s,h,z,x+s,h,z,x,h,z+s,x+s,h,z+s)
    }
    addTo(group,arr,floor)
   }
   draw.add(group)
   return group
  }
  let last=''
  return camera=>{
   const px=camera.position.x,pz=camera.position.z,r=Math.min(1450,camera.far)+8
   const i0=Math.floor((px-r-grid.x0)/tile),j0=Math.floor((pz-r-grid.z0)/tile)
   const i1=Math.floor((px+r-grid.x0)/tile),j1=Math.floor((pz+r-grid.z0)/tile)
   const row=[i0,j0,i1,j1].join()
   if(last===row)return
   last=row
   const keys=new Set()
   for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){
    const key=i*10000+j;keys.add(key)
    if(!cache.has(key))cache.set(key,build(i,j))
   }
   for(const [k,group]of cache)if(!keys.has(k)){
    draw.remove(group)
    for(const child of group.children)child.geometry.dispose()
    cache.delete(k)
   }
  }
 }
 const header=[
  'attribute vec2 anchorRel55;',
  'uniform highp sampler2D relGrid55;',
  'uniform vec4 relBox55;',
  'uniform float relStep55;',
  'float relY55(vec2 p){',
  ' vec2 l=clamp((p-relBox55.xy)/relStep55,vec2(0.),relBox55.zw-1.);',
  ' vec2 low=min(floor(l),relBox55.zw-2.); vec2 t=l-low;',
  ' if(t.x+t.y>1.){low+=vec2(1.); t-=vec2(1.);}',
  ' vec2 center=low+vec2(.5);',
  ' float a=texture2D(relGrid55,center/relBox55.zw).r;',
  ' float b=texture2D(relGrid55,(center+vec2(sign(t.x),0.))/relBox55.zw).r;',
  ' float c=texture2D(relGrid55,(center+vec2(0.,sign(t.y)))/relBox55.zw).r;',
  ' return a+dot(abs(t),vec2(b-a,c-a));',
  '}',''
 ].join('\n')
 function install({T,scene,renderer,cam,taxi,cabin,sky,ground,grid=window.Relief55.grid}){
  if(scene.userData.relief55)return scene.userData.relief55
  const {values,x0,z0,step,nx,nz}=grid
  if(values.length!==nx*nz||step<8||nx<2||nz<2)throw Error('Relief grid dimensions')
  let max=0
  for(let i=0;i<values.length;i++)max=Math.max(max,Math.abs(values[i]))
  if(!Number.isFinite(max))throw Error('Invalid relief')
  const texture=new T.DataTexture(values instanceof Float32Array?values:Float32Array.from(values),nx,nz,T.RedFormat,T.FloatType)
  texture.minFilter=texture.magFilter=T.NearestFilter
  texture.generateMipmaps=false;texture.needsUpdate=true
  const uniforms={relGrid55:{value:texture},relStep55:{value:step},relBox55:{value:new T.Vector4(x0,z0,nx,nz)}}
  const counters={compiled:0,unsupported:0,processed:0,preSplit:0,postSplit:0,mapPeak:max,blocks:0,models:0,bases86:0,cuts86:0,extraTriangles86:0}
  const objects=new WeakSet(),ready=new WeakSet(),checked=new WeakSet()
  const noWorld=new Set([sky,cam,taxi,cabin,ground])
  const floor=scene.children.find(o=>o.geometry?.attributes?.position?.count===6&&o.geometry.attributes.position.getX(0)===-16000&&o.geometry.attributes.position.getY(0)===-16)
  if(floor)noWorld.add(floor)
  const draw=groundTiles(T,scene,grid,ground,floor,ready)
  const project=T.ShaderChunk.project_vertex.replace('mvPosition = modelViewMatrix * mvPosition;',[
   'vec3 relW55=(modelMatrix*mvPosition).xyz;',
   'float heightRel55 = relY55(relW55.xz);',
   'if(anchorRel55.y>0.)heightRel55=mix(heightRel55,anchorRel55.x,clamp(relW55.y/anchorRel55.y,0.,1.));',
   'mvPosition = modelViewMatrix * mvPosition;',
   'mvPosition.xyz += viewMatrix[1].xyz * heightRel55;'
  ].join('\n'))
  const world=T.ShaderChunk.worldpos_vertex.replace('worldPosition = modelMatrix * worldPosition;',
   'worldPosition = modelMatrix * worldPosition;\n worldPosition.y += heightRel55;')
  if(!project.includes('heightRel55')||!world.includes('heightRel55'))throw Error('Unsupported renderer')
  function patch(m){
   if(!m||checked.has(m))return
   if(Array.isArray(m)){m.forEach(patch);return}
   checked.add(m)
   const orig=m.onBeforeCompile,originalKey=m.customProgramCacheKey()
   m.customProgramCacheKey=()=>originalKey+'|relief55'
   m.onBeforeCompile=function(s,r){
    orig.call(this,s,r)
    if(!s.vertexShader.includes('#include <project_vertex>')){counters.unsupported++;return}
    Object.assign(s.uniforms,uniforms)
    s.vertexShader=header+s.vertexShader.replace('#include <project_vertex>',project).replace('#include <worldpos_vertex>',world)
    counters.compiled++
   }
   m.needsUpdate=true
  }
  const shadow=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking})
  patch(shadow)
  const identity=new T.Matrix4()
  // Keep upper floors level while letting the foundation land on the slope.
  // A per-building anchor is shared by shell, roof and window atlas batches.
  function anchor(x,z,x1,z1){
   const h=sample(grid,(x+x1)/2,(z+z1)/2)
   const rise=Math.max(Math.abs(h-sample(grid,x,z)),Math.abs(h-sample(grid,x1,z)),
    Math.abs(h-sample(grid,x,z1)),Math.abs(h-sample(grid,x1,z1)))
   return [h,Math.max(3.6,rise*1.75)]
  }
  function fill(arr,a,b,q){for(let i=a/3*2;i<b/3*2;i+=2){arr[i]=q[0];arr[i+1]=q[1]}}
  const rooted=new WeakSet()
  function attachAnchors(o){
   const list=o.userData?.footprints55
   if(list?.length){
    const parts=[o.geometry,o.children[0]?.material?.map===exteriors28.texture?o.children[0].geometry:null]
    const tags=parts.map(g=>g&&new Float32Array(g.attributes.position.count*2))
    for(let k=0;k<list.length;k++){
     const a=list[k],poly=CITY.buildings[a[0]][0]
     if(!poly.length)continue
     let x=Infinity,z=Infinity,x1=-Infinity,z1=-Infinity
     for(const p of poly){x=Math.min(x,p[0]);z=Math.min(z,p[1]);x1=Math.max(x1,p[0]);z1=Math.max(z1,p[1])}
     const q=anchor(x,z,x1,z1)
     for(let i=0;i<2;i++){
      if(!parts[i])continue
      const start=a[i+1],end=list[k+1]?.[i+1]??parts[i].attributes.position.array.length
      if(end>start)fill(tags[i],start,end,q)
     }
     counters.blocks++
    }
    parts.forEach((g,i)=>{if(g)g.setAttribute('anchorRel55',new T.BufferAttribute(tags[i],2))})
    return
   }
   if(!/^(?:district |block |shell47-|Sindong_)/.test(o.name))return
   const box=new T.Box3().setFromObject(o),l=box.min,r=box.max
   if(box.isEmpty()||r.y-l.y<4||r.x-l.x>180||r.z-l.z>180)return
   const q=anchor(l.x,l.z,r.x,r.z)
   o.traverse(p=>{
    if(!p.isMesh||p.geometry.attributes.anchorRel55)return
    const n=p.geometry.attributes.position.count,tags=new Float32Array(n*2)
    fill(tags,0,n*3,q)
    p.geometry.setAttribute('anchorRel55',new T.BufferAttribute(tags,2))
   })
   counters.models++
  }
  // WebGL frustum tests happen before the custom vertex stage. Bound the extra
  // displacement using nearby terrain cells, not the city's highest mountain.
  const padded=new WeakMap(),center=new T.Vector3()

  const bounds113=new WeakMap(),inv113=new T.Matrix3(),up113=new T.Vector3()
  const stat113=counters.bounds113={station:0,actors:0,scans:0,reused:0}
  function shifted113(o){
   let row=bounds113.get(o)
   if(row===false)return false
   const g=o.geometry,world=o.matrixWorld
   if(!row||row.geometry!==g){
    let actor=false,station=false,fixed114=false
    if(o.isMesh&&!o.isInstancedMesh&&!o.isBatchedMesh&&!o.morphTargetInfluences){
     for(let p=o;p&&p!==scene;p=p.parent){
      if(p.userData?.parcel90!=null||p.userData?.unit60!=null||
         p.name?.startsWith('service93-')||p.name?.startsWith('Exterior82 ')){
        fixed114=true;break
      }
      if(p.name?.startsWith('adult74-')){actor=true;break}
      if(p.name==='수원역 택시승강장'||p.name==='수원역 환승센터 · 2층 버스 순환로'){station=true;break}
     }
    }
    if((!actor&&!station&&!fixed114)||(!actor&&o.isSkinnedMesh)||o.material?.isShaderMaterial){
     bounds113.set(o,false);return false
    }
    if(!g.boundingSphere)g.computeBoundingSphere()
    if(!g.boundingSphere||!Number.isFinite(g.boundingSphere.radius))return false
    const sphere=g.boundingSphere.clone()
    if(fixed114){
     const e=world.elements,dot=(i,j)=>e[i]*e[j]+e[i+1]*e[j+1]+e[i+2]*e[j+2]
     const xy=Math.abs(dot(0,4)),xz=Math.abs(dot(0,8)),yz=Math.abs(dot(4,8))
     const upper=Math.max(dot(0,0)+xy+xz,dot(4,4)+xy+yz,dot(8,8)+xz+yz)
     const maxScale=world.getMaxScaleOnAxis()
     if(maxScale>0)sphere.radius*=Math.max(1,Math.sqrt(upper)/maxScale)
    }
    // NPC's root already contains all world-space moves, including flight.
    // Cover the full local body, wheel rotation, steps and both tandem riders
    // together, not merely one part's bind-pose vertices.
    if(actor){
     const hip=new T.Vector3(0,.95,0)
     sphere.radius=Math.max(4.5,sphere.radius+sphere.center.distanceTo(hip))
     sphere.center.copy(hip)
    }
    let anchorLo=Infinity,anchorHi=-Infinity
    const attr=g.attributes.anchorRel55
    if(attr)for(let i=0;i<attr.count;i++)if(attr.getY(i)>0){
     anchorLo=Math.min(anchorLo,attr.getX(i));anchorHi=Math.max(anchorHi,attr.getX(i))
    }
    row={geometry:g,sphere,anchorLo,anchorHi,x:Infinity,z:Infinity,scale:0,shift:0,pad:0}
    bounds113.set(o,row)
    o.boundingSphere=sphere.clone()
    if(fixed114)stat113.fixed114=(stat113.fixed114||0)+1
    else stat113[actor?'actors':'station']++
   }
   center.copy(row.sphere.center).applyMatrix4(world)
   const scale=world.getMaxScaleOnAxis(),e=world.elements
   if(!(scale>.00001)){o.boundingSphere.copy(row.sphere);o.boundingSphere.radius=Infinity;return true}
   if(Math.abs(row.x-center.x)>=8||Math.abs(row.z-center.z)>=8||scale!==row.scale){
    row.x=center.x;row.z=center.z;row.scale=scale
    // A triangular interpolation and an anchor blend are both convex. Every
    // possible elevation therefore lies within this inclusive min/max range.
    const r=row.sphere.radius*scale+9
    const a=limit(Math.floor((row.x-r-x0)/step),nx-1),b=limit(Math.ceil((row.x+r-x0)/step),nx-1)
    const c=limit(Math.floor((row.z-r-z0)/step),nz-1),d=limit(Math.ceil((row.z+r-z0)/step),nz-1)
    let lo=row.anchorLo,hi=row.anchorHi
    for(let j=c;j<=d;j++)for(let i=a;i<=b;i++){
     const v=values[j*nx+i];lo=Math.min(lo,v);hi=Math.max(hi,v)
    }
    row.shift=(lo+hi)*.5;row.pad=(hi-lo)*.5+.20
    stat113.scans++
   }else stat113.reused++
   // Re-evaluate the inverse displacement even when the XY grid window did
   // not change: e.g. a bicycle banks or a person pitches during a fall.
   const out=o.boundingSphere
   out.center.copy(row.sphere.center)
   out.radius=row.sphere.radius+row.pad/scale
   if(e[4]===0&&e[6]===0&&Math.abs(e[5])>1e-6)out.center.y+=row.shift/e[5]
   else{
    inv113.setFromMatrix4(world)
    if(Math.abs(inv113.determinant())<1e-10)out.radius+=Math.abs(row.shift)/scale
    else out.center.add(up113.set(0,row.shift,0).applyMatrix3(inv113.invert()))
   }
   return true
  }
  function bound(o){
   if(o.frustumCulled&&shifted113(o))return
   if(!o.frustumCulled)return
   const obj=o.isInstancedMesh?o:o.geometry
   let row=padded.get(o)
   if(!row||row.g!==obj){
    if(!obj.boundingSphere)obj.computeBoundingSphere()
    if(!obj.boundingSphere)return
    const sphere=obj.boundingSphere.clone()
    row={g:obj,sphere,x:Infinity,z:Infinity,scale:0}
    padded.set(o,row)
    if(!o.isInstancedMesh)o.boundingSphere=sphere.clone()
   }
   center.copy(row.sphere.center).applyMatrix4(o.matrixWorld)
   const scale=Math.max(.001,o.matrixWorld.getMaxScaleOnAxis())
   if(Math.abs(row.x-center.x)<8&&Math.abs(row.z-center.z)<8&&scale===row.scale)return
   row.x=center.x;row.z=center.z;row.scale=scale
   const margin=o.geometry.attributes.anchorRel55?190:9,r=row.sphere.radius*scale+margin
   let pad=0
   if(r>900)pad=max
   else{
    const a=limit(Math.floor((row.x-r-x0)/step),nx-1),b=limit(Math.ceil((row.x+r-x0)/step),nx-1)
    const c=limit(Math.floor((row.z-r-z0)/step),nz-1),d=limit(Math.ceil((row.z+r-z0)/step),nz-1)
    for(let j=c;j<=d;j++)for(let i=a;i<=b;i++)pad=Math.max(pad,Math.abs(values[j*nx+i]))
   }
   o.boundingSphere.radius=row.sphere.radius+(pad+.1)/scale
  }
  function visit(o){
   if(!o.visible||noWorld.has(o))return
   if(!rooted.has(o)){rooted.add(o);attachAnchors(o)}
   if(o.geometry&&o.material){
    patch(o.material)
    if(!objects.has(o)){
     objects.add(o);counters.processed++
     window.look113?.visit(o)
     if(o.castShadow){
      if(!o.customDepthMaterial)o.customDepthMaterial=shadow
      else patch(o.customDepthMaterial)
     }
     const geo=o.geometry
     if(!ready.has(geo)&&o.isMesh&&!o.isInstancedMesh&&building86(o)){
      ready.add(geo)
      const before=geo.index?.count??geo.attributes.position.count
      const count=fitBase86(T,grid,o)
      if(count){counters.bases86++;counters.cuts86+=count;counters.extraTriangles86+=(geo.index.count-before)/3}
     }else if(!ready.has(geo)&&o.isMesh&&!o.isInstancedMesh&&o.matrixWorld.equals(identity)&&!geo.index){
      ready.add(geo)
      counters.preSplit+=geo.attributes.position.count/3
      tessellate(T,grid,geo)
      counters.postSplit+=geo.attributes.position.count/3
     }
    }
    bound(o)
   }else if(o.isPointLight&&o.parent===scene){
    // Scene-level headlamps, not the cabin lights attached to the driver's camera.
    o.updateMatrixWorld(true)
    o.matrixWorld.elements[13]+=sample(grid,o.position.x,o.position.z)
   }
   for(const child of o.children)visit(child)
  }

  // Static scenery has no movable children, lamps or render-time transforms.
  // The first ordinary pass still does ALL the terrain processing. Keep native
  // projection, culling, materials, visibility and shadow rendering per camera.
  counters.fixed108={roots:0,nodes:0,matrices:0,visits:0,fallbacks:0}
  function remember108(o){
   const stats=counters.fixed108
   let count=0,ok=true
   o.traverse(v=>{
    count++
    if(!v.visible||!(v.isGroup||v.isMesh)||v.isSkinnedMesh||v.isInstancedMesh||
       v.morphTargetInfluences||v.animations?.length||v.userData?.dynamic)ok=false
   })
   if(!ok||count<3||o.parent!==scene){o.fixed108=0;return}
   const local=o.matrix.clone(),world=o.matrixWorld.clone(),parent=scene.matrixWorld.clone()
   const n=o.children.length,original=o.updateMatrixWorld
   stats.roots++;stats.nodes+=count;o.fixed108=2
   o.updateMatrixWorld=function(force){
    if(this.matrixAutoUpdate)this.updateMatrix()
    if(this.fixed108===2&&this.parent===scene&&this.children.length===n&&
       this.matrix.equals(local)&&this.matrixWorld.equals(world)&&scene.matrixWorld.equals(parent)){
     this.matrixWorldNeedsUpdate=false
     stats.matrices++
     return
    }
    // Parent changes, root edits and explicit opt-outs restore normal updates.
    this.fixed108=0;this.updateMatrixWorld=original;stats.fallbacks++
    original.call(this,true)
   }
  }
  const previous=scene.onBeforeRender
  scene.onBeforeRender=function(r,s,c,...args){
   previous.call(this,r,s,c,...args)
   // The mirrors are inside the main camera's padded terrain window.
   // Let Three cull their smaller frusta without dropping and rebuilding the main grid.
   const mirror=c!==cam&&(c.far===152||c.far===825)&&c.far<=cam.far&&
     Math.abs(c.position.x-cam.position.x)<6&&Math.abs(c.position.z-cam.position.z)<6
   if(scene.batch114&&(mirror||c===cam)){
    if(scene.batch114===2)return
    scene.batch114=2
   }
   draw(mirror?cam:c)
   for(const o of scene.children){
    if(o.fixed108===2){counters.fixed108.visits++;continue}
    visit(o)
    if(o.fixed108===1&&o.visible){o.fold123?.(o);remember108(o)}
   }
  }
  scene.userData.relief55=counters
  return counters
 }
 return {install,sample}
})()
