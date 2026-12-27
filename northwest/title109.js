// The complete title precedes the game bundles in the initial document.
;(() => {
  'use strict'
  const byId = id => document.getElementById(id)
  const pane=byId('depart56'), meter=byId('progress56'), issue=byId('issue56')
  const screen=byId('title77')
  for (const a of screen.querySelectorAll('a')) {
    a.target='_blank'
    a.rel='noopener noreferrer'
  }
  byId('source77').disabled=false
  const play = byId('play77'), source = byId('source77'), rights = byId('rights77')
  const percent = byId('pct77'), fill = byId('fill77')
  let finish, ready = false, started = false
  const start = new Promise(resolve => { finish = resolve })
  const listeners = new AbortController()
  const observer = new MutationObserver(sync)
  observer.observe(meter, {attributes:true, attributeFilter:['aria-valuenow']})
  for (const el of [issue,pane]) observer.observe(el, {attributes:true, attributeFilter:['hidden']})

  function sync() {
    if (pane.hidden || !issue.hidden) {
      observer.disconnect()
      listeners.abort()
      if (rights.open) rights.close()
      screen.remove()
      return
    }
    const n = ready ? 100 : Math.min(99, Number(meter.getAttribute('aria-valuenow')) || 0)
    percent.textContent = n + '%'
    fill.style.transform = 'scaleX(' + n / 100 + ')'
  }
  source.onclick = () => rights.showModal()
  byId('back77').onclick = () => rights.close()
  rights.onclose = () => { if (source.isConnected) source.focus({preventScroll:true}) }
  play.onclick = () => {
    if (!ready || started || rights.open || !issue.hidden) return
    started = true
    play.disabled = source.disabled = true
    listeners.abort() // Give the existing vehicle chooser its original keyboard bindings.
    finish()
  }
  function guard(e) {
    if (started || pane.hidden || !issue.hidden) return
    e.stopImmediatePropagation()
    if (e.type !== 'keydown' || e.ctrlKey || e.altKey || e.metaKey) return
    if (rights.open) {
      if (e.key === 'Escape') { e.preventDefault(); rights.close() }
      return
    }
    if (e.key === 'Tab') {
      e.preventDefault()
      const next = !ready || document.activeElement === play ||
        (e.shiftKey && document.activeElement !== source) ? source : play
      next.focus({preventScroll:true})
    }
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      if (!e.repeat) (document.activeElement === source ? source : play).click()
    }
  }
  for (const event of ['keydown','keyup']) window.addEventListener(event,guard,{capture:true,signal:listeners.signal})
  window.title77 = {ready() {
    ready = true
    sync()
    if (!started && issue.hidden) play.disabled = false
    return start
  }}
  sync()
})()

