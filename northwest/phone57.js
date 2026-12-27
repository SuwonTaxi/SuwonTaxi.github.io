// A non-modal driving HUD. Dispatch, the meter, and timekeeping stay in cab37.
;(() => {
  'use strict'
  const names = {waiting:'콜 대기 중', street:'콜 대기 중', offer:'새로운 콜', pickup:'승차지 이동 중', ride:'승객 탑승 중', detour:'주유소 경유', off:'콜 꺼짐'}
  const hints = {
    waiting:'새 콜이 도착하면 여기서 확인하세요.',
    street:'도로에서 승객을 태우거나 새 콜을 받을 수 있어요.',
    off:'콜을 켜면 근처 승객의 요청을 받아볼 수 있어요.',
    pickup:'노란 승차 구역에서 맨 오른쪽 차로에 멈춰 주세요.',
    ride:'청록색 하차 구역에서 맨 오른쪽 차로에 멈춰 주세요.',
    detour:'주유 후 운행 안내를 다시 시작합니다.'
  }
  function create({accept, skip, toggle}) {
    const ui = document.createElement('aside')
    ui.id = 'dispatch57'
    ui.hidden = true
    ui.setAttribute('aria-label','운행용 휴대폰')
    ui.innerHTML = `
      <div class="d57-bar" aria-hidden="true">
        <span data-ui="time"></span><i></i>
        <svg width="40" height="12" viewBox="0 0 40 12" fill="currentColor">
          <path d="M0 8h2.2v3H0zm3.5-2h2.2v5H3.5zM7 3.5h2.2V11H7zm3.5-2h2.2V11h-2.2z"/>
          <rect x="20" y="2" width="16" height="8.5" rx="2" fill="none" stroke="currentColor"/>
          <rect x="21.5" y="3.5" width="11.5" height="5.5" rx="1"/><rect x="37.5" y="4.5" width="1.3" height="3.5" rx=".6"/>
        </svg>
      </div>
      <button type="button" class="d57-top" data-call57="toggle" aria-controls="d57-route">
        <svg class="d57-phone" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">
          <rect x="5.5" y="2" width="13" height="20" rx="3.3"/><path d="M10 5h4M11 19h2"/>
          <path class="d57-radio" d="M2.6 8A9.5 9.5 0 0 0 2.6 16M21.4 8a9.5 9.5 0 0 1 0 8"/>
        </svg>
        <strong data-ui="title" aria-live="polite"></strong>
        <span class="d57-count" data-ui="timer"></span>
        <svg class="d57-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 10 5-5 5 5"/></svg>
      </button>
      <div id="d57-route">
        <div class="d57-progress" data-ui="track" aria-hidden="true"><i data-ui="fill"></i></div>
        <div class="d57-points" data-ui="points">
          <div><small>승차 <b data-ui="pickupDistance"></b></small><strong data-ui="pickup"></strong></div>
          <div><small>하차 <b data-ui="tripDistance"></b></small><strong data-ui="destination"></strong></div>
        </div>
        <div class="d57-fare" data-ui="summary"><span data-ui="fareLabel"></span><strong data-ui="fare"></strong></div>
        <p data-ui="hint"></p>
      </div>
      <button type="button" class="d57-skip" data-call57="skip"></button>
      <button type="button" class="d57-take" data-call57="accept"><kbd>T</kbd>콜 수락</button>
      <div class="d57-home" aria-hidden="true"></div>`
    const fields = Object.fromEntries([...ui.querySelectorAll('[data-ui]')].map(el=>[el.dataset.ui,el]))
    const buttons = Object.fromEntries([...ui.querySelectorAll('[data-call57]')].map(el=>[el.dataset.call57,el]))
    const actions = {accept,skip,toggle}
    for (const [key,button] of Object.entries(buttons)) {
      button.addEventListener('mousedown', e=>e.preventDefault())
      button.onclick = () => {
        if (ui.hidden || button.hidden || button.disabled) return
        button.blur()
        actions[key]()
      }
    }
    const cab = document.getElementById('cab') || document.body
    cab.append(ui)
    // Avoid the speed HUD whether it is anchored at the top or bottom.
    const boxes = ['.speedbox','.controls','.bank','.ride','#prompt37','.mapbox'].map(sel=>cab.querySelector(sel)).filter(Boolean)
    function layout(){
      const w = window.innerWidth, h = window.innerHeight
      const margin = Math.min(26, Math.max(12,w*.0145))
      const width = Math.round(Math.min(270, Math.max(w<560?215:227, w*.19)))
      let top = margin, bottom = h-margin
      for (const el of boxes){
        const r = el.getBoundingClientRect()
        if(r.width===0||r.right<=w-margin-width-5)continue
        if(r.y+r.height/2<h*.5) top=Math.max(top,r.bottom+10)
        else bottom=Math.min(bottom,r.top-10)
      }
      const gap = Math.max(1,Math.floor(bottom-top))
      ui.style.setProperty('--d57-width',width+'px')
      ui.style.setProperty('--d57-floor',Math.max(margin,Math.ceil(h-bottom))+'px')
      ui.dataset.size = gap>=426?'tall':gap>=343?'normal':gap>=253?'short':gap>=173?'mini':'tiny'
    }
    const observer = new ResizeObserver(layout)
    for (const el of boxes) observer.observe(el)
    window.addEventListener('resize',layout)
    layout()
    const write = (field,txt) => {
      txt = String(txt??'')
      if (field.textContent!==txt) field.textContent=txt
    }
    const show = (el,on) => {if (el.hidden===!!on) el.hidden=!on}
    let previous='',prevExpanded,prevDisabled,prevSeconds,prevLimit
    function draw(state){
      show(ui,!state.hidden)
      if(state.hidden)return
      const {mode,expanded,disabled} = state
      const offer=mode==='offer', idle=mode==='street'||mode==='waiting'||mode==='off'
      if(mode!==previous||expanded!==prevExpanded) {
        previous=mode;prevExpanded=expanded
        ui.dataset.mode=mode
        ui.classList.toggle('d57-open',!!expanded)
        write(fields.title,offer&&!expanded?'새 콜':names[mode]||'수원택시')
        buttons.toggle.setAttribute('aria-expanded',String(!!expanded))
        buttons.toggle.title=expanded?'휴대폰 접기':'휴대폰 열기'
        show(fields.timer,offer)
        show(fields.track,offer)
        show(buttons.skip,expanded&&(offer||idle))
        write(buttons.skip,offer?'넘기기':mode==='off'?'콜 받기 켜기':'콜 받기 끄기')
        show(buttons.accept,offer)
        write(fields.fareLabel,mode==='ride'?'미터 요금':'예상 요금')
      }
      if(disabled!==prevDisabled) {
        prevDisabled=disabled
        for (const el of Object.values(buttons)) el.disabled=!!disabled
      }
      if(offer&&(prevSeconds!==state.seconds||prevLimit!==state.limit)){
        prevSeconds=state.seconds;prevLimit=state.limit
        const t=Math.max(0,Math.ceil(state.seconds||0))
        write(fields.timer,t+'초')
        fields.fill.style.transform='scaleX('+Math.min(1,t/Math.max(1,state.limit||1))+')'
        ui.classList.toggle('d57-urgent',t<=5)
      }
      if(!expanded)return
      write(fields.time,state.clock)
      const route=!!(state.pickup&&state.destination)
      show(fields.points,route)
      if(route) for(const key of ['pickupDistance','tripDistance','pickup','destination'])write(fields[key],state[key])
      show(fields.summary,!!state.fare)
      if(state.fare)write(fields.fare,state.fare)
      const hint=state.status&&state.status!==names[mode]?state.status:hints[mode]
      show(fields.hint,!!hint)
      write(fields.hint,hint)
    }
    return {draw}
  }
  window.phone57=Object.freeze({create})
})()
