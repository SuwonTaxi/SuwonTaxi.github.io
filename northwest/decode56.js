// A dedicated worker keeps mesh inflation and expansion off the game's animation thread.
'use strict'
importScripts('own54.js?v=f6b4d6d1dcd7')
const text = new TextDecoder()
onmessage = async ({data:[path,expected,lean]}) => {
 try {
  let buffer
  for(let attempt=0;attempt<3;attempt++){
   try{
    const res=await fetch(path,{cache:attempt?'reload':'force-cache'})
    if(!res.ok)throw Error('HTTP '+res.status)
    buffer=await res.arrayBuffer()
    if(buffer.byteLength!==expected)throw Error('차량 데이터 크기 불일치')
    if(self.crypto?.subtle){
     const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', buffer)),n=>n.toString(16).padStart(2,'0')).join('')
     if(!path.includes(hash.slice(0,14)))throw Error('차량 데이터 버전 불일치')
    }
    break
   }catch(e){
    if(attempt===2)throw e
    await new Promise(r=>setTimeout(r,300*(attempt+1)))
   }
  }
  const view=new DataView(buffer)
  let off=0
  while(off<buffer.byteLength){
   const h=view.getUint32(off,true),n=view.getUint32(off+4,true)
   off+=8
   const car=JSON.parse(text.decode(new Uint8Array(buffer,off,h)))
   off+=h
   car.data=new Uint8Array(buffer,off,n)
   off+=n
   if(lean&&!car.low){
    car.data=car.data.slice()
    postMessage({car},[car.data.buffer]);continue
   }
   const transfer=[]
   for(const b of own54.decode56(car))transfer.push(b.p.buffer,b.n.buffer,b.i.buffer)
   delete car.data
   postMessage({car},transfer)
  }
  postMessage({done:true})
 }catch(err){postMessage({error:path+' · '+err.message})}
}
