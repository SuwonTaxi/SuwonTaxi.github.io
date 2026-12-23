// Outdoor spaces, district-independent. Uses the existing road meshes and their open cuts.
// Source layers are separate from decorative plantings and surface design.
;(()=>{
 'use strict'
 const db=window.landCover17,pa=typeof districtData!=='undefined'
 if(!db||window.outdoor17)return
 const {floor,sin,cos,abs,min,max,hypot,PI,round}=Math
 const seed=(x,z)=>Math.imul((Math.imul(round(x*13),2654435761)^Math.imul(round(z*11),1597334677))>>>0,2246822519)>>>0
 const world=new T.Group;world.name='Outdoor spaces 17';scene.add(world)
 const buildings=pa?districtData.buildings:city.blocks
 const ground=pa?scene.getObjectByName('Paldal_free_ground'):scene.children.find(o=>o.isMesh&&o.material?.map&&o.position.x===4000&&o.position.z===200&&abs(o.position.y+.078)<.002)
 if(!ground)throw Error('FD17 ground mesh not found')
 // One 512 m apron around the camera. The color and detail are sampled in world space.
 const profiles=['#95947a','#797b78','#899063','#adaba2','#b8b4aa','#a1a780','#769053','#a09176','#516d42','#8c9953','#676d6c','#688745','#527c71','#b87858','#bab5aa','#507783','#507d8a']
 const skins=['#a6a398','#a9a599','#aaa89c','#a8a196','#ada89c','#a7a49e','#b3b0aa']
 const skipLarge=[],grid=new Map,propGrid=new Map,barriers=new Map,cols=[]
 const bucket=(m,k,v)=>{const list=m.get(k);if(list)list.push(v);else m.set(k,[v])}
 const key=(i,j)=>i*2048+j
 const bounds=p=>{let x=1e9,z=x,X=-x,Z=-x;for(let i=0;i<p.length;i+=2){x=min(x,p[i]);X=max(X,p[i]);z=min(z,p[i+1]);Z=max(Z,p[i+1])}return [x,z,X,Z]}
 function place(layer,p,r,flags=0,holes=null){
  if(!p||p.length<4)return
  const box=bounds(p),[a,b,c,d]=box
  const o={layer,p,r,flags,holes,box,n:cols.length};cols.push(o)
  if((c-a)*(d-b)>3500000){skipLarge.push(o);return}
  for(let j=floor(b/128);j<=floor(d/128);j++)for(let i=floor(a/128);i<=floor(c/128);i++)bucket(grid,key(i,j),o)
 }
 for(const [id,k,p,holes] of db.zones){
  if(window.water17Data&&(k===15||k===16))continue
  place(k===15||k===16?5:k===14?4:k===10||k===17||k===18?3:0,p.map(v=>v*.1),k,id,holes.map(a=>a.map(v=>v*.1)))
 }
 if(window.water17Data)for(const [i,[outer,...holes]]of window.water17Data.draw.entries())place(5,outer,15,i,holes)
 for(const [id,k,p] of db.paths)if(k!==6||!window.water17Data)place(6,p.map(v=>v*.1),k,id)
 for(const [id,p,h,lv,kind] of buildings){
  if(p.length<3)continue
  const cap=kind==='commercial'||kind==='retail'||kind==='office'||kind==='public'||kind==='school'||kind==='university'
  place(2,p.flat(),cap?10:kind==='apartments'?6.8:4.3,id)
 }
 if(pa){
  for(const b of scenery)if(b.p?.length>2&&b.type!=='roof')place(2,b.p.flat(),3.8,b.id||0)
  for(const e of network.draw16||network.connected)if(!e.back)place(1,[...e.A,...e.B],e.half,e.id)
 }else{
  for(const e of allEdges)if(e.r.level===0&&e.y===0&&e.Y===0)place(1,[e.x,e.z,e.X,e.Z],e.r.half,e.r.id)
 }
 const bankSkip=new Set(window.water17Data?.skipDecor||[])
 const props=db.decor.map(([kind,u,v,az,single],i)=>{
  const X=u*.1,Z=v*.1,a=az*.01,h=seed(X,Z),p={i,kind,x:X,z:Z,h,a,single,c:cos(a),s:sin(a)}
  if(bankSkip.has(i)){p.removed=true;return p}
  bucket(propGrid,key(floor(X/64),floor(Z/64)),p)
  // Low vegetation and painted parking stalls remain traversable.
  const half=({1:[.17,.17],3:[1.72,.74],4:[.93,.38],5:[.91,2.12],7:[1.65,.64],8:[1.85,.61],10:[2.14,.92],11:[1.85,.84],12:[1.37,1.37]})[kind]
  if(half){p.half=half;bucket(barriers,key(floor(X/32),floor(Z/32)),p)}
  return p
 })
 function nearby(X,Z,r,apply){
  for(let i=floor((X-r)/64);i<=floor((X+r)/64);i++)for(let j=floor((Z-r)/64);j<=floor((Z+r)/64);j++){
   const rows=propGrid.get(key(i,j));if(rows)for(const p of rows)if(abs(p.x-X)<r&&abs(p.z-Z)<r)apply(p)
  }
 }
 function blocked(X,Z,yaw,y,ox,oz,scale){
  if(window.waterFence17?.waterBlocked(X,Z,yaw,y,ox,oz))return true
  if(y>1.6||y<-.75)return false
  const ax=cos(yaw),az=sin(yaw),w=1.01*(scale?.x||1),l=2.33*(scale?.z||1)
  for(let i=floor((X-6)/32);i<=floor((X+6)/32);i++)for(let j=floor((Z-6)/32);j<=floor((Z+6)/32);j++){
   const rows=barriers.get(key(i,j));if(!rows)continue
   for(const p of rows){
    const dx=X-p.x,dz=Z-p.z;if(abs(dx)>5.7||abs(dz)>5.7||p.removed)continue
    const c=abs(ax*p.c+az*p.s),s=abs(ax*p.s-az*p.c),[u,v]=p.half
    const depth=(rx,rz)=>min(u+w*c+l*s-abs(rx*p.c+rz*p.s),v+w*s+l*c-abs(rx*p.s-rz*p.c),w+u*c+v*s-abs(rx*ax+rz*az),l+u*s+v*c-abs(rx*az-rz*ax))
    const d=depth(dx,dz)
    if(d<=0||d<depth(ox-p.x,oz-p.z)-.000002)continue
    if(p.kind===1&&abs(drive.speed())>4.5){
      p.removed=true
      fall(p,ax,az,drive.speed())
      refresh=true
    }
    return true
   }
  }
  return false
 }
 const surface=document.createElement('canvas'),q=surface.getContext('2d',{alpha:false})
 const ink=new T.CanvasTexture(surface);ink.colorSpace=T.SRGBColorSpace;ink.generateMipmaps=false;ink.minFilter=T.LinearFilter
 const center=new T.Vector2(),stats={coverage:null,repaints:0,cells:0,models:0,counts:[],material:0,maxPaintMs:0}
 const stroke=(c,w)=>{q.strokeStyle=c;q.lineWidth=w;q.stroke()}
 const fill=c=>{q.fillStyle=c;q.fill('evenodd')}
 function trace(p,closed){
  q.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)q.lineTo(p[i],p[i+1]);if(closed)q.closePath()
 }
 function path(o){q.beginPath();trace(o.p,o.layer!==1&&o.layer!==6);if(o.holes)for(const p of o.holes)trace(p,true)}
 function oval(x,z,r,s,angle,ink){
  q.fillStyle=ink;q.beginPath();q.ellipse(x,z,r,s,angle,0,2*PI);q.fill()
 }
 function axis(o){
  const p=o.p;let best=0,dx=0,dz=0
  for(let i=2;i<p.length;i+=2){
   let a=p[i]-p[i-2],b=p[i+1]-p[i-1],l=a*a+b*b
   if(l>best){best=l;dx=a;dz=b}
  }
  return Math.atan2(dz,dx)
 }
 function court(o,clr){
  const a=axis(o),u=cos(a),v=sin(a),p=o.p;let x=1e8,z=x,X=-x,Z=-z
  for(let i=0;i<p.length;i+=2){
   let A=u*p[i]+v*p[i+1],B=u*p[i+1]-v*p[i]
   x=min(x,A);X=max(X,A);z=min(z,B);Z=max(Z,B)
  }
  if(X-x<6||Z-z<3.5)return
  q.save();q.clip('evenodd');q.rotate(a);q.translate((X+x)/2,(Z+z)/2)
  const w=(X-x)*.5-.44,h=(Z-z)*.5-.44
  if(o.r===11){
    q.fillStyle='#415f2c35'
    for(let i=-w;i<w;i+=9)q.fillRect(i,-h,4.5,h*2)
  }
  if(o.r===14||o.r===4||o.r===3){
   q.fillStyle='#ede5d649'
   for(let i=-w;i<w;i+=5.6)q.fillRect(i,-h,.45,h*2)
   q.fillStyle='#4848404a'
   for(let i=-h;i<h;i+=11.2)q.fillRect(-w,i,2*w,.47)
  }else{
   q.strokeStyle='#f0ebce';q.lineWidth=.205;q.strokeRect(-w,-h,2*w,2*h);q.beginPath();q.moveTo(0,-h);q.lineTo(0,h)
   for(const sign of [-1,1])q.rect(sign*w,-h*.46,-sign*w*.24,h*.92)
   q.moveTo(h*.28,0);q.arc(0,0,h*.28,0,PI*2);q.stroke()
  }
  q.restore()
 }
 function flat(o){
   const r=o.r,n=abs(o.flags)%7
   path(o)
   if(o.layer===1){
    stroke('#6b665a',r*2+6.6);stroke(n===1?'#a48d79':'#988b7e',r*2+6.21)
    stroke('#b2a997',r*2+1.3);stroke('#625f5a',r*2+.05)
   }else if(o.layer===2){
    stroke(skins[n],r);stroke('#8e8980',2.48);stroke('#645e56',1.1);fill('#827d71')
   }else if(o.layer===6){
    const w=[0,1.85,2.1,4.32,4.67,3.8,5,1.46][r]
    stroke(r>2&&r<=4?'#b2aa9b':'#797862',w+.4)
    stroke(['','#c6b9a3','#a0705d','#797975','#717578','#bab5a6','#46747a','#4f6a33'][r],w)
   }else{
    let c=r===17?'#747778':r===18?'#947960':profiles[r]
    if(r===17||r===18)stroke('#ccbda1',.84)
    if(r===2)c=['#959977','#96986e','#8d965e','#8a9157','#939661','#918e66','#8a935d'][n]
    if(r===6||r===9)c=['#718c4a','#799151','#849458','#879852','#6d8849','#89994e','#81955c'][n]
    if(r===10||r===11||r===12||r===14||r===15||r===16)stroke(r===15?'#65785c':'#b3ab95',1.08)
    fill(c)
    if([11,12,14,4,3].includes(r))court(o,c)
    if(r===13)stroke('#c29477',.68)
   }
 }
 const shadeCanvas=document.createElement('canvas');shadeCanvas.width=shadeCanvas.height=96
 {const ctx=shadeCanvas.getContext('2d'),g=ctx.createRadialGradient(48,48,0,48,48,48);g.addColorStop(0,'#141c13aa');g.addColorStop(.44,'#161c1395');g.addColorStop(.82,'#171c1339');g.addColorStop(1,'#16191400');ctx.fillStyle=g;ctx.fillRect(0,0,96,96)}
 function garden(p){
  const k=p.kind,h=p.h%31
  q.save();q.translate(p.x,p.z);q.rotate(p.a)
  if(k===1||k===2){
   const R=k===1?3.55+h*.075:2.42+h*.05
   oval(0,0,R,R*.74,0,'#818451')
   oval(0,0,R-.37,R*.74-.31,0,'#6d844a')
   oval(0,0,1.04,.92,0,'#60513e')
  }
  if(k===3||k===4||k===7||k===8||k>=10){
   if(k>=10){
    q.fillStyle='#706853';q.fillRect(-3.05,-1.99,6.1,3.98)
    q.fillStyle='#b6b1a4';q.fillRect(-2.94,-1.86,5.88,3.72)
   }
   q.fillStyle=k===4?'#b6aa92':'#a69f91';q.fillRect(-2.7,-1.52,5.4,3.06)
   q.fillStyle='#716859';q.fillRect(-2.62,1.32,5.24,.15)
  }
  if(k===5||k===6){
   const M=p.single?1.26:3.78,W=p.single?1.37:3.91,D=p.single?2.77:3
   q.fillStyle='#656866';q.fillRect(-W,-D,2*W,2*D)
   q.strokeStyle='#d2cfbb';q.lineWidth=.16;q.beginPath()
   for(let i=-M;i<=M+.01;i+=2.52){q.moveTo(i,-2.65);q.lineTo(i,2.65)}
   q.moveTo(-M,-2.65);q.lineTo(M,-2.65);q.stroke()
  }
  if(k===9)oval(0,0,3.4,1.62,0,'#818156')
  q.restore()
 }
 function shadow(p){
  if(p.kind===6||p.removed)return
  const k=p.kind,S=k===1?4.52:k===9?1.46:k===5?3.25:2.64
  q.save();q.translate(p.x+(k===1?1.45:.22),p.z+(k===1?1.1:.21));q.rotate(p.a)
  q.globalAlpha=k===9?.32:k===1?.54:.77
  const w=k===5?1.73:S,H=k===1?S:k===5?3.25:S*.55
  q.drawImage(shadeCanvas,-w,-H,w*2,H*2)
  q.restore()
 }
 function repaint(X,Z,quality){
  const tick=performance.now(),W=[1024,1536,2048][quality]
  if(surface.width!==W){surface.width=surface.height=W;ink.dispose()}
  center.set(X,Z)
  const all=[],seen=new Set()
  function take(o){
   if(seen.has(o.n))return;seen.add(o.n)
   const [x,z,X1,Z1]=o.box
   if(x>X+280||z>Z+280||X1<X-280||Z1<Z-280)return
   all.push(o)
  }
  for(const s of skipLarge)take(s)
  for(let i=floor((X-280)/128);i<=floor((X+280)/128);i++)for(let j=floor((Z-280)/128);j<=floor((Z+280)/128);j++){
   const a=grid.get(key(i,j));if(a)for(const o of a)take(o)
  }
  all.sort((a,b)=>a.layer-b.layer||a.n-b.n)
  q.setTransform(W/512,0,0,W/512,W/2-X*W/512,W/2-Z*W/512)
  q.fillStyle='#8b905e';q.fillRect(X-257,Z-257,514,514)
  q.lineJoin='round';q.lineCap='round'
  const local=[];nearby(X,Z,268,p=>local.push(p))
  for(const o of all)if(o.layer<6)flat(o)
  for(const p of local)garden(p)
  for(const o of all)if(o.layer===6)flat(o)
  for(const p of local)shadow(p)
  for(const o of all)if(o.layer===2){path(o);stroke('#2b282422',3.94);stroke('#24241e42',1.58)}
  ink.needsUpdate=true
  stats.coverage=[X,Z,W];stats.repaints++;stats.cells=all.length;stats.maxPaintMs=max(stats.maxPaintMs,performance.now()-tick)
 }

 // Keep terrain alpha holes and base material's weather from the original district.
 const uniform={value:ink},centerUniform={value:center}
 function patch(mat){
  mat.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,{outdoorSheet:uniform,outdoorOrigin:centerUniform,outdoorSnow:sky.material.uniforms.snow,outdoorGrain:{value:grit}})
   shader.vertexShader='varying vec2 land17;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n land17=(modelMatrix*vec4(position,1.)).xz;')
   shader.fragmentShader='varying vec2 land17;uniform sampler2D outdoorSheet;uniform sampler2D outdoorGrain;uniform vec2 outdoorOrigin;uniform float outdoorSnow;\nfloat h17(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}\n'+shader.fragmentShader.replace('#include <color_fragment>',shadeShader)
   stats.material++
  }
  mat.customProgramCacheKey=()=>pa?'yard17pa':'yard17yt'
  mat.needsUpdate=true
 }
 const shadeShader=`
 #include <color_fragment>
 vec2 offset17=land17-outdoorOrigin;
 vec2 uv17=vec2(.5)+offset17*vec2(1.,-1.)/512.;
 vec3 color17=texture2D(outdoorSheet,uv17).rgb;
 float far17=smoothstep(216.,255.,max(abs(offset17.x),abs(offset17.y)));
 vec3 natural17=vec3(.185,.236,.098);
 color17=mix(color17,natural17,far17);
 float grass17=smoothstep(.007,.029,color17.g-color17.r)*smoothstep(.008,.07,color17.g-color17.b);
 float water17=smoothstep(.01,.057,color17.b-color17.r);
 float plaza17=smoothstep(.22,.40,color17.r)*(1.-grass17)*(1.-water17);
 float radius17=length(offset17);
 float near17=1.-smoothstep(55.,143.,radius17);
 float scatter17=texture2D(outdoorGrain,land17*.041).r-.5;
 float fine17=texture2D(outdoorGrain,land17*.67).g-.5;
 float dirt17=texture2D(outdoorGrain,land17*.008).r-.5;
 float hue17=sin(land17.x*.073+sin(land17.y*.061)*1.4)*cos(land17.y*.113);
 vec2 grid17=mat2(.96377,.26673,-.26673,.96377)*land17;
 vec2 stones17=grid17/vec2(1.34,.71);
 stones17.x+=mod(floor(stones17.y),2.)*.5;
 vec2 edge17=abs(fract(stones17)-.5);
 vec2 fw17=max(fwidth(stones17),vec2(.0001));
 vec2 joint17=smoothstep(vec2(.475)-.23*fw17,vec2(.497)+.23*fw17,edge17);
 float slab17=h17(floor(stones17))-.5;
 float cuts17=1.-.31*max(joint17.x,joint17.y)+slab17*.14;
 float pat17=sin(grid17.y*.96+sin(land17.x*.14)*1.6);
 float fineGrain17=h17(floor(land17*22.))-.5;
 float rough17=1.+scatter17*.40+dirt17*.33+fine17*.31+hue17*.056+fineGrain17*.07*near17;
 color17*=clamp(rough17,.57,1.44)*mix(1.,cuts17,plaza17*near17);
 color17=mix(color17,color17*vec3(.96,1.02,.85)*(1.+pat17*.046+.185*hue17+fineGrain17*.22*near17),grass17);
 color17=mix(color17,color17*(1.+.07*sin(land17.x*.88+land17.y*3.17+scatter17*35.)),water17);
 color17=mix(color17,vec3(.68,.707,.72),outdoorSnow*clamp(.66+dirt17*.7+fine17*.25,.12,.94)*(1.-water17));
 diffuseColor.rgb=color17;
 `
 patch(ground.material)
 if(pa)patch(paldalPaint.base)
 // Instanced geometry, including leaf clusters cut out of our own generated foliage atlas.
 const shapes={box:new T.BoxGeometry,ball:new T.IcosahedronGeometry(.5,0),post:new T.CylinderGeometry(.46,.5,1,7),sprig:new T.PlaneGeometry(1,1)}
 const base=new T.MeshLambertMaterial()
 const crownMap=(()=>{
  const cn=document.createElement('canvas');cn.width=cn.height=256
  const g=cn.getContext('2d')
  let n=337
  const rand=()=>((n=Math.imul(n,1664525)+1013904223>>>0)/4294967296)
  for(let i=0;i<160;i++){
   const t=i*2.4,r=96*Math.sqrt(rand()),x=128+sin(t)*r,y=130+cos(t)*r
   const f=round(134+rand()*84-y*.18)
   g.fillStyle='rgb('+f+','+f+','+f+')'
   g.beginPath();g.ellipse(x,y,rand()*17+9,rand()*17+8,t,0,2*PI);g.fill()
  }
  for(let i=0;i<5200;i++){
   const t=rand()*6.28,r=Math.sqrt(rand())*(100+sin(t*9)*5+rand()*14),x=128+sin(t)*r,y=128+cos(t)*r
   const f=round(150+rand()*100-y*.23)
   g.fillStyle='rgb('+f+','+f+','+f+')';g.beginPath();g.ellipse(x,y,1+rand()*3,3+rand()*3,t+rand()*2,0,2*PI);g.fill()
  }
  const tex=new T.CanvasTexture(cn);return tex
 })()
 const leaves=new T.MeshLambertMaterial({map:crownMap,alphaTest:.49,side:T.DoubleSide})
 const batches={},tmp=new T.Object3D
 const mats={box:base,ball:base,post:base,sprig:leaves}
 const shrub=[0x54743a,0x627b40,0x738b3e,0x496331,0x526c37,0x64784b]
 const leafTones=[0x779451,0x859653,0x7c954b,0x9aa85b,0x8e9941,0x647f4e,0x738d45]
 const fleetPaint=[0xd5d6cf,0x56636d,0xe1dfd8,0x374557,0xd4d0c5,0x8f9698,0x22282b,0x9e564d]
 function put(p,type,u,v,y,w,h,l,rgb,angle=0,rx=0,rz=0){
  const layer=batches[type]??={n:0,rows:[],mesh:null}
  const idx=layer.n++,r=layer.rows[idx]??={m:new T.Matrix4,c:new T.Color}
  tmp.position.set(p.x+p.c*u-p.s*v,y,p.z+p.s*u+p.c*v)
  tmp.rotation.set(rx,angle-p.a,rz,'YXZ');tmp.scale.set(w,h,l);tmp.updateMatrix()
  r.m.copy(tmp.matrix);r.c.setHex(rgb)
 }
 function item(p,near,mid){
  if(p.removed)return
  const k=p.kind,h=p.h,r=(h%73)/73,green=shrub[h%6],leaf=leafTones[h%7]
  const box=(u,v,y,w,d,l,c,ang=0,rx=0,rz=0)=>put(p,'box',u,v,y,w,d,l,c,ang,rx,rz)
  const plant=(u,v,y,scale,color)=>{
   put(p,'ball',u,v,y,scale*1.17,.78*scale,scale,color,r)
   if(near){
    for(let i=0;i<3;i++)put(p,'sprig',u,v,y+.085,scale*1.42,scale*1.08,1,leaf,i*1.05+r,-.21)
   }
  }
  if(k===1||k===12){
   if(k===12){
    put(p,'post',0,0,.233,2.64,.43,2.64,0xb4ac99)
    put(p,'post',0,0,.445,2.74,.108,2.74,0xeee4cd)
    put(p,'post',0,0,.503,2.17,.057,2.17,0x604531)
    for(let j=0;mid&&j<8;j++)plant(.7*cos(j*.7854),.7*sin(j*.7854),.65,.61,green)
   }
   const height=3.35+1.7*r,size=3.45+r*2.1
   put(p,'post',0,0,height/2,.29,height,.29,0x63523c)
   if(!mid){put(p,'ball',0,0,height+.87,size,size*.92,size,green,r);return}
   put(p,'ball',0,0,height+.78,size*.73,size*.83,size*.72,green)
   for(let j=0;j<(near?5:3);j++){
    const t=j*2.399+r,c=cos(t),s=sin(t),d=size*(j===0?.06:.234),Z=height+(j===0?1.94:1.22-.19*j)
    if(near&&j)put(p,'post',.48*c,.48*s,height-.53,.116,2.09,.116,0x6a5743,PI/2-t,.56)
    for(let a=0;a<(near?3:2);a++)put(p,'sprig',d*c,d*s,Z,size*.785,size*.75,1,leafTones[(h+(j%3))%7],t+a*1.1,a===0?-.5:.06,r*.24)
   }
   return
  }
  if(k===2||k===9){
   const n=k===2?(near?6:3):3
   for(let i=0;i<n;i++)plant((i-(n-1)*.5)*(near?.58:1),.34*cos(h+i*3),k===2?.44:.16,k===2?1.38+r*.5:.62,shrub[(h+i)%6])
   return
  }
  if(k===5){
   const c=fleetPaint[h%8],H=h%3===1?1.2:1
   box(0,0,.65,1.8,.68,4.23,c)
   box(0,-.12,1.11,1.62,.57*H,2.52,0x2d3e4b)
   box(0,-.22,1.13+.31*H,1.56,.084,2.21,c)
   if(mid){
    for(const j of [-1,1]){
     box(0,.995*j,1.17,1.62,.088,1.05,0x455968,0,j*.49)
     box(.82*j,-.15,1.15,.067,.66,.16,0x191e22)
     box(j*.589,2.114,.83,.55,.155,.082,0xe4e7dd)
     box(j*.59,-2.114,.83,.56,.177,.071,0xbd3c2e)
     for(const s of [-1,1]){
      put(p,'post',.838*j,1.37*s,.339,.655,.231,.655,0x222326,0,0,PI/2)
      if(near)put(p,'post',.96*j,1.37*s,.339,.408,.059,.407,0x939597,0,0,PI/2)
     }
    }
    box(0,2.1,.53,1.08,.152,.082,0x272728)
   }
   return
  }
  if(k===6){
   if(near)for(const i of [-1,1])box(i*.73,-1.78,.081,.52,.142,.16,0x504b41)
   return
  }
  if(k===10){
   for(const a of [-1,1])for(const b of [-1,1]){
    box(a*1.85,b*.81,.18,.28,.36,.28,0x928877)
    box(a*1.85,b*.81,1.36,.118,2.55,.118,0x4d4b42)
   }
   for(const side of [-1,1])box(0,side*.81,2.63,4.24,.17,.16,0x594d3d)
   if(mid)for(let j=-9;j<=9;j++)box(j*.228,0,2.801,.153,.163,2.34,0x96724b)
   else box(0,0,2.8,4.33,.16,2.34,0x92795e)
   for(let j=-1;j<=1;j++)box(j*1.18,0,.27,.154,.54,.52,0x5b5d56)
   for(const side of [-1,1])box(0,side*.156,.542,3.23,.132,.284,0xb98d61)
   box(0,-.25,.879,3.23,.284,.087,0x9a744e)
   return
  }
  if(k===11){
   box(0,0,.23,3.61,.46,1.62,0x968e7d)
   box(0,0,.481,3.68,.1,1.71,0xd6cbb6)
   for(const side of [-1,1]){
    box(0,.634*side,.59,3.38,.12,.323,0x996f45)
    if(near)for(let j=-7;j<=7;j++)box(j*.217,.634*side,.657,.202,.036,.315,0xc09262)
   }
   for(let i=-2;i<=2;i++)plant(i*.602,0,.83,.86,green)
   return
  }
  if(k===4){
   for(const j of [-1,1])box(j*.69,0,.245,.128,.47,.55,0x434840)
   if(mid){
    for(let i=0;i<4;i++)box(0,i*.132-.19,.504,1.83,.094,.11,0x9c7046)
    for(let i=0;i<2;i++)box(0,-.24,.719+i*.152,1.83,.13,.08,0xaa7c51)
    for(const j of [-1,1])box(j*.685,-.235,.68,.072,.541,.08,0x3a403e)
   }else box(0,0,.48,1.83,.1,.52,0xb28861)
   return
  }
  if(k===8){
   for(let i=-1;i<=1;i++){
    for(const j of [-1,1])put(p,'post',i*1.33+j*.46,0,.43,.064,.78,.064,0x485558)
    box(i*1.33,0,.814,.99,.063,.065,0x596868)
   }
   return
  }
  const H=k===3?.59:.29
  box(0,0,H/2,3.35,H,1.25,0x989782);box(0,0,H-.035,3.47,.121,1.4,0xc4c1ad)
  box(0,0,H+.025,3.22,.071,1.16,0x503c29)
  for(let i=-1;i<=1;i++)plant(1.05*i,0,H+.32,1.15,shrub[(h+i+1)%6])
  if(near&&k===7)for(let i=0;i<18;i++)put(p,'ball',1.41*sin(i*2),.39*cos(i*2.5),H+.74+.13*sin(i*1.63),.185,.144,.208,[0xf2dd8a,0xc17970,0xf0cda8][h%3])
 }

 function stamp(X,Z,Q){
  const t=performance.now()
  for(const k of Object.values(batches))k.n=0
  const R=[109,167,213][Q]
  const counts=Array(13).fill(0)
  nearby(X,Z,R,p=>{
   const d=hypot(p.x-X,p.z-Z)
   if(d>R||d>R*.68&&p.kind!==1&&p.kind!==5||p.removed)return
   counts[p.kind]++;item(p,d<[29,53,69][Q],d<[57,99,130][Q])
  })
  for(const [key,k] of Object.entries(batches)){
   if(!k.n){if(k.mesh)k.mesh.visible=false;continue}
   if(!k.mesh||k.mesh.instanceMatrix.count<k.n){
    if(k.mesh){world.remove(k.mesh);k.mesh.dispose()}
    const capacity=2**Math.ceil(Math.log2(k.n+64))
    k.mesh=new T.InstancedMesh(shapes[key],mats[key],capacity)
    k.mesh.name='garden17-'+key;k.mesh.frustumCulled=false;k.mesh.receiveShadow=true
    k.mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    world.add(k.mesh)
   }
   let mesh=k.mesh;mesh.count=k.n;mesh.visible=true;mesh.castShadow=Q>0&&key!=='ball'
   for(let i=0;i<k.n;i++){mesh.setMatrixAt(i,k.rows[i].m);mesh.setColorAt(i,k.rows[i].c)}
   mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true
  }
  stats.models=counts.reduce((a,b)=>a+b);stats.counts=counts;stats.maxStampMs=max(stats.maxStampMs||0,performance.now()-t)
 }
 const fallen=[]
 function fall(p,c,s,v){
  const g=new T.Group
  g.position.set(p.x,0,p.z)
  const species=shrub[p.h%6],leaf=leafTones[p.h%7]
  const log=new T.Mesh(shapes.post,new T.MeshLambertMaterial({color:0x61513c}));log.scale.set(.34,4.64,.34);log.position.y=2.32;g.add(log)
  const crown=new T.Mesh(shapes.ball,new T.MeshLambertMaterial({color:species}));crown.position.y=4.92;crown.scale.set(3.76,3.61,3.75);g.add(crown)
  const tint=leaves.clone();tint.color.setHex(leaf)
  for(let i=0;i<8;i++){
   const leaf=new T.Mesh(shapes.sprig,tint)
   leaf.scale.set(3.32,3.56,1);leaf.rotation.y=i*1.21;leaf.position.set(1.16*cos(i*3.96),5+sin(i*.6),1.09*sin(i*3.96));g.add(leaf)
  }
  scene.add(g)
  fallen.push({g,axis:new T.Vector3(-c*Math.sign(v),0,-s*Math.sign(v)),born:time})
 }
 function animate(){
  for(let j=fallen.length-1;j>=0;j--){
   const f=fallen[j],age=time-f.born
   if(age>=14||age<0){
    scene.remove(f.g);for(const m of new Set(f.g.children.map(c=>c.material)))m.dispose();fallen.splice(j,1);continue
   }
   const u=min(1,age/.89)
   f.g.setRotationFromAxisAngle(f.axis,u*u*1.36+(age>.89?.12*Math.exp(-4*(age-.89))*sin((age-.89)*13):0))
   f.g.position.y=-max(age-10,0)*1.72
  }
 }
 let refresh=false,lastQ=-1,geoX=1e8,geoZ=1e8
 function update(X,Z,Q){
  const change=Q!==lastQ
  if(change||abs(center.x-X)>65||abs(center.y-Z)>65)repaint(round(X/96)*96,round(Z/96)*96,Q)
  if(change||refresh||abs(geoX-X)>21||abs(geoZ-Z)>21){
   geoX=round(X/32)*32;geoZ=round(Z/32)*32
   stamp(geoX,geoZ,Q);refresh=false
  }
  animate();lastQ=Q
 }
 const old=scene.onBeforeRender
 scene.onBeforeRender=function(...args){
  old?.apply(this,args)
  if(args[2]===cam)update(cam.position.x,cam.position.z,graphics)
 }
 window.outdoor17={update,blocked,stats,props,world,ground,ink,center,get materials(){return Object.keys(batches)},falling:fallen}
 document.title='수원택시 · '+(pa?'팔달구':'영통구')+' 공개 베타 21'
 update(x,z,graphics)
})()
