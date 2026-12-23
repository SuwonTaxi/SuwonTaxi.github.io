;(()=>{
 'use strict'
 const query=new URLSearchParams(location.search)
 const mode='sindong31'
 function busy(){
  return !!(onboard||clock>0||estate17.trip()||siteRun12||walk13||view8||paused||fuelModal12.open||$('sources').open||!$('receipt').hidden||Math.abs(drive.speed())>.02||sandbox25e&&sandbox25e!==mode)
 }
 function get(){return {x,z,yaw,v:drive.speed(),busy:busy()}}
 function put(X,Z,A){
  if(![X,Z,A].every(Number.isFinite)||busy()||Math.abs(A)>Math.PI*4||Math.abs(X)>12000||Math.abs(Z)>12000)return false
  const q=nearRoad(X,Z,0,A)
  if(!q||!baseWay25e(q.e)||q.e.r.navBlock16||Math.abs(q.y)>.04||q.dist>half16(q.e,q.d)-1.14||occupied(X,Z)||reserve(X,Z))return false
  const S=Math.sin(A),C=Math.cos(A),dot=q.e.dx*S-q.e.dz*C
  if(Math.abs(dot)<.91||(q.e.r.one&&dot<0)||(!q.e.r.one&&q.lat*dot<-.04))return false
  if(solids04.pose(X,Z,A,q.y,taxi.scale)||window.outdoor17?.blocked(X,Z,A,q.y,X,Z,taxi.scale))return false
  if((railGridFree.get(xyKey(X,Z,40))||[]).some(t=>railDepthFree(t,X,Z,q.y,S,C)>0))return false
  if((objects25e.get(xyKey(X,Z,40))||[]).some(t=>!t.broken&&Math.abs(t.y-q.y)<1&&touches25e(t,X,Z,S,C)))return false
  x=X;z=Z;alt=q.y;hit=q;yaw=A;slope=q.e.dy*Math.sign(dot)
  drive.reset(0);keys={};clearRide25e();lastTile=null;mapStamp='';lastMirror=-1
  if(sandbox25e===mode)$('dest').textContent='신동 · 자유주행'
  return true
 }

 if(query.get('from')!=='sd'||busy()||delivered||sandbox25e)return
 const refs=[
  [622557192,0,12,1],[622557192,0,30,1],[622557192,0,46,1],[622557192,0,60,1],
  [622557192,1,28,1],[622557192,2,33,1],[704759311,0,5,1],[468969334,4,9,1],[468969334,5,72,-1]
 ]
 const fid=query.get('fid'),choice=/^[0-8]$/.test(fid)?+fid:0
 for(const index of new Set([choice,0])){
  const [id,j,d,dir]=refs[index],e=byWay.get(id)?.[0]?.edges[j]
  if(!e)continue
  const a=Math.atan2(dir*e.dx,-dir*e.dz)
  let ok=false
  for(const off of [0,2,-2,4,-4]){
   const along=dir>0?d+off:e.L-d-off
   if(along<2.5||along>e.L-2.5)continue
   const [X,,Z]=at(e,along,dir*1.44)
   if(put(X,Z,a)){ok=true;break}
  }
  if(!ok)continue
  sandbox25e=mode;inside=true;orbit=false;intro7=false
  marker.visible=person.visible=false
  $('dest').textContent='신동 · 자유주행'
  courseButtons.forEach(b=>b.classList.remove('on'))
  break
 }
})()
