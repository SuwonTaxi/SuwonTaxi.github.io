;(function(){
const addSolid04=()=>{};
(()=>{
'use strict';
if(typeof scene==='undefined'||!window.decodeFacade||window.block34)return;
const T=THREE,source=document.currentScript.src,CUBE=new T.BoxGeometry(1,1,1),materials=new Map(),meshes=new Map(),errors=[],loaded=new Set(),launched=new Set();
const root=new T.Group(),list=[{"id":9,"key":"9","address":"화서문로32번길 13","c":[-428.8872,-765.33705],"f":[-0.83207717,0.55465988],"sc":[1.0,1.0,1.0],"dy":0.0,"real":true,"osm":null,"width":9,"depth":7.4,"addr":[-428.8872,-765.33705],"solid":[[-429.46992,-759.54046],[-434.46185,-767.02916],[-428.30448,-771.13364],[-423.31255,-763.64494],[-429.46992,-759.54046]],"start":[-446.62496,-766.13214,2.5536385]},{"id":13,"key":"13","address":"화서문로32번길 21-10","c":[-360.88277,-752.32821],"f":[-0.74735101,-0.66442943],"sc":[1.0,1.0,1.0],"dy":0.0,"real":true,"osm":null,"width":5.9,"depth":8.05,"addr":[-360.88277,-752.32821],"solid":[[-365.85092,-752.79785],[-361.93079,-757.20722],[-355.91462,-751.85857],[-359.83475,-747.4492],[-365.85092,-752.79785]],"start":[-409.36634,-718.52141,2.3540981]},{"id":31,"key":"31","address":"화서문로45번길 32","c":[-374.222506,-1013.974439],"f":[-0.989011009,0.14784189],"sc":[1.0,1.0,1.0],"dy":0.0,"real":true,"osm":null,"width":12,"depth":20.85,"addr":[-371.84888,-1014.32926],"solid":[[-373.11369,-1006.55686],[-361.08237,-1008.35535],[-363.3,-1023.19052],[-375.33132,-1021.39202],[-374.75917199900425,-1017.5645523257479],[-378.47785,-1017.00866],[-377.40452,-1009.82844],[-373.6858387685118,-1010.3843328086631],[-373.11369,-1006.55686]],"start":[-381.99606,-1002.19575,-0.1483858]},{"id":50,"key":"50","address":"화서문로31번길 9-8","c":[-534.88376,-880.34959],"f":[0.865996061,-0.50005082],"sc":[1.0,1.0,1.0],"dy":0.0,"real":true,"osm":null,"width":11.75,"depth":10.05,"addr":[-534.88376,-880.34959],"solid":[[-533.46993,-887.95007],[-527.59433,-877.77462],[-536.29759,-872.74911],[-542.17319,-882.92456],[-533.46993,-887.95007]],"start":[-524.74396,-898.32937,2.6179352]},{"id":58,"key":"58","address":"화서문로46번길 4","c":[-347.87128,-828.32634],"f":[0.965604432,-0.26001554],"sc":[0.949,1.0,0.93],"dy":0.0,"real":true,"osm":null,"width":11.7,"depth":5.3,"addr":[-347.87128,-828.32634],"solid":[[-346.83352,-834.66417],[-343.79134,-823.3666],[-348.90904,-821.98851],[-351.95122,-833.28608],[-346.83352,-834.66417]],"start":[-336.46678,-820.5233,-0.2630383]},{"id":53,"key":"53","address":"화서문로 43","c":[-356.594173,-853.182733],"f":[0.227838644,0.973698902],"sc":[1.0,1.0,0.3182686],"dy":0.0,"real":true,"osm":769402418,"width":6.9,"depth":0.5,"start":[-365.34048,-844.39835,1.34363]},{"id":57,"key":"57","address":"화서문로 48","c":[-325.012283,-850.797308],"f":[-0.212935556,-0.977066246],"sc":[0.6544944,0.91,0.0847689],"dy":0.0,"real":true,"osm":766346160,"width":11.65,"depth":0.31,"start":[-336.13433,-851.58037,1.2980559]},{"id":44,"key":"44f","address":"정조로 850","c":[-34.189764,-701.321777],"f":[-0.98794747,0.15478955],"sc":[1.0,1.0,1.0],"dy":0.0,"real":true,"osm":766035811,"start":[-51.98514,-686.81939,-0.2087347]},{"id":44,"key":"44n","address":"정조로 850","c":[-34.189764,-701.321777],"f":[-0.98794747,0.15478955],"sc":[1.0,1.0,1.0],"dy":0.0,"real":true,"osm":766035811,"start":[-45.76778,-705.72169,1.3748782]},{"id":42,"key":"42","address":"정조로 842","c":[25.52185,-647.51401],"f":[0.33410128,0.94253718],"sc":[1.311,1.06,1.069],"dy":0.0,"real":true,"osm":766136025,"start":[-38.69977,-623.65201,-0.2018833]},{"id":41,"key":"41","address":"정조로 842","c":[33.49875,-586.83936],"f":[-0.259901776,-0.965635059],"sc":[1.0,1.0,1.0],"dy":0.0,"real":true,"osm":477908688,"ring":[[31.765,-599.403],[35.251,-598.659],[37.991,-597.794],[41.982,-595.064],[43.605,-592.578],[45.592,-588.615],[46.346,-585.386],[45.468,-582.167],[36.617,-576.363],[35.384,-575.841],[32.643,-575.098],[29.025,-575.098],[26.036,-576.585],[23.917,-577.95],[21.558,-581.912],[21.93,-585.02],[22.303,-587.495],[24.422,-591.712],[26.125,-596.04],[27.783,-598.16],[31.765,-599.403]],"start":null}],items=new Map(list.map(v=>[v.key,v]));root.name='R34';scene.add(root);
const state=window.block34={meshes,items,loaded,errors,load,request};
function material(c){
 if(!materials.has(c))materials.set(c,new T.MeshStandardMaterial({color:c,metalness:c===0x193345?.32:.04,roughness:c===0x193345?.26:.75}));
 return materials.get(c);
}
// R34 private art. Metres, local +Z faces the approach. No externally hosted content.
function finishStreet(q,g){
 const light=0xe3dfce,stone=0xc5bbad,white=0xf2f0e6,black=0x252934,bronze=0x5c4837,wood=0x985d35,ink=0x193345,glass=0x3c5966,steel=0x455157,red=0x955f48;
 const batches=new Map();
 function box(x,y,z,w,h,d,color,rz=0,ry=0,rx=0){
   const b=batches.get(color)||[];batches.set(color,b);
   const mat=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(w,h,d));
   b.push(mat);
 }
 function pane(x,y,z,w,h,n=2,frame=black,gl=glass){
   box(x,y,z,w,h,.042,frame);
   for(let i=0;i<n;i++){
     const a=x+w*((i+.5)/n-.5),span=w/n-.068;
     box(a,y,z+.029,span,h-.11,.026,i%2?gl:ink);
     box(a,y+.36*h,z+.048,span,.07*h,.019,gl===glass?0x66818b:gl);
   }
   box(x,y-h/2,z+.046,w+.049,.068,.11,frame);
 }
 function rail(x,y,z,w,h){
   for(const v of [.09,h*.55,h])box(x,y+v,z,w,.043,.044,steel);
   const n=Math.ceil(w/.19);for(let i=0;i<=n;i++)box(x+w*(i/n-.5),y+h*.5,z,.023,h,.025,black);
 }
 function roof(x,y,z,w,d){
   box(x,y,z,w,.19,d,steel);box(x,y+.11,z,w-.22,.08,d-.22,0x898883);
   for(const s of [-1,1]){
     box(x,y+.19,z+s*(d-.1)/2,w,.29,.1,stone);
     box(x+s*(w-.1)/2,y+.19,z,.10,.29,d,stone);
   }
 }
 function brick(x,y,z,w,h,col){
   const palette=[col,0x9f5744,0x844932,0x925543,0x995743];
   box(x,y,z,w,h,.052,0x886958);
   const H=Math.floor(h/.123),W=Math.floor(w/.35);
   for(let i=0;i<H;i++)for(let j=0;j<W+(i%2);j++){
     const l=Math.max(0,j-(i%2)/2),r=Math.min(W,j+1-(i%2)/2);
     box(x-w/2+w*(r+l)/(2*W),y-h/2+(i+.5)*h/H,z+.035,w*(r-l)/W-.012,h/H-.012,.03,palette[(i*31+j*19+i*j)%5]);
   }
 }
 if(q.key==='9'){
   // Address matched road facade. The recessed upper dwelling and back remain a game approximation.
   box(0,1.71,-.935,8.73,3.42,5.48,light);
   pane(2.73,1.607,1.87,2.69,2.57,3,wood,0x465657);
   box(2.72,2.947,2.48,2.933,.095,1.32,0x7a4d35,0,0,.19);
   box(2.72,2.758,3.122,2.93,.193,.043,0x563b30);
   for(let k=0;k<15;k++)box(1.336+k*.196,2.992,2.48,.013,.02,1.32,0x49301d,0,0,.19);
   box(0,4.688,-1.698,8.32,2.64,3.91,0x49494b);
   for(let s of [-1,1])pane(s*2.31,4.84,.282,2.13,1.195,3,black);
   roof(0,6.096,-1.494,8.54,4.30);
   box(-1,6.519,-1.64,2,.66,1.536,steel);
 }
 if(q.key==='13'){
   box(0,3.12,-.92,5.83,6.24,6.13,0xd8d0c1);
   box(0,3.06,2.18,5.84,.21,.22,stone);
   pane(-1.27,1.38,2.22,2.71,2.62,3,bronze);
   pane(.61,1.38,2.22,1.02,2.62,1,bronze);
   pane(.28,4.47,2.24,1.81,1.77,2,black);
   roof(0,6.28,-.94,5.87,6.12);
 }
 if(q.key==='31'){
   // Three above-ground floors flank the below-grade stair. The GLB origin is ground level.
   for(let j=0;j<3;j++){
     const y=1.66+3.35*j, retreat=j===2?1.38:0, depth=5.42-retreat;
     box(0,y,-8.7925,14.97,3.32,6.745,red);
     for(const s of [-1,1]){
       const x=s*5.518;
       box(x,y,-5.42+depth/2,3.929,3.32,depth,red);
       brick(x,y,-retreat+.029,3.90,3.27,0xa25942);
       pane(x,y,-retreat+.115,2.673,2.41,3,black,0x57758a);
       box(x,y+1.15,-retreat+.24,2.82,.15,.27,steel);
       box(x,y-1.27,-retreat+.18,2.84,.115,.26,stone);
       if(j===2)rail(x,6.719,-.077,3.91,.9);
       if(j>0){
          box(s*3.54,y,-3.24,.052,2.32,3.73,ink);
          for(let k=0;k<5;k++)box(s*3.49,y,-5.02+k*.874,.073,2.38,.064,steel);
       }
     }
     if(j>0)pane(0,y,-5.365,6.314,2.36,7,black);
     box(0,y+1.548,-5.355,7.10,.097,.151,bronze);
   }
   roof(0,10.078,-8.799,14.97,6.71);
   for(const s of [-1,1]){
     roof(s*5.518,10.078,-3.41,3.92,4.02);
     box(s*3.351,-1.36,-.88,.36,2.74,9.29,0x746558);
     box(s*3.405,.024,1.88,.36,.14,3.75,stone);
     // Stair cheeks, continuation of the dark balustrade towards the street.
     for(let n=0;n<3;n++)box(s*3.335,.153+n*.39,1.813,.043,.048,3.62,steel);
     for(let n=0;n<9;n++)box(s*3.335,.51,n*.44+.055,.038,.994,.039,black);
   }
   box(0,-2.805,-.85,7.19,.11,9.26,stone);
   box(0,-1.38,-5.206,6.87,2.81,.14,bronze);
   box(0,-1.42,3.719,7.10,2.79,.166,stone);
   rail(0,.02,3.671,6.75,.97);
   box(0,.023,3.731,7.246,.061,.059,white);
   box(-3.58,10.612,-9.68,2.51,.931,2.18,steel);
 }
 if(q.key==='53'){
   // Keep residential parcels and the second shop on the same single level.
   box(0,3.56,-.10,7.06,.109,.42,0x37322b);
   box(-.46,2.806,.094,4.53,.097,.293,0x99634b,0,0,.267);
   for(let k=0;k<4;k++){
    const px=-2.60+k*1.715;
    box(px,3.247,.059,.041,.142,.113,black);box(px,3.176,.146,.218,.066,.124,0xa6864e);
    box(px,3.130,.146,.124,.029,.084,0xffde9f);
   }
 }
 if(q.key==='57'){
   // Return at the top, behind the detailed dark brick and curved roof.
   box(0,6.351,-.70,q.width,1.122,1.328,0x36393c);
   box(0,6.932,-.71,q.width,.066,1.384,steel);
 }
 if(q.key==='58'){
   // Support the existing street and return faces with an unbranded rear mass.
   box(-.38,3.843,-1.00,10.25,7.57,2.76,0x865749);
   box(-1.72,9.045,-1.597,7.66,1.661,1.40,0x996052);
   brick(3.68,3.78,.393,2.073,7.496,red);
   brick(-4.55,5.442,.394,1.767,4.115,red);
   for(let i=0;i<7;i++)box(4.045,1.14+i*.077,.489,.76,.048,.048,steel);
   // Curved returns are new geometry at the edge of the inherited glazing.
   for(const side of [-1,1])for(let n=0;n<9;n++){
     const a=(n+.5)*Math.PI/18,r=.375;
     const x=-.365+side*(2.51+r*Math.sin(a)),z=2.034+r*Math.cos(a);
     box(x,1.544,z,.071,2.854,.04,n%3?0x496573:0x395866,0,side*a);
     if(n%3===1)box(x,1.538,z+.018,.027,2.902,.054,black,0,side*a);
   }
   pane(.04,1.471,2.415,1.76,2.749,2,light,0x486675);
   for(let i=0;i<4;i++){
     box(i*1.52-2.70,3.047,2.402,1.50,.083,.366,i%2?0xece5cd:0xe7dfca,0,0,.144);
     box(i*1.52-2.70,2.924,2.572,1.50,.172,.046,0xece5cd);
   }
 }
 if(q.key==='44f'){
   // Four full storeys total, plus one stair and tank room. 19.4 metre envelope.
   const cx=.38,cz=-.58;
   box(.49,10.12,-.68,8.69,11.78,13.60,0xbcae9e);
   for(let j=0;j<3;j++){
     const y=6.508+j*3.80;
     for(let k=0;k<6;k++){
       const z=-6.24+k*2.266;
       box(4.85,y,z,.067,2.48,1.782,ink);
       box(4.877,y+.182,z,.042,1.918,1.645,glass);
       box(4.90,y,z,.04,2.48,.06,steel);
     }
   }
   // Opaque sign back and framing only. No lettering or brand marks.
   box(cx,6.48,6.22,8.915,3.674,.193,stone);
   box(cx,6.44,6.347,8.256,2.508,.126,steel);
   for(let a=0;a<5;a++)box(cx+(a-2)*1.602,6.44,6.449,1.583,2.356,.078,0xecebe5);
   box(cx,4.797,6.377,9.026,.126,.24,light);
   box(cx,8.258,6.377,9.026,.188,.24,light);
   pane(-3.481,1.979,7.817,.785,3.673,1,0x6e706e,0x3a4449);
   box(cx,16.014,cz,9.04,.212,14.06,light);
   box(cx,16.13,cz,8.64,.05,13.62,steel);
   box(.91,17.705,-2.763,5.48,3.114,6.00,0xad9d8d);
   box(.91,19.33,-2.763,5.58,.14,6.11,stone);
   pane(.48,17.527,.263,1.50,1.166,2,steel);
   for(let k=0;k<8;k++)box(2.294,17.53+.098*k,.271,1.24,.061,.059,steel);
 }
 if(q.key==='44n'){
   box(-3.98,6.489,-.58,.292,3.65,13.881,0xc9bdae);
   box(-4.128,6.49,-.58,.065,2.666,11.61,black);
   for(let j=0;j<4;j++)box(-4.17,6.89,-.58+(j-1.5)*2.87,.045,1.71,2.812,0x4c6878);
   for(let j=0;j<8;j++)box(-4.17,5.606,-.58+(j-3.5)*1.435,.045,.723,1.391,0x35515e);
   for(const z of [-6.83,5.67])box(-4.112,6.54,z,.179,3.64,.694,light);
   for(const y of [4.80,8.286])box(-4.092,y,-.58,.151,.147,13.958,stone);
   // Existing ground floor north plane, aligned to the visible wall without any new collision.
   for(let k=0;k<5;k++){
      const z=5.70-k*2.461;
      box(-3.92,1.917,z,.043,3.196,2.344,0x202c36);
      box(-3.942,3.798,z,.027,.426,2.344,0x516573);
      box(-3.965,2.164,z+1.18,.061,4.061,.128,0x787e80);
   }
   box(-3.96,4.299,.827,.072,.519,12.349,0x838485);
   box(-3.96,2.249,7.286,.084,4.55,.691,0x747778);
 }
 for(const [color,mats] of batches){
   const mesh=new T.InstancedMesh(CUBE,material(color),mats.length);
   mats.forEach((m,j)=>mesh.setMatrixAt(j,m));
   mesh.receiveShadow=true;mesh.castShadow=true;mesh.frustumCulled=false;g.add(mesh);
 }
}

// Clip the actual terrain triangles, preserving the road cut-outs and their orientation.
// Only the horizontal projection inside the existing stair cheeks is removed.
const terrain=window.outdoor17?.ground;
function cutWell(q){
 const geometry=terrain.geometry,src=geometry.attributes.position;
 if(geometry.index||!src||terrain.position.length()>0)throw Error('terrain geometry incompatible');
 const [fx,fz]=q.f, [x0,z0]=q.c,out=[];
 const u=([x,y,z])=>(x-x0)*fz-(z-z0)*fx,v=([x,y,z])=>(x-x0)*fx+(z-z0)*fz;
 const cuts=[t=>3.13+u(t),t=>3.13-u(t),t=>4.994+v(t),t=>3.612-v(t)];
 function emit(poly){for(let j=2;j<poly.length;j++)out.push(...poly[0],...poly[j-1],...poly[j])}
 for(let j=0;j<src.count;j+=3){
   let poly=[0,1,2].map(h=>[src.getX(j+h),src.getY(j+h),src.getZ(j+h)]);
   if(cuts.some(side=>poly.every(t=>side(t)<=0))){emit(poly);continue}
   for(const side of cuts){
     let inner=[],outer=[];
     for(let k=0;k<poly.length;k++){
       const a=poly[k],b=poly[(k+1)%poly.length],A=side(a),B=side(b);
       (A>=0?inner:outer).push(a);
       if((A>=0)!==(B>=0)){const p=a.map((x,i)=>x+(b[i]-x)*(A/(A-B)));inner.push(p);outer.push(p)}
     }
     emit(outer);poly=inner;if(poly.length<3)break;
   }
 }
 const clipped=new T.BufferGeometry();clipped.setAttribute('position',new T.Float32BufferAttribute(out,3));clipped.computeVertexNormals();
 state.well={original:geometry,clipped};state.cutShader=true;
}

for(const q of list){
 const g=new T.Group();g.name='R34-'+q.key;g.rotation.y=Math.atan2(...q.f);g.position.set(q.c[0],0,q.c[1]);g.visible=false;
 root.add(g);meshes.set(q.key,g);
 if(q.solid)addSolid04(q.solid,[],-.18,13,'r34-'+q.key);
 finishStreet(q,g);
 if(!q.real)loaded.add(q.key);
}
const old=scene.onBeforeRender;
function sync(){
 for(const q of list){
  const d=Math.hypot(x-q.c[0],z-q.c[1]),m=meshes.get(q.key);
  if(q.real&&d<343)request(q.key);
  m.visible=d<(q.id===41||q.id===42||q.id===44?305:229);
 }
 if(state.well)terrain.geometry=meshes.get('31').visible?state.well.clipped:state.well.original;
}
scene.onBeforeRender=function(...args){old?.apply(this,args);sync()};
function request(k){
 if(launched.has(k)||loaded.has(k)||!items.get(k)?.real)return;
 launched.add(k);
 const a=document.createElement('script');a.src=new URL('../joint-play/paldal/street34/v'+k+'.js',source);a.onload=()=>a.remove();
 a.onerror=()=>errors.push('missing '+k);document.head.appendChild(a);
}
function fitChurch(m,q){
 // Preserve elevation and fit the round building to its two attached annexes.
 const [fx,fz]=q.f;
 const ring=q.ring.map(([x,z])=>[(x-q.c[0])*fz-(z-q.c[1])*fx,(x-q.c[0])*fx+(z-q.c[1])*fz]);
 function radius(x,z){
   let t=1e9;
   for(let i=1;i<ring.length;i++){
     const [ax,az]=ring[i-1],dx=ring[i][0]-ax,dz=ring[i][1]-az,d=x*dz-z*dx;
     if(Math.abs(d)<1e-9)continue;
     let u=(ax*z-az*x)/d,r=(ax*dz-az*dx)/d;
     if(u>=0&&u<=1&&r>0)t=Math.min(t,r);
   }
   return t;
 }
 m.traverse(n=>{
   if(!n.isMesh)return;
   const geo=n.geometry,p=geo.attributes.position;
   for(let k=0;k<p.count;k++){
     const x=p.getX(k)/9.45,z=p.getZ(k)/11.15,len=Math.hypot(x,z);
     if(len<.0001)continue;
     const nx=x/len,nz=z/len,edge=radius(nx,nz);
     if(!(edge>0&&edge<24))throw Error('round footprint');
     const target=Math.min(len*(edge-.62),edge-.002);
     p.setXYZ(k,nx*target,p.getY(k),nz*target);
   }
   p.needsUpdate=true;geo.computeVertexNormals();geo.computeBoundingBox();geo.computeBoundingSphere();
 });
}
async function load(key,encoded){
 try{
  if(loaded.has(key))return;
  const b=Uint8Array.from(atob(encoded),ch=>ch.charCodeAt(0));
  const raw=new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  let binary='';for(let k=0;k<raw.length;k+=16384)binary+=String.fromCharCode(...raw.subarray(k,k+16384));
  const m=window.decodeFacade(T,btoa(binary)),q=items.get(key),g=meshes.get(key);
  const center=new T.Box3().setFromObject(m).getCenter(new T.Vector3());
  m.scale.fromArray(q.sc);
  if(q.id===44){
    // Keep only the archival third and fourth storeys. Current entrance remains separate.
    const north=key==='44n',lo=north?3.10:3.78;
    const plane=new T.Plane(new T.Vector3(0,1,0),-8.286);
    renderer.localClippingEnabled=true;
    const sy=(16.01-8.286)/((north?9.30:11.406)-lo);
    m.scale.set(north?1.434:.674,sy,north?.55:.62);
    m.position.set(north?-4.057:.38-.674*center.x,8.286-lo*sy,north?-.58:6.35);
    if(north)m.rotation.y=-Math.PI/2;
    m.traverse(n=>{if(n.isMesh){n.material.clippingPlanes=[plane];n.material.clipShadows=true}});
  }
  
  if(q.id===53)for(let j=1;j<=9;j++)m.children[j].material.color.setHex(0x34383e+0x010101*(j%5));
  if(q.id===41)fitChurch(m,q);
  if(q.id===50||q.id===53||q.id===57||q.id===58)m.position.set(-center.x*q.sc[0],.014,-center.z*q.sc[2]);
  if(q.id===9)m.position.set(-center.x,.015,2.096);
  if(q.id===13){m.scale.set(1,1,.97);m.position.set(0,.022,2.294)}
  m.traverse(n=>{if(n.isMesh){n.receiveShadow=true;n.castShadow=!n.material.transparent}});
  g.add(m);g.updateMatrixWorld(true);
  loaded.add(key);sync();
 }catch(e){errors.push(key+' '+e.message);console.error('R34',key,e.message)}
}
sync();

})();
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
     s.src=new URL('../joint-play/paldal/exterior33/m'+key+'.js',origin).href;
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
 
})();
{const district='hg';
// B19 detailed districts. Separate visual layer; the district engines own the buildings.
(()=>{
 'use strict';
 const cfg={"sd":[{"fid":0,"cx":2235.19736453,"cz":3392.33749128,"id":775819962,"mid":[2231.675,3401.71],"height":11.5},{"fid":1,"cx":2248.59487466,"cz":3398.23559895,"id":775819961,"mid":[2246.0550000000003,3406.9],"height":11.5},{"fid":2,"cx":2263.95092328,"cz":3403.38601661,"id":775819960,"mid":[2261.3,3411.8599999999997],"height":14.35},{"fid":3,"cx":2277.9307752,"cz":3406.46091127,"id":775819959,"mid":[2276.715,3416.12],"height":11.5},{"fid":4,"cx":2346.37345279,"cz":3401.98099552,"id":1208696165,"mid":[2347.81,3394.0],"height":11.5},{"fid":5,"cx":2363.14089603,"cz":3402.56415175,"id":775170763,"mid":[2364.12,3397.0950000000003],"height":11.5},{"fid":6,"cx":2387.8312514,"cz":3397.78905767,"id":775170762,"mid":[2382.05,3397.77],"height":14.35},{"fid":7,"cx":2432.50178895,"cz":3450.6578778,"id":775446177,"mid":[2443.6549999999997,3450.4849999999997],"height":11.5},{"fid":8,"cx":2461.94190159,"cz":3400.03883439,"id":775446178,"mid":[2471.55,3405.19],"height":14.35}],"hg":[{"fid":9,"cx":-304.19783,"cz":-868.54568,"id":769405240,"height":5.8},{"fid":10,"cx":-335.94521,"cz":-838.84296,"id":766346160,"height":5.8},{"fid":11,"cx":-270.67609,"cz":-899.29762,"id":768650372,"height":5.8},{"fid":12,"cx":-335.20252,"cz":-1073.54177,"id":770419338,"height":5.8},{"fid":13,"cx":-255.37411,"cz":-880.29263,"id":766340652,"height":5.8},{"fid":14,"cx":-341.07237,"cz":-859.89519,"id":766340645,"height":5.8},{"fid":15,"cx":-335.97165,"cz":-860.11368,"id":766340645,"height":5.8},{"fid":16,"cx":-398.28747,"cz":-701.20173,"id":766342351,"height":5.8},{"fid":18,"cx":-234.26001,"cz":-837.53315,"id":769407019,"height":5.8},{"fid":19,"cx":-216.38999,"cz":-805.74792,"id":769407018,"height":5.8},{"fid":20,"cx":-273.80475,"cz":-1042.2349,"id":766033355,"height":5.8},{"fid":21,"cx":-314.02151,"cz":-998.54933,"id":768682084,"height":5.8},{"fid":22,"cx":-22.74684,"cz":-606.14134,"id":766035806,"height":5.8},{"fid":23,"cx":-95.18058,"cz":-793.89144,"id":766323202,"height":5.8},{"fid":24,"cx":-94.09109,"cz":-789.83425,"id":766323202,"height":5.8},{"fid":25,"cx":-41.99256,"cz":-699.23878,"id":766035811,"height":5.8},{"fid":26,"cx":-165.58612,"cz":-711.45299,"id":768682646,"height":5.8},{"fid":27,"cx":-100.33399,"cz":-624.42767,"id":1251969665,"height":7.6},{"fid":29,"cx":-324.38565,"cz":-862.25712,"id":766340646,"height":5.8},{"fid":30,"cx":-377.26881,"cz":-850.31097,"id":769402409,"height":5.8},{"fid":31,"cx":-134.46397,"cz":-1139.25746,"id":766038969,"height":5.8},{"fid":32,"cx":-367.47703,"cz":-840.01251,"id":766340648,"height":5.8},{"fid":34,"cx":-274.03609,"cz":-861.52818,"id":766340641,"height":5.8}]};
 const zone=district;
 if(!cfg[zone] || window.streetDetail31_hg || typeof scene==='undefined' || !window.decodeFacade)return;
 const T=window.THREE;
 const layer=new T.Group();layer.name='streetDetail31_hg';scene.add(layer);
 const url=new URL('../city/'+zone+'.js?v=21',document.currentScript.src);
 const data=cfg[zone], ids=new Set(data.map(d=>d.id)), meshes=new Map();
 const lighting=[];
 const state=window.streetDetail31_hg={zone,meshes,status:'waiting'};
 // Keep the old tile walls, roofs and colliders. Suppress only generated storefront details.
 if(zone==='sd'&&window.streetFront08){
   const old=window.streetFront08.draw;
   window.streetFront08.draw=function(g,b,near){
     return old.call(this,g,b,near&&(!ids.has(b.id)||state.status==='error'));
   };
 }
 function compose(q,info){
   const m=window.decodeFacade(T,q.data);
   const box=new T.Box3().setFromObject(m),c=box.getCenter(new T.Vector3());
   const s=q.width/(box.max.x-box.min.x);
   if(!(s>0&&s<4))throw Error('facade scale');
   const group=new T.Group();
   m.position.set(-c.x,0,-c.z);group.add(m);group.scale.setScalar(s);
   group.position.set(q.center[0],q.y,q.center[1]);
   group.rotation.y=Math.atan2(q.front[0],q.front[1]);
   group.name='detail-'+q.fid;group.userData.osm=info.id;
   // Detailed maps have their own eaves, unrelated to the integrated map's nominal limit.
   const height=info.height||11.5;
   if(!height)throw Error('missing target');
   const exceeds=q.y+box.max.y*s>height-.025;
   const clip=exceeds?new T.Plane(new T.Vector3(0,-1,0),height-.025):null;
   if(exceeds)renderer.localClippingEnabled=true;
   m.traverse(n=>{
     if(!n.isMesh)return;
     // Preserve the window plane and width. Limit only the projections on the narrow pavement.
     if(q.fid===0||q.fid===3){
       const pos=n.geometry.attributes.position;
       for(let i=0;i<pos.count;i++){
         const z=pos.getZ(i);
         if(z<=0)continue;
         if(q.fid===0&&pos.getY(i)<.07)pos.setZ(i,z*.47);
         if(q.fid===3)pos.setZ(i,z*(.058+.032*(2.935+pos.getX(i))));
       }
       pos.needsUpdate=true;n.geometry.computeBoundingSphere();n.geometry.computeBoundingBox();
     }
     if(zone==='hg'&&!n.material.userData.streetLight){
       const mat=n.material;
       mat.userData.streetLight=true;
       const initial=mat.emissive.clone(),fill=mat.color.clone().multiply(new T.Color(1,.75,.51));
       lighting.push(f=>mat.emissive.copy(fill).multiplyScalar(f*.21/Math.max(1,mat.emissiveIntensity)).add(initial));
     }
     n.castShadow=!n.material.transparent;n.receiveShadow=true;
     if(clip){n.material.clippingPlanes=[clip];n.material.clipShadows=true;}
   });
   group.userData.height=height;group.userData.clip=exceeds;
   group.updateMatrixWorld(true);
   return group;
 }
 function load(){
   state.status='pending';
   const tag=document.createElement('script'); tag.src=url.href;
   tag.onerror=()=>state.status='error';
   tag.onload=async()=>{
     try{
       const raw=atob(window.streetZip31),a=new Uint8Array(raw.length);
       for(let i=0;i<raw.length;i++)a[i]=raw.charCodeAt(i);
       const src=await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream('gzip'))).json();
       window.streetZip31=null;window.FRONTS31=src;
       const groups=data.filter(d=>zone!=='hg'||d.fid!==22).map(d=>{
         const q=src.find(q=>q.fid===d.fid);
         if(!q||Math.hypot(q.center[0]-d.cx,q.center[1]-d.cz)>.01)throw Error('facade version');
         return [q,compose(q,d)];
       });
       for(const [q,m]of groups){
         layer.add(m);meshes.set(q.fid,m);q.data=null;
         // A single pedestrian courtyard. Its rear edge meets the existing building.
         if(q.boundary)addSolid04([...q.boundary,q.boundary[0]],[],0,2.8,'detail-courtyard-'+q.fid);
       }
       state.status='ready';sync();
     }catch(err){state.status='error';console.warn('Street detail',err.message);}
   };
   document.head.appendChild(tag);
 }
 let oldNight=-1;
 function sync(){
   if(lighting.length){
     const night=Math.min(1,Math.max(0,1-sun.intensity*1.8));
     if(Math.abs(oldNight-night)>.005){
       oldNight=night;
       for(const update of lighting)update(night);
     }
   }
   for(const q of data){
     const dist=Math.hypot(x-q.cx,z-q.cz);
     if(dist<360&&state.status==='waiting')load();
     const m=meshes.get(q.fid);if(m)m.visible=dist<235;
   }
 }
 const old=scene.onBeforeRender;
 scene.onBeforeRender=function(...args){
   old?.apply(this,args);
   sync();
 };
})();

}
{const district='sd';
// B19 detailed districts. Separate visual layer; the district engines own the buildings.
(()=>{
 'use strict';
 const cfg={"sd":[{"fid":0,"cx":2235.19736453,"cz":3392.33749128,"id":775819962,"mid":[2231.675,3401.71],"height":11.5},{"fid":1,"cx":2248.59487466,"cz":3398.23559895,"id":775819961,"mid":[2246.0550000000003,3406.9],"height":11.5},{"fid":2,"cx":2263.95092328,"cz":3403.38601661,"id":775819960,"mid":[2261.3,3411.8599999999997],"height":14.35},{"fid":3,"cx":2277.9307752,"cz":3406.46091127,"id":775819959,"mid":[2276.715,3416.12],"height":11.5},{"fid":4,"cx":2346.37345279,"cz":3401.98099552,"id":1208696165,"mid":[2347.81,3394.0],"height":11.5},{"fid":5,"cx":2363.14089603,"cz":3402.56415175,"id":775170763,"mid":[2364.12,3397.0950000000003],"height":11.5},{"fid":6,"cx":2387.8312514,"cz":3397.78905767,"id":775170762,"mid":[2382.05,3397.77],"height":14.35},{"fid":7,"cx":2432.50178895,"cz":3450.6578778,"id":775446177,"mid":[2443.6549999999997,3450.4849999999997],"height":11.5},{"fid":8,"cx":2461.94190159,"cz":3400.03883439,"id":775446178,"mid":[2471.55,3405.19],"height":14.35}],"hg":[{"fid":9,"cx":-304.19783,"cz":-868.54568,"id":769405240,"height":5.8},{"fid":10,"cx":-335.94521,"cz":-838.84296,"id":766346160,"height":5.8},{"fid":11,"cx":-270.67609,"cz":-899.29762,"id":768650372,"height":5.8},{"fid":12,"cx":-335.20252,"cz":-1073.54177,"id":770419338,"height":5.8},{"fid":13,"cx":-255.37411,"cz":-880.29263,"id":766340652,"height":5.8},{"fid":14,"cx":-341.07237,"cz":-859.89519,"id":766340645,"height":5.8},{"fid":15,"cx":-335.97165,"cz":-860.11368,"id":766340645,"height":5.8},{"fid":16,"cx":-398.28747,"cz":-701.20173,"id":766342351,"height":5.8},{"fid":18,"cx":-234.26001,"cz":-837.53315,"id":769407019,"height":5.8},{"fid":19,"cx":-216.38999,"cz":-805.74792,"id":769407018,"height":5.8},{"fid":20,"cx":-273.80475,"cz":-1042.2349,"id":766033355,"height":5.8},{"fid":21,"cx":-314.02151,"cz":-998.54933,"id":768682084,"height":5.8},{"fid":22,"cx":-22.74684,"cz":-606.14134,"id":766035806,"height":5.8},{"fid":23,"cx":-95.18058,"cz":-793.89144,"id":766323202,"height":5.8},{"fid":24,"cx":-94.09109,"cz":-789.83425,"id":766323202,"height":5.8},{"fid":25,"cx":-41.99256,"cz":-699.23878,"id":766035811,"height":5.8},{"fid":26,"cx":-165.58612,"cz":-711.45299,"id":768682646,"height":5.8},{"fid":27,"cx":-100.33399,"cz":-624.42767,"id":1251969665,"height":7.6},{"fid":29,"cx":-324.38565,"cz":-862.25712,"id":766340646,"height":5.8},{"fid":30,"cx":-377.26881,"cz":-850.31097,"id":769402409,"height":5.8},{"fid":31,"cx":-134.46397,"cz":-1139.25746,"id":766038969,"height":5.8},{"fid":32,"cx":-367.47703,"cz":-840.01251,"id":766340648,"height":5.8},{"fid":34,"cx":-274.03609,"cz":-861.52818,"id":766340641,"height":5.8}]};
 const zone=district;
 if(!cfg[zone] || window.streetDetail31_sd || typeof scene==='undefined' || !window.decodeFacade)return;
 const T=window.THREE;
 const layer=new T.Group();layer.name='streetDetail31_sd';scene.add(layer);
 const url=new URL('../city/'+zone+'.js?v=21',document.currentScript.src);
 const data=cfg[zone], ids=new Set(data.map(d=>d.id)), meshes=new Map();
 const lighting=[];
 const state=window.streetDetail31_sd={zone,meshes,status:'waiting'};
 // Keep the old tile walls, roofs and colliders. Suppress only generated storefront details.
 if(zone==='sd'&&window.streetFront08){
   const old=window.streetFront08.draw;
   window.streetFront08.draw=function(g,b,near){
     return old.call(this,g,b,near&&(!ids.has(b.id)||state.status==='error'));
   };
 }
 function compose(q,info){
   const m=window.decodeFacade(T,q.data);
   const box=new T.Box3().setFromObject(m),c=box.getCenter(new T.Vector3());
   const s=q.width/(box.max.x-box.min.x);
   if(!(s>0&&s<4))throw Error('facade scale');
   const group=new T.Group();
   m.position.set(-c.x,0,-c.z);group.add(m);group.scale.setScalar(s);
   group.position.set(q.center[0],q.y,q.center[1]);
   group.rotation.y=Math.atan2(q.front[0],q.front[1]);
   group.name='detail-'+q.fid;group.userData.osm=info.id;
   // Detailed maps have their own eaves, unrelated to the integrated map's nominal limit.
   const height=info.height||11.5;
   if(!height)throw Error('missing target');
   const exceeds=q.y+box.max.y*s>height-.025;
   const clip=exceeds?new T.Plane(new T.Vector3(0,-1,0),height-.025):null;
   if(exceeds)renderer.localClippingEnabled=true;
   m.traverse(n=>{
     if(!n.isMesh)return;
     // Preserve the window plane and width. Limit only the projections on the narrow pavement.
     if(q.fid===0||q.fid===3){
       const pos=n.geometry.attributes.position;
       for(let i=0;i<pos.count;i++){
         const z=pos.getZ(i);
         if(z<=0)continue;
         if(q.fid===0&&pos.getY(i)<.07)pos.setZ(i,z*.47);
         if(q.fid===3)pos.setZ(i,z*(.058+.032*(2.935+pos.getX(i))));
       }
       pos.needsUpdate=true;n.geometry.computeBoundingSphere();n.geometry.computeBoundingBox();
     }
     if(zone==='hg'&&!n.material.userData.streetLight){
       const mat=n.material;
       mat.userData.streetLight=true;
       const initial=mat.emissive.clone(),fill=mat.color.clone().multiply(new T.Color(1,.75,.51));
       lighting.push(f=>mat.emissive.copy(fill).multiplyScalar(f*.21/Math.max(1,mat.emissiveIntensity)).add(initial));
     }
     n.castShadow=!n.material.transparent;n.receiveShadow=true;
     if(clip){n.material.clippingPlanes=[clip];n.material.clipShadows=true;}
   });
   group.userData.height=height;group.userData.clip=exceeds;
   group.updateMatrixWorld(true);
   return group;
 }
 function load(){
   state.status='pending';
   const tag=document.createElement('script'); tag.src=url.href;
   tag.onerror=()=>state.status='error';
   tag.onload=async()=>{
     try{
       const raw=atob(window.streetZip31),a=new Uint8Array(raw.length);
       for(let i=0;i<raw.length;i++)a[i]=raw.charCodeAt(i);
       const src=await new Response(new Blob([a]).stream().pipeThrough(new DecompressionStream('gzip'))).json();
       window.streetZip31=null;window.FRONTS31=src;
       const groups=data.filter(d=>zone!=='hg'||d.fid!==22).map(d=>{
         const q=src.find(q=>q.fid===d.fid);
         if(!q||Math.hypot(q.center[0]-d.cx,q.center[1]-d.cz)>.01)throw Error('facade version');
         return [q,compose(q,d)];
       });
       for(const [q,m]of groups){
         layer.add(m);meshes.set(q.fid,m);q.data=null;
         // A single pedestrian courtyard. Its rear edge meets the existing building.
         if(q.boundary)addSolid04([...q.boundary,q.boundary[0]],[],0,2.8,'detail-courtyard-'+q.fid);
       }
       state.status='ready';sync();
     }catch(err){state.status='error';console.warn('Street detail',err.message);}
   };
   document.head.appendChild(tag);
 }
 let oldNight=-1;
 function sync(){
   if(lighting.length){
     const night=Math.min(1,Math.max(0,1-sun.intensity*1.8));
     if(Math.abs(oldNight-night)>.005){
       oldNight=night;
       for(const update of lighting)update(night);
     }
   }
   for(const q of data){
     const dist=Math.hypot(x-q.cx,z-q.cz);
     if(dist<360&&state.status==='waiting')load();
     const m=meshes.get(q.fid);if(m)m.visible=dist<235;
   }
 }
 const old=scene.onBeforeRender;
 scene.onBeforeRender=function(...args){
   old?.apply(this,args);
   sync();
 };
})();

}
})();
