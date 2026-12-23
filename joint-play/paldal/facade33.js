// Private street review. Ground-based collisions are registered once, independent of asset streaming.
(()=>{
 'use strict';
 if(typeof scene==='undefined'||!window.decodeFacade||window.facade33)return;
 const T=THREE,root=new T.Group(),list=[{"key":"1","id":1,"center":[-634.285,-883.3976],"front":[-0.999596136,-0.028417686],"scale":[0.9,0.9,0.9],"group":"gate","y":0.0,"solid":[[-640.9568,-875.65057],[-640.50589,-891.51116],[-627.6132,-891.14463],[-628.06411,-875.28404],[-640.9568,-875.65057]],"start":[-648.66018,-868.33194,2.0152938]},{"key":"3","id":3,"center":[-576.88978,-865.35428],"front":[0.19540464,-0.98072271],"scale":[1.0,1.0,1.0],"group":"site","y":0.012,"solid":[[-580.30367,-870.21813],[-571.8724,-868.53824],[-573.47589,-860.49043],[-581.90716,-862.17032],[-580.30367,-870.21813]],"start":[-596.20079,-875.88754,-2.9422212]},{"key":"4","id":4,"center":[-423.87215,-880.33625],"front":[-0.32552028,-0.94553506],"scale":[1.0,1.0,1.0],"group":"site","y":0.119,"solid":[[-432.10921,-885.06232],[-420.29003,-889.13133],[-415.63509,-875.61018],[-427.45427,-871.54117],[-432.10921,-885.06232]],"start":[-438.47792,-902.79344,1.2392344]},{"key":"5","id":5,"center":[-643.4401,-725.20982],"front":[-0.52932233,-0.84842081],"scale":[1.0,1.0,1.0],"group":"site","y":0.012,"solid":[[-649.40495,-726.69985],[-642.15604,-731.22238],[-637.47525,-723.71979],[-644.72416,-719.19726],[-649.40495,-726.69985]],"start":[-660.82328,-765.35219,-2.128598]},{"key":"6","id":6,"center":[-546.83614,-679.89585],"front":[0.96925111,0.24607373],"scale":[1.0,0.6717163,0.1423729],"group":"front","y":0.02841,"osm":38142001,"start":[-488.39803,-687.78587,-1.4450698]},{"key":"7","id":7,"center":[-447.98236,-672.34292],"front":[0.08202213,-0.99663051],"scale":[0.9,0.9,0.9],"group":"site","y":0.0498,"solid":[[-453.41783,-678.78872],[-441.5662,-677.81334],[-442.54689,-665.89712],[-454.39852,-666.8725],[-453.41783,-678.78872]],"start":[-440.61833,-682.57448,-1.4886819]},{"key":"8","id":8,"center":[-466.74604,-798.1543],"front":[0.85288093,-0.52210546],"scale":[0.9,0.9118928,0.0143054],"group":"front","y":0.018,"osm":766342345,"start":[-467.65278,-805.01241,2.6608239]},{"key":"10","id":10,"center":[-463.44614,-747.00701],"front":[0.85388926,-0.52045474],"scale":[0.7997073,0.572,0.0670864],"group":"front","y":0.018,"osm":766340665,"start":[-446.57862,-766.06262,2.5536385]},{"key":"11","id":11,"center":[-409.71526,-754.27115],"front":[-0.78122791,0.6242459],"scale":[1.0,1.0,1.0],"group":"site","y":0.012,"solid":[[-410.84319,-745.51045],[-418.50893,-755.10393],[-408.58733,-763.03185],[-400.92159,-753.43837],[-410.84319,-745.51045]],"start":[-432.29137,-744.62951,2.5536385]},{"key":"12","id":12,"center":[-378.88226,-768.33059],"front":[0.74735101,0.66442943],"scale":[1.0,1.0,1.0],"group":"site","y":0.012,"solid":[[-371.79333,-769.25908],[-378.97449,-761.18171],[-385.97119,-767.4021],[-378.79003,-775.47947],[-371.79333,-769.25908]],"start":[-427.2549,-737.99831,2.4674268]},{"key":"16","id":16,"center":[-517.28976,-799.33684],"front":[-0.39512233,-0.91862851],"scale":[1.0,1.0,0.1766784],"group":"front","y":0.018,"osm":766340656,"start":[-525.34083,-807.38533,1.3929265]},{"key":"18","id":18,"center":[-236.8631,-663.76948],"front":[-0.04155682,-0.99913614],"scale":[0.9,0.9,0.9],"group":"site","y":0.012,"solid":[[-240.39142,-667.49382],[-233.65624,-667.77396],[-233.33478,-660.04514],[-240.06996,-659.765],[-240.39142,-667.49382]],"start":[-236.09833,-674.23233,-1.1835064]},{"key":"19","id":19,"center":[-277.56944,-690.70515],"front":[0.62971007,-0.77683025],"scale":[0.7,0.7,0.7],"group":"site","y":0.0113,"solid":[[-279.02275,-695.49032],[-272.5871,-690.27349],[-276.11613,-685.91998],[-282.55178,-691.13681],[-279.02275,-695.49032]],"start":[-267.63661,-692.6364,-0.8896164]},{"key":"20","id":20,"center":[-281.13433,-792.51033],"front":[0.84313642,-0.53769971],"scale":[0.8,0.8,0.8],"group":"site","y":0.012,"solid":[[-279.70903,-797.94288],[-275.60746,-791.51144],[-282.55963,-787.07778],[-286.6612,-793.50922],[-279.70903,-797.94288]],"start":[-278.32577,-802.01076,2.5738862]},{"key":"23","id":23,"center":[-186.46397,-690.49643],"front":[-0.99619938,0.0871022],"scale":[0.67,0.7380645,0.034965],"group":"front","y":0.018,"osm":766330177,"start":[-192.44699,-695.54651,2.8631627]},{"key":"24","id":24,"center":[-228.55025,-1246.03715],"front":[-0.540005963,-0.841661191],"scale":[1.0,1.0,1.0],"group":"gate","y":0.0,"solid":[[-247.28631,-1248.25826],[-222.7603,-1263.99403],[-209.81419,-1243.81604],[-234.3402,-1228.08027],[-247.28631,-1248.25826]],"start":[-194.20634,-1247.54475,-2.6134735]},{"key":"25","id":25,"center":[-202.82376,-1045.30501],"front":[0.97684581,-0.21394454],"scale":[0.75,0.75,0.75],"group":"site","y":0.11325,"solid":[[-192.83979,-1058.90236],[-188.07033,-1037.12554],[-212.80773,-1031.70766],[-217.57719,-1053.48448],[-192.83979,-1058.90236]],"start":[-155.37442,-1062.99081,2.9135303]},{"key":"26","id":26,"center":[-174.69549,-1067.22321],"front":[0.97684581,-0.21394454],"scale":[1.0,1.0,1.0],"group":"site","y":0.13,"solid":[[-171.43068,-1089.47799],[-162.42747,-1048.37036],[-177.9603,-1044.96843],[-186.96351,-1086.07606],[-171.43068,-1089.47799]],"start":[-158.76377,-1077.59375,2.9135303]},{"key":"27","id":27,"center":[-213.81556,-1108.30657],"front":[0.97684581,-0.21394454],"scale":[1.0,1.0,1.0],"group":"site","y":0.13,"solid":[[-203.13499,-1125.70701],[-196.83967,-1096.96332],[-224.49613,-1090.90613],[-230.79145,-1119.64982],[-203.13499,-1125.70701]],"start":[-173.3079,-1127.61334,2.8421866]},{"key":"30","id":30,"center":[-135.34576,-1079.28318],"front":[-0.20635831,-0.97847649],"scale":[0.95,0.95,0.2092754],"group":"partial","y":0.014,"solid":[[-141.99678,-1078.06497],[-128.76924,-1080.85462],[-127.61261,-1075.37026],[-140.84014,-1072.58061],[-141.99678,-1078.06497]],"back":{"center":[-134.77529,-1076.57818],"width":13.5185,"depth":5.32,"height":8.265},"start":[-148.9073,-1112.08849,1.3629446]},{"key":"32","id":32,"center":[-352.72759,-949.19203],"front":[0.9574686,0.2885375],"scale":[1.0,1.0,1.0],"group":"site","y":0.128,"solid":[[-346.25927,-952.8769],[-349.3723,-942.54677],[-359.19592,-945.50716],[-356.08289,-955.83729],[-346.25927,-952.8769]],"start":[-342.60914,-952.93152,-2.8488936]},{"key":"33","id":33,"center":[-361.84929,-1002.32794],"front":[0.20494428,0.97877364],"scale":[1.0,1.0,1.0],"group":"site","y":0.064,"rotate":true,"solid":[[-354.00506,-998.81858],[-367.62665,-995.96637],[-369.69352,-1005.8373],[-356.07193,-1008.68951],[-354.00506,-998.81858]],"start":[-353.7187,-995.21378,-1.7772031]},{"key":"34","id":34,"center":[-277.71514,-1008.93156],"front":[0.330039158,-0.943967242],"scale":[0.67,0.6485261,0.0145843],"group":"front","y":0.018,"osm":766340643,"start":[-275.13073,-1014.14811,-1.8152777]},{"key":"36","id":36,"center":[-276.71621,-1152.49833],"front":[-0.732323322,-0.680957085],"scale":[0.67,0.9725411,0.0117117],"group":"front","y":0.018,"osm":766033364,"start":[-276.26851,-1160.03972,-2.547545]},{"key":"37","id":37,"center":[39.20321,-1028.26447],"front":[0.1174104,-0.99308348],"scale":[1.0,1.0,1.0],"group":"site","y":0.019,"solid":[[35.02947,-1033.57172],[44.49951,-1032.45209],[43.37695,-1022.95722],[33.90691,-1024.07685],[35.02947,-1033.57172]],"start":[48.69074,-1121.96777,-3.1212192]},{"key":"48","id":48,"center":[-348.03822,-900.5374],"front":[-0.96868635,0.24828766],"scale":[1.0,1.0,1.0],"group":"site","y":0.014,"solid":[[-352.26597,-896.08839],[-353.88481,-902.40422],[-343.81047,-904.98641],[-342.19163,-898.67058],[-352.26597,-896.08839]],"start":[-355.17027,-891.99924,-0.2509121]},{"key":"49a","id":49,"center":[-318.36694,-953.89586],"front":[0.67602216,-0.73688129],"scale":[0.95,0.95,0.1693908],"group":"partial","y":2.617,"solid":[[-323.99862,-959.37182],[-316.54322,-952.53217],[-320.52499,-948.19194],[-327.98039,-955.03159],[-323.99862,-959.37182]],"back":{"center":[-322.39025,-953.64187],"width":10.1175,"depth":5.51,"height":6.175},"start":[-310.26013,-970.65418,-2.519743]},{"key":"49b","id":49,"center":[-322.11914,-957.33816],"front":[0.67602216,-0.73688129],"scale":[0.95,0.95,0.3972125],"group":"partial","y":0.014,"start":[-310.26013,-970.65418,-2.519743]},{"key":"51","id":51,"center":[-474.2275,-837.10286],"front":[-0.82123387,0.57059173],"scale":[0.6,0.6,0.6],"group":"site","y":0.012,"solid":[[-475.657,-832.41204],[-479.12232,-837.39956],[-472.798,-841.79368],[-469.33268,-836.80616],[-475.657,-832.41204]],"start":[-487.12228,-836.05851,2.5343664]}];
 root.name='R33';scene.add(root);
 const origin=document.currentScript.src, items=new Map(list.map(q=>[q.key,q])),meshes=new Map(),errors=[];
 const state=window.facade33={items,meshes,errors,receive,request};
 const queue=[],pending=new Set();
 let running=0;
 const paint=new Map();
 function block(layer,x,y,z,w,h,d,col){
   if(!paint.has(col))paint.set(col,new T.MeshStandardMaterial({color:col,roughness:.78}));
   const m=new T.Mesh(new T.BoxGeometry(w,h,d),paint.get(col));
   m.position.set(x,y,z);m.receiveShadow=m.castShadow=true;layer.add(m);
 }
 for(const q of list){
   if(q.solid)addSolid04(q.solid,[],0,12,'r33-'+q.key);
   if(!q.back)continue;
   const b=q.back, layer=new T.Group(),{width:w,height:h,depth:d}=b;
   layer.rotation.y=Math.atan2(...q.front);layer.position.set(b.center[0],0,b.center[1]);root.add(layer);
   block(layer,0,h*.5,0,w,h,d,q.id===30?0xddd1b9:0xac8070);
   block(layer,0,h-.09,0,w+.01,.16,d+.01,0x564f47);
   block(layer,0,h+.025,0,w-.26,.06,d-.26,0x766f63);
   if(q.id===49){
     // Recess the street-level bay and support the upper landing inside the common footprint.
     const front=d*.5;
     block(layer,-w*.262,1.33,front+.043,w*.407,2.6,.082,0x343132);
     block(layer,-w*.266,1.32,front+.09,w*.35,2.35,.03,0x35454b);
     for(const x of [-.435,-.33,-.23,-.095])block(layer,w*x,1.32,front+.116,.065,2.46,.06,0x836341);
     block(layer,-w*.26,2.6,front+.176,w*.437,.145,.37,0xb59b84);
     for(const x of [-.475,-.056])block(layer,w*x,1.28,front+.145,.135,2.56,.265,0x694437);
   }
   if(q.id===30)for(let j=-2;j<=2;j++){
      const x=j*w/5;
      block(layer,x,h-1.24,d*.5,w/6.8,1.28,.045,0x263d4c);
      block(layer,x,h-1.25,d*.5+.04,.063,1.29,.05,0x9f9485);
      block(layer,x,h-1.93,d*.5,w/6.3,.11,.09,0xe8e0d0);
   }
   q.basis=layer;layer.visible=false;
 }
 function request(key){
   if(!items.has(key)||pending.has(key)||meshes.has(key))return;
   pending.add(key);queue.push(key);pump();
 }
 function pump(){
   while(running<2&&queue.length){
     const key=queue.shift(),s=document.createElement('script');running++;
     s.src=new URL('exterior33/m'+key+'.js',origin).href;
     s.onload=()=>s.remove();
     s.onerror=()=>{errors.push(key+' script');s.remove();done()};
     document.head.appendChild(s);
   }
 }
 function done(){running--;setTimeout(pump,0)}
 async function receive(key,data){
  try{
   const v=atob(data),b=new Uint8Array(v.length);for(let i=0;i<v.length;i++)b[i]=v.charCodeAt(i);
   const raw=new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
   let encoded='';for(let k=0;k<raw.length;k+=16384)encoded+=String.fromCharCode(...raw.subarray(k,k+16384));
   const q=items.get(key),m=window.decodeFacade(T,btoa(encoded));
   const center=new T.Box3().setFromObject(m).getCenter(new T.Vector3());
   const group=new T.Group();
   group.name='R33-'+key;
   group.position.set(q.center[0],q.y,q.center[1]);
   group.rotation.y=Math.atan2(...q.front)-(q.rotate?Math.PI/2:0);
   group.scale.fromArray(q.scale);m.position.set(-center.x,0,-center.z);
   m.traverse(n=>{if(n.isMesh){n.receiveShadow=true;n.castShadow=!n.material.transparent}});
   group.add(m);group.updateMatrixWorld(true);group.visible=false;
   meshes.set(key,group);root.add(group);
  }catch(e){errors.push(key+' '+e.message);console.error('R33 '+key,e.message)}
  finally{done()}
 }
 let last=scene.onBeforeRender;
 scene.onBeforeRender=function(...args){
   last?.apply(this,args);
   for(const q of list){
     const d=Math.hypot(q.center[0]-x,q.center[1]-z),limit=q.group==='gate'?335:185;
     const m=meshes.get(q.key);
     if(m)m.visible=d<limit;else if(d<limit+110)request(q.key);
     if(q.basis)q.basis.visible=d<limit&&!!m;
   }
 };
 const dest=new URLSearchParams(location.search).get('review33');
 if(dest&&items.has(dest))window.materialReady.then(()=>{
   const q=items.get(dest);
   request(dest);
   if(!q.start||onboard||Math.abs(drive.speed())>.01)return;
   const [u,v,a]=q.start,ground=driveSurface(u,v),surf=roadSurfaceForPlacement(u,v);
   if(!surf?.ok||surf.sidewalk||!ground.ok||blocked(u,v,ground,null,a))return;
   openPaldal.reset();x=u;z=v;yaw=a;drive.reset(0);reviewLift=ground.lift||0;lastTurn=null;lastLeg='';
   for(let i=0;i<24;i++)streamTiles(x,z);
 });
})();
