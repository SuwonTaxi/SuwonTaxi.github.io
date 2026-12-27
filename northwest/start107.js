// Input and memory budgets are independent on a touchscreen laptop.
;(()=>{
 const args=new URLSearchParams(location.search)
 const flag=(k,v)=>args.has(k)?args.get(k)!=='0':v
 const touch=flag('touch',matchMedia('(pointer: coarse)').matches||navigator.maxTouchPoints>0&&matchMedia('(any-pointer: coarse)').matches)
 const lean=flag('lean',touch||navigator.deviceMemory<=4)
 document.documentElement.classList.toggle('touch107',touch)
 document.documentElement.classList.toggle('lean107',lean)
 window.mobile107={touch,lean,compressedCars:0,detail:0}
})()

