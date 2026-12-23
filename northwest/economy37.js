// Unified cab ledger. Game fleet and Rust meter ABI retained from Paldal.
// The two previous ledgers are read once and never changed by this scene.
;(()=>{
'use strict'
const tiers=['오래된 택시','중고 중형','최신','고급','리무진'],costs=[0,36000,84000,180000,360000]
const fuels={K015:'LPG',B027:'휘발유'},defaults={K015:1050,B027:1750}
const fareNames=['중형 표준','모범·대형승용 기준','게임 예약 정액']
const capacity=[25,32,40,50,60],lowLevel=.48
const startingLiters=c=>c.tier===0?.82:.92
const requirements={4:{pax:4,bags:0},6:{pax:6,bags:0},7:{pax:7,bags:0},8:{pax:2,bags:5}}
const allows=(c,n)=>!n||!!requirements[n]&&c.seats>=requirements[n].pax&&c.luggage>=requirements[n].bags
const partyName=n=>n===8?'짐 5개 · 2명':'단체 '+n+'명'
const fleet=[
 ['누리 90','각진 세단 · 부드러운 승차',0,100,100,100,8.4,78,4,'동네 병원',2,350,0,0xfbad21,1,1],
 ['마루 S','숏바디 · 골목 회전',0,104,104,125,9.1,66,3,'골목 장보기',3,400,0,0xffc349,.92,.86],
 ['누리 에코','LPG · 유지비 절감',0,109,112,106,13.3,81,4,'출퇴근',4,700,0,0xacaeb2,1,1],
 ['마루 GT','휘발유 · 정차와 제동',1,126,132,119,11.2,73,4,'역 급행',3,850,0,0xad493a,.98,.95],
 ['하람 H','하이브리드 · 장거리',1,120,123,111,21.4,89,4,'장거리 예약',4,1300,0,0xe6e3db,1.01,1.04],
 ['하람 시티','하이브리드 · 도심 회전',1,136,128,132,19.9,83,4,'도심 투어',4,1400,0,0x1d8793,.97,.939],
 ['비단 L','고급 세단 · 정숙성',1,139,120,95,11.4,97,4,'의전 예약',3,1700,1,0x223044,1.04,1.08],
 ['비단 M','고급 MPV · 제동과 조향',0,112,137,114,8.2,90,6,'가족 여행',6,2200,2,0x4e5964,1.09,1.1],
 ['가온 7','롱바디 · 승객 중심',1,132,128,101,10.1,99,7,'단체 의전',7,3000,2,0x252427,1.1,1.16],
 ['가온 XL','롱밴 · 대형 수하물',1,118,123,95,8.9,93,5,'공항 짐 예약',5,3700,2,0xf1ede1,1.11,1.2]
].map(([name,desc,gas,a,b,t,km,comfort,seats,call,pax,bonus,kind,color,w,l],id)=>({
 id,name,desc,code:gas?'B027':'K015',a,b,t,km,comfort,seats,call,pax,bonus,kind,color,w,l,cap:capacity[id>>1],luggage:[2,1,3,2,4,2,4,2,3,7][id],bags:id===9?6:0,tier:id>>1,price:costs[id>>1]
}))

const ledger='suwon.taxi.city37.v1', money=v=>v.toLocaleString('ko-KR')+'원', fixed=(n,d=2)=>n.toFixed(d)
const read=k=>{try{const a=JSON.parse(localStorage.getItem(k));return a&&typeof a==='object'?a:null}catch{return null}}
const whole=n=>Number.isSafeInteger(n)&&n>=0?n:0
const localClock=()=>Math.floor((Date.now()/1000+32400)%86400)
const clockText=t=>[Math.floor(t/3600),Math.floor(t/60)%60].map(v=>String(v).padStart(2,'0')).join(':')
function importSaves(){
 const p=read('suwon.taxi.integrated-preview.v1')||{},y=read('suwon-paldal-beta-1')||{},energy=y.energy12
 const savedY=Array.isArray(energy?.tanks12)&&energy.tanks12.length===2&&energy.tanks12.every((v,i)=>Number.isFinite(v)&&v>=0&&v<=[25,32][i])
 const owned=[0,1,...(Array.isArray(p.owned)?p.owned.filter(id=>Number.isInteger(id)&&id>=0&&id<10):[])]
 const tanks=fleet.map(c=>p.tanks?.[c.id])
 if(savedY){owned.push(10,11);tanks.push(...energy.tanks12)}
 return {cash:whole(p.cash)+whole(y.cash),count:whole(p.count)+whole(y.count),owned,tanks,legacy:savedY,
    car:owned.includes(p.car)?p.car:(savedY?10+(energy.car12===1?1:0):0),seconds:p.seconds,offer:p.offer,party:p.party}
}
const old=read(ledger)||importSaves()
if(old.legacy){
 fleet.push({...fleet[0],id:10,name:'영통 LPG',km:8.5,desc:'기존 영통 차량',price:0},
            {...fleet[3],id:11,name:'영통 휘발유',km:11.4,desc:'기존 영통 차량',price:0})
}
const owned=new Set([0,1,...(Array.isArray(old.owned)?old.owned:[]).filter(id=>Number.isInteger(id)&&fleet[id])])
const tanks=fleet.map(c=>{let v=old.tanks?.[c.id];return Number.isFinite(v)&&v>=0?Math.min(c.cap,v):startingLiters(c)})
let seconds=Number.isFinite(old.seconds)&&old.seconds>=0?old.seconds%86400:localClock()
let cash=whole(old.cash),count=whole(old.count),current=fleet[owned.has(old.car)?old.car:0],party=whole(old.party),offer=!!old.offer
if(!allows(current,party)){party=0;offer=false}
let saved=true,job=null,receipt='',saveTime=0,dirty=false,installed=false,serial=0,activeRoute=null
const fuel=()=>tanks[current.id],speed=()=>installed?Math.abs(drive.speed()):0
function persist(){
 if(!dirty)return
 try{
  localStorage.setItem(ledger,JSON.stringify({version:1,legacy:!!old.legacy,cash,count,owned:[...owned],car:current.id,tanks,seconds,offer,party}))
  saved=true;dirty=false
 }catch{saved=false}
 saveTime=0
}
const commit=()=>{dirty=true;persist()}
window.addEventListener('pagehide',persist)
document.addEventListener('visibilitychange',()=>{if(document.hidden)persist()})
function board(){
 if(job||dlg.open)return false
 const request=requirements[party]||{pax:current.pax,bags:current.bags}
 job={fare:rules.rate(current.kind,seconds,1),slow:0,units:0,metres:0,lastV:0,strain:0,extra:offer&&allows(current,party)&&current.seats>=request.pax&&current.luggage>=request.bags}
 receipt='';commit();return true
}
function tick(dt,m,kph){
 if(dlg.open||document.hidden||!(dt>0&&Number.isFinite(dt)))return
 if(!Number.isFinite(m)||m<0)m=0
 const c=current
 seconds=(seconds+4*dt)%86400
 if(job){
  job.metres+=m
  const v=Math.abs(kph||0)/3.6
  if(v*3.6<15)job.slow+=dt
  const n=rules.units(c.kind,job.metres,job.slow)
  if(n>job.units){job.fare+=(n-job.units)*rules.rate(c.kind,seconds,0);job.units=n}
  const lat=installed?Math.abs(v*v*drive.steering()/2.65):0
  job.strain+=Math.max(0,Math.abs(v-job.lastV)-dt*5.6,dt*(lat-4))*(1.25-c.comfort/120)
  job.lastV=v
 }
 if(m>0)tanks[c.id]=Math.max(0,fuel()-m/(1000*c.km))
 dirty=true
 saveTime+=dt
 if(saveTime>3)persist()
}
function finish(fines=0){
 if(!job)return 0
 const extra=job.extra?(party?party*150:current.bonus)+Math.max(0,Math.round((current.comfort-job.strain*5)/10))*50:0
 const pay=rules.payout(job.fare+extra,whole(fines))
 receipt='운임 '+money(job.fare)+(extra?' · 전용 콜 +'+money(extra):'')+(fines?' · 감점 '+money(whole(fines)):'')+' · 수입 '+money(pay)
 cash+=pay;count++;job=null;commit();return pay
}
function cancel(){job=null;activeRoute=null;commit()}
function state(){
 return {cash,count,fare:job?.fare||0,metres:job?.metres||0,aboard:!!job,clock:clockText(seconds),seconds,night:seconds>=82800||seconds<14400,
  car:current,fuel:fuel(),cap:current.cap,type:fuels[current.code],range:fuel()*current.km,low:fuel()<=lowLevel,empty:!fuel(),saved,modal:dlg.open,
  receipt,bonus:job?.extra||false,canFuel:!!atPump(),station:activeRoute}
}
function tune(){
 if(!installed)return
 const c=current
 drive.tune(c.a/100,c.b/100,c.t/100);cabStyle54.tune(c)
 // Keep the unified collision dimensions across the prototype fleet.
 taxi.getObjectByName('ffad14')?.material.color.setHex(c.color)
}


// Service locations from the existing PD depots and YT fuel12. In-game bay,
// shared pump, equipment and straight entries do not describe real facilities.
const stations=[
 ['매산로 40',-962.389,1059.324,1301,1212916640],
 ['인계로 139',1429.250,1144.793,538,537037843],
 ['수성로 188',-2061.593,-1032.583,417,481043204],
 ['광교호수로 101',4434.750,-6.340,1657,171323840],
 ['광교호수로 124',4565.240,-179.250,2255,554922630]
].map(([name,x,z,i,road])=>({name,x,z,i,road,code:'K015+B027'}))
// The original polygon at 101 includes the canopy and the drivable pump apron.
// Replace this single extrusion with the dedicated forecourt. Retain back rails.
if(typeof NW32!=='undefined')NW32.below[9537]={parts:[],roads:[171323840]}
function station(){return installed?activeRoute||stations.slice().sort((a,b)=>Math.hypot(x-a.x,z-a.z)-Math.hypot(x-b.x,z-b.z))[0]:null}
function coords(s,X,Z){const u=X-s.x,v=Z-s.z;return [u*s.dx+v*s.dz,v*s.dx-u*s.dz]}
function within(s,X,Z,theta){
 const [along,side]=coords(s,X,Z),sn=Math.abs(Math.sin(theta-s.a)),cs=Math.abs(Math.cos(theta-s.a))
 return Math.abs(along)+2.47*cs+1.03*sn<=s.limitL&&Math.abs(side)+2.47*sn+1.03*cs<=s.limitW
}
function atPump(){
 if(!installed||Math.abs(y)>.12||speed()>=.01)return null
 return stations.find(s=>within(s,x,z,yaw))||null
}
function access(a,b,h,id,normal){
 if(!installed||Math.abs(h)>.08)return normal
 for(const s of stations){
  if(Math.abs(a-s.x)>55||Math.abs(b-s.z)>55)continue
  const [along,side]=coords(s,a,b)
  if(along>6||along< -s.len+s.width-.45||Math.abs(side)>s.half-.8)continue
  if(normal&&Math.abs(normal.alt)>.08)return normal
  // A drive within the mapped entrance may carry an adjacent road edge.
  if(R[segments[id]?.i]?.[1]!==s.road)continue
  return {id:s.edge,alt:0,t:s.t,dist:s.len+along,walk:true}
 }
 return normal
}
function stationModel(s,k){
 const g=new T.Group()
 g.position.set(s.x,0,s.z);g.rotation.y=-s.a
 const data=[],box=(x,y,z,w,h,d,col)=>data.push([x,y,z,w,h,d,col])
 const road=s.len-s.width,right=s.half
 const depth=k===0?4.32:6.8,left=k===0?2.04:right
 box((right-left)/2,.003,(road-depth)/2,right+left,.03,road+depth,0x535f67)
 if(k===0)box((right-left)/-2-left,.003,(5.76-depth)/2,right-left,.03,5.76+depth,0x535f67)
 box(0,.024,0,2*s.limitW,.016,2*s.limitL,0x207671)
 for(const sign of [-1,1]){
  box(sign*(s.limitW-.05),.042,0,.12,.022,2*s.limitL,0x80ffdf)
  box(0,.042,sign*(s.limitL-.05),2*s.limitW,.022,.11,0x80ffdf)
  if(k||sign>0)box(sign*(right-.05),.07,(road-depth)/2,.13,.11,road+depth,0xe3d7b6)
 }
 for(let n=7;n<road;n+=3.4)box(0,.036,n,.13,.011,1.8,0xffdc74)
 const side=k===0?1:-1
 const w=side*(right-.45)
 for(const f of [-3.8,3.8])box(w,2.29,f,.39,4.58,.55,0xd3d6cc)
 box(0,4.68,0,right*2+.15,.3,k?10.4:8.56,0xe2e5db)
 box(0,4.94,0,right*2+.23,.28,k?10.5:8.65,0x0a807e)
 box(w,.17,0,.88,.32,3.6,0x97afb3)
 box(w,1.11,0,.68,1.9,1.31,0xf5efde)
 box(w-side*.36,1.58,0,.06,.54,1.12,0x113b44)
 box(w-side*.39,1.59,0,.04,.22,.85,0x45f1eb)
 box(w,2.12,0,.74,.26,1.42,0x0a807e)
 box(w,1.52,road-.8,.23,3,.24,0x556674)
 const blocks=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),data.length)
 const dummy=new T.Object3D()
 data.forEach(([a,b,c,w,h,d,col],i)=>{
  dummy.position.set(a,b,c);dummy.scale.set(w,h,d);dummy.updateMatrix()
  blocks.setMatrixAt(i,dummy.matrix);blocks.setColorAt(i,new T.Color(col))
 })
 blocks.castShadow=true;blocks.receiveShadow=true;g.add(blocks)
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=196
 const pen=canvas.getContext('2d');pen.fillStyle='#0e3442';pen.fillRect(0,0,1024,196)
 pen.fillStyle='#ffcf60';pen.fillRect(0,0,17,196);pen.textAlign='center';pen.font='bold 96px "Malgun Gothic", sans-serif'
 pen.fillText('LPG  ·  휘발유',512,130)
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 const sign=new T.MeshBasicMaterial({map})
 const front=new T.Mesh(new T.PlaneGeometry(5.9,1.13),sign);front.position.set(0,4.53,k?5.3:4.38);g.add(front)
 for(const way of [-1,1]){
  const p=new T.Mesh(new T.PlaneGeometry(3.75,.74),sign)
  p.position.set(w+way*.1,3.12,road-.8);p.rotation.y=Math.PI/2*way;g.add(p)
 }
 scene.add(g)
}
// Give the forecourt equipment a real footprint in the common collision index.
// Offsets use the same road normal and site origin as the canopy renderer.
if(window.city37?.colliders&&typeof CITY!=='undefined'){
 stations.forEach((s,k)=>{
  const path=CITY.roads[s.i][2].map(id=>CITY.nodes[id]);let best=Infinity,dx,dz
  for(let j=1;j<path.length;j++){
   const [a,b]=path[j-1],u=path[j][0]-a,v=path[j][1]-b
   const t=Math.max(0,Math.min(1,((s.x-a)*u+(s.z-b)*v)/(u*u+v*v)))
   const X=s.x-a-u*t,Z=s.z-b-v*t,dist=Math.hypot(X,Z)
   if(dist<best){best=dist;dx=X/dist;dz=Z/dist}
  }
  const side=k===0?3.51:-4.46,offset=k>=3?7:0
  function add(px,pz,hx,hz){
   const ring=[[-1,-1],[-1,1],[1,1],[1,-1],[-1,-1]].map(([i,j])=>{
    const a=-(pz+j*hz+offset),b=px+i*hx
    return [s.x+dx*a-dz*b,s.z+dz*a+dx*b]
   })
   window.city37.colliders.push([-20000-k,ring,[]])
  }
  add(side,0,.44,1.8)
  for(const sign of [-1,1])add(side,3.8*sign,.2,.28)
  add(side,best-offset-CITY.roads[s.i][3]-.8,.12,.12)
 })
}
function install(){
 if(installed)return
 stations.forEach((s,k)=>{
  let best=Infinity
  for(let j=0;j<segments.length;j++){
   const e=segments[j];if(e.i!==s.i||R[e.i][1]!==s.road)continue
   const t=Math.max(0,Math.min(1,((s.x-e.a[0])*e.dx+(s.z-e.a[1])*e.dz)/e.L))
   const u=e.a[0]+t*e.dx*e.L,v=e.a[1]+t*e.dz*e.L,dist=Math.hypot(s.x-u,s.z-v)
   if(dist>=best)continue
   best=dist;s.edge=j;s.base=[u,v];s.dx=(s.x-u)/dist;s.dz=(s.z-v)/dist
   s.width=e.wa+t*(e.wb-e.wa);s.a=Math.atan2(s.dx,-s.dz);s.len=dist;s.t=t
   s.half=k===0?3.96:4.91;s.limitL=k===0?4.1:5.45;s.limitW=k===0?3.01:3.41
   s.entry=[u+s.dx*s.width,v+s.dz*s.width]
  }
  if(Number.isFinite(best)){
   // In YT, the old site origins sit on the rear boundary. Place the bay
   // seven metres toward its own frontage within the same service parcel.
   if(k>=3){s.x-=7*s.dx;s.z-=7*s.dz;s.len-=7}
   stationModel(s,k)
  }
 })
 // Existing OSM mass is the station itself. Only replace its simple extrusion.
 visible35.add(9537)
 installed=true;tune()
}
function setRoute(s){activeRoute=s;window.dispatchEvent(new CustomEvent('fuelNav37',{detail:s}))}


const style=document.createElement('style')
style.textContent=[
 '#fleetDesk37{font:15px/1.55 system-ui,"Malgun Gothic",sans-serif;letter-spacing:-.02em;color:#f2f7fb;width:min(825px,96vw);max-height:93vh;overflow-y:auto;padding:0;border-radius:19px;border:1px solid #425668;background:#101d2b;box-shadow:0 20px 80px #0008;word-break:keep-all;color-scheme:dark}',
 '#fleetDesk37::backdrop{background:#040c18a8;backdrop-filter:blur(4px)}',
 '#fleetDesk37 *{box-sizing:border-box}#fleetDesk37 h2,#fleetDesk37 h3,#fleetDesk37 p{margin:0}#fleetDesk37 p{color:#d3deea}#fleetDesk37 h2{font-size:21px;color:#fff}',
 '#fleetDesk37 .bar,#fleetDesk37 .flex{display:flex;align-items:center;gap:8px;flex-wrap:wrap}#fleetDesk37 .bar{padding:15px 21px;background:#172a3d;justify-content:space-between;position:sticky;top:0;z-index:1}#fleetDesk37 .bar b{font-variant-numeric:tabular-nums;font-size:18px}',
 '#fleetDesk37 .content{padding:19px;display:grid;gap:16px}#fleetDesk37 .fleet{display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr))}',
 '#fleetDesk37 article{display:grid;gap:9px;background:#172b3e;min-width:0;padding:15px;border-radius:12px;border:1px solid #334b62}#fleetDesk37 article.current{border-color:#53dec9}',
 '#fleetDesk37 small{font-size:13px;color:#afc6d9}#fleetDesk37 span.dot{width:14px;height:14px;display:inline-block;border-radius:50%;margin-right:6px;border:1px solid #e2e6e856}',
 '#fleetDesk37 button,#fleetDesk37 input{margin:0;border:1px solid #4c657b;background:#20374b;color:#edf4fd;border-radius:9px;padding:8px 12px;font:inherit;font-size:14px;font-weight:650;min-height:37px;cursor:pointer;letter-spacing:inherit}',
 '#fleetDesk37 button:hover:not(:disabled){border-color:#75f2de}#fleetDesk37 button:disabled{opacity:.54;cursor:default}#fleetDesk37 button:focus-visible,#fleetDesk37 input:focus-visible{outline:3px solid #68dfea}',
 '#fleetDesk37 .on,#fleetDesk37 .buy{background:#ffc856;color:#102030;border-color:#ffc856}#fleetDesk37 b,#fleetDesk37 strong{color:#ffd065}#fleetDesk37 .teal{color:#69f2db}#fleetDesk37 .wallet{margin-left:auto}#fleetDesk37 .panel{padding:14px;background:#172c40;border-radius:12px;display:grid;gap:11px}',
 '#fleetDesk37 .note{padding:0 20px 17px;color:#ffd065}#fleetDesk37 .stat{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;font-variant-numeric:tabular-nums}#fleetDesk37 .stat small{display:block}#fleetDesk37 .stat div{white-space:nowrap;font-weight:700}',
 '#fleetDesk37 input{width:8.5em;background:#0e1a28;cursor:text}#fleetDesk37 .card{display:flex;justify-content:space-between;align-items:center;gap:12px}#fleetDesk37 .card canvas{display:block;width:105px;height:58px;flex-shrink:0;cursor:grab;touch-action:none;border-radius:8px}',
 '@media(max-width:560px){#fleetDesk37 .content,#fleetDesk37 .bar{padding:11px}#fleetDesk37 .bar b{font-size:14px}#fleetDesk37 button{font-size:13px;padding:7px 9px}#fleetDesk37 .card canvas{width:90px}}'
].join('\n')
document.head.appendChild(style)
const dlg=document.createElement('dialog')
dlg.id='fleetDesk37';dlg.setAttribute('aria-label','택시 관리')
document.body.appendChild(dlg)
let tab='garage',tier=0,token=0
const action=(key,label,disabled=false,css='')=>'<button type="button" class="'+css+'" data-key="'+key+'"'+(disabled?' disabled':'')+'>'+label+'</button>'
const chip=(key,label,on)=>action(key,label,false,on?'on':'')
const stat=(title,value)=>'<div><small>'+title+'</small>'+value+'</div>'
const stopped=()=>speed()<.01&&!job
const rescue=()=>speed()<.01&&(!fuel()||fuel()<=lowLevel&&cash<defaults[current.code])
function garage(){
 const locked=!stopped()
 const cards=fleet.filter(c=>c.tier===tier).map(c=>{
  const isOwned=owned.has(c.id),isSelected=current===c
  const label=isSelected?'현재 운행 중':isOwned?(c.id<2?'무료 선택':'교체하기'):cash<c.price?money(c.price-cash)+' 부족':money(c.price)+' 구매 · 교체'
  return '<article class="'+(isSelected?'current':'')+'"><div class="card"><div><h2><span class="dot" style="background:#'+c.color.toString(16).padStart(6,'0')+'"></span>'+c.name+'</h2><small>'+c.desc+'</small></div><canvas width="252" height="140" data-id="'+c.id+'" aria-label="'+c.name+' 시제품 회전 미리보기"></canvas></div>'+
    '<div class="stat">'+stat(fuels[c.code],c.cap+' L')+stat('연비',c.km+' km/L')+stat('가득 주유 시',Math.round(c.cap*c.km)+' km')+stat('가속',c.a)+stat('제동',c.b)+stat('조향',c.t)+stat('승차감',c.comfort)+stat('정원',c.seats+'명')+stat('적재',c.luggage+'개')+'</div>'+
    '<small>'+fareNames[c.kind]+' · 전용 콜 '+c.call+'<br>'+(isOwned?'보유 중 · 잔량 ':'인도 시 ')+fixed(tanks[c.id])+' L</small>'+
    action('car'+c.id,label,isSelected||locked||(!isOwned&&cash<c.price),'buy')+'</article>'
 }).join('')
 return cabStyle54.controls(current,locked,action)+'<div class="flex">'+tiers.map((label,i)=>chip('tier'+i,label,tier===i)).join('')+'</div>'+
   '<div class="fleet">'+cards+'</div><small>등급별 성능은 게임 수치입니다. 차량 카드는 기본 차체로 표시하며, 선택한 외관은 운행 화면에서 확인할 수 있습니다.</small>'+
   '<div class="flex">'+action('offer',current.call+' 전용 콜',locked,offer&&!party?'on':'')+
   Object.keys(requirements).map(n=>action('group'+n,partyName(+n),locked||!allows(current,n),party===+n?'on':'')).join('')+'</div>'+
   '<p>'+(locked?'빈차로 완전히 정차하면 차량과 콜을 바꿀 수 있습니다.':offer?'다음 운행은 '+(party?partyName(party):current.call)+' 전용 콜입니다. 선택을 해제하면 일반 콜로 돌아갑니다.':'전용 콜에서 승차감과 안전 운전에 따라 보너스를 받습니다.')+'</p>'
}
function fuelPage(){
 const p=atPump(),s=p||station(),rate=defaults[current.code],limit=current.cap-fuel()
 return '<div class="panel"><h2>'+current.name+'　'+fuels[current.code]+' '+fixed(fuel(),3)+' / '+current.cap+' L</h2>'+
  '<div><span class="teal">예상 주행거리 '+fixed(fuel()*current.km,1)+' km</span>　'+money(rate)+' / L · 게임 기본가</div>'+
  '<div class="flex">'+action('rescue','긴급 연료 0.5 L',!rescue())+(activeRoute?action('cancelNav','주유 안내 종료'):'')+'</div>'+
  '<small>잔량이 없거나 저연료 상태에서 1 L를 살 잔액이 부족하면 정차 후 긴급 연료를 받으세요.</small></div>'+
  (p?'<div class="panel"><h3>'+p.name+' · '+fuels[current.code]+' 주유</h3><div class="flex"><label>보충량 <input id="litres37" type="number" min="0.01" step=".001" value="'+Math.min(1,Math.floor(limit*1000)/1000)+'" aria-label="보충 리터"> L</label>'+action('full','가득 채우기',limit<=0)+'</div><div id="quote37" aria-live="polite"></div>'+action('pay','금액 확인 후 결제',true,'buy')+'</div>':
   '<p>진입로를 따라 청록색 주유면 안에 차체 전체가 들어오도록 완전히 정차한 후 F를 누르세요.</p>')+
  '<h3>주유소 길찾기</h3><div class="flex">'+(s?stations.slice().sort((a,b)=>Math.hypot(x-a.x,z-a.z)-Math.hypot(x-b.x,z-b.z)).map(f=>action('pump'+stations.indexOf(f),f.name+' · '+fixed(Math.hypot(x-f.x,z-f.z)/1000,1)+' km',false,activeRoute===f?'on':'')).join(''):'')+'</div>'+
  '<small>표시 거리는 직선 기준입니다. 기존 지점에 게임용 LPG·휘발유 공용 설비와 진입로를 배치했습니다. 실제 지점의 설비·유가와 다를 수 있습니다.</small>'
}
function shift(){
 return '<div class="panel"><h2>'+clockText(seconds)+'　'+(seconds>=82800||seconds<14400?'심야':'주간')+' 운행</h2><p>'+count+'건 · '+money(cash)+(receipt?'<br>'+receipt:'')+'</p>'+
 '<div class="flex">'+['현재 서울 시각','낮 13시','노을 18시','심야 0시'].map((v,i)=>action('shift'+i,v,!stopped())).join('')+'</div>'+
 '<small>빈차 정차 중에 새 근무 시간을 고를 수 있습니다. 운행 중 게임 시각은 4배속입니다. 미터기와 신호는 실제 경과 시간을 씁니다.</small></div>'+
 '<h3>게임 운임</h3><p>중형은 1.6 km까지 4,800원, 이후 131 m마다 100원이며 저속 30초마다 100원입니다. 모범·대형승용은 3 km까지 7,000원, 이후 144 m마다 200원이며 저속 35초마다 200원입니다.</p>'+
 '<p>심야 23시부터 다음 날 4시 전까지 각각 30%와 20%를 더합니다. MPV와 리무진은 할증 없는 게임 예약가 9,200원입니다.</p>'+
 '<small>승객 탑승 중 시속 15 km 미만 시간과 기본 거리 초과분을 별도로 셉니다. 완성된 단위의 시각으로 요금을 계산합니다. 시외·복합 할증은 적용하지 않습니다. 영통과 팔달의 기존 저장 기록은 통합판의 첫 저장 때 한 번만 합쳐집니다.</small>'
}


let preview
function previews(){
 if(!installed)return
 if(!preview){
  const vehicle=taxi.clone(true)
  vehicle.position.set(0,0,0);vehicle.rotation.set(0,0,0);vehicle.visible=true
  const hull=vehicle.getObjectByName('ffad14')
  if(hull)hull.material=hull.material.clone()
  const off=new T.WebGLRenderer({alpha:true,antialias:true});off.setSize(252,140,false)
  const stage=new T.Scene(),lens=new T.PerspectiveCamera(31,252/140,.1,30)
  const key=new T.DirectionalLight(0xffffff,2.3);key.position.set(2,3,4)
  stage.add(vehicle,key,new T.HemisphereLight(0xf3f5ff,0x818ba2,1.65))
  lens.position.set(0,2.65,6.5);lens.lookAt(0,.67,0)
  preview={vehicle,hull,off,stage,lens}
 }
 const {vehicle,hull,off,stage,lens}=preview
 for(const canvas of dlg.querySelectorAll('canvas[data-id]')){
  const c=fleet[+canvas.dataset.id];let angle=2.36,last
  const draw=()=>{
   vehicle.rotation.y=angle;hull?.material.color.setHex(c.color)
   off.render(stage,lens)
   const g=canvas.getContext('2d');g.clearRect(0,0,252,140);g.drawImage(off.domElement,0,0)
  }
  draw()
  canvas.onpointerdown=e=>{last=e.clientX;canvas.setPointerCapture(e.pointerId)}
  canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId)){angle+=(e.clientX-last)*.045;last=e.clientX;draw()}}
 }
}
function quote(){
 const field=dlg.querySelector('#litres37')
 if(!field)return null
 const limit=current.cap-fuel(),q=field.dataset.full?'full':'',amount=q?limit:Number(field.value)
 const cost=Math.round(amount*defaults[current.code])
 const error=!atPump()?'주유면 안에서 정차하세요.':!(amount>0&&Number.isFinite(amount)&&amount<=limit+1e-9&&cost>=1&&(q||amount>=.01))?'보충 가능한 양을 확인하세요.':cost>cash?'잔액이 부족합니다.':''
 dlg.querySelector('#quote37').textContent=(amount>0&&Number.isFinite(amount)?fixed(amount,3)+' L · '+money(cost)+'　':'')+(error||'남을 금액 '+money(cash-cost))
 dlg.querySelector('[data-key="pay"]').disabled=!!error
 return error?null:{amount,cost}
}
function render(note=''){
 token=++serial
 dlg.innerHTML='<div class="bar">'+chip('garage','차고',tab==='garage')+chip('fuel','주유',tab==='fuel')+chip('meter','근무 · 운임',tab==='meter')+'<b class="wallet">'+money(cash)+'</b>'+action('close','닫기')+'</div>'+
 '<div class="content">'+(tab==='garage'?garage():tab==='fuel'?fuelPage():shift())+'</div><div class="note" role="status">'+(saved?note:'저장 실패 · 브라우저의 저장 권한을 확인하세요.')+'</div>'
 const field=dlg.querySelector('#litres37')
 if(field){field.oninput=()=>{delete field.dataset.full;quote()};quote()}
 if(tab==='garage'){try{previews()}catch{for(let c of dlg.querySelectorAll('canvas'))c.hidden=true}}
}
function open(which='garage'){
 if(dlg.open)return
 tab=which;tier=current.tier;render();dlg.showModal();dlg.scrollTop=0
}
dlg.addEventListener('refresh54',()=>{if(dlg.open&&tab==='garage')render()})
dlg.addEventListener('close',()=>{persist();document.activeElement?.blur()})
dlg.addEventListener('click',e=>{
 const btn=e.target.closest('button[data-key]')
 if(!dlg.open||!btn||btn.disabled||!dlg.contains(btn)||token!==serial)return
 const k=btn.dataset.key
 let note=''
 if(k.startsWith('look54-')&&stopped()){cabStyle54.choose(k.slice(7),current);render();return}
 if(k==='close'){dlg.close();return}
 if(['garage','fuel','meter'].includes(k)){tab=k;dlg.scrollTop=0}
 if(k.startsWith('tier'))tier=+k.slice(4)
 if(k.startsWith('car')&&stopped()){
  const next=fleet[+k.slice(3)]
  if(!next)return
  if(!owned.has(next.id)){
   if(cash<next.price)return
   cash-=next.price;owned.add(next.id);note=money(next.price)+' 결제 · '
  }
  current=next;tune();if(!allows(current,party)){party=0;offer=false}
  note+=current.name+' 선택 완료'
 }
 if(k==='offer'&&stopped()){offer=!!party||!offer;party=0}
 if(k.startsWith('group')&&stopped()){
  const n=+k.slice(5)
  if(requirements[n]&&allows(current,n)){party=party===n?0:n;offer=!!party}
 }
 if(k.startsWith('shift')&&stopped()){
  seconds=[localClock(),46800,64800,0][+k.slice(5)]
  note=clockText(seconds)+' 근무 시작'
 }
 if(k.startsWith('pump')||k==='cancelNav'){
  const p=stations[+k.slice(4)]||null
  dlg.close();setRoute(k==='cancelNav'?null:p);return
 }
 if(k==='rescue'&&rescue()){
  tanks[current.id]=Math.min(current.cap,fuel()+.5)
  if(installed)drive.reset(0)
  note='긴급 연료 0.5 L 지급 완료'
 }
 if(k==='full'&&atPump()){
  const field=dlg.querySelector('#litres37')
  if(field){field.value=fixed(current.cap-fuel(),3);field.dataset.full='yes';quote()}
  return
 }
 if(k==='pay'&&atPump()){
  const sale=quote();if(!sale)return
  ++serial;btn.disabled=true
  cash-=sale.cost;tanks[current.id]=Math.min(current.cap,fuel()+sale.amount)
  note=fixed(sale.amount,3)+' L 주유 · '+money(sale.cost)+' 결제 완료'
  if(activeRoute)setRoute(null)
  commit()
  // Remove the payment action until the driver intentionally starts a new sale.
  dlg.innerHTML='<div class="content"><h2>주유 완료</h2><p>'+note+'</p><b>지갑 잔액 '+money(cash)+'</b>'+action('close','운행으로 돌아가기',false,'buy')+'</div>'
  token=serial;return
 }
 commit();render(note)
})
window.econ37=Object.freeze({
 install,tick,board,finish,cancel,state,open,station,stations,access,
 get modal(){return dlg.open},get empty(){return !fuel()}
})
})()

