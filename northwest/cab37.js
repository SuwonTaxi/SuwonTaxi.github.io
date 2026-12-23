// One session, one directed street graph and one meter for Suwon.
window.startCab37=function(){
 'use strict'
 const money=n=>Math.round(n).toLocaleString('ko-KR')+'원', dist=n=>n>=1000?(n/1000).toFixed(1)+' km':Math.max(0,round(n))+' m'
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
 function pathHere(to){
  const e=oriented();if(!e)return null
  const r=route(e.to,to,e)
  if(!r||!legalPath25([e,...r.path]))return null
  return {path:[e,...r.path],d:e.L-project(e)+r.d,fromM:project(e)}
 }
 function stopPoint(path,m){
   const t=sample(path,m),e=path.find(o=>o.k===t.edge)||path[0]
   const seg=segments[t.edge],r=R[e.i]
   const width=r[3],max=width<3.5?.32:r[4]?Math.max(0,width-2):Math.max(lane(e),width-2.4)
   const tries=[Math.min(max,lane(e)+1.75),lane(e),0]
   for(const d of tries){
    const a=sample(path,m,d)
    if(!NW.contact(a.x,a.z,a.y,a.yaw,a.edge)&&!wall23(a.x,a.z,a.y,a.yaw)&&!lot24(a.x,a.z,a.y,a.yaw))return a
   }
   return t
 }
 // Find a stop before the last junction, on the correct carriageway and deck.
 function stopAt(path,m,begin,end){
   let fallback=null
   for(const n of [0,-4,4,-8,8,-12,12,-18,18,-23]){
    let d=bound(m+n,begin,end),a=stopPoint(path,d),v=segments[a.edge]
    if(NW.contact(a.x,a.z,a.y,a.yaw,a.edge)||lot24(a.x,a.z,a.y,a.yaw)||wall23(a.x,a.z,a.y,a.yaw))continue
    if(!fallback)fallback=a
    if(abs(a.y)>.25||R[v.i][5]!==0)continue
    if([v.u,v.v].some(k=>(steps.get(k)||[]).length>2&&len(N[k],[a.x,a.z])<7))continue
    return a
   }
   return fallback
 }
 function make(from,to){
   if(!to||!from)return null
   let r=from.id==='here'?pathHere(to.node):route(from.node,to.node)
   if(!r?.path.length||r.d<70)return null
   return {...r,from,to}
 }
 function cancel(){
  econ37.cancel();goal=job=nav=detour=null;board='';currentRoute=[];wait=off=0
 }
 function setRoute(path,to){
  currentRoute=path;goal=to;off=0;reroute=clock+1;wait=0
 }
 function begin(q){
   if(!q?.path?.length)return false
   const p=q.path,from=q.from,to=q.to
   let skip=q.fromM||0
   if(from.id!=='here'){
    const preset={title:from.label,node:from.node,end:to.node}
    if(!start(preset,1))return false
    let found=p.findIndex(v=>v.k===edge)
    if(found>=0)skip=pathDist(p.slice(0,found))+project(p[found])
    history=[];jump={x,z,y,yaw,edge}
   }
   const d=pathDist(p)
   const a=stopAt(p,skip+21,skip+10,Math.min(d-38,skip+52)),b=stopAt(p,d-13,Math.max(skip+34,d-44),d-2)
   if(!a||!b)return false
   cancel();job={from,to,origin:a,dest:b,route:p};board='승차'
   let i=p.findIndex(v=>v.k===a.edge)
   setRoute(p.slice(0,i+1),a);paused=false;clear();notice('노란 원에 정차하면 승객이 탑승해요',4)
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
 function nearGoal(){return goal&&hypot(goal.x-x,goal.z-z)<(detour?4.8:5.45)&&abs(y-goal.y)<.9}
 function replan(){
  if(!goal||nearGoal())return
  const old=segments[goal.edge],allowed=R[old.i][4],opts=[]
  for(const s of [1,-1]){
    if(allowed*s<0)continue
    const src=s===1?old.v:old.u
    const f=steps.get(src)?.find(a=>a.k===goal.edge&&a.s===s)
    if(!f)continue
    const r=pathHere(src)
    if(edge===goal.edge&&oriented()?.s===s){
      const dir=((goal.x-x)*old.dx+(goal.z-z)*old.dz)*s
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
   if(!goal||detour||!job)return
   if(board==='승차'){
    if(!econ37.board())return
    board='하차'
    const idx=job.route.findIndex(v=>v.k===job.origin.edge),end=job.route.findIndex(v=>v.k===job.dest.edge)
    setRoute(job.route.slice(Math.max(idx,0),end<idx?undefined:end+1),job.dest)
    if(!currentRoute.some(e=>e.k===edge))replan()
    notice('승차 완료　·　'+job.to.label+' 방면')
   }else{
    const s=econ37.state(),paid=econ37.finish()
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
   let cut=end.k===goal.edge?len(N[end.to],[goal.x,goal.z]):0
   remaining=Math.max(hypot(goal.x-x,goal.z-z),pathDist(seq)-along-cut)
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
 function routeView(){
   ring.visible=!!goal;dots.count=0
   if(!goal)return
   const color=board==='하차'&&!detour?mint:gold
   markMat.color.setHex(color);glow.material.color.setHex(color)
   ring.position.set(goal.x,goal.y+.22,goal.z)
   beacon.position.y=2.75+.24*sin(clock*3)
   if(!nav)return
   const max=Math.min(170,nav.remaining-5)
   for(let m=3;m<max;m+=5.7){
      const a=sample(nav.seq,nav.along+m)
      const r=R[segments[a.edge].i],offset=r[4]?0:r[3]<3.5?.22:Math.min(1.55,r[3]*.39)
      dummy.position.set(a.x+cos(a.yaw)*offset,a.y+.195,a.z+sin(a.yaw)*offset)
      dummy.rotation.y=-a.yaw;dummy.updateMatrix();dots.setMatrixAt(dots.count++,dummy.matrix)
   }
   dots.instanceMatrix.needsUpdate=true
 }
 // Draw the navigation trace above the live, rotating street map.
 function mini(){
  if(!goal)return
  const c=$('map').getContext('2d'),h=goal.x-x,v=goal.z-z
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
let prevPanel=''
function lettering(q,t,x,y,size,color='#f8fbff'){
 q.font='bold '+size+'px "Segoe UI","Malgun Gothic",sans-serif';q.fillStyle=color;q.fillText(t,x,y)
}
function instruments(v){
 const state37=econ37.state(),onboard=state37.aboard,fare=state37.fare
 const text=detour?'주유 안내':job?job.to.label:'자유주행'
 const speed=round(abs(v)*3.6),state=[speed,fare,onboard,text,v<0].join()
 if(state===prevPanel)return
 prevPanel=state
 let q=gauges.q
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
 q=meter.q;q.fillStyle='#101d29';q.fillRect(0,0,600,266)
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
 function camera(s,c,rise){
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
   clear();detour=e.detail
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
    if(!e.repeat&&((k==='KeyM'&&panel.open)||(k==='KeyH'&&info.open)))leave(panel.open?panel:info)
    else if(k==='Enter'&&receipt.open&&!e.repeat){e.preventDefault();$('next37').click()}
    return
  }
  if(e.target?.tagName==='SELECT')return
  if(!e.repeat){
    if(k==='KeyC')inside=!inside
    if(k==='KeyP'||k==='Escape'){$('pause19').click();return}
    if(k==='KeyM'){planner();return}
    if(k==='KeyH'){show(info);return}
    if(k==='KeyV'){open('garage');return}
    if(k==='KeyF'||k==='F2'){e.preventDefault();open('fuel');return}
    if(k==='KeyQ')qualityNext32()
    if(k==='KeyN')weather()
    if(k==='KeyR')recover()
    if(k==='Enter'){e.preventDefault();if(!job&&!detour)recommence();else planner();return}
  }
  if(['KeyW','KeyS','KeyA','KeyD','Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(k)){
   e.preventDefault();if(paused)return
  }
  keys[k]=true
 }
 onkeyup=e=>keys[e.code]=false
 function tick(dt,m){
   clock+=dt;spin(wheels,drive.speed()<0?-m:m,drive.steering());cabStyle54.tick(drive.speed()<0?-m:m,drive.steering());const speed=abs(drive.speed())*3.6
   econ37.tick(dt,m,speed)
   if(clock>safeTime){checkpoint();safeTime=clock+.9}
   nav=checkNav()
   off=(nav?.away||goal&&!nav)?off+dt:0
   if(off>1.35&&clock>reroute)replan()
   if(nearGoal()&&!detour&&job&&speed<1.25){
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
  nav=checkNav();routeView();mini();light()
  let close=nearGoal(),turn=nav?.turn||0
  let task='자유주행',hint='Enter 다음 콜',text='',icon='n',amount='M 지도'
  if(goal){
    const m=nav?.remaining??hypot(goal.x-x,goal.z-z)
    amount=dist(m);icon=m<38?'s':turn
    task=detour?detour.name:board==='승차'?(job.from.id==='here'?'근처 승객':job.from.label)+' · 승차':job.to.label+' · 하차'
    hint=m<38?(detour?'펌프에 정차':board==='승차'?'노란 원에 정차':'청록색 원에 정차'):nav?.wrong?'진행 방향 확인':turn?dist(nav.distance)+' 뒤 '+({1:'우회전','-1':'좌회전',2:'유턴'})[turn]:'경로 따라 직진'
    if(board==='승차'&&!detour&&m<39&&!close)text='목적지　'+job.to.label
    if(close)text=detour?'주유 구역에서 정차 후 F':wait?'정차 중　'+Math.max(0,1.05-wait).toFixed(1)+'초':'원 안에서 완전히 멈추세요'
    if(nav?.away&&off>.4)text='경로를 다시 찾고 있어요'
  }
  label('task',task);label('away',amount);label('advice',hint)
  $('arrow').setAttribute('d',arrow[icon])
  document.querySelector('.ride').style.setProperty('--tone',board==='승차'||detour?'var(--gold)':'var(--aqua)')
  label('gear',drive.speed()<-.05?'R':'D')
  label('time37',stat.clock);label('n37',stat.aboard?'미터':stat.count+'건');label('meter37',money(stat.aboard?stat.fare:stat.cash))
  label('litre',stat.type+'　'+stat.fuel.toFixed(2)+' / '+stat.cap+' L')
  $('bar37').style.width=100*stat.fuel/stat.cap+'%';$('bar37').style.background=stat.low?'var(--gold)':'var(--aqua)'
  if(!text&&stat.low)text='저연료　'+stat.range.toFixed(1)+' km　·　F 주유소'
  if(clock<until&&!close)text=tip
  if(issue)text=issue+'　·　후진 또는 R 복귀'
  if(stat.empty)text='연료 소진　·　F 긴급 연료'
  if(stat.canFuel)text='F　주유하기'
  if(paused)text='일시정지　·　P 계속'
  label('prompt37',blocked()?'':text)
 }
 const param=new URLSearchParams(location.search),from=param.get('from')||(param.get('start')==='civic'?'civic':document.body.dataset.start)||'gw'
 const spot=by(from),dest=by(param.get('to'))||by(pairs[from]||'pd')
 if(test)select19()
 if(!test||param.has('cab')){
   if(param.has('free')&&spot)freeHub(spot)
   else if(!spot&&start19[from]!==undefined)free(presets[start19[from]])
   else if(!begin(from==='bridge'&&!param.has('to')?viaBridge():make(spot,dest))){
     if(!begin(viaBridge()))free(matan35)
   }
 }
 if(!curr)free(matan35)
 jump={x,y,z,yaw,edge}
 if(curr&&!test)notice('W 가속　·　Space 정차　·　M 운행 지도',6.5)
 $('pause19').ariaLabel='일시정지 또는 계속 (P)'
 return {notice,tick,camera,draw,blocked,planner,begin,make,by,lodges,free,checkNav,park,replan,recommence,
    get status(){return {board,job,goal,wait,nav,detour}},get time(){return clock}}
}
