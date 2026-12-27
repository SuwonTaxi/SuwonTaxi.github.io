// Touch sends the same inputs as cab37. No separate movement or trip state.
;(() => {
  'use strict'
  const force = new URLSearchParams(location.search).get('touch')
  if (force === '0' || (force !== '1' && !window.mobile107?.touch)) return
  document.documentElement.classList.add('touch107')
  const $ = id => document.getElementById(id)
  const boot = $('depart56')
  let paused = false, inside = true, pad, promptAction = ''

  // cab37 calls this before writing the HUD, so the live region changes only once.
  const messages = new Map([
    ['Enter 다음 콜', '☰ 새 콜'],
    ['M 지도', '운행 지도'],
    ['자유주행　·　Enter 다음 콜　/　M 지도', '자유주행 · 메뉴에서 새 콜을 받으세요'],
    ['W 가속　·　Space 정차　·　M 운행 지도', '왼손으로 방향을 잡고 오른손으로 가속하세요'],
    ['정차 완료 · F 주유', '정차 완료 · 주유 가능'],
    ['주유 구역에서 정차 후 F', '주유면 안에 차를 세우세요'],
    ['주유소 경로 안내　·　펌프에서 F', '주유소 안내 · 펌프 앞에 정차하세요'],
    ['F　주유하기', '주유하기'],
    ['연료 소진　·　F 긴급 연료', '연료 소진 · 긴급 연료'],
  ])
  window.touchText107 = (text, stop, cabin) => {
    if (typeof stop !== 'boolean') return messages.get(text) ?? text
    if (stop !== paused || cabin !== inside) {
      paused = stop
      inside = cabin
      syncMode()
    }
    const boarding = text.startsWith('Space 승강장 승차')
    const fuel = text === 'F　주유하기' || text.includes('F 긴급 연료') || text.includes('F 주유소')
    const action = !text || stop ? '' : boarding ? 'Space' : fuel ? 'fuel' : ''
    if (action !== promptAction) {
      promptAction = action
      const prompt = $('prompt37')
      if (action) {
        prompt.setAttribute('role','button')
        prompt.tabIndex = 0
      } else {
        prompt.setAttribute('role','status')
        prompt.removeAttribute('tabindex')
      }
    }
    if (boarding) return '승강장 승객 태우기'
    if (messages.has(text)) return messages.get(text)
    if (text.includes('R 복귀')) return text.replace('R 복귀','☰ 복귀')
    return fuel ? text.replace('F 주유소','주유소 찾기') : text
  }

  const fingers = new Map(), held = new Map(), physical = new Set()
  const key = code => code === 'Space' ? ' ' : code.startsWith('Key') ? code.slice(3).toLowerCase() : code
  const send = (code, down) => window.dispatchEvent(new KeyboardEvent(
    down ? 'keydown' : 'keyup', {code, key:key(code), bubbles:true, cancelable:true}
  ))
  function tap(code) {
    if (held.has(code) || physical.has(code)) return
    send(code, true)
    send(code, false)
  }
  function press(finger, button) {
    if (finger.current === button) return
    const prev = finger.current
    if (prev) {
      const code = prev.dataset.drive107
      const count = held.get(code) - 1
      if (count) held.set(code, count)
      else {
        held.delete(code)
        prev.setAttribute('aria-pressed', 'false')
        if (!physical.has(code)) send(code, false)
      }
    }
    finger.current = button
    if (button) {
      const code = button.dataset.drive107
      const count = held.get(code) || 0
      held.set(code, count + 1)
      if (!count) {
        button.setAttribute('aria-pressed', 'true')
        if (!physical.has(code)) send(code, true)
      }
    }
  }
  function release(id) {
    const finger = fingers.get(id)
    if (!finger) return
    fingers.delete(id)
    press(finger, null)
    if (finger.origin.hasPointerCapture(id)) finger.origin.releasePointerCapture(id)
  }
  function clear() {
    for (const id of fingers.keys()) release(id)
  }
  function syncMode() {
    if (!pad) return
    pad.inert = paused
    const request = $('request107')
    if (request) request.disabled = paused
    pad.classList.toggle('outside107', !inside)
    if (paused) clear()
    if (!inside) for (const [id, f] of fingers) {
      if (f.origin.classList.contains('look107')) release(id)
    }
  }
  function syncDialog() {
    pad.hidden = !!document.querySelector('dialog[open]') || !!(boot && !boot.hidden)
    if (pad.hidden) clear()
  }
  function available() {
    return !document.hidden && !pad.hidden && !paused && !window.cab37?.blocked?.()
  }
  function down(e) {
    const button = e.target.closest('[data-drive107]')
    if (!button || e.button !== 0 || !available()) return
    e.preventDefault()
    release(e.pointerId)
    // Slide from left to right or gas to brake without lifting. Reverse and
    // shoulder checks must be deliberate, never triggered by sliding off a pedal.
    const zones = Array.from(button.parentNode.querySelectorAll('[data-drive107]'))
      .filter(b => b.dataset.row === button.dataset.row)
      .map(b => ({button:b, rect:b.getBoundingClientRect()}))
    const finger = {origin:button, current:null, zones}
    fingers.set(e.pointerId, finger)
    // Window-level up/cancel listeners also cover webviews without capture.
    try { button.setPointerCapture(e.pointerId) } catch {}
    press(finger, button)
  }
  function move(e) {
    const finger = fingers.get(e.pointerId)
    if (!finger) return
    if (!e.buttons || !available()) return release(e.pointerId)
    const {clientX:x, clientY:y} = e
    const hit = (r, p) => x >= r.left - p && x <= r.right + p && y >= r.top - p && y <= r.bottom + p
    const target = finger.zones.find(z => hit(z.rect,0)) ||
      finger.zones.find(z => finger.current === z.button && hit(z.rect,12))
    press(finger, target?.button || null)
  }

  const svg = path => '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">' + path + '</svg>'
  const eye = svg('<path d="M2 12Q6 5 12 5T22 12Q18 19 12 19T2 12Z"/><circle cx="12" cy="12" r="3"/>')
  function button(code, row, aria, icon, caption = '') {
    return '<button type="button" class="'+row+'107" data-row="'+row+'" data-drive107="'+code+'" aria-label="'+aria+'" aria-pressed="false">'+icon+caption+'</button>'
  }
  function setup() {
    const prompt = $('prompt37'), menu = $('options77')
    if (!menu || !prompt || pad) return
    pad = document.createElement('div')
    pad.id = 'drive107'
    pad.innerHTML =
      '<div class="steer107" role="group" aria-label="시야와 조향">' +
        button('KeyZ','look','운전석에서 왼쪽 보기',eye,'왼쪽') +
        button('KeyX','look','운전석에서 오른쪽 보기',eye,'오른쪽') +
        button('ArrowLeft','turn','왼쪽 조향',svg('<path d="m15 5-7 7 7 7"/>')) +
        button('ArrowRight','turn','오른쪽 조향',svg('<path d="m9 5 7 7-7 7"/>')) +
      '</div><div class="pedals107" role="group" aria-label="주행 페달">' +
        button('ArrowDown','reverse','후진',svg('<path d="M12 4v16m-7-7 7 7 7-7"/>'),'후진') +
        button('Space','pedal','제동 및 승강장 승차',svg('<circle cx="12" cy="12" r="7"/><path d="M4.4 4a11 11 0 0 0 0 16M19.6 4a11 11 0 0 1 0 16M10 9v6m4-6v6"/>'),'제동') +
        button('ArrowUp','pedal','가속',svg('<path d="m5 12 7-7 7 7M5 20l7-7 7 7"/>'),'가속') +
      '</div>'
    $('cab').append(pad)
    pad.addEventListener('contextmenu', e => e.preventDefault())
    pad.addEventListener('pointerdown', down)
    window.addEventListener('pointermove', move, true)
    for (const type of ['pointerup','pointercancel','lostpointercapture']) {
      window.addEventListener(type, e => release(e.pointerId), true)
    }
    for (const type of ['blur','pagehide','resize','orientationchange']) {
      window.addEventListener(type, () => { clear(); if (type !== 'resize') physical.clear() })
    }
    document.addEventListener('visibilitychange', () => { clear(); physical.clear() })
    // A physical keyboard can still be used on tablets and convertible laptops.
    window.addEventListener('keydown', e => {
      if (e.isTrusted && !e.altKey && !e.ctrlKey && !e.metaKey) physical.add(e.code)
    })
    window.addEventListener('keyup', e => {
      if (!e.isTrusted) return
      physical.delete(e.code)
      if (held.has(e.code) && available()) send(e.code,true)
    })
    menu.addEventListener('click',clear)
    const observer = new MutationObserver(syncDialog)
    for (const dialog of document.querySelectorAll('dialog')) observer.observe(dialog, {attributes:true, attributeFilter:['open']})
    if (boot) observer.observe(boot, {attributes:true, attributeFilter:['hidden']})
    syncDialog()
    syncMode()
    for (const [id, text, desc, code] of [
      ['next107','새 콜','새 콜 받기 또는 운행 지도 열기','Enter'],
      ['detour107','우회','정체 구간 우회 경로 찾기','KeyJ'],
      ['recover107','복귀','가까운 도로로 복귀','KeyR']
    ]) {
      const item = document.createElement('button')
      item.type = 'button'
      item.id = id
      item.textContent = text
      item.setAttribute('aria-label',desc)
      item.onclick = () => { clear(); tap(code); item.blur() }
      menu.before(item)
    }
    // T can request a dispatch before the next scheduled offer. Never let a
    // late tap on "find" accept an offer that appeared under the same finger.
    const phone = $('dispatch57')
    if (phone) {
      const request = document.createElement('button')
      request.type = 'button'
      request.id = 'request107'
      request.disabled = paused
      request.textContent = '콜 찾기'
      request.onclick = () => {
        const mode = window.cab37?.phone?.mode
        if (available() && (mode === 'waiting' || mode === 'street')) tap('KeyT')
        request.blur()
      }
      phone.append(request)
    }
    function activatePrompt() {
      if (!promptAction || pad.hidden || document.hidden) return
      if (promptAction === 'Space') { if (available()) tap('Space') }
      else $(promptAction).click()
      prompt.blur()
    }
    prompt.addEventListener('click',activatePrompt)
    prompt.addEventListener('keydown', e => {
      if (!promptAction || !['Space','Enter'].includes(e.code)) return
      e.preventDefault()
      e.stopPropagation()
      if (!e.repeat) activatePrompt()
    })
    // The input targets stay in place even when the player changes camera.
    $('fuel').setAttribute('aria-label','연료 잔량과 주유소')
    const guide = $('guide55')
    if (guide) {
      for (const paragraph of guide.querySelectorAll(':scope > p')) {
        paragraph.textContent = paragraph.textContent
          .replace('T를 누르거나 콜 수락을 클릭하세요.', '콜 수락을 누르세요.')
          .replace('V 차고에서','☰ 메뉴의 차고에서')
          .replace('C로 확인할 수 있어요.', '시점 버튼으로 확인할 수 있어요.')
          .replace('PC 키보드용 · ', '')
          .replace('M 운행 지도에서','운행 지도에서')
          .replace('주행 중 J를 누르면','☰ 메뉴에서 우회를 누르면')
      }
      const how = document.createElement('p')
      how.id = 'how107'
      how.textContent = '왼쪽 화살표로 방향을 잡으면서 가속이나 제동을 누르세요. 후진하려면 먼저 멈추세요. 운전석에서는 눈 모양을 누르는 동안 옆을 볼 수 있어요. 승강장에서는 승객 태우기 안내를 누르세요. 연료 표시를 누르면 주유소를 찾을 수 있어요. 차가 걸렸다면 ☰ 메뉴에서 복귀를 누르세요.'
      guide.prepend(how)
    }
  }
  if (!boot || boot.hidden) setup()
  else {
    const ready = new MutationObserver(() => {
      if (!boot.hidden) return
      ready.disconnect()
      setup()
    })
    ready.observe(boot,{attributes:true, attributeFilter:['hidden']})
  }
})()
