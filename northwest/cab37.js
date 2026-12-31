// One session, one directed street graph and one meter for Suwon.
window.startCab37=function(){
 'use strict'
 const money=n=>Math.round(n).toLocaleString('ko-KR')+'원', dist=n=>n>=1000?(n/1000).toFixed(1)+' km':Math.max(0,round(n))+' m'
// Game reconstruction of the east stop. Coordinates come from the same lane as departure.
// Original lettering and trim. No photos, private graphics or map tiles in materials.
const stand77=(()=>{
 const e=steps.get(4969500882)?.find(a=>a.to===14345078669&&R[a.i][1]===775219811)
 if(!e)return null
 const o=sample([e],e.L-22.5,R[e.i][3]-1.73)
 const root=new T.Group()
 root.name='수원역 택시승강장';root.position.set(o.x,0,o.z);root.rotation.y=-o.yaw
 const X=cos(o.yaw),Z=sin(o.yaw)
 const project=(r,d)=>[o.x+X*r+Z*d,o.z+Z*r-X*d]
 function barrier(r,a,b,id){
   const p=[project(r,a),project(r,b)]
   const bounds=[0,1].map(i=>Math.min(p[0][i],p[1][i])-3.3).concat([0,1].map(i=>Math.max(p[0][i],p[1][i])+3.3))
   const item={kind:2,p,H:[],bounds,id,style:2}
   for(let i=Math.floor(bounds[0]/24);i<=Math.floor(bounds[2]/24);i++)
    for(let j=Math.floor(bounds[1]/24);j<=Math.floor(bounds[3]/24);j++){
     const k=i*8192+j
     if(!NW.physical.has(k))NW.physical.set(k,[])
     NW.physical.get(k).push(item)
    }
 }
 const palette=new Map(),box=new T.BoxGeometry(1,1,1)
 const paint=(color,lit=false)=>{
   const key=color+(lit?1<<24:0)
   if(!palette.has(key))palette.set(key,lit?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color,metalness:.28,roughness:.51}))
   return palette.get(key)
 }
 function part(r,d,h,w,l,H,col,lit=false){
   const m=new T.Mesh(box,paint(col,lit))
   m.position.set(r,h,-d);m.scale.set(w,H,l)
   m.castShadow=H>.08;m.receiveShadow=!lit;root.add(m)
   return m
 }
 const navy=0x233540,al=0xacb5b7,amber=0xffce4b,teal=0x00858c,iron=0x3c4952
 function texture(w,h,fn){
   const canvas=document.createElement('canvas')
   canvas.width=w;canvas.height=h
   const c=canvas.getContext('2d')
   c.textAlign='center';c.textBaseline='middle';fn(c)
   const t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8
   return new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,side:T.DoubleSide})
 }
 function panel(mat,w,h,r,d,y,flat=false,flip=false){
   const m=new T.Mesh(new T.PlaneGeometry(w,h),mat)
   if(flat)m.rotation.x=-PI/2
   if(flip)m.rotation.y=PI
   m.position.set(r,y,-d);root.add(m);return m
 }
 const label=texture(512,700,c=>{
   c.fillStyle='#112732';c.fillRect(0,0,512,700)
   c.fillStyle='#ffd24a';c.fillRect(0,0,512,320)
   c.fillStyle='#142330';c.font='900 99px Arial';c.fillText('TAXI',256,87)
   c.beginPath()
   for(const [x,y] of [[107,278],[107,226],[130,214],[166,149],[344,149],[382,214],[405,226],[405,278]])c.lineTo(x,y)
   c.fill();c.fillRect(122,270,41,23);c.fillRect(350,270,41,23)
   c.fillStyle='#ffd048';c.beginPath()
   for(const [x,y] of [[165,208],[187,167],[324,167],[346,208]])c.lineTo(x,y)
   c.fill()
   for(const x of [146,366]){c.beginPath();c.arc(x,246,15,0,2*PI);c.fill()}
   c.fillStyle='#fff';c.font='900 100px "Malgun Gothic"';c.fillText('수원역',256,408)
   c.font='bold 82px "Malgun Gothic"';c.fillText('택시승강장',256,525)
   c.fillStyle='#20bdaf';c.fillRect(0,611,512,89)
   c.fillStyle='#fff';c.font='bold 43px Arial';c.fillText('SUWON STATION',256,658)
 })
 const r=2.64,d=5.86
 part(r,d,.18,.5,.45,.24,iron)
 part(r,d,1.205,.19,.19,1.98,navy)
 for(const h of [.34,.42,1.98,2.07])part(r,d,h,.197,.196,.035,h<1?al:amber,h>1)
 part(r,d,2.69,.83,.16,1.1,navy)
 part(r,d,3.25,.88,.19,.054,al)
 part(r,d,3.206,.79,.17,.025,0xffedc0,true)
 for(const flip of [false,true])panel(label,.78,1.065,r,d+(flip?.09:-.09),2.676,false,flip)
 barrier(r,d-.14,d+.14,-77001)
 // The opening aligns with the doors. Other rail sections stay on the footway.
 let id=-77010
 for(const [a,b,count] of [[-11,-3.8,4],[7.25,14.45,4]]){
   const L=b-a,R=2.12
   for(let j=0;j<=count;j++){
     const k=a+L*j/count
     part(R,k,.637,.073,.075,1.06,iron)
     part(R,k,.165,.153,.158,.122,navy)
     part(R,k,1.16,.1,.1,.064,al)
     part(R,k,1.034,.077,.082,.075,amber)
     if(j<count)for(let f=1;f<8;f++)part(R,k+L/count*f/8,.654,.026,.023,.584,iron)
   }
   for(const h of [.36,.945,1.13])part(R,(a+b)/2,h,.059,L,.049,h>1?al:iron)
   barrier(R,a,b,id--)
 }
 const taxi=texture(360,800,c=>{
   c.fillStyle='rgba(245,243,221,.94)';c.font='900 339px "Malgun Gothic"'
   c.fillText('택',180,201);c.fillText('시',180,602)
 })
 for(const d of [-5.35,8.9])panel(taxi,1.35,3.55,0,d,.059,true)
// Original materials, metre-based r (station side), d (down Deogyeong-daero), h.
 function obstacle(points,id,planter80=false){
  const p=points.map(([r,d])=>project(r,d))
  if(planter80)p.push(p[0])
  const b=[0,1].map(i=>Math.min(...p.map(v=>v[i]))-3.3).concat([0,1].map(i=>Math.max(...p.map(v=>v[i]))+3.3))
  const obj={p,id,kind:2,style:planter80?0:2,planter80,bounds:b,H:[]}
  for(let i=Math.floor(b[0]/24);i<=Math.floor(b[2]/24);i++)for(let j=Math.floor(b[1]/24);j<=Math.floor(b[3]/24);j++){
   const k=i*8192+j;if(!NW.physical.has(k))NW.physical.set(k,[])
   NW.physical.get(k).push(obj)
  }
 }

 function bed80(x0,x1,z0,z1,id){
  // Net thickness comes from the same hedge radius used by NW.contact.
  const a=x0+.2,b=x1-.2,c=z0+.2,d=z1-.2
  obstacle([[a,c],[b,c],[b,d],[a,d]],id,true)
 }
const build78=(title,cr,cd)=>{
 const layer=new T.Group();layer.name=title;root.add(layer)
 const sets=new Map(),colors=new Map(),upper=Relief55.y(...project(cr,cd))
 const color=c=>{if(!colors.has(c))colors.set(c,new T.Color(c));return colors.get(c)}
 function art(w,h,fn,opts={}){
  const t=texture(w,h,fn).map
  t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8
  return opts.sign?new T.MeshBasicMaterial({map:t,alphaTest:.35,side:T.DoubleSide}):
    new T.MeshStandardMaterial({map:t,roughness:.74,metalness:.07,side:T.DoubleSide,...opts})
 }
 const dark=0x222b35,silver=0xb7c3c8,warm=0xe6e3d9,
 mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.67,metalness:.15}),
 shiny=new T.MeshPhysicalMaterial({vertexColors:true,side:T.DoubleSide,roughness:.16,metalness:.29,clearcoat:.6}),
 emit=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}),
 ice=new T.MeshStandardMaterial({color:0x88c4cc,transparent:true,depthWrite:false,opacity:.43,side:T.DoubleSide,roughness:.18,metalness:.16})
 let flat=false
 function face(a,b,c,d,t,mode=mat,u=1,v=1,s=0,j=0){
  let m=typeof t==='number'?mode:t
  if(!sets.has(m))sets.set(m,{p:[],uv:[],c:[],an:[]})
  const B=sets.get(m)
  const col=color(typeof t==='number'?t:0xffffff)
  const vert=(pt,x,y)=>{B.p.push(pt[0],pt[2],-pt[1]);B.uv.push(x+s,y+j);B.an.push(upper,flat?4.5:0);B.c.push(col.r,col.g,col.b)}
  vert(a,0,0);vert(b,u,0);vert(c,u,v)
  if(d){vert(a,0,0);vert(c,u,v);vert(d,0,v)}
 }
 function beam(a,b,l,h,w,t,m=mat){
  const dx=b[0]-a[0],dz=b[1]-a[1],k=.5*w/(Math.hypot(dx,dz)||1),N=-dz*k,M=dx*k
  const P=(q,p,y)=>[q[0]+N*p,q[1]+M*p,y+(q[2]||0)]
  const A=P(a,-1,l),B=P(b,-1,l),C=P(b,1,l),D=P(a,1,l)
  const E=P(a,-1,h),F=P(b,-1,h),G=P(b,1,h),H=P(a,1,h)
  face(A,D,C,B,t,m);face(E,F,G,H,t,m)
  face(A,B,F,E,t,m);face(B,C,G,F,t,m);face(C,D,H,G,t,m);face(D,A,E,H,t,m)
 }
 const box=(r,d,y,w,L,h,t,m=mat)=>beam([r-w/2,d],[r+w/2,d],y-h/2,y+h/2,L,t,m)
 const panel=(r,d,y,w,h,t,flip=1,u=1,v=1)=>face([r,d+w*flip/2,y-h/2],[r,d-w*flip/2,y-h/2],[r,d-w*flip/2,y+h/2],[r,d+w*flip/2,y+h/2],t,mat,u,v)
 const sheet=(a,b,l,h,col,u=1,v=1,s=0,j=0)=>face([...a,l],[...b,l],[...b,h],[...a,h],col,mat,u,v,s,j)
 function tube(r,d,lo,hi,radius,col,segments=12,mode=mat){
   let pt=i=>[r+radius*cos(i*2*PI/segments),d+radius*sin(i*2*PI/segments)]
   for(let i=0;i<segments;i++){
    const a=pt(i),b=pt(i+1)
    face([...a,lo],[...b,lo],[...b,hi],[...a,hi],col,mode)
    face([r,d,hi],[...a,hi],[...b,hi],null,col,mode)
   }
 }
 function slab(poly,lo,hi,col,top=col){
  const ring=poly.slice()
  if(Math.hypot(...[0,1].map(i=>ring[0][i]-ring.at(-1)[i]))<.001)ring.pop()
  for(const [a,b,c] of T.ShapeUtils.triangulateShape(ring.map(p=>new T.Vector2(...p)),[])){
    face([...ring[a],hi],[...ring[b],hi],[...ring[c],hi],null,top)
    face([...ring[a],lo],[...ring[c],lo],[...ring[b],lo],null,col)
  }
  ring.forEach((a,i)=>sheet(a,ring[(i+1)%ring.length],lo,hi,col))
 }
 const local=([x,z])=>[X*(x-o.x)+Z*(z-o.z),Z*(x-o.x)-X*(z-o.z)]
 const boards114=new Map()
 function sign(kr,en,back='#183554',ink='#ffffff'){
  const key=JSON.stringify([kr,en,back,ink])
  if(boards114.has(key)){
    if(window.static114)window.static114.signs++
    return boards114.get(key)
  }
  const artwork=art(1024,256,c=>{
   if(back){c.fillStyle=back;c.fillRect(0,0,1024,256)}
   c.fillStyle=ink;c.shadowColor='rgba(0,0,0,.65)';c.shadowBlur=5;c.shadowOffsetY=5
   c.font='bold '+(en?'152':'196')+'px "Malgun Gothic"';c.fillText(kr,512,en?84:123,960)
   if(en){c.font='bold 58px Arial';c.fillText(en,512,213,980)}
  },{sign:true})
  boards114.set(key,artwork);return artwork
 }
 const paving=art(1024,1024,c=>{
  for(let i=0;i<8;i++)for(let j=0;j<16;j++){
   c.fillStyle=i===0||j===0||j===1?'#979897':['#dfd8cb','#d8d3cc','#d6d5d1','#d9d8d4','#c9cbca'][(i*21+j*3+i*j)%5]
   c.fillRect(i*128,j*64,128,64)
   c.strokeStyle='#88857d';c.lineWidth=1.5;c.strokeRect(i*128,j*64,128,64)
  }
 })
 const glass=art(512,1024,c=>{
  const g=c.createLinearGradient(0,0,0,1024)
  for(const [y,k] of [[0,'#84b9c3'],[.43,'#5095ab'],[.65,'#286575'],[.8,'#234754'],[1,'#152a37']])g.addColorStop(y,k)
  c.fillStyle=g;c.fillRect(0,0,512,1024)
  for(let j=0;j<5;j++){
    c.fillStyle=j%2?'#25455942':'#faf8f418'
    c.fillRect(j*104,554+j%3*48,103,450)
    for(let i=0;i<16;i++){
     c.fillStyle=i%3?'#23344347':'#d7e7e324';c.fillRect(104*j+2,680+i*21,98,12)
    }
    c.fillStyle='#1b3949';c.fillRect(104*j,0,3,1024)
    c.fillStyle='#dfedfe99';c.fillRect(104*j+3,0,1,1024)
  }
  for(let i=0;i<10;i++){c.fillStyle='#102530';c.fillRect(0,i*102.4,512,3)}
 },{roughness:.19,metalness:.26})
 function finish(){
  for(const [m,B]of sets){
   const g=new T.BufferGeometry()
   for(const [attr,V,k]of [['position',B.p,3],['color',B.c,3],['uv',B.uv,2],['anchorRel55',B.an,2]])g.setAttribute(attr,new T.Float32BufferAttribute(V,k))
   g.computeVertexNormals();g.computeBoundingSphere()
   const mesh=new T.Mesh(g,m)
   mesh.receiveShadow=true;mesh.castShadow=m===mat||m===shiny
   layer.add(mesh)
  }
  sets.clear()
 }
 return {art,mat,shiny,emit,ice,dark,silver,warm,face,beam,box,panel,sheet,tube,slab,local,sign,paving,glass,obstacle,finish,anchor:b=>flat=b}
}


// East station, OSM 316509661, July 2026 street-facing design.
;(()=>{
 const {art,mat,shiny,emit,ice,dark,silver,warm,face,beam,box,panel,sheet,tube,slab,local,sign,paving,glass,obstacle,finish,anchor}=build78('수원역 · 동측 광장과 역사',36,10)
 const granite=0xb5aea0,pearl=0xe3e7e6,edge=0x7e898f
 const envelope=D.buildings[71][0].map(local)
 const steel=art(512,512,c=>{
  let g=c.createLinearGradient(0,0,0,512);g.addColorStop(0,'#e5eaed');g.addColorStop(.7,'#c6cdd2');g.addColorStop(1,'#a8b2c0')
  c.fillStyle=g;c.fillRect(0,0,512,512)
  for(let j=0;j<16;j++){
   c.fillStyle='#697584';c.fillRect(0,j*32,512,1.25)
   c.fillStyle='#f4f5ff';c.fillRect(0,j*32+2,512,1.25)
  }
  for(let i=0;i<6;i++){c.fillStyle='#6c747d';c.fillRect(i*512/6,0,1.6,512)}
 },{metalness:.23,roughness:.4})
 const tactile=art(128,128,c=>{
  c.fillStyle='#ce9b38';c.fillRect(0,0,128,128)
  for(let i=0;i<4;i++){c.fillStyle='#9b6925';c.fillRect(i*31+11,7,16,118);c.fillStyle='#f1be55';c.fillRect(i*31+8,5,15,114)}
  c.fillStyle='#735628';c.fillRect(0,0,128,3)
 })
 // Interpolate paved limits along the curb. Red path and tactile runs follow its bend.
 const lines=[[-157,1.6,31],[-100,1.7,24],[-75,2,21],[35,2,21],[58,1.7,21],[100,3.6,21],[127,4.2,21],[132,4.3,38],[161,4.6,38],[187,4.95,38]]
 const floor=(r,d,w,h,t,y=.077)=>face([r,d,y],[r+w,d,y],[r+w,d+h,y],[r,d+h,y],t,mat,w/.34,h/.34)
 for(let i=1;i<lines.length;i++){
  const [a,r,v]=lines[i-1],[b,s,w]=lines[i]
  for(let d=a;d<b;d+=2){
   const h=Math.min(2,b-d),lerp=(q,p,k)=>q+(p-q)*(k-a)/(b-a),lo=lerp(r,s,d),hi=lerp(r,s,d+h),A=lerp(v,w,d),B=lerp(v,w,d+h)
   for(let rr=0;rr<A-lo;rr+=3){
    const x1=Math.min(rr+3,A-lo),x2=Math.min(rr+3,B-hi)
    face([lo+rr,d,.072],[lo+x1,d,.072],[hi+x2,d+h,.072],[hi+Math.min(rr,x2),d+h,.072],paving,mat,(x1-rr)/5,h/5,rr/5,d/5)
   }
   for(const [n,k,col,y] of [[2.72,.345,tactile,.091],[4.55,1.77,0xb86360,.082],[4.52,.04,warm,.085],[6.33,.04,warm,.085]]){
    const a=lo+n,t=hi+n
    face([a,d,y],[a+k,d,y],[t+k,d+h,y],[t,d+h,y],col,mat,1,h/.345)
   }
  }
 }
 for(const d of [-28,-5,17,44,94])floor(4.62,d,9.3,.345,tactile,.098)
 anchor(true)
 // Preserve the mapped footprint as a closed solid behind the articulated street façade.
 slab(envelope,-.28,25.4,0x989b9a,0x868988)
 for(let k=1;k<envelope.length;k++){
  const a=envelope[k-1],b=envelope[k]
  if(k>=13&&k<=16)continue
  const L=Math.hypot(b[0]-a[0],b[1]-a[1])
  for(let h=1;h<25;h+=4.55){
   beam(a,b,h,h+.25,.27,0xc9ccca)
   if(h<19)beam(a,b,h+.29,h+2.74,.09,0x46525a,shiny)
  }
  if(L>36)for(let i=0;i<L;i+=5.9)box(a[0]+(b[0]-a[0])*i/L,a[1]+(b[1]-a[1])*i/L,12.3,.36,.44,24.6,0xb9bdbc)
 }
 // Balcony steps and deeply recessed ground level
 for(let i=0;i<5;i++)box(16.15+.32*i,7, .15+.071*i,4.5-.38*i,56,.18+.142*i,granite)
 for(let i=0;i<11;i++){
  const d=-19+i*5.26
  box(18.36,d,4.91,.79,5.22,9.28,dark)
  panel(17.945,d,4.82,5.1,8.2,glass,1,.72,.62)
  for(let j=-2;j<=2;j++)box(17.8,d+j*1.17,3.48,.13,.11,5.89,silver)
  box(17.78,d,3.57,.15,5.22,.16,silver)
  if(i%2===0){box(17.6,d,3,.18,4.64,.55,0x17252e);box(17.48,d,2.67,.18,4.31,.04,0xffdfa6,emit)}
 }
 box(16.24,7.1,5.34,4.17,56,.55,0x474946)
 box(14.13,7.1,5.35,.15,56,.4,silver)
 panel(14.08,7,6.1,55,1.1,ice)
 for(let j=-20;j<=34;j+=1.8)box(14.05,j,6,.045,.065,1.21,edge)
 for(let h of [5.63,6.62])box(14.03,7,h,.07,56,.063,silver)
 for(let a=-15;a<36;a+=8){
  tube(14.73,a,.25,10.52,.6,pearl)
  tube(14.73,a,0,.8,.7,edge)
 }
 const curve=d=>11.45+3.3*cos((d-4)/69*PI)
 for(let i=0;i<34;i++){
  const a=i*2-30,b=a+2,u=curve(a),v=curve(b)
  sheet([v,b],[u,a],10.55,29,steel,1/6,1,i/6)
  face([u,a,10.56],[v,b,10.56],[20,b,10.56],[20,a,10.56],0x505353)
  face([u,a,28.95],[v,b,28.95],[21,b,28.95],[21,a,28.95],0xafb1ae)
  for(const h of [10.5,10.74,16,22,28.8])beam([u,a],[v,b],h,h+.12,.24,h===10.5?0x556167:silver)
  beam([u+1,a],[v+1,b],29,31.88,.35,0x356277,shiny)
  if(i%3===0)tube(u+.3,a,28.95,32,.22,pearl,8)
 }
 for(const d of [-30,38])sheet([curve(d),d],[21,d],10.52,29,steel)
 // Swept roof. Three narrow fascia bands and cantilevered glass over the hall.
 for(let i=0;i<49;i++){
  const a=-54+i*2,b=a+2,R=k=>5.2+6.1*cos((k-2)*PI/101),u=R(a),v=R(b)
  for(const h of [31.48,31.75,32.02])beam([u,a],[v,b],h,h+.16,.46,pearl)
  for(const y of [31.45,32.16])face([u,a,y],[v,b,y],[29,b,y],[29,a,y],y>32?0xb7bcbe:0x555a58)
  if(i%2===0)beam([u,a],[25,a],31.3,31.48,.12,silver)
 }
 box(74,35,29,95,174,7.15,0xb7babe)
 box(81,34,32.66,84,147,.45,0x929696)
 for(let i=0;i<9;i++){
  box(46+i*7.8,31,33,4.9,118,.7,0x90a8b7)
  for(const d of [-28,-3,27,58,90])box(46+i*7.8,d,33.39,5,.18,.14,pearl)
 }
 // Blue-green cylinder on the north end, panel-by-panel reflections.
 for(let j=0;j<30;j++){
  const pt=k=>[23.3-14.9*cos(-1.61+k*.093),-36+16.3*sin(-1.61+k*.093)]
  let a=pt(j),b=pt(j+1)
  sheet(b,a,.1,30.91,glass,.16,1,j*.16)
  tube(...a,.06,30.9,.086,0x264250,6)
  for(let h=4.6;h<31;h+=4.52)beam(a,b,h,h+.21,.24,0x294854)
 }
 obstacle(Array.from({length:31},(_,i)=>[23.3-14.9*cos(-1.61+i*.093),-36+16.3*sin(-1.61+i*.093)]),-78010)
 for(let i=-20;i<=35;i+=1.65){
  beam([10.81,i,10.19],[17.9,i,9.53],0,.18,.119,silver)
  face([10.89,i,10.17],[17.9,i,9.58],[17.9,i+1.64,9.58],[10.89,i+1.64,10.17],ice)
 }
 box(10.98,7.8,10.12,.125,56.1,.162,0xaed7d6)
 // Recessed glass lift shaft
 tube(12.48,-3.1,.08,10.9,1.57,0x689ba5,20,shiny)
 for(let i=0;i<12;i++)tube(12.48+1.58*cos(i*PI/6),-3.1+1.58*sin(i*PI/6),0,10.93,.054,pearl,6)
 for(let h=1.1;h<11;h+=2.18)tube(12.48,-3.1,h,h+.1,1.63,silver,20)
 obstacle([[12.3,-4.65],[10.91,-3.5],[10.91,-2.5],[12.3,-1.56]],-78011)
 const name=sign('수 원 역','Suwon Station   水原驛',null,'#244461')
 panel(14.34,4,25.42,17.2,4.82,name)
 const poster=art(1024,320,c=>{
  let g=c.createLinearGradient(0,0,1024,310)
  g.addColorStop(0,'#073d76');g.addColorStop(1,'#32b1c4');c.fillStyle=g;c.fillRect(0,0,1024,320)
  c.fillStyle='#ffcb73';c.beginPath();c.arc(780,155,111,0,PI*2);c.fill()
  for(let j=0;j<3;j++){
   c.fillStyle=['#389599','#0c6377','#184364'][j];c.beginPath();c.moveTo(0,320)
   for(let i=0;i<1026;i+=10)c.lineTo(i,235+34*j+36*sin(i*.012+j*2))
   c.lineTo(1024,320);c.fill()
  }
  c.fillStyle='white';c.font='bold 90px "Malgun Gothic"';c.fillText('수원, 여행의 시작',353,109,615)
  c.font='bold 31px Arial';c.fillText('W E L C O M E   T O   S U W O N',339,192)
 },{sign:true})
 box(14.34,4,16.4,.66,21.3,7.05,0x404c56);panel(13.99,4,16.4,21,6.82,poster)
 // South arcade: dark blue stepping tower, tall two-bay glazing, stone panels
 box(19,42,16,6.2,9,32.2,dark)
 panel(15.87,42,16,8.88,32,glass)
 for(let i=0;i<7;i++)box(15.77,42,2+4.9*i,.17,9,.13,edge)
 for(let i=0;i<16;i++){
  const d=49+i*5
  box(20,d,15.2,3.1,5.04,30.5,granite)
  if(i===4||i===5||i===8||i===9){
   box(18.04,d,13,1.09,5,26,dark)
   panel(17.47,d,13,4.98,25.86,glass)
   for(let h=4;h<=24;h+=4)box(17.38,d,h,.14,5,.12,edge)
  }else{
    for(let h=0;h<29;h+=1.5)box(18.44,d,h,.042,5,.033,0x837d74)
    box(18.42,d+2.44,14,.06,.046,28,0x837d74)
    panel(18.38,d,2.3,4.83,4.48,glass,1,1,.35)
  }
  box(18.26,d,28,.72,5,.38,warm)
  box(18.18,d,30,.96,5,.27,silver)
 }
 for(let i=0;i<7;i++){
  box(38.1,159,1.65+i*3.67,.43,63,3.55,0x24313a)
  box(37.69,159,3.48+i*3.67,1.33,63,.91,granite)
 }
 for(let i=0;i<12;i++)box(37.86,129+i*5.4,12.9,1,.65,25.8,warm)
 // Western concourse portal
 box(148.42,11.7,10,1.22,35,6.3,dark)
 panel(149.053,11.7,10.25,34,5.15,glass,-1,3,1)
 panel(149.18,11.7,15.27,13.9,3.52,name,-1)
 for(let i=-4;i<=4;i++)box(149.12,11.7+i*2,9.54,.19,.081,4.51,silver)
 anchor(false)
 // Exit rotunda and subway covers, based on east station street imagery
 for(const d of [-27.5,-20.4]){
  tube(7.86,d,.1,4.59,3.12,0x567683,24,shiny)
  for(let i=0;i<22;i++)tube(7.86+3.12*cos(i*PI/11),d+3.12*sin(i*PI/11),.2,4.6,.105,pearl,6)
  for(const y of [4.4,4.62,4.84])tube(7.86,d,y,y+.18,3.65,y===4.62?dark:silver,28)
  obstacle(Array.from({length:21},(_,i)=>[7.86+3.1*cos(i*PI/10),d+3.1*sin(i*PI/10)]),-78040+Math.round(d))
 }
 const subway=art(128,768,c=>{
  c.fillStyle='#183566';c.fillRect(0,0,128,768);c.fillStyle='#fff';c.font='bold 87px "Malgun Gothic"'
  for(let i=0;i<3;i++)c.fillText('수원역'[i],64,115+i*95)
  c.font='bold 39px Arial';c.fillText('Suwon',64,380,120);c.font='bold 77px Arial';c.fillStyle='#ffcc4a';c.fillText('5',64,620)
 },{sign:true})
 box(3.32,-15.92,2.59,.54,.33,5.02,silver);panel(3.02,-15.92,3.56,.89,4.64,subway)
 for(const [r,d,n]of [[9.65,47.6,6],[10.4,-128,4]]){
  box(r,d,.34,4.44,11.5,.68,granite)
  for(let i=0;i<18;i++){
   const q=(k,h)=>[r+k,d-5.9+h*11.8,.85+2.6*cos(PI*k/5.65)+.6*h]
   const k=i*.24-2.16
   face(q(k,0),q(k+.24,0),q(k+.24,1),q(k,1),0x96bdb5,shiny)
   for(let j=0;j<=6;j++)beam(q(k,j/6),q(k+.24,j/6),.01,.088,.1,pearl)
  }
  box(r,d-6,1.38,3.9,.1,2.38,dark)
  panel(r-2.25,d,1.16,11.5,1.12,0x526f77)
  barrier(r-2.18,d-5.86,d+5.88,-78050-n)
  barrier(r+2.18,d-5.86,d+5.88,-78060-n)
  obstacle([[r-2.2,d-5.9],[r+2.2,d-5.9]],-78070-n)
  box(r-2.59,d-5.65,2.28,.24,.22,4.59,edge)
  panel(r-2.76,d-5.65,4.28,2.76,.92,sign('수원역  '+n,'Suwon Station'))
 }
 // Taxi queue canopy: thin translucent segments, queue rail, display cases and seating.
 for(let i=0;i<11;i++){
  const d=-13.45+i*4.28
  tube(4.19,d,.08,3.23,.084,edge)
  tube(4.19,d,.06,.58,.14,silver)
  beam([2.49,d,3.22],[4.81,d,3.06],0,.12,.11,edge)
  beam([3,d,3.23],[4.19,d,2.55],0,.07,.075,silver)
  if(i<10){
   face([2.45,d,3.27],[4.91,d,3.14],[4.91,d+4.28,3.14],[2.45,d+4.28,3.27],ice)
   box(2.47,d+2.14,3.29,.13,4.28,.134,silver)
   box(4.72,d+2.14,3.16,.13,4.28,.12,silver)
   box(3.94,d+2.14,3.04,.079,3.82,.038,0xfff4d6,emit)
   if(i%3===0){
    box(4.154,d+2.17,1.43,.21,1.8,2.54,edge)
    panel(4.03,d+2.17,1.74,1.65,1.41,sign('택시 타는 곳','TAXI   •   수원역','#164452'))
    box(3.85,d+2.15,.46,.47,2.18,.125,0x986748)
    box(4.07,d+2.15,.76,.088,2.18,.46,0x765337)
   }
  }
 }
 barrier(4.19,-13.5,29.31,-78031)
 for(let i=0;i<16;i++){
  const d=-84+i*3.55
  tube(2.22,d,.09,1.14,.062,0x52606a,8)
  if(i<15)for(const h of [.45,.88,1.1])box(2.22,d+1.775,h,.046,3.55,.056,h>1?silver:dark)
 }
 barrier(2.22,-84,-30.75,-78032)
 // Twin taxi queue lines and separators are detailed in markings78.
 for(const d of [-99,-88,-73,65,79]){
  const r=d>0?13:11
  box(r,d,.36,3.12,9,.67,0x938878)
  for(let i=0;i<18;i++)tube(r+.71*sin(i*3.3),d-4.1+i*.48,.61,1.12+.14*sin(i),.62,[0x485f31,0x374f34,0x586f3a][i%3],7)
  bed80(r-1.56,r+1.56,d-4.5,d+4.5,-7959300-d)
 }
 finish()
})()


// OSM 556954296 transfer center. Local traffic is on 1F, buses loop on 2F.
// The street portal has an open lower floor, not a multi-floor office block.
;(()=>{
 const {art,mat,shiny,emit,ice,dark,silver,warm,face,beam,box,panel,sheet,tube,slab,local,sign,paving,glass,obstacle,finish,anchor}=build78('수원역환승센터 · 승강장 01–12',198,9)
 const graphite=0x545d60,alum=0xc1c9c9,slate=0x73838f
 const line=(a,b,w,l,h,t)=>beam(a,b,l,h,w,t)
 const ring=(i,scale=1)=>{
  const a=i*PI/48
  return [198+scale*Math.min(48.5,55*cos(a)),12.5+scale*68*sin(a)]
 }
 // Large deck subdivided to follow the maps' grade. Traffic uses the same relief.
 for(let i=0;i<96;i++){
  const a=ring(i),b=ring(i+1)
  for(let k=0;k<10;k++){
   const c=ring(i,k*.1),d=ring(i+1,k*.1),e=ring(i,k*.1+.1),f=ring(i+1,k*.1+.1)
   face([...c,7.4],[...e,7.4],[...f,7.4],[...d,7.4],0x666b6c)
   face([...c,6.31],[...d,6.31],[...f,6.31],[...e,6.31],0x4e565b)
  }
  sheet(a,b,6.31,7.4,slate)
  beam(a,b,6.38,7.59,.28,0x96a6b0)
  if(a[0]>241&&a[1]>32&&a[1]<58||a[0]<154&&a[1]>5&&a[1]<20)continue
  sheet(a,b,7.54,8.67,ice)
  beam(a,b,8.62,8.72,.085,alum)
  for(let j=0;j<3;j++)box(a[0]+(b[0]-a[0])*j/3,a[1]+(b[1]-a[1])*j/3,8.11,.074,.074,1.18,alum)
 }
 // Keep the original 1F traffic clearances. Ground colliders are from the existing cutouts.
 for(const [outline,holes]of NW32.below[17159].parts){
  for(const path of [outline,...holes]){
   const p=path.map(local)
   for(let j=1;j<p.length;j++){
    const a=p[j-1],b=p[j]
    sheet(a,b,-3.57,.32,0x898988)
    for(let i=0;i<6;i++)beam(a,b,.35+i*.24,.4+i*.24,.052,0x485356)
    box(a[0],a[1],.95,.086,.086,1.7,dark)
   }
  }
 }
 // Girders, directional luminaires and the west sign over Sehwa-ro 134beon-gil.
 for(let d=-50;d<=74;d+=3.8){
  const u=Math.sqrt(1-((d-12.5)/68)**2),r0=198-50*u,r1=Math.min(246.45,198+54*u)
  box((r1+r0)/2,d,6.085,r1-r0,.54,.48,graphite)
  if(d>-38&&d<55)for(const r of [177,194,213,234])box(r,d,5.79,3.45,.19,.09,0xfff1ce,emit)
 }
 for(const [r,d]of [[241,-9],[241,28],[229,-30],[227,45],[202,12],[202,-5],[182,9],[180,-28],[198,57],[165,-22],[169,53]]){
  // Verify setback to each lower road before placing a support.
  const [x,z]=project(r,d)
  const clear=segments.every(e=>{
   if(!e||e.a[0]<-1870||e.a[0]>-1340||e.a[1]<1020||e.a[1]>1650)return true
   const k=Math.max(0,Math.min(1,((x-e.a[0])*(e.b[0]-e.a[0])+(z-e.a[1])*(e.b[1]-e.a[1]))/(e.L*e.L)))
   return Math.hypot(x-e.a[0]-(e.b[0]-e.a[0])*k,z-e.a[1]-(e.b[1]-e.a[1])*k)>R[e.i][3]+2.35
  })
  if(!clear)continue
  tube(r,d,-2.4,5.56,1.18,0xa3a5a3,18)
  tube(r,d,5.38,6.36,1.56,0x9c9d9c,18)
  obstacle(Array.from({length:13},(_,i)=>[r+1.11*cos(PI*i/6),d+1.11*sin(PI*i/6)]),-78200-r-d)
 }
 box(246.66,10,6.965,.53,40.1,1.76,slate)
 panel(246.97,10,7.11,17.87,1.93,sign('수 원 역 환 승 센 터','S U W O N   S T A T I O N   T R A N S F E R   C E N T E R',null,'#f1f6ff'),-1)
 // Curved central roof over the 2F waiting hall with elevated V struts.
 for(let i=0;i<72;i++){
  const point=(j,k,lo=0)=>{
   const a=PI*j/36,r=198.5+32.7*k*cos(a),d=10+49.5*k*sin(a)
   return [r,d,14.13+.83*sin(d*.054)+.65*cos(r*.127)+.84*k*k+lo]
  }
  for(let j=0;j<7;j++){
   const a=point(i,j/7),b=point(i,(j+1)/7),c=point(i+1,(j+1)/7),d=point(i+1,j/7)
   face(a,b,c,d,j<2?0x829fab:0xbdc1bf)
   const low=p=>[p[0],p[1],p[2]-.53]
   face(low(a),low(d),low(c),low(b),j<2?0x7396a1:0x808481)
   if(j===6)face(b,c,low(c),low(b),0xd8d9d6)
   if(!(i%3))beam(a,b,-.7,-.51,.13,silver)
  }
 }
 for(const r of [184,212])for(let d=-19;d<=43;d+=15){
   tube(r,d,7.38,12.32,.24,silver)
   for(const s of [-1,1])beam([r,d,10.46],[r+s*4,d,13.7],0,.23,.24,warm)
 }
 for(const d of [-8,28]){
  box(198,d,9.38,12.1,19.21,3.91,dark)
  for(let i of [-1,1]){
    panel(198-i*6.07,d,9.45,18.95,3.76,glass,i,3,1)
    panel(198-i*6.14,d,10.51,5,1,sign('버스 승강장','BUS TRANSFER'),i)
  }
  box(198,d,11.46,13.4,20,.33,silver)
 }
 // 2F lanes and waiting bays are independent of this deck. Cross only at the two links.
 for(let r=174;r<223;r+=2){
  face([r,6,7.455],[r+2,6,7.455],[r+2,14,7.455],[r,14,7.455],paving,mat,.4,1.6,r/5,0)
 }
 for(const [p,q]of [[[148.1,11.9],[173.1,10.5]],[[224.2,9.6],[237.9,8.7]]]){
  const L=q[0]-p[0]
  for(let i=p[0];i<q[0];i+=.96){
   const d=p[1]+(q[1]-p[1])*(i-p[0])/L
   box(i,d,7.46,.47,4.4,.018,0xf2eee1)
  }
 }
 // Two pedestrian concourses. No fixed posts in the upper bus swept path.
 function path(pts,width,floor=true){
  for(let i=1;i<pts.length;i++){
   const a=pts[i-1],b=pts[i],L=Math.hypot(b[0]-a[0],b[1]-a[1])
   const u=(b[0]-a[0])/L,v=(b[1]-a[1])/L,p=(s,k)=>[a[0]+s*u-k*v,a[1]+s*v+k*u]
   if(floor){
    beam(p(-.35,0),p(L+.45,0),6.17,7.493,width,slate)
    beam(p(-.22,0),p(L+.27,0),7.478,7.505,width-.2,warm)
    beam(p(-.15,0),p(L+.15,0),7.502,7.518,.3,0xe4ae4c)
   }
   for(let side of [-1,1]){
    if(side===1&&a[0]>235&&a[1]>=5.5&&a[1]<11.1)continue
    const r=side*(width*.5-.09),P=p(-.15,r),Q=p(L+.15,r)
    if(floor){sheet(P,Q,7.57,8.68,ice);beam(P,Q,8.65,8.73,.08,alum)}
    if(side===1)continue
    for(let j=0;j<=L;j+=2.4){
     const [x,z]=p(j,r)
     if(floor)box(x,z,9.29,.131,.131,3.75,alum)
     beam(p(j,r-.35),p(j,-r+.35),11.05,11.18,.09,alum)
    }
    face([...p(-.12,r-.34),11.15],[...p(L+.14,r-.34),11.15],[...p(L+.14,-r+.34),11.15],[...p(-.12,-r+.34),11.15],ice)
    beam(p(-.15,r),p(L+.15,r),11.05,11.29,.18,silver)
    beam(p(-.15,-r),p(L+.15,-r),11.05,11.29,.18,silver)
   }
  }
 }
 path([[147.5,11.94],[157.7,11.4]],6.8)
 path([[237.6,-17],[237.85,5.5],[237.9,8.7],[237.9,11.1],[238.1,19.1],[238.4,33.6],[239.9,43],[241.3,47.4],[243.5,50.5],[252.3,54.2]],5.8)
 // Direct side entry to the mall promenade. No rail across the entry.
 panel(235.05,20,10.01,5.45,1.16,sign('쇼핑몰  →','SHOPPING MALL'))
 panel(155,10.6,10.22,5.5,1.17,sign('수원역','Suwon Station'),-1)
 finish()
})()

// OSM 617564356 and 1562468970. Artist-built street elevations, no photo maps.
;(()=>{
 const wing=new T.Group()
 wing.name='덕영대로 902 · 북측 연결동'
 const batches=[0,1,2].map(()=>({p:[],c:[],a:[]})),colors=new Map()
 let seed=1626
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const A=project(27,-239),B=project(37,-101),hotelY=Relief55.y(...A),wingY=Relief55.y(...B)
 let level=hotelY
 const color=c=>{if(!colors.has(c))colors.set(c,new T.Color(c));return colors.get(c)}
 function tri(a,b,c,col,mode=0){
  const m=batches[mode],v=color(col)
  for(const [r,d,h] of [a,b,c]){
   m.p.push(r,h,-d);m.c.push(v.r,v.g,v.b);m.a.push(level??0,level==null?0:5.1)
  }
 }
 const quad=(a,b,c,d,k,m)=>{tri(a,b,c,k,m);tri(a,c,d,k,m)}
 const wall=(a,b,l,h,k,m)=>quad([...a,l],[...a,h],[...b,h],[...b,l],k,m)
 const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
 function flat(pts,h,k){
  const t=T.ShapeUtils.triangulateShape(pts.map(a=>new T.Vector2(...a)),[])
  for(const [a,b,c] of t)tri([...pts[a],h],[...pts[b],h],[...pts[c],h],k)
 }
 const ink=0x222d39,metal=0x72828c,white=0xebe9e1,gold=0xc4a274,pale=0xd8d5cd
 function solid(pts,l,h,col,top){
  for(let i=0;i<pts.length;i++)wall(pts[i],pts[(i+1)%pts.length],l,h,col)
  flat(pts,h,top??col)
 }
 function sp(a,b,c,d,l,h,k,top){
  const p=[[a,c],[a,d],[b,d],[b,c]]
  solid(p,l,h,k,top);flat(p,l,k)
 }
 function skin(a,b,l,h,t,k,m=0){
  const p=[a[0]-t,a[1]],q=[b[0]-t,b[1]]
  wall(p,q,l,h,k,m)
  if(t>.07){
   quad([...p,h],[...q,h],[...b,h],[...a,h],k,m)
   quad([...p,l],[...q,l],[...b,l],[...a,l],k,m)
   wall(a,p,l,h,k,m);wall(q,b,l,h,k,m)
  }
 }
 function sides(pts,l,h,col){
  for(let i=1;i<pts.length;i++)wall(pts[i-1],pts[i],l,h,col)
 }
 function panes(a,b,l,h,w,t,room=false){
  const n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/w))
  for(let j=0;j<n;j++){
   const v=rnd(),x=mix(a,b,j/n),y=mix(a,b,(j+1)/n)
   const gl=room?[0x244563,0x2e5375,0x2f5377,0x284867,0x27435e,0x1c344e,0x334f6a]:[0x263d4d,0x314b59,0x345266,0x324856,0x1f3545]
   skin(x,y,l,h,t,gl[Math.floor(v*gl.length)],1)
   if(room&&v>.8){
    const s=mix(x,y,.17+rnd()*.55)
    skin(x,s,l+.07,h-.07,t+.024,v>.968?0xcbaf82:0x71808a,1)
   }
   const e=mix(x,y,room?.024:.041)
   skin(x,e,l,h,t+.05,room?0x172639:0x121e27)
   if(!room||j%2===0)skin(x,mix(x,e,.35),l,h,t+.07,metal)
  }
 }
 // Three storeys of stepped podium. The curved white ribbons rise around a
 // recessed lobby and become a horizontal band on the outer return.
 const ref=d=>13.556+(d+299.653)*.04525
 const north=[[36.865,-324.862],[21.776,-324.139],[18.41,-319.4],[16.03,-313],[14.15,-306],[13.556,-299.653]]
 const south=[[17.987,-201.74],[18.45,-194.6],[19.42,-187.1],[20.837,-178.26],[30.037,-178.978],[31.15,-159.047],[39.307,-159.095],[42.886,-189.885],[36.865,-324.862]]
 const loop=[...north,...south.slice(0,-1)]
 flat(loop,14.24,0x899192);flat(loop,4.7,0x6e6556)
 sides(south.slice(3),-.45,14.24,0xc4baaa)
 // Continue the ribbon over the short, street-visible north return.
 const left=north[0],right=north[1]
 for(let j=0;j<9;j++){
  const a=mix(left,right,j/9),b=mix(left,right,(j+1)/9)
  wall(a,b,-.4,14.26,j%3===0?0x2a4050:0x344b57,1)
  wall(a,mix(a,b,.047),.05,14.28,ink)
  for(const [h,y,k] of [[-.37,.38,0x716655],[4.64,5.16,pale],[7.29,7.4,0x1d3545],[7.95,9.05,pale],[11.12,14.33,white]]){
   const u=[a[0],a[1]-.21],v=[b[0],b[1]-.21]
   wall(u,v,h,y,k);quad([...u,h],[...v,h],[...b,h],[...a,h],0x78776a)
   quad([...u,y],[...v,y],[...b,y],[...a,y],k)
  }
 }
 const face=[...north.slice(1)]
 for(let i=1;i<=43;i++){const d=-299.653+i*97.913/43;face.push([ref(d),d])}
 face.push(...south.slice(1,4))
 function wave(d){
  const w=(d+271)/8
  return 1.7*Math.tanh(w)+.22*Math.sin((d+263)/9)
 }
 for(let i=1;i<face.length;i++){
  const a=face[i-1],b=face[i],d=(a[1]+b[1])/2
  const A=wave(a[1]),B=wave(b[1]),portal=d>-247&&d<-223
  const inset=portal?1.42:.26
  const p=[a[0]+inset,a[1]],q=[b[0]+inset,b[1]]
  panes(p,q,.06,4.82,1.52,.02)
  skin(p,q,.03,.45,.09,ink);skin(p,q,3.65,3.75,.14,metal)
  if(i%3===0&&!portal){
   const r=a[0]+.04
   sp(r,r+.64,a[1]-.34,a[1]+.34,0,4.75,0xcbb997)
   sp(r-.012,r+.67,a[1]-.36,a[1]+.36,.02,.32,0x716655)
   if(i%3===0)skin([r,a[1]-.11],[r,a[1]+.11],2.08,2.84,.03,0xffdf98,2)
  }
  panes(a,b,4.73,14.28,1.67,.025)
  const band=(h1,h2,w1,w2,t,k)=>{
   const u=[a[0]-t,a[1]],v=[b[0]-t,b[1]]
   quad([...u,h1],[...u,h1+w1],[...v,h2+w2],[...v,h2],k)
   quad([...a,h1],[...u,h1],[...v,h2],[...b,h2],0x8b897f)
   quad([...a,h1+w1],[...u,h1+w1],[...v,h2+w2],[...b,h2+w2],white)
  }
  if(!portal){
   band(4.64,4.64,1+.31*A,1+.31*B,.27,pale)
   band(9.25+.76*A,9.25+.76*B,1.11,1.11,.29,0xd9d6cd)
   band(12.08+.54*A,12.08+.54*B,2.23-.54*A,2.23-.54*B,.32,white)
   if(d>-222){
    for(let n=0;n<7;n++)skin(mix(a,b,n/7),mix(a,b,(n+.26)/7),6,10.65,.21,gold)
   }
  }else{
   for(const y of [6.85,9.05,11.15,13.99])skin(a,b,y,y+.122,.12,metal)
  }
  if(d<-306||d>-190)skin(a,b,7.3,7.39,.08,0x1d3545)
  skin(a,b,14.26,14.4,.35,pale)
 }
 // Continue the lobby around the south setback into the lower link.
 for(const [a,b] of [[south[3],south[4]],[south[4],south[5]]]){
  const f=a===south[3]?[0,.12]:[-.18,0]
  const p=[a[0]+f[0],a[1]+f[1]],q=[b[0]+f[0],b[1]+f[1]]
  panes(p,q,.24,13.3,1.65,.05)
  for(const [y,h,k]of [[4.52,.77,pale],[9.88,.57,white],[12.44,1.86,pale]])skin(p,q,y,y+h,.17,k)
 }
 for(const d of [-243.22,-240.88,-235.41,-229.32,-227.02]){
  const r=ref(d)+.29
  sp(r,r+.44,d-.21,d+.21,.08,4.68,0xc6b89a)
  skin([r,d-.055],[r,d+.055],.67,3.34,.017,0xfbd4a3,2)
 }
 // Entrance vestibule, revolving doors, floating deep porte-cochere.
 for(const d of [-238,-232.7]){
  const r=ref(d)+1.18
  for(let j=0;j<10;j++){
   const angle=Math.PI*(j/10-.5),b=angle+Math.PI/10
   const arc=t=>[r-1.34*Math.cos(t),d+1.34*Math.sin(t)]
   wall(arc(angle),arc(b),.14,3.47,0x567684,1)
   wall(arc(angle),arc(angle+.034),.1,3.54,0xdac8ae)
   wall(arc(angle),arc(b),3.47,3.73,0xb6a991)
  }
 }
 sp(9.1,17.64,-244.8,-225.7,4.17,4.55,0x3e4b52,0xa9b2b6)
 for(const d of [-244.62,-225.87])sp(9.27,9.74,d-.23,d+.23,.04,4.28,0xb3a37f)
 skin([9.1,-244.8],[9.1,-225.7],4.25,4.31,.013,0xffdc9a,2)
 for(let a=0;a<15;a++)sp(9.1,16.2,-244.72+a*1.31,-244.65+a*1.31,4.07,4.17,gold)
 for(const d of [-246,-223])sp(12.4,13.45,d-.36,d+.36,.04,2.4,0x48413d)
 // Six guest levels above the podium. Splayed facets at the central opening.
 const outline=[[16.08,-310.8],[16.52,-289],[16.31,-264.4],[16.75,-244.4],[17.62,-226.6],[18.25,-221],[19.39,-205],[19.92,-200],[21.62,-181.08]]
 const tail=[[39.86,-182.62],[34.48,-311.54]]
 const ring=[...outline,...tail]
 sides([outline.at(-1),...tail,outline[0]],14.13,36.19,0xb2aca3)
 flat(ring,36.18,0x888f91)
 for(let i=1;i<outline.length;i++){
  const a=outline[i-1],b=outline[i],bal=i===6
  for(let j=0;j<6;j++){
   const y=14.31+3.33*j,L=y+3.33
   if(bal&&j<4){
    const p=[a[0]+2.7,a[1]],q=[b[0]+2.7,b[1]]
    panes(p,q,y,L,1.39,.02,true)
    wall(p,a,y,L,0x70695f);wall(q,b,y,L,0x70695f)
    const t=[a[0]-1,a[1]],v=[b[0]-1,b[1]]
    const floor=[mix(outline[4],a,.33),t,v,mix(b,outline[7],.51),q,p]
    solid(floor,y,y+.43,white,0x938a80);flat(floor,y,0xd6c6a8)
    wall(t,v,y+.44,y+1.17,0x4d6a74,1)
    wall(t,v,y+1.17,y+1.24,0xb3b7ae)
    wall(t,v,y+.13,y+.22,0xffe3b5,2)
    for(let l=0;l<13;l++)wall(mix(t,v,l/13),mix(t,v,(l+.055)/13),y+.4,y+1.19,metal)
   }else{
    panes(a,b,y,L,1.77,.018,true)
    skin(a,b,y,y+.62,.098,0xbac3c9)
    skin(a,b,L-.115,L,.102,0x1f3042)
    if(j===5||i===2||i===8)skin(a,b,y+1.55,y+1.61,.123,ink)
   }
  }
  panes(a,b,34.28,36.14,1.7,.05,true)
  skin(a,b,36.07,36.29,.16,0x49535c)
 }
 // Stone northern end, sloping open white crown and exposed cross beams.
 for(const [a,b] of [[outline[0],tail[1]],[outline.at(-1),tail[0]]]){
  for(let n=0;n<12;n++)wall(mix([a[0],a[1]-.026],[b[0],b[1]-.026],n/12),mix([a[0],a[1]-.026],[b[0],b[1]-.026],(n+.98)/12),14.3,36.12,n%2?0xbab5ac:0xc6c0b4)
  for(let j=0;j<7;j++)wall([a[0],a[1]-.08],[b[0],b[1]-.08],14.42+j*3.32,14.56+j*3.32,0x81827e)
 }
 wall([26,-311.59],[31.5,-311.74],14.31,36.23,0x314e66,1)
 for(const r of [26.3,31.4]){
  const a=[r,-312.1,14.21],b=[r,-317.07,37.5]
  const shift=(p,x,d)=>[p[0]+x,p[1]+d,p[2]]
  const foot=[[0,0],[.55,0],[.55,.64],[0,.64]]
  for(let i=0;i<4;i++){
   const p=foot[i],q=foot[(i+1)%4]
   quad(shift(a,...p),shift(a,...q),shift(b,...q),shift(b,...p),white)
  }
  for(let i=0;i<7;i++){
   const y=17.21+i*3.32,d=-312.78-i*.71
   sp(r,r+.52,d,-309.2,y,y+.42,white)
   if(r<30)sp(26.4,31.9,d,d+.42,y,y+.42,white)
  }
 }
 for(let i=0;i<6;i++){
  const d=-299+i*20
  sp(26,31,d,d+11,36.16,37.73,0x858889,0xb1b5b3)
  for(let n=0;n<8;n++)sp(26.3,30.7,d+n*1.32+.5,d+n*1.32+1,37.72,37.84,0x444f55)
 }
 // The adjacent retail wing follows its separate, asymmetric outline.
 level=wingY
 const base=[[31.15,-159.047],[31.016,-138.579],[27.729,-139.777],[20.691,-91.994],[16.946,-66.432],[19.918,-66.318],[20.747,-56.929],[77.835,-56.235],[76.125,-131.063],[40.747,-131.535],[39.307,-159.095]]
 flat(base,25.4,0x93948e)
 sides([...base.slice(6),base[0]],-.68,25.4,0xbcbcbc)
 for(let i=1;i<=6;i++){
  const a=base[i-1],b=base[i]
  const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.39)
  panes(a,b,.07,10.43,1.52,.135)
  for(const h of [1.16,3.54,5.27,7.74,9.98])skin(a,b,h,h+.102,.214,0x5b6567)
  skin(a,b,-.47,.36,.21,0x5f5e59)
  skin(a,b,4.85,5.22,.32,0x53555a)
  skin(a,b,10.14,15.25,.54,0xcdbda5)
  skin(a,b,15.21,25.53,.63,0x959da6)
  skin(a,b,14.97,15.23,.73,0x584e41)
  skin(a,b,10.19,10.36,.6,0xfdd099,2)
  for(let j=0;j<n;j++){
   const x=mix(a,b,j/n),y=mix(a,b,(j+.31)/n)
   skin(x,y,15.31,25.49,.825,j%5?0xdbdfe2:0xf2f1ef)
   if(j%5===0)skin(x,mix(a,b,(j+.086)/n),10.32,14.96,.552,0x948570)
  }
  for(const h of [11.52,12.63,13.74])skin(a,b,h,h+.031,.567,0x958876)
  skin(a,b,25.43,25.68,.84,0xe7e9e7)
  if(i===3||i===4){
   const c=i===3?.58:.33,R=mix(a,b,c),r=R[0],d=R[1]
   sp(r-2.95,r+1.45,d-4.77,d+4.77,4.48,4.81,0x65696a,0xb2b8b8)
   for(let k=-2;k<=2;k++){
    const z=d+k*1.61
    sp(r-.91,r+.84,z-.77,z+.77,.15,3.8,k===0?0x18232d:0x3c575f)
    sp(r-.96,r-.91,z+.67,z+.77,.2,3.81,0xd4c8ba)
    sp(r-1,r-.91,z+.47,z+.51,1.05,1.69,0xd7d2cf)
   }
  }
 }
 for(let j=0;j<4;j++)sp(50,64,-121+j*13,-116+j*13,25.39,26.95,0x797f84,0xb0b7b8)
 // Separate public walk, forecourt and lobby paving, all in grade-relative space.
 level=null
 const tile=(r0,r1,d0,d1,h,col)=>quad([r0,d0,h],[r1,d0,h],[r1,d1,h],[r0,d1,h],col)
 for(let j=0;j<168;j++){
  const d=-325+j,rEnd=d<-180?Math.max(14,ref(d)+.44):30.15
  const rStart=1.88-4.36*Math.max(0,1-Math.abs(d+278)/65)
  const at=d<-261?6.5+(d+261)*.021:6.5
  tile(rStart,rEnd,d,d+1,.052,0x83817c)
  const x0=at-.9,x1=at+.9
  for(const [lo,hi] of [[rStart,x0],[x1,rEnd]]){
   const n=Math.ceil((hi-lo)/1.52),delta=(hi-lo)/n
   for(let i=0;i<n;i++){
    const col=[0xbbb7b1,0xb3b0aa,0xb1b0ad,0xaaa8a3,0xbab8b2][Math.floor(rnd()*5)]
    tile(lo+i*delta+.013,lo+(i+1)*delta-.012,d+.013,d+.987,.071,col)
   }
  }
  tile(x0,x1,d,d+1,.073,0xa56258)
  for(const x of [x0,x1])tile(x-.05,x+.05,d,d+1,.084,0xdfd4c5)
 }
 // Seat-wall planters stay outside the continuous walk and the doors.
 for(const [r,d,L] of [[10,-283,12],[11,-258,7],[12,-196,8],[14,-171,10],[17,-135,7],[16,-117,11],[13,-94,6]]){
  sp(r,r+1.48,d-L/2,d+L/2,.07,.44,0x8c887d,0xd0cabd)
   bed80(r,r+1.48,d-L/2,d+L/2,-7960000+d)
  for(let j=0;j<L;j++){
   const a=d-L/2+j
   sp(r+.16,r+1.33,a+.015,a+.98,.45,.88+rnd()*.21,0x384e39,0x607546)
   for(let k=0;k<4;k++){
    const x=r+.11+rnd()*.87,h=.93+rnd()*.21
    sp(x,x+.37,a+k*.23,a+k*.23+.35,.76,h,0x4d623b,0x6e884a)
   }
  }
 }
 for(let i=0;i<3;i++){
  const q=batches[i],geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(q.p,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(q.c,3))
  geo.setAttribute('anchorRel55',new T.Float32BufferAttribute(q.a,2))
  geo.computeVertexNormals();geo.computeBoundingSphere()
  const opts={vertexColors:true,side:T.DoubleSide}
  const mat=i===2?new T.MeshBasicMaterial(opts):new T.MeshStandardMaterial({...opts,roughness:i?.29:.79,metalness:i?.27:.05})
  if(i===1){
   // Angle-dependent sky and stylised opposite massing, no environment images.
   mat.onBeforeCompile=s=>{
    s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',[
     'vec3 skyRay78 = inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);',
     'float angle78=abs(dot(normalize(vViewPosition),normal));',
     'float az78=atan(skyRay78.x,skyRay78.z);',
     'float band78=floor(az78*11.0);',
     'float tower78=fract(sin(band78*81.1)*1478.3);',
     'float horizon78=smoothstep(tower78*.31-.09,tower78*.31-.081,skyRay78.y);',
     'vec3 sky78=mix(vec3(.27,.41,.56),vec3(.044,.123,.24),smoothstep(.01,.62,skyRay78.y));',
     'outgoingLight=outgoingLight*.84+(.21+.34*pow(1.-angle78,3.0))*mix(vec3(.037,.051,.062)*(.5+.55*tower78),sky78,horizon78);',
     '#include <opaque_fragment>'
    ].join('\n'))
   }
   mat.customProgramCacheKey=()=>'blue-glass-78'
  }
  const obj=new T.Mesh(geo,mat)
  obj.name=['석재와 금속','복층유리','간접조명'][i]
  obj.castShadow=i===0;obj.receiveShadow=i!==2;wing.add(obj)
 }
 root.add(wing)
})()

// The exhibition centre uses the actual nine-sided game footprint, not the neighbouring mall.
;(()=>{
 const g=new T.Group()
 g.name='수원 전시장'
 const ring=D.buildings[19758][0].slice(0,-1).map(([x,z])=>[(x-o.x)*X+(z-o.z)*Z,(x-o.x)*Z-(z-o.z)*X])
 const a=ring[1],b=ring[0],W=Math.hypot(b[0]-a[0],b[1]-a[1])
 if(ring.length!==9||Math.abs(W-122.66)>.4)return
 const dx=(b[0]-a[0])/W,dz=(b[1]-a[1])/W
 const rd=(u,v)=>[a[0]+dx*u+dz*v,a[1]+dz*u-dx*v]
 const grade=Relief55.y(...project(...rd(W*.5,45)))
 const U=ring.map(([x,z])=>[(x-a[0])*dx+(z-a[1])*dz,(x-a[0])*dz-(z-a[1])*dx])
 const mats=[0,1].map(()=>({p:[],col:[],anchor:[]})),cache=new Map()
 const ivory=0xe2ded3,edge=0x71787b,grey=0xa09e97,rust=0x71392c,bronze=0xeaa137,dark=0x202e33
 let grounded=false
 function tri(A,B,C,c,m=0){
  if(!cache.has(c))cache.set(c,new T.Color(c))
  const buf=mats[m],t=cache.get(c)
  for(const [x,z,y] of [A,B,C]){
   const [r,d]=rd(x,z)
   buf.p.push(r,y,-d);buf.col.push(t.r,t.g,t.b);buf.anchor.push(grounded?0:grade,grounded?0:5.8)
  }
 }
 function plane(a,b,c,d,k,m){tri(a,b,c,k,m);tri(a,c,d,k,m)}
 function wall(a,b,l,h,k,m){plane([...a,l],[...a,h],[...b,h],[...b,l],k,m)}
 function cover(p,h,k){
  for(const [a,b,c]of T.ShapeUtils.triangulateShape(p.map(x=>new T.Vector2(...x)),[]))tri([...p[a],h],[...p[b],h],[...p[c],h],k)
 }
 function block(x,w,y,d,l,h,c,t=c){
  const p=[[x,y],[x+w,y],[x+w,y+d],[x,y+d]]
  for(let j=0;j<4;j++)wall(p[j],p[(j+1)%4],l,h,c)
  plane([x,y,h],[x+w,y,h],[x+w,y+d,h],[x,y+d,h],t)
  if(l>2)plane([x,y,l],[x+w,y,l],[x+w,y+d,l],[x,y+d,l],c)
 }
 const front=(x,w,y,l,h,c,m)=>wall([x,y],[x+w,y],l,h,c,m)
 const H=18.62
 cover(U,H-.44,0xb3b6b2)
 for(let i=0;i<U.length;i++){
  const a=U[i],b=U[(i+1)%U.length]
  const l=Math.hypot(b[0]-a[0],b[1]-a[1]),tx=(b[0]-a[0])/l,tz=(b[1]-a[1])/l
  const p=(s,t)=>[a[0]+s*tx-tz*t,a[1]+s*tz+tx*t]
  const face=(x,w,q,lo,hi,col,m=0)=>wall(p(x,q),p(x+w,q),lo,hi,col,m)
  if(i>0){
   const side=i===1||i===8,span=side?16:0,opening=i===1?0:l-span
   face(0,l,0,-.52,H,i===5?0xa7a5a1:0xc6c3bd)
   const n=Math.ceil(l/1.02)
   for(let j=0;j<n;j++){
    const x=j*l/n
    if(side&&(i===1?x<16:x>l-16))continue
    face(x,l/n-.028,.048,.64,H-1.1,j%7===2?0xbbb9b4:0xcac8c3)
    face(x,.057,.063,.64,H-1.1,0x93938d)
    if(j%8===0){
     const u=p(x,.06),v=p(x,.21)
     wall(u,v,.5,H-.63,edge);wall(v,p(x+.16,.21),.5,H-.63,0xbabbb7)
    }
   }
   face(0,l,.076,-.36,.62,0x828581)
   if(side){
    face(opening,span,.085,7.33,H-2.44,rust)
    face(opening,span,.11,0,7.35,0x304955,1)
    const offset=i===1?0:l-6.35
    face(offset,6.35,.15,7.26,H,ivory)
    for(let z=8.1;z<18.5;z+=.96)face(offset,6.35,.164,z,z+.033,grey)
    for(let j=0;j<12;j++)face(opening+j*span/12,.079,.145,.08,7.35,dark)
    for(const z of [3.1,5.2,7.24])face(opening,span,.173,z,z+.118,dark)
    const u=i===1?6.9:l-6.9
    face(u-2.7,5.4,.19,.18,3.19,0x557076,1)
    for(let j=-2;j<=2;j++)face(u+j*1.32,.095,.195,.17,3.33,edge)
    const P=[p(u-3.27,.2),p(u+3.27,.2),p(u+3.27,1.85),p(u-3.27,1.85)]
    cover(P,3.45,edge);cover(P,3.23,dark)
    for(let j=0;j<4;j++)wall(P[j],P[(j+1)%4],3.23,3.45,dark)
    face(opening,span,.092,H-2.5,H-.39,ivory)
   }
   if(i===5){
    for(const at of [17.8,49.1]){
     face(at-3.6,7.2,.27,.1,6.1,dark)
     face(at-3.19,6.38,.29,.1,5.62,0x6a7476)
     for(let j=0;j<20;j++)face(at-3.18,6.36,.32,.16+j*.27,.193+j*.27,0x444c50)
     for(const x of [-3.71,3.46])face(at+x,.21,.34,.1,1.52,0xf7b03f)
     face(at-3.8,7.6,.35,6.11,6.26,edge)
    }
   }
  }
  const rim=(s,t)=>[...p(s,t),H]
  plane(rim(0,.12),rim(l,.12),rim(l,-.35),rim(0,-.35),0xcfcec9)
  face(0,l,.12,H-.23,H,edge)
  face(0,l,-.35,H-.49,H,0x757977)
 }
 const width=W/68
 for(let j=0;j<68;j++){
  const x=j*width
  const glass=[0x3f5961,0x36535e,0x567176,0x3f5255,0x343f44][(j*7+j%3)%5]
  front(x,width,.03,-.28,7.48,glass,1)
  front(x,width,-.01,3.38,5.83,j%5===0?0x96b1ac:0xb3cbc1,1)
  block(x,.074,-.075,.16,.01,7.5,dark)
 }
 for(const h of [.02,3.27,5.79,7.44])block(0,W,-.1,.24,h,h+.113,dark)
 block(0,W,-.08,.94,7.52,H-.23,0x918e84)
 for(let k=0;k<11;k++)for(let j=0;j<22;j++)front(j*W/22,W/22-.029,-.11,7.53+k*.988,8.493+k*.988,(j+k*2)%7?ivory:0xdad7cc)
 const c=W*.5
 block(c-12.62,25.24,-.35,.22,7.34,14.45,0x643e28)
 for(let j=0;j<46;j++){
  const x=c-12.42+j*.552
  block(x,.14,-.69,.52,7.39,14.43,bronze)
  block(x,.132,-.61,.21,3.34,7.39,0xd3d1bd)
 }
 for(const x of [43,79.6]){
  block(x-5.54,11.08,-1.74,1.87,3.12,3.42,dark,0x858f90)
  front(x-5.54,11.08,-1.752,3.22,3.26,0xf5cf91)
  for(let j=0;j<6;j++){
   const px=x-4.45+j*1.48
   front(px,1.49,-.23,.12,3.12,j%2?0x446770:0x385158,1)
   block(px,.074,-.29,.12,.09,3.12,0xb3b7b2)
   block(px+1.22,.046,-.34,.12,.8,1.63,0xb5b8b5)
   front(px,1.45,-.31,1.26,1.36,0xe2d9bc)
  }
  block(x-5.18,10.36,-1.66,1.93,.03,.16,grey)
 }

 function sign(u,v,y,w,h,draw){
  const cv=document.createElement('canvas');cv.width=1024;cv.height=384
  draw(cv.getContext('2d'))
  const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
  const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,side:T.DoubleSide,alphaTest:.3}))
  const [r,d]=rd(u,v)
  mesh.position.set(r,y,-d);mesh.rotation.y=Math.atan2(-dz,-dx)
  const attr=[]
  for(let j=0;j<4;j++)attr.push(grade,5.8)
  mesh.geometry.setAttribute('anchorRel55',new T.Float32BufferAttribute(attr,2))
  g.add(mesh)
 }
 sign(c,-.34,16.34,23.2,3.01,ctx=>{
  ctx.font='900 290px Malgun Gothic';ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.fillStyle='#c24a28';ctx.fillText('수원',211,192,379);ctx.fillStyle='#2b3337';ctx.fillText('전시장',711,192,574)
 })
 sign(18,-.36,12.72,26.8,8.42,ctx=>{
  const cols=['#a44132','#277574','#edbc4d','#283953']
  for(let i=0;i<4;i++){
   const x=256*i
   ctx.save();ctx.beginPath();ctx.rect(x,0,256,384);ctx.clip()
   ctx.fillStyle=cols[i];ctx.fillRect(x,0,256,384)
   ctx.fillStyle='#fffef0';ctx.font='800 54px Arial';ctx.fillText(['FORM','TYPE','LINE','TINT'][i],x+18,74)
   ctx.font='18px Arial';ctx.fillText('DESIGN   /   0'+(i+1),x+20,109)
   for(let j=0;j<8;j++){
    ctx.beginPath();ctx.arc(x+147,310,134-j*14,Math.PI*.22*i,Math.PI*(1.67+.22*i))
    ctx.lineWidth=9;ctx.strokeStyle=j%2?'#fffdee':cols[(i+1)%4];ctx.stroke()
   }
   ctx.restore()
  }
 })
 for(let n=0;n<96;n++){
  const x=1.45+n*1.247,v=Math.min(87,58.9+x)
  block(x,.155,1.1,v-1.1,H-.46,H-.32,0xc7c9c8)
 }
 for(const x of [18,40,62,84,106]){
  block(x,5,6,3.5,18.13,19.45,0x808a8a,0xafb4b6)
  for(let j=0;j<7;j++)block(x+.29+j*.66,.29,6.24,3,19.44,19.51,0x667174)
 }
 grounded=true
 for(let i=0;i<61;i++){
  const w=W/61
  for(let j=0;j<4;j++){
   const x=i*w,z=-2.2*j-.03
   plane([x,z,.048],[x+w,z,.048],[x+w,z-2.2,.048],[x,z-2.2,.048],(i+j)%7?0xb9b7ae:0xaaa9a0)
  }
 }
 for(let i=0;i<2;i++){
  const m=mats[i],geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(m.p,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(m.col,3))
  geo.setAttribute('anchorRel55',new T.Float32BufferAttribute(m.anchor,2))
  geo.computeVertexNormals();geo.computeBoundingSphere()
  const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:i?.27:.76,metalness:i?.19:.04})
  const mesh=new T.Mesh(geo,mat)
  mesh.castShadow=i===0;mesh.receiveShadow=true;g.add(mesh)
 }
 // Retire the older streamed exhibition facade without removing its destination or collider.
 const old=details35.find(q=>q.key==='expo'&&q.ids.length===1&&q.ids[0]===19758)
 if(old){
  for(const key of old.tiles||[]){
   const list=lookup35.get(key)
   if(list?.includes(old))lookup35.set(key,list.filter(q=>q!==old))
   dirty35.add(key)
  }
  if(active35.delete(old.key)&&ready35.has(old.key))scene.remove(ready35.get(old.key))
  visible35.delete(19758)
 }
 root.add(g)
})()

// © OpenStreetMap contributors, ODbL 1.0. 837534253/255/256 and 476860666.
// Original construction. Upper dimensions, finishes and individual stalls are approximations.
;(()=>{
 const group=new T.Group()
 group.name='세화로 134 · 상업동과 남측 주차장'
 root.add(group)
 const batches=Array.from({length:4},()=>({p:[],c:[],a:[]})),colors=new Map(),parked=[],spaces=[]
 let state=10978
 const rnd=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
 const cream=0xe5ded0,white=0xeeeae1,metal=0x959ea1,ink=0x292d2c,slate=0x596165,al=0xbfbebe,bronze=0x977552,pale=0xc3ab89
 const anchor=Relief55.y(...project(252.3,54.2))
 let level=anchor
 function tri(a,b,c,k,m=0){
  if(!colors.has(k))colors.set(k,new T.Color(k))
  const v=colors.get(k),o=batches[m]
  for(const [r,d,h]of [a,b,c]){
   o.p.push(r,h,-d);o.c.push(v.r,v.g,v.b);o.a.push(level??0,level===null?0:6.75)
  }
 }
 const quad=(a,b,c,d,k,m)=>{tri(a,b,c,k,m);tri(a,c,d,k,m)}
 const pane=(a,b,l,h,k,m)=>quad([...a,l],[...b,l],[...b,h],[...a,h],k,m)
 function top(p,h,k,m=0){
  for(const [a,b,c]of T.ShapeUtils.triangulateShape(p.map(v=>new T.Vector2(...v)),[]))tri([...p[a],h],[...p[b],h],[...p[c],h],k,m)
 }
 function solid(p,l,h,k,roof=k,m=0){
  for(let j=0;j<p.length;j++)pane(p[j],p[(j+1)%p.length],l,h,k,m)
  top(p,h,roof,m)
 }
 const block=(r,d,w,D,l,h,k,roof=k,m)=>solid([[r,d],[r+w,d],[r+w,d+D],[r,d+D]],l,h,k,roof,m)
 function axis(a,b){
  const dr=b[0]-a[0],dd=b[1]-a[1],L=Math.hypot(dr,dd),ur=dr/L,ud=dd/L
  const p=(s,t=0)=>[a[0]+s*ur+t*ud,a[1]+s*ud-t*ur]
  const face=(x,y,l,h,t,col,m)=>pane(p(x,t),p(y,t),l,h,col,m)
  const box=(x,y,l,h,t,w,k,roof=k,m)=>solid([p(x,t),p(y,t),p(y,t+w),p(x,t+w)],l,h,k,roof,m)
  return {p,L,box,face}
 }
 const mall=[[234.8,89],[236.8,77.5],[249.7,58.1],[252.3,54.2],[254.9,50.3],[257.2,46.8],[262.6,39.9],[271.3,37.1],[277.1,35.7],[285.4,33.6],[379.6,33.1],[420.6,35.7],[437.1,39.3],[456.1,44.4],[471.8,52.7],[473.1,77.4],[473.9,90.9],[466.5,91.5],[466.7,149.3],[397,150.4],[358.9,151.2],[357.2,101.5],[331.7,102.4],[331.6,84.5],[329.2,82],[316.1,77.3],[277.7,65.8],[268.9,64.7],[263.9,65.1],[257.7,67.3],[252.7,69.5],[245.3,75.6],[239.9,80.7]]
 const store=[[358.9,151.2],[237,151.56],mall[0],...mall.slice(21).reverse()]
 const annex=[[471.8,52.7],[550.4,93.2],[551.9,145.2],...mall.slice(15,19).reverse()]
 const H=32.6,H2=47.6,H3=25.8
 for(const [poly,h]of [[mall,H],[store,H2],[annex,H3]]){
  solid(poly,-.22,h,ink,0x828483)
  for(let j=0;j<poly.length;j++){
   const {L,box}=axis(poly[j],poly[(j+1)%poly.length])
   box(0,L,h-.05,h+.64,-.15,.23,metal,white)
  }
 }
 function glazing(o,x,y,l,h,depth,step=1.63,bright=false){
  const {face,box}=o,n=Math.max(1,Math.round((y-x)/step)),u=(y-x)/n
  const pal=bright?[0x477683,0x466e7e,0x507e88,0x628d91]:[0x34464a,0x283738,0x445453,0x2e4447]
  for(let i=0;i<n;i++){
   const X=x+i*u
   face(X,X+u,l,h,depth,pal[Math.floor(rnd()*pal.length)],1)
   if(i%6===2||i%6===3){
    face(X+.13,X+u-.18,l+.16,l+2.74,depth+.018,0x304044,1)
    face(X+.21,X+.25,l+.49,l+1.27,depth+.049,al)
    face(X+.08,X+u-.08,l+.96,l+.992,depth+.028,pale)
   }
   face(X,X+.064,l,h,depth+.04,ink)
   face(X+.052,X+.07,l,h,depth+.065,al)
  }
  for(const y1 of [l+.05,h-.12,l+(h-l)*.64])box(x,y,y1,y1+.072,depth+.051,.055,slate,metal)
 }
 function fold(o,x,y,l,h,count,base,peak,gold=false){
  const {p}=o,step=(y-x)/count
  for(let j=0;j<count;j++){
   const a=p(x+j*step,base),b=p(x+(j+.35)*step,peak),c=p(x+(j+1)*step,base)
   pane(a,b,l,h,gold?bronze:0xa4a6a4)
   pane(b,c,l,h,gold?0xc1a279:0xe5e6e3)
   tri([...a,l],[...b,l],[...c,l],metal);tri([...a,h],[...b,h],[...c,h],white)
  }
 }
 function diamond(o,x,y,l,h){
  const {p,face}=o,n=Math.max(2,Math.round((y-x)/3.94)),R=Math.max(2,Math.round((h-l)/3.82)),u=(y-x)/n,v=(h-l)/R
  face(x,y,l,h,.019,0xa29885)
  for(let j=0;j<n;j++)for(let i=0;i<R;i++){
   const a=x+u*j,b=l+v*i
   const mid=[...p(a+u/2,.198),b+v/2],ul=[...p(a+.023,.085),b+v-.023],ur=[...p(a+u-.023,.085),b+v-.023],ll=[...p(a+.023,.085),b+.023],lr=[...p(a+u-.023,.085),b+.023]
   const high=(i+j)%2===0
   tri(ul,ur,mid,high?0xe0dcd0:0xd6c8b2);tri(ll,lr,mid,high?0xbab9b0:0xb6ac9d)
   tri(ul,ll,mid,high?0xcac9c1:0xccc3b6);tri(ur,lr,mid,high?0xddd9d1:0xe3ddd1)
  }
 }

 // Upper doorway coincides with 837534264.
 const entry=axis([236.8,77.5],[257.2,46.8]),P=axis([252.3,54.2],[254.9,50.3])
 glazing(entry,0,entry.L,.02,6.84,.34,1.69)
 for(const i of [0,5,6,7]){
  const a=axis(mall[i],mall[i+1])
  glazing(a,0,a.L,.015,7.65,.15)
  diamond(a,0,a.L,7.65,H)
 }
 const {box:front,face:F}=P
 glazing(P,-10.6,10.6,7.39,13.14,.153,1.32,true)
 for(let k=-4;k<4;k++){
  front(k*1.31+.05,(k+1)*1.31-.045,7.44,10.38,.24,.023,0x354b53,undefined,1)
  F(k*1.31+.5,k*1.31+.56,8.21,9.36,.29,metal)
  F(k*1.31+.09,(k+1)*1.31-.106,8.39,8.46,.284,cream)
 }
 front(-12,12,7.21,7.4,-.15,.85,metal,0xcec9bd)
 front(-12,12,13.02,13.56,-.1,1.23,ink,metal)
 F(-10.6,10.6,12.925,13,.62,0xffe1aa,2)
 for(const a of [-12.47,10.55]){
  front(a,a+1.92,7.3,13.6,-.19,1.15,al,white)
  fold(P,a,a+1.92,7.35,13.53,6,.991,1.18)
 }
 fold(P,-12.47,12.47,13.55,21.86,82,.949,1.13)
 for(let i=0;i<22;i++)F(-12+i*1.13,-11.973+i*1.13,13.56,21.8,1.142,0xffebc7,2)
 diamond(entry,0,15.8,6.82,21.93);diamond(entry,0,entry.L,21.91,H);diamond(axis(mall[5],mall[6]),0,8.7,6.71,7.69)
 for(const n of [-11.58,11.58])front(n-.52,n+.52,.02,7.4,-.18,.93,0xd2c9b4)
 for(let i=8;i<14;i++){
  const o=axis(mall[i],mall[i+1]),{box,face,L}=o
  glazing(o,0,L,.1,6.1,.052,1.94);diamond(o,0,L,6.2,H-7.8);glazing(o,0,L,H-7.9,H-.21,.18,1.97,true)
  const n=Math.max(1,Math.round(L/7.8))
  for(let j=0;j<n;j++){
   const u=j*L/n
   box(u,u+.79,.01,6.28,.09,.23,pale);box(u+.08,u+.29,.02,6.27,.31,.11,bronze)
   if(i===9&&j%3===1){box(u,u+1.21,6.22,H-8,.24,.19,pale);face(u+.39,u+.91,6.3,H-8.2,.47,0x443b32,1)}
  }
  box(0,L,6.06,6.43,.12,.78,0xc6c2ba,white);box(0,L,H-8.08,H-7.83,.08,.35,slate)
 }
 for(let i=2;i<store.length;i++){
  const o=axis(store[i],store[(i+1)%store.length])
  diamond(o,0,o.L,H,H2);o.box(0,o.L,H2-.18,H2,.04,.27,metal,cream)
 }
 const east=axis(store[1],store[2])
 glazing(east,0,east.L,.035,5.79,.153);fold(east,0,east.L,5.8,H2-.18,84,.12,.37)
 for(let i=0;i<4;i++)east.box(0,east.L,5.78+i*10.32,6+i*10.32,.34,.23,cream)
 function slats(o,x,y,l,h,count){
  o.face(x,y,l,h,.31,ink)
  for(let n=0;n<count;n++)o.face(x,y,l+(h-l)*n/count,l+(h-l)*n/count+.091,.382,metal)
 }
 for(const o of [axis([466.7,149.3],[358.9,151.2]),axis([358.9,151.2],[237,151.56])]){
  const {box,L}=o,hi=o.L>115?H2:H
  glazing(o,0,L,.06,5.84,.09,1.62)
  for(let k=0;k<7;k++){
   const h=5.9+k*3.74
   box(0,L,h,h+1.61,.12,.44,k%2?0xd6ccb7:0xded7c5,cream)
   slats(o,0,L,h+1.64,h+3.74,6)
  }
  for(let s=0;s<L;s+=7.68)box(s,s+.53,.02,32.08,.23,.49,cream)
  box(0,L,31.99,32.56,.23,.63,white)
  if(hi===H2)diamond(o,0,L,32.42,hi)
  fold(o,0,12,5.86,hi,26,.68,.96,true);fold(o,L-11,L,5.86,hi,26,.68,.96,true)
  const e=L*.475
  box(e-14,e+14,5.18,5.83,.09,5.95,bronze,al)
  box(e-14,e+14,5.3,5.38,6.04,.014,0xffdab1,0xffdab1,2)
  for(let k=0;k<12;k++)box(e-9+k*1.55,e-8.87+k*1.55,.03,5.12,.07,.44,pale)
 }
 for(let j=0;j<3;j++){
  const o=axis(annex[j],annex[j+1]),{L,box}=o
  glazing(o,0,L,.04,5.93,.067);fold(o,0,L,5.98,H3-3.72,Math.round(L/.63),.06,.63)
  slats(o,0,L,H3-3.72,H3,12)
  for(const h of [5.85,13,H3-3.84,H3-.24])box(0,L,h,h+.18,.23,.49,metal,white)
  for(let k=0;k<=L-1;k+=8.3)box(k,k+.48,.05,5.97,.06,.47,0xcbbfa6)
 }
 for(let j=14;j<18;j++)pane(mall[j],mall[j+1],H3,H,metal)
 for(const [x,d,w,D,h]of [[290,41,77,9,H],[363,89,32,37,H],[282,106,39,19,H2],[245,94,14,32,H2],[490,103,46,11,H3]]){
  block(x,d,w,D,h,h+1.59,slate,metal)
  for(let i=1;i<w-3;i+=4.29)block(x+i,d+.6,3,D-1.35,h+1.59,h+1.91,0x889098,0xc1c9c9)
 }

 // Current game uses free low-curb access. Keep both curb breaks open.
 // The older second lot (476860663) was superseded. Exclude its entire footprint.
 level=null
 function plate(r,d,w,D,y,col){
  quad([r,d,y],[r+w,d,y],[r+w,d+D,y],[r,d+D,y],col,3)
 }
 function pave(p,q,w){
  const {L,p:f}=axis(p,q)
  const n=Math.ceil(L/2.5)
  for(let j=0;j<n;j++){
   const a=j*L/n,b=(j+1)*L/n
   quad([...f(a,-w),.045],[...f(b,-w),.045],[...f(b,w),.045],[...f(a,w),.045],0x56585a,3)
  }
 }
 const Lot=[[200.7,177.2],[320.5,173.8],[374.9,171.3],[375.7,176.4],[410.7,176.1]]
 for(let j=1;j<Lot.length;j++){
  const [r,d]=Lot[j-1],[r1,d1]=Lot[j],n=Math.ceil((r1-r)/3)
  const pos=(i,t)=>[r+(r1-r)*i/n,(d+(d1-d)*i/n)*(1-t)+(241.6+.0127*(r+(r1-r)*i/n-198.4))*t,.047]
  for(let i=0;i<n;i++)for(let k=0;k<24;k++)quad(pos(i,k/24),pos(i+1,k/24),pos(i+1,(k+1)/24),pos(i,(k+1)/24),0x585957,3)
 }
 const loop=[[410.6,169],[390.8,169.2],[370,162.5],[307.3,163.4],[299.3,163.8],[218.5,166.7]]
 for(let j=1;j<loop.length;j++)pave(loop[j-1],loop[j],3.8)
 for(const [x,z]of loop.slice(1,-1))plate(x-1.1,z-3.85,2.2,7.7,.044,0x56585a)
 pave([303.3,163.8],[303.6,179],6.1)
 for(let i=0;i<56;i++)plate(235+i*3.1,152.05,3.1,5.35,.057,i%2?0xb5b1a6:0xb1ada4)
 const types=[['cn7',4.71,1.825],['ig',4.93,1.865],['nx4',4.64,1.865],['sx2',4.35,1.825],['ax',3.595,1.595],['nq5',4.685,1.865],['ad',4.62,1.8],['k5',4.905,1.86]]
 const masks=[]
 for(const u of [212.9,229.2,245.9,262.5,278.8,330.8,346.1,362.2,378.5,394.8]){
  for(let i=0;i<16;i++){
   const v=189+2.62*i
   if(u>320&&v>196&&v<211)continue
   for(const sign of [-1,1]){
    const r=u+sign*2.61,d=v+1.31
    plate(r-2.55,v,5.1,.098,.081,0xe5e1d1)
    plate(u-.05,v,.1,2.65,.08,0xe7e1d2)
    if(i===15||u>320&&i===2)plate(r-2.55,v+2.62,5.1,.1,.082,0xe5e1d1)
    spaces.push([r,d])
    if((i+Math.round(u)+(sign>0?5:0))%9!==0)continue
    const [model,l,w]=types[Math.floor(rnd()*types.length)],id=-786000-parked.length,[x,z]=project(r,d)
    const vx=X*sign,vz=Z*sign
    parked.push({x,z,y:.04,w,l,model,color:rnd()<.6?0:1,id,role:'civilian',yaw:Math.atan2(vx,-vz),meters:0,mallPark78:true,r,d})
    const a=l/2,b=w/2
    const poly=[[r-a,d-b],[r+a,d-b],[r+a,d+b],[r-a,d+b],[r-a,d-b]].map(p=>project(...p))
    masks.push(boundary24([poly],[x-6,z-6,x+6,z+6]))
   }
  }
 }
 for(const [r,d,s]of [[307.6,184,1],[299.6,184,-1],[220.8,214,-1],[254.5,214,-1],[287,214,1],[338,219,-1],[370.2,219,-1],[402,219,1]]){
  plate(r-.115,d-1.63,.23,3.26,.08,cream)
  tri([r-.69,d+s*1.1,.08],[r+.69,d+s*1.1,.08],[r,d+s*2.4,.08],cream,3)
 }
 const [X0,Z0]=project(303,206)
 window.mallParking78={X:X0,Z:Z0,parked,spaces,group,blocked(a,b,h,t){
   if(Math.abs(a-X0)>136||Math.abs(b-Z0)>108||Math.abs(h)>.22)return false
   return masks.some(m=>m(a,b,h,t))
 }}
 for(const [i,q]of batches.entries()){
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(q.p,3));geo.setAttribute('color',new T.Float32BufferAttribute(q.c,3))
  geo.setAttribute('anchorRel55',new T.Float32BufferAttribute(q.a,2))
  geo.computeVertexNormals()
  const opts={side:T.DoubleSide,vertexColors:true}
  const mat=i===2?new T.MeshBasicMaterial(opts):new T.MeshStandardMaterial({...opts,roughness:i===1?.24:.73,metalness:i===1?.34:.09})
  if(i===1){
   mat.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',[
    'vec3 ray78=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);',
    'float front78=dot(normalize(vViewPosition),normal);',
    'float h78=fract(sin(floor(atan(ray78.z,ray78.x)*17.)*38.14)*7851.6);',
    'vec3 sky78=mix(vec3(.04,.052,.064),vec3(.31,.51,.62),smoothstep(h78*.29-.08,h78*.29-.065,ray78.y));',
    'outgoingLight=.82*outgoingLight+(.14+.46*pow(1.-abs(front78),3.))*sky78;',
    '#include <opaque_fragment>'].join('\n'))}
   mat.customProgramCacheKey=()=>'commercial-glass-78'
  }
  const m=new T.Mesh(geo,mat);m.receiveShadow=i!==2;m.castShadow=i===0;group.add(m)
 }
})()


// Sehwa-ro 116. Interpretation of the public south and west elevations.
// 476860663 formerly included this footprint. Do not duplicate that surface lot.
;(()=>{
 const {art,mat,shiny,emit,ice,dark,silver,warm,face,beam,box,panel,sheet,tube,slab,sign,paving,glass,obstacle,finish,anchor}=build78('세화로 116 · 예식장 및 부설 주차동',510,201)
 const gold=art(512,1024,c=>{
   for(let i=0;i<128;i++){
     c.fillStyle=['#d3ac63','#e0bb70','#e4c077','#ddac4c','#d5a450','#bc934a','#efd399','#e3b962'][(i*7+(i*i>>3))%8]
     c.fillRect(0,i*8,512,8);c.fillStyle='#7e551c85';c.fillRect(0,i*8+7,512,1)
     c.fillStyle='#ffffff50';c.fillRect(0,i*8,512,1)
   }
   for(let i=0;i<8;i++){c.fillStyle='#68482238';c.fillRect(0,i*128,512,2);c.fillRect((i*241)%500,i*128,2,128)}
 })
 const brick=art(512,512,c=>{
   c.fillStyle='#ba9882';c.fillRect(0,0,512,512)
   for(let y=0;y<20;y++)for(let i=-1;i<8;i++){
     c.fillStyle=['#954e37','#a05843','#ad6148','#984931','#92513d'][(i*23+y*12+40)%5]
     c.fillRect(i*64+(y%2)*32,25.6*y,61,23)
   }
 })
 const snow=0xf5f4e8,frame=0x43484b,cream=0xe4ceb1,bronze=0x9c6732
 const rect=(a,b,c,d,id)=>obstacle([[a,b],[c,b],[c,d],[a,d],[a,b]],id)
 const road=(a,b,c,d,Y,col)=>{
  for(let x=a;x<c;x+=3)for(let y=b;y<d;y+=3){
   const X=Math.min(c,x+3),D=Math.min(d,y+3)
   face([x,y,Y],[X,y,Y],[X,D,Y],[x,D,Y],col,mat,(X-x)/5,(D-y)/5,x/5,y/5)
  }
 }
 anchor(true)
 // Deep dark base under a double-height, louvred south bay.
 box(518,205.4,10,82,49.5,26,0x403d38)
 rect(477,180.65,559,230.15,-79000)
 for(const [a,b,h]of [[476.6,523.4,24],[529.4,559.7,21.8]]){
  const m=(a+b)*.5,w=b-a
  box(m,206,h*.5+2,w,54,h-4,cream)
  box(m,206,h+.61,w,54,1.22,snow)
  for(const d of [178.93,233.07]){
   sheet([b,d],[a,d],4.06,h,gold,w/10,1.25)
   box(m,d,4.08,w,.15,.18,bronze)
  }
  box(m,232.1,2.1,w,.18,4.3,0x182122)
  for(let x=a+.7;x<b;x+=5.6){
   box(x,232,1.96,.89,1.67,4.2,0x885641)
   sheet([x+.46,232.87],[x-.46,232.87],-.2,4.05,brick,1,2)
  }
  rect(a,230,b,232.8,-79001-Math.round(a))
 }
 // White stair tower with an inset shadow joint and stacked slit lights
 box(526.4,207,11,5.74,52,27,snow)
 for(let i=0;i<5;i++)box(526.55,233.05,3.5+4*i,2.9,.22,1.25,frame)
 box(499.8,233.3,9.27,37.5,.62,7.34,frame)
 sheet([518.21,233.65],[481.45,233.65],5.99,12.47,glass,6,.6)
 for(let i=0;i<32;i++){
   const x=481.78+i*1.16
   beam([x,233.68],[x+.35,234.21],5.84,12.57,.108,frame)
   box(x,234.05,8.38,.31,.16,.46,silver)
 }
 for(let h of [5.72,12.64])box(499.8,233.82,h,37.8,1.04,.23,frame)
 for(let j=0;j<15;j++)box(544,233.23,15+.14*j,24,.34,.095,dark)
 box(559.8,206,13.1,.1,54,17.4,cream)
 panel(559.91,206,13,54,17.61,gold,-1,5,1.5)
 panel(559.94,206,5.3,53.94,10.6,glass,-1,7,1)
 for(let j=0;j<28;j++)box(560.08,179.17+j*1.978,5.36,.33,.083,10.75,frame)
 for(let y of [3.64,6.72,10.69])box(560.1,206,y,.47,54,.23,frame)
 box(560,206,22.45,.63,54,1.42,snow)
 const letters=sign('예 식 장','W E D D I N G   H A L L',null,'#fff6e4')
 panel(560.13,201,15,15,3.5,letters,-1)
 box(561.5,200,4.08,5.75,19,.43,snow)
 for(let d of [192,208])tube(563.78,d,-3,4.2,.19,frame)
 for(let d of [192,208])rect(563.57,d-.2,564,d+.2,-79000-d)
 for(let i=0;i<4;i++){
  const a=532+i%2*8,b=540-i%2*8
  const y=i*3.55
  for(let j=0;j<21;j++)box(a+(b-a)*(j+.5)/21,234.35,y+(j+.5)*3.55/21,.418,1.83,.19,frame)
  for(let d of [233.53,235.24]){
   beam([a,d,y+1.06],[b,d,y+4.61],0,.083,.074,frame)
   for(let k=0;k<=8;k++)box(a+(b-a)*k/8,d,y+k*3.55/8+.49,.06,.06,1.15,frame)
  }
  box(b+Math.sign(b-a)*.7,234.35,y+3.56,1.54,1.89,.16,frame)
 }
 rect(530.5,232.6,541.5,235.28,-79009)
 // Red brick annex with a tall turquoise gable, towards the mall service road.
 box(543,178,8.95,33,11.4,20.4,0x965544)
 rect(526.5,172.3,559.5,184,-79003)
 for(let i=0;i<2;i++){
  const d=i?184:172
  face([525.9,d,19],[560,d,19],[560,178,22.67],[525.9,178,22.67],frame)
  beam([559.95,d,19],[559.95,178,22.67],0,.23,.33,warm)
 }
 face([559.91,172,18.85],[559.91,184,18.85],[559.91,178,22.6],null,0x724d41)
 panel(559.58,178,9.5,11.5,19,brick,-1,4,6)
 panel(559.69,178,9.4,8.8,17.85,glass,-1,1.5,1)
 sheet([526.46,172.23],[559.55,172.23],0,19,brick,14,7)
 for(let i=0;i<8;i++)sheet([528+i*4,172.2],[530+i*4,172.2],4.2,17.2,glass,.43,1)
 anchor(false)

 // Parking wing, open ground aisle, two elevated floors
 road(434,185,477,233,.061,0x5c6263)
 for(const d of [185.3,232.7]){
  rect(435,d-.32,477,d+.32,-79010-Math.round(d))
  for(let h of [0,4.37,8.16]){
    box(456,d,h+.62,42,.5,1.24,0xece4cb)
    box(456,d,h+1.42,42,.5,.41,cream)
    if(h>0)box(456,d,h+2.53,42,.22,1.74,0x25292b)
    for(let i=0;i<7;i++){
      const x=435+i*6
      box(x,d,h+2.76,.32,.29,2.3,silver)
      if(i%3===0)for(let s of [1,-1])beam([x+.2,d+.24,h+2.6-s],[x+5.8,d+.24,h+2.6+s],0,.15,.18,silver)
    }
  }
  for(let i=0;i<23;i++)box(435+i*1.9,d,13.04,.064,.073,1.04,silver)
  for(let h=12.69;h<13.62;h+=.29)box(456,d,h,42,.076,.067,silver)
 }
 for(let h of [4.31,8.1,11.89]){
  box(456,209,h-.22,42,48,.44,0xbbad9b)
  box(435,209,h+.27,.51,48,1.18,cream)
  box(435,209,h+1.17,.49,48,.64,0xebe7d6)
  if(h<10)box(435.21,209,h+2.45,.15,48,1.85,dark)
 }
 rect(435,185,435.5,200,-79055);rect(435,210,435.5,233,-79056)
 for(let d of [192.5,221.5])box(435.18,d,1.9,.36,d<200?15:23,4.24,cream)
 for(let j=0;j<4;j++)for(let k=0;k<=5;k++){
  const d=[185.6,193.4,217.2,232.6][j],r=435.43+8.2*k
  box(r,d,5.57,.56,.56,13.88,0xf0e6d3)
  rect(r-.29,d-.29,r+.29,d+.29,-79200-j*10-k)
  for(let h of [.55,.95,1.35])box(r,d,h,.57,.57,.176,0xd89a20)
 }
 for(const d of [198.4,205,211.6]){
   box(456,d,3.87,41,.31,.32,frame)
   for(let i=0;i<6;i++)box(438+i*6.65,d,3.64,2.21,.17,.127,0xfff6da,emit)
 }
 sheet([469,233.04],[443,233.04],5.46,7.39,sign('예 식 장    주 차 장','WEDDING   •   PARKING',null,'#12476d'))
 panel(434.65,205,4.76,10,1.54,sign('P   주차장 입구','IN   •   1F'))
 const stalls=[]
 for(const [r,d,n,s]of [[437,201,14,-1],[437,209,14,1],[437,174.5,14,1],[481,171.5,14,1]]){
  for(let i=0;i<=n;i++){
    const x=r+i*2.69
    box(x,d+s*2.65,.101,.098,5.3,.012,0xeaeae4)
    if(i===n)continue
    box(x+1.345,d+s*5.3,.101,2.69,.1,.012,0xeaeae4)
    for(let side of [-.73,.73])box(x+1.345+side,d+4.28*s,.141,.56,.15,.145,dark)
    stalls.push(project(x+1.345,d+2.59*s))
  }
 }
 window.weddingParking78={stalls}
 road(435.74,235.6,564.2,246.8,.073,0x708548)
 road(437,246.8,564.2,249.45,.072,paving)
 road(437,249.45,564.2,250.73,.071,0x914e43)
 for(let i=0;i<16;i++){
   const r=441+7.54*i,d=238+2.8*(i%2)
   tube(r,d,.06,3.32,.085,0x674e35,7)
   for(let j=0;j<3;j++){
     const t=j*2.09+i
     beam([r+.95*cos(t),d+.95*sin(t)],[r,d,1.87],0,.054,.074,0x826e47)
     for(let k=0;k<4;k++){
       const h=2.36+j*.45+k*.36
       tube(r+.55*cos(t),d+.55*sin(t),h,h+.37,[.4,.91,.82,.52][k],[0x557037,0x6e883e,0x849947][j],8)
     }
   }
   rect(r-.1,d-.1,r+.1,d+.1,-79300-i)
 }
 for(let r=439;r<560;r+=2.8){
   tube(r,235.78,0,1.09,.054,frame,6)
   for(let h of [.45,.78,1.05])box(r+1.4,235.78,h,2.8,.048,.056,frame)
 }
 obstacle([[439,235.78],[559.4,235.78]],-79101)
 road(431,164,527,180.68,.058,0x575b5d)
 road(558.6,168,578,235,.064,paving)
 road(566,163,574.2,223,.081,0x555758)
 for(let r of [566.4,573.8])box(r,194,.104,.14,51,.02,0xe4ac36)
 for(let i=0;i<6;i++)box(570,171+i*7,.104,.125,3.5,.02,0xffefd6)

 const mark=(a,b,c=0xeeeae1,w=.121)=>beam(a,b,.108,.118,w,c)
 const path=(P,width,h,col)=>{
  for(let i=1;i<P.length;i++){
    const a=P[i-1],b=P[i],L=Math.hypot(b[0]-a[0],b[1]-a[1])
    const q=t=>[a[0]+t*(b[0]-a[0])/L,a[1]+t*(b[1]-a[1])/L]
    for(let j=0;j<L;j+=2.7)beam(q(j-.04),q(Math.min(j+2.74,L)),h-.1,h,width,col)
    if(i<P.length-1)tube(b[0],b[1],h-.095,h+.002,width/2,col,16)
  }
 }
 const A=[[586.8,165],[578.1,159.5],[574.1,158.2],[566.2,157.7],[511,160.5],[498.7,161],[432.3,161.9],[427.8,164.4],[424.6,167.8],[423.8,170.4],[424.1,193.5],[424.3,203],[424.9,246.4],[426.9,250.6],[430.6,255.3],[436,258.8],[444.4,264.2]]
 const B=[[396.6,265.3],[413.4,256.9],[417.5,251.8],[419.3,246.1],[417.2,168.5],[390.8,169.2]]
 path(A,7.18,.089,0x535659)
 path(B,7.25,.085,0x535659)
 path([[218.5,166.7],[177.7,167.9]],7.58,.067,0x555758)
 road(406,171,435,241,.069,0x57595a)
 road(410,162.3,434,177.5,.072,0x565758)
 for(let i=0;i<6;i++)mark(A[i],A[i+1],0xf2ac22)
 for(let i of [0,1])mark([420.3+i*.24,175],[420.88+i*.24,198],0xe3ad32)
 for(let i of [0,1])mark([421+i*.24,212],[421.58+i*.24,245],0xe3ad32)
 for(let r=448;r<564;r+=7)mark([r,164.95-(r-448)*.026],[r+3,164.87-(r-448)*.026])
 for(let r of [416.3,425.45])for(let d of [184,225]){
   const s=r<420?-1:1
   mark([r,d-1.85*s],[r,d+1.61*s],warm,.21)
   for(let k of [-1,1])mark([r+.61*k,d+.54*s],[r,d+1.69*s],warm,.23)
 }
 const parking=sign('P   주차장','PARKING  ↑')
 for(let r of [414.85,422.12])tube(r,237,0,4.19,.102,frame)
 sheet([422.21,237],[414.79,237],3.05,4.32,parking)
 panel(435.66,195,2.68,3,1.09,parking)
 finish()
})()

// Station forecourts. New street furniture and original road paint from visual checks.
// Coordinates are in local metres. No panorama imagery in the scene.
;(()=>{
 const {art,mat,shiny,emit,ice,dark,silver,warm,face,beam,box,panel,sheet,tube,slab,local,sign,paving,glass,obstacle,finish,anchor}=build78('승강장 · 세화로134번길 · 권선로 주차장 분기',252,8)
 const gold=0xf4b42e,white=0xf3f0db,rail=0x313638
 let seq=-79500,posts=[]
 const asphalt=art(512,512,c=>{
  const data=c.createImageData(512,512);let v=16
  for(let i=0;i<512*512;i++){
   v=(Math.imul(1664525,v)+1013904223)>>>0
   const b=51+((v>>>25)-64)*.31+2.3*sin(i%512*.063)+2*sin((i>>9)*.081)
   data.data.set([b+3,b+10,b+18,255],i*4)
  }
  c.putImageData(data,0,0)
 },{roughness:.99,metalness:0})
 const paint=(p,q,w=.135,c=white,h=.167)=>beam(p,q,h-.005,h,w,c)
 const mix=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k)
 const dash=(p,q,step=6,len=3,h=.167)=>{
  const d=Math.hypot(p[0]-q[0],p[1]-q[1])
  for(let i=0;i<d;i+=step)paint(mix(p,q,i/d),mix(p,q,Math.min(1,(i+len)/d)),.134,white,h)
 }
 const arrow=(r,d,s,turn=0,h=.168)=>{
   const px=(a,b)=>[r+s*a,d-s*b]
   const path=turn?[[-1.95,0],[.35,0],[.74,.18*turn],[.88,turn*1.06]]:[[-1.92,0],[1.81,0]]
   for(let i=1;i<path.length;i++)paint(px(...path[i-1]),px(...path[i]),.209,white,h)
   for(let t of [-1,1])paint(px(...(turn?[.88+.46*t,.45*turn]:[.91,t*.5])),px(...path.at(-1)),.196,white,h)
 }
 function letters(r,d,words,s=-1,len=6.1,h=.173){
   const m=art(384,768,c=>{
    c.fillStyle='#f1eddb';c.font='bold 186px "Malgun Gothic"'
    words.forEach((t,i)=>c.fillText(t,192,768*(i+.5)/words.length,375))
   },{sign:true})
   const p=(a,b)=>[r+a*s*len/2,d-b*s*.982,h]
   face(p(-1,-1),p(-1,1),p(1,1),p(1,-1),m)
 }
 function post(r,d,h=.158){
  posts.push([r,d])
  tube(r,d,h,h+.078,.143,0x93281b,9)
  tube(r,d,h+.07,h+.806,.062,0xd73c1e,9)
  for(let k of [.448,.571,.697])tube(r,d,h+k,h+k+.061,.063,0xeeeeea,9,emit)
 }
 function railing(a,b,rigid=true,H=.12){
   const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2.34)
   for(let i=0;i<=n;i++){
    const [x,z]=mix(a,b,i/n)
    tube(x,z,H,H+.885,.054,rail,8)
    for(let y of [.52,.69])tube(x,z,H+y,H+y+.076,.055,gold,8)
   }
   for(let h of [.16,.46,.754])beam(a,b,h+H,h+H+.061,.064,rail)
   if(rigid)obstacle([a,b],seq--)
 }
 function surface(a,b,c,d,h,m=asphalt){
  const P=q=>[...q,h]
  face(P(a),P(b),P(c),P(d),m,mat,Math.hypot(b[0]-a[0],b[1]-a[1])/4,Math.hypot(d[0]-a[0],d[1]-a[1])/4,a[0]/4,a[1]/4)
 }
 // One continuous section through the west fork. The four old branches are kept
 // for route identity. The two eastern branches have their own downstream stripes.
 const sec=[
 // r, outer return, median left / right, keep clear left / right, boarding lane
 [317,.45,6.8,6.8,9.98,9.98,13.16],
 [302,.75,7.18,7.27,10.36,10.36,13.59],
 [290,.89,7.32,7.59,10.97,10.97,15.76],
 [280,.58,7.47,7.95,11.87,11.87,17.37],
 [271,.32,7.56,8.47,12.52,12.54,18.63],
 [265,-.42,6.93,8.73,12.94,13.86,19.48],
 [258,-1.81,6.19,8.96,13.5,15.18,20.37],
 [251,-2.55,5.57,9.19,13.89,16.22,21.32],
 [243,-3.12,3.82,10.07,14.37,16.50,20.94],
 [237,-3.65,2.46,10.66,14.94,17.06,21.66],
 [231,-4.49,1.37,11.91,16.02,20.20,25.63],
 [224,-5.27,.46,13.61,19.86,24.85,30.79]]
 const at=r=>{
   const j=sec.findIndex(t=>t[0]<r)
   if(j<1)return j===0?sec[0]:sec.at(-1)
   return mix(sec[j-1],sec[j],(sec[j-1][0]-r)/(sec[j-1][0]-sec[j][0]))
 }
 const pt=(r,k,l=k,t=.5)=>[r,at(r)[k]*(1-t)+at(r)[l]*t]
 for(let r=317;r>224;r--){
  const w=r-1
  for(let i=1;i<=5;i++){
    if(i===5&&r<=241){
     const level=k=>.146
     const v=(k,j)=>[...pt(k,j),level(k)]
     face(v(r,i),v(w,i),v(w,i+1),v(r,i+1),asphalt,mat,.25,1.3,r/4,0)
    }else if(i===2&&r<=236)surface(pt(r,i),pt(w,i),pt(w,i+1),pt(r,i+1),.146,paving)
    else if(i!==4||r>236)surface(pt(r,i),pt(w,i),pt(w,i+1),pt(r,i+1),.146)
  }
  for(let i of [1,6]){
    if(i===6&&r<=236)continue
    const s=i===1?-1:1
    surface(pt(r,i),pt(w,i),[w,at(w)[i]+s*1.54],[r,at(r)[i]+s*1.54],.148,paving)
    if(r>235)paint(pt(r,i),pt(w,i),.13,i===1?white:gold)
  }
  if(r>236){
   for(let i of [2,3])paint(pt(r,i),pt(w,i),.14,gold)
   if(r%6>=3)paint(pt(r,1,2),pt(w,1,2))
   if(r>271&&r%6>=3)paint(pt(r,4),pt(w,4))
   if(r>251&&r<274&&r%6>=3)paint(pt(r,5,6),pt(w,5,6))
   if(r<=271)for(let i of [4,5])paint(pt(r,i),pt(w,i),.155,gold)
  }
  if(r<=264&&r>236){
   surface(pt(r,2),pt(w,2),pt(w,3),pt(r,3),.238,r>243?0x70844a:paving)
   for(let i of [2,3])beam(pt(r,i),pt(w,i),.14,.26,.124,0xb5afa0)
  }
  if(r<=251&&r>236){
   surface(pt(r,4),pt(w,4),pt(w,5),pt(r,5),.24,paving)
   for(let i of [4,5])beam(pt(r,i),pt(w,i),.14,.268,.15,0xa9aba5)
  }
 }
 // Central guardrail sits between the two directional envelopes, not in a passing lane.
 railing(pt(288,2,3),pt(271,2,3),true,.15)
 railing(pt(271,2,3),pt(263.8,2,3),true,.15)
 railing(pt(243,3,2,.08),pt(236.5,3,2,.08),true,.24)
 for(let i=269;i>252;i-=2){
  for(const k of [4,5])paint(pt(i,k),pt(i+.67,4,5),.132,gold)
 }
 for(let r=265;r>=252;r-=2.3)for(let s of [.13,.87])post(...pt(r,4,5,s))
 for(let r=233;r>=226;r-=2.05)post(...pt(r,3))
 for(let r=262;r>244;r-=5.2){
   const d=at(r)[2]+1.11
   tube(r,d,.22,3.84,.085,0x614534)
   for(let k=0;k<5;k++)beam([r,d,2.2],[r+.69*cos(k*2.54),d+.73*sin(k*2.54),3.85+.18*k],0,.064,.061,0x624e40)
   for(let k=0;k<5;k++)tube(r+.35*cos(k*4),d+.32*sin(k*4),3.28+.3*k,3.78+.31*k,[.43,.94,.98,.78,.42][k],k%2?0x4c6132:0x66813a,9)
 }
 letters(281,9.91,['회전','교차로']);letters(281,13.49,['승','하차'])
 letters(250,17.60,['승','하차'], -1,4)
 arrow(275.5,10.19,-1);arrow(275.5,13.97,-1);arrow(259,11.18,-1,-1)
 arrow(255,18.18,-1);arrow(247,12.18,-1);arrow(281,2.39,1);arrow(281,5.81,1)
 // In the August panorama the actual zebra is set inside, beneath the roof.
 for(let [l,u]of [[-3.53,1.67],[11.39,15.41],[18.91,23.22]]){
  for(let t=l+.34;t<u-.19;t+=.88){
    if(l>17)beam([235.76,t-1,.162],[232.24,t+1,.162],0,.01,.406,white)
    else box(234,t,.171,3.52,.435,.013,white)
  }
  if(l>0){
   paint([237.46,l],[237.46,u],.37)
   for(let t=l+1;t<u;t+=2.2){
    paint([237.95,t],[239,t-.52],.17);paint([237.95,t],[239,t+.52],.17)
   }
  }
 }

 // The slight verge at the foot of the deck takes a pier between the lanes.
 tube(244.7,15.4,.225,5.67,.61,0xaeb3af,18)
 tube(244.7,15.4,5.55,6.36,.98,0x899295,18)
 panel(245.34,15.4,2.68,1.22,.84,sign('주차장','P  →'),-1)
 obstacle([[244.2,14.98],[245.2,14.98],[245.2,15.82],[244.2,15.82],[244.2,14.98]],-79704)
 const round=R[4427][2].map(n=>local(N[n]))
 for(let i=1;i<round.length;i++){
   const a=round[i-1],b=round[i]
   const edge=(p,k)=>[p[0]+(p[0]-192)*k/27.4,p[1]+(p[1]-5.45)*k/27.4]
   surface(edge(a,-1.65),edge(b,-1.65),edge(b,1.65),edge(a,1.65),.105)
   paint(edge(a,-1.52),edge(b,-1.52),.108,gold,.124)
   if(![1,2,3,4,7,8,9,12,13,14,18,19,20,23,24,25,29,30,31].includes(i))
    paint(edge(a,1.5),edge(b,1.5),.108,white,.124)
 }
 // Black upper bar and twin yellow lines at the taxi queue. Terminate before the exit.
 for(let r of [-1.89,-1.33])for(let i=-71;i<18;i+=2)paint([r,i],[r,i+2],.119,gold,.088)
 railing([-1.6,-70],[-1.6,15.6],true,.037)
 for(let d of [-5.35,8.9])for(let s of [-1,1]){
   paint([s*1.1,d-2.55],[s*1.1,d+2.55],.106,gold,.091)
   for(let t of [-2.55,2.55])paint([s*1.1,d+t],[s*.45,d+t],.13,gold,.091)
 }
 // The yellow shoulder of the southbound Deogyeong-daero carriageway.
 // Plaza79 median uses the same section as the road.
 // Mark the two legs of the south parking junction separately from the flyover.
 const y=r=>264.19-(r-444.39)*.0306
 const spread=r=>Math.min(1,Math.max(0,(r-424)/24))
 const w=r=>2.878+6.43*spread(r)
 const side=(r,k)=>[r,y(r)+w(r)*k]
 for(let r=423;r<550;r++){
   const t=r+1
   for(let k=-3;k<3;k++)surface(side(r,k/3),side(t,k/3),side(t,(k+1)/3),side(r,(k+1)/3),.137)
   if(r>439)paint(side(r,-1),side(t,-1),.14,white,.155)
   if(r<510)paint(side(r,1),side(t,1),.14,white,.155)
   if(r%7<3&&r>=427)for(let k=-2;k<=2;k++){
     if(k&&spread(r)<.66)continue
     paint(side(r,k/3),side(t,k/3),.145,white,.157)
   }
 }
 // The P5-P4 U-turn has its own short pocket, separate from both left lanes.
 const combo=(r,d)=>{
   const pts=[[r-1.7,d-.51],[r+.41,d-.51]]
   for(let t=1;t<=10;t++)pts.push([r+.41+.56*sin(t*Math.PI/10),d+.05-.56*cos(t*Math.PI/10)])
   pts.push([r-.87,d+.61])
   for(let i=1;i<pts.length;i++)paint(pts[i-1],pts[i],.202)
   for(let e of [-1,1])paint([r-.28,d+.61+e*.411],pts.at(-1),.19)
 }
 for(let j=0;j<6;j++){
   const k=(2*j-5)/6
   for(let r of [464,526,560]){
     arrow(...side(r,k),1,j<=1?1:j>=4?-1:0)
   }
 }
 // Four main lanes and two right-turn lanes.
 for(let r=550;r<599;r++){
   const t=r+1
   for(let k=-1;k<3;k++)surface(side(r,k/3),side(t,k/3),side(t,(k+1)/3),side(r,(k+1)/3),.137)
   if(r>574)paint(side(r,-1/3),side(t,-1/3),.139,gold)
   if(r>=576)paint(side(r,1),side(t,1),.137,white)
   if(r<592)for(let k=0;k<3;k++)if(r%7<3||r>570)paint(side(r,k/3),side(t,k/3),.14)
 }
 for(let j=0;j<4;j++){
   arrow(...side(586,(j*2-1)/6),1,j>1?-1:0)
 }
 const bend=[[550,y(550)-6.205],[563,y(563)-6.205],[570,253.46],[576,252.28],[582,249.69],[588,245.3],[592,239.22],[595,232.1],[597.4,226.34],[598.94,221.34],[599.08,216.15]]
 function offset(i,t) {
   const a=bend[Math.max(0,i-1)],b=bend[Math.min(bend.length-1,i+1)]
   const u=b[0]-a[0],v=b[1]-a[1],d=t/Math.hypot(u,v)
   return [bend[i][0]-v*d,bend[i][1]+u*d]
 }
 const lip=i=>offset(i,3.103),kerb=i=>offset(i,-3.103)
 for(let i=1;i<bend.length;i++){
   const a=i-1
   surface(kerb(a),kerb(i),lip(i),lip(a),.14)
   surface(kerb(a),kerb(i),offset(i,-5.38),offset(a,-5.38),.151,paving)
   paint(kerb(a),kerb(i),.142,white,.17)
   if(i<=7&&i>1)paint(lip(a),lip(i),.151,i<7?gold:white,.17)
   if(i===1)dash(lip(a),lip(i),7,3)
   if(i<5&&i>2)paint(bend[a],bend[i],.134)
   if(i<3||i>6)dash(bend[a],bend[i])
   if(i>=2&&i<=4){
     surface(lip(a),lip(i),side(bend[i][0],-1/3),side(bend[a][0],-1/3),.136)
     paint(side(bend[a][0],-1/3),side(bend[i][0],-1/3),.142,gold)
   }
 }
 // The old base was four narrow arms criss-crossing below the viaduct.
 // Triangulate short strips on the lower deck only. A broad flat polygon
 // can overtop paint on a grade, even when every corner has clearance.
 function strip(a,b,c,d,h=.128,m=asphalt){
   const n=Math.ceil(Math.max(Math.hypot(a[0]-b[0],a[1]-b[1]),Math.hypot(d[0]-c[0],d[1]-c[1]))/2.1)
   for(let i=0;i<n;i++)surface(mix(a,b,i/n),mix(a,b,(i+1)/n),mix(d,c,(i+1)/n),mix(d,c,i/n),h,m)
 }
 for(let r=599;r<624;r+=2)strip([r,248],[r,299],[r+2,299],[r+2,248],.126)
 strip([592,268.95],[592,298.22],[599.02,298.53],[599.02,268.75])
 strip([598,248],[598,256.44],[599.1,256.44],[599.1,248],.13)
 strip([625,255.05],[625,298.05],[631.25,297.65],[628.8,254.64],.125)
 strip([598.15,244.89],[599,253.1],[623,251.95],[621.6,244.35],.129)
 strip([576,269.54],[592,269.04],[592,271.56],[576,272.06],.153,paving)
 strip([589.5,298.36],[600.9,298.83],[600.86,301.12],[589.5,300.65],.15,paving)
 // Straight guides connect the two through lanes to their receiving lanes.
 for(let i=0;i<3;i++){
   const a=side(599,(i-1)/3),b=[622.06,258.32+(i-1)*2.84]
   dash(a,b,4,1.72,.173)
 }
 for(let i=0;i<2;i++){
   const a=[599.27,262.64+i*3.105],b=[607.5-i*3.11,263.5+i*3.105],c=[607.5-i*3.11,282.1]
   for(let j=0;j<6;j++){
     const at=t=>mix(mix(a,b,t),mix(b,c,t),t)
     paint(at(j/6),at((j+.46)/6),.124,white,.171)
   }
   dash(c,[607.5-i*3.11,301.1],4,1.8,.174)
 }
 // Join the two source median stripes with a common axis. No stripe across a zebra.
 for(let i=0;i<2;i++){
   const a=[610.032+i*.292,213.641+i*.214],b=[610.24+i*.245,247.69]
   paint(a,b,.127,gold)
 }
 for(let j=1;j<4;j++){
   const a=[610.19-3.33*j,217.32],b=[610.24-3.20*j,248.33]
   dash(a,b,6,3,.166)
   dash([612.22+3.32*j,218.4],[610.37+3.26*j,247.75],6,3,.165)
   dash([614.01+3.185*j,300.72],[611.69+3.18*j,264.18],4.8,2,.175)
 }
 // South west turn and its separate raised landing.
 const sw=[[654,293.02],[647,295.52],[640.18,298.73],[633.8,304.04],[629.1,309.63],[625.76,317.39],[623.73,324.2],[622.62,332.41]]
 for(let j=1;j<sw.length;j++){
   const v=(i,k)=>{
     const a=sw[Math.max(0,i-1)],b=sw[Math.min(i+1,sw.length-1)],u=b[0]-a[0],v=b[1]-a[1],w=k/Math.hypot(u,v)
     return [sw[i][0]-v*w,sw[i][1]+u*w]
   }
   strip(v(j-1,-2.5),v(j,-2.5),v(j,2.5),v(j-1,2.5),.134)
   strip(v(j-1,-2.5),v(j,-2.5),v(j,-4.5),v(j-1,-4.5),.148,paving)
   paint(v(j-1,-2.47),v(j,-2.47))
   if(j>=2&&j<7)paint(v(j-1,2.47),v(j,2.47),.126,gold)
 }
 slab([[626.65,298.17],[626.38,313.28],[631.32,304.49],[637.23,297.13]],.117,.236,0xcac1ae)
 for(const [a,b]of [[[626.65,298.17],[637.23,297.13]],[[637.23,297.13],[631.32,304.49]],[[631.32,304.49],[626.38,313.28]],[[626.38,313.28],[626.65,298.17]]])beam(a,b,.11,.25,.147,0xe4dac5)
 slab([[623.2,247.61],[626.49,251.04],[631.3,254.81],[623.94,255.26]],.108,.232,0xbfb9ac,0xcac1ae)
 const island=[[578.74,256.39],[582.85,254.05],[591.04,248.19],[595.36,242.25],[597.28,237.94],[598.07,247.71],[598.49,255.78],[592,256.04]]
 slab(island,.071,.237,0xa19a8b,0xcac1ae)
 for(let i=0;i<island.length;i++)beam(island[i],island[(i+1)%island.length],.145,.252,.163,0xeee4cd)
 for(let i=0;i<3;i++){
   const r=571.91+i*2.22,d=256.36-.392*i
   post(r,d,.154)
   paint([r+1,d+.58+i*.325],[r-.83,d],.163,gold)
   paint([r+1,d-.61-i*.39],[r-.83,d],.163,gold)
 }
 for(let n=0;n<4;n++)box(580.9+n*.48,255.57,.581,.47,.832,.771,n%2?gold:rail)
 tube(583.5,255.18,.232,3.44,.07,dark)
 const splitSign=art(256,256,c=>{
   c.fillStyle='#075da7';c.beginPath();c.arc(128,128,127,0,Math.PI*2);c.fill()
   c.strokeStyle='#fff';c.lineWidth=7;c.stroke()
   c.lineWidth=16;c.beginPath();c.moveTo(102,212);c.lineTo(102,52);c.moveTo(61,93);c.lineTo(102,50);c.lineTo(142,93);c.moveTo(102,151);c.lineTo(201,151);c.moveTo(163,116);c.lineTo(201,151);c.lineTo(163,187);c.stroke()
 },{sign:true})
 panel(583.51,255.18,2.844,1.21,1.21,splitSign,1)
 for(const [a,b]of [[[597.61,256.44],[598.90,298.71]],[[625.86,297.67],[623.14,255.12]],[[598.28,254.4],[623.6,253.14]]]){
   const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz)
   for(let t=0;t<L;t+=.81){
     const v=(u,w)=>[a[0]+(dx*u-dz*w)/L,a[1]+(dz*u+dx*w)/L]
     beam(v(t,0),v(Math.min(L,t+.81),0),.146,.161,1.43,0x9a423a)
     for(let w of [-.62,.62])paint(v(t,w),v(Math.min(t+.33,L),w),.169,white,.175)
   }
 }
 for(const [r,d,l,h] of [[594.91,255.78,3.24,.272],[596.18,299.56,3.24,.19],[590.98,247.67,2.83,.275],[584.79,242.75,2.9,.18],[628.95,298.9,3.24,.27],[625.8,254.49,2.99,.262]]){
   for(let n=0;n<Math.round(l/.272);n++)box(r+(n-l/.544)*.272,d,h,.24,.49,.036,0xe2b73a)
 }
 letters(514,y(514)-4.65,['화서역','방면'],1)
 const eastY=r=>292.794+(r-530.508)*.04445
 const pocket=r=>Math.min(1,Math.max(0,(r-510)/24))
 const laneEdge=r=>[r,y(r)+9.308]
 const shoulder=r=>[r,y(r)+9.308+3.32*pocket(r)]
 const returnY=r=>eastY(r)-1.41
 const branchR=561,nearD=y(branchR)+9.308+1.66,farD=returnY(branchR)
 const centerD=(nearD+farD)/2,rho=(farD-nearD)/2
 const arc=(u,v=0)=>[branchR+Math.sin(u)*(rho+v),centerD-Math.cos(u)*(rho+v)-Math.sin(u)*Math.cos(u)*rho*(.0375-.0069*Math.cos(u))]
 const outside=u=>arc(u,1.535+.125*Math.cos(u))
 for(let r=510;r<branchR;r++){
   surface(laneEdge(r),laneEdge(r+1),shoulder(r+1),shoulder(r),.137)
   if(r>510)paint(shoulder(r),shoulder(r+1),.143,gold)
   if(r>=548||r%6<3)paint(laneEdge(r),laneEdge(r+1),.144)
 }
 for(const r of [537,547,557])combo(r,shoulder(r)[1]-1.66)
 // The eastbound road divides again at node 4730091827. Follow both
 // outgoing edges, then reuse their original shoulders.
 for(let r=530;r<597;r++){
   const e=(r,k)=>[r,eastY(r)+k]
   surface(e(r,-3.07),e(r+1,-3.07),e(r+1,2.86),e(r,2.86),.132)
   if(r%7<3&&r<592&&(r<561||r>=570))paint(e(r,0),e(r+1,0))
   if(r<561||r>=576&&r<592)paint(e(r,-3.07),e(r+1,-3.07),.132,gold)
   if(r<592)paint(e(r,2.86),e(r+1,2.86),.134)
 }
 const aperture=(r,j)=>{
   const d=530-r,base=eastY(530)
   if(j===0)return [r,base+.0683*d]
   return [r,j<0?base-3.07-.00682*d:base+2.86+.14344*d]
 }
 for(let r=530;r>487;r--){
   surface(aperture(r,-1),aperture(r-1,-1),aperture(r-1,1),aperture(r,1),.131)
   paint(aperture(r,-1),aperture(r-1,-1),.13,gold)
   paint(aperture(r,1),aperture(r-1,1),.136)
   if(r>514&&r%7<3)paint(aperture(r,0),aperture(r-1,0))
 }
 for(const j of [-1,1])paint(aperture(514,0),aperture(487,j*.148),.118,white)
 for(let k=491;k<510;k+=3){
   const a=aperture(k,0),f=(514-k)*.031
   paint([k,a[1]-f],[k-.51,a[1]],.125)
   paint([k,a[1]+f],[k-.51,a[1]],.125)
 }
 for(let j=1;j<=48;j++){
   const a=Math.PI*(j-1)/48,b=Math.PI*j/48
   surface(arc(a,-1.66),arc(b,-1.66),outside(b),outside(a),.141)
   paint(arc(a,-1.66),arc(b,-1.66),.153,gold)
   if(j<=9||j>=40)paint(outside(a),outside(b),.134,white)
   else paint(outside(a),outside(b),.134,gold)
   beam(arc(a,-1.86),arc(b,-1.86),.05,.27,.24,0xbfb8a7)
   if(j%3===1)post(...arc(a,-2.17),.18)
 }
 // The apron adjacent to the curb closes at the two tangent points.
 for(let j=0;j<9;j++){
   const a=j*Math.PI/48,b=(j+1)*Math.PI/48
   const p=t=>outside(t)
   surface([p(a)[0],laneEdge(p(a)[0])[1]], [p(b)[0],laneEdge(p(b)[0])[1]],p(b),p(a),.132)
   const q=t=>outside(Math.PI-t)
   surface([q(a)[0],eastY(q(a)[0])-3.07],[q(b)[0],eastY(q(b)[0])-3.07],q(b),q(a),.133)
 }
 const end=9*Math.PI/48
 const armA=outside(end),armB=outside(Math.PI-end)
 const fillet=(a,b,c)=>{
   const at=t=>mix(mix(a,b,t),mix(b,c,t),t)
   for(let i=0;i<12;i++){
    const p=at(i/12),q=at((i+1)/12)
    surface(p,q,[q[0],b[1]],[p[0],b[1]],.134)
    paint(p,q,.134,gold)
   }
 }
 fillet(armA,[571, laneEdge(armA[0])[1]],laneEdge(576))
 fillet(armB,[571,eastY(armB[0])-3.07],[576,eastY(576)-3.07])
 // Small curved turn indication on the southbound side.
 arrow(547,eastY(547)-1.4,-1)
 // Ground strips in the throat of the south car park. Preserve the unobstructed sweeps.
 const apron=[[389,262.1],[404,254.1],[410,250],[413,245],[429,245],[433.8,252],[444.6,260.55],[439.3,265.3],[389,267.9]]
 for(let i=1;i<=6;i++)strip(apron[i-1],apron[i],[apron[i][0],267.8],[apron[i-1][0],267.8],.128)
 surface([374,261.46],[389,262.1],[389,267.9],[374,267.22],.132)
 dash([374,264.32],[411,265.04],6,3,.164)
 paint([374,261.46],[389,262.1],.134,gold)
 paint([415,261.94],[424,261.97],.134,white)
 for(let k=0;k<3;k++)paint([409.1+k*1.8,261.99-k*.064],[409.9+k*1.92,260.97-k*.86],.122,gold)
 for(let i=0;i<2;i++)paint(apron[i],apron[i+1],.154,gold)
 paint([410,250],[413,245],.145,gold);paint([429,245],[433.8,252],.145,gold)
 paint([433.8,252],side(440,-1),.145,gold)
 const nose=[[407,262.22],[414.7,258.72],[414.3,261.9],[407,262.22]]
 for(let i=0;i<3;i++){
  const a=nose[i],b=nose[i+1],n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/1.9)
  paint(a,b,.148,gold)
  for(let j=0;j<n;j++)post(...mix(a,b,j/n),.135)
 }
 const mid=[[421.58,245],[421.65,249.55],[417.66,257.32],[423.99,257.3],[421.89,249.55],[421.82,245]]
 for(let j=0;j<5;j++)paint(mid[j],mid[j+1],.146,gold)
 for(let j=1;j<=4;j++)paint([421.75-j*.731,249.71+j*1.78],[421.71+j*.416,249.05+j*1.78],.14,gold)
 for(let i=1;i<=3;i++){
  post(421.25-i*.82,249.6+i*1.97,.132);post(422.05+i*.43,249.6+i*1.97,.132)
 }
 for(let s of [0,1]){
   const r=414.35+s*7.51
   box(r+3.37,242,.136,6.74,3.46,.012,0x92453b)
   for(let j=0;j<8;j++)box(r+.375+j*.845,242,.151,.41,3.37,.012,white)
 }
 for(let r of [413.58,422.1,429.26]){
   tube(r,239.7,0,1,.076,dark)
   for(let h of [.72,.89])tube(r,239.7,h,h+.07,.079,gold)
 }
 // Parking alignment below the pedestrian portal
 for(let d of [200.25,209.75])dash([424.4,d],[475,d],4,2,.128)
 for(let r of [431.7,446,460])arrow(r,203.04,1,0,.14)
 for(let r of [441,455,468])arrow(r,206.97,-1,0,.14)
 // Reuse the same line and bend vertices for traffic. Only change this
 // approach and the slip. Preserve graph node identities and turn bans.
 function flow(a,t,lane,target,nx,nz,h){
   const f=(lane+.5)/a.count
   let p
   if(a.e.k===16228||a.e.k===16229){
     const r=(nx+1429.30088323)*-.89435909+(nz-1235.63603679)*.44734977
     const d=(nx+1429.30088323)*.44734977+(nz-1235.63603679)*.89435909
     const right=target===5122, L=right?-3:target===4715?1:-1
     const aim=y(r)+(L+2*f)*3.1027
     const s=Math.max(0,Math.min(1,(r-445)/36,(611.42-r)/11.5))
     p=[r,d+s*(aim-d)]
     if(right&&r>550){
       let k=1
       while(k<3&&bend[k][0]<r)k++
       p=mix(offset(k-1,(f-.5)*6.206),offset(k,(f-.5)*6.206),(r-bend[k-1][0])/(bend[k][0]-bend[k-1][0]))
     }
   }else if(a.e.i===5122){
     const j=a.e.k-21365+3
     if(j<3||j>7)return
     const start=offset(j,(f-.5)*6.206),end=offset(j+1,(f-.5)*6.206)
     p=mix(start,end,t)
     if(j===7){
       const d=(nx+1429.30088323)*.44734977+(nz-1235.63603679)*.89435909
       p=mix(p,[603.09+(f-.5)*5,d],t*t)
     }
   }
   if(p){const [x,z]=project(...p);return {x,z,y:h}}
 }
 window.street78={posts,sec,at,arc,nearD,farD,rho,branchR,flow}
 finish()
})()



// Forecourt hardware. No imagery embedded.
;(()=>{
 const {tube,beam,obstacle,finish,art,face}=build78('역전광장 중앙 난간 · 매산로 분리봉',-21,-2)
 const p=window.plaza79
 if(!p)throw Error('Missing east approach data')
 let seq=-7971000
 for(const [x,z] of p.poles){
  tube(x,z,.117,.198,.148,0x842914,9)
  tube(x,z,.19,.913,.067,0xee3c1d,9)
  for(let h of [.53,.678,.827])tube(x,z,h,h+.067,.069,0xfff7dd,9)
 }
 const dark=0x303437
 for(const line of p.rails){
  obstacle(line,seq--)
  for(let j=1;j<line.length;j++){
   const a=line[j-1],b=line[j],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2.37)
   for(let i=0;i<n+(j===line.length-1);i++){
    const [x,z]=a.map((q,k)=>q+(b[k]-q)*i/n)
    tube(x,z,.081,.996,.063,dark,8)
    tube(x,z,.083,.151,.125,dark,8)
    for(let h of [.409,.74,.891])tube(x,z,h,h+.082,.064,0xfac241,8)
   }
   for(let h of [.285,.54,.824])beam(a,b,h,h+.065,.065,dark)
  }
 }
 const speed=art(256,512,c=>{
  c.fillStyle='#f1eee1'
  c.font='bold 205px Arial'
  c.textAlign='center';c.textBaseline='middle'
  c.translate(128,256);c.scale(1,2.47);c.fillText('50',0,0,248)
 },{sign:true})
 for(let d of [13,-125])for(let j of [1,2]){
  const [r]=p.pt(d,(j+.5)/3,true)
  const t=(a,b)=>[r+a,d+b,.158]
  face(t(.89,1.91),t(-.89,1.91),t(-.89,-1.91),t(.89,-1.91),speed)
 }
 finish()
})()

// OSM contributors, ODbL 772657040. July 2026 street view visual reference only.
// Original planting. Heights and curb widths are game estimates.
;(()=>{
 const {face,beam,obstacle,finish,mat,art,paving,shiny}=build78('역전광장 · 소나무 언덕',-46,-18)
 const {sin,cos,hypot,min,max,exp,PI}=Math
 let seed=948266
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
 const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
 const loop=(p,fn)=>p.forEach((a,i)=>fn(a,p[(i+1)%p.length],i))
 const round=p=>{
   const q=[]
   loop(p,(a,b)=>q.push(mix(a,b,.15),mix(a,b,.85)))
   return q
 }
 const crown=[-46,-16],rings=24
 const grass=[...plaza79.arc.map(q=>q[0]),[-31,-72],[-30.12,-65.32],[-25.86,26.3],[-26.9,29.7]].map(p=>mix(p,crown,.008))
 // Inset between the granite lip (.008) and flowering hedge (.043).
 obstacle(grass.map(p=>mix(p,crown,Math.min(.015,.34/Math.hypot(p[0]-crown[0],p[1]-crown[1])))),-7959100,true)
 const rim=(x,z)=>min(...grass.map(([a,b],i)=>{
   const [c,d]=grass[(i+1)%grass.length]
   return ((d-b)*(x-a)-(c-a)*(z-b))/hypot(d-b,c-a)
 }))
 const height=(x,z)=>{
   const t=min(1,max(0,rim(x,z)/7))
   return .158+t*t*(3-2*t)*(.39+.68*exp(-((z-4)**2/490+(x+46)**2/230))+.21*sin(x*.2+z*.13))
 }
 const points=[]
 loop(grass,(a,b)=>{
   const n=Math.ceil(hypot(a[0]-b[0],a[1]-b[1])/1.6)
   for(let i=0;i<n;i++)points.push(mix(a,b,i/n))
   beam(a,b,.034,.20,.215,0xb9ae9b)
 })
 const pines=[[-40,11,8.1],[-46,15,8.9],[-52,10,10.2],[-52,2,8.7],[-46,-1,10.8],[-38,-5,8.6],[-56,-7,9.5],[-51,-13,8.8],[-42,-17,9.8],[-59,-18,8.6]]
 const lawn=art(256,256,c=>{
   c.fillStyle='#98ae59';c.fillRect(0,0,256,256)
   for(let i=0;i<7400;i++){
     c.fillStyle=i%2?'#39462a47':'#d4cc6d5a'
     c.fillRect(random()*256,random()*256,1+random()*2,random()*4)
   }
 },{metalness:0,roughness:1,vertexColors:true})
 let prev
 for(let j=0;j<=rings;j++){
   const q=points.map(p=>{const [x,z]=mix(p,crown,j/rings);return [x,z,height(x,z)]})
   if(prev)loop(q,(a,b,i)=>{
     const c=prev[(i+1)%q.length],d=prev[i]
     const shade=min(...pines.map(([x,z])=>hypot(x-a[0],z-a[1])))
     const h=hypot(c[0]-b[0],c[1]-b[1]),w=hypot(c[0]-d[0],c[1]-d[1])
     face(d,c,b,j===rings?null:a,shade<2.6?0xb0b398:shade<4?0xd7dac8:0xffffff,lawn,w/4,h/4,i*.19,j*.24)
   })
   prev=q
 }
 function form(x,z,y,w,l,h,colors,n=7){
   const a=random()*PI
   const pts=Array.from({length:n},(_,i)=>{
     const f=a+i*PI*2/n,r=.83+random()*.28
     return [x+w*cos(f)*r,z+l*sin(f)*r,y+h*(random()-.56)*.34]
   })
   const high=pts.map(p=>[x+(p[0]-x)*.64,z+(p[1]-z)*.64,y+h*(.53+random()*.31)])
   loop(pts,(p,q,i)=>{
     const u=high[i],v=high[(i+1)%n]
     face([x,z,y-h*.76],q,p,null,colors[0])
     face(p,q,v,u,colors[1+(i%3===0?1:0)])
     face(u,v,[x,z,y+h],null,colors[2])
   })
 }
 const needles=[[0x22372b,0x375637,0x57763f],[0x243e32,0x325843,0x547249],[0x243326,0x435f35,0x688042]]
 function limb(a,b,r,s){
   const ring=(p,i,k)=>[p[0]+k*cos(i*PI/3),p[1]+k*sin(i*PI/3),p[2]]
   for(let i=0;i<6;i++)face(ring(a,i,r),ring(a,i+1,r),ring(b,i+1,s),ring(b,i,s),[0x564032,0x735444,0x573e30][i%3])
 }
 pines.forEach(([x,z,h],k)=>{
   const y=height(x,z),a=k*2.399
   const base=[x,z,y-.35],joint=[x+.36*cos(a),z+.43*sin(a),y+h*.4]
   const top=[x+cos(a),z+sin(a),y+h-.38]
   limb(base,joint,.21,.155);limb(joint,top,.16,.063)
   for(let i=0;i<9;i++){
     const f=a+i*2.39,s=mix(joint,top,.16+i*.087),r=(2.05-i*.143)*(.84+random()*.32)
     const o=[s[0]+cos(f)*r,s[1]+sin(f)*r,s[2]+h*.095]
     limb(s,o,.071,.036)
     const w=1.43+random()*.68
     form(...o,w,w*.87,.58+random()*.45,needles[(k+i)%3])
     form(o[0]+cos(f)*.59,o[1]+sin(f)*.55,o[2]+.09,.92,.92,.56,needles[(i+2)%3])
   }
   form(...top,2,1.71,1.16,needles[k%3])
   obstacle([[-.21,-.21],[.21,-.21],[.21,.21],[-.21,.21]].map(([r,d])=>[r+x,d+z]),-7959000-k)
 })
 const hedge=[0x32421c,0x56752e,0x77983f],rock=[0x574f49,0x81776b,0xada496]
 loop(grass,(a,b,k)=>{
   const m=hypot(a[0]-b[0],a[1]-b[1])
   for(let i=.32;i<m;i+=.66){
    const [x,z]=mix(mix(a,b,i/m),crown,.043)
    const h=height(x,z)
    form(x,z,h+.16,.59,.61,.35+random()*.18,hedge,6)
    if(k>14||i%13>9.4)continue
    for(let j=0;j<3;j++) form(x+random()*.72-.36,z+random()*.65-.32,h+.55+random()*.08,.24,.26,.18,
     j?[0x772b57,0xb44576,0xe77faa]:[0x974373,0xcc5682,0xf49ba7],5)
   }
 })
 for(const [x,z,h] of [[-45,-47,5.8],[-39,-52,6.3],[-37,-38,4.9],[-53,-34,5.1]]){
   const y=height(x,z),base=[x,z,y-.18],fork=[x+.15,z,y+h*.45]
   limb(base,fork,.145,.104)
   for(let i=0;i<9;i++){
    const rad=1.55*(1-i/13),end=[x+cos(i*2.4)*rad,z+sin(i*2.4)*rad,y+h*(.64+i*.046)]
    limb(fork,end,.055,.022)
    form(...end,1.57,1.3,1.41,[0x345132,0x607c37,i%2?0x85a047:0x759741],8)
   }
   obstacle([[-.16,-.16],[.16,-.16],[.16,.16],[-.16,.16]].map(([r,d])=>[r+x,d+z]),-7959020-Math.round(-z))
 }
 // Footway behind the two stop rows. Keep the boarding lane open.
 const slab=(u,v,h)=>[...plaza79.arm(u,v),h]
 for(let i=0;i<45;i++){
   const u=-6.4+26*i/45,b=u+26/45
   for(let j=0;j<6;j++){
    const v=22.67+.54*j
    face(slab(u,v,.136),slab(b-.01,v,.136),slab(b-.01,v+.53,.136),slab(u,v+.53,.136),j===2?0xceac62:[0xb9b4a9,0xababa5,0xaca79a][(i*7+j)%3])
   }
 }
 for(const [x,z,w] of [[-36,-22,1.38],[-37.8,-21,.79],[-41,16,1.24],[-37.5,19.4,.9],[-56,-27,1.5],[-38,-48,1.15]]){
   form(x,z,height(x,z)+.18,w,w*.76,w*.67,rock)
 }
 for(const [x,z,r,n]of [[-37,-27,2.6,8],[-39,-48,1.9,5],[-36,16,2.4,8],[-51,-27,3,8],[-52,9,2,5],[-36,1,1.9,5],[-56,-14,2.7,6],[-60,-23,2.5,6]]){
   for(let j=0;j<n;j++){
     const u=x+r*cos(j*2.4)*random(),v=z+r*sin(j*2.4)*random(),s=.68+random()*.69
     if(rim(u,v)>s)form(u,v,height(u,v)+s*.25,s,s,.75*s,hedge)
   }
 }
 for(let i=0;i<105;i++){
   const z=-41+.59*i,x=-32.2+.046*z+.38*sin(z*.27)
   form(x,z,height(x,z)+.15,.86,.61,.32,hedge,5)
   for(let j=0;j<3;j++){
     const a=x+.96*random()-.46,b=z+.5*random()
     form(a,b,height(a,b)+.44,.27,.23,.15,j%2?[0x792656,0xa93865,0xd36ba1]:[0x743660,0x9a447f,0xc05a9b],4)
   }
 }
 // Keep the end bay outside the separately modeled stop.
 const walk=[[-43,-89],[-34.1,-94.4]]
 const axis=(a,b,q,y)=>{const [r,d]=a,[s,t]=b,L=hypot(s-r,t-d);return [r+(d-t)*q/L,d+(s-r)*q/L,y]}
 for(const [a,b] of [[walk[0],walk[1]],[[-72.6,-58.4],[-69.3,-63.2]]]){
   const L=hypot(a[0]-b[0],a[1]-b[1])
   for(let j=0;j<L;j+=1.8){
     const u=mix(a,b,j/L),v=mix(a,b,min(1,(j+1.8)/L))
     face(axis(u,v,-.75,.087),axis(u,v,.75,.087),axis(v,u,-.75,.087),axis(v,u,.75,.087),paving,mat,.5,min(1.8,L-j)/3,0,j/3)
     beam(axis(u,v,.79,0),axis(v,u,-.79,0),.036,.10,.14,0xaaa99d)
   }
 }
 // Splayed glazed enclosure at the southern tip. Closed decorative portal.
 const frame=0xa9bbc2,A=[-47,19.7],B=[-40.3,23.2],P=(i,s,h)=>axis(mix(A,B,i),mix(A,B,i+.1),s,h)
 const foot=[P(0,-1.43,0),P(0,1.43,0),P(1,1.43,0),P(1,-1.43,0)]
 obstacle([...foot,foot[0]],-7959010)
 const roof=t=>3.3-1.65*t
 for(let j=0;j<6;j++){
   const u=j/6,v=(j+1)/6,y=roof(u),z=roof(v)
   for(const s of [-1.43,1.43]){
     beam(P(u,s,0),P(v,s,0),0,.55,.18,0xa6aaa8)
     face(P(u,s,.42),P(v,s,.42),P(v,s,z),P(u,s,y),0x4b92a9,shiny)
     beam(P(u,s*1.11,.04),P(v,s*1.11,.04),.35,1.3,.048,0x82b4bc,shiny)
     beam(P(u,s*1.11,.04),P(v,s*1.11,.04),1.3,1.38,.08,frame)
     beam(P(u,s*1.11,.04),P(u+.01,s*1.11,.04),.06,1.36,.08,frame)
     beam(P(u,s,0),P(u+.011,s,0),.5,y,.09,frame)
     beam(P(u,s,y),P(v,s,z),-.08,.06,.11,frame)
   }
   face(P(u,-1.43,y),P(v,-1.43,z),P(v,1.43,z),P(u,1.43,y),0x42879d,shiny)
   beam(P(u,-1.43,y),P(u,1.43,y),-.03,.04,.09,frame)
 }
 for(const i of [0,1]){
   face(P(i,-1.43,.1),P(i,1.43,.1),P(i,1.43,roof(i)),P(i,-1.43,roof(i)),0x2c5666)
   beam(P(i,-1.44,roof(i)),P(i,1.44,roof(i)),0,.1,.16,frame)
 }
 finish()
})()


 root.fixed108=1;scene.add(root)
 return root
})()

 const wards=D.wards, gold=0xffca46, mint=0x29f9cd
 const panel=$('planner37'),info=$('info37'),receipt=$('receipt37'),origin=$('origin37'),target=$('target37')
 const lodges=[
 ['pd',0,'팔달문 남측',449026144],['hg',0,'행궁동 화서문로',6636240402],['rail',0,'수원역 광장 앞',14345078669],['civic',0,'수원시청역',13739090271],['gw',0,'권선로 서측',4714709224],['suwest',0,'수성로 서측',448866848],['jang',0,'정조로 북측',13719169733],
 ['yt',1,'광교사거리',13739111094],['lake',1,'광교중앙로',8642473969],['sd',1,'신동 상가거리',4634055759],['mang',1,'망포역 인근',11477114250],['bong',1,'봉영로',1829424906],['east',1,'동탄원천로 동측',7768491486],
 ['kw',2,'권선구청',10733936141],['terminal',2,'수원버스터미널',5352452455],['bridge',1,'매탄권선역사거리',matan35.node],['road',2,'권선로',518571600],['west',2,'서수원도서관',5385011681],
 ['ja',3,'장안구청',2110472389],['stadium',3,'수원종합운동장',11273433046],['station',3,'성균관대역 앞',presets[start19.station]?.node||495951428],['jo',3,'조원로',2105579378],['sunorth',3,'수성로 북측',11193138088],['book',3,'북수원도서관',5313409418]
 ].map(([id,w,label,node])=>({id,w,label,node,p:N[node]})).filter(q=>q.p&&steps.get(q.node)?.length)
 const by=id=>lodges.find(l=>l.id===id)
 const pairs={gw:'east',suwest:'sunorth',sunorth:'suwest',pd:'hg',hg:'pd',civic:'road',rail:'pd',yt:'lake',lake:'yt',sd:'mang',mang:'sd',kw:'west',ja:'stadium',bridge:'east',terminal:'road',stadium:'ja',station:'book',road:'civic'}
 const names=['팔달구','영통구','권선구','장안구']
 for(const select of [origin,target]){
  if(select===origin)select.add(new Option('지금 내 위치','here'))
  for(const [w,name] of names.entries()){
   let g=document.createElement('optgroup');g.label=name
   for(const a of lodges.filter(o=>o.w===w))g.append(new Option(name.slice(0,2)+'　'+a.label,a.id))
   select.append(g)
  }
 }
 let board='',goal=null,job=null,wait=0,nav=null,tip='',until=0,off=0,reroute=0,plan=null,history=[],safeTime=0,clock=0,detour=null,jump=null,wasKey=0
 const notice=(msg,n=3.4)=>{tip=msg;until=clock+n}
 const blocked=()=>panel.open||info.open||receipt.open||econ37.modal
 const clear=()=>{keys={};t0=performance.now();if(document.activeElement?.tagName==='BUTTON')document.activeElement.blur()}
 const show=dlg=>{clear();if(!dlg.open)dlg.showModal()}
 function leave(dlg){if(dlg.open)dlg.close();clear()}
 const ward=()=>wards[R[segments[edge].i][0]],pathDist=a=>a.reduce((u,e)=>u+e.L,0)
 const lane=e=>{const w=R[e.i][3];return R[e.i][4]?0:w<3.5?.22:Math.min(1.55,w*.39)}
 function project(e){
  const v=segments[e.k],m=bound((x-v.a[0])*v.dx+(z-v.a[1])*v.dz,0,v.L)
  return e.s===1?m:v.L-m
 }
 function oriented(){
   const v=segments[edge],s=R[v.i][4]||Math.sign(sin(yaw)*v.dx-cos(yaw)*v.dz)||1
   return steps.get(s>0?v.v:v.u)?.find(t=>t.k===edge&&t.s===s)
 }
 function pathHere(to,last93=null){
  const e=oriented();if(!e)return null
  const r=route(e.to,to,e,last93)
  if(!r||!legalPath25([e,...r.path]))return null
  return {path:[e,...r.path],d:e.L-project(e)+r.d,fromM:project(e)}
 }
// Passenger stops follow the OUTSIDE edge of the directed carriageway. These are
 // game stopping envelopes, independent of free-driving and fuel collision rules.
 const stopRadius57=20
 const passenger57=(()=>{
   const W=1.135,L=2.441, cross=new Map()
   // Only use at-grade crossings, and keep separate strips separate across a refuge.
   for(const [i,,bars]of D.zebra){
     if(R[i]?.[5])continue
     for(const corners of bars){
       const X=corners.map(p=>p[0]),Z=corners.map(p=>p[1])
       const a=Math.min(...X),b=Math.max(...X),c=Math.min(...Z),d=Math.max(...Z)
       for(let u=Math.floor((a-4)/cell);u<=Math.floor((b+4)/cell);u++)
        for(let v=Math.floor((c-4)/cell);v<=Math.floor((d+4)/cell);v++)
         list(cross,u*4000+v).push([(a+b)/2,(c+d)/2,(b-a)/2,(d-c)/2])
     }
   }
   function crossing(X,Z,theta,centerOnly=false){
     const co=cos(theta),si=sin(theta)
     for(const [a,b,w,l]of cross.get(key2(X,Z))||[]){
       const u=a-X,v=b-Z
       if(centerOnly){
         if(abs(u)<=w&&abs(v)<=l)return true
         continue
       }
       if(abs(u*co+v*si)<=W+.24+abs(co)*w+abs(si)*l&&
          abs(u*si-v*co)<=L+.32+abs(si)*w+abs(co)*l)return true
     }
     return false
   }
   function width(e,station,s){
     const t=bound(station/e.L,0,1)
     if(s<0&&e.hs56&&typeof leftHS56==='function')return leftHS56(e,t)
     if(s>0&&(e.i===1365||e.i===118))return e.i===1365?1.86:3
     return typeof sampleWidth56==='function'?sampleWidth56(e,t):e.wa+(e.wb-e.wa)*t
   }
   function ground(e){
     return e&&R[e.i][7]&&R[e.i][5]===0&&e.i!==2547
   }
   function stripe(e,w){
     // Use the rendered flow split where available. On the older fallback
     // corridors use the standard game lane pitch, capped at the curb.
     const count=e.flow41?.[0]+e.flow41?.[1]
     return Math.min(w*(R[e.i][4]?2:1),count?bound(2*w/count,2.65,3.55):3.18)
   }
   // Check the vehicle's actual footprint against the road cross section, including
   // approaches which taper toward a curb. Median-only paint extensions do not
   // widen the passenger stop. A single narrow lane has no second lane to enter.
   function inLane(e,s,X,Z,theta){
     const u=X-e.a[0],v=Z-e.a[1],along=u*e.dx+v*e.dz
     const right=s*(v*e.dx-u*e.dz),w=width(e,along,s)
     const forward=s*(sin(theta)*e.dx-cos(theta)*e.dz)
     if(forward<.93||along<-.4||along>e.L+.4)return false
     const skew=s*(-sin(theta)*e.dz-cos(theta)*e.dx)
     const outer=stripe(e,w)
     if(w-right>outer-.89||w-right<1.1)return false
     for(const a of [-L,L]){
       const d=along+s*(a*forward-W*skew)
       if(right+a*skew+W*forward>width(e,d,s)+.025)return false
       if(right+a*skew-W*forward<Math.max(-width(e,d,-s)-.025,w-outer-.22))return false
     }
     if(e.face56&&typeof onCarriage56==='function'&&!onCarriage56(e.face56,X,Z))return false
     return true
   }
   function clearBody(X,Z,Y,theta,k){
     const e=segments[k],dx=X-e.a[0],dz=Z-e.a[1],t=bound((dx*e.dx+dz*e.dz)/e.L,0,1)
     const dist=hypot(dx-e.dx*t*e.L,dz-e.dz*t*e.L)
     return !NW.contact(X,Z,Y,theta,k)&&!wall23(X,Z,Y,theta)&&!lot24(X,Z,Y,theta)&&
       !window.median44.blocked(X,Z,Y,theta)&&!window.levels38?.blocked?.(X,Z,Y,theta,k)&&
       !streams40.blocked(X,Z,{alt:Y,id:k,t,dist},e,theta)&&
       !impact38.check(X,Z,Y,theta,.01,k)&&!impact38.check(X,Z,Y,theta,-.01,k)
   }
   function junction(e,X,Z,centerOnly=false){
     for(const k of [e.v,e.u]){
       const legs=adjacent22.get(k)
       const q=N[k],d=abs((X-q[0])*e.dx+(Z-q[1])*e.dz)
       if(!legs||d>24)continue
       if(legs.length<3){
         if(d<3.3&&legs.some(v=>abs(v.vx*e.dx+v.vz*e.dz)<.9))return true
         continue
       }
       if(d<(centerOnly?3.5:7))return true
       for(const turn of steps.get(k)||[]){
         const side=segments[turn.k]
         if(side.i===e.i||!ground(side)||abs(side.dx*e.dx+side.dz*e.dz)>.82)continue
         if(d<(side.v===k?side.wa:side.wb)+(centerOnly?0:L+.45))return true
       }
     }
     return false
   }
   function locate(path,m,begin,end){
     if(!path?.length||!Number.isFinite(m+begin+end))return null
     const start=[]
     let total=0
     for(const e of path){start.push(total);total+=e.L}
     begin=Math.max(0,begin);end=Math.min(end,total)
     if(begin>end)return null
     const anchor=bound(m,begin,end)
     // Probe in increasing distance from the preferred stop. Never fall back
     // to a center lane or to a flyover just because the curb is obstructed.
     for(let j=0;j<=2*Math.ceil(Math.max(end-anchor,anchor-begin)/2);j++){
       const d=anchor+(j%2?-(j+1):j)
       if(d<begin-1.9999||d>end+1.9999)continue
       const along=bound(d,begin,end)
       let i=0
       while(i+1<path.length&&start[i+1]<=along)i++
       const step=path[i],e=segments[step.k],s=step.s
       if(!ground(e)||R[e.i][4]*s<0)continue
       const distance=along-start[i],station=s>0?distance:e.L-distance
       if(station<.15||station>e.L-.15)continue
       const w=width(e,station,s)
       if(w<1.21)continue
       const taper=Math.max(0,w-Math.min(width(e,station-2.5,s),width(e,station+2.5,s)))
       const margin=Math.min(w,stripe(e,w)/2+Math.min(.17,taper/2))
       const p=sample([step],distance,w-margin)
       if(abs(p.y)>.1||junction(e,p.x,p.z)||crossing(p.x,p.z,p.yaw))continue
       if(!inLane(e,s,p.x,p.z,p.yaw)||!clearBody(p.x,p.z,p.y,p.yaw,p.edge))continue
       const match=near(p.x,p.z,p.y,p.edge)
       if(!match||match.id!==p.edge||abs(match.alt-p.y)>.1)continue
       return {...p,lane57:s,half57:Math.min(1.38,margin-.1),halfL57:4.25,along57:along,index57:i,offset57:w-margin}
     }
     return null
   }
   // Split ways and short curve segments must not behave like separate stops.
   // Follow only the straight continuation, never snap to a parallel carriageway.
   function follows(k,s,to,dir){
     let left=stopRadius57+3
     for(let n=0;n<20&&left>0;n++){
       const a=segments[k],node=s>0?a.u:a.v
       let next=null,best=.78
       for(const step of steps.get(node)||[]){
         const b=segments[step.k]
         if(step.k===k||!ground(b))continue
         const dot=s*step.s*(a.dx*b.dx+a.dz*b.dz)
         if(dot<=best)continue
         if(adjacent22.get(node)?.length>2&&R[a.i][6]!==R[b.i][6]&&R[a.i][1]!==R[b.i][1])continue
         next=step;best=dot
       }
       if(!next)return false
       if(next.k===to)return next.s===dir
       k=next.k;s=next.s;left-=next.L
     }
     return false
   }
   // Placement still tests a whole taxi. At play time the marker is only a
   // landmark. Read the lane at the taxi's centre, including bends and tapers.
   function check(target){
     const reject=reason=>({ok:false,reason})
     if(!target?.lane57)return reject('승하차 구역으로 이동하세요')
     const e=segments[edge]
     if(!ground(e)||abs(y-target.y)>.5)return reject('안내된 지상 차도로 이동하세요')
     const s=edge===target.edge?target.lane57:Math.sign(e.dx*sin(target.yaw)-e.dz*cos(target.yaw))
     if(!s||R[e.i][4]*s<0||edge!==target.edge&&
       !follows(target.edge,target.lane57,edge,s)&&!follows(edge,s,target.edge,target.lane57))
       return reject('승하차 표시와 같은 도로로 이동하세요')
     if(s*(e.dx*sin(yaw)-e.dz*cos(yaw))<=0)return reject('진행 방향을 확인하세요')
     const u=x-e.a[0],v=z-e.a[1],along=u*e.dx+v*e.dz
     const w=width(e,along,s),curb=w-s*(v*e.dx-u*e.dz)
     if(along<-.8||along>e.L+.8||curb<0||curb>stripe(e,w)||
       (e.face56&&typeof onCarriage56==='function'&&!onCarriage56(e.face56,x,z)))
       return reject('맨 오른쪽 차로로 이동하세요')
     if(junction(e,x,z,true)||crossing(x,z,yaw,true))return reject('교차로와 횡단보도를 피해 정차하세요')
     return {ok:true,reason:''}
   }
   return {locate,check}
 })()
 function stopAt(path,m,begin,end){return passenger57.locate(path,m,begin,end)}
 function eligible57(target){return passenger57.check(target)}

function* phoneRoute57(start,end,approach37=null){
 let Q=[],best=new Map(),state=0;
 function push(row){let k=Q.length;while(k>0){let h=(k-1)>>1;if(Q[h].cost<=row.cost)break;Q[k]=Q[h];k=h}Q[k]=row}
 function pop(){const first=Q[0],last=Q.pop();if(Q.length){let k=0;while(k*2+1<Q.length){let c=k*2+1;if(c+1<Q.length&&Q[c+1].cost<Q[c].cost)c++;if(Q[c].cost>=last.cost)break;Q[k]=Q[c];k=c}Q[k]=last}return first}
 push({cur:start,cost:0,d:0,prev:null,e:approach37,state:approach37?transition25(empty25,approach37):empty25});
 let batch=0;while(Q.length){if(++batch%48===0)yield;
  let r=pop();if(r.cur===end){const path=[];for(let p=r;p?.e;p=p.prev)path.unshift(p.e);if(approach37&&path[0]===approach37)path.shift();if(!legalPath25(path))throw Error('경로 제약 검증 실패');return {path,d:path.reduce((m,q)=>m+q.L,0)}}
  if(r.prev&&best.get(r.id)!==r.d)continue;
  for(const e of steps.get(r.cur)||[]){
   if(routingReview.has(R[e.i][1])||!allow(r.e,e))continue;const state=transition25(r.state,e)
   if(!state)continue
   const id=routeKey25(e,state)
   // Prefer full-width arterials and avoid needlessly threading through alleys.
   const v=R[e.i],narrow=v[3]<3.5,small=v[8]==='living_street'
   let penalty=e.L*(small?1.85:narrow?.65:0)
   if(r.e&&r.e.i!==e.i){
    const A=segments[r.e.k],B=segments[e.k]
    const heading=(A.dx*B.dx+A.dz*B.dz)*r.e.s*e.s
    // Songjeong-ro 187beon-gil corner: use the wider approach when available.
    if(e.from===2105579389&&heading<.6)penalty+=760
    if(heading<.8)penalty+=heading<-.55?58:narrow?26:13
   }
   const d=r.d+e.L+penalty
   if(best.has(id)&&d>=best.get(id))continue
   best.set(id,d);push({cur:e.to,d,state,id,cost:d+len(N[e.to],N[end]),prev:r,e})
  }
 }return null
}
// Runs inside startCab37 so a phone booking, a street pickup and the route planner
// all use the same directed graph, passenger, clock, meter and receipt.
const calls57=(()=>{
 const limit=18
 let incoming=null,pending=null,due=4,expanded=false,enabled=true,serial=0,lastTo=''
 const display=phone57.create({accept,skip,toggle})
 // Exercise the real HUD in an inert layer while loading. No simulated trip or offer.
 window.primePhone108=()=>{
  const elm=$('dispatch57'),pane=$('depart56'),prior=pane.style.opacity
  const metering=document.body.classList.contains('metering77')
  const filter=elm.querySelector('.d57-progress i')
  if(filter)filter.style.willChange='transform'
  elm.inert=true;elm.setAttribute('aria-hidden','true')
  pane.style.opacity='.999';elm.style.willChange='transform'
  function frame(seconds){
   const offer=seconds>0
   document.body.classList.toggle('metering77',!offer)
   display.draw({mode:offer?'offer':'ride',expanded:offer,clock:'12:00',pickup:'수원역',destination:'팔달문',fare:'5,000원',pickupDistance:'120 m',tripDistance:'2 km',limit:18,seconds})
  }
  frame(18)
  return {frame,release(){
   display.draw(state());elm.inert=false;elm.removeAttribute('aria-hidden')
   pane.style.opacity=prior;document.body.classList.toggle('metering77',metering)
   delete window.primePhone108
  }}
 }

 function busy(){return !!(detour||job?.phone||board==='하차'||econ37.state().aboard)}
 function canUse(){return started&&!paused&&!document.hidden&&!blocked()}
 function reset(delay=6){
  incoming=pending=null
  due=clock+delay
  expanded=false
 }
 function toggle(){
  if(!canUse())return
  expanded=!expanded
  sync()
 }
 function skip(){
  if(!canUse()||busy())return
  if(incoming)reset(7)
  else{
   enabled=!enabled
   reset(enabled ? .1 : 0)
   notice(enabled?'전화 콜을 다시 받아요':'전화 콜을 껐어요 · 길가 승차는 계속 가능해요')
  }
  sync()
 }
 // Distance to a fixed pickup on the original route, even if the taxi kept moving.
 function lead(o){
  const here=oriented()
  if(!here)return null
  const i=o.path.findIndex((e,k)=>k<=o.origin.index57&&e.k===edge&&e.s===here.s)
  if(i<0)return null
  let along=project(here)
  for(let j=0;j<i;j++)along+=o.path[j].L
  return {meters:o.origin.along57-along,index:i}
 }
 function connect(o){
  const leg=lead(o)
  if(leg&&leg.meters>=-o.origin.range57)return o.path.slice(leg.index,o.origin.index57+1)
  const first=o.path[o.origin.index57],r=pathHere(first.from)
  if(!r?.path?.length)return null
  const joined=[...r.path,...o.path.slice(o.origin.index57,o.dest.index57+1)]
  if(!legalPath25(joined))return null
  return [...r.path,first]
 }
 function accept(){
  if(!canUse()||busy()||!incoming||clock>=incoming.expires)return false
  const o=incoming,path=connect(o)
  if(!path?.length||!legalPath25(path)){
   reset(2);notice('경로가 바뀌어 가까운 콜을 다시 찾고 있어요');sync();return false
  }
  // No start(), teleport, key reset, brake, charge or meter operation at acceptance.
  reset()
  job={phone:true,from:o.from,to:o.to,origin:o.origin,dest:o.dest,route:o.path,trip:o.trip}
  board='승차'
  setRoute(path,o.origin)
  nav=checkNav()
  notice('콜 수락 · '+o.from.label+' 오른쪽 끝 차로로 이동하세요',3.8)
  sync()
  return true
 }
 function key(){
  if(!canUse())return
  if(incoming){accept();return}
  if(busy()){toggle();return}
  if(!enabled)enabled=true
  if(!pending)due=clock
  expanded=true;sync()
 }
 // An offer uses a real path from the current oriented road edge. Sample a pickup
 // farther along this path, then another curb stop on the approach to a named hub.
 function* seek(){
  const here=oriented()
  if(!here||!legalPath25([here]))return null
  const at=project(here),source=[x,z]
  const sorted=lodges.map(to=>({to,d:len(source,to.p)})).filter(q=>q.d>375)
   .sort((a,b)=>+(a.d<720)-+(b.d<720)||a.d-b.d).slice(0,9)
  // Alternate between nearby destinations. Never offer the same destination twice if avoidable.
  const first=serial++%Math.min(5,sorted.length||1)
  const order=sorted.slice(first).concat(sorted.slice(0,first)).sort((a,b)=>+(a.to.id===lastTo)-+(b.to.id===lastTo))
  for(const {to} of order){
   const r=yield* phoneRoute57(here.to,to.node,here)
   if(!r?.path.length){yield;continue}
   const path=[here,...r.path],d=pathDist(path)
   if(!legalPath25(path)||d-at<300){yield;continue}
   const wanted=at+Math.min(115+serial%4*34+abs(drive.speed())*6,(d-at)*.37)
   const a=stopAt(path,wanted,at+55,Math.min(at+370,d-155))
   if(!a){yield;continue}
   yield
   const b=stopAt(path,d-28,Math.max(a.along57+110,d-175),d-4)
   if(!b||b.along57-a.along57<100){yield;continue}
   a.range57=b.range57=Math.min(stopRadius57,hypot(a.x-b.x,a.z-b.z)*.45)
   const road=R[segments[a.edge].i]
   const nearest=lodges.reduce((best,l)=>len(l.p,[a.x,a.z])<len(best.p,[a.x,a.z])?l:best,lodges[0])
   const label=!road[6]?nearest.label+' 인근':road[6]!==to.label?road[6]:
    road[6]+' '+(abs(sin(a.yaw))>abs(cos(a.yaw))?(sin(a.yaw)>0?'동행':'서행'):(cos(a.yaw)>0?'북행':'남행'))
   const from={id:'phone',label,p:[a.x,a.z],node:path[a.index57].from,w:road[0]}
   return {path,origin:a,dest:b,from,to,trip:b.along57-a.along57,approach:a.along57-at}
  }
  return null
 }
 function tick(){
  if(busy()){if(incoming||pending)reset();return}
  if(!enabled)return
  if(incoming){
   if(clock>=incoming.expires){if(window.service72?.expired(incoming.origin))notice('다른 택시가 콜을 받았어요',3);reset(6);return}
   const pos=lead(incoming)
   if(pos&&pos.meters< -incoming.origin.range57){reset(2);return}
   return
  }
  if(clock<due||wait>0)return
  pending??=seek()
  // Route requests share the main solver rules and yield under load.
  const deadline=performance.now()+1.7
  do{
   const part=pending.next()
   if(part.done){
    pending=null
    const candidate=part.value,check=candidate&&lead(candidate)
    if(!candidate||!check||check.meters<20){due=clock+2.5;return}
    lastTo=candidate.to.id
    incoming={...candidate,expires:clock+limit}
    expanded=true
    break
   }
  }while(performance.now()<deadline)
 }
 function state(){
  const stat=econ37.state()
  const mode=detour?'detour':board==='하차'?'ride':job?.phone?'pickup':incoming?'offer':!enabled?'off':job?'street':'waiting'
  const a=detour||mode==='off'?null:incoming||job,passenger=mode==='ride',offer=mode==='offer'
  const trip=a?.trip??(a?.dest?.along57-a?.origin?.along57)
  const pickup=a?.origin,walk=offer?lead(a)?.meters:nav?.remaining
  const km=Number.isFinite(trip)?Math.max(0,trip):0
  const fare=passenger?stat.fare:km?rules.rate(stat.car.kind,stat.seconds,1)+rules.units(stat.car.kind,km,0)*rules.rate(stat.car.kind,stat.seconds,0):0
  const pickupDistance=passenger?'탑승 완료':pickup?(walk==null?'직선 '+dist(hypot(x-pickup.x,z-pickup.z)):dist(walk)):''
  const status=offer?(job?'수락하면 승차 위치 변경':'탑승 후 미터 시작'):
    mode==='pickup'?'오른쪽 끝 차로에 정차':mode==='ride'?'승객 탑승 중':
    mode==='street'?'길가 승차 안내 중':mode==='off'?'길가 승차 가능':mode==='detour'?'주유소 안내 중':'근처 승객을 찾고 있어요'
  return {mode,expanded,hidden:blocked()||!started,disabled:paused||document.hidden,clock:stat.clock,
   pickup:a?.from?.label||'',destination:a?.to?.label||'',pickupDistance,
   tripDistance:passenger&&nav?dist(nav.remaining):km?dist(km):'',
   seconds:incoming?Math.max(0,Math.ceil(incoming.expires-clock)):0,limit,status,fare:fare?money(fare):''}
 }
 let last=''
 function sync(){
  const view=state(),fingerprint=Object.values(view).join('|')
  if(last!==fingerprint){last=fingerprint;display.draw(view)}
 }
 return {tick,key,state,sync,reset,accept,skip}
})()

 function make(from,to){
   if(!to||!from)return null
   let r=from.id==='here'?pathHere(to.node):route(from.node,to.node)
   if(!r?.path.length||r.d<70)return null
   return {...r,from,to}
 }
 function cancel(){
  calls57.reset(4);econ37.cancel();goal=job=nav=detour=null;board='';currentRoute=[];wait=off=0
 }
 function setRoute(path,to){
  currentRoute=path;goal=to;off=0;reroute=clock+1;wait=0
 }
 function begin(q,stand77=null){
   if(!q?.path?.length)return false
   const p=q.path,from=q.from,to=q.to
   let skip=q.fromM||0
   const save={x,z,y,yaw,edge,curr,back,paused,currentRoute,issue,keys,jump,history,speed:drive.speed(),flip:$('flip').disabled}
   if(from.id!=='here'){
    const preset={title:from.label,node:from.node,end:to.node}
    if(stand77)preset.pose=stand77
    if(!start(preset,1))return false
    let found=p.findIndex(v=>v.k===edge)
    if(found>=0)skip=pathDist(p.slice(0,found))+project(p[found])
    history=[];jump={x,z,y,yaw,edge}
   }
   const d=pathDist(p)
   // Leave room to cross a wide approach before the first street fare.
   const v0=segments[edge],across=abs((x-v0.a[0])*v0.dz-(z-v0.a[1])*v0.dx)
   const lead57=bound(22+5*Math.max(0,Math.min(v0.wa,v0.wb)-across-1.6),25,77)
   const a=(stand77&&stopAt(p,skip+7,skip+4,skip+10))||stopAt(p,skip+lead57,skip+10,Math.min(d-38,skip+lead57+32))||
     stopAt(p,skip+21,skip+8,Math.min(d-35,skip+170))
   const lower=Math.max(skip+34,(a?.along57??skip)+14)
   const b=stopAt(p,d-18,Math.max(lower,d-58),d-3)||
     stopAt(p,d-13,Math.max(lower,d-175),d-2)
   if(!a||!b){
     if(from.id!=='here'){
       ;({x,z,y,yaw,edge,curr,back,paused,currentRoute,issue,keys,jump,history}=save)
       drive.reset(save.speed);$('flip').disabled=save.flip
     }
     return false
   }
   // Keep the two stops distinct on very short fares.
   a.range57=b.range57=Math.min(stopRadius57,hypot(a.x-b.x,a.z-b.z)*.45)
   cancel();job={from,to,origin:a,dest:b,route:p,standby77:stand77?{x,z}:null};board='승차'
   let i=a.index57
   setRoute(p.slice(0,i+1),a);paused=false;clear();notice('노란 표시 근처 오른쪽 끝 차로에 정차하세요',4)
   return true
 }
 function viaBridge(){
  return make(by('bridge'),{id:'baek',node:matan35.end,label:'백년교 건너편',p:N[matan35.end]})
 }
 function fromCurrent(){return {id:'here',node:oriented()?.to,label:R[segments[edge].i][6]||ward(),p:[x,z]}}
 function recommence(){
  const here=fromCurrent()
  const sorted=lodges.filter(l=>len(l.p,here.p)>200).sort((a,b)=>len(here.p,a.p)-len(here.p,b.p))
  for(const l of sorted.slice(0,9)){
   let q=make(here,l);if(q&&begin(q))return true
  }
  notice('운행 지도에서 출발 위치를 선택해 주세요.');planner()
 }
 function resumeJob(){
  if(!job){goal=null;currentRoute=[];return}
  setRoute(job.route,board==='승차'?job.origin:job.dest)
  reroute=0;replan()
 }
 function nearGoal(){return goal&&hypot(goal.x-x,goal.z-z)<(detour ? 4.8 : (goal.range57??stopRadius57))&&abs(y-goal.y)<.9}
 function progress93(s){
   let length=0,best=Infinity,left=0,start=0
   const points=s.waypoints
   for(let i=points.length-1;i>=1;i--){
    const [a,b]=points[i-1],u=points[i][0]-a,v=points[i][1]-b,l=hypot(u,v)
    const t=bound(((x-a)*u+(z-b)*v)/(l*l||1),0,1)
    const d=hypot(x-a-t*u,z-b-t*v)
    if(d<best){best=d;left=length+l*(1-t);start=i}
    length+=l
   }
   const inside=best<2.65&&Math.abs(y)<.15
   return {start:inside?start:0,left:inside?left:length,length,inside}
 }
 function replan(){
  if(detour&&progress93(detour).inside&&currentRoute.length)return
  if(!goal||nearGoal()&&(detour||eligible57(goal).ok))return
  const old=segments[goal.edge],allowed=R[old.i][4],opts=[]
  for(const s of [1,-1]){
    if(allowed*s<0||detour?.direction&&detour.direction!==s||!detour&&goal.lane57&&s!==goal.lane57)continue
    const src=s===1?old.v:old.u
    const f=steps.get(src)?.find(a=>a.k===goal.edge&&a.s===s)
    if(!f)continue
    const r=pathHere(src,detour?f:null)
    if(edge===goal.edge&&oriented()?.s===s){
      const [gx,gz]=detour?detour.base:[goal.x,goal.z],dir=((gx-x)*old.dx+(gz-z)*old.dz)*s
      if(dir>0)opts.push({path:[f],d:dir})
    }
    if(r&&legalPath25([...r.path,f])){
      opts.push({path:[...r.path,f],d:r.d+len([goal.x,goal.z],N[src])})
    }
  }
  if(opts.length){opts.sort((a,b)=>a.d-b.d);currentRoute=opts[0].path}
  off=0;reroute=clock+2.5
 }
 function park(){
   if(!goal||detour||!job||!stopped57()||wait<1.05)return
   if(board==='승차'){
    if(!econ37.board())return
    calls57.reset()
    board='하차'
    const idx=job.origin.index57,end=job.dest.index57
    setRoute(job.route.slice(Math.max(idx,0),end<idx?undefined:end+1),job.dest)
    if(!currentRoute.some(e=>e.k===edge))replan()
    notice('승차 완료　·　'+job.to.label+' 방면')
   }else{
    const s=econ37.state(),paid=econ37.finish()
    calls57.reset(5)
    $('won37').textContent=money(paid)
    $('ride37').textContent=job.from.label+'　→　'+job.to.label
    $('stat37').textContent=dist(s.metres)+' 운행　·　보유금 '+money(econ37.state().cash)
    job=goal=null;currentRoute=[];board='';wait=0;until=0;drive.reset(0);show(receipt)
   }
 }
 function checkNav(){
   if(!goal||!currentRoute.length)return null
   let closest=Infinity,at=0,along=0,remaining=0
   for(let j=0;j<currentRoute.length;j++){
    const e=currentRoute[j],s=segments[e.k],m=project(e),t=(e.s>0?m:e.L-m)/e.L
    const h=s.a[2]+(s.b[2]-s.a[2])*t
    const l=hypot(x-s.a[0]-s.dx*t*e.L,z-s.a[1]-s.dz*t*e.L,3*(h-y))-(edge===e.k?.9:0)
    if(l<closest){closest=l;at=j;along=m}
   }
   const seq=currentRoute.slice(at),e=seq[0],v=segments[e.k]
   const end=seq.at(-1)
   const last=segments[end.k]
   let cut=end.k===goal.edge?bound(((N[end.to][0]-goal.x)*last.dx+(N[end.to][1]-goal.z)*last.dz)*end.s,0,end.L):0
   remaining=Math.max(hypot(goal.x-x,goal.z-z),pathDist(seq)-along-cut)
   if(detour&&end.k===goal.edge){
     const progress=progress93(detour),[X,Z]=detour.base
     cut=bound(((N[end.to][0]-X)*last.dx+(N[end.to][1]-Z)*last.dz)*end.s,0,end.L)
     remaining=progress.inside?progress.left:Math.max(0,pathDist(seq)-along-cut)+progress.length
   }
   let span=e.L-along,turn=0,distance=remaining,next=''
   for(let j=1;j<seq.length&&span<Math.min(230,remaining-6);j++){
    const a=seq[j-1],b=seq[j],A=segments[a.k],B=segments[b.k]
    const rad=Math.atan2((A.dx*B.dz-A.dz*B.dx)*a.s*b.s,(A.dx*B.dx+A.dz*B.dz)*a.s*b.s)
    if(abs(rad)>.5&&((steps.get(a.to)||[]).length>=2||R[a.i][6]!==R[b.i][6]||abs(rad)>.95)){
       turn=abs(rad)>2.45?2:Math.sign(rad);distance=span;next=R[b.i][6];break
    }
    span+=b.L
   }
   const wrong=(v.dx*sin(yaw)-v.dz*cos(yaw))*e.s<-.45
   return {seq,along,remaining,turn,distance,next,away:closest>R[e.i][3]+4||(wrong&&abs(drive.speed())>2),wrong}
 }
 const ring=new T.Group(),markMat=new T.MeshBasicMaterial({color:gold,transparent:true,opacity:.93,side:T.DoubleSide,depthWrite:false})
 const pad=new T.Mesh(new T.RingGeometry(4.46,4.94,56),markMat)
 pad.rotation.x=-PI/2;ring.add(pad)
 const glow=new T.Mesh(new T.CircleGeometry(4.48,52),markMat.clone())
 glow.rotation.x=-PI/2;glow.material.opacity=.12;ring.add(glow)
 const beacon=new T.Mesh(new T.ConeGeometry(.61,1.1,7),markMat)
 beacon.rotation.x=PI;ring.add(beacon);scene.add(ring)
 const dots=new T.InstancedMesh(new T.BoxGeometry(.18,.028,1.6),markMat,78),dummy=new T.Object3D()
 dots.frustumCulled=false;scene.add(dots)
// Open chevrons identify the stop without suggesting a precise parking box. The round marker
// remains solely for fuel detours. World axes: local -Z forward, +X right.
const stopBay57=new T.Group()
ring.add(stopBay57)
const bayFill57=markMat.clone()
bayFill57.opacity=.14
const bayUnit57=new T.PlaneGeometry(1,1)
function stripe57(px,pz,w,l,angle=0,mat=markMat){
 const stripe=new T.Mesh(bayUnit57,mat)
 stripe.rotation.set(-PI/2,angle,0,'YXZ')
 stripe.scale.set(w,l,1)
 stripe.position.set(px,mat===markMat ? .013 : 0,pz)
 stopBay57.add(stripe)
}
for(const sign of [-1,1]){
 for(const z of [-.55,0,.55]){
  stripe57(.4*sign,z,.94,.18,-sign*.46,bayFill57)
  stripe57(.4*sign,z,.92,.083,-sign*.46)
 }
}
window.previewMarker108=(x,y,z)=>{
 const visible=[ring,stopBay57,pad,glow].map(o=>o.visible),pos=ring.position.clone()
 ring.visible=stopBay57.visible=pad.visible=glow.visible=true
 ring.position.set(x,y+.1,z)
 return ()=>{ring.position.copy(pos);[ring,stopBay57,pad,glow].forEach((o,i)=>o.visible=visible[i])}
}
function displayStop57(color){
 const curb=!detour&&!!goal?.lane57
 pad.visible=glow.visible=!curb
 stopBay57.visible=curb
 if(curb){
  stopBay57.rotation.y=-goal.yaw
  stopBay57.scale.set(goal.half57,1,goal.halfL57)
  bayFill57.color.setHex(color)
  bayFill57.opacity=wait>0 ? .42 : .18
 }
}

 function routeView(){
   ring.visible=!!goal&&!(job?.standby77&&!detour);dots.count=0
   if(!ring.visible)return
   if(!goal)return
   const color=board==='하차'&&!detour?mint:gold
   markMat.color.setHex(color);glow.material.color.setHex(color)
   displayStop57(color);ring.position.set(goal.x,goal.y+(detour ? .22 : .11),goal.z)
   beacon.position.y=2.75+.24*sin(clock*3)
   if(!nav)return
   const max=Math.min(170,nav.remaining-5)
   for(let m=3;m<max;m+=5.7){
      const a=sample(nav.seq,nav.along+m)
      const r=R[segments[a.edge].i],offset=r[4]?0:r[3]<3.5?.22:Math.min(1.55,r[3]*.39)
      const s57=segments[a.edge],blend57=bound((48-(nav.remaining-m))/33,0,1)
      let lane57=offset
      if(!detour&&goal.lane57&&s57.i===segments[goal.edge].i&&cos(a.yaw-goal.yaw)>.82){
       const t57=bound(((a.x-s57.a[0])*s57.dx+(a.z-s57.a[1])*s57.dz)/s57.L,0,1)
       const w57=typeof sampleWidth56==='function'?sampleWidth56(s57,t57):s57.wa+(s57.wb-s57.wa)*t57
       lane57+=blend57*(Math.max(0,w57-1.59)-offset)
      }
      dummy.position.set(a.x+cos(a.yaw)*lane57,a.y+.195,a.z+sin(a.yaw)*lane57)
      dummy.rotation.y=-a.yaw;dummy.updateMatrix();dots.setMatrixAt(dots.count++,dummy.matrix)
   }
   dots.instanceMatrix.needsUpdate=true
 }
 // Draw the navigation trace above the live, rotating street map.
 function mini(){
  if(!goal)return
  const c=$('map').getContext('2d',{willReadFrequently:true}),h=goal.x-x,v=goal.z-z
  let u=(cos(yaw)*h+sin(yaw)*v)*1.5,w=(cos(yaw)*v-sin(yaw)*h)*1.5
  const scale=Math.max(1,abs(u)/196,w/102,-w/224)
  c.save();c.setTransform(1,0,0,1,215+u/scale,242+w/scale)
  c.fillStyle=board==='하차'&&!detour?'#35f7cc':'#ffca48';c.strokeStyle='#142531';c.lineWidth=4
  c.beginPath();if(scale>1){c.rotate(Math.atan2(w,u));c.moveTo(12,0);c.lineTo(-9,-10);c.lineTo(-9,10);c.closePath()}else c.arc(0,0,10,0,2*PI)
  c.fill();c.stroke();c.restore()
 }
 let sceneTime=-10,seenWeather=false,flurry=null,snow=false
 const ambient=scene.children.find(m=>m.isHemisphereLight)
 const lights=new T.PointLight(0xffefdd,0,32,1.7);scene.add(lights)
 function light(){
  const h=econ37.state().seconds/3600
  let day=bound(Math.min(h-5.5,20-h)/2.25,0,1)
  if(snow)day*=.8
  lights.position.set(x+6*sin(yaw),y+3,z-6*cos(yaw))
  if(abs(day-sceneTime)<.001&&seenWeather===snow)return
  seenWeather=snow;sceneTime=day;lights.intensity=(1-day)*17
  if(ambient)ambient.intensity=.65+day*1.03
  sun.intensity=.28+day*(snow?1.12:2.02)
  sun.color.setHex(day>.13&&day<.88?0xffbf90:day>.88?0xffdeb0:0x9fc2f2)
  sky.material.uniforms.night37.value=1-day
  scene.fog.color.setHex(0x263c56).lerp(new T.Color(snow?0xcfdce4:0xdddeda),day)
  scene.fog.density=snow?.007:.00335
 }
 function weather(){
  snow=!snow;$('weather37').textContent=snow?'눈 끄기':'눈 켜기'
  if(!flurry){
    const p=new Float32Array(3600)
    for(let i=0;i<p.length;i++)p[i]=(Math.random()-.5)*(i%3===1?24:58)
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3))
    flurry=new T.Points(g,new T.PointsMaterial({color:0xffffff,size:.073,transparent:true,opacity:.8,depthWrite:false}))
    scene.add(flurry)
  }
  flurry.visible=snow
 }
function screen37(w,h,mw,mh,x,y,z){
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 const mesh=new T.Mesh(new T.PlaneGeometry(mw,mh),new T.MeshBasicMaterial({map}))
 mesh.position.set(x,y,z);cabin.add(mesh)
 const q=canvas.getContext('2d')
 q.textAlign='center';q.textBaseline='middle'
 return {q,map}
}
const gauges=screen37(960,320,.474,.158,0,-.254,-.705)
const meter=screen37(600,266,.276,.122,.428,-.23,-.716)
let speed123,gear123,fare123,board123,text123,receipt123
function lettering(q,t,x,y,size,color='#f8fbff'){
 q.font='bold '+size+'px "Segoe UI","Malgun Gothic",sans-serif';q.fillStyle=color;q.fillText(t,x,y)
}
function instruments(v){
 const state37=econ37.state(),onboard=state37.aboard,fare=state37.fare
 const text=detour?'주유 안내':job?job.to.label:'자유주행'
 const speed=round(abs(v)*3.6),reverse=v<-.1
 // The two canvases have independent inputs and texture lifetimes.
 if(speed123!==speed||gear123!==reverse){
 speed123=speed;gear123=reverse
 const q=gauges.q
 q.fillStyle='#07121e';q.fillRect(0,0,960,320)
 for(let i of [0,1]){
  const cx=i?738:222,cy=159
  let a=PI*.73,b=PI*2.27,t=i?Math.min(1,.11+speed/124):speed/120
  q.lineWidth=10
  for(let ratio of [1,t]){
   q.beginPath();q.arc(cx,cy,139,a,a+(b-a)*ratio);q.strokeStyle=ratio===1?'#334053':i?'#ffb854':'#54dfe3';q.stroke()
  }
  for(let j=0;j<=30;j++){
   let step=a+(b-a)*j/30,r=j%5?119:104
   q.beginPath();q.moveTo(cx+cos(step)*r,cy+sin(step)*r);q.lineTo(cx+cos(step)*129,cy+sin(step)*129)
   q.strokeStyle='#ebf4f6';q.lineWidth=3;q.stroke()
   if(!(j%5))lettering(q,j*(i?.2:4),cx+cos(step)*86,cy+sin(step)*86,20)
  }
  let angle=a+(b-a)*t
  q.beginPath();q.moveTo(cx,cy);q.lineTo(cx+cos(angle)*106,cy+sin(angle)*106)
  q.lineWidth=6;q.strokeStyle='#ff6944';q.stroke()
  lettering(q,i?'×1000':'km/h',cx,248,22)
 }
 lettering(q,v<-.1?'R':'D',385,62,32,'#77ebed')
 lettering(q,speed,480,76,81)
 lettering(q,'km/h',480,132,22,'#99c6d8')
 gauges.map.needsUpdate=true
 }
 if(fare123===fare&&board123===onboard&&text123===text&&receipt123===receipt.open)return
 fare123=fare;board123=onboard;text123=text;receipt123=receipt.open
 const q=meter.q;q.fillStyle='#101d29';q.fillRect(0,0,600,266)
 q.fillStyle=onboard?'#126758':'#a33a2e';q.fillRect(14,15,158,68)
 lettering(q,receipt.open?'정산':onboard?'운행':'빈차',94,47,39)
 lettering(q,text,381,48,Math.min(40,345/text.length))
 lettering(q,'₩ '+fare.toLocaleString(),300,164,99,'#ffcc67')
 q.fillStyle='#435467';q.fillRect(40,238,520,3)
 meter.map.needsUpdate=true
}
function wheelSet(car){return ['FrontL','FrontR','RearL','RearR'].map(name=>car.getObjectByName(name))}
function spin(list,travel,steer){
 for(let i=0;i<4;i++){
  const r=list[i].rotation
  r.order='YXZ'
  r.x=(r.x-travel/.364)%(PI*2)
  r.y=i<2?-steer:0
 }
}
const wheels=wheelSet(taxi)
const steering=cabin.getObjectByName('Steering'),wipers=['WiperL','WiperR'].map(p=>cabin.getObjectByName(p))
const cabLight=new T.PointLight(0xffedda,.14,1.9,1)
cabLight.position.set(-.11,.16,-.14);cabin.add(cabLight)
 const neutral107=new T.PointLight(0xffedda,0,1.9,1)
 neutral107.name='Exterior light slot';neutral107.visible=false;scene.add(neutral107)
 const beforeLight107=scene.onBeforeRender
 scene.onBeforeRender=function(...args){
   neutral107.visible=!(cabin.visible&&inside)
   beforeLight107.apply(this,args)
 }
 // Taxi-mounted blind-side views. Keeps the vehicle model visible only in the auxiliary pass.
 const wings77=(()=>{
   const root=new T.Group()
   root.name='Door mirrors';cabin.add(root)
   const glassShape=new T.Shape()
   glassShape.moveTo(-.498,.135)
   glassShape.bezierCurveTo(-.497,.224,-.4,.24,-.24,.24)
   glassShape.bezierCurveTo(.02,.24,.24,.225,.402,.142)
   glassShape.bezierCurveTo(.506,.09,.51,-.079,.465,-.17)
   glassShape.bezierCurveTo(.429,-.23,.325,-.238,.16,-.237)
   glassShape.lineTo(-.28,-.214)
   glassShape.bezierCurveTo(-.49,-.2,-.51,-.092,-.498,.135)
   const stemShape=new T.Shape()
   stemShape.moveTo(-.68,-1.02);stemShape.lineTo(-.59,-.105);stemShape.lineTo(-.41,-.02)
   stemShape.lineTo(-.075,-.18);stemShape.lineTo(-.38,-.28);stemShape.lineTo(-.48,-.66);stemShape.lineTo(-.35,-1.02)
   const bezel=new T.ShapeGeometry(glassShape,12)
   const back=new T.ShapeGeometry(stemShape)
   function trim(color){return new T.MeshBasicMaterial({color,side:T.DoubleSide,toneMapped:false})}
   const base=trim(0x101319),rim=trim(0x38424d),liner=trim(0x050a10)
   function one(side){
     const shell=new T.Group();root.add(shell)
     function layer(geo,mat,s,offset,dz){
       const m=new T.Mesh(geo,mat)
       m.scale.setScalar(s);m.position.set(0,offset,dz);shell.add(m)
     }
     layer(back,base,1,0,-.019)
     layer(bezel,rim,1.124,-.002,-.014)
     layer(bezel,base,1.11,-.002,-.01)
     layer(bezel,liner,1.045,-.001,-.004)
     const camera=new T.PerspectiveCamera(33,2.08,.35,152)
     const rt=new T.WebGLRenderTarget(256,124,{depthBuffer:true,stencilBuffer:false})
     const lens=bezel.clone(),p=lens.attributes.position,v=lens.attributes.uv
     for(let i=0;i<p.count;i++){
       const u=p.getX(i)+.5
       v.setXY(i,side<0?1-u:u,(p.getY(i)+.24)/.48)
     }
     const silver=new T.MeshBasicMaterial({map:rt.texture,side:T.DoubleSide,color:0xedf8ff})
     layer(lens,silver,1,0,0)
     return {side,camera,rt,shell,stamp:-Infinity,frames:0}
   }
   const list=[one(-1),one(1)]
   let w,h,q,sideIndex=0,enabled=true
   function layout(){
     w=innerWidth;h=innerHeight;q=quality32
     const depth=.354, frustum=2*depth*Math.tan(cam.fov*PI/360)
     const width=Math.min(.139*cam.aspect,.245)*frustum
     for(const a of list){
       const s=a.side
       a.shell.position.set(s*(.491*frustum*cam.aspect-width*.55)+depth*cabin.matrix.elements[8],.031+frustum*.067,-depth)
       a.shell.scale.set(-s*width,width,width)
       const pixels=[224,304,416][q]
       window.look113.side(a.rt,q)
       a.stamp=-Infinity
     }
   }
   function renderView(a,rise){
     const s=sin(yaw),c=cos(yaw),r=a.side,camSide=a.camera
     const tx=x+c*r*1.11+s*.81,tz=z+s*r*1.11-c*.81
     const ty=cam.position.y-.31+rise*.81
     camSide.position.set(tx,ty,tz)
     camSide.lookAt(tx-11*s+4.1*r*c,ty-1.0-rise*11,tz+11*c+4.1*r*s)
     renderer.setRenderTarget(a.rt)
     renderer.render(scene,camSide);window.wingAt106=performance.now()
     a.frames++
   }
   function draw(rise){
     root.visible=enabled&&inside&&innerWidth>=540
     if(!root.visible){for(const a of list)a.stamp=-Infinity;return}
     if(w!==innerWidth||h!==innerHeight||q!==quality32)layout()
     if((paused||blocked())&&list[0].stamp>-Infinity)return
     const now=performance.now(),delay=[174,133,130][quality32]
     const initial=list[0].stamp===-Infinity
     const a=list[sideIndex]
     const pass=window.rhythm106?.pass
     if(!initial&&(pass===2||pass===3||now-a.stamp<delay))return
     const target=renderer.getRenderTarget(),shadow=renderer.shadowMap.autoUpdate,wasTaxi=taxi.visible,wasCabin=cabin.visible
     // Scale the camera-centred sky dome into the short mirror frustum only for this pass.
     const skyScale=sky.scale.x
     try {
       sky.scale.setScalar(.225);sky.updateMatrixWorld(true)
       cabin.visible=false;taxi.visible=true;renderer.shadowMap.autoUpdate=false
       if(initial){
         for(const wing of list){renderView(wing,rise);wing.stamp=now}
         list[1].stamp-=delay/2;sideIndex=1
       }else{
         renderView(a,rise);a.stamp=now;sideIndex=1-sideIndex
       }
     }finally{
       sky.scale.setScalar(skyScale);sky.updateMatrixWorld(true)
       renderer.setRenderTarget(target);renderer.shadowMap.autoUpdate=shadow
       taxi.visible=wasTaxi;cabin.visible=wasCabin
     }
   }
   return {draw,...(test?{list,enable(v){enabled=v}}:{})}
 })()
 let mirrorRise77=0

 // One dashboard for the live route, using the same heading and geometry as the player's map.
 const dashboard77=document.createElement('div')
 dashboard77.id='dash77'
 dashboard77.innerHTML=`
 <button type="button" id="screen77" aria-label="내비게이션 지도 확대">
  <div class="read77"><div class="next77">
   <svg viewBox="0 0 36 36"><path id="arrow77" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
   <b id="turn77"></b></div><strong id="street77"></strong><span id="guide77"></span>
   <div class="fare77"><i id="service77"></i><b id="price77"></b></div>
  </div>
  <div class="maps77"><canvas width="680" height="470" id="chart77"></canvas><span class="where77" id="where77"></span>
  <span class="clock77" id="clock77"></span><small>M</small></div>
 </button>
 <button type="button" id="tank77" aria-label="연료 및 주유소"><strong id="gear77"></strong><b id="velocity77"></b><span>km/h</span><em></em><i id="fuel77"></i></button>`
 $('cab').appendChild(dashboard77)
 $('screen77').onclick=()=>{$('showmap').click();$('screen77').blur()}
 $('tank77').onclick=()=>{$('fuel').click();$('tank77').blur()}
 const controls77=document.querySelector('#cab .controls')
 const options77=document.createElement('button')
 options77.id='options77';options77.type='button';options77.textContent='☰';options77.setAttribute('aria-label','운행 메뉴');options77.title='운행 메뉴'
 controls77.appendChild(options77)
 function show77(on){controls77.classList.toggle('opened77',on);options77.setAttribute('aria-expanded',String(on));options77.textContent=on?'×':'☰'}
 options77.onclick=()=>{show77(!controls77.classList.contains('opened77'));options77.blur()}
 document.addEventListener('pointerdown',e=>{if(!controls77.contains(e.target))show77(false)})
 controls77.addEventListener('click',e=>{if(e.target!==options77&&e.target.closest('button'))show77(false)})
 const landscape77=matchMedia('(min-width: 940px) and (min-height: 560px) and (min-aspect-ratio: 13/10)')
 let active77,wide77,aspect77,prev77='',mapTime77=-100
 function frame77(){
   if(stand77)stand77.visible=(x-stand77.position.x)**2+(z-stand77.position.z)**2<920**2
   const wide=landscape77.matches,active=inside&&wide
   if(active77===active&&wide77===wide&&cam.aspect===aspect77)return
   active77=active;wide77=wide;aspect77=cam.aspect
   document.body.classList.toggle('cockpit77',active)
   document.body.classList.toggle('drive77',wide)
   // Off-centre perspective for the whole cockpit. Preserve verticals, the wheel pivot
   // and the driver's forward vanishing point. No change to the rear or world cameras.
   cabin.matrixAutoUpdate=false
   cabin.updateMatrix()
   cabin.matrix.elements[8]=active?Math.min(.50,.235*cam.aspect):.12
   cabin.matrixWorldNeedsUpdate=true
   show77(false);mapTime77=-100
 }
 let chartCell123,roads123
 function redraw77(){
   const ctx=$('chart77').getContext('2d',{willReadFrequently:true})
   const C=cos(yaw),S=sin(yaw),scale=2.0,ox=340,oy=308
   function px(X,Z){return [ox+scale*(C*(X-x)+S*(Z-z)),oy+scale*(C*(Z-z)-S*(X-x))]}
   ctx.setTransform(1,0,0,1,0,0)
   ctx.fillStyle='#152333';ctx.fillRect(0,0,680,470)
   ctx.save();ctx.translate(ox,oy);ctx.scale(scale,scale);ctx.rotate(-yaw);ctx.translate(-x,-z)
   ctx.lineCap='round';ctx.lineJoin='round'
   NW.minimap(ctx,x,z)
   const bucket123=key2(x,z),roads=[],names=new Map()
   if(chartCell123!==bucket123){
    const seen=new Set()
    for(let u=-3;u<=3;u++)for(let v=-3;v<=3;v++)for(const id of index.get(bucket123+4000*u+v)||[])seen.add(id)
    roads123=Array.from(seen);chartCell123=bucket123
   }
   for(const id of roads123){
     const e=segments[id],r=R[e.i]
     if(!r[7]||Math.abs(e.a[2]-y)>4)continue
     roads.push([e,r])
     if(!r[6]||e.L<8)continue
     const [u,v]=px((e.a[0]+e.b[0])/2,(e.a[1]+e.b[1])/2)
     if(u<90||u>590||v<82||v>367||hypot(u-ox,v-oy)<100)continue
     const score=r[3]+e.L*.04
     if(!names.has(r[6])||names.get(r[6]).score<score)names.set(r[6],{u,v,score})
   }
   for(const pass of [0,1])for(const [e,r] of roads){
     ctx.beginPath();ctx.moveTo(e.a[0],e.a[1]);ctx.lineTo(e.b[0],e.b[1])
     ctx.lineWidth=Math.max(3.8,r[3]*1.96)+(pass?0:2.4)
     ctx.strokeStyle=pass?(r[3]>4?'#667b91':'#435c73'):'#182e41';ctx.stroke()
   }
   window.levels38?.map(ctx,x,z);window.nav72?.mini(ctx)
   if(nav?.seq.length&&goal){
     ctx.beginPath();ctx.moveTo(x,z)
     let left=230
     for(const step of nav.seq){
       const end=step.k===goal.edge&&(!detour||step===nav.seq.at(-1))
       if(end&&detour){
         const {start}=progress93(detour)
         for(const [u,v] of detour.waypoints.slice(start))ctx.lineTo(u,v)
         break
       }
       const p=end?[goal.x,goal.z]:N[step.to]
       ctx.lineTo(p[0],p[1])
       left-=step.L
       if(end||left<0)break
     }
     ctx.lineWidth=9;ctx.strokeStyle='#083879';ctx.stroke()
     ctx.lineWidth=5.6;ctx.strokeStyle='#46d9ff';ctx.stroke()
   }
   ctx.restore()
   ctx.lineWidth=7;ctx.lineJoin='round';ctx.textAlign='center';ctx.textBaseline='middle'
   const placed=[]
   for(const [name,{u,v}] of [...names].sort((a,b)=>b[1].score-a[1].score)){
     if(placed.some(([a,b])=>abs(u-a)<218&&abs(v-b)<88))continue
     ctx.font='bold 26px "Malgun Gothic",sans-serif'
     ctx.fillStyle='#eff7ff';ctx.strokeStyle='#102137'
     ctx.strokeText(name,u,v,170);ctx.fillText(name,u,v,170)
     placed.push([u,v]);if(placed.length>=4)break
   }
   if(goal){
     const [u,v]=px(goal.x,goal.z)
     ctx.fillStyle=detour||board==='승차'?'#ffd365':'#31fdd3'
     ctx.beginPath();ctx.arc(u,v,16,0,Math.PI*2);ctx.strokeStyle='#122739';ctx.stroke();ctx.fill()
   }
   ctx.translate(ox,oy)
   ctx.beginPath();ctx.arc(0,0,45,0,2*PI);ctx.fillStyle='#5abaff40';ctx.fill()
   ctx.beginPath();ctx.moveTo(0,-31);ctx.lineTo(-23,21);ctx.lineTo(0,12);ctx.lineTo(23,21);ctx.closePath()
   ctx.fillStyle='#008dff';ctx.strokeStyle='white';ctx.lineWidth=6;ctx.stroke();ctx.fill()
 }
 function update77(stat,icon,fare){
   
   document.body.classList.toggle('metering77',!!stat.aboard)
   if(!active77)return
   const turn=nav&&nav.turn&&nav.remaining>=38&&!nav.wrong
   const txt=job?.standby77&&!detour?'도착':turn?dist(nav.distance):$('away').textContent
   const location=turn&&nav.next?nav.next:goal?(detour?detour.name:board==='하차'?job?.to.label:job?.from.label):'자유주행'
   const hint=job?.standby77&&!detour?job.to.label+' 방면':turn?(nav.turn===1?'우회전':nav.turn===2?'유턴':'좌회전')+'  ·  '+$('away').textContent+' 남음':$('advice').textContent
   const state=[txt,location,hint,icon,$('road').textContent,stat.clock,stat.aboard,fare,$('gear').textContent,$('speed').textContent,stat.fuel.toFixed(1),stat.cap].join('|')
   if(state!==prev77){
     prev77=state
     $('arrow77').setAttribute('d',arrow[icon])
     label('turn77',txt);label('street77',location||'목적지');label('guide77',hint)
     label('service77',stat.aboard?'운행':'빈차');label('price77',fare)
     label('clock77',stat.clock);label('where77',$('road').textContent||'수원시')
     label('gear77',$('gear').textContent);label('velocity77',$('speed').textContent)
     label('fuel77',stat.type+' '+(stat.fuel===stat.cap?stat.cap:stat.fuel.toFixed(1))+' / '+stat.cap+' L')
     $('tank77').classList.toggle('warn77',stat.low);$('service77').classList.toggle('in77',stat.aboard)
   }
   if(clock-mapTime77>.075||clock<mapTime77){redraw77();mapTime77=clock}
 }


 function camera(s,c,rise){
   mirrorRise77=rise;frame77()
   if(inside){
    steering.rotation.z=-drive.steering()*3.92
    instruments(drive.speed())
    for(let w of wipers)w.rotation.z=snow?-.72*(1-cos(clock*3.15)):0
   }
   let look=(+!!keys.KeyX- +!!keys.KeyZ)*1.12
   if(inside&&look)cam.lookAt(x+13*sin(yaw+look),y+.82+rise*13,z-13*cos(yaw+look))
   if(snow&&flurry){
    flurry.position.set(x,y+7,z);const p=flurry.geometry.attributes.position
    for(let i=1;i<p.array.length;i+=3)p.array[i]=((p.array[i]+12-(clock-wasKey)*3.65+24)%24)-12
    p.needsUpdate=true;wasKey=clock
   }
 }
 // Whole-city map is drawn from the very same segments as navigation.
 const base=document.createElement('canvas');base.width=1100;base.height=880
 const ext=Object.values(N).reduce(([a,b,c,d],[X,Z])=>[Math.min(a,X),Math.min(b,Z),Math.max(c,X),Math.max(d,Z)],[1e9,1e9,-1e9,-1e9])
 const scale=Math.min(1004/(ext[2]-ext[0]),782/(ext[3]-ext[1]))
 const xy=([X,Z])=>[550+(X-(ext[2]+ext[0])/2)*scale,440+(Z-(ext[3]+ext[1])/2)*scale]
 let painted=false
 function big(){
  let c=base.getContext('2d')
  if(!painted){
   c.fillStyle='#102839';c.fillRect(0,0,1100,880)
   for(let w=0;w<4;w++)for(const large of [false,true]){
     c.strokeStyle=large?['#889fb6','#628c9e','#617e99','#73949d'][w]:'#254453'
     c.lineWidth=large?2.75:1.2;c.beginPath()
     for(const e of segments){
       const r=R[e.i];if(r[0]!==w||!r[7]||(r[3]>=4.4)!==large)continue
       c.moveTo(...xy(e.a));c.lineTo(...xy(e.b))
     }
     c.stroke()
   }
   c.fillStyle='#d8ebf6b8';c.font='bold 31px system-ui';c.textAlign='center';c.lineWidth=9;c.lineJoin='round';c.strokeStyle='#102839'
   for(const [w,a,b]of [[0,-475,599],[1,4540,1660],[2,-1930,3310],[3,-1800,-3530]]){
    c.strokeText(wards[w],...xy([a,b]));c.fillText(wards[w],...xy([a,b]))
   }
   painted=true
  }
  c=$('big37').getContext('2d');c.drawImage(base,0,0)
  window.nav72?.city(c,xy)
  if(plan){
   c.lineJoin='round';c.beginPath();c.moveTo(...xy(plan.from.p))
   for(let e of plan.path)c.lineTo(...xy(N[e.to]))
   c.lineWidth=12;c.strokeStyle='#0c2633';c.stroke();c.lineWidth=6;c.strokeStyle='#3bffda';c.stroke()
  }
  for(const a of [...lodges,fromCurrent()]){
    const [u,v]=xy(a.p),start=origin.value===a.id,end=target.value===a.id
    c.beginPath();c.arc(u,v,start||end?15:8,0,PI*2)
    c.fillStyle=start?'#ffcc56':end?'#2bfac9':'#e3edf6'
    c.fill();c.lineWidth=4;c.strokeStyle='#0c2331';c.stroke()
  }
  const [u,v]=xy([x,z]);c.save();c.translate(u,v);c.rotate(yaw)
  c.beginPath();c.moveTo(0,-20);c.lineTo(-12,12);c.lineTo(0,7);c.lineTo(12,12);c.closePath()
  c.lineWidth=3;c.strokeStyle='#09212d';c.stroke();c.fillStyle='white';c.fill();c.restore()
  c.font='bold 22px system-ui';c.textAlign='center';c.lineWidth=8;c.lineJoin='round'
  c.strokeStyle='#102130'
  for(const a of [by(origin.value)||fromCurrent(),by(target.value)])if(a){
   const [u,v]=xy(a.p),X=bound(u,115,985),Y=v+(a.id===target.value?40:-25)
   c.fillStyle=a.id===target.value?'#54f7da':'#ffcf62'
   c.strokeText(a.label,X,Y);c.fillText(a.label,X,Y)
  }
 }
 function preview(){
  const a=origin.value==='here'?fromCurrent():by(origin.value),b=by(target.value)
  plan=make(a,b)
  $('plan37').textContent=(plan?dist(plan.d)+'　·　'+(new Set(plan.path.map(e=>R[e.i][0])).size)+'개 구 통과':'다른 목적지를 선택해 주세요.')+(job?'\n콜 변경 시 현재 운행은 정산되지 않아요.':'')
  $('take37').disabled=!plan
  $('take37').textContent=job?'이 콜로 변경':'콜 받기'
  $('free37').textContent=a?.id==='here'?'현재 위치에서 자유주행':'출발지로 이동해 자유주행'
  big()
 }
 function planner(){
  origin.value='here'
  const p=lodges.filter(l=>len(l.p,[x,z])>130).sort((a,b)=>len(a.p,[x,z])-len(b.p,[x,z]))[0]
  target.value=job?.to?.id&&by(job.to.id)?job.to.id:p.id
  $('more37').open=false;show(panel);preview()
 }
 $('big37').onclick=e=>{
  const r=e.currentTarget.getBoundingClientRect(),w=Math.min(r.width,r.height*1.25),h=w*.8
  const u=(e.clientX-r.left-(r.width-w)/2)*1100/w,v=(e.clientY-r.top-(r.height-h)/2)*880/h
  const closest=lodges.map(a=>[a,len(xy(a.p),[u,v])]).sort((a,b)=>a[1]-b[1])[0]
  if(closest[1]<105){target.value=closest[0].id;preview()}
 }
 origin.onchange=target.onchange=preview
 $('take37').onclick=()=>{
   if(!begin(plan)){$('plan37').textContent='정차할 수 있는 다른 경로를 선택해 주세요.';return}
   leave(panel)
 }
 function free(sel,dir=1){
   if(sel&&!start(sel,dir)&&!start(sel,-dir)){notice('이 위치에서 출발할 수 없어요.');return false}
   cancel();history=[];jump={x,z,y,yaw,edge};paused=false;clear();leave(panel);notice('자유주행　·　Enter 다음 콜　/　M 지도');return true
 }
 function freeHub(h){
   if(!h)return free()
   const q=lodges.find(l=>l.node!==h.node&&len(h.p,l.p)>170&&route(h.node,l.node))
   return q&&free({title:h.label,node:h.node,end:q.node})
 }
 $('free37').onclick=()=>freeHub(by(origin.value))
 $('go').onclick=()=>free(presets[+$('pick').value])
 $('flip').onclick=()=>free(curr,-back)
 $('next37').onclick=()=>{leave(receipt);recommence()}
 $('keep37').onclick=()=>{leave(receipt);notice('자유주행　·　Enter 다음 콜　/　M 지도')}
 $('showmap').onclick=$('routes').onclick=planner
 const open=(id)=>{if(!blocked()){clear();econ37.open(id)}}
 $('cars').onclick=()=>open('garage')
 $('fuel').onclick=()=>open('fuel')
 $('nearest37').onclick=()=>{leave(panel);open('fuel')}
 $('rates37').onclick=()=>{leave(info);open('meter')}
 $('weather37').onclick=weather
 $('help37').onclick=()=>show(info)
 for(const b of document.querySelectorAll('.close37'))b.onclick=()=>leave(b.closest('dialog'))
 document.addEventListener('close',clear,true)
 window.addEventListener('fuelNav37',e=>{
   clear();calls57.reset();detour=e.detail
   if(!detour){resumeJob();return}
   const a=detour;goal={x:a.x,z:a.z,y:0,edge:a.edge}
   currentRoute=[];replan();notice('주유소 경로 안내　·　펌프에서 F')
 })
 // A recovery uses the last known clear point, never a shortcut to the destination.
 function recover(){
   const s=history.length?history[Math.max(0,history.length-3)]:jump
   if(!s)return
   ;({x,z,y,yaw,edge}=s);drive.reset(0);keys={};issue='';replan();notice('가까운 주행 위치로 복귀했어요.')
 }
 function checkpoint(){
  const e=segments[edge],r=R[e.i]
  const t=bound((x-e.a[0])*e.dx+(z-e.a[1])*e.dz,0,e.L)
  if(hypot(x-e.a[0]-e.dx*t,z-e.a[1]-e.dz*t)>r[3]-.35||NW.contact(x,z,y,yaw,edge))return
  if(history.length&&len([history.at(-1).x,history.at(-1).z],[x,z])<3)return
  const s=r[4]||Math.sign(e.dx*sin(yaw)-e.dz*cos(yaw))||1
  history.push({x,z,y,yaw:Math.atan2(s*e.dx,-s*e.dz),edge})
  if(history.length>7)history.shift()
 }
 onkeydown=e=>{
  if(e.altKey||e.metaKey||e.ctrlKey)return
  const k=e.code
  if(blocked()){
    if(info.open&&k==='KeyM')return
    if(k==='KeyJ'&&panel.open&&!e.repeat&&window.nav72&&goal){e.preventDefault();leave(panel);window.nav72.detour();return}
    if(!e.repeat&&((k==='KeyM'&&panel.open)||(k==='KeyH'&&info.open)))leave(panel.open?panel:info)
    else if(k==='Enter'&&receipt.open&&!e.repeat){e.preventDefault();$('next37').click()}
    return
  }
  if(e.target?.tagName==='SELECT')return
  if(!e.repeat){
    if(k==='Space'&&!paused&&job?.standby77&&!detour)job.standby77=null
    if(k==='KeyT'){e.preventDefault();calls57.key();return}
    if(k==='KeyC')inside=!inside
    if(k==='Escape'){show77(false);return}
    if(k==='KeyM'){planner();return}
    if(k==='KeyH'){show(info);return}
    if(k==='KeyV'){open('garage');return}
    if(k==='KeyF'||k==='F2'){e.preventDefault();open('fuel');return}
    if(k==='KeyQ')qualityNext32()
    if(k==='KeyN')weather()
    if(k==='KeyJ'&&window.nav72){e.preventDefault();window.nav72.detour();return}
    if(k==='KeyR')recover()
    if(k==='Enter'){e.preventDefault();if(!job&&!detour)recommence();else planner();return}
  }
  if(['KeyW','KeyS','KeyA','KeyD','Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(k)){
   e.preventDefault();if(paused)return
  }
  keys[k]=true
 }
 onkeyup=e=>keys[e.code]=false
 function stopped57(){
   if(job?.standby77){
     if(!keys.Space&&hypot(x-job.standby77.x,z-job.standby77.z)<1)return false
     job.standby77=null
   }
   return !!goal&&!!job&&!detour&&abs(drive.speed())*3.6<.5&&nearGoal()&&eligible57(goal).ok
 }
 function tick(dt,m){
   clock+=dt;spin(wheels,drive.speed()<0?-m:m,drive.steering());const speed=abs(drive.speed())*3.6
   econ37.tick(dt,m,speed)
   if(clock>safeTime){checkpoint();safeTime=clock+.9}
   nav=checkNav()
   off=(nav?.away||goal&&!nav)?off+dt:0
   if(off>1.35&&clock>reroute)replan()
   calls57.tick()
   if(stopped57()){
     wait+=dt;if(wait>=1.05)park()
   }else wait=0
 }
 const arrow={0:'M18 30V6m-9 9 9-9 9 9',1:'M9 30V18Q9 12 15 12H30M22 4l8 8-8 8','-1':'M27 30V18Q27 12 21 12H6m8-8-8 8 8 8',2:'M28 30V14a10 10 0 0 0-20 0V25m-6-6 6 6 6-6',s:'M18 3v28m-9-9 9 9 9-9',n:'M9 26L27 8M11 8h16v16'}
 function label(id,v){const e=$(id);if(e.textContent!==v)e.textContent=v}
 let zone='',lastRoad='',zoneSince=0,pendingZone=''
 function draw(){
  // A single intersecting road must not flicker the fare HUD across a ward seam.
  const here=ward()
  if(!zone||jump&&x===jump.x&&z===jump.z){zone=here;lastRoad=$('road').textContent}
  if(pendingZone!==here){pendingZone=here;zoneSince=clock}
  if(clock-zoneSince>.58||here===zone){zone=here;lastRoad=$('road').textContent}
  label('name',zone);label('road',lastRoad)
  const stat=econ37.state()
  nav=checkNav();routeView();if(!(inside&&landscape77.matches))mini();light();window.look113.light(stat.seconds/3600,snow)
  calls57.sync()
  let close=nearGoal(),turn=nav?.turn||0
  let task='자유주행',hint='Enter 다음 콜',text='',icon='n',amount='M 지도'
  if(goal){
    const m=nav?.remaining??hypot(goal.x-x,goal.z-z)
    amount=dist(m);icon=m<38?'s':turn
    task=detour?detour.name:board==='승차'?(job.from.id==='here'?'근처 승객':job.from.label)+' · 승차':job.to.label+' · 하차'
    hint=detour&&econ37.state().canFuel?'정차 완료 · F 주유':(detour?m<55||hypot(detour.base[0]-x,detour.base[1]-z)<45:m<38)?(detour?(detour.service?'측도 진입 · 노란 화살표':detour.through?'노란 화살표 진입 · 청록색 면에 정차':'진입 후 정차 · 후진 출차'):'오른쪽 끝 차로에 정차'):nav?.wrong?'진행 방향 확인':turn?dist(nav.distance)+' 뒤 '+({1:'우회전','-1':'좌회전',2:'유턴'})[turn]:'경로 따라 직진'
    if(board==='승차'&&!detour&&m<39&&!close)text='목적지　'+job.to.label
    if(close){
     if(detour)text='주유 구역에서 정차 후 F'
     else{
       const alignment=eligible57(goal)
       text=!alignment.ok?alignment.reason:wait?board+'까지　'+Math.max(0,1.05-wait).toFixed(1)+'초':'여기서 멈추면 '+board+'할 수 있어요'
     }
   }else if(!detour&&m<28)text='표시 근처 오른쪽 끝 차로에 정차하세요'

    if(nav?.away&&off>.4)text='경로를 다시 찾고 있어요'
  }
  if(window.touchText107){hint=window.touchText107(hint);amount=window.touchText107(amount)}
  label('task',task);label('away',amount);label('advice',hint)
  $('arrow').setAttribute('d',arrow[icon])
  document.querySelector('.ride').style.setProperty('--tone',board==='승차'||detour?'var(--gold)':'var(--aqua)')
  label('gear',drive.speed()<-.05?'R':'D')
  label('time37',stat.clock);label('n37',stat.aboard?'미터':stat.count+'건');label('meter37',money(stat.aboard?stat.fare:stat.cash))
  label('litre',stat.type+'　'+stat.fuel.toFixed(2)+' / '+stat.cap+' L')
  $('bar37').style.width=100*stat.fuel/stat.cap+'%';$('bar37').style.background=stat.low?'var(--gold)':'var(--aqua)'
  if(!text&&stat.low)text='저연료　'+stat.range.toFixed(1)+' km　·　F 주유소'
  if(clock<until&&!close&&(!goal||detour||hypot(x-goal.x,z-goal.z)>28))text=tip
  if(issue)text=issue+'　·　후진 또는 R 복귀'
  else if(window.impact83?.prompt())text=impact83.prompt()
  if(booms58.loc.some(b=>b.wait>0&&!b.clear&&Math.hypot(x-b.X,z-b.Z)<10))text='차단봉 열리는 중　·　초록불에 진입'
  else if(issue==='차단봉이 열릴 때까지 기다려 주세요')text='주차장 진입 가능'
  if(job?.standby77&&!detour&&!issue)text=calls57.state().mode==='offer'?'Space 승강장 승차　·　T 콜 수락':'Space 승강장 승차　·　전화 콜 대기 가능'
  if(stat.empty)text='연료 소진　·　F 긴급 연료'
  if(stat.canFuel)text='F　주유하기'
  if(paused)text=''
  if(window.touchText107)text=window.touchText107(text,paused,inside)
  label('prompt37',blocked()?'':text)
  update77(stat,icon,money(stat.fare||0))
 }
 // Exits 5 and 6 flank the official stop. Offset along the game road to the station-side lane.
 const param=new URLSearchParams(location.search)
 const explicit77=param.get('from')||(param.get('start')==='civic'?'civic':document.body.dataset.start)
 const from=explicit77||'rail'
 function departRail77(){
   const rail=by('rail')
   if(!rail||!dest)return false
   const feeder=steps.get(4969500882)?.find(e=>e.to===rail.node&&R[e.i][1]===775219811)
   if(!feeder||feeder.L<30)return false
   const onward=route(rail.node,dest.node,feeder)
   if(!onward?.path.length)return false
   const path=[feeder,...onward.path]
   if(!legalPath25(path))return false
   const seg=segments[feeder.k],along=feeder.L-22.5
   const pt=sample([feeder],along,Math.max(0,R[feeder.i][3]-1.73))
   if(NW.contact(pt.x,pt.z,pt.y,pt.yaw,pt.edge))return false
   const origin77={...rail,label:'수원역 택시승강장',node:feeder.from,p:N[feeder.from]}
   return begin({from:origin77,to:dest,path,d:pathDist(path)},{...pt,ri:feeder.i,j:seg.j})
 }

 const spot=by(from),dest=by(param.get('to'))||by(pairs[from]||'pd')
 if(test)select19()
 if(!test||param.has('cab')){
   if(param.has('free')&&spot)freeHub(spot)
   else if(!spot&&start19[from]!==undefined)free(presets[start19[from]])
   else if(!explicit77&&departRail77()){/* first trip ready */}
   else if(!begin(from==='bridge'&&!param.has('to')?viaBridge():make(spot,dest))){
     if(!begin(viaBridge()))free(matan35)
   }
 }
 if(!curr)free(matan35)
 jump={x,y,z,yaw,edge}
 if(curr&&!test&&job?.from?.node!==4969500882)notice('W 가속　·　Space 정차　·　M 운행 지도',6.5)

 return {drawSide114(){wings77.draw(mirrorRise77)},...(test?{wings77}:{}),notice,tick,camera,draw,blocked,planner,begin,make,by,lodges,free,checkNav,park,replan,recommence,
    get phone(){return calls57.state()},get status(){return {board,job,goal,wait,nav,detour}},get time(){return clock}}
}
