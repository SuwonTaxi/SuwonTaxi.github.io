window.cabStyle54=(()=>{
  const key="suwon.review.cab54",names={classic:'기존 차체',nf:'NF',dn8:'DN8'}
  let wanted='classic',current='classic',pending=false,instance=null,message='',generation=0
  try{const v=localStorage.getItem(key);if(Object.hasOwn(names,v))wanted=v}catch{}
  function allowed(car){return car?.code==='K015'&&car.seats<=4}
  function controls(car,locked,action){
    const ok=allowed(car)
    const buttons=Object.keys(names).map(k=>action('look54-'+k,names[k]+(ok&&k===current?' · 선택됨':''),!ok||locked||pending||k===current,ok&&k===current?'on':'')).join('')
    const status=!ok?'LPG 세단을 선택하면 외관을 바꿀 수 있어요.':pending?'외관을 불러오는 중…':locked?'빈 차로 정차해 주세요.':message||'운행 성능과 연료는 선택한 차의 설정을 유지해요.'
    return '<section class="look54"><div class="flex"><strong>택시 외관</strong>'+buttons+'</div><small role="status">'+status+'</small></section>'
  }
  function refresh(){
    const dlg=document.querySelector('#fleetDesk37')
    if(dlg?.open&&dlg.querySelector('.look54'))dlg.dispatchEvent(new Event('refresh54'))
  }
  async function set(choice,save){
    const seq=++generation
    pending=choice!=='classic';message=''
    try{
      let replacement=null
      if(pending){
        replacement=await window.vehicles54.load(T,choice)
        if(seq!==generation){replacement.dispose();return}
        // Match the unified 4.882 m collision envelope with 1 mm clearance at each bumper.
        replacement.root.scale.setScalar(Math.min(1,4.880/replacement.dimensions.length))
        replacement.root.visible=false;scene.add(replacement.root)
      }
      if(instance){scene.remove(instance.root);instance.dispose()}
      instance=replacement;current=choice
      if(save){
        wanted=choice;message=names[choice]+' 외관이 적용됐어요. C 키로 외부 시점을 확인하세요.'
        try{localStorage.setItem(key,choice)}catch{message='적용됐지만 다음 접속까지 저장할 수 없어요.'}
      }
      if(typeof inside!=='undefined')taxi.visible=!inside&&!instance
    }catch(e){
      if(seq===generation){message='불러오지 못해 현재 외관을 유지했어요. 다시 시도해 주세요.';console.error('cab54',e)}
    }finally{if(seq===generation){pending=false;queueMicrotask(refresh)}}
  }
  function choose(k,car){
    if(!pending&&allowed(car)&&Object.hasOwn(names,k)&&k!==current)set(k,true)
  }
  function tune(car){
    const next=allowed(car)?wanted:'classic'
    if(next!==current||pending)set(next,false)
  }
  function sync(lift){
    taxi.visible=!inside&&!instance
    if(!instance)return
    instance.root.visible=!inside
    instance.root.position.copy(taxi.position);instance.root.position.y-=.045
    instance.root.quaternion.copy(taxi.quaternion)
    instance.update(0,drive.steering(),!!keys.Space||((keys.ArrowDown||keys.KeyS)&&drive.speed()>.15),sky.material.uniforms.night37.value>.35)
  }
  function tick(distance,steer){
    instance?.update(distance/instance.root.scale.x,steer,!!keys.Space||((keys.ArrowDown||keys.KeyS)&&drive.speed()>.15),sky.material.uniforms.night37.value>.35)
  }
  return {choose,tune,controls,sync,tick,get busy(){return pending},get selected(){return current},get asset(){return instance},get warning(){return message}}
})()
