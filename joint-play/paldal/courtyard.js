/* 278 Hyowon-ro | private, locally generated geometry.
   Alignment: OSM 53256238, axis along the fourth edge. Dimensions of the
   elevations and paving are visual estimates. No photographic textures.
   The curved front is parameterised by distance from the centre door. */
const HyowonCourt=(()=>{
 const {sin,cos,PI,min,max,abs,hypot}=Math;
 const C=.950095,S=.311960,X=1413.172-67.5*C,Z=1825.738-67.5*S;
 const local=(x,z)=>[(x-X)*C+(z-Z)*S,(z-Z)*C-(x-X)*S];
 // Match the in-game curb to the edges of the eastbound and turn surfaces.
 const kerb=[[67.6,-11.51],[25.8,-11.55],[16.55,-6.21],[6.65,-1.18],[.62,2.26],[-9.92,12.95],[-21.97,27.47],[-22.04,60.3]];
 const sidewalk=[...kerb,[1.35,60.3],[1.35,25],[5.75,14.3],[11,8.5],[17,5],[28,2.3],[67.6,1.3]];
 function onPaving(x,z){
  if(x<1307||x>1419||z<1792||z>1865)return false;
  const [u,v]=local(x,z);
  let inside=false;
  for(let i=0,j=sidewalk.length-1;i<sidewalk.length;j=i++){
   const [a,b]=sidewalk[j],[c,d]=sidewalk[i],dx=c-a,dz=d-b;
   if((b>v)!==(d>v)&&u<a+dx*(v-b)/dz)inside=!inside;
   if(i>0&&i<kerb.length){
    const h=max(0,min(1,((u-a)*dx+(v-b)*dz)/(dx*dx+dz*dz)));
    if(hypot(u-a-h*dx,v-b-h*dz)<.53)return true;
   }
  }
  return inside;
 }
 // Use the street system's breakable trees, registered once before instance baking.
 const planting=[[60,-8.72],[52.5,-8.2],[38,-8.3],[28,-8.6],[19,-5.05],[11.65,-1.34],
  [-4.1,12],[-7.7,19.8],[-9.45,28.4],[-9.17,38],[-9.52,46],[-9.25,55.23],
  [-19.3,32.1],[-19.5,43.2],[-19.85,54.2]];
 function plantTrees(create){
  for(const [i,[u,v]] of planting.entries())create(X+C*u-S*v,Z+S*u+C*v,3.35+1.18*sin(i*2.45+.1),2781+i);
 }
 // Cache only materials. Tile meshes are owned and disposed by the game.
 let shared;
 function palette(T,day,dusk,sunDirection){
  if(shared)return shared;
  const dict={};
  for(const [kind,rough,metal] of [['shell',.77,.02],['metal',.48,.24],['glass',.18,.32],['pavers',.93,0],['lights',.32,.06],['plant',.97,0]]){
   const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:rough,metalness:metal});
   m.name='Court278_'+kind;
   m.customProgramCacheKey=()=>m.name;
   m.onBeforeCompile=q=>{
    Object.assign(q.uniforms,{day278:day,dusk278:dusk,sun278:sunDirection});
    // Both sides of the thin cladding cast shadows. A signed mesh normal
    // pushes half of the receivers into the surface. Bias toward the sun
    // instead, only on this building, leaving the game's shadow rig intact.
    const shadows=T.ShaderChunk.shadowmap_vertex.replace(
      'shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias',
      'normalize(sun278) * .116'
    );
    q.vertexShader='uniform vec3 sun278;\n'+q.vertexShader.replace('#include <shadowmap_vertex>',shadows);
    q.vertexShader='varying vec3 courtP;\nvarying vec3 courtN;\n'+q.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      courtP=position;
      courtN=mat3(modelMatrix)*normal;`);
    const common=`
     varying vec3 courtP;
     varying vec3 courtN;
     uniform float day278,dusk278;
     float hash278(vec2 p){
      vec3 r=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
      r+=dot(r,r.yzx+33.33);return fract((r.x+r.y)*r.z);
     }
     float joint278(vec2 cells,float width){
      vec2 d=abs(fract(cells+.5)-.5),w=max(fwidth(cells),vec2(.001));
      vec2 j=(1.-smoothstep(vec2(width),w+width,d))*min(vec2(1.),vec2(width*2.)/w);
      return max(j.x,j.y);
     }
    `;
    let body='';
    if(kind==='glass')body=`
     // View-dependent skyline, reflected tower bays and warm occupied rooms.
     vec3 V=normalize(inverseTransformDirection(-vViewPosition,viewMatrix));
     vec3 R=reflect(V,normalize(courtN));
     float horiz=(R.x+.56*R.z)*7.2+courtP.x*.051-courtP.z*.056;
     float ry=R.y+courtP.y*.0038;
     float lot=hash278(vec2(floor(horiz),19.));
     float sky278=smoothstep(.04+lot*.25,.055+lot*.25,ry);
     vec2 opp=vec2(horiz*7.,ry*34.);
     float check=joint278(opp,.094);
     float glint=smoothstep(.27,.92,1.-abs(dot(normalize(courtN),V)));
     float floorId=floor(courtP.y/3.29);
     vec3 city=mix(vec3(.05,.078,.103),vec3(.33,.405,.47),lot*.73+check*.29);
     vec3 blue=mix(vec3(.74,.87,1.),vec3(.2,.48,.71),smoothstep(.14,.74,ry));
     vec3 reflected=mix(city,blue,sky278);
     float lit=hash278(vec2(floor((courtP.x+courtP.z)*.46),floorId));
     vec3 hue=mix(vec3(1.),vec3(1.4,.85,.58),dusk278);
     float teal=smoothstep(.021,.050,diffuseColor.g-diffuseColor.r);
     float window278=.82+.18*hash278(floor(opp));
     outgoingLight+=reflected*hue*(.065+day278*.93)*(.04+glint*.16+.088*sky278)*window278;
     outgoingLight+=(vec3(.004,.053,.063)+vec3(.003,.012,.006)*check)*teal*(.035+day278*.965)*window278;
     outgoingLight+=vec3(.94,.60,.31)*smoothstep(.76,.83,lit)*(.27*(1.-day278))*step(32.,courtP.y);
    `;
    if(kind==='shell'||kind==='pavers')body=(kind==='pavers'?`
     vec2 grid=courtP.xz*vec2(1.26,1.8);
     float stripe=step(.81,fract((courtP.x-courtP.z)/6.4));
     outgoingLight*=mix(1.,.84,stripe)*(.9+.19*hash278(floor(grid)));
     outgoingLight*=1.-.41*joint278(grid,.013);
     float d=max(0.,length(min(courtP.xz-vec2(27.7,29.3),vec2(0.)))-28.4);
     outgoingLight*=.64+.36*smoothstep(0.,3.5,d);
    `:`
     vec2 grid=vec2((courtP.x-courtP.z)*.76,courtP.y*.94);
     float grain=hash278(floor(courtP.xz*147.+courtP.y*153.));
     outgoingLight*=(.985+grain*.03)*(.968+.055*hash278(floor(grid)));
     outgoingLight*=1.-.26*joint278(grid,.006);
     outgoingLight*=.64+.36*smoothstep(.13,1.45,courtP.y);
     outgoingLight+=diffuseColor.rgb*day278*vec3(.073,.087,.11)*smoothstep(.1,.95,courtP.y);
    `);
    if(kind==='lights')body='outgoingLight+=diffuseColor.rgb*(.62+1.14*(1.-day278));';
    q.fragmentShader=common+q.fragmentShader.replace('#include <opaque_fragment>',body+'\n#include <opaque_fragment>');
   };
   dict[kind]=m;
  }
  return shared=dict;
 }
 function install(T,parent,polygon,day,dusk,sunDirection){
  if(polygon.length<11||hypot(polygon[4][0]-1413.172,polygon[4][1]-1825.738)>.25)throw new Error('278: footprint revision requires review');
  const group=new T.Group();
  group.name='HyowonCourt_278';group.position.set(X,0,Z);group.rotation.y=-Math.atan2(S,C);
  group.userData={id:53256238,reference:'visual reconstruction',wings:2,storeys:17};
  parent.add(group);
  const materials=palette(T,day,dusk,sunDirection),batches=new Map(),colors=new Map();
  let seed=278;
  function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  const pick=a=>a[Math.floor(rnd()*a.length)];
  function tri(k,c,a,b,d){
   let batch=batches.get(k);
   if(!batch)batches.set(k,batch={p:[],c:[]});
   if(!colors.has(c))colors.set(c,new T.Color(c).toArray());
   const color=colors.get(c);
   batch.p.push(...a,...b,...d);batch.c.push(...color,...color,...color);
  }
  function Q(k,c,a,b,d,e){tri(k,c,a,b,d);tri(k,c,a,d,e)}
  const cap=(p,y,c,k='shell')=>{
   const vv=p.map(([u,v])=>[u,y,v]);
   for(const [a,b,d] of T.ShapeUtils.triangulateShape(p.map(r=>new T.Vector2(...r)),[]))tri(k,c,vv[a],vv[b],vv[d]);
  };
  const plane=(f,k,c,a,b,y,h,d)=>Q(k,c,f(a,y,d),f(b,y,d),f(b,h,d),f(a,h,d));
  // Coordinates along frontage, elevation, inset. Positive inset goes inside.
  function solid(f,k,c,a,b,y,h,d,e,back=false){
   const A=f(a,y,d),B=f(b,y,d),D=f(b,h,d),E=f(a,h,d),F=f(a,y,e),G=f(b,y,e),H=f(b,h,e),I=f(a,h,e);
   Q(k,c,A,B,D,E);Q(k,c,A,E,I,F);Q(k,c,D,B,G,H);
   Q(k,c,E,D,H,I);Q(k,c,B,A,F,G);if(back)Q(k,c,G,F,I,H);
  }
  const vec=(u,y,v)=>[u,y,v];
  const box=(x,y,z,w,h,l,c,k='shell')=>solid(vec,k,c,x,x+w,y,y+h,z,z+l,true);
  const strip=(a,b)=>{const [x,z]=a,dx=b[0]-x,dz=b[1]-z,r=hypot(dx,dz);
   return (u,y,d)=>[x+(dx*u-dz*d)/r,y,z+(dz*u+dx*d)/r]};
  const R=28.25,half=PI*R/4;
  function front(u,y,d){
   if(u>half)return [27.7+(u-half),y,1.05-(u-half)*.02638+d];
   if(u< -half)return [-.55+(-u-half)*.033+d,y,29.3-u-half];
   const a=PI/4+u/R;
   return [27.7-(R-d)*cos(a),y,29.3-(R-d)*sin(a)];
  }
  const s0=-(half+31.03),s1=half+39.8,H=32.1;
  const chalk=0xe6e5dd,white=0xfafafa,ash=0xbdbbb6,edge=0x858585,
    frame=0x282c33,brass=0x957457,trim=0x484849,bronze=0x493d39;
  const paving=0xbeb9b0;
  cap(sidewalk,.153,paving,'pavers');
  for(let i=1;i<kerb.length;i++){
   const a=kerb[i-1],b=kerb[i],l=hypot(b[0]-a[0],b[1]-a[1]),f=strip(a,b);
   solid(f,'shell',0xd4d1bf,0,l,.015,.172,-.22,0,true);
   plane(f,'metal',0x666461,0,l,.025,.07,.006);
   Q('shell',0x757373,f(0,.157,-.72),f(l,.157,-.72),f(l,.157,-.60),f(0,.157,-.60));
  }
  const corners=[[67.5,0],[67.5,111.3],[35.94,111.21],[36.26,59.4],[.49,60.33]];
  const arc=Array.from({length:51},(_,i)=>{const [u,,v]=front(half-i*half/25,0,0);return [u,v]});
  const footprint=[...corners.reverse(),...arc];
  cap(footprint,H-.27,0xb8b8b5);
  for(let i=1;i<corners.length;i++){
   const a=corners[i-1],b=corners[i],l=hypot(a[0]-b[0],a[1]-b[1]),f=strip(a,b);
   plane(f,'shell',0xccc9c1,0,l,0,H,0);
   for(let j=0;j<6;j++){
    const y=j*5.2+1.1;
    for(let q=1;q<l-2;q+=3.55){
     plane(f,'glass',0x415464,q,q+2.22,y,y+2.92,-.06);
     plane(f,'metal',trim,q+1.07,q+1.16,y,y+2.92,-.08);
    }
   }
  }
  function sweep(a,b,fn,width=1.42){
   const n=Math.ceil((b-a)/width);
   for(let i=0;i<n;i++)fn(a+(b-a)*i/n,a+(b-a)*(i+1)/n);
  }
  sweep(s0,s1,(a,b)=>{
   solid(front,'shell',chalk,a,b,H-.51,H+.36,-.04,.39,true);
   solid(front,'metal',ash,a,b,H+.36,H+.43,-.10,.45,true);
   plane(front,'shell',0x575351,a,b,0,H-.38,3.2);
  });

  // Each bay has a through-cut arch, a curved reveal and independent frames.
  // Horizontal spandrels are continuous behind the tall arches.
  const glass0=[0x0c4d57,0x14515c,0x0e4650,0x165764,0x17414a,0x0b424a],
        glass1=[0x272831,0x252b34,0x383a41,0x343333,0x422f29,0x272b2e];
  function opening(left,right,u,r,base,top,lo,hi,tall,door){
   const f=front,cy=hi-r,L=u-r,B=u+r,
     deep=tall?.41:.53,col=tall?frame:bronze,doorH=door?5.38:3.56,
     start=lo<.6?doorH:lo;
   function stone(a,b,h,Y){
    sweep(a,b,(v,w)=>plane(f,'shell',chalk,v,w,h,Y,0));
   }
   stone(left,L,base,top);stone(B,right,base,top);
   if(lo>base)stone(L,B,base,lo);
   for(const x of [L,B]){
    Q('shell',ash,f(x,lo,0),f(x,cy,0),f(x,cy,deep),f(x,lo,deep));
    const lip=x===L?.066:-.066;
    plane(f,'metal',col,x,x+lip,lo,cy,deep-.014);
   }
   if(lo>.6)solid(f,'metal',0x756e66,L-.05,B+.05,lo-.083,lo+.02,-.07,deep);
   const n=door?28:14;
   const at=(angle,radius,d)=>f(u+radius*sin(angle),cy+radius*cos(angle),d);
   for(let j=0;j<n;j++){
    const a=PI*(j/n-.5),b=PI*((j+1)/n-.5);
    const A=at(a,r,0),D=at(b,r,0),G=at(a,r,deep),I=at(b,r,deep);
    Q('shell',chalk,A,D,f(u+r*sin(b),top,0),f(u+r*sin(a),top,0));
    Q('shell',ash,A,D,I,G);
    Q('metal',col,G,I,at(b,r-.07,deep-.015),at(a,r-.07,deep-.015));
    tri('glass',tall?0x215e67:0x342f33,G,I,f(u,cy,deep));
    if((door&&j%2===0)||(!door&&j%4===1)){
     Q('metal',col,at(a,r,deep-.055),at(a+.028,r,deep-.055),at(a+.028,.11,deep-.055),at(a,.11,deep-.055));
    }
   }
   const cols=door?9:tall?4:3;
   for(let i=0;i<cols;i++){
    const a=L+2*r*i/cols,b=L+2*r*(i+1)/cols;
    for(let level=0;level<6;level++){
     const h=max(start,level*5.28),y=min(cy,(level+1)*5.28);
     if(h>=y)continue;
     const t=max(h,y-(level<5&&y<cy-.05?(tall?1.29:.84):0));
     if(t>h)plane(f,'glass',pick(tall?glass0:glass1),a,b,h,t,deep);
     if(y>t)plane(f,'glass',tall?0x101823:0x201e20,a,b,t,y,deep);
    }
    const p=a+.018,h=cy+Math.sqrt(max(0,r*r-(p-u)**2));
    plane(f,'metal',col,p-.023,p+.027,start,h-.04,deep-.065);
    if(tall){
     const x=(a+b)*.5;
     plane(f,'metal',0x121d23,x-.015,x+.015,start,cy+Math.sqrt(r*r-(x-u)**2)-.032,deep-.036);
    }
   }
   const rail=(y,w)=>{
    const k=y<cy?r:Math.sqrt(max(0,r*r-(y-cy)**2));
    sweep(u-k,u+k,(a,b)=>plane(f,'metal',col,a,b,y-w/2,y+w/2,deep-.081),1.17);
   };
   rail(cy,.108);
   for(let h=start+.86;h<hi-.15;h+=tall?.84:1.51)rail(h,.043);
   for(let h=5.28;h<cy;h+=5.28)if(h>start){rail(h,.13);rail(h-(tall?1.29:.84),.07);}
   if(lo<.6){
    const rot=door?2.55:deep+.27;
    for(const x of [L,B]){
     Q('shell',door?0x887b6d:ash,f(x,.13,deep),f(x,doorH,deep),f(x,doorH,rot),f(x,.13,rot));
    }
    Q('metal',0x695748,f(L,doorH,deep),f(B,doorH,deep),f(B,doorH,rot),f(L,doorH,rot));
    const count=door?6:2;
    for(let i=0;i<count;i++){
     const a=L+2*r*i/count,b=L+2*r*(i+1)/count;
     plane(f,'glass',pick([0x284350,0x312e27,0x353e3b,0x1c2b38]),a,b,.21,doorH,rot);
     for(const x of [a,b-.048])solid(f,'metal',brass,x,x+.048,.175,doorH,rot-.102,rot);
     if(door||i%2===1){
      const h=i%2?a+.15:b-.15;
      solid(f,'metal',0xc3a782,h,h+.039,.84,1.82,rot-.23,rot-.142,true);
     }
    }
    for(const y of [.21,2.82,doorH-.2])solid(f,'metal',brass,L,B,y,y+.105,rot-.146,rot);
    solid(f,'metal',door?0x433e3b:trim,L-.03,B+.03,doorH-.21,doorH+.095,deep-.17,rot);
    plane(f,'lights',0xffd79d,L+.12,B-.12,doorH-.155,doorH-.107,deep-.18);
    if(door){
     // Recess, coffered soffit, narrow lamps and a pair of metal-clad jambs.
     for(let i=-2;i<=2;i++){
      solid(f,'metal',0x4c4137,i-.065,i+.065,doorH-.25,doorH-.07,deep+.16,rot,true);
      solid(f,'lights',0xffd19c,i-.18,i+.18,doorH-.27,doorH-.22,1.35,1.64,true);
     }
     for(const x of [L+.08,B-.19])solid(f,'metal',0xb29e85,x,x+.11,.18,doorH-.16,.21,rot,true);
     for(const x of [-1.75,-.62,.62,1.75])plane(f,'metal',0xcbb891,x-.047,x+.047,2.91,doorH-.23,rot-.16);
     for(let j=0;j<3;j++){
      const z=-1.42+j*.58;
      Q('shell',[ash,0x888883,0xc2c1b6][j],f(L-.21,.164,z),f(B+.21,.164,z),f(B+.21,.164,z+.55),f(L-.21,.164,z+.55));
     }
     solid(f,'shell',0xc0bcae,L,B,.03,.165,-.01,rot+.3,true);
     for(const side of [-1,1]){
      const x=side*(r+.45);
      solid(f,'metal',0x483930,x-.135,x+.135,.18,4.25,-.076,.01);
      plane(f,'lights',0xf4bc7e,x-.042,x+.042,.87,3.98,-.084);
     }
    }else solid(f,'shell',0x918c84,L,B,.03,.171,-.01,rot+.2,true);
   }
  }
  const core=[[-14.05,-10.41,-12.12,1.03],[-10.41,-6.94,-8.64,1.03],[-6.94,-3.23,-5.16,1.31],[-3.23,3.23,0,2.48],[3.23,6.94,5.16,1.31],[6.94,10.41,8.64,1.03],[10.41,14.05,12.12,1.03]];
  for(const [a,b,u,r] of core)opening(a,b,u,r,-.02,H-.51,.16,30.82,true,u===0);
  for(const [a,b,n] of [[s0,-14.05,10],[14.05,s1,11]]){
   const step=(b-a)/n;
   for(let j=0;j<n;j++){
    const l=a+j*step,u=l+step*.5,r=step*(j===0||j===n-1?.344:.325);
    for(const [bottom,top,lo,hi] of [[-.02,10.66,.16,9.51],[10.66,21.12,10.93,19.94],[21.12,H-.51,21.37,30.32]]){
     opening(l,l+step,u,r,bottom,top,lo,hi,false,false);
    }
    for(const h of [10.68,21.14])solid(front,'shell',ash,l,l+step,h,h+.045,-.022,.035);
    for(const s of [l+.07,l+step-.07]){
     plane(front,'shell',edge,s-.035,s+.035,.16,3.95,-.018);
    }
    solid(front,'shell',0x8e8b82,l,u-r,.11,.54,-.08,.04);
    solid(front,'shell',0x8e8b82,u+r,l+step,.11,.54,-.08,.04);
   }
  }

  // Slender perpendicular wings. The two ends look across a diagonal void.
  const leafGeo=new T.DodecahedronGeometry(1,0).getAttribute('position');
  function shrub(x,y,z,r,h,d,green){
   const f=i=>[x+leafGeo.getX(i)*r,y+leafGeo.getY(i)*h,z+leafGeo.getZ(i)*d];
   for(let i=0;i<leafGeo.count;i+=3)tri('plant',pick(green),f(i),f(i+1),f(i+2));
  }
  const greens=[0x354426,0x5c6c3c,0x414d2b,0x617037,0x526333];
  function wing(name,f,length,depth,bays){
   const pitch=3.32,roof=H+10*pitch+.51;
   const W=(k,c,x,x2,y,y2,d,d2)=>solid(f,k,c,x,x2,y,y2,d,d2,true);
   W('shell',0x6f7378,.02,length-.02,H-.4,roof-.27,.73,depth-.66);
   // End panels and vertical metal seams, narrow shadow gap at the base.
   for(const a of [0,length-.56]){
    W('shell',white,a,a+.56,H+.05,roof,-.03,depth+.03);
    const x=a===0?-.006:length+.006;
    for(let h=.13;h<depth-.2;h+=.49)Q('shell',0xe4e7e9,f(x,H+.05,h),f(x,roof,h),f(x,roof,h+.013),f(x,H+.05,h+.013));
   }
   const step=(length-1.12)/bays;
   const colors278=[0x20303e,0x1b242e,0x243442,0x302f33,0x292d32,0x444445,0x162833];
   for(let j=0;j<10;j++){
    const bot=H+j*pitch,low=bot+.53,high=bot+pitch-.055;
    solid(f,'shell',white,.4,length-.4,bot,low,-.04,.87);
    plane(f,'metal',0x69727a,.46,length-.46,low,low+.08,.065);
    plane(f,'metal',0x1d2229,.44,length-.44,high-.07,high+.05,.28);
    for(let i=0;i<bays;i++){
     const u=.56+step*i,b=u+step;
     const gold=(i%4===2||i%7===3)&&rnd()<.78;
     const a=u+((i%3===0)?.22:.125),c=b-.1;
     const divider=a+(c-a)*(.43+.14*(i%2));
     const g=pick(colors278);
     plane(f,'glass',g,a,divider,low,high,.487);
     plane(f,'glass',pick(colors278),divider,c,low,high,.487);
     if(gold)plane(f,'metal',pick([0x9a795a,0x655445,0x775b43,0x8a6847]),a,a+.44,low,high,.38);
     if(rnd()<.48){
      const h=high-rnd()*1.03-.14;
      plane(f,'glass',pick([0x777775,0x9b9487,0x61656a]),divider,c,h,high,.474);
     }
     solid(f,'shell',i%3===0?white:0xd6d9db,u-.105,a,low,high,.035,.538);
     for(const x of [a,divider,c-.03])plane(f,'metal',frame,x-.03,x+.03,low,high,.36);
     for(const y of [low+.06,low+.89,high-.38])plane(f,'metal',frame,a,c,y,y+.048,.354);
     plane(f,'glass',0x293441,a,c,low,low+.32,.32);
     solid(f,'metal',0x76828f,a,c,low+.905,low+.94,.135,.32);
     for(let l=0;l<6;l++)plane(f,'metal',0x63686b,a+.34*l,a+.34*l+.026,low+.08,low+.905,.16);
     if(i%5===0){
      plane(f,'metal',0x847f71,c-.29,c-.02,low+.32,high,.301);
      for(let l=0;l<8;l++)plane(f,'metal',0x383e42,c-.29,c,low+.42+l*.18,low+.48+l*.18,.26);
     }
     plane(f,'glass',pick(colors278),u+.07,b-.06,low,high,depth-.25);
    }
    W('shell',chalk,.45,length-.45,bot,low,depth-.74,depth);
   }
   W('shell',white,0,length,roof-.58,roof,-.055,.84);
   W('shell',chalk,0,length,roof-.58,roof,depth-.65,depth+.06);
   W('metal',0x939a99,.5,length-.5,roof-.37,roof-.32,.7,depth-.6);
   for(const x of [length*.28,length*.70]){
    W('shell',0xd6d6d0,x-3.4,x+3.4,roof-.34,roof+1.39,depth*.49,depth-.91);
    W('shell',white,x-3.55,x+3.53,roof+1.39,roof+1.54,depth*.49-.11,depth-.82);
    W('metal',0x454649,x-1.85,x+1.85,roof+.29,roof+1.1,depth*.49-.05,depth*.49);
    for(let i=0;i<6;i++)plane(f,'metal',edge,x-1.85,x+1.85,roof+.34+i*.127,roof+.38+i*.127,depth*.49-.07);
   }
   for(let i=1;i<length-3;i+=2.3){
    const q=.28+rnd()*.58;
    W('metal',0xbdc3c4,i,i+1.38,roof-.32,roof+q,1.78,2.82);
    for(let l=0;l<5;l++)plane(f,'metal',0x646767,i+.1,i+1.28,roof-.15+l*.096,roof-.10+l*.096,1.747);
   }
  }
  wing('north',(u,y,d)=>[16.96+u,y,4.24+d],49.68,9.74,21);
  wing('west',(u,y,d)=>[2.22+d,y,17.57+u],41.75,9.85,18);
  // Terrace between the two gables. All paving sits over the podium cap.
  box(12.3,H-.21,14.87,18.4,.15,15.75,0xb4b4ac,'pavers');
  for(let i=0;i<3;i++){
   box(16.04+.51*i,H-.267,13.15,11.57,.07+.05*i,.54,ash);
  }
  for(let i=0;i<8;i++){
   box(17.45+i*1.37,H-.222,31.12,1.24,.09,5.9,0xa3a19b,'pavers');
   box(31.2,H-.219,19.4+i*1.37,6.9,.09,1.24,0xa3a19b,'pavers');
  }
  for(let i=0;i<32;i++){
   const angle=i*PI/16,f=(u,y,d)=>[24.8+u*cos(angle)-d*sin(angle),y,24.7+d*cos(angle)+u*sin(angle)];
   solid(f,'metal',0x675542,-.66,.66,H-.04,H+.53,6,6.56,true);
   solid(f,'shell',0xeee8d8,-.654,.654,H+.54,H+.63,5.95,6.61,true);
   const [x,,z]=f(0,H,5.3);
   shrub(x,H+.44,z,.79,.51+rnd()*.51,.75,greens);
  }
  // Accessible terrace edge, service equipment and planters.
  sweep(s0,s1,(a,b)=>{
   solid(front,'metal',0x40464a,a,b,H+.76,H+.817,.195,.249,true);
   plane(front,'metal',0x52565a,a,a+.043,H+.43,H+.802,.23);
  },1.15);
  for(const [a,b] of [[s0+.5,-13.4],[14.2,s1-.5]]){
   sweep(a,b,(x,w)=>{
    solid(front,'metal',0x645c52,x,w,H-.24,H+.48,.49,1.3,true);
    for(let j=0;j<3;j++){
     const [u,y,v]=front(x+(w-x)*(j+.41)/3,H+.53,.95);
     shrub(u,y,v,.57,.33+.3*rnd(),.58,greens);
    }
   },2.2);
  }
  for(const [x,z,dx,dz] of [[31.6,17,1,0],[15.2,32.2,0,1]]){
   for(let i=0;i<5;i++){
    const u=x+i*2.7*dx,v=z+i*2.7*dz;
    box(u,H-.27,v,2.34,1.01,2.31,0xccccbf,'metal');
    box(u+.23,H+.76,v+.26,1.79,.06,1.73,0x696e70,'metal');
   }
  }
  // Lighter service wing in the rear section of the OSM polygon.
  box(37,H-.28,60.4,29.5,2.21,49.6,0xc3c6c6);
  for(let j=0;j<8;j++)box(39.8,H+1.95,62+j*6,22,.26,1.37,0x667477,'metal');
  // Narrow granite beds, low ground cover and street furniture.
  for(const [a,b,d] of [[-49,-42,-5.8],[-36,-26,-5.8],[-17,-10,-4.3],[9.9,17.2,-4.25],[26.2,34,-5.72],[54,60,-6.11]]){
   sweep(a,b,(x,w)=>{
    solid(front,'shell',0x79736f,x,w,.15,.48,d,d+1.38,true);
    solid(front,'shell',0xc0beba,x-.012,w+.012,.48,.558,d-.038,d+1.42,true);
    solid(front,'plant',0x403532,x+.07,w-.07,.555,.584,d+.12,d+1.2);
    for(let j=0;j<2;j++){
     const [u,y,v]=front(x+(w-x)*(.26+.52*j),.71,d+.67);
     shrub(u,y,v,.63,.26+rnd()*.29,.68,rnd()>.19?greens:[0x503429,0x704632,0x543b39]);
    }
   },1.86);
  }
  for(const [x,z] of planting){
   const f=vec;
   for(let j=0;j<2;j++){
    const w=1.65+.24*j;
    Q('metal',j?0x4d4c44:0x989484,f(x-w/2,.17-j*.004,z-w/2),f(x+w/2,.17-j*.004,z-w/2),f(x+w/2,.17-j*.004,z+w/2),f(x-w/2,.17-j*.004,z+w/2));
   }
  }
  for(const [s,d] of [[24,-4.32],[38,-5.09],[-22,-4.31],[-39.6,-5.62],[-50,-5.3]]){
   for(const x of [s-1.09,s+.86])solid(front,'metal',0x393b39,x,x+.18,.154,.53,d,d+.57,true);
   for(let j=0;j<4;j++)solid(front,'metal',0x936748,s-1.49,s+1.49,.52,.603,d+.15*j,d+.15*j+.134,true);
  }
  for(let j=0;j<4;j++){
   const d=-6.18-.23*j;
   Q('metal',0x776957,front(-2.7,.17,d),front(2.7,.17,d),front(2.7,.17,d+.06),front(-2.7,.17,d+.06));
  }
  for(const [kind,batch] of batches){
   const geo=new T.BufferGeometry();
   geo.setAttribute('position',new T.Float32BufferAttribute(batch.p,3));
   geo.setAttribute('color',new T.Float32BufferAttribute(batch.c,3));
   geo.computeVertexNormals();geo.computeBoundingSphere();
   const mesh=new T.Mesh(geo,materials[kind]);
   mesh.receiveShadow=true;mesh.castShadow=kind!=='pavers'&&kind!=='lights';
   mesh.name='Court278_'+kind;group.add(mesh);
  }
 }
 return {install,onPaving,plantTrees};
})();
