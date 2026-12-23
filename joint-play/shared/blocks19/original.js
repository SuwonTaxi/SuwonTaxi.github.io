/* 권선로882번길 31-8. Based on visible July 2026 street frontage.
   © OpenStreetMap contributors / ODbL: existing footprint only. No photos, signs or logos imported. */
function mountSindong318(T,b){
 const G=new T.Group();G.name='Sindong_Exterior_31_8';const cube=new T.BoxGeometry(1,1,1);
 let seed=318925;const rr=()=>((seed=Math.imul(seed,1103515245)+12345>>>0)/4294967296);
 const mat=(color,roughness=.83)=>new T.MeshStandardMaterial({color,roughness,side:T.DoubleSide});
 const map=(fn,bump)=>{const c=document.createElement('canvas');c.width=c.height=512;fn(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return new T.MeshStandardMaterial({map:t,bumpMap:bump?t:null,bumpScale:bump||0,side:T.DoubleSide,roughness:bump?.85:.31});};
 const stone=map(c=>{
  c.fillStyle='#a09586';c.fillRect(0,0,512,512);for(let j=0;j<5;j++)for(let i=0;i<5;i++){let x=i*103,y=j*103,v=171+rr()*25;c.fillStyle='rgb('+[Math.round(v+5),Math.round(v+3),Math.round(v)].join(',')+')';c.fillRect(x+.59,y+.75,101.4,101.25);
   for(let k=0;k<980;k++){c.fillStyle=k%2?'#433f3730':'#fffafa36';c.fillRect(x+rr()*100,y+rr()*100,rr()*1.5+.3,rr()*1.5+.35);}
  }
 },.019);
 const slate=map(c=>{
  c.fillStyle='#857d72';c.fillRect(0,0,512,512);for(let j=0;j<5;j++)for(let i=0;i<6;i++){let x=i*86,y=j*103,v=54+rr()*14;c.fillStyle='rgb('+[Math.round(v),Math.round(v+4),Math.round(v+7)].join(',')+')';c.fillRect(x+1.2,y+1,84,101);
  for(let k=0;k<180;k++){c.fillStyle=k%2?'#33312c68':'#bfbbb82d';c.fillRect(x+rr()*82,y+rr()*100,1.5+rr()*2,1.2+rr()*1.2);}
  }
 },.025);
 const glass=map(c=>{
  const g=c.createLinearGradient(0,20,360,500);g.addColorStop(0,'#566e82');g.addColorStop(.34,'#3b5460');g.addColorStop(.64,'#263338');g.addColorStop(1,'#262924');c.fillStyle=g;c.fillRect(0,0,512,512);
  c.fillStyle='#b3d0db34';c.beginPath();c.moveTo(0,178);c.lineTo(512,64);c.lineTo(512,147);c.lineTo(0,306);c.fill();c.fillStyle='#e9d6a634';c.fillRect(61,396,420,8);
 },0);
 const curtains=map(c=>{const g=c.createLinearGradient(0,0,125,512);g.addColorStop(0,'#a8b4ac');g.addColorStop(.6,'#7d8376');g.addColorStop(1,'#ada99b');c.fillStyle=g;c.fillRect(0,0,512,512);for(let i=0;i<128;i++){const x=i*4,v=rr()*.11;c.fillStyle='rgba(20,25,18,'+(v+.04)+')';c.fillRect(x,0,1.8,512);c.fillStyle='#ece8d94b';c.fillRect(x+2,0,.85,512)}},.006);
 const roof=mat(0x7f817e),band=mat(0x2c3334),al=mat(0xababa1,.57),sill=mat(0x9d9a8e),cream=mat(0xd1bf9d),cloth=mat(0xd2c7b4),iv=mat(0xe2d6c0),blue=mat(0x415e83),blueT=mat(0x526f94),darkSilver=mat(0x656866),earth=mat(0x69624f),oak=mat(0x8e6c49);
 const gre=[0x627747,0x485c3d,0x65774f,0x6e814d].map(v=>mat(v)),leaf=new T.IcosahedronGeometry(1,1);
 function mesh(g,m,x,y,z,parent=G){const o=new T.Mesh(g,m);o.position.set(x||0,y||0,z||0);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
 function box(p,m,X,Y,Z,W,H,D){const o=mesh(cube,m,X,Y,Z,p);o.scale.set(W,H,D);return o;}
 function pts(V,ix,uv,m){const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(V.flat(),3));q.setAttribute('uv',new T.Float32BufferAttribute(uv.flat(),2));q.setIndex(ix);q.computeVertexNormals();return mesh(q,m);}
 function plane(P,y,m){const tri=T.ShapeUtils.triangulateShape(P.map(q=>new T.Vector2(...q)),[]);pts(P.map(([x,z])=>[x,y,z]),tri.flatMap(([a,b,c])=>[a,c,b]),P.map(([x,z])=>[x/3.5,z/3.5]),m);}
 function faces(P,lo,hi,m){for(let i=0;i<P.length;i++){const [a,b]=P[i],[c,d]=P[(i+1)%P.length],l=Math.hypot(a-c,b-d);pts([[a,lo,b],[c,lo,d],[c,hi,d],[a,hi,b]],[0,2,1,0,3,2],[[0,0],[l/3.2,0],[l/3.2,(hi-lo)/2.8],[0,(hi-lo)/2.8]],m);}}
 function frame(g,x,y,w,h,door=false,use=glass,D=0){
  box(g,band,x,y+h*.5,D+.026,w+.11,h+.10,.09);
  box(g,use,x,y+h*.5,D+.082,w,h,.035);
  for(let v of [-.5,0,.5])box(g,al,x+w*v,y+h*.5,D+.107,.041,h+.05,.045);
  for(let v of [0,1])box(g,al,x,y+h*v,D+.107,w+.065,.052,.053);
  if(!door){box(g,sill,x,y-.055,.104,w+.30,.10,.25);box(g,sill,x,y+h+.065,.075,w+.22,.105,.191);}
 }
 function shade(g,x,y,w,d,m,edge){const h=.34;const o=box(g,m,x,y-h*.5,d*.5+.07,w,.042,Math.hypot(h,d));o.rotation.x=Math.atan2(h,d);box(g,edge,x,y-h-.085,d+.07,w,.151,.035);
  for(let j=0;j<8;j++){box(g,edge,x+w*(j/7-.5),y-h/2,d*.5+.07,.021,.039,Math.hypot(h,d)).rotation.x=Math.atan2(h,d);}
 }
 function grass(g,x,z,v){for(let j=0;j<9;j++){const m=mesh(leaf,gre[~~(rr()*gre.length)],x+(rr()-.5)*.38,v*(.3+rr()*.55),z+(rr()-.5)*.39,g);m.scale.set(.08+rr()*.12,.09+rr()*.18,.08+rr()*.12)}}
 const P=b.p.slice(0,-1);if(P.length!==4)throw Error('unexpected 31-8 geometry');
 const C=[P.reduce((x,q)=>x+q[0],0)/4,P.reduce((x,q)=>x+q[1],0)/4],H=12.69;
 faces(P,.05,3.26,slate);faces(P,3.26,H,stone);plane(P,H,roof);faces(P,H,H+.34,stone);
 const R=P.map(p=>[C[0]+(p[0]-C[0])*.44+1.7,C[1]+(p[1]-C[1])*.45+1.9]);faces(R,H,H+.77,stone);plane(R,H+.77,roof);
 for(let i=0;i<4;i++){
   const [x,z]=P[i],[X,Z]=P[(i+1)%4],L=Math.hypot(X-x,Z-z),cx=(x+X)*.5,cz=(z+Z)*.5;
   let a=Math.atan2(z-Z,X-x);if((C[0]-cx)*Math.sin(a)+(C[1]-cz)*Math.cos(a)>0)a+=Math.PI;
   const g=new T.Group();g.position.set(cx,0,cz);g.rotation.y=a;G.add(g);
   if(i===1){
    const W=L-.46,blueSpan=W*.29,creamSpan=W*.65,Xa=-L*.5+.42+blueSpan*.5,Xb=L*.5-.34-creamSpan*.5;
    box(g,band,0,3.04,.095,W,.53,.096);
    frame(g,Xa,.24,blueSpan-.18,2.23,true);
    box(g,blue,Xa-.80,.23,.17,2.07,.11,.16);shade(g,Xa,2.69,blueSpan-.19,.82,blue,blueT);
    box(g,cream,Xb,1.33,.09,creamSpan,2.47,.083);
    frame(g,Xb+creamSpan*.105,.19,creamSpan*.62,2.13,true,curtains,.075);
    const arch=new T.Shape();arch.moveTo(-.27,0);arch.lineTo(.27,0);arch.lineTo(.27,.42);arch.absarc(0,.42,.27,0,Math.PI,false);arch.closePath();
    mesh(new T.ShapeGeometry(arch,20),band,Xb-creamSpan*.292,1.03,.152,g);
    for(let k=0;k<3;k++)shade(g,Xb+(k-1)*creamSpan/3,2.74,creamSpan/3-.055,.90,cloth,iv);
    box(g,oak,Xb,.105,.36,creamSpan-.06,.105,.62);
    for(const u of [Xa-blueSpan*.40,Xa+blueSpan*.42,Xb+creamSpan*.43]){box(g,earth,u,.225,.51,.58,.40,.30);grass(g,u,.52,.62);}
    for(const u of [Xb-creamSpan*.40,Xb-creamSpan*.23]){box(g,oak,u,.37,.48,.53,.07,.34);box(g,oak,u,.20,.48,.044,.34,.32);}
    for(let f=0;f<3;f++){
      const y=4.12+f*2.69;
      for(const [u,w]of [[-L*.388,1.72],[-L*.207,.72],[-L*.044,2.18],[L*.149,1.94],[L*.318,.72]])frame(g,u+(f===2?.04:0),y,w,1.04);
      box(g,darkSilver,.33,y+.41,.26,.61,.40,.40);for(let n=0;n<5;n++)box(g,band,.33,y+.30+n*.045,.466,.49,.014,.02);
    }
    box(g,slate,L*.45,7.95,.01,1.64,9.22,.025);
    for(let f=0;f<3;f++)frame(g,L*.451,4.05+f*2.68,1.03,1.77);
    for(const u of [-L*.46,L*.46])box(g,band,u,7.72,.075,.047,9.07,.07);
   }else{
    const n=Math.max(2,Math.floor(L/4.05));
    for(let f=0;f<3;f++)for(let j=0;j<n;j++){const u=L*(j+.5-n/2)/(n+.11),w=j%2?.72:1.74;frame(g,u,4.3+f*2.65,w,1.04);}
    if(i===2)frame(g,1.35,.24,2.05,2.62,true);
   }
 }
 G.updateMatrixWorld(true);
 const groups=new Map(),items=[];
 G.traverse(o=>{if(!o.isMesh)return;const g=o.geometry,s=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,id=o.material.uuid;let q=groups.get(id);
 if(!q){q={m:o.material,a:[],n:[],u:[],i:[]};groups.set(id,q)}
 const off=q.a.length/3,z=new T.Vector3(),M=new T.Matrix3().getNormalMatrix(o.matrixWorld);
 for(let i=0;i<s.count;i++){z.fromBufferAttribute(s,i).applyMatrix4(o.matrixWorld);q.a.push(z.x,z.y,z.z);if(n)z.fromBufferAttribute(n,i).applyMatrix3(M).normalize();else z.set(0,1,0);q.n.push(z.x,z.y,z.z);q.u.push(u?.getX(i)??0,u?.getY(i)??0);}
 for(let k=0;k<(g.index?.count??s.count);k++)q.i.push(off+(g.index?.getX(k)??k));items.push(o);
 });
 for(const x of items)x.removeFromParent();
 for(const q of groups.values()){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(q.a,3));g.setAttribute('normal',new T.Float32BufferAttribute(q.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(q.u,2));g.setIndex(q.i);g.computeBoundingSphere();mesh(g,q.m);}
 return G;
}

/* Sindong 26-3, Yeongtong. Original procedural exterior; no reference imagery or branding embedded.
   OSM way 775446187 (ODbL, © OpenStreetMap contributors) is the existing game anchor.
   Building dimensions within the outline and unseen sides are approximated. */
function sindong263Exterior(T){
 const root=new T.Group(); root.name='Sindong_26_3_Exterior';
 const mat=(color,roughness=.83,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
 let seed=43021;const R=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const tex=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t};
 const stucco=tex(256,256,(c,w,h)=>{c.fillStyle='#eae4d8';c.fillRect(0,0,w,h);for(let i=0;i<13000;i++){c.fillStyle=R()<.5?'rgba(72,63,52,.10)':'rgba(255,255,247,.16)';const x=R()*w,y=R()*h;c.fillRect(x,y,1+R()*4,.45+R()*2.4)}});
 const plaster=new T.MeshStandardMaterial({map:stucco,bumpMap:stucco,bumpScale:.018,roughness:.94});
 const shade=mat(0xe1d8cc),trim=mat(0xe7dcc8),metal=mat(0x2b302a,.56,.55),gray=mat(0x6d7272),wood=mat(0x75452d,.73),woodLine=mat(0x4e3427),soil=mat(0x554a38),leaves=[0x495c35,0x6f7950,0x7d9053,0x424e36,0x617a46].map(c=>mat(c)),stem=mat(0x79694d);
 const brickTex=tex(512,512,(c,w,h)=>{c.fillStyle='#c3b3a1';c.fillRect(0,0,w,h);for(let j=0;j<16;j++)for(let i=-1;i<12;i++){const x=i*46+(j%2)*23,y=j*32;const k=R();c.fillStyle='rgb('+Math.round(131+k*39)+','+Math.round(79+k*35)+','+Math.round(55+k*32)+')';c.fillRect(x+1,y+1,43,29);c.fillStyle='#ffffff1b';c.fillRect(x+2,y+2,40,1);for(let k=0;k<25;k++){c.fillStyle=R()<.5?'#35221b20':'#e1bf9f32';c.fillRect(x+2+R()*39,y+3+R()*24,2+R()*3,1+R()*2)}}});
 const brick=new T.MeshStandardMaterial({map:brickTex,bumpMap:brickTex,bumpScale:.045,roughness:.98,side:T.DoubleSide});
 const clayTex=tex(512,512,(c,w,h)=>{c.fillStyle='#8a412d';c.fillRect(0,0,w,h);for(let j=0;j<16;j++)for(let i=0;i<16;i++){let x=i*32,y=j*32,v=R();const gr=c.createLinearGradient(x,y,x+32,y);gr.addColorStop(0,'#743c2d');gr.addColorStop(.5,'rgb('+Math.round(160+v*31)+','+Math.round(73+v*23)+','+Math.round(49+v*15)+')');gr.addColorStop(.86,'#aa5739');gr.addColorStop(1,'#643527');c.fillStyle=gr;c.fillRect(x,y,31,30);c.fillStyle='#47271d66';c.fillRect(x,y+28,32,3)}});
 const clay=new T.MeshStandardMaterial({map:clayTex,bumpMap:clayTex,bumpScale:.095,side:T.DoubleSide,roughness:.94});
 const fascia=mat(0x5f4132),rim=mat(0x5e665b),redA=mat(0xa8372b),redB=mat(0xba4234),redC=mat(0x973428);
 const glassTex=tex(128,256,(c,w,h)=>{const a=c.createLinearGradient(0,0,108,256);a.addColorStop(0,'#7f9da9');a.addColorStop(.35,'#49606a');a.addColorStop(.58,'#272f2b');a.addColorStop(1,'#343027');c.fillStyle=a;c.fillRect(0,0,w,h);c.fillStyle='#cde2e036';c.beginPath();c.moveTo(0,16);c.lineTo(128,3);c.lineTo(128,36);c.lineTo(0,61);c.fill();for(let i=0;i<12;i++){c.fillStyle=i%2?'#d3c7a60a':'#0a141619';c.fillRect(i*11,25,5,231)}});
 const glass=new T.MeshStandardMaterial({map:glassTex,roughness:.27,metalness:.18});
 const stoneTex=tex(512,512,(c,w,h)=>{c.fillStyle='#a69c8a';c.fillRect(0,0,w,h);for(let j=0;j<8;j++)for(let i=-1;i<8;i++){const x=i*72+(j%2)*36,y=j*64,v=145+Math.floor(R()*45);c.fillStyle='rgb('+v+','+(v-5)+','+(v-13)+')';c.fillRect(x+1,y+1,70,62);for(let k=0;k<120;k++){c.fillStyle=R()<.6?'#5a534625':'#e7dbc031';c.fillRect(x+R()*68,y+R()*61,1+R()*3,1+R()*1.8)}}});
 const stone=new T.MeshStandardMaterial({map:stoneTex,bumpMap:stoneTex,bumpScale:.028,roughness:.99,side:T.DoubleSide});
 const gravelTex=tex(256,256,(c,w,h)=>{c.fillStyle='#9b8f75';c.fillRect(0,0,w,h);for(let i=0;i<10500;i++){const v=R();c.fillStyle=v<.43?'#665b4833':v<.69?'#e9dcaa4b':'#cbb99490';c.fillRect(R()*w,R()*h,1+R()*2,1+R()*3)}});
 const gravel=new T.MeshStandardMaterial({map:gravelTex,bumpMap:gravelTex,bumpScale:.022,side:T.DoubleSide});
 const pot=mat(0xb47e54),skyBlue=mat(0x719a9f,.64,.17),gold=mat(0xe3bb74),black=mat(0x242722);
 const geobox=new T.BoxGeometry(1,1,1),icosa=new T.IcosahedronGeometry(1,1);
 function mesh(group,g,m,x=0,y=0,z=0,cast=true){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;group.add(o);return o}
 function box(g,m,x,y,z,w,h,d){const o=mesh(g,geobox,m,x,y,z);o.scale.set(w,h,d);return o}
 function bar(g,m,a,b,r){const A=new T.Vector3(...a),B=new T.Vector3(...b),D=B.clone().sub(A),o=mesh(g,geobox,m,...A.addScaledVector(D,.5).toArray());o.scale.set(r,D.length(),r);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),D.normalize());return o}
 function surf(g,m,V,tri,uv){const b=new T.BufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute(V.flat(),3));b.setAttribute('uv',new T.Float32BufferAttribute(uv.flat(),2));b.setIndex(tri);b.computeVertexNormals();return mesh(g,b,m);}
 function plane(g,m,x1,x2,z1,z2,y,rep=1){return surf(g,m,[[x1,y,z1],[x2,y,z1],[x2,y,z2],[x1,y,z2]],[0,2,1,0,3,2],[[0,0],[rep,0],[rep,rep],[0,rep]])}
 const A=(x,y,z,a=0)=>{const g=new T.Group();g.position.set(x,y,z);g.rotation.y=a;root.add(g);return g}
 function arch(w,h){const s=new T.Shape(),r=w*.5,e=h-r;s.moveTo(-r,0);s.lineTo(r,0);s.lineTo(r,e);s.absarc(0,e,r,0,Math.PI,false);s.lineTo(-r,0);return s}
 function arched(g,x,y,w,h,st=trim,withMullions=true){const r=.12;mesh(g,new T.ShapeGeometry(arch(w+r*2,h+r),20),st,x,y-.045,.018);mesh(g,new T.ShapeGeometry(arch(w,h),20),glass,x,y,.027);
  if(withMullions){box(g,gray,x,y+(h-w/2)/2,.046,.034,h-w/2,.027);for(const f of [.27,.55,.77])box(g,gray,x,y+h*f,.045,w*(f>.7?.89:1),.035,.029)}
  box(g,trim,x,y-.045,.07,w+.19,.075,.15)}
 const pane=(g,x,y,w,h)=>{box(g,woodLine,x,y+h*.5,.032,w+.10,h+.12,.14);box(g,glass,x,y+h*.5,.112,w,h,.04);for(const f of [-.5,0,.5])box(g,wood,x+w*f,y+h*.5,.14,.083,h+.08,.073);box(g,wood,x,y+h*.47,.144,w,.05,.059);
  box(g,wood,x,y-.35,.072,w+.12,.67,.15);for(let i=0;i<Math.round(w/.68);i++){const n=Math.round(w/.68),u=x-w*.5+(i+.5)*w/n;box(g,woodLine,u,y-.33,.152,w/n-.075,.5,.035);box(g,wood,u,y-.32,.175,w/n-.13,.42,.031)}
 };
 function lamp(g,x,y){box(g,black,x,y,.12,.13,.3,.12);box(g,black,x,y+.10,.23,.22,.085,.25);box(g,gold,x,y-.05,.235,.126,.245,.15);box(g,black,x,y-.18,.23,.2,.059,.22);for(let i of [-1,1])box(g,black,x+i*.07,y-.05,.312,.022,.24,.024)}
 function rail(g,x1,x2,y,z){for(const Y of [y+.16,y+.92])box(g,metal,(x1+x2)/2,Y,z,x2-x1,.043,.062);let n=Math.ceil((x2-x1)/.158);for(let i=0;i<=n;i++){let x=x1+(x2-x1)*i/n;box(g,metal,x,y+.54,z,i%9===0?.058:.026,.78,.033);if(i%6===1){bar(g,metal,[x-.04,y+.41,z],[x+.045,y+.58,z],.019);bar(g,metal,[x+.045,y+.58,z],[x-.04,y+.69,z],.019)}}}
 function awn(g,c,y,w,d){const V=[],U=[],Q=[];let n=Math.round(w/.4),t=[0,.16,.34,.54,.74,1];for(let j=0;j<t.length;j++)for(let i=0;i<=n;i++){const f=t[j];V.push([c+w*(i/n-.5),y-.42*f-.22*f*f,.06+d*f]);U.push([i/n,f]);if(j&&i){const k=j*(n+1)+i;Q.push(k-n-2,k-n-1,k,k-n-2,k,k-1)}}
  const fabrics=redA.clone();fabrics.side=T.DoubleSide;surf(g,fabrics,V,Q,U);box(g,redC,c,y-.71,d+.065,w,.18,.035);for(let i=0;i<=n;i++)bar(g,redB,V[i],V[(t.length-1)*(n+1)+i],.023);bar(g,metal,[c-w/2,y-.73,d+.048],[c+w/2,y-.73,d+.048],.026);
 }
 function dome(g,x,y,w,d){const V=[],U=[],Q=[];const N=22,m=8;const cm=redB.clone();cm.side=T.DoubleSide;for(let j=0;j<=m;j++)for(let i=0;i<=N;i++){const a=Math.PI*i/N,t=(Math.PI/2)*j/m;V.push([x+Math.cos(a)*w*.5*Math.cos(t),y+Math.sin(t)*.88,.15+d*Math.sin(a)*Math.cos(t)]);U.push([i/N,j/m]);if(i&&j){const k=j*(N+1)+i;Q.push(k-N-2,k-N-1,k,k-N-2,k,k-1)}}surf(g,cm,V,Q,U);
 for(let i=0;i<N;i++){const a=V[i],b=V[i+1];bar(g,redC,a,b,.051);if(i%3===0)for(let j=0;j<m;j++)bar(g,redA,V[j*(N+1)+i],V[(j+1)*(N+1)+i],.018)}
 }
 // Two wings wrap the recessed front court. The side wing and taller roof tower interrupt the street profile.
 box(root,shade,11.53,.13,5.21,23.05,.26,10.42);box(root,shade,5.66,.13,15.12,11.32,.26,9.40);
 box(root,plaster,11.53,2.41,5.20,23.05,4.42,10.40);
 box(root,plaster,5.66,2.29,15.12,11.32,4.18,9.4);
 box(root,plaster,16.53,5.75,4.67,12.9,2.75,9.34);
 box(root,plaster,4.92,5.34,4.79,9.73,2.45,9.58);
 plane(root,stone,10.1,23.0,9.25,10.54,4.69,2.35);
 const towerG=A(10.06,0,8.21);
 function oct(w,r){return [[-w+r,-w],[w-r,-w],[w,-w+r],[w,w-r],[w-r,w],[-w+r,w],[-w,w-r],[-w,-w+r]]}
 const tv=oct(2.67,.88);
 function prism(g,V,lo,hi,m){for(let i=0;i<V.length;i++){const [a,b]=V[i],[c,d]=V[(i+1)%V.length];surf(g,m,[[a,lo,b],[c,lo,d],[c,hi,d],[a,hi,b]],[0,2,1,0,3,2],[[0,0],[1.4,0],[1.4,1.8],[0,1.8]])}}
 const pl2=plaster.clone();pl2.side=T.DoubleSide;prism(towerG,tv,2.7,9.71,pl2);
 const Lw=oct(2.94,1.03);for(let i=0;i<Lw.length;i++){const [a,b]=Lw[i],[c,d]=Lw[(i+1)%Lw.length];surf(towerG,clay,[[a,9.79,b],[c,9.79,d],[0,11.42,0]],[0,1,2],[[0,0],[1.14,0],[.57,1.08]]);bar(towerG,fascia,[a,9.77,b],[c,9.77,d],.12);bar(towerG,fascia,[a,9.82,b],[0,11.44,0],.065);}
 for(let i=0;i<tv.length;i++){const [a,b]=tv[i],[c,d]=tv[(i+1)%tv.length];const ang=Math.atan2(-(d-b),c-a)+Math.PI;const wall=new T.Group();wall.position.set((a+c)/2+Math.sin(ang)*.018,0,(b+d)/2+Math.cos(ang)*.016);wall.rotation.y=ang;towerG.add(wall);
  for(const Y of [5.02,7.64])arched(wall,0,Y,Math.abs(i%2)===0?1.12:.79,1.5);
  if(i%2===0){lamp(wall,-.92,7.97);lamp(wall,.92,7.97)}
 }
 function gable(x1,x2,z1,z2,base,peak,axis){
   const V=axis==='x'?[[x1,base,z1],[x2,base,z1],[x1,peak,(z1+z2)/2],[x2,peak,(z1+z2)/2],[x1,base,z2],[x2,base,z2]]:[[x1,base,z1],[x1,base,z2],[(x1+x2)/2,peak,z1],[(x1+x2)/2,peak,z2],[x2,base,z1],[x2,base,z2]];
   surf(root,clay,V,[0,1,3,0,3,2,2,3,5,2,5,4],[[0,0],[3.9,0],[0,1.45],[3.9,1.45],[0,2.9],[3.9,2.9]]);
   surf(root,pl2,V,[0,2,4,1,5,3],[[0,0],[0,0],[.55,1],[.55,1],[1,0],[1,0]]);
   for(const [i,j]of [[0,1],[1,3],[3,5],[5,4],[4,2],[2,0],[2,3]])bar(root,fascia,V[i],V[j],.12)
 }
 gable(10.22,23.23,-.24,9.34,7.21,8.94,'x');
 gable(-.25,9.64,-.22,9.66,6.56,7.95,'z');
 gable(-.17,11.23,10.87,20.04,4.47,5.77,'z');
 const long=A(0,0,10.435);
 for(const [x,w]of [[15.35,3.09],[19.96,4.02]])pane(long,x,.91,w,2.38);
 awn(long,17.71,3.7,9.02,1.17);rail(long,12.84,22.95,4.72,-.10);
 for(const u of [13.4,17.3,22.38])lamp(long,u,2.21);
 const short=A(11.338,0,18.46,Math.PI/2);
 pane(short,1.79,.93,3.48,2.4);pane(short,5.13,.93,2.69,2.4);awn(short,3.49,3.67,6.72,1.01);lamp(short,7.29,2.31);
 const upper=A(0,0,9.375);for(const u of [14.52,17.79,21.02])arched(upper,u,4.94,.88,1.65,trim);for(const u of [13.28,22.31])lamp(upper,u,5.45);
 const end=A(23.03,0,8.23,Math.PI/2);
 for(let i=0;i<3;i++){arched(end,1.66+i*1.91,5.04,.75,1.46); arched(end,1.66+i*1.91,.38,.87,2.62,shade,false);lamp(end,2.45+i*1.9,2.98)}
 const entry=A(11.58,0,10.98);
 const ba=new T.ShapeGeometry(arch(3.01,4.12),25), att=ba.attributes.position,uv=ba.attributes.uv;
 for(let i=0;i<att.count;i++)uv.setXY(i,att.getX(i)/4.54+.49,att.getY(i)/4.80);
 mesh(entry,ba,brick,0,.12,.02);mesh(entry,new T.ShapeGeometry(arch(2.06,2.92),22),woodLine,0,.22,.053);
 for(let s of [-1,1]){box(entry,wood,s*.468,1.46,.103,.925,2.52,.15);box(entry,glass,s*.462,1.91,.188,.658,1.39,.039);box(entry,woodLine,s*.45,.53,.197,.67,.49,.025);box(entry,wood,s*.45,.53,.22,.56,.39,.027);box(entry,gold,s*.113,1.13,.22,.032,.229,.039);}
 dome(entry,0,2.63,2.68,1.30);lamp(entry,-1.69,2.22);lamp(entry,1.69,2.22);
 box(entry,stone,0,.08,.51,2.42,.16,.92);
 // Secondary sides seen briefly from the street. No private interiors or copied labels.
 for(const [x,z,a,len]of [[0,0,-Math.PI/2,19.6],[23,0,Math.PI,22.8]]){
  const g=A(x,0,z,a);
  for(let i=1;i<len-1;i+=3.28){const n=i%3>.7; arched(g,i,.96,n?.85:1.04,1.55,shade);if(i<9||a===Math.PI)arched(g,i,4.91,.78,1.34,shade);}
 }
 // Paving set in existing recess; flower beds and the small court fountain are independent exterior props.
 plane(root,gravel,11.35,22.87,10.53,19.48,.025,3.2);plane(root,stone,11.35,22.87,10.55,12.1,.037,2.6);
 plane(root,stone,17.18,19.28,12.05,19.47,.04,2.25);
 plane(root,stone,11.40,13.65,12.1,16.25,.032,1.4);
 const stalks=[],leafBits=[],blooms=[],clump=[[[14.18,14.18],.62],[[15.4,14.75],.55],[[16.54,16.8],.53],[[20.21,15.05],.61],[[21.8,16.5],.73],[[21.0,18.2],.53],[[15.56,18.04],.63],[[12.18,18.45],.64]];
 for(const [[x,z],h]of clump){const o=mesh(root,icosa,soil,x,.045,z);o.scale.set(1.02,.088,.70);for(let k=0;k<48;k++){const xx=x+(R()-.5)*1.54,zz=z+(R()-.5)*1.09,Y=.17+R()*h,hue=Math.floor(R()*leaves.length);const b=new T.Vector3(xx+(R()-.5)*.26,Y,zz+(R()-.5)*.26);stalks.push([[xx,.07,zz],b.toArray()]);if(k%4===0)blooms.push([b.toArray(),.033+R()*.04]);for(let t=0;t<2;t++)leafBits.push([b.x+(R()-.5)*.24,b.y*R()+.10,b.z+(R()-.5)*.26, .053+R()*.085,hue]);}}
 const matrix=new T.Object3D(); const inst=(geom,mat,data,place)=>{if(!data.length)return;const o=new T.InstancedMesh(geom,mat,data.length);for(let i=0;i<data.length;i++){place(matrix,data[i]);matrix.updateMatrix();o.setMatrixAt(i,matrix.matrix)}o.castShadow=true;o.receiveShadow=true;root.add(o)};
 const bird=new T.Vector3(0,1,0);
 inst(geobox,stem,stalks,(m,[a,b])=>{const A=new T.Vector3(...a),D=new T.Vector3(...b).sub(A);m.position.copy(A.addScaledVector(D,.5));m.quaternion.setFromUnitVectors(bird,D.clone().normalize());m.scale.set(.014,D.length(),.014)});
 for(let k=0;k<leaves.length;k++)inst(icosa,leaves[k],leafBits.filter(v=>v[4]===k),(m,[x,y,z,r])=>{m.position.set(x,y,z);m.rotation.set(R()*2,R()*6,R()*2);m.scale.set(r*.42,r*.93,r*.35)});
 inst(icosa,mat(0xe0d4b5),blooms,(m,[p,r])=>{m.position.set(...p);m.rotation.set(R(),R(),R());m.scale.set(r,r*.58,r)});
 const ring=(x,y,z,top,bot,h,m)=>mesh(root,new T.CylinderGeometry(top,bot,h,24),m,x,y,z);
 const xx=15.3,zz=16.6;ring(xx,.14,zz,.54,.46,.24,trim);ring(xx,.28,zz,.53,.49,.09,stone);ring(xx,.33,zz,.42,.42,.017,mat(0x596e73,.25,.2));ring(xx,.59,zz,.15,.21,.53,trim);ring(xx,.91,zz,.35,.18,.13,trim);ring(xx,.986,zz,.27,.27,.02,gray);ring(xx,1.085,zz,.05,.08,.19,trim);
 for(const [x,z,s]of [[15.0,12.6,0],[19.9,12.72,1],[12.78,14.26,0]]){ring(x,.68,z,.34,.34,.047,wood);for(let k=0;k<3;k++){const a=2.1*k;bar(root,metal,[x,.66,z],[x+Math.cos(a)*.22,.045,z+Math.sin(a)*.22],.026)}
  for(const side of [-1,1]){const u=x+side*.72,v=z+.063;box(root,skyBlue,u,.435,v,.39,.037,.37);for(const d of [-1,1]){bar(root,skyBlue,[u+d*.15,.44,v-.135],[u+d*.19,.037,v-.16],.023);bar(root,skyBlue,[u+d*.15,.74,v+.155],[u+d*.19,.037,v+.19],.023)}box(root,skyBlue,u,.67,v+.155,.33,.047,.026);}
 }
 for(const [x,z]of [[12.31,11.9],[21.73,12.58],[21.87,18.86]]){ring(x,.21,z,.21,.16,.39,pot);ring(x,.417,z,.187,.187,.019,soil);const plant=mesh(root,icosa,leaves[3],x,.79,z);plant.scale.set(.14,.49,.16);}

 // Merge static primitives by material; small plants retain their instancing.
 root.updateMatrixWorld(true);
 const groups=new Map(), sourceMeshes=[];
 root.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;
   const g=o.geometry, p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,id=o.material.uuid;
   let q=groups.get(id);
   if(!q){q={material:o.material,p:[],n:[],u:[],i:[],cast:o.castShadow};groups.set(id,q)}
   const offset=q.p.length/3,nm=new T.Matrix3().getNormalMatrix(o.matrixWorld),tmp=new T.Vector3();
   for(let i=0;i<p.count;i++){
     tmp.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);q.p.push(tmp.x,tmp.y,tmp.z);
     if(n)tmp.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();else tmp.set(0,1,0);q.n.push(tmp.x,tmp.y,tmp.z);
     q.u.push(u?.getX(i)??0,u?.getY(i)??0);
   }
   for(let i=0;i<(g.index?.count??p.count);i++)q.i.push(offset+(g.index?.getX(i)??i));
   sourceMeshes.push(o);
 });
 for(const o of sourceMeshes)o.removeFromParent();
 for(const q of groups.values()){
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(q.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(q.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(q.u,2));g.setIndex(q.i);
   g.computeBoundingSphere();mesh(root,g,q.material,0,0,0,q.cast);
 }
 return root;
}
function mountSindong263(T){
 const root=sindong263Exterior(T);
 root.position.set(2266.56,0,3166.12);root.rotation.y=Math.atan2(0.7762,0.6305);
 return root;
}


/* Sindong café street, first exterior pass, no logos or embedded photos.
   OSM outlines: © OpenStreetMap contributors (ODbL). Geometry for unphotographed back elevations is approximate.
   This module adds visuals only; existing navigation, water geometry and building collisions remain unchanged. */
const sindongBlockSpec={
 775447433:{key:'26-4',type:0,primary:[2,3],height:12.95},
 775447447:{key:'31-4',type:1,primary:[1,0],height:13.15},
 775819930:{key:'37',type:2,primary:[1,3],height:12.8},
 775819929:{key:'43-53',type:3,primary:[1,2],height:12.7}
};
function makeSindongBlock(T,world){
 const G=new T.Group();
 const cube=new T.BoxGeometry(1,1,1),leafGeo=new T.IcosahedronGeometry(1,1);
 let seed=40026;const r=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 function texture(fn){const c=document.createElement('canvas');c.width=c.height=512;fn(c.getContext('2d'),512);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t}
 const mat=(color,roughness=.8)=>new T.MeshStandardMaterial({color,roughness,side:T.DoubleSide});
 function mapped(t,b=.024){return new T.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:b,roughness:.9,side:T.DoubleSide});}
 function block(c,s,a,b,wx,hy){c.fillStyle=a;c.fillRect(0,0,s,s);for(let j=0;j<hy;j++)for(let i=-1;i<wx;i++){
  const w=s/wx,h=s/hy,x=(i+(j%2)*.5)*w,y=j*h,k=r(),v=b.map((n,i)=>Math.round(n+(k-.5)*(i===0?51:40)));c.fillStyle='rgb('+v.join(',')+')';c.fillRect(x+1,y+1,w-2,h-2);for(let f=0;f<22;f++){c.fillStyle=f%3?'#1f161023':'#e5d5be24';c.fillRect(x+2+r()*(w-7),y+2+r()*(h-4),1+r()*6,1+r()*2)}
  c.fillStyle='#ffffff25';c.fillRect(x+2,y+1,w-4,1)
 }}
 const red=mapped(texture((c,s)=>block(c,s,'#a09884',[124,81,66],12,27)));
 const graphite=mapped(texture((c,s)=>block(c,s,'#93908a',[76,76,75],10,38)));
 const stone=mapped(texture((c,s)=>block(c,s,'#7e796c',[173,170,157],5,10)));
 const paved=mapped(texture((c,s)=>block(c,s,'#848178',[166,158,143],7,13)),.015);
 const deck=mapped(texture((c,s)=>{c.fillStyle='#a37b58';c.fillRect(0,0,s,s);for(let i=0;i<19;i++){c.fillStyle=i%2?'#b98d62':'#9b714e';c.fillRect(0,i*27,s,25);for(let t=0;t<28;t++){c.fillStyle='#47372520';c.fillRect(r()*s,i*27+2+r()*22,20+r()*100,1)}}}),.018);
 const window=mapped(texture((c,s)=>{let f=c.createLinearGradient(15,4,358,512);f.addColorStop(0,'#899fa9');f.addColorStop(.48,'#435157');f.addColorStop(.72,'#283638');f.addColorStop(1,'#3d3931');c.fillStyle=f;c.fillRect(0,0,s,s);c.fillStyle='#f4dcb549';c.fillRect(20,327,s,7);c.fillStyle='#b6d3db25';c.beginPath();c.moveTo(0,237);c.lineTo(s,85);c.lineTo(s,168);c.lineTo(0,318);c.fill();for(let i=0;i<20;i++){c.fillStyle='#b1b1a019';c.fillRect(i*28,0,7,512)}}),0);
 window.metalness=.26;window.roughness=.25;
 const roof=mat(0x74736d),dark=mat(0x252b2a,.57),ivory=mat(0xd4c7ab),oak=mat(0x9d714e),metalRed=mat(0x94413e,.63),pale=mat(0xbdb5a3),sill=mat(0xa89f90),lampMat=mat(0xf8d194);
 const asphalt=mapped(texture((c,s)=>{c.fillStyle='#5d5e5d';c.fillRect(0,0,s,s);for(let i=0;i<22000;i++){c.fillStyle=i%3?'#27272a2e':'#ccccbc38';c.fillRect(r()*s,r()*s,.5+r()*2,.5+r()*2)}}),.012);
 const white=mat(0xe8e3d4),yellow=mat(0xd6a354),blue=mat(0x245982),curb=mat(0xa7a39a),darkBrown=mat(0x655242);
 const grass=mat(0x748350),gravel=mat(0xad9473),rubber=mat(0x9b6e56),rubber2=mat(0x9ca47d);
 const green=[0x55714a,0x62784b,0x87955a,0x48603e].map(v=>mat(v)),bloom=[0xbc8caa,0xebdbd3,0xd09a68,0x816291].map(v=>mat(v));
 function mesh(g,m,x=0,y=0,z=0,s=true){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=s;o.receiveShadow=true;G.add(o);return o;}
 function box(m,x,y,z,w,h,d,a=0,s=true){const o=mesh(cube,m,x,y,z,s);o.scale.set(w,h,d);o.rotation.y=a;return o}
 function gbox(g,m,x,y,z,w,h,d,rr=0){const o=box(m,x,y,z,w,h,d);G.remove(o);g.add(o);o.rotation.z=rr;return o}
 function bar(g,m,a,b,r){const A=new T.Vector3(...a),B=new T.Vector3(...b),D=B.clone().sub(A),o=gbox(g,m,...A.addScaledVector(D,.5).toArray(),r,D.length(),r);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),D.normalize())}
 function poly(points,Y,m,uMeters=5){const q=points.slice(),back=q.map(([x,z])=>new T.Vector2(x,z)),inds=T.ShapeUtils.triangulateShape(back,[]).flatMap(([a,b,c])=>[a,c,b]);return raw(q.map(([x,z])=>[x,Y,z]),inds,q.map(([x,z])=>[x/uMeters,z/uMeters]),m,false);}
 function raw(v,i,u,m,shadow=true){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v.flat(),3));g.setAttribute('uv',new T.Float32BufferAttribute(u.flat(),2));g.setIndex(i);g.computeVertexNormals();return mesh(g,m,0,0,0,shadow)}
 function edge(A,B,a,b,M){const [x,z]=A,[X,Z]=B,L=Math.hypot(X-x,Z-z),U=L/2.44,V=(b-a)/1.78;raw([[x,a,z],[X,a,Z],[X,b,Z],[x,b,z]],[0,2,1,0,3,2],[[0,0],[U,0],[U,V],[0,V]],M);}
 function outline(P,low,high,m){for(let i=0;i<P.length;i++)edge(P[i],P[(i+1)%P.length],low,high,m);}
 function bench(g,x,z,a=0){const b=new T.Group();b.position.set(x,0,z);b.rotation.y=a;g.add(b);for(let j=0;j<4;j++)gbox(b,oak,0,.49,(j-1.5)*.115,1.7,.047,.095);for(let j=0;j<3;j++)gbox(b,oak,0,.63+j*.102,-.24,1.71,.066,.055);for(let S of [-1,1]){gbox(b,dark,S*.60,.25,0,.081,.47,.38);gbox(b,dark,S*.60,.63,-.24,.07,.64,.069)}}
 function shrub(g,x,z,height=.66,flower=false){
  for(let i=0;i<7;i++){const o=mesh(leafGeo,green[~~(r()*4)],x+(r()-.5)*height,height*(.3+r()*.39),z+(r()-.5)*height);G.remove(o);g.add(o);o.scale.set(height*(.24+r()*.17),height*(.25+r()*.18),height*(.24+r()*.17));if(flower){const p=mesh(leafGeo,bloom[~~(r()*4)],o.position.x,o.position.y+height*.21,o.position.z);G.remove(p);g.add(p);p.scale.set(.073,.065,.073)}}
 }
 function rail(g,x1,x2,y,z,curve=false){for(const Y of [y+.12,y+.93])gbox(g,dark,(x1+x2)*.5,Y,z,x2-x1,.037,.055);
 const count=Math.ceil((x2-x1)/.13);for(let i=0;i<=count;i++){let x=x1+(x2-x1)*i/count;
 if(curve){bar(g,dark,[x,y+.13,z],[x,y+.38,z+.108],.025);bar(g,dark,[x,y+.38,z+.108],[x,y+.78,z+.074],.025);bar(g,dark,[x,y+.78,z+.074],[x,y+.97,z],.025)}
 else gbox(g,dark,x,y+.53,z,.026,.79,.029);}
 }
 function panes(g,x,y,w,h,frame,ground=false,depth=.08){
   gbox(g,dark,x,y+h*.5,depth,w+.15,h+.14,.105);
   gbox(g,window,x,y+h*.5,depth+.055,w-.033,h-.03,.024);
   const n=ground?Math.max(2,Math.round(w/1.38)):Math.max(1,Math.round(w/1.2));
   for(let i=0;i<=n;i++)gbox(g,frame,x+w*(i/n-.5),y+h*.5,depth+.083,.057,h+.08,.057);
   for(const f of [0,ground?.70:.68,1])gbox(g,frame,x,y+h*f,depth+.086,w+.10,.049,.067);
 }
 function awning(g,x,y,w,push,m){const d=push,h=Math.min(.32,d*.54),o=gbox(g,m,x,y-h*.5,.08+d*.5,w,.045,Math.hypot(d,h));o.rotation.x=Math.atan2(h,d);gbox(g,m,x,y-h-.10,.08+d,w,.18,.049);for(let s of [-1,1])bar(g,dark,[x+s*w*.42,y-.10,.083],[x+s*w*.42,y-h-.075,.077+d],.028)}
 function roofTop(P,C,h,m){const inset=P.map(([x,z])=>[C[0]+(x-C[0])*.57,C[1]+(z-C[1])*.57]);poly(P,h,m,4);outline(P,h-.11,h+.46,m);poly(inset,h+.73,roof);outline(inset,h,h+.73,stone);}
 function facade(b,s){
 const P=b.p.slice();if(Math.hypot(P[0][0]-P.at(-1)[0],P[0][1]-P.at(-1)[1])<.1)P.pop();
 const C=[P.reduce((x,q)=>x+q[0],0)/P.length,P.reduce((x,q)=>x+q[1],0)/P.length],h=s.height;
 const kind=s.type,W=kind===0?red:kind===1?graphite:kind===2?graphite:stone;
 outline(P,0,h,W);roofTop(P,C,h,W);
 for(let i=0;i<P.length;i++){
  const [a,b]=P[i],[c,d]=P[(i+1)%P.length],L=Math.hypot(c-a,d-b);if(L<2.0)continue;
  let angle=Math.atan2(b-d,c-a),X=(a+c)*.5,Z=(b+d)*.5;
  if((C[0]-X)*Math.sin(angle)+(C[1]-Z)*Math.cos(angle)>0)angle+=Math.PI;
  const front=s.primary.includes(i),main=s.primary[0]===i;
  const g=new T.Group();g.position.set(X,0,Z);g.rotation.y=angle;G.add(g);
  const F=i===1&&kind===1?.12:kind===0?.58:.49;
  if(front){
     const width=L*(main?.79:.66),x=kind===3?-.16:kind===2?.10:0,frame=kind===1||kind===3?oak:dark;
     if(kind===0){gbox(g,pale,x,2.98,.095,width+.17,.55,.19);gbox(g,ivory,x,2.98,.20,width+.02,.41,.05);}
     if(kind===2)gbox(g,metalRed,x,3.24,.24,width+.45,.38,.44);
     if(kind===3)gbox(g,red,x,1.61,.012,width+.52,3.16,.05);
     panes(g,x,.35,width,kind===3?2.38:2.43,frame,true);
     const door=kind===2?x-width*.31:x+width*.30;
     for(const f of [-1,1])gbox(g,frame,door+f*.46,1.39,.168,.064,2.21,.072);
     gbox(g,oak,door-.1,1.32,.233,.034,.28,.041);
     if(kind===0||kind===1||kind===2&&!main)awning(g,x,2.78,width,F,kind===0?ivory:dark);
     if(kind===0&&main){const k=width*.77;gbox(g,curb,-.63,.157,.42,k,.315,.61);gbox(g,darkBrown,-.63,.347,.42,k-.11,.063,.53);
        for(let t=0;t<11;t++)shrub(g,-.63+k*((t+.5)/11-.5),.46,.29+(t%4)*.075,true);}
     if(kind===1&&main){gbox(g,deck,0,.086,.15,width+.12,.112,.26);for(const s of [-1,1])gbox(g,oak,s*width*.49,1.43,.128,.13,2.55,.14);}
     if(kind===3&&main){gbox(g,pale,-width*.14,.30,.32,width*.58,.51,.40);gbox(g,pale,-width*.14,.565,.38,width*.58,.072,.48);}
     for(const s of [-1,1]){gbox(g,dark,s*Math.min(L*.42,4.51),2.21,.13,.13,.18,.16);gbox(g,lampMat,s*Math.min(L*.42,4.51),2.14,.20,.087,.09,.08)}
  }else if(L>6.7){panes(g,L*.18,.45,Math.min(L*.25,2.44),2.26,dark,false,.04);}
  const n=front?(kind===2&&L>10?3:Math.max(2,Math.round(L/4.3))):Math.max(1,Math.floor(L/4.7));
  for(let f=1;f<=3;f++){const level=3.26+f*2.54-.91;
     for(let j=0;j<n;j++){const x=(j+.5-n*.5)*L/(n+.32)+(!front&&f%2?.14:0),wid=Math.min(kind===0?2.42:kind===2?2.18:1.92,L/(n+.55)*.73), high=kind===0?1.67:1.49;
       panes(g,x,level,wid,high,dark,false,.028);
       if(front&&kind===0&&f<=2)rail(g,x-wid*.53,x+wid*.53,level-.04,.196,true);
       if(front&&kind===2&&(j===0||f<3||main)&&L>5.25){
        const length=wid+.31;gbox(g,metalRed,x,level+.047,.37,length,.238,.71);gbox(g,metalRed,x,level+.397,.727,length,.54,.069);
        for(const q of [-1,1])gbox(g,metalRed,x+q*length*.497,level+.397,.406,.073,.54,.64);
        rail(g,x-length*.46,x+length*.46,level,.70);
       }
       if(!front&&j===n-1&&f<3&&L>7){gbox(g,pale,x+wid*.66,level+.26,.205,.58,.40,.34);for(let u=0;u<4;u++)gbox(g,dark,x+wid*.66,level+.14+u*.065,.387,.43,.015,.014)}
     }
  }
 }
 return G;
 }
 function tree(x,z,height,type){
   const o=mesh(new T.CylinderGeometry(.077,.145,height*.66,8),darkBrown,x,height*.33,z);
   for(let i=0;i<6;i++){const u=mesh(leafGeo,green[(type+i)%4],x+(r()-.5)*height*.47,height*(.71+r()*.26),z+(r()-.5)*height*.46);
    u.scale.set(height*(.22+r()*.15),height*(.21+r()*.1),height*(.21+r()*.16));u.rotation.y=r()*Math.PI;}
 }
 function strip(A,B,width,y,m){const [ax,az]=A,[bx,bz]=B,L=Math.hypot(bx-ax,bz-az);if(L<.01)return;return box(m,(ax+bx)/2,y,(az+bz)/2,L,.027,width,Math.atan2(az-bz,bx-ax),false);}
 function circle(x,z,r,y,m,N=28){const p=Array.from({length:N},(_,i)=>[x+r*Math.cos(i/N*6.2831853),z+r*Math.sin(i/N*6.2831853)]);return poly(p,y,m,4);}
 function playground(P,plan){
 const [x,z]=plan.center,a=plan.angle,cam=[Math.cos(a),-Math.sin(a)],lat=[Math.sin(a),Math.cos(a)];
 const at=(u,v)=>[x+cam[0]*u+lat[0]*v,z+cam[1]*u+lat[1]*v];
 const W=(A,B,C,D)=>[at(A,B),at(C,B),at(C,D),at(A,D)];
 const clover=plan.variation===0;
 // Position and footprint are sourced; detailed equipment is a provisional representation of the registered combination unit.
 const sand=clover?W(-10.5,-7.7,10.15,8.8):W(-8.8,-6.7,8.9,7.5);poly(sand,.089,gravel,3);
 if(!clover){circle(...at(-3.2,.25),3.14,.098,rubber2);circle(...at(3.23,1.25),3.24,.099,gravel);}
 strip(at(-7,-8.34),at(7.9,-8.34),1.8,.067,paved);
 for (const side of [-1,1]){tree(...at(side*9,5.59),4.8+side*.38,1);tree(...at(side*8.3,-4.75),3.85,2);}
 const aG=new T.Group();aG.position.set(x,.10,z);aG.rotation.y=a;G.add(aG);
 const steel=mat(clover?0x75614a:0x617961,.61),accent=mat(clover?0xe4b46b:0xc5a46f,.61),slide=mat(clover?0xb66833:0x627d6c,.56),plank=mat(0x7b583d),awning=mat(clover?0x54766b:0x826566);
 if(clover){
  const sw=new T.Group();sw.position.set(-4.2,0,2.9);aG.add(sw);
  for(const u of [-1.9,1.9]){for(const v of [-.96,.96])bar(sw,oak,[u,.06,v],[u,2.56,0],.17);bar(sw,oak,[u,1.25,-.51],[u,1.25,.51],.11);}
  bar(sw,oak,[-2.24,2.58,0],[2.22,2.58,0],.19);
  for(const u of [-.93,.93]){for(const off of [-.235,.235])bar(sw,dark,[u+off,2.52,0],[u+off,.50,.02],.024);gbox(sw,dark,u,.48,.02,.51,.061,.235);}
  for(const z of [-1.42,1.45]){for(let u=-2.45;u<=2.46;u+=1.18)gbox(sw,oak,u,.18,z,.13,.37,.12);for(let t of [.14,.25])bar(sw,oak,[-2.48,t,z],[2.5,t,z],.055);}
  for(const u of [3.35,4.81]){const t=new T.Group();t.position.set(u,0,3.95);aG.add(t);
   for(let i=0;i<36;i++){const a1=i*.61,a2=(i+1)*.61;bar(t,dark,[.11*Math.cos(a1),.07+i*.012,.11*Math.sin(a1)],[.11*Math.cos(a2),.082+i*.012,.11*Math.sin(a2)],.042);}
   gbox(t,slide,0,.58,0,.65,.21,.30);gbox(t,dark,-.23,.73,0,.067,.20,.27);
  }
 }
 for(const [u,v,y]of [[-1.75,.1,1.06],[1.25,.1,1.63],[3.58,.1,1.19]]){
  for(const i of [-1,1])for(const j of [-1,1])gbox(aG,steel,u+i*.82,(y+1.14)/2,v+j*.73,.114,y+1.14,.114);
  gbox(aG,plank,u,y,v,1.84,.14,1.63);
  for(const s of [-1,1]){gbox(aG,accent,u+s*.83,y+.44,v,.09,.59,1.55);gbox(aG,steel,u+s*.84,y+.76,v,.044,.052,1.55);}
 }
 const top=gbox(aG,awning,1.25,3.02,.10,2.20,.18,2.03);top.rotation.z=-.18;
 for(let i=0;i<7;i++){const u=-3.95+(i+.5)*.35;gbox(aG,plank,u,(i+.5)*.151,.13,.38,.09,1.15);}
 for(const side of [-1,1]){bar(aG,steel,[-4.1,.63,.12+side*.61],[-1.8,1.73,.12+side*.61],.05);
  bar(aG,steel,[.42,2.17,.1+side*.60],[-1.11,1.71,.1+side*.62],.064);}
 let prev=[1.25,1.56,1.01];for(let i=1;i<=18;i++){const t=i/18,p=[1.25+(clover?.45:-.85)*t,1.56*(1-t*t*(3-2*t)),1.01+3.36*t];const A=new T.Vector3(...prev),B=new T.Vector3(...p),D=B.clone().sub(A),o=gbox(aG,slide,...A.addScaledVector(D,.5).toArray(),.78,.065,D.length()+.07);o.quaternion.setFromUnitVectors(new T.Vector3(0,0,1),D.normalize());for(const side of [-1,1])bar(aG,slide,[prev[0]+side*.4,prev[1]+.11,prev[2]],[p[0]+side*.4,p[1]+.11,p[2]],.10);prev=p;}
 for(let j=0;j<7;j++){gbox(aG,plank,2.06+j*.14,1.60-j*.051,.10,.15,.057,1.04);}
 const group=new T.Group();group.position.set(...[at(5.3,-6.5)[0],0,at(5.3,-6.5)[1]]);group.rotation.y=a;G.add(group);bench(group,0,0);bench(group,-10.06,.12);
 for(let i=0;i<P.length;i++){const A=P[i],B=P[(i+1)%P.length];const p=A.map(v=>v);const l=Math.hypot(B[0]-A[0],B[1]-A[1]);if(i%2===0&&l>10)for(let j=2;j<l-2;j+=1.8){const t=j/l;const xx=A[0]+(B[0]-A[0])*t,zz=A[1]+(B[1]-A[1])*t;const g=new T.Group();g.position.set(xx+(x-xx)*.055,0,zz+(z-zz)*.055);G.add(g);shrub(g,0,0,.51+(j%3)*.10,true);}}
 }
 function fountain(plan){
 const [x,z]=plan.center,a=plan.angle,U=[Math.cos(a),-Math.sin(a)],V=[Math.sin(a),Math.cos(a)];
 const at=(u,v)=>[x+U[0]*u+V[0]*v,z+U[1]*u+V[1]*v],sq=(w,h)=>[at(-w,-h),at(w,-h),at(w,h),at(-w,h)];
 poly(sq(10.3,10.1),.035,paved,8.8);poly(sq(6.1,5.5),.077,curb,8);poly(sq(4.54,4.05),.083,paved,3.4);
 for(const u of [-4.53,4.53])strip(at(u,-4.05),at(u,4.05),.22,.08,dark);
 for(const v of [-4.05,4.05])strip(at(-4.53,v),at(4.53,v),.22,.08,dark);
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const [X,Z]=at(i*1.32,j*1.25);circle(X,Z,.17,.103,dark,10);circle(X,Z,.088,.106,sill,10);}
 // Dry plaza rendering; the water schedule was not verified. Furniture lines sit outside the water grid.
 for(const [u,v,f] of [[-10.5,-3.6,0],[8.8,6.3,.4],[7.0,-8.9,-.32]]){const [X,Z]=at(u,v),g=new T.Group();g.position.set(X,0,Z);g.rotation.y=a+f;G.add(g);bench(g,0,0);}
 for(const [u,v] of [[-8.2,-8.2],[8.2,-8.2],[8.2,8.2],[-8.2,8.2]]){const [X,Z]=at(u,v);box(dark,X,2.15,Z,.109,4.3,.098);box(lampMat,X,4.17,Z,.16,.55,.15);}
 }
 function parking(p,city){
 const [x,z]=p.center,a=p.angle,C=Math.cos(a),S=Math.sin(a);
 const at=(u,v)=>[x+C*u+S*v,z-S*u+C*v];
 const P=p.poly||[at(-p.width/2,-p.depth/2),at(p.width/2,-p.depth/2),at(p.width/2,p.depth/2),at(-p.width/2,p.depth/2)];

 // Clip sampled parking visual polygons against the mapped street corridors. Don't replace traffic geometry.
 const lo=[Math.min(...P.map(p=>p[0])),Math.min(...P.map(p=>p[1]))],hi=[Math.max(...P.map(p=>p[0])),Math.max(...P.map(p=>p[1]))];
 const masks=[];
 for(const road of city.roads){
  if(road.level!==0)continue;
  for(let i=1;i<road.p.length;i++){
   const [X,Z]=road.p[i-1],[Y,W]=road.p[i],h=(road.half||2.9)+.20;
   if(Math.max(X,Y)+h<lo[0]||Math.min(X,Y)-h>hi[0]||Math.max(Z,W)+h<lo[1]||Math.min(Z,W)-h>hi[1])continue;
   const L=Math.hypot(Y-X,W-Z);if(L<.2)continue;
   const u=(Y-X)/L,v=(W-Z)/L,f=.28;
   masks.push([[X-u*f+v*h,Z-v*f-u*h],[Y+u*f+v*h,W+v*f-u*h],[Y+u*f-v*h,W+v*f+u*h],[X-u*f-v*h,Z-v*f+u*h]]);
  }
 }
 const cross=(A,B,Q)=>(B[0]-A[0])*(Q[1]-A[1])-(B[1]-A[1])*(Q[0]-A[0]);
 function split(poly,A,B){
  const inside=[],outside=[];
  for(let i=0;i<poly.length;i++){const U=poly[i],V=poly[(i+1)%poly.length],a=cross(A,B,U),b=cross(A,B,V);(a>=-1e-8?inside:outside).push(U);
   if(a*b< -1e-14){const t=a/(a-b),I=[U[0]+(V[0]-U[0])*t,U[1]+(V[1]-U[1])*t];inside.push(I);outside.push(I);}
  }return [inside,outside];
 }
 const ok=Q=>masks.every(M=>M.some((B,i)=>cross(M[(i+3)%4],B,Q)<1e-7));
 function clean(P,Y,m){
    let all=T.ShapeUtils.triangulateShape(P.map(q=>new T.Vector2(...q)),[]).map(t=>t.map(i=>P[i]));
    for(const M of masks){
     const next=[];
     for(let Q of all){for(let i=0;i<4&&Q.length>=3;i++){const r=split(Q,M[i],M[(i+1)%4]);Q=r[0];if(r[1].length>=3)next.push(r[1]);}}
     all=next;
    }
    for(const Q of all){const a=Q.reduce((n,A,i)=>n+A[0]*Q[(i+1)%Q.length][1]-A[1]*Q[(i+1)%Q.length][0],0);if(Math.abs(a)>.003)poly(Q,Y,m,5.5);}
    return all.length;
 }
 const pieces=clean(P,.052,asphalt);
 G.userData.roadBuffers=masks.length;G.userData.visualPadPieces=pieces;
 if(p.id===3){for(const u of [34.3,37.4]){const Q=[at(u,1.25),at(u+2.95,1.25),at(u+2.95,5.05),at(u,5.05)];clean(Q,.058,blue);}}
 const inside=(x,z)=>{let good=false;for(let i=0,j=P.length-1;i<P.length;j=i++){let [a,b]=P[i],[c,d]=P[j];if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)good=!good;}return good};
 const mark=(A,B,m=white,w=.098)=>{if(inside(...A)&&inside(...B)&&[A,B,[(A[0]+B[0])/2,(A[1]+B[1])/2]].every(ok))strip(A,B,w,.068,m)};
 for(const row of p.rows){
  const [u0,v0,n,sg]=row,W=2.49;
  for(let i=0;i<=n;i++){const u=u0+i*W;mark(at(u,v0),at(u,v0+sg*4.88));}
  for(let i=0;i<n;i++){const u=u0+i*W;mark(at(u,v0+sg*4.88),at(u+W,v0+sg*4.88));}
 }
 if(p.sign){if(p.entry){const [A,B]=p.entry;strip(A,B,p.entryWidth||4.2,.05,asphalt);}const [U,V]=p.sign;box(dark,U,1.35,V,.104,2.7,.104);const c=texture((g,s)=>{g.fillStyle='#275c86';g.fillRect(0,0,s,s);g.strokeStyle='#f7f4e9';g.lineWidth=18;g.strokeRect(20,20,s-40,s-40);g.fillStyle='#faf5ee';g.textAlign='center';g.textBaseline='middle';g.font='bold 370px Arial';g.fillText('P',s/2,s*.53);});const M=mapped(c,0);const o=box(M,U,2.57,V,.556,.556,.037,p.angle);o.name='Sindong_Parking_Sign';}
 }
 function batch(){
 G.updateMatrixWorld(true);const groups=new Map(),K=[];
 G.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;const id=o.material.uuid+(o.castShadow?'S':'N'),g=o.geometry,P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv;
  let q=groups.get(id);if(!q){q={m:o.material,p:[],n:[],u:[],i:[],sh:o.castShadow};groups.set(id,q)}
  const base=q.p.length/3,temp=new T.Vector3(),norm=new T.Matrix3().getNormalMatrix(o.matrixWorld);
  for(let i=0;i<P.count;i++){temp.fromBufferAttribute(P,i).applyMatrix4(o.matrixWorld);q.p.push(temp.x,temp.y,temp.z);if(N)temp.fromBufferAttribute(N,i).applyMatrix3(norm).normalize();else temp.set(0,1,0);q.n.push(temp.x,temp.y,temp.z);q.u.push(U?.getX(i)??0,U?.getY(i)??0)}
  for(let i=0;i<(g.index?.count??P.count);i++)q.i.push(base+(g.index?.getX(i)??i));K.push(o);
 });
 for(const o of K)o.removeFromParent();
 for(const q of groups.values()){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(q.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(q.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(q.u,2));g.setIndex(q.i);g.computeBoundingSphere();mesh(g,q.m,0,0,0,q.sh);}
 return G;
 }
 return {G,facade,playground,parking,fountain,batch};
}
function sindongFacadesMount(T,b){const g=makeSindongBlock(T);g.facade(b,sindongBlockSpec[b.id]);g.G.name='Sindong_Exterior_'+sindongBlockSpec[b.id].key.replaceAll('-','_');return g.batch();}
