'use strict'
// Restore vertex component lanes and index deltas without touching float values.
function restore106(buf){
 const view=new DataView(buf),len=view.getUint32(12,true),start=len+28
 if(view.getUint32(0,true)!==0x46546c67||view.getUint32(8,true)!==buf.byteLength)throw Error('invalid facility data')
 const doc=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,20,len)))
 let scratch=new Uint32Array(0)
 for(const a of doc.accessors){
  const v=doc.bufferViews[a.bufferView],size=v.byteLength,pos=start+(v.byteOffset||0),n=a.count
  if(v.byteStride||a.byteOffset)continue
  if(a.type==='VEC3'&&a.componentType===5126&&size===n*12){
   const raw=new Uint32Array(buf,pos,3*n)
   if(scratch.length<3*n)scratch=new Uint32Array(3*n)
   scratch.set(raw)
   for(let j=0,k=0;j<n;j++){raw[k++]=scratch[j];raw[k++]=scratch[j+n];raw[k++]=scratch[j+2*n]}
  }else if(a.type==='SCALAR'&&(a.componentType===5123||a.componentType===5125)&&size===(a.componentType===5123?2:4)*n){
   const arr=a.componentType===5123?new Uint16Array(buf,pos,n):new Uint32Array(buf,pos,n)
   for(let j=1;j<n;j++)arr[j]+=arr[j-1]
  }
 }
 return buf
}
const pending106=new Map()
self.onmessage=async({data:{id,blob,cancel,bytes}})=>{
 if(cancel){pending106.get(id)?.abort();return}
 const c=new AbortController()
 pending106.set(id,c)
 try{
  const chunks=blob.stream().pipeThrough(new DecompressionStream('gzip'),{signal:c.signal}).getReader()
  const data=new Uint8Array(bytes)
  let offset=0
  while(true){
   const {value,done}=await chunks.read()
   if(done)break
   data.set(value,offset);offset+=value.length
  }
  if(offset!==bytes)throw Error('truncated mesh')
  const buf=restore106(data.buffer)
  self.postMessage({id,buf},[buf])
 }catch(e){self.postMessage({id,error:String(e)})}
 finally{pending106.delete(id)}
}
