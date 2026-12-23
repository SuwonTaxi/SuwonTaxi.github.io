window.E1=(()=>{
 const table=new Map(),stats={failures:[],mounts:0},T=THREE;
 const material=[.78,.28].map((roughness,i)=>new T.MeshStandardMaterial({vertexColors:true,roughness,metalness:i?.24:.025,side:T.DoubleSide}));
 const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
 function attach(parent,id){
  const m=table.get(id);
  if(!m)return false;
  try{
   const root=new T.Group();root.name='E1-'+id;root.userData.e1=id;
   root.position.set(...m.pos);root.rotation.y=m.yaw;root.scale.set(...m.scale);
   for(const block of m.chunks){
    const raw=bytes(block.data), dv=new DataView(raw.buffer),n=raw.length/12;
    const pos=new Float32Array(n*3),norm=new Int8Array(n*3),colour=new Float32Array(n*3);
    for(let i=0;i<n;i++)for(let j=0;j<3;j++){
     pos[3*i+j]=block.lo[j]+dv.getUint16(i*12+j*2,true)*block.factor[j];
     norm[3*i+j]=dv.getInt8(i*12+6+j);
     colour[3*i+j]=(raw[i*12+9+j]/255)**2;
    }
    const buf=new T.BufferGeometry(),idx=bytes(block.indices);
    buf.setAttribute('position',new T.BufferAttribute(pos,3));
    buf.setAttribute('normal',new T.BufferAttribute(norm,3,true));
    buf.setAttribute('color',new T.BufferAttribute(colour,3));
    buf.setIndex(new T.BufferAttribute(block.wide?new Uint32Array(idx.buffer):new Uint16Array(idx.buffer),1));
    buf.computeBoundingSphere();
    const mesh=new T.Mesh(buf,material[block.glass]);mesh.receiveShadow=true;mesh.castShadow=!block.glass;
    root.add(mesh)
   }
   parent.add(root);stats.mounts++;return true;
  }catch(e){stats.failures.push([id,String(e)]);return false}
 }
 return {register:m=>table.set(m.id,m),has:id=>table.has(id),attach,stats}
})();

// Load a building only when its district tile is active. Keep the ordinary
// distance model available throughout the download and on older browsers.
window.block31=(()=>{
 const root=new URL('.',document.currentScript.src),ids=new Set([775819964,775170766,775447465,775447466,775819926,775819927,775819928,775819966,775819976,775819977,775819979,775819980,775820534,775820536,775820537,775820538,775820539,775447467,775819925,775819967,775819978,775820530,775820531,775820532,775820533,775820535,477725568,477908691,1026075987,476044731]),jobs=new Map(),wait=new Map()
 const stats={loaded:[],failed:[]}
 function load(id){
  if(!jobs.has(id)){
   jobs.set(id,new Promise((resolve,reject)=>{
    if(typeof DecompressionStream==='undefined')return reject(Error('gzip'))
    const t=document.createElement('script')
    wait.set(id,{resolve,reject})
    t.src=new URL('b'+id+'.js',root)
    t.onerror=()=>{wait.delete(id);reject(Error('file'))}
    document.head.appendChild(t)
   }).then(()=>{stats.loaded.push(id);return true},()=>{stats.failed.push(id);return false}))
  }
  return jobs.get(id)
 }
 async function receive(id,value){
   const job=wait.get(id);if(!job)return
   wait.delete(id)
   try{
    const txt=atob(value),b=new Uint8Array(txt.length)
    for(let i=0;i<b.length;i++)b[i]=txt.charCodeAt(i)
    const r=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).json()
    if(r.id!==id)throw Error('id')
    E1.register(r);job.resolve()
   }catch(e){job.reject(e)}
 }
 function mount(parent,id,ring){
   if(!ids.has(id))return false
   const backdrop=id===1026075987||id===476044731
   let backup
   if(backdrop){
     const s=new THREE.Shape(ring.map(([a,b])=>new THREE.Vector2(a,-b)))
     backup=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:5.8,bevelEnabled:false}),new THREE.MeshLambertMaterial({color:0x989c9b}))
     backup.rotation.x=-Math.PI/2
     parent.add(backup)
   }
   load(id).then(ok=>{
     if(ok&&parent.parent&&E1.attach(parent,id)&&backup){
       parent.remove(backup);backup.geometry.dispose();backup.material.dispose()
     }
   })
   return backdrop
 }
 return {load,receive,mount,stats,has:id=>ids.has(id)}
})()
