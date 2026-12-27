/* Decode an entire static city archive before the first fare. No script evaluation.
   Packed elements are independent gzip streams, delivered as transferable buffers. */
'use strict'
const bytes=s=>{
 if(Uint8Array.fromBase64)return Uint8Array.fromBase64(s)
 const text=atob(s), a=new Uint8Array(text.length)
 for(let i=0;i<a.length;i++)a[i]=text.charCodeAt(i)
 return a
}
function rearrange(kind,p,transfer){
 const add=t=>{transfer.push(t.buffer);return t}
 const decode=(s,type=Uint8Array)=>add(new type(bytes(s).buffer))
 switch(kind){
 case 'city':
  // Local facade corrections extend vertex arrays in this one pack before upload.
  if(p.cu19_27)break
  for(const key in p)if(key.startsWith('g')){
    const a=p[key]
    for(const k of [0,1,2,3,4])if(a[k]?.length){
     const Type=k!==1?Float32Array:a[k].some(x=>x>=65535)?Uint32Array:Uint16Array
     a[k]=add(new Type(a[k]))
    }
  }else if(key.startsWith('c')){
    for(const row of p[key]){
     const instances=row[2], n=instances.length, matrices=new Float32Array(n*16), colors=new Float32Array(n*3)
     for(let i=0;i<n;i++){
      matrices.set(instances[i][0],i*16);colors.set(instances[i][1],i*3)
     }
     row[2]={length:n,matrices:add(matrices),colors:add(colors)}
    }
  }break
 case 'shell':
  p.p=decode(p.p,Float32Array);p.i=decode(p.i,Uint32Array)
  p.n=decode(p.n,Int8Array);p.c=decode(p.c)
  break
 case 'blocks':
   for(const row of p.chunks){row.data=decode(row.data);row.indices=decode(row.indices)}
   break
 case 'near':
   for(const a of p){
    a[3]=decode(a[3],Int16Array);a[4]=decode(a[4]);a[5]=decode(a[5],a[3].length/3>65535?Uint32Array:Uint16Array)
    if(a[6])a[6]=decode(a[6],Float32Array)
   }break
 case 'town':
   for(const a of p)if(a.data)a.data=decode(a.data)
   break
 case 'delta': case 'facade': case 'street':
   transfer.push(p);break
 }
}
self.onmessage=async({data:{url,entries,size}})=>{
 let name=url
 try{
  const res=await fetch(url)
  if(!res.ok)throw Error('HTTP '+res.status)
  const blob=await res.blob()
  if(blob.size!==size)throw Error('Incomplete archive')
  let offset=0
  for(const [path,kind,key,length] of entries){
   name=path
   const stream=blob.slice(offset,offset+=length).stream().pipeThrough(new DecompressionStream('gzip'))
   const body=new Response(stream)
   const p=await (['delta','facade','street'].includes(kind)?body.arrayBuffer():body.json())
   const transfer=[]
   rearrange(kind,p,transfer)
   postMessage({path,kind,key,p,length},transfer)
  }
  postMessage({next:true})
 }catch(e){postMessage({error:name+' '+e.message})}
}
