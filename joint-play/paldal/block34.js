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
 const a=document.createElement('script');a.src=new URL('street34/v'+k+'.js',source);a.onload=()=>a.remove();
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
  if(q.id===31)cutWell(q);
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
const visit=items.get(new URLSearchParams(location.search).get('road34'));
if(visit?.start)window.materialReady.then(()=>{
  const [u,v,a]=visit.start;request(visit.key);
  if(onboard||Math.abs(drive.speed())>.01||job||customRide||navToPump)return;
  const ground=driveSurface(u,v),surf=roadSurfaceForPlacement(u,v);
  if(!surf?.ok||surf.sidewalk||!ground.ok||blocked(u,v,ground,null,a))return;
  openPaldal.reset();x=u;z=v;yaw=a;drive.reset(0);reviewLift=ground.lift||0;lastTurn=null;lastLeg='';
  for(let i=0;i<25;i++)streamTiles(x,z);
  state.started=visit.key;
  const hint=document.createElement('aside');
  hint.style.cssText='position:fixed;top:17%;left:50%;transform:translateX(-50%);padding:.6em 1em;background:#0d192fee;color:white;border:1px solid #607283;border-radius:7px;pointer-events:none;z-index:10;font:600 14px system-ui';
  hint.textContent='행궁동 검수  ·  '+visit.address+' 부근  ·  '+Math.round(Math.hypot(u-visit.c[0],v-visit.c[1]))+' m';
  document.body.appendChild(hint);setTimeout(()=>hint.remove(),4900);
  sync();
});

})();
