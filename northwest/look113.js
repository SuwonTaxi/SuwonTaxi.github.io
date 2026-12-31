// Real-time road materials. Applies to the shared mesh material of successive
// streamed districts; does not change geometry, lights, traffic, or the camera.
window.Road113=function({T,scene,renderer,low=false}){
  const stand=scene.getObjectByName('수원역 택시승강장')
  const a=stand?-stand.rotation.y:0
  const frame=new T.Vector4(stand?.position.x||0,stand?.position.z||0,Math.cos(a),Math.sin(a))
  const light=new T.Vector4(.4,.6,.69,1)
  const jobs=new Map(),restore=[]
  const stats={low:!!low,materials:[],hooks:0,shared:false,textureBytes:0,skipped:[]}
  scene.traverse(o=>{
    if(!o.isMesh||Array.isArray(o.material))return
    const m=o.material
    if(!m||jobs.has(m))return
    if(m.isMeshLambertMaterial){
      if(m.vertexColors&&m.customProgramCacheKey().includes('district32bed'))jobs.set(m,'city')
      else if(!m.vertexColors&&!m.map&&m.color.getHex()===0x394351&&o.receiveShadow&&m.side===T.DoubleSide)jobs.set(m,'apron')
    }
    if(o.name==='수원역 환승센터 · 2층 버스 순환로'&&m.isMeshStandardMaterial)jobs.set(m,'busDeck')
    if(o.parent?.name==='수원역 버스승강장 바닥'&&m.isMeshStandardMaterial&&m.vertexColors)jobs.set(m,'busBay')
    if(!stand)return
    if(o.parent===stand&&m.map?.image?.width===360&&m.map.image.height===800)jobs.set(m,'letters')
    if(o.parent?.name?.startsWith('승강장 ·')&&m.isMeshStandardMaterial){
      if(m.vertexColors&&!m.map)jobs.set(m,'bay')
      if(m.map?.image?.width===512&&m.roughness===.99)jobs.set(m,'fork')
    }
  })
  const n=low?128:1024,buf=new Uint8Array(n*n*4)
  let seed=13477
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)>>>8)/16777216
  // A single packed field is shared by the city. Independent grains in RGB,
  // branching, intermittently exposed repair seams in A. No image downloads.
  if(!low){
  const ca=document.createElement('canvas')
  ca.width=ca.height=n
  const c=ca.getContext('2d')
  c.scale(n/16,n/16);c.translate(9,0);c.lineJoin=c.lineCap='round'
  function split(x,y,X,Y,k){
    if(!k){c.lineTo(X,Y);return}
    const f=.4+random()*.2,u=.31*(random()-.5)
    const px=x+f*(X-x)+u*(Y-y),py=y+f*(Y-y)-u*(X-x)
    split(x,y,px,py,k-1);split(px,py,X,Y,k-1)
  }
  function seam(width,...points){
    c.beginPath();c.moveTo(...points[0])
    for(let i=1;i<points.length;i++)split(...points[i-1],...points[i],5)
    for(const [k,alpha] of [[3,.18],[1,.75],[.37,.95]]){
      c.lineWidth=k*width;c.strokeStyle='rgba(255,255,255,'+alpha+')';c.stroke()
    }
  }
  seam(.017,[-1.65,6.1],[-1.16,6.73],[-.44,7.03],[-.13,7.42],[.27,7.54],[.7,7.97])
  seam(.008,[-.44,7.03],[-.33,6.3],[-.5,5.92])
  seam(.011,[.27,7.54],[.21,7.98],[.48,8.22])
  seam(.013,[1.76,10.6],[1.22,10.15],[.92,10.35],[.54,10.26],[.1,10.68],[-.34,10.66])
  seam(.009,[1.22,10.15],[1.3,9.45],[1.07,9.02])
  seam(.024,[-7.41,4.28],[-6.3,4.82],[-5.8,4.97],[-5.03,5.07],[-4.37,5.7],[-3.82,5.63],[-3.05,6.1])
  seam(.016,[-4.37,5.7],[-4.45,6.5],[-4.17,7.5],[-4.45,8.2])
  seam(.012,[-3.82,5.63],[-3.47,5.24],[-3.84,4.58])
  seam(.014,[-1.09,14.64],[-.93,13.41],[-.64,12.92],[-.88,12.19],[-.61,11.67])
  const raw=c.getImageData(0,0,n,n).data
  for(let i=3;i<buf.length;i+=4)buf[i]=raw[i]
  ca.width=ca.height=1
  }
  for(let i=0;i<buf.length;i+=4){
    const r=random()*16777216|0
    buf[i]=r&255;buf[i+1]=r>>8&255;buf[i+2]=r>>16
  }
  const tex=new T.DataTexture(buf,n,n,T.RGBAFormat)
  tex.name='Road113 aggregate'
  tex.wrapT=tex.wrapS=T.RepeatWrapping
  tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter
  tex.magFilter=T.LinearFilter;tex.anisotropy=low?1:Math.min(4,renderer.capabilities.getMaxAnisotropy())
  tex.needsUpdate=true
  stats.textureBytes=buf.byteLength
  const helper=`
    varying vec4 vRoad113;
    uniform sampler2D roadMap113;
    uniform vec4 roadFrame113, roadLight113;
    float wet113,isBed113,roadRough113;
    vec3 grit113(vec2 p){return texture2D(roadMap113,p/${n}.).rgb-.5;}
  `
  // Use the actual shadowed directional irradiance for a dielectric GGX lobe
  // on the Lambert road batch. Keep all previous relief / headlight code.
  const ggx=T.ShaderChunk.lights_lambert_pars_fragment.replace(
    'reflectedLight.directDiffuse +=',`
    if(isBed113>.5&&dotNL>0.&&roadLight113.w>.001){
      vec3 H=normalize(directLight.direction+geometryViewDir);
      float NH=max(0.,dot(H,geometryNormal)),NV=max(.001,dot(geometryNormal,geometryViewDir));
      float F=.035+.965*pow(1.-clamp(dot(geometryViewDir,H),0.,1.),5.);
      float a2=pow(roadRough113,4.);
      float q=1.+NH*NH*(a2-1.);
      float d=a2/(3.14159265*q*q);
      float v=.5/max(.002,dotNL*sqrt(NV*NV*(1.-a2)+a2)+NV*sqrt(dotNL*dotNL*(1.-a2)+a2));
      reflectedLight.directSpecular+=irradiance*min(.25,d*v*F)*mix(.38,.83,wet113)*roadLight113.w;
    }
    reflectedLight.directDiffuse +=`)

  // Classify the baked, constant triangle colours at vertices. The same
  // material contains walls and roofs, so approximate darkness is insufficient.
  const hue=hex=>new T.Color(hex).toArray().map(x=>x.toFixed(6)).join(',')
  const any=(...codes)=>codes.map(k=>'all(lessThan(abs(color.rgb-vec3('+hue(k)+')),vec3(.00048)))').join('||')
  function mask(role){
    if(role==='letters')return '2.'
    if(role==='fork'||role==='apron')return 'step(.94,abs(normal.y))'
    let bed,paint
    if(role==='city'){
      bed=any(0x394351,0x6c5146,0x904841,0x853e37,0x843e39,0x903c36)
      paint='(color.r>.84 && color.g>.82 && color.b>.72 && position.y<.25 && position.y>-.02)||'+any(0xffbd24,0xf6f5ea,0xff6595,0xffc943,0xffc940,0xffcb3d,0xfbfaf5,0xf1efe4)
    }else if(role==='bay'){
      bed='false'
      paint='abs(position.y-.09)<.008 && color.r>.65'
    }else{
      bed=any(0x45494c,0x494e52)
      paint=any(0xffce55,0xebede7,0xd1d7d3,0xd6b369,0xdbc17e)
    }
    return 'abs(normal.y)<.94?0.:(('+bed+')?1.:(('+paint+')?2.:0.))'
  }
  const lowField=`
    vec3 chip113=grit113(uv113*72.);
    vec3 base113=grit113(uv113*1.45);
    float stone113=.63*chip113.r+.31*chip113.g+.21*base113.b;
    float wetLocal113=.44+.33*base113.g-.13*chip113.b;
    float grainLocal113=1.+stone113-.19*wetLocal113;
    float wear113=clamp(.12-.31*stone113+.17*base113.r,.02,.48);
    float crack113=0.;
    vec2 bump113=(chip113.gb*.114+base113.rb*.013);
  `
  const highField=`
    // The local kerb and wheel-track pattern is specific to the boarding lane.
    // Outside it use world-locked aggregate without projecting false lanes.
    float zone113=${stand?'1.-smoothstep(14.,27.,length(uv113))':'0.'};
    vec3 micro113=grit113(uv113*119.);
    vec3 chip113=grit113(uv113*44.);
    vec3 fine113=grit113(uv113*235.);
    vec3 base113=grit113(uv113*3.);
    vec3 haze113=grit113(uv113*.97);
    vec3 strip113=grit113(uv113*vec2(31.,.74))*zone113;
    vec2 seam113=(uv113+vec2(9.,0.))/16.;
    float crack113=texture2D(roadMap113,seam113+.018*haze113.rg*(1.-zone113)).a;
    crack113*=mix(smoothstep(-.18,.21,haze113.b)*.76,1.,zone113);
    float stone113=.78*micro113.r+.49*chip113.g+.72*fine113.g;
    float dx113=uv113.x+.045*sin(uv113.y*.51)+.03*strip113.r;
    float lane113=abs(mod(dx113+1.63,3.26)-1.63);
    float wheel113=(1.-smoothstep(.05,.345,abs(lane113-.78)))*zone113;
    float edge113=(1.-smoothstep(.04,.49,min(abs(uv113.x+1.6),abs(uv113.x-1.73))))*zone113;
    float stains113=.29*base113.g+.36*haze113.g+.16*strip113.b;
    float wetLocal113=clamp(.38+stains113*1.55+.24*wheel113+.12*edge113-.35*stone113,.03,.98);
    float pit113=smoothstep(.32,.46,micro113.b+.43*chip113.r+.30*base113.r);
    float grainLocal113=max(.24,1.+stone113+.26*strip113.r+.18*base113.r-.22*pit113);
    grainLocal113*=(1.-.30*wheel113-.27*edge113-.23*wetLocal113)*(1.-.79*crack113)*(1.+.24*haze113.r);
    float wear113=clamp(.16+.54*pit113+.14*wheel113+.15*strip113.b+.72*crack113-.37*stone113,.04,.97);
    vec2 bump113=micro113.gb*.185+chip113.rb*.079+fine113.rg*.124+base113.bg*.015;
  `
  for(const [m,role] of jobs){
    const key=m.customProgramCacheKey(),old=m.onBeforeCompile,oldKey=m.customProgramCacheKey
    const city=role==='city',letter=role==='letters',lambert=m.isMeshLambertMaterial
    const expr=mask(role)
    stats.materials.push({role,id:m.id})
    if(city)stats.shared=true
    m.customProgramCacheKey=()=>key+'|Road113-'+role+(low?'-lite':'-full')
    m.onBeforeCompile=function(s,r){
      old.call(this,s,r)
      if(!s.vertexShader.includes('#include <begin_vertex>')||!s.fragmentShader.includes('#include <alphatest_fragment>')){
        stats.skipped.push(role);return
      }
      stats.hooks++
      Object.assign(s.uniforms,{roadFrame113:{value:frame},roadMap113:{value:tex},roadLight113:{value:light}})
      s.vertexShader='varying vec4 vRoad113;\n'+s.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\n vRoad113=vec4((modelMatrix*vec4(position,1.)).xyz,('+expr+'));')
      // Retain lightRoad108's projected headlight colour as an additive term.
      // The underlying tile shader also uses grit32 on other faces.
      if(city)s.fragmentShader=s.fragmentShader
        .replace('#include <color_fragment>','#include <color_fragment>\n vec3 unlit113=diffuseColor.rgb;')
        .replace('vec2 offset108=','unlit113=diffuseColor.rgb;vec2 offset108=')
      s.fragmentShader=helper+s.fragmentShader.replace('#include <alphatest_fragment>',`
        #include <alphatest_fragment>
        isBed113=1.-step(.48,abs(vRoad113.w-1.));
        bool mark113=vRoad113.w>1.5;
        vec2 ripple113=vec2(0.);
        float split113=0.;
        wet113=0.;roadRough113=.85;
        if(isBed113>.5||mark113){
          vec2 axis113=roadFrame113.zw;
          vec2 d113=vRoad113.xz-roadFrame113.xy;
          vec2 uv113=vec2(dot(d113,axis113),dot(d113,vec2(axis113.y,-axis113.x)));
          ${low?lowField:highField}
          float fade113=1.-smoothstep(${low?'22.,60.':'40.,98.'},length(cameraPosition.xz-vRoad113.xz));
          wet113=wetLocal113;
          roadRough113=clamp(.78-.42*wet113+.10*chip113.g,.31,.84);
          split113=crack113;
          ripple113=bump113*(mark113?.44:1.)*fade113;
          if(isBed113>.5){
            vec3 asphalt113=vec3(.056,.061,.071);
            ${city?'if(vColor.r>vColor.b)asphalt113=vColor.rgb*.90;':''}
            diffuseColor.rgb=asphalt113*mix(.91,grainLocal113,fade113)${city?'+(diffuseColor.rgb-unlit113)':''};
          }
          if(mark113){
            wear113*=mix(.08,1.,fade113)*mix(.48,1.,roadLight113.w);
            ${letter?'diffuseColor.a*=1.-wear113; diffuseColor.rgb*=mix(.56,.79,roadLight113.w);':'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.041,.047,.052),wear113);'}
          }
        }
      `)
      if(!letter)s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        if(vRoad113.w>.5)normal=normalize(normal+mat3(viewMatrix)*vec3(ripple113.x,0.,ripple113.y));
      `)
      if(lambert){
        if(!low)s.fragmentShader=s.fragmentShader.replace('#include <lights_lambert_pars_fragment>',ggx)
        s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
          if(isBed113>.5){
            vec3 eye113=normalize(vViewPosition);
            float gl113=1.-clamp(dot(normal,eye113),0.,1.);
            float sun113=max(0.,dot(reflect(-eye113,normal),mat3(viewMatrix)*roadLight113.xyz));
            vec3 glaze113=vec3(.020,.029,.041)+vec3(.032,.016,.004)*pow(sun113,8.);
            outgoingLight+=${low?'':'reflectedLight.directSpecular+'}glaze113*wet113*gl113*gl113*gl113*(1.-split113)*roadLight113.w;
          }
          #include <opaque_fragment>`)
      }else if(!letter)s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>',
        '#include <roughnessmap_fragment>\n if(isBed113>.5)roughnessFactor=roadRough113;else if(mark113)roughnessFactor=.6;')
    }
    restore.push(()=>{m.onBeforeCompile=old;m.customProgramCacheKey=oldKey;m.needsUpdate=true})
    m.needsUpdate=true
  }
  return {
    stats,
    update(sun,day){light.set(sun.x,sun.y,sun.z,Math.max(0,Math.min(day,1)))},
    dispose(){while(restore.length)restore.pop()();tex.dispose()}
  }
}


;
// Local-space cabin for the real-time renderer. Does not render any extra views.
window.Cab113=function({T,scene,renderer,low=false,camera}){
 const cabin=camera?.getObjectByName('Cabin')||scene?.getObjectByName('Cabin')
 const wheel=cabin?.getObjectByName('Steering')
 if(!wheel)throw new Error('Cab113 requires the Cabin and Steering nodes')
 if(cabin.userData.cab113)return cabin.userData.cab113
 const restore=[],owned=new Set(),daylight={value:1},panels=new Set()
 const stats={low:!!low,batches:0,triangles:0,originals:0,panels:0}
 const keep=o=>{owned.add(o);return o}
 function mesh(parent,g,m,name){
   const o=new T.Mesh(keep(g),keep(m))
   o.name='Cab113 '+name;parent.add(o)
   restore.push(()=>parent.remove(o))
   stats.batches++
   stats.triangles+=(g.index?.count||g.attributes.position.count)/3
   return o
 }
 function hide(o){
   const was=o.visible;o.visible=false;restore.push(()=>o.visible=was)
   stats.originals++
 }
 // Merge the stationary and steering assemblies independently, respecting
 // the existing steering pivot. Leave mirrors, wipers and display meshes live.
 const batch=()=>({pos:[],norm:[],inks:[],idx:[]})
 const fixed=batch(),rotating=batch()
 const paint=(kind,hex)=>[(hex>>16)&255,(hex>>8)&255,hex&255,kind]
 const steel=paint(4,0x80838a),trim=paint(4,0x3b4149),black=paint(0,0x111419),
   lining=paint(5,0x38393d),dial=paint(0,0x222731),gasket=paint(0,0x090b0f)
 const bodyPaint={'101722':paint(1,0x202227),'1d2531':paint(2,0x242931),'e1dcd0':steel,
   '8994a0':trim,'384251':trim,'07101c':black,'94372c':paint(4,0xa32c23)}
 const spokePaint={'101722':paint(0,0x1e2025),'1d2531':black,'8994a0':steel}
 const u=new T.Vector3(),q=new T.Vector3()
 for(const group of [cabin,wheel])for(const o of group.children){
   const rim=group===wheel,b=rim?rotating:fixed
   if(!o.isMesh||!o.visible)continue
   if(rim&&(o.name==='c8863f'||o.name==='ffad14')){hide(o);continue}
   const ink=(rim?spokePaint:bodyPaint)[o.name]
   if(!ink)continue
   const g=o.geometry.clone(),p=g.attributes.position,n=g.attributes.normal
   if(typeof blendNormals==='function')blendNormals(g)
   o.updateMatrix()
   const normal=new T.Matrix3().getNormalMatrix(o.matrix)
   for(let i=0;i<p.count;i+=3){
     u.fromBufferAttribute(p,i).applyMatrix4(o.matrix)
     if(rim&&o.name==='101722'&&Math.hypot(u.x,u.y)>.15)continue
     for(let j=i;j<i+3;j++){
       u.fromBufferAttribute(p,j).applyMatrix4(o.matrix)
       q.fromBufferAttribute(n,j).applyNormalMatrix(normal)
       b.idx.push(b.pos.length/3);b.pos.push(u.x,u.y,u.z);b.norm.push(q.x,q.y,q.z)
       b.inks.push(...ink)
     }
   }
   g.dispose();hide(o)
 }
 const cubes=[new T.BoxGeometry(),new T.BoxGeometry(1,1,1,3,3,3)]
 function pad(ink,x,y,z,w,h,d,b=.001,angle=0){
   const bevel=b>=(low ? .004 : .0012),g=cubes[+bevel],p=g.attributes.position
   const base=fixed.pos.length/3,c=Math.cos(angle),s=Math.sin(angle)
   for(let j=0;j<p.count;j++){
     u.fromBufferAttribute(p,j)
     if(bevel){
       // The outer row rounds onto the tangents of a planar centre face.
       q.set(Math.sign(u.x)*(w*.5-b),Math.sign(u.y)*(h*.5-b),Math.sign(u.z)*(d*.5-b))
       u.set(Math.trunc(u.x*2),Math.trunc(u.y*2),Math.trunc(u.z*2)).normalize()
       q.addScaledVector(u,b)
     }else{
       q.set(u.x*w,u.y*h,u.z*d)
       u.fromBufferAttribute(g.attributes.normal,j)
     }
     fixed.pos.push(x+c*q.x-s*q.y,y+s*q.x+c*q.y,z+q.z)
     fixed.norm.push(c*u.x-s*u.y,s*u.x+c*u.y,u.z)
     fixed.inks.push(...ink)
   }
   for(const k of g.index.array)fixed.idx.push(base+k)
 }
 for(const x of [-.035,.692]){
   pad(black,x,.277,-.454,.431,.027,.168,.012)
   pad(lining,x,.269,-.453,.428,.026,.165,.012)
   pad(trim,x,.257,-.414,.224,.008,.079,.0039)
   pad(dial,x,.254,-.414,.219,.007,.074,.0034)
   pad(trim,x,.249,-.445,.04,.004,.007,.0018)
   const clip=x<.1?x+.163:x-.163
   pad(black,clip,.264,-.535,.035,.024,.022,.008)
   pad(trim,clip,.262,-.537,.021,.025,.023,.009)
 }
 pad(black,.33,.269,-.461,.219,.044,.167,.021)
 pad(dial,.33,.263,-.46,.212,.042,.161,.020)
 pad(gasket,.33,.242,-.447,.178,.009,.094,.004)
 for(let i of [-1,1]){
   const x=.33+i*.060
   pad(trim,x,.239,-.441,.054,.01,.069,.004)
   for(let j=-8;j<=8;j++)pad(steel,x,.2337,-.442+j*.0034,.044,.001,.001,.0004)
   pad(dial,.33+i*.014,.238,-.466,.025,.012,.04,.003)
   for(let j=0;j<3;j++)pad(black,x,.243,-.503-.004*j,.036,.004,.002,.00095)
 }
 pad(black,.33,.237,-.426,.051,.01,.033,.004)
 for(let i=-4;i<=4;i++)pad(trim,.33+i*.0045,.231,-.426,.0015,.002,.024,.00074)
 // Defroster outlet, dash speaker and continuous front lip.
 for(const x of [-.35,.786]){
   pad(black,x,-.322,-1.075,.296,.008,.048,.0035)
   for(let j=-2;j<=2;j++)pad(trim,x,-.318,-1.075+j*.008,.284,.002,.002,.00085)
   for(let j=-5;j<=5;j++)pad(black,x+j*.025,-.317,-1.075,.002,.002,.039,.00085)
 }
 pad(black,.34,-.304,-.708,1.89,.013,.009,.0042)
 pad(trim,.34,-.305,-.704,1.89,.009,.006,.00296)
 for(const x of [-.397,.286,.562,.977]){
    pad(black,x,-.287,-.646,.157,.009,.034,.004)
    for(let j=-2;j<=2;j++)pad(trim,x,-.2824,-.646+j*.0053,.14,.0016,.0018,.00072)
 }
 // A shallow smoked lens over each screen and satin bezels clear of the UI.
 for(const [x,y,z,w,h] of [[0,-.254,-.705,.474,.158],[.428,-.23,-.716,.276,.122]]){
   for(const side of [-1,1]){
     pad(trim,x+side*(w*.5+.002),y,z-.0005,.004,h+.004,.005,.0019)
     pad(trim,x,y+side*(h*.5+.002),z-.0005,w,.004,.005,.0019)
   }
 }
 const lit=paint(7,0xf6d4b7)
 for(let i=0;i<3;i++){
   const a=i*2*Math.PI/3+Math.PI/2,b=a+2*Math.PI/3
   pad(lit,.428+.004*Math.cos((a+b)/2),-.317+.004*Math.sin((a+b)/2),-.6069,.014,.00115,.001,.0004,(a+b)/2+Math.PI/2)
 }
 const charcoal=paint(6,0x16191e),shade=paint(6,0x080a0d),
   bright=paint(6,0x646a71),pewter=paint(6,0x393f47)
 // Vents sit under the meter, entirely behind the switch bank.
 for(const x of [-.397,.286,.562,.977]){
   pad(shade,x,-.2829,-.646,.151,.004,.031,.0018)
   for(let i=-2;i<=2;i++){
     const z=-.646+i*.0056
     pad(pewter,x,-.2811,z,.143,.003,.0024,.0011)
     pad(bright,x,-.2798,z-.0006,.141,.0008,.0009,.00036)
   }
   pad(charcoal,x,-.279,-.645,.027,.006,.018,.0028)
   pad(bright,x,-.27595,-.639,.022,.001,.002,.00044)
   for(let j=-3;j<=3;j++)pad(pewter,x+.0027*j,-.2758,-.646,.001,.001,.009,.00045)
 }
 // A lip and two stepped side mouldings flank the fare display.
 pad(charcoal,.428,-.161,-.725,.294,.012,.035,.0055)
 pad(pewter,.428,-.1577,-.707,.285,.002,.002,.00096)
 for(const s of [-1,1]){
   const x=.428+s*.147
   pad(charcoal,x,-.232,-.725,.011,.144,.036,.005)
   pad(pewter,x,-.231,-.707,.004,.133,.002,.00096)
 }
 for(const g of cubes)g.dispose()
 const mats=keep(new T.ShaderMaterial({
   side:T.DoubleSide,uniforms:{day113:daylight},
   vertexShader:`attribute vec4 style113; varying vec4 ink; varying vec3 cabP,cabN;
   void main(){
     ink=style113;cabP=position;cabN=normal;
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
   fragmentShader:`uniform float day113; varying vec4 ink; varying vec3 cabP,cabN;
  float speck(vec2 st){
    vec3 p=fract(vec3(st.xyx)*.1031); p+=dot(p,p.yzx+33.33);
    return fract((p.x+p.y)*p.z);
  }
  float edgeLine(float d,float w){return 1.-smoothstep(w,w+max(.00013,fwidth(d)*.72),abs(d));}
  vec3 cabPaint(vec3 base,float style){
    vec3 p=cabP,n=normalize(cabN);
    float grain=(speck(floor(gl_FragCoord.xy))-.5)+.6*(speck(floor(gl_FragCoord.xy*.55))-.5);
    float sunlit=clamp(dot(n,normalize(vec3(.52,.92,-.19))),0.,1.);
    float spec=pow(abs(dot(n,normalize(vec3(.2,.87,.43)))),10.);
    grain*=.34;
    vec3 col=base*(.68+.34*sunlit+.32*max(n.y,0.))+.07*spec+grain*.026;
    if(style>.5&&style<1.5){
    if(p.y>.25){
      float light=smoothstep(.428,.581,-p.z);
      col=vec3(.064,.071,.084)+vec3(.073,.081,.095)*light+.026*grain;
    }else if(p.y<-.13&&p.x<.27&&p.z<-.72){
      float l=clamp((-p.z-.735)*3.,0.,1.);
      col=vec3(.077,.083,.094)+vec3(.096,.103,.113)*l+.034*grain+.035*spec;
      col*=.56+.44*smoothstep(-.2,-.142,p.y);
      float s=p.z+.777;
      col-=.047*edgeLine(s,.0012);
      col+=.098*edgeLine(s-.005,.00046)*step(.25,fract(p.x/.0055));
      col+=.027*edgeLine(s+.002,.0006);
    }
    }else if(style>1.5&&style<2.5){
     if(p.z<-.715&&p.y<-.29){
       float light=smoothstep(.71,1.21,-p.z);
       col=vec3(.11,.12,.136)+vec3(.112,.12,.14)*light+.042*grain;
       float nearMeter=max(max(abs(p.x-.428)-.143,abs(p.z+.781)-.043),0.);
       float nearPanel=max(max(abs(p.x)-.234,abs(p.z+.88)-.14),0.);
       col*=1.-.56*exp(-min(nearMeter,nearPanel)*16.);
       float s=p.z+.802;
       col-=.063*edgeLine(s,.0017);
       col+=.065*edgeLine(s+.0024,.00062);
       col+=.15*edgeLine(s-.006,.0008)*step(.3,fract(p.x/.0065));
     }
    }else if(style>3.5&&style<4.5){
      col=base*(.67+.18*sunlit+.10*n.z)+vec3(.18,.2,.23)*spec+.014*grain;
    }else if(style>4.5&&style<5.5){
      col=base*.645+.055*grain+.055*sunlit;
    }else if(style>5.5){
      col=base;
    }
    return pow(clamp(col,vec3(.015),vec3(.98)),vec3(2.2))*mix(.25,1.,max(day113,step(6.5,style)));
  }
  void main(){
    gl_FragColor=vec4(cabPaint(ink.rgb/255.,ink.a),1.);
    #include <colorspace_fragment>
  }`
 }))
 for(const [b,group,name]of [[fixed,cabin,'trim'],[rotating,wheel,'spokes']]){
   if(!b.idx.length)continue
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(b.pos,3))
   g.setAttribute('normal',new T.Float32BufferAttribute(b.norm,3))
   g.setAttribute('style113',new T.Uint8BufferAttribute(b.inks,4))
   g.setIndex(b.idx);mesh(group,g,mats,name)
   b.pos=b.norm=b.inks=b.idx=null
 }
 // Contoured grip, thumb rests, rolled edges and twin saddle stitches.
 {
   const pos=[],ind=[],coords=[],steps=low?104:200,cuts=low?14:24
   const gauss=x=>Math.exp(-x*x),{sin,cos,PI}=Math
   for(let i=0;i<=steps;i++){
     const t=(2*i/steps-1)*PI,a=Math.abs(t)
     const rest=gauss((a-1.06)/.155),grip=gauss((a-1.25)/.55)
     for(let j=0;j<=cuts;j++){
       const b=(2*j/cuts-1)*PI,l=sin(b),f=cos(b)
       const roll=1-.046*gauss((a-.72)/.016)-.04*gauss((a-2.14)/.016)
       const size=(.0181+.0026*grip)*roll
       const inner=(1-l)*.5
       const r=.176+size*l-.011*rest*inner*inner
       const z=f*(size+.0028*rest)+.0028*rest
       pos.push(sin(t)*r,cos(t)*r,z);coords.push(t,b)
       const k=i*(cuts+1)+j
       if(i<steps&&j<cuts)ind.push(k,k+cuts+1,k+1,k+1,k+cuts+1,k+cuts+2)
     }
   }
   const g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
   g.setAttribute('uv',new T.Float32BufferAttribute(coords,2))
   g.setIndex(ind);g.computeVertexNormals()
   const leather=new T.ShaderMaterial({
     uniforms:{day113:daylight},defines:{CAB_LOW:low?1:0},
     vertexShader:`varying vec2 p;
       varying vec3 n,v;
       void main(){p=uv;n=normalMatrix*normal;
         vec4 q=modelViewMatrix*vec4(position,1.);v=-q.xyz;gl_Position=projectionMatrix*q;}`,
     fragmentShader:`uniform float day113;varying vec2 p;varying vec3 n,v;
       float ink(float d,float w,float aa){return 1.-smoothstep(w-aa,w+aa,abs(d));}
       float rnd(vec2 s){vec3 q=fract(s.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
       float grain(vec2 s){
        vec2 i=floor(s),u=fract(s);u=u*u*(3.-2.*u);
        return mix(mix(rnd(i),rnd(i+vec2(1.,0.)),u.x),mix(rnd(i+vec2(0.,1.)),rnd(i+1.),u.x),u.y)-.5;
       }
       void main(){
         vec2 mm=p*vec2(176.,18.3);float a=abs(p.x);
         float aa=clamp(.65*length(fwidth(mm)),.18,.78);
         vec3 N=normalize(n),V=normalize(v);
         float leather=grain(mm*.88);
         #if CAB_LOW==0
         leather+=.48*grain(mm*2.2)+.31*grain(mm*.39);
         #endif
         float top=max(0.,N.y),warm=pow(max(0.,dot(N,normalize(vec3(.12,.92,.38)))),9.);
         float light=pow(max(0.,dot(N,normalize(vec3(.54,.62,.57)))),16.);
         float edge=pow(1.-clamp(dot(N,V),0.,1.),3.);
         vec3 col=vec3(.101,.112,.124)+top*.083+edge*.061+leather*.056;
         col+=vec3(.15,.136,.117)*warm*(1.+.58*leather)+vec3(.048,.058,.069)*light;
         float join=min(a-.72,2.14-a)*176.;
         vec2 h=mm/vec2(3.75,3.2);h.x+=.5*mod(floor(h.y),2.);
         h=(fract(h)-.5)*vec2(3.75,3.2);
         float perforated=smoothstep(1.5,3.,join)*smoothstep(-13.,-10.,mm.y);
         col+=perforated*(.028+.079*ink(length(h+vec2(0.,-.3)),.88,aa));
         col*=1.-.81*perforated*ink(length(h),.73,aa);
         col*=1.-.77*ink(join,.85,aa);
         col+=.074*ink(abs(join)-1.6,.42,aa);
         // Paired, slightly angled saddle stitches on either side of a rolled seam.
         float seam=mm.y+6.8;
         float u=mod(mm.x+step(0.,seam)*.63,5.55)-2.775;
         col*=1.-.72*ink(seam,.72,aa);
         col+=.052*ink(abs(seam)-1.,.38,aa);
         float d=length(vec2(max(0.,abs(u)-1.55),abs(seam)-2.15+.135*u));
         col*=1.-.68*ink(d,.93,aa);
         col=mix(col,vec3(.72,.54,.34)*(.8+.21*top+.14*cos(u*8.)),ink(d,.465,aa));
         float mark=abs(mm.x)-6.1;
         col=mix(col,vec3(.83,.54,.115)*(.8+.22*top+.21*warm+leather*.09),ink(mm.x,6.1,aa));
         col*=1.-.69*ink(mark,.62,aa);
         col+=vec3(.43,.31,.14)*ink(mark-1.45,.49,aa);
         gl_FragColor=vec4(pow(max(col,vec3(.01)),vec3(2.2))*mix(.32,1.,day113),1.);
         #include <colorspace_fragment>
       }`
   })
   mesh(wheel,g,leather,'grip')
 }
 // Both original CanvasTextures keep updating in cab37. Only relocate the
 // centre strip UVs under the rim. The two analog dials stay at 1:1 scale.
 function attachPanels(){
   for(const o of cabin.children){
     const m=o.material,tex=m?.map,img=tex?.image
     if(!o.isMesh||!tex?.isCanvasTexture||panels.has(o))continue
     const gauges=img.width===960&&img.height===320&&Math.abs(o.position.z+.705)<.001
     const meter=img.width===600&&img.height===266&&Math.abs(o.position.z+.716)<.001
     if(!gauges&&!meter)continue
     const skin=keep(m.clone())
     skin.customProgramCacheKey=()=>gauges?'cab113-gauges':'cab113-meter'
     skin.onBeforeCompile=s=>{
       s.uniforms.day113=daylight
       const readout=gauges?`
         vec2 panel113=vMapUv;
         if(abs(vMapUv.x-.5)<.116){
           float y=(1.-vMapUv.y)*320.;
           vec2 src113=vec2((vMapUv.x-.5)*960.,y-180.)/.825+vec2(480.,76.);
           panel113=abs(src113.x-480.)<111.&&src113.y>=5.&&src113.y<158.?
              vec2(src113.x/960.,1.-src113.y/320.):vec2(.5,.25);
         }`:'vec2 panel113=vMapUv;'
       s.fragmentShader='uniform float day113;\n'+s.fragmentShader.replace('#include <map_fragment>',readout+'\n'+
         T.ShaderChunk.map_fragment.replace(/vMapUv/g,'panel113')+`
         float light=.04*smoothstep(.22,.97,vMapUv.y)+.038*smoothstep(.60,.63,vMapUv.y-.27*vMapUv.x);
         diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.69,.81,.92),light*day113);
       `)
     }
     o.material=skin;panels.add(o);stats.panels++
     restore.push(()=>{if(o.material===skin)o.material=m})
   }
 }
 function update(day){
   if(stats.panels<2)attachPanels()
   if(Number.isFinite(day))daylight.value=Math.max(0,Math.min(day,1))
 }
 function dispose(){
   for(let j=restore.length-1;j>=0;j--)restore[j]()
   for(const o of owned)o.dispose()
   restore.length=0;owned.clear();panels.clear()
   if(cabin.userData.cab113===api)delete cabin.userData.cab113
 }
 const api={update,dispose,stats}
 cabin.userData.cab113=api
 update(1)
 return api
}

;
// Suwon Station. Render-only fittings in the local frames of the existing
// OSM-derived stand and two shopfronts (© OpenStreetMap contributors, ODbL).
// All artwork is procedural. No new traffic, terrain, NPC or collision objects.
// Run update after verge32.draw() and before the first view (including mirrors).
'use strict'
window.Station113=function Station113({T,scene,renderer,low=false}){
 const stats={active:false,hardware:false,shops:false,curb:false,remaps:0,railTriangles:0,draws:0,triangles:0}
 const stationName='수원역 택시승강장'
 const stationPoint=[-1429.30088323,1235.63603679],arc=low?8:16
 const cache=new Set(),own=o=>(cache.add(o),o)
 let stand,kit,shops,verge,parcel,owner,dead=false,version=-1,slot=-1,saved
 const local=new T.Matrix4(),row=new T.Matrix4(),a=new T.Vector3(),b=new T.Vector3()
 const street=[1.763329645,-86.190344,1.768318,34.71001856]
 function unmask(){
   // Another stream pass can have reused this very same slot for a different
   // object. Only revert a write to the exact, unmodified buffer we masked.
   if(slot>=0&&verge?.instanceMatrix.version===version&&slot<verge.count){
     verge.getMatrixAt(slot,row)
     if(row.elements[13]===-2000){
       verge.setMatrixAt(slot,saved);verge.instanceMatrix.needsUpdate=true
     }
   }
   stats.curb=false;verge=null;slot=-1;version=-1;saved=null
 }
 function syncCurb(){
   if(verge?.parent===scene&&verge.instanceMatrix.version===version)return
   if(verge)unmask()
   verge=scene.children.find(o=>o.name==='District furniture 0'&&o.isInstancedMesh)
   if(!verge)return
   version=verge.instanceMatrix.version
   local.copy(stand.matrixWorld).invert().multiply(verge.matrixWorld)
   const data=verge.instanceMatrix.array
   for(let j=0;j<verge.count;j++){
     if(Math.abs(data[j*16+5]-.169)>.0001||Math.abs(data[j*16+13]+.026)>.0001)continue
     verge.getMatrixAt(j,row)
     a.set(-.5,0,0).applyMatrix4(row).applyMatrix4(local)
     b.set(.5,0,0).applyMatrix4(row).applyMatrix4(local)
     if(Math.abs(a.x-street[0])>.02||Math.abs(b.x-street[2])>.02||
        Math.abs(a.z+street[1])>.03||Math.abs(b.z+street[3])>.03)continue
     saved=row.clone();slot=j;row.elements[13]=-2000
     verge.setMatrixAt(j,row);verge.instanceMatrix.needsUpdate=true
     version=verge.instanceMatrix.version;stats.curb=true;stats.remaps++
     break
   }
 }
 function makeKit(){
 const root=new T.Group(),originals=[],swaps=[],batches=new Map()
 root.name='Station113 · fittings'
 stand.updateWorldMatrix(true,false)
 stand.matrixWorld.decompose(root.position,root.quaternion,root.scale)
 const obj=new T.Object3D()
 const iron=0x3c4952,navy=0x263d49,coal=0x202933,black=0x101820,steel=0xa9b6bd,alloy=0x76858c,chrome=0xd2d9da,amber=0xf7ad21
 const coat=own(new T.MeshStandardMaterial({roughness:.43,metalness:.23}))
 const satin=own(new T.MeshStandardMaterial({roughness:.31,metalness:.44}))
 const tape=own(new T.MeshStandardMaterial({roughness:.36,metalness:.03,emissive:0x753900,emissiveIntensity:.38}))
 const stone=own(new T.MeshStandardMaterial({roughness:.86}))
 // Soft sky and pavement bands on the rolled metal, in world space.
 satin.customProgramCacheKey=()=> 'station-satin-v1'
 satin.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 Rstation=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
    float stationF=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);
    vec3 stationReflection=mix(vec3(.14,.117,.094),vec3(.34,.49,.62),smoothstep(-.12,.37,Rstation.y));
    stationReflection*=1.-.77*exp(-abs(Rstation.y+.02)*8.);
    outgoingLight+=(.22+.5*stationF)*stationReflection*(diffuseColor.rgb+.068);
    #include <opaque_fragment>`)}
 const boxGeo=own(new T.BoxGeometry()),cyl=own(new T.CylinderGeometry(1,1,1,arc)),hex=own(new T.CylinderGeometry(1,1,1,6)),cone=own(new T.CylinderGeometry(.72,1,1,arc))
 const put=(geo,mat,col,r,d,y,w,h,l,rx=0,rz=0,ry=0)=>{
   const key=geo.id+'-'+mat.id
   if(!batches.has(key))batches.set(key,{geo,mat,list:[]})
   obj.position.set(r,y,-d);obj.rotation.set(rx,ry,rz);obj.scale.set(w,h,l);obj.updateMatrix()
   batches.get(key).list.push([obj.matrix.clone(),col])
 }
 const box=(r,d,y,w,l,h,c,m=coat,ry=0)=>put(boxGeo,m,c,r,d,y,w,h,l,0,0,ry)
 const ring=(r,d,y,rad,h,c,m=satin,g=cyl)=>put(g,m,c,r,d,y,rad,h,rad)
 const run=(r,d,y,rad,len,c,m=satin)=>put(cyl,m,c,r,d,y,rad,len,rad,Math.PI/2)
 const bolt=(r,d,y,rad=.014,axis=0)=>{
   if(low)return
   const angle=axis===1?Math.PI/2:0,side=axis===2?Math.PI/2:0
   for(const [g,k,h,c]of [[cyl,1.34,.3,iron],[hex,1,1,chrome]]){
     const a=h*rad*.5
     put(g,satin,c,r-(axis===2?a:0),d-(axis===1?a:0),y+(!axis?a:0),rad*k,h*rad,rad*k,angle,side)
   }
 }
 // Use a layer mask so the existing fixed108 bounds pass still sees the
 // original meshes if the player starts here. Preserve all camera layers.
 const hide=m=>originals.push([m,m.layers.mask])
 // Keep both faces, the original illuminated panel, the aperture and triggers.
 for(const m of stand.children){
   if(!m.isMesh||m.geometry.type!=='BoxGeometry')continue
   const {x:r,y,z}=m.position
   if(Math.abs(r-2.64)<.001&&Math.abs(z+5.86)<.001&&y<=2.08)hide(m)
   if(Math.abs(r-2.12)<.001&&y<1.2)hide(m)
 }
 {
   const r=2.64,d=5.86
   box(r,d,.129,.49,.44,.126,0x676d6c,stone)
   box(r,d,.197,.474,.424,.019,black)
   box(r,d,.219,.454,.406,.027,alloy,satin)
   for(const i of [-1,1])for(const j of [-1,1])bolt(r+i*.182,d+j*.164,.232,.022)
   ring(r,d,.25,.167,.042,iron);ring(r,d,.33,.151,.123,navy,coat,cone)
   ring(r,d,1.249,.094,1.838,navy)
   for(const [y,a,h,c]of [[.39,.112,.036,steel],[.419,.099,.019,black],[.446,.101,.022,alloy],[1.93,.1,.016,steel],[2.126,.12,.038,black],[2.146,.145,.019,alloy]])ring(r,d,y,a,h,c)
   for(const y of [1.976,2.062])ring(r,d,y,.0958,.042,amber,tape)
   // Sealed flush service hatch, channels covering the lamp wiring.
   box(r,d-.092,.797,.116,.02,.336,black)
   box(r,d-.104,.797,.1,.007,.321,iron,satin)
   for(const h of [.661,.931])bolt(r,d-.108,h,.009,1)
   for(let i=0;i<4;i++)box(r,d-.109,.713+i*.018,.068,.003,.006,black)
   for(const i of [-1,1]){
     box(r+i*.406,d,2.687,.031,.188,1.104,steel,satin)
     box(r+i*.394,d-.095,2.687,.009,.006,1.078,black)
     box(r,d+i*.094,2.128,.848,.017,.023,alloy,satin)
     for(const h of [2.175,2.68,3.177])bolt(r+i*.407,d-.095,h,.0078,1)
     for(const h of [2.275,3.128])bolt(r-.422,d+i*.056,h,.012,2)
   }
   box(r-.425,d,2.676,.008,.032,1.072,iron)
   box(r,d,3.271,.903,.226,.021,coal)
   box(r,d,3.287,.884,.204,.011,steel,satin)
 }
 // Both runs contain the same eight-panel spacing and the original open gap.
 for(const a of [-11,7.25]){
   const r=2.12
   for(let i=0;i<=4;i++){
     const d=a+i*1.8
     ring(r,d,.123,.083,.101,navy,coat)
     ring(r,d,.189,.077,.058,iron,satin,cone)
     ring(r,d,.667,.041,1.018,iron)
     ring(r,d,1.034,.043,.073,amber,tape)
     ring(r,d,1.155,.053,.053,steel)
     ring(r,d,1.188,.049,.021,coal)
     for(const y of [.36,.945,1.13]){
       run(r,d,y,.036,.159,y===1.13?alloy:iron)
       bolt(r-.041,d,y,.011,2)
     }
     if(i===4)continue
     for(const y of [.36,.945,1.13])run(r,d+.9,y,y===1.13?.029:.022,1.748,y===1.13?steel:iron)
     for(let j=1;j<8;j++)ring(r,d+.225*j,.65,.014,.583,iron,coat)
   }
 }
 // The long separator was drawn with just two elevation samples. Rebuild
 // the full rail, including all 38 posts and two reflective bands on each.
 const oldRail=stand.children.find(c=>c.name.startsWith('승강장 ·'))?.children.find(m=>m.material?.vertexColors&&!m.material.map&&m.material.isMeshStandardMaterial)
 if(oldRail&&!oldRail.geometry.index){
   const original=oldRail.geometry,p=original.attributes.position,indices=[]
   let removed=0
   for(let i=0;i<p.count;i+=3){
     let match=true
     for(let k=i;k<i+3;k++){
       if(Math.abs(p.getX(k)+1.6)>.0551||p.getZ(k)>70.056||p.getZ(k)<-15.656||p.getY(k)>.923){match=false;break}
     }
     if(match)removed++;else indices.push(i,i+1,i+2)
   }
   if(removed===2772){
     stats.railTriangles=removed
     const copy=own(original.clone());copy.setIndex(indices)
     swaps.push([oldRail,original,copy])
     const n=37,L=85.6/n,r=-1.6
     for(let j=0;j<=n;j++){
       const d=-70+L*j
       if(j<n)for(const h of [.2275,.5275,.8215])run(r,d+L/2,h,.034,L-.079,0x3f474a)

       ring(r,d,.069,.093,.074,coal)
       ring(r,d,.124,.085,.054,iron,satin,cone)
       ring(r,d,.509,.054,.799,0x313638)
       for(const h of [.595,.765])ring(r,d,h,.056,.075,amber,tape)
       ring(r,d,.905,.058,.042,iron)
       ring(r,d,.931,.055,.016,chrome,satin,cone)
       for(const h of [.2275,.5275,.8215]){
          if(low||d< -23)continue
          run(r,d,h,.041,.176,iron)
          bolt(r+.048,d-.047,h,.013,1)
          for(const side of [-1,1])run(r,d+side*.084,h,.042,.013,alloy)
       }
     }
   }
 }
 // Canopy trim sits within the existing shoe and post centres. The lamps
 // keep their original aperture; thin diffusers and drip channels flank it.
 for(let i=0;i<=10;i++){
   const r=4.19,d=-13.45+4.28*i
   ring(r,d,.115,.156,.082,iron)
   ring(r,d,.555,.145,.05,steel)
   ring(r,d,.614,.127,.069,alloy,satin,cone)
   for(const h of [.673,2.584,3.025])ring(r,d,h,.098,.031,steel)
   for(const h of [.328,2.588])bolt(r-(h<1?.139:.095),d,h,.015,2)
   box(2.467,d,3.293,.149,.087,.155,alloy,satin)
   bolt(2.39,d,3.29,.019,2)
   if(i===10)continue
   run(2.431,d+2.14,3.222,.023,4.276,iron)
   run(2.409,d+2.14,3.342,.014,4.276,chrome)
   for(const j of [-1,1])box(3.94+j*.055,d+2.14,3.055,.031,3.88,.068,iron)
   if(i%3===0){
     for(const j of [-1,1]){
       box(4.032,d+2.17+j*.85,1.74,.051,.047,1.495,steel,satin)
       box(4.033,d+2.17,1.74+j*.725,.048,1.72,.041,alloy,satin)
       box(3.847,d+2.15+j*.81,.245,.27,.078,.34,iron)
     }
     for(let j=0;j<6;j++)box(3.65+.08*j,d+2.15,.528,.073,2.176,.019,j%2?0x9a653c:0xac7548)
   }
 }
 // Match the original curb endpoints, but follow terrain in metre-sized
 // courses instead of interpolating a single 121 m slab across the driveway.
     const n=Math.ceil((street[3]-street[1])/.914),l=(street[3]-street[1])/n
     for(let j=0;j<n;j++){
       const r=street[0]+(street[2]-street[0])*(j+.5)/n,d=street[1]+(j+.5)*l
       box(r,d,-.026,.153,l-.005,.169,[0xafa99f,0xb5b0a5,0xada89f,0xbcb3a3,0xb3ac9e][j%5],stone)
       box(r,d,.046,.142,l,.014,0x595958,stone)
       if(d>-23&&d<30)box((r+.077+2)/2,d,.023,2-r-.077,l-.004,.085,0x918e85,stone)
     }
 for(const {geo,mat,list}of batches.values()){
   const mesh=own(new T.InstancedMesh(geo,mat,list.length))
   for(let i=0;i<list.length;i++){
     mesh.setMatrixAt(i,list[i][0]);mesh.setColorAt(i,new T.Color(list[i][1]))
   }
   mesh.receiveShadow=true;mesh.castShadow=!low&&mat!==stone
   root.add(mesh)
 }
 let enabled=false
 root.visible=false;scene.add(root)
 return {root,show(on){
   if(enabled===on)return
   for(const [m,mask] of originals)m.layers.mask=on?0:mask
   for(const [m,original,copy] of swaps)m.geometry=on?copy:original
   root.visible=enabled=stats.hardware=on
 }}
 }
 // A single padded sRGB atlas for windows and generic tenant boards.
 // Build static triangles once. No per-frame canvas or box mesh churn.
 function makeShops(host){
 const root=new T.Group(),model=new T.Group()
 root.name='Station113 · street shops'
 const std=color=>({color:new T.Color(color)})
 const metal=std(0x202f38),steel=std(0x626768),ledge=std(0xb2afa7),coal=std(0x262729)
 const seed={n:56788},rand=()=>((seed.n=Math.imul(1664525,seed.n)+1013904223|0)>>>0)/4294967296
 const boxG=new T.BoxGeometry(),flat=new T.PlaneGeometry(),light={color:new T.Color(0xffd79b).multiplyScalar(3.7)}
 const hang=(p,g,m,x,y,z,w,h,d,cast=false)=>{
  const o=new T.Object3D();o.geometry=g;o.material=m;o.position.set(x,y,z);o.scale.set(w,h,d);o.castShadow=cast;o.receiveShadow=true;p.add(o);return o
 }
 const box=(p,m,...props)=>hang(p,boxG,m,...props)

 const canvas=document.createElement('canvas')
 const sz=low?1024:2048,ratio=sz/2048
 canvas.width=canvas.height=sz
 const atlas=canvas.getContext('2d')
 atlas.scale(ratio,ratio)
 let shelf=0,signSlot=0
 function art(w,h,fn){
   let x=1640,y=1096
   if(w===512){x=shelf%4*512;y=Math.floor(shelf++/4)*512}
   else if(w===768){x=signSlot%2*800;y=1024+Math.floor(signSlot++/2)*192}
   const c=document.createElement('canvas')
   c.width=w;c.height=h;fn(c.getContext('2d'),w,h)
   // Replicate the border to hold its colour through trilinear mipmaps.
   const v=w-12,t=h-12
   for(const i of [-1,0,1])for(const j of [-1,0,1]){
      const sx=i===1?w-1:0,sy=j===1?h-1:0
      atlas.drawImage(c,sx,sy,i?1:w,j?1:h,x+(i<0?0:i===1?w-6:6),y+(j<0?0:j===1?h-6:6),i?6:v,j?6:t)
   }
   c.width=c.height=1
   return {rect:[(x+6)/2048,1-(y+h-6)/2048,v/2048,t/2048]}
 }
 const board=(text,bg,fg,w)=>art(768,160,(g,W,H)=>{
   g.fillStyle=bg;g.fillRect(0,0,W,H);g.textAlign="center";g.textBaseline="middle"
   g.font='bold '+(text.length<6?102:80)+'px Malgun Gothic';g.fillStyle=fg;g.shadowColor=fg;g.shadowBlur=5
   g.fillText(text,W/2,75,W*.87)
 },true)
 const windowMats=Array.from({length:7},(_,i)=>art(512,512,(c,w,h)=>{
   const gr=c.createLinearGradient(0,0,0,h)
   gr.addColorStop(0,'#141b24');gr.addColorStop(.25,i%2?'#424441':'#333431');gr.addColorStop(.6,'#394041');gr.addColorStop(1,'#222a2b')
   c.fillStyle=gr;c.fillRect(0,0,w,h)
   for(let j=0;j<3;j++){c.fillStyle='#20272a';c.fillRect(10+175*j,100,148,272)}
   for(let j=0;j<4;j++){
    for(let k=0;k<18;k++){
     const H=20+rand()*40;c.fillStyle=['#272727','#676764','#b49a80','#855644','#b39a67','#9d907b'][Math.floor(rand()*6)]
     c.fillRect(11+27*k,179+j*64-H,12+rand()*12,H)
    }
    c.fillStyle='#333434';c.fillRect(0,178+j*64,w,10)
    c.fillStyle='#c4a574';c.fillRect(0,187+j*64,w,2)
   }
   for(let k=0;k<5;k++){c.strokeStyle='#191f22';c.lineWidth=3;c.beginPath();c.moveTo(50+k*101,0);c.lineTo(150+k*55,111);c.stroke()}
   c.shadowColor='#ffb054';c.shadowBlur=20;c.fillStyle='#fff9e7';c.fillRect(0,47,w,7)
   for(let j=0;j<5;j++){c.beginPath();c.arc(49+102*j,98,7,0,Math.PI*2);c.fill()}
   c.shadowBlur=0;c.fillStyle='#131d23';c.fillRect(0,422,w,90)
   for(let j=0;j<24;j++){c.fillStyle='rgba(166,191,191,.13)';c.fillRect(rand()*w,0,3+rand()*34,h)}
   c.fillStyle='rgba(116,165,178,.15)';c.fillRect(0,112,w,185)
   if(i%2){c.fillStyle='#9c6451';c.fillRect(21,191,101,133);c.fillStyle='#f2e1be';c.fillRect(30,208,83,7);c.fillRect(30,266,83,7)}
 },true))
 function frame(a,b){
  let p=new T.Group();model.add(p);p.position.set(a[0],0,a[1]);p.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);p.len=Math.hypot(b[0]-a[0],b[1]-a[1]);return p
 }
 const shirts=[std(0x225147),std(0xba6036),std(0x324755),std(0xf0e5cd)]
 function shop(p,x0,w,text,col,fg,accent=0){
  const x=x0+w/2
  box(p,metal,x,1.913,.11,w-.025,4.008,.36)
  const q=Math.round(w/1.44)
  for(let j=0;j<q;j++){
    const sw=w/q,l=x0+sw*(j+.5)
    hang(p,flat,windowMats[Math.floor(rand()*7)],l,1.55,.31,sw-.067,2.86,1)
    box(p,coal,l-sw*.5,1.58,.32,.077,3.1,.14)
    box(p,steel,l,2.54,.326,sw,.065,.068)
    box(p,metal,l,1.08,.336,sw,.054,.063)
    if(j===1||j===2)box(p,steel,l+(j===1?1:-1)*sw*.4,1.22,.38,.032,.64,.045)
  }
  box(p,metal,x,3.546,.32,w-.032,.97,.24)
  hang(p,flat,board(text,col,fg,w),x,3.546,.46,w-.093,.84,1)
  box(p,steel,x,3.999,.4,w,.086,.38)
  box(p,shirts[accent],x,2.956,.632,w-.18,.074,.83,true).rotation.x=.225
  box(p,shirts[accent],x,2.799,1.025,w-.162,.19,.045)
  box(p,light,x,2.81,.592,w-.35,.035,.035)
  for(let i=0;i<q;i++)box(p,metal,x0+(i+.5)*w/q,2.935,.67,.041,.045,.78).rotation.x=.215
  for(const xx of [x0+.073,x0+w-.073])box(p,steel,xx,1.58,.34,.13,3.14,.19)
 }
 const A=frame([-1355.211,1266.747],[-1363.664,1284.549])
 const B=frame([-1363.664,1284.549],[-1363.853,1293.007])
 const C=frame([-1352.621,1264.859],[-1355.211,1266.747])
 const F=frame([-1342,1258.437],[-1350.519,1263.266])
 shop(A,.23,7.4,'C O F F E E','#193330','#fff0cc',0)
 shop(A,7.72,5.6,'약    국','#faf7ee','#10633b',3)
 shop(A,13.41,A.len-13.59,'안    경','#1d293b','#f7f6f2',2)
 shop(B,.08,B.len-.16,'B A K E R Y','#954535','#fff1d0',1)
 shop(C,.06,C.len-.12,'CAFE','#193330','#fff0cc',0)
 shop(F,.12,F.len-.24,'서    점','#30353d','#fff1d0',2)
 for(const p of [A,B,C,F]){
   const w=p.len
   box(p,metal,w*.5,4.078,.22,w,.15,.6,true)
   box(p,ledge,w*.5,4.222,.18,w,.12,.51)
   if(p===F)continue
   box(p,steel,w*.5,14.46,.19,w,.165,.467)
   box(p,metal,w*.5,14.71,.09,w,.105,.36)
   for(const y of [7.77,11.27]){box(p,ledge,w*.5,y,.133,w,.095,.255);box(p,metal,w*.5,y-.078,.135,w,.055,.19)}
   const N=Math.round(w/2.59)
   for(let i=0;i<=N;i++){
    const xx=i*w/N
    box(p,steel,xx,9.39,.139,.092,10.07,.175)
    box(p,ledge,xx,9.39,.236,.061,10.08,.086)
   }
   if(p!==A)continue
   for(let i=0;i<16;i++){
     box(p,metal,.998+1.17*i,5.86,.176,.074,3.03,.16)
     box(p,metal,.998+1.17*i,6.51,.186,1.17,.08,.12)
     if(rand()>.5)box(p,light,.998+1.17*i,6.89,.19,.79,.031,.024)
   }
   for(let i=0;i<4;i++){
     const x=1+i*4.7
     box(p,metal,x+1.75,4.83,.32,3.58,.53,.19)
     hang(p,flat,board(['스튜디오','헤어살롱','의 원','내 과'][i],['#f2f2ed','#313331','#f9f9fc','#134469'][i],['#294a56','#efdfb3','#123d69','#dbf2f4'][i]),x+1.75,4.84,.421,3.54,.49,1)
   }
   const sign=art(174,640,(c,w,h)=>{c.fillStyle='#ffefd5';c.fillRect(0,0,w,h);c.fillStyle='#258464';c.font='bold 130px Malgun Gothic';c.fillText('약',22,326);c.fillText('국',22,508);c.fillStyle='#198458';c.fillRect(30,77,114,38);c.fillRect(68,39,38,114)},true)
   box(p,metal,12.87,6.04,.58,.86,3.13,.45)
   hang(p,flat,sign,12.87,6.04,.82,.77,2.97,1)
 }
 // Irregular crown volumes, short branchlets and backlit leaf sprays.
 const leafG=new T.BufferGeometry(),coords=[],colors=[],bark=std(0x4e4032),cyl=new T.CylinderGeometry(.63,1,1,7),V=T.Vector3
 function branch(p,a,b,r){
  const v=b.clone().sub(a),t=a.clone().lerp(b,.5)
  const o=hang(p,cyl,bark,t.x,t.y,t.z,r,v.length(),r,true)
  o.quaternion.setFromUnitVectors(new V(0,1,0),v.normalize())
 }
 function tree(parent,X,Z,height,seed){
  const group=new T.Group();group.green=true;group.position.set(X,0,Z);parent.add(group)
  const scl=height/7,b=new V(.06*scl,2.9*scl,0)
  
  branch(group,new V(0,.11,0),b,.167*scl)
  box(group,steel,0,.238,0,1.3,.41,1.16)
  box(group,coal,0,.456,0,1.2,.04,1.08)
  const leaves=[0x556233,0x718336,0x92a143,0x5a7022,0x818628,0x425b27]
  for(let i=0;i<13;i++){
    const th=i*2.4+seed,d=(i<8?1.6:1.)*scl*(.64+.36*rand())
    const tip=new V(Math.cos(th)*d,(i<8?4.85+rand():5.81+rand())*scl,Math.sin(th)*d)
    const m=b.clone().lerp(tip,.56);m.x+=.15;m.y-=.29
    branch(group,b,m,.074*scl);branch(group,m,tip,.045*scl)
    for(let j=0;j<6;j++){
     const a=rand()*6.283,hh=.22+rand()*.83
     const center=tip.clone().add(new V(Math.sin(a),rand()*1.6-.55,Math.cos(a)).multiplyScalar(hh*scl))
     if(j%2===0)branch(group,m,center,.022)
     const color=new T.Color(leaves[Math.floor(rand()*leaves.length)])
     for(let t=0;t<32;t++){
       const phi=rand()*6.283,x=new V(rand()-.5,rand()-.5,rand()-.5).normalize().multiplyScalar(scl*Math.pow(rand(),.6)*.88)
       const o=center.clone().add(x),h=(.07+rand()*.22)*scl*(low?1.32:1)
       const c=color.clone().multiplyScalar((.52+.92*rand())*(.82+.34*x.y))
       const base=group.localToWorld(o)
       for(let j=0;j<3;j++){const an=phi+2.094*j;const dz=h*(rand()-.5)*1.8;if(!low||!(t%2)){coords.push(base.x+h*Math.cos(an),base.y+h*Math.sin(an),base.z+dz);colors.push(c.r,c.g,c.b)}}
     }
    }
  }
 }
 model.updateMatrixWorld(true)
 for(const [p,t,z0,h]of [[F,7.34,2.1,6.78],[A,.78,2.36,8.2],[A,8.12,2.58,7.51],[A,18.86,2.42,7.96],[B,7.12,2.44,6.4]])tree(p,t,z0,h,rand()*6)
 // Match the two existing hosts' vertical constraints. Apply terrain once
 // at the shoe, then interpolate to the host's level at its upper floors.
 const originX=-1356,originZ=1278
 root.position.set(originX,0,originZ)
 const elevation=(x,z)=>window.Relief55.y(x,z)
 const edge=(typeof CITY!=='undefined'&&CITY.buildings[4558]?.[0])||
   [[-1350.519,1263.266],[-1341.872,1281.223],[-1319.443,1272.023],[-1329.748,1251.491]]
 const xx=edge.map(q=>q[0]),zz=edge.map(q=>q[1])
 const left=Math.min(...xx),right=Math.max(...xx),top=Math.min(...zz),bottom=Math.max(...zz)
 const level=elevation((left+right)/2,(top+bottom)/2)
 const rise=Math.max(Math.abs(level-elevation(left,top)),Math.abs(level-elevation(right,bottom)),
        Math.abs(level-elevation(left,bottom)),Math.abs(level-elevation(right,top)))
 const adjacent=[level,Math.max(3.6,rise*1.75)],main=[host.metrics.level,host.metrics.lift]
 const tex=own(new T.CanvasTexture(canvas))
 tex.colorSpace=T.SRGBColorSpace
 tex.anisotropy=Math.min(low?2:8,renderer.capabilities.getMaxAnisotropy())
 const walls=own(new T.MeshLambertMaterial({vertexColors:true}))
 const decals=own(new T.MeshBasicMaterial({map:tex,side:T.DoubleSide}))
 const lamps=own(new T.MeshBasicMaterial({vertexColors:true}))
 const bins=new Map(),point=new T.Vector3(),normal=new T.Vector3(),normalMatrix=new T.Matrix3()
 model.updateMatrixWorld(true)
 for(const frame of [A,B,C,F]){
   frame.traverse(o=>{
     if(!o.geometry)return
     const {position,normal:n,uv}=o.geometry.attributes,idx=o.geometry.index
     const {rect,color}=o.material,mat=rect?decals:o.material===light?lamps:walls
     if(!bins.has(mat))bins.set(mat,{p:[],n:[],uv:[],c:[],a:[],idx:[]})
     const batch=bins.get(mat),offset=batch.p.length/3
     const anchor=o.parent.green?[0,0]:frame===F?adjacent:main
     normalMatrix.getNormalMatrix(o.matrixWorld)
     for(let j=0;j<position.count;j++){
       point.fromBufferAttribute(position,j).applyMatrix4(o.matrixWorld)
       normal.fromBufferAttribute(n,j).applyNormalMatrix(normalMatrix)
       batch.p.push(point.x-originX,point.y,point.z-originZ)
       batch.n.push(normal.x,normal.y,normal.z)
       batch.a.push(anchor[0],anchor[1])
       if(rect)batch.uv.push(rect[0]+rect[2]*uv.getX(j),rect[1]+rect[3]*uv.getY(j))
       else batch.c.push(color.r,color.g,color.b)
     }
     for(let j=0;j<idx.count;j++)batch.idx.push(offset+idx.getX(j))
   })
 }
 for(const [mat,B]of bins){
   const g=own(new T.BufferGeometry())
   for(const [key,list,size]of [['position',B.p,3],['normal',B.n,3],['uv',B.uv,2],['color',B.c,3],['anchorRel55',B.a,2]]){
      if(list.length)g.setAttribute(key,new T.Float32BufferAttribute(list,size))
   }
   g.setIndex(B.idx)
   const m=new T.Mesh(g,mat);m.receiveShadow=mat===walls;m.castShadow=!low&&mat===walls
   root.add(m)
 }
 boxG.dispose();flat.dispose();cyl.dispose()
 for(let j=0;j<coords.length;j+=3){coords[j]-=originX;coords[j+2]-=originZ}
 leafG.setAttribute('position',new T.Float32BufferAttribute(coords,3))
 leafG.setAttribute('color',new T.Float32BufferAttribute(colors,3));leafG.computeVertexNormals()
 const leafM=own(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,emissive:0x141703}))
 const crown=new T.Mesh(own(leafG),leafM);crown.castShadow=!low;crown.receiveShadow=true
 root.add(crown);root.fixed108=1;root.visible=false;scene.add(root)
 return root
 }
 function removeKit(){
   unmask()
   if(kit){kit.show(false);kit.root.removeFromParent()}
   if(shops)shops.removeFromParent()
   kit=null;shops=null;owner=null;parcel=null;stand=null
   for(const o of cache)o.dispose()
   cache.clear();stats.active=stats.shops=stats.hardware=false
   stats.draws=stats.triangles=stats.railTriangles=0
 }
 function count(root){
   for(const m of root.children){
     const g=m.geometry
     stats.draws++
     stats.triangles+=(m.isInstancedMesh?m.count:1)*(g.index?.count??g.attributes.position.count)/3
   }
 }
 function update(x,z){
   if(dead)return
   const d=(x-stationPoint[0])**2+(z-stationPoint[1])**2
   const q=(x+1356)**2+(z-1278)**2
   const near=d<(stats.hardware?(low?188:266):(low?156:230))**2
   const shopsNear=q<(stats.shops?(low?169:221):(low?143:194))**2
   if(!near&&!shopsNear){
     if(stats.active){
       kit?.show(false);unmask()
       if(shops)shops.visible=false
       stats.active=stats.shops=false
     }
     if((kit||shops)&&Math.min(d,q)>810**2)removeKit()
     return
   }
   if(stand&&stand.parent!==scene)removeKit()
   if(!stand)stand=scene.children.find(o=>o.name===stationName)
   if(!stand)return
   const show=near&&stand.visible
   if(show&&!kit){kit=makeKit();count(kit.root)}
   kit?.show(show)
   if(show)syncCurb()
   else if(verge)unmask()
   let showShops=false
   if(shopsNear){
     // Lazy façade loads can arrive after the taxi, or be evicted and
     // reloaded as new objects. Never hold on to a disposed GLB mesh.
     if(!owner)owner=window.roadside101?.rows.find(r=>r.id===1189321271&&r.k===5747)
     if(owner?.group?.parent===scene&&owner.group.visible&&owner.metrics){
       if(parcel?.parent!==scene)parcel=scene.children.find(o=>o.userData.footprints55?.some(f=>+f[0]===4558))
       if(parcel?.visible){
         if(!shops){shops=makeShops(owner);count(shops)}
         showShops=true
       }
     }
   }
   if(shops)shops.visible=showShops
   stats.shops=showShops;stats.active=show||showShops
 }
 return {update,stats,dispose(){dead=true;removeKit()}}
}


;
// Four-district rendering. No gameplay data or vehicle source meshes are replaced.
window.createLook113 = function (T, scene, renderer, camera, sky, sun, rear, low) {
 'use strict'
 const gl=renderer.getContext(),clamp=(v,lo=0,hi=1)=>Math.max(lo,Math.min(hi,v))
 const web2=renderer.capabilities.isWebGL2
 const hdr=!low&&web2&&!!gl.getExtension('EXT_color_buffer_float')
 const maxAniso=Math.min(low?2:8,renderer.capabilities.getMaxAnisotropy())
 const counts={surfaces:0,vehicles:0,textures:0,probes:0,facades:0,shoes:0}
 const opts={T,scene,renderer,camera,low}
 const cabinFit=window.Cab113(opts), station=window.Station113(opts), road=window.Road113(opts)
 const hemi=scene.children.find(o=>o.isHemisphereLight)
 const keyDir=new T.Vector3(.581782,.200263,.788305).normalize()
 const daylight={value:1},direct={value:1},dusk={value:0}
 const warm=new T.Color(0xffd19c),cloudy=new T.Color(0xebf3fe),moon=new T.Color(0x97baff)
 const skyFill=new T.Color(0xc7dfff),groundFill=new T.Color(0xbbab9a),nightFill=new T.Color(0xcee1ff)
 const mist=new T.Color(0xffdec0),snowFog=new T.Color(0xcfdce4),nightFog=new T.Color(0x263c56)
 const skyUniforms=sky.material.uniforms
 Object.assign(skyUniforms,{solar:{value:keyDir},skyGain:{value:1},day113:daylight,sun113:direct,twilight113:dusk})
 sky.material.fragmentShader=`uniform vec3 solar;uniform float day113,sun113,twilight113;uniform float skyGain;varying vec3 v;
float hash13(vec2 p){vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));p3+=dot(p3,p3.yzx+19.19);return fract((p3.x+p3.y)*p3.z);}
float n13(vec2 p){vec2 i=floor(p);vec2 f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash13(i),hash13(i+vec2(1,0)),f.x),mix(hash13(i+vec2(0,1)),hash13(i+vec2(1)),f.x),f.y);}
float fb13(vec2 p){float sum=0.;float amp=.5;for(int i=0;i<4;i++){sum+=n13(p)*amp;p=mat2(1.78,1.04,-1.04,1.78)*p+vec2(3.2,7.8);amp*=.5;}return sum;}
void main(){
 vec3 d=normalize(v);
 float e=max(.0,d.y),a=length(d-solar);
 vec3 air=mix(vec3(1.37,1.06,.81),vec3(.043,.197,.48),1.-exp(-e*8.8));
 vec2 uv=d.xz*vec2(1.48,2.16)/(e+.04);
 float s=fb13(uv),c=fb13(uv*.7+vec2(0.,s*1.5));
 float mask=smoothstep(.52,.77,c*.43+s*.57)*smoothstep(.016,.19,e);
 vec3 cloud=mix(vec3(1.68,1.35,1.04),vec3(.54,.6,.72),smoothstep(.5,.86,s));
 air=mix(air,cloud,mask);
 air+=sun113*vec3(1.,.66,.35)*(.0038/(a*a+.002)+.22*exp(-a*4.)+16.*(1.-smoothstep(.008,.0095,a)));
 
 vec3 moonlight=mix(vec3(.043,.071,.13),vec3(.004,.013,.035),smoothstep(0.,.34,e));
 air=mix(moonlight+.016*mask,air,day113);
 air+=twilight113*vec3(.22,.053,.006)*exp(-e*10.);
 gl_FragColor=vec4(air*skyGain,1.);
}`
 sky.material.needsUpdate=true
 // Reflection-only mesh. Rebuild the local skyline from real footprint edges and heights.
 // The offscreen scene has no physics, gameplay objects, material recursion or streaming.
 const scenery=new T.Scene()
 const env=new T.WebGLCubeRenderTarget(low?64:192,{minFilter:T.LinearMipmapLinearFilter,generateMipmaps:true})
 const probe=new T.CubeCamera(.6,780,env),back=new T.Mesh(sky.geometry,sky.material)
 scenery.add(back)
 const edges=new Float32Array(8192*18),geo=new T.BufferGeometry()
 const edgeAttr=new T.BufferAttribute(edges,3).setUsage(T.DynamicDrawUsage)
 geo.setAttribute('position',edgeAttr)
 const walls=new T.Mesh(geo,new T.ShaderMaterial({
   side:T.DoubleSide,uniforms:{day113:daylight},
   vertexShader:`varying vec3 coord;
   void main(){coord=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
   fragmentShader:`uniform float day113;varying vec3 coord;
   void main(){
     vec3 n=normalize(cross(dFdx(coord),dFdy(coord)));
     vec2 face=vec2(dot(n.xz,coord.zx*vec2(-1.,1.)),coord.y);
     vec2 row=fract(face/vec2(2.9,3.35));
     float trim=step(.92,row.x)+step(.83,row.y);
     float tint=fract(dot(floor(face/vec2(2.9,3.35)),vec2(.157,.541)));
     vec3 blue=vec3(.18,.26,.31)*(.52+.55*tint)+trim*.12;
     vec3 lit=vec3(.95,.54,.2)*smoothstep(.89,.94,tint)*.36;
     gl_FragColor=vec4(mix(vec3(.017,.023,.04)+lit,blue,day113),1.);
   }`
 }))
 walls.frustumCulled=false
 const floor=new T.Mesh(new T.PlaneGeometry(1250,1250),new T.MeshBasicMaterial({color:0x44494b}))
 floor.rotation.x=-Math.PI/2
 scenery.add(walls,floor)
 let px=Infinity,pz=Infinity,pDay=-1,pDusk=-1,py=0
 function capture(X,Y,Z,day){
   if((X-px)**2+(Z-pz)**2< (low?32:16)**2&&Math.abs(day-pDay)<.075&&Math.abs(pDusk-dusk.value)<.1&&Math.abs(Y-py)<4)return
   px=X;pz=Z;py=Y;pDay=day;pDusk=dusk.value
   let k=0
   const add=(p,h)=>{edges[k++]=p[0];edges[k++]=h;edges[k++]=p[1]}
   for(let i=Math.floor((X-340)/tileSize);i<=Math.floor((X+340)/tileSize);i++)
    for(let j=Math.floor((Z-340)/tileSize);j<=Math.floor((Z+340)/tileSize);j++){
     const tile=tiles.get(i*1000+j)
     if(!tile)continue
     for(const id of tile.b){
       const ring=D.buildings[id]?.[0]
       if(!ring||ring.length<3||k+18*ring.length>=edges.length)continue
       const a=ring[0]
       if((X-a[0])**2+(Z-a[1])**2>330**2)continue
       const h=surface55.y(a[0],a[1]),r=h+(BLOCKS28[id]?.[1]||8.5),b=h-1
       for(let v=0,t=ring.length-1;v<ring.length;t=v++){
         const p=ring[t],q=ring[v]
         if((p[0]-q[0])**2+(p[1]-q[1])**2<.25)continue
         add(p,b);add(q,b);add(p,r);add(q,b);add(q,r);add(p,r)
       }
     }
    }
   geo.setDrawRange(0,k/3);edgeAttr.needsUpdate=true
   floor.position.set(X,Y-.8,Z);floor.material.color.setScalar(.024+.042*day)
   probe.position.set(X,Y+3.4,Z);back.position.copy(probe.position)
   probe.update(renderer,scenery);counts.probes++
 }
 const materials=new WeakSet(),filtered=new WeakSet()
 function material(o,m,car=false){
   if(!m||materials.has(m))return
   materials.add(m)
   const tex=m.map
   if(tex&&tex.image?.width>=256&&tex.image.width<=4096&&tex.generateMipmaps&&!tex.isRenderTargetTexture&&!filtered.has(tex)){
     filtered.add(tex)
     if(tex.anisotropy<maxAniso){tex.anisotropy=maxAniso;tex.needsUpdate=true;counts.textures++}
   }
   if(m.transparent||(!m.isMeshStandardMaterial&&!m.isMeshLambertMaterial)||o.isSkinnedMesh)return
   const key=m.customProgramCacheKey(),house=o.parent?.name||''
   const shell=house.startsWith('shell-')||house.startsWith('block ')||o.name?.startsWith('panel-')||
     (!m.map&&m.vertexColors&&m.isMeshStandardMaterial&&!o.isInstancedMesh)
   const bed=key.includes('district32bed')
   if(!car&&!shell&&!bed)return
   const prev=m.onBeforeCompile
   m.onBeforeCompile=function(s,r){
     prev.call(this,s,r)
     if(!s.fragmentShader.includes('#include <opaque_fragment>'))return
     Object.assign(s.uniforms,{envPre:{value:env.texture},solarPre:{value:keyDir},dayPre:daylight,basePre:floorY})
     s.fragmentShader='#define DEMOCAR '+Number(car)+'\n#define LOW113 '+Number(low)+'\n'+
      `uniform float dayPre,basePre;uniform highp samplerCube envPre;uniform vec3 solarPre;
float hash13(vec2 p){vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));p3+=dot(p3,p3.yzx+19.19);return fract((p3.x+p3.y)*p3.z);}
float n13(vec2 p){vec2 i=floor(p);vec2 f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash13(i),hash13(i+vec2(1,0)),f.x),mix(hash13(i+vec2(0,1)),hash13(i+vec2(1)),f.x),f.y);}
float fb13(vec2 p){float sum=0.;float amp=.5;for(int i=0;i<6;i++){sum+=n13(p)*amp;p=mat2(1.78,1.04,-1.04,1.78)*p+vec2(3.2,7.8);amp*=.5;}return sum;}`+'\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
      {
 vec3 N13=inverseTransformDirection(normal,viewMatrix);
 vec3 V13=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
 vec3 wp13=cameraPosition-V13*length(vViewPosition);
 float sideW=1.-smoothstep(.25,.63,abs(N13.y));
 vec2 p13=vec2(dot(vec2(N13.z,-N13.x),wp13.xz),wp13.y);
 vec3 albedo13=diffuseColor.rgb;
 float glass13=smoothstep(.002,.026,albedo13.b-albedo13.r)*sideW;
 float dist13=length(vViewPosition);
 glass13=max(glass13,smoothstep(41.,59.,dist13)*sideW*(1.-smoothstep(.115,.23,albedo13.r))*smoothstep(1.5,4.5,wp13.y-basePre));
 float fre13=pow(1.-clamp(dot(N13,V13),0.,1.),3.);
 vec3 refl13=reflect(-V13,N13);
 #if DEMOCAR==1
  float coat13=1.-smoothstep(.19,.82,roughnessFactor);
  float wt13=mix(.042,.44,fre13)*(.5+.78*coat13);
  float black13=1.-smoothstep(.008,.051,max(albedo13.r,max(albedo13.g,albedo13.b)));
  wt13*=1.-.73*black13;
  outgoingLight*=mix(.74,1.,smoothstep(.0,.24,albedo13.b));
  vec3 ref13=textureCube(envPre,refl13).rgb;
  outgoingLight=mix(outgoingLight,ref13*(vec3(.48,.58,.76)+albedo13*.45),wt13);
 #else
  vec2 st13=mix(wp13.xz,p13,sideW);
  if(dist13<86.){
  float g13=mix(.5,n13(st13*47.),1.-smoothstep(3.,14.,dist13));
  vec2 cell13=fract(st13/vec2(1.28,.67));
  vec2 seam13=smoothstep(vec2(.0),vec2(.017,.03),min(cell13,1.-cell13));
  float seams13=(1.-min(seam13.x,seam13.y))*(1.-smoothstep(21.,84.,length(vViewPosition)));
  float grime13=(n13(st13*vec2(3.,.17))-.5)*.079+(g13-.5)*.048+(.5-n13(st13*1.31))*.062;
  outgoingLight*=1.+grime13*(1.-smoothstep(38.,86.,dist13))-.17*seams13;
  }
  if(glass13>.025&&dist13<475.){
   vec2 pane13=floor(p13/vec2(1.24,3.35));
   refl13.y+=.045+.015*(hash13(pane13)-.5)+.006*sin(p13.y*3.);
   vec3 sky13=textureCube(envPre,refl13).rgb;
   sky13=mix(sky13,vec3(.27,.34,.39)*dayPre,.22);
   sky13*=mix(1.,.62,smoothstep(28.,82.,length(vViewPosition)));
   vec3 cool13=sky13*vec3(.46,.74,.93)*(.39+.55*hash13(pane13));
   float blind13=(1.-smoothstep(14.,55.,dist13))*step(.64,hash13(pane13+81.))*smoothstep(.78,1.,fract(p13.y*2.));
   vec3 clear13=mix(outgoingLight*vec3(.31,.49,.67)+.04*blind13,cool13,.42+.38*fre13);
   vec3 mirror13=mix(vec3(.095,.153,.19),vec3(.36,.54,.65),smoothstep(.09,.35,-refl13.y));
   mirror13*=.45+.51*hash13(pane13);
   mirror13*=.83+.17*smoothstep(.02,.84,fract(wp13.y*1.59));
   mirror13*=.68+.32*smoothstep(.01,.089,abs(fract(p13.x*.891)-.5));
   mirror13+=.028*(hash13(floor(st13*vec2(4.,.5)))-.5);
   clear13=mix(clear13,mirror13,.59*smoothstep(42.,80.,dist13));
   outgoingLight=mix(outgoingLight,clear13,glass13*(.085+.845*dayPre));
  }
 #endif
}
      #include <opaque_fragment>`)
     // Lining tiles and painted guide bands share a mesh with window glass.
     // Classify only these constant wall swatches, once per vertex.
     if(bed){
       const tones=[0x8f999e,0xd5d8d3,0xacb5b4,0x818d94,0x2c698a,0x5292ae,0x496f83,0x7e9da8,0xd7dbda,0x2e827c,0x2e698b,0xbecacb,0x96b095,0x699eaf,0x65747a,0xb4b8b7,0x878e8e,0xb5bfbe,0x9b9f9d,0x81918d,0x737d80,0x5d8d83,0x56887e,0x7e8787,0x8d928f]
       const test=tones.map(t=>'all(lessThan(abs(color.rgb-vec3('+new T.Color(t).toArray().map(x=>x.toFixed(6)).join(',')+')),vec3(.00049)))').join('||')
       const head='varying float lining119;\n'
       s.vertexShader=head+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlining119=(abs(normal.y)<.94&&('+test+'))?1.:0.;\n')
       s.fragmentShader=head+s.fragmentShader.replace('if(glass13>.025&&dist13<475.)','if(lining119<.5&&glass13>.025&&dist13<475.)')
     }
   }
   m.customProgramCacheKey=()=>key+'|glass119'+(car?'auto':bed?'bed':'block')
   m.needsUpdate=true
   if(car)counts.vehicles++
   else {counts.surfaces++;if(shell)counts.facades++}
 }
 function visit(o){
   if(Array.isArray(o.material))for(const m of o.material)material(o,m)
   else material(o,o.material)
 }
 const floorY={value:0}
 let player=null,bodyPaint=null
 function playerLook(){
   const current=body56.current
   if(!current)return
   if(player===current&&bodyPaint===current.userData.color56)return
   player=current;bodyPaint=current.userData.color56
   current.traverse(o=>{if(o.isMesh&&['paint','paint2','window','gloss','chrome','silver','satin','steel'].includes(o.material?.name))material(o,o.material,true)})
 }
 // World contacts track the animated ankles. Ground displacement is applied once by Relief55.
 const footMap=document.createElement('canvas')
 footMap.width=footMap.height=64
 const brush=footMap.getContext('2d'),fade=brush.createRadialGradient(32,32,0,32,32,32)
 fade.addColorStop(0,'rgba(0,0,0,.86)');fade.addColorStop(.45,'rgba(0,0,0,.55)');fade.addColorStop(1,'rgba(0,0,0,0)')
 brush.fillStyle=fade;brush.fillRect(0,0,64,64)
 const feet=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),new T.MeshBasicMaterial({
   map:new T.CanvasTexture(footMap),transparent:true,opacity:.84,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1
 }),400)
 feet.name='Pedestrian contact shadows';feet.frustumCulled=false;feet.count=0
 feet.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(feet)
 const footMat=new T.Matrix4(),sole=new T.Vector3(),along=new T.Vector3(),scale=new T.Vector3(),att=new T.Quaternion()
 function contacts(slots){
   let n=0
   for(const slot of slots.values()){
     const g=slot.group,p=g.position
     if(!g.visible||!slot.legs||n>=396||(x-p.x)**2+(z-p.z)**2>(low?20:38)**2)continue
      att.copy(g.quaternion)
     for(const l of slot.legs){
       l.foot.getWorldPosition(sole)
       if(sole.y-p.y>.42||!Number.isFinite(sole.x))continue
       along.set(0,0,.034).applyQuaternion(att);sole.add(along)
       sole.y=p.y+.066
       feet.setMatrixAt(n++,footMat.compose(sole,att,scale.set(.43,1,.61)))
       if(!low){
        sole.x-=keyDir.x*.24;sole.z-=keyDir.z*.24
        feet.setMatrixAt(n++,footMat.compose(sole,att,scale.set(.49,1,.81)))
       }
     }
   }
   feet.count=n;feet.visible=n>0
   if(n)feet.instanceMatrix.needsUpdate=true
   counts.shoes=n
 }
 // Main view only. Meter, mirrors and pooled geometry keep the existing draw order.
 const size=new T.Vector2(),worldToSun=new T.Vector3(),sunScreen=new T.Vector2()
 const sm=sun.shadow,sc=sm.camera
 let hdrPass=null,activeQuality=-1,lastScale=0,skipped=0
 function setup(q){
   const w=renderer.domElement.width
   if(activeQuality===q&&lastScale===w)return
   activeQuality=q;lastScale=w
   const res=low?[1024,1280,1536][q]:[1280,2048,3072][q]
   if(sm.mapSize.x!==res){
     sm.mapSize.setScalar(res)
     if(sm.map){sm.map.dispose();sm.map=null}
   }
   sm.normalBias=.021;sm.bias=-.000036;sm.radius=1.51
   Object.assign(sc,{left:-54,right:54,top:54,bottom:-54,near:.35,far:258});sc.updateProjectionMatrix()
   const span=low?[336,448,640][q]:[420,800,1152][q]
   tuneMirror(rear,span,3.612,q)
   last32=-Infinity
 }
 function tuneMirror(rt,w,aspect,q){
   const samples=web2&&!low&&q?Math.min(q===1?2:4,renderer.capabilities.maxSamples):0
   if(rt.width===w&&rt.samples===samples)return
   rt.samples=samples
   rt.texture.generateMipmaps=q>0&&!low;rt.texture.minFilter=rt.texture.generateMipmaps?T.LinearMipmapLinearFilter:T.LinearFilter
   rt.setSize(w,Math.round(w/aspect))
 }
 function side(rt,q){
   const width=low?[244,308,386][q]:[280,480,736][q]
   tuneMirror(rt,width,2.08,q)
 }
 const focus=new T.Vector3(),skyColor=new T.Color()
 function prepare(X,Y,Z){
   setup(quality32)
   station.update(X,Z)
   playerLook()
   floorY.value=Y
 }
 function light(h,snow){
   const night=skyUniforms.night37.value,day=1-night,soft=4*night*day
   daylight.value=day;dusk.value=soft
   const below=Math.min(1,Math.max(0,(-y-.4)/3.8))
   direct.value=day*(snow?.15:1)*(1-below)
   // A world-space sun, independent of driver yaw. Drift with in-game time.
   const az=.636+(h-13.05556)*.194
   const elev=.072+.132*day+.116*Math.sin((h-7)*.5)**2
   keyDir.set(Math.sin(az),elev,Math.cos(az)).normalize()
   road.update(keyDir,direct.value)
   cabinFit.update(day)
   const rich=hdr&&hdrPass!==false&&quality32>0
   if(hemi){
     hemi.intensity=(rich?.71:.65)+day*(rich?1.12:1.03)
     hemi.color.copy(nightFill).lerp(skyFill,day);hemi.groundColor.copy(groundFill)
   }
   sun.intensity=.29+day*(snow?1.18:rich?5.08:low?3.35:2.7)
   sun.color.copy(moon).lerp(skyColor.copy(warm).lerp(cloudy,snow?.87:.025),day)
   const lift=floorY.value
   focus.set(x+Math.sin(yaw)*22,lift,z-Math.cos(yaw)*22)
   // Quantise light movement to a shadow texel to limit crawling on railings.
   const texel=108/sm.mapSize.x
   focus.x=Math.round(focus.x/texel)*texel;focus.z=Math.round(focus.z/texel)*texel
   sun.target.position.copy(focus);sun.position.copy(focus).addScaledVector(keyDir,144)
   scene.fog.color.copy(nightFog).lerp(snow?snowFog:mist,day)
   scene.fog.density=snow?.007:.00358
   skyUniforms.skyGain.value=rich?1.075:.94
   capture(x,lift,z,day)
 }
 function makePost(){
   const samples=gl.getInternalformatParameter(gl.RENDERBUFFER,gl.RGBA16F,gl.SAMPLES)||[]
   const msaa=Array.from(samples).filter(n=>n<=4&&n>1).sort((a,b)=>b-a)[0]||0
   if(!msaa)return null
   const target=new T.WebGLRenderTarget(1,1,{type:T.HalfFloatType,depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType),samples:msaa,generateMipmaps:false,minFilter:T.LinearFilter})
   const post=new T.Scene(),screen=new T.OrthographicCamera(-1,1,1,-1,0,2)
   const ctx={frameTex:target.texture,zTex:target.depthTexture,screenSize:size,screenSun:sunScreen,camWorld:camera.matrixWorld,cameraInv:camera.projectionMatrixInverse,origin:camera.position,nearZ:camera.near,farZ:camera.far,ground:0,insideView:0,sunGain:1,day:1,full:0}
   const uniforms=Object.fromEntries(Object.entries(ctx).map(([k,v])=>[k,{value:v}]))
   const shader=new T.ShaderMaterial({uniforms,depthTest:false,depthWrite:false,
    vertexShader:'varying vec2 tex;void main(){tex=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:`varying vec2 tex;
uniform sampler2D frameTex,zTex;
uniform vec2 screenSize,screenSun;
uniform mat4 cameraInv,camWorld;
uniform vec3 origin;
uniform float nearZ,farZ,ground,insideView,sunGain,day,full;
float eyeD(vec2 p){
 float z=texture2D(zTex,clamp(p,0.,1.)).r;
 return nearZ*farZ/(farZ-z*(farZ-nearZ));
}
vec3 getV(vec2 p){return (cameraInv*vec4(p*2.-1.,1.,1.)).xyz*eyeD(p);}
vec3 fade13(vec3 c){
 c=max(c-.006,0.);
 return clamp((c*(1.74*c+.20))/(c*(1.63*c+.78)+.228),0.,1.);
}
void main(){
 vec2 uv=tex,pixel=1./screenSize;
 vec2 delta=(uv-screenSun)*vec2(screenSize.x/screenSize.y,1.);
 float ds=length(delta);
 vec3 v=getV(uv),wp=origin+mat3(camWorld)*v;
 float dep=-v.z;
 vec3 c=texture2D(frameTex,uv).rgb;
 if(dep<125.){
   vec3 ax=getV(uv+vec2(pixel.x,0))-v,bx=v-getV(uv-vec2(pixel.x,0));
   vec3 ay=getV(uv+vec2(0,pixel.y))-v,by=v-getV(uv-vec2(0,pixel.y));
   vec3 normal=cross(abs(ax.z)<abs(bx.z)?ax:bx,abs(ay.z)<abs(by.z)?ay:by);
   vec3 nm=normal/max(length(normal),.000000001);
   float rad=min(.96,dep*.17),ao=0.;
   vec2 tap=vec2(.891,.454);
   float r=min(76.,screenSize.y*rad/dep*.84);
   float n=6.+full*6.;
   for(int i=0;i<12;i++){
    if(float(i)>=n)break;
    float ct=(float(i)+.5)/n;
    vec2 p=uv+tap*(1.06+ct*ct*r)*pixel;
    vec3 seg=getV(p)-v;
    float l=length(seg);
    ao+=max(0.,dot(seg,nm)/max(l,.0001)-.085)*max(0.,1.-l/rad);
    tap=mat2(-.737369,.67549,-.67549,-.737369)*tap;
   }
   c*=max(.50,1.-ao*mix(2.37,1.12,smoothstep(14.,52.,dep))/n);
   if(dep>2.5&&abs(wp.y-ground)<.85&&(mat3(camWorld)*nm).y>.67){
    float tarmac=1.-smoothstep(.032,.265,dot(c,vec3(.333)));
    c*=mix(vec3(1.),vec3(.64,.75,.83),tarmac*day);
    // Soft screen-space highlights from above the road. Reject foreground geometry.
    vec2 ref=vec2(uv.x,1.09-uv.y);
    float rd=eyeD(ref);
    if(rd>dep*.94&&ref.y<.997){
      vec3 reflection=texture2D(frameTex,ref).rgb*.5+
       texture2D(frameTex,ref+vec2(0.,.012)).rgb*.25+texture2D(frameTex,ref-vec2(0.,.012)).rgb*.25;
      float sheen=.036*smoothstep(.02,.34,uv.y)*tarmac*day*smoothstep(.96,1.62,rd/dep)*smoothstep(.11,.59,abs((mat3(camWorld)*nm).y-.1));
      c=mix(c,min(reflection,vec3(1.05))*.59,sheen);
    }
   }
 }
 float world=smoothstep(1.5,3.5,dep);
 float glow=exp(-ds*7.2);
 float clearSun=step(200.,eyeD(screenSun))*step(max(abs(screenSun.x-.5),abs(screenSun.y-.5)),.5);
 c+=vec3(1.08,.8,.57)*(.019*day+.16*clearSun*sunGain*exp(-ds*4.2))*smoothstep(16.,195.,dep)*(1.-smoothstep(350.,500.,dep));
 c+=sunGain*vec3(1.,.6,.29)*(.19*glow+.032*exp(-ds*2.9)+.2*exp(-ds*41.))*(.23+.77*world)*clearSun;
 if(dep>3.&&insideView>.5&&uv.y<.65){
   vec2 d=uv-vec2(.5,.5);
   vec2 t=vec2(.5+d.x*.94,.33-uv.y*.45+d.x*.062);
   vec3 dr=(texture2D(frameTex,t+vec2(.007,.004)).rgb+texture2D(frameTex,t+vec2(-.004,.009)).rgb
          +texture2D(frameTex,t+vec2(.005,-.011)).rgb+texture2D(frameTex,t-vec2(.013,.002)).rgb)*.25;
   c+=min(dr,vec3(.44))*(.006*(1.-smoothstep(.26,.64,uv.y)));
 }
 c*=mix(1.34,1.21,day);
 c*=mix(vec3(.88,.957,1.055),vec3(1.04,1.01,.96),smoothstep(.06,.58,c.r));
 c=fade13(c);
 float lum=dot(c,vec3(.2126,.7152,.0722));
 c=mix(vec3(lum),c,1.06);
 c+=vec3(.002,.004,.007)*exp(-lum*8.);
 c*=1.-.29*dot(uv-.5,uv-.5);
 gl_FragColor=vec4(pow(clamp(c,0.,1.),vec3(1./2.2)),1.);
}`})
   const screenPlane=new T.Mesh(new T.PlaneGeometry(2,2),shader);screenPlane.frustumCulled=false;post.add(screenPlane)
   return {target,post,screen,uniforms}
 }
 // Lightweight edge filter. One colour surface, no depth lookup, MSAA or per-pixel AO.
 let small=null
 function mobileView(){
   if(!small){
     const target=new T.WebGLRenderTarget(1,1,{generateMipmaps:false,minFilter:T.LinearFilter,colorSpace:T.SRGBColorSpace})
     const post=new T.Scene(),eye=new T.OrthographicCamera(-1,1,1,-1,0,2)
     const shader=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{
       picture:{value:target.texture},screen:{value:size},day:daylight},
       vertexShader:'varying vec2 uv113;void main(){uv113=uv;gl_Position=vec4(position.xy,0.,1.);}',
       fragmentShader:`varying vec2 uv113;uniform sampler2D picture;uniform vec2 screen;uniform float day;
       float luma(vec3 c){return dot(c,vec3(.28,.58,.14));}
       void main(){
        vec2 uv=uv113,dx=vec2(1./screen.x,0.),dy=vec2(0.,1./screen.y);
        vec3 c=texture2D(picture,uv).rgb;
        float l=luma(c),a=luma(texture2D(picture,uv-dx).rgb),b=luma(texture2D(picture,uv+dx).rgb);
        float d=luma(texture2D(picture,uv-dy).rgb),e=luma(texture2D(picture,uv+dy).rgb);
        float hi=max(max(a,b),max(d,e)),lo=min(min(a,b),min(d,e));
        vec2 grad=vec2(b-a,e-d);
        float amount=smoothstep(.018,.25,hi-lo)*(1.-smoothstep(.24,.54,abs(l-(a+b+d+e)*.25)));
        if(amount>.001){
          vec2 along=vec2(-grad.y,grad.x)/max(length(grad),.001)/screen;
          vec3 soft=(texture2D(picture,uv+along*.83).rgb+texture2D(picture,uv-along*.83).rgb)*.5;
          c=mix(c,soft,amount*.59);
        }
        c*=mix(vec3(1.13,1.16,1.2),vec3(1.25,1.24,1.21),day);
        c=clamp((c*(1.78*c+.155))/(c*(1.43*c+.76)+.223),0.,1.);
        c*=1.-.19*dot(uv-.5,uv-.5);
        gl_FragColor=vec4(pow(c,vec3(.454545)),1.);
       }`})
     const triangle=new T.Mesh(new T.PlaneGeometry(2,2),shader)
     triangle.frustumCulled=false;post.add(triangle)
     small={post,target,eye}
   }
   renderer.getDrawingBufferSize(size)
   small.target.setSize(size.x,size.y)
   const old=renderer.getRenderTarget()
   try{renderer.setRenderTarget(small.target);renderer.render(scene,camera)
     counts.drawCalls=renderer.info.render.calls;counts.triangles=renderer.info.render.triangles
   }finally{renderer.setRenderTarget(old)}
   renderer.render(small.post,small.eye)
 }
 function view(){
   if(low&&web2){mobileView();return}
   if(!hdr||!quality32||hdrPass===false){if(hdrPass){hdrPass.target.setSize(1,1);counts.checked=0}renderer.render(scene,camera);return}
   if(!hdrPass){
     hdrPass=makePost()||false
     if(!hdrPass){renderer.render(scene,camera);return}
   }
   const {target,uniforms:u,post,screen}=hdrPass
   renderer.getDrawingBufferSize(size)
   target.setSize(size.x,size.y)
   const old=renderer.getRenderTarget()
   try{
     renderer.setRenderTarget(target)
     if(!counts.checked||counts.checked!==size.x*size.y){
       if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE){
         renderer.setRenderTarget(old);target.dispose();hdrPass=false;renderer.render(scene,camera);return
       }
       counts.checked=size.x*size.y
     }
     renderer.render(scene,camera)
     counts.drawCalls=renderer.info.render.calls;counts.triangles=renderer.info.render.triangles
   }finally{renderer.setRenderTarget(old)}
   worldToSun.copy(keyDir).transformDirection(camera.matrixWorldInverse)
   const front=clamp(-worldToSun.z*4)
   if(front>0){
     worldToSun.applyMatrix4(camera.projectionMatrix)
     sunScreen.set(worldToSun.x*.5+.5,worldToSun.y*.5+.5)
   }else sunScreen.set(-5,-5)
   u.sunGain.value=direct.value*front*.68;u.ground.value=floorY.value
   u.day.value=daylight.value;u.nearZ.value=camera.near;u.farZ.value=camera.far
   u.insideView.value=inside?1:0;u.full.value=quality32===2?1:0
   renderer.render(post,screen)
 }
 function info(){return {counts,low,filtered:!!small,hdr:!!hdrPass&&quality32>0,samples:hdrPass?.target?.samples,mirror:rear.width,road:road.stats,station:station.stats,cabin:cabinFit.stats,day:daylight.value}}
 return {info,visit,material,contacts,prepare,light,view,side}
}
