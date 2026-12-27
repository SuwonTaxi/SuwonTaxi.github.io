const wasmModule=data=>new WebAssembly.Instance(new WebAssembly.Module(Uint8Array.from(atob(data),c=>c.charCodeAt(0)))).exports
const drive=wasmModule('AGFzbQEAAAABHAVgA3x8fABgAAF8YAABf2ABfABgBXx/f398AXwDCAcAAQECAwMEBQMBABEGCQF/AUGAgMAACwdFCAZtZW1vcnkCAAR0dW5lAAAFc3BlZWQAAQhzdGVlcmluZwACBWVwb2NoAAMHaW1wdWxzZQAEBXJlc2V0AAUEc3RlcAAGCr4EByMAQQAgATkDiIDAgABBACAAOQOAgMCAAEEAIAI5A5CAwIAACwsAQQArA5iAwIAACwsAQQArA6CAwIAACwsAQQAoAqiAwIAACw0AQQAgADkDmIDAgAALLQBBAEIANwOggMCAAEEAIAA5A5iAwIAAQQBBACgCqIDAgABBAWo2AqiAwIAAC7cDAQd8QQArA5iAwIAAIgWZIQYCQAJAIAUgAbciB6JEAAAAAAAAAABjRQ0AQQArA4iAwIAAIghEAAAAAAAAJkCiIQkMAQtBACsDgIDAgABBBkEEIAFBAEobt6IhCUEAKwOIgMCAACEIC0QAAAAAAAAAACEKIACaIQsCQAJAIAAgCSAHoiAERAWjkjoBnSNAoiAEIASiRAAAAAAAAPA/oJ+jIgQgBEQAAAAAAAAAACAGRJqZmZmZmak/ZBsgARuhoiAFoCIEIAZE/Knx0k1igD+iIAaiRArXo3A9Csc/RAAAAAAAAPg/IAEboCAIRAAAAAAAAC5AokQAAAAAAAAAACADG6AiBSAAoiIHZEUNACALIAWiIASgIQoMAQsgBCAFIAuiY0UNACAHIASgIQoLQQBEAAAAAAAAHMAgCiAKRAAAAAAAABzAYxsiBDkDmIDAgABBACACt0SF61G4HoXjP6JBACsDkIDAgACiIAZEUrgehetRuD+iRAAAAAAAAPA/oKNBACsDoIDAgAAiBqEgAKJEAAAAAAAAIkCiIAagIgY5A6CAwIAAIAQgBqJEMzMzMzMzBUCjIACiCwshAQBBgIDAAAsYAAAAAAAA8D8AAAAAAADwPwAAAAAAAPA/'), rules=wasmModule('AGFzbQEAAAABOghgBHx/f38Bf2AGf3x8fHx8AX9gAXwBf2ADf3x8AX9gA39/fwF/YAJ/fwF/YAR8fHx8AXxgAnx8AXwDCgkAAAECAwQFBgcFAwEAEAYZA38BQYCAwAALfwBBgIDAAAt/AEGAgMAACwd8CwZtZW1vcnkCAAZzaWduYWwAAA93YWxraW5nX3NlY29uZHMAAQxjcm9zc2luZ19mZWUAAgppbXBhY3RfZmVlAAMFdW5pdHMABARyYXRlAAUGcGF5b3V0AAYFZHdlbGwABwpfX2RhdGFfZW5kAwELX19oZWFwX2Jhc2UDAgrqBglyAQJ/AkAgAiABaiIEIANqIgINAEEADwsCQAJAIABEAAAAAAAA8EFjIABEAAAAAAAAAABmIgNxRQ0AIACrIQUMAQtBACEFCwJAQX8gBUEAIAMbIABEAADg////70FkGyACcCICIAFPDQBBAg8LIAIgBEkLjwEBAn9BACEEAkAgA0EFSQ0AIAIgAWoiASADaiIDRQ0AAkACQCAARAAAAAAAAPBBYyAARAAAAAAAAAAAZiICcUUNACAAqyEFDAELQQAhBQtBACEEQX8gBUEAIAIbIABEAADg////70FkGyADcCICIAFBAmpJDQBBACADQX5qIgMgAmsiBCAEIANLGyEECyAECzEAQQBB9ANBACABIARmGyAAG0EAIAIgBGMbQQAgA0QAAAAAAAAAAGQbQQAgAyAFYxsLFQBB9ANBACAAmUQAAAAAAAAQQGQbC54CAgN8An9EAAAAAAAAmUAhA0QAAAAAAGBgQCEERAAAAAAAAD5AIQVBACEGAkACQAJAIAAOAgEAAgtEAAAAAABwp0AhA0QAAAAAAABiQCEERAAAAAAAgEFAIQULAkACQCACRDqMMOKOeUU+oCAFoyIFRAAAAAAAAPBBYyAFRAAAAAAAAAAAZiIGcUUNACAFqyEADAELQQAhAAtBfyAAQQAgBhsgBUQAAOD////vQWQbIQYgASADoSAEoyIFRAAAAAAAAAAAZiEAAkACQCAFRAAAAAAAAPBBYyAFRAAAAAAAAAAAZnFFDQAgBashBwwBC0EAIQcLQX9BfyAHQQAgABsgBUQAAOD////vQWQbIgAgBmoiBiAGIABJGyEGCyAGC38BAn8gAUGAowVwQcCPf2ohAwJAAkACQAJAIAAOAgECAAtBACEEQfDHAEEAIAJBAUYbIQAMAgtBwCVB5AAgAkEBRhshAEEeIQQMAQtB2DZByAEgAkEBRhshAEEUIQQLQQAhAQJAIANBsJYESQ0AIAAgBGxB5ABuIQELIAEgAGoLHQBBACAAIAFrIgEgASAASxsiAEHoByAAQegHSxsLSQEBfEQAAAAAAAAAACEEAkAgAkQAAAAAAAAUQGNFDQAgA5lEmpmZmZmZ4T9jRQ0AIAAgAaBEzczMzMzM5D8QiICAgAAhBAsgBAsUACAAIAAgASAAIAFjGyABIAFiGws=')
const T=THREE,$=id=>document.getElementById(id),scene=new T.Scene,cam=new T.PerspectiveCamera(63,1,.08,850),renderer=new T.WebGLRenderer({antialias:!mobile107.lean,powerPreference:mobile107.lean?"default":"high-performance"}),{sin,cos,abs,hypot,round,PI}=Math
mobile107.detail=mobile107.lean?0:1;document.body.prepend(renderer.domElement)
function resize(){
 const q=mobile107.detail
 const scale=mobile107.lean?[1.16,1.32,1.5][q]:[.86,1,1.4][q]
 const budget=mobile107.lean?[620000,960000,1550000][q]:[1400000,2600000,5000000][q]
 const px=Math.min(scale,Math.sqrt(budget/Math.max(1,innerWidth*innerHeight)))
 if(renderer.getPixelRatio()!==px)renderer.setPixelRatio(px)
 renderer.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}resize();onresize=resize
scene.fog=new T.FogExp2(0xffd6b8,.0056)
scene.add(new T.HemisphereLight(0xfff5ee,0xaea8b9,1.68))
let sun=new T.DirectionalLight(0xffdeb0,2.3);sun.position.set(-70,64,-36);scene.add(sun)
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;sun.castShadow=true;scene.add(sun.target)
Object.assign(sun.shadow.camera,{left:-64,right:64,top:64,bottom:-64,near:.2,far:215});sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.setScalar(mobile107.lean?1024:1792);sun.shadow.normalBias=.026;sun.shadow.bias=-.00012
let sky=new T.Mesh(new T.SphereGeometry(650,48,32),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 v;void main(){vec3 d=normalize(v);float f=length(d-normalize(vec3(-.44,.24,-1.)));vec3 c=mix(vec3(1.,.72,.53),vec3(.22,.53,.84),smoothstep(.02,.57,d.y));c+=vec3(.45,.29,.12)*exp(-4.*f)+.55*(1.-smoothstep(.054,.057,f));gl_FragColor=vec4(c,1.);}`}))
scene.add(sky)
const pivots={FrontL:[-.919,.37,-1.48],FrontR:[.919,.37,-1.48],RearL:[-.919,.37,1.48],RearR:[.919,.37,1.48],Steering:[0,-.307,-.51],Beacon:[0,0,0],WiperL:[.17,-.229,-1.128],WiperR:[.71,-.229,-1.128]}
function blendNormals(g){
 const p=g.attributes.position,n=g.attributes.normal,at=new Map()
 for(let i=0;i<p.count;i++){
  const key=p.getX(i)+','+p.getY(i)+','+p.getZ(i)
  if(!at.has(key))at.set(key,[])
  at.get(key).push([i,new T.Vector3().fromBufferAttribute(n,i)])
 }
 for(let group of at.values())for(let [i,axis] of group){
  let m=new T.Vector3
  for(let [,neighbor] of group)if(axis.dot(neighbor)>.63)m.add(neighbor)
  m.normalize();n.setXYZ(i,m.x,m.y,m.z)
 }
}
function model(name){let group=new T.Group;group.name=name
for(let [key,data] of Object.entries(models[name])){
 let [c,part]=key.split('/').reverse(),parent=group
 if(part){
  parent=group.getObjectByName(part)
  if(!parent){parent=new T.Group;parent.name=part;parent.position.set(...pivots[part]);group.add(parent)}
 }
 let g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(data,3));g.computeVertexNormals()
 if(name==='Taxi'&&['ffad14','253950','141524','384855','b6c7ce'].includes(c))blendNormals(g)
 let mat=new T.MeshStandardMaterial({color:'#'+c,side:T.DoubleSide,roughness:.53})
 if(c==='8ec9d6')Object.assign(mat,{transparent:true,opacity:.32,depthWrite:false})
 if(c==='fff7dc'||c==='fff5bc'||c==='fffcec')mat.emissive.set(0xffe4ab)
 if(c==='e71931')mat.emissive.set(0x70070e)
 if(c==='b6c7ce'||c==='8994a0')Object.assign(mat,{metalness:.47,roughness:.24})
 if(c==='ffad14'||c==='253950')Object.assign(mat,{roughness:c==='253950'?.083:.22,metalness:.26})
 if(c==='253950')mat.color.set(0x0c1b24)
 let m=new T.Mesh(g,mat);m.position.copy(parent.position).negate();m.name=c;m.castShadow=m.receiveShadow=c!=='8ec9d6'&&name!=='Cabin';parent.add(m)
}scene.add(group);return group}
const taxi=model('Taxi')