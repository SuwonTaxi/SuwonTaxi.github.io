(() => {
 'use strict';
 if (!window.materialReady) return;
 const places = [
  [-319.4852,-855.7538,1.298056],[-336.0152,-820.1754,-.263038],
  [-280.1029,-865.8865,1.322746],[-329.6599,-1090.8588,-2.330406],
  [-276.7394,-866.7339,1.331249],[-355.8968,-846.1034,1.34363],[-351.1026,-847.2117,1.34363]
 ];
 let ready=false;
 function busy(){
  return !ready || !!(onboard || job || customRide || navToPump || releaseTour ||
   demoFuel!==null || clock>0 || walking || paused || document.querySelector('dialog[open]') ||
   Math.abs(drive.speed())>.01);
 }
 function put(u,v,a){
  if (busy() || ![u,v,a].every(Number.isFinite) || Math.abs(u)>10000 || Math.abs(v)>10000) return false;
  if (Math.hypot(u-target()[0],v-target()[1])<15) return false;
  const surface=roadSurfaceForPlacement(u,v);
  if (!surface?.ok || surface.sidewalk || surface.pad || surface.roadEdge) return false;
  const ground=driveSurface(u,v);
  if (!ground?.ok || ground.sidewalk || Math.abs(ground.lift||0)>.15 || blocked(u,v,ground,null,a)) return false;
  openPaldal.reset();
  x=u;z=v;yaw=Math.atan2(Math.sin(a),Math.cos(a));reviewLift=ground.lift||0;
  drive.reset(0);lastTurn=null;lastLeg='';
  for(let i=0;i<24;i++)streamTiles(x,z);
  return true;
 }

 window.materialReady.then(()=>{
  ready=true;
  const url=new URLSearchParams(location.search);
  if (url.get('from')!=='hg' || url.has('start')) return;
  const id=Number(url.get('fid'));
  const pick=Number.isInteger(id)&&id>=9&&id<=15?id-9:0;
  if (!put(...places[pick]) && pick) put(...places[0]);
 });
})();
