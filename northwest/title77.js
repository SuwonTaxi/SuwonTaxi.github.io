// Optional front door. load56 still owns all loading, failures and the final launch.
;(() => {
  'use strict'
  // Keep attribution accessible on every entry point, including a cold start.
  const byId = id => document.getElementById(id)
  const pane = byId('depart56'), meter = byId('progress56'), issue = byId('issue56')
  if (!pane || !meter || !issue || !issue.hidden || byId('title77')) return

  const screen = document.createElement('section')
  screen.id = 'title77'
  screen.setAttribute('aria-labelledby', 'wordmark77')
  screen.innerHTML = `
    <div class="launch77">
      <div class="tag77" lang="en"><svg viewBox="0 0 48 18" aria-hidden="true"><path fill="currentColor" d="M5 0h9l-2.5 9H2.5zm18 0h9l-2.5 9h-9zm18 0h7l-2.5 9h-7zM11.5 9h9L18 18H9zm18 0h9L36 18h-9z"/></svg>SUWON TAXI</div>
      <h1 id="wordmark77"><span>수원</span><span>택시</span></h1>
      <div class="action77">
        <button id="play77" type="button" disabled>
          <span class="loading77">운행 준비 중 <b id="pct77">0%</b></span>
          <span class="ready77"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4Q5 1 8 3L21 11Q23 12 21 13L8 21Q5 23 5 20Z" fill="currentColor"/></svg>게임 시작</span>
          <i id="fill77" aria-hidden="true"></i>
        </button>
        <button id="source77" type="button" aria-haspopup="dialog" aria-controls="rights77"><span>저작권 및 출처</span><small lang="en">© OpenStreetMap contributors · ODbL</small></button>
      </div>
    </div>
    <dialog id="rights77" aria-labelledby="rightsTitle77">
      <button type="button" id="back77" autofocus><span aria-hidden="true">←</span> 돌아가기</button>
      <h2 id="rightsTitle77">저작권 및 출처</h2>
      <p>수원의 지형과 도로를 게임에 맞게 가공했습니다. 실제 교통 안내에 사용할 수 없습니다.</p>
      <dl>
        <dt>지도·건물</dt>
        <dd><a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors · ODbL 1.0</a><br>
          © Overture Maps Foundation 및 기여자 · 국토교통부 GIS건물통합정보<br>
          Qian Shi 외, 동아시아 건물 윤곽 · CC BY 4.0</dd>
        <dt>지형·교통</dt>
        <dd>Copernicus DEM GLO-30 · 수원시 횡단보도 및 신호등 자료<br>게임의 경사와 신호 주기는 실제와 다를 수 있습니다.<br><span lang="en">produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.</span><br><span class="dem86">법령 또는 위임에 따라 코페르니쿠스 프로그램을 담당하는 기관은 Copernicus WorldDEM-30의 어떠한 사용에 대해서도 책임을 지지 않습니다.</span><br><a target="_blank" rel="noopener noreferrer" href="https://dataspace.copernicus.eu/sites/default/files/media/files/2025-06/copernicus_contributing_mission_data_access_v2_cop_dem_licenses.pdf#page=23">WorldDEM-30 이용 조건 제6조</a> · 대조 자료 <a target="_blank" rel="noopener noreferrer" href="https://earth.jaxa.jp/en/data/policy/">Credit: AW3D30 (JAXA)</a> / Mapzen Skadi<br><span class="dem87">지형 보정 · <a target="_blank" rel="noopener noreferrer" href="https://zenodo.org/records/18887460">GEDTM30 v1.2</a> © Yu-Feng Ho, Tomislav Hengl / OpenLandMap · <a target="_blank" rel="noopener noreferrer" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. 수원 일대를 잘라 재표본화하고 경사를 조정해 기존 지형과 결합했습니다. 도로 실측값과 다를 수 있습니다.<br>추가 대조 자료 · ASTER GDEM is a product of METI and NASA.</span><br><span class="dem88">종단경사 참고 · <a target="_blank" rel="noopener noreferrer" href="https://www.data.go.kr/data/15064246/fileData.do">한국도로공사 노선별 종단선형 현황</a> 및 <a target="_blank" rel="noopener noreferrer" href="https://www.data.go.kr/data/15164206/fileData.do">이정 좌표</a>. 게임용으로 위치와 경사를 근사했습니다.<br>지형 교차 검토 · NASA JPL NASADEM_HGT V001, OpenTopography, NASA ICESat-2 ATL08, © ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>.</span><br><span class="dem89">지면 높이 · <a target="_blank" rel="noopener noreferrer" href="https://developers.google.com/earth-engine/datasets/catalog/projects_climate-and-sustainability_assets_gem-15_v1_1">GEM-15 v1.1</a> (Google Research). This dataset is produced by Google. 지형 원자료를 좌표 변환하고 높이와 경사를 보간한 뒤 게임용 지형에 맞게 조정했습니다. 시가화 비교 · <a target="_blank" rel="noopener noreferrer" href="https://download.geoservice.dlr.de/WSF2019/">World Settlement Footprint 2019</a>, © DLR. 두 자료 모두 <a target="_blank" rel="noopener noreferrer" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. DLR은 사용으로 인한 손해에 책임을 지지 않습니다. 도로 노면 실측값이 아니며 실제 운전이나 길 안내에 사용할 수 없습니다.</span></dd>
        <dt>차량·그래픽</dt>
        <dd>사용자 제작 차량 · 자체 제작 재질 · Poly Haven · CC0<br>시작 화면의 배경은 AI로 제작했습니다.</dd>
        <dt>기술·글꼴</dt>
        <dd><a href="licenses55.txt">Three.js · MIT</a> · fflate · meshoptimizer · MIT<br>나눔고딕 · OFL</dd>
      </dl>
      <footer><a href="sources.html">전체 출처와 가공 지도 자료 ↗</a><a href="vehicle-licenses56.txt">차량·소프트웨어 이용 조건 ↗</a></footer>
    </dialog>`
  const base = new URL('.', document.currentScript.src)
  for (const a of screen.querySelectorAll('a')) {
    a.href = new URL(a.getAttribute('href'), base).href
    a.target = '_blank'
    a.rel = 'noopener noreferrer'
  }
  const more = byId('fullCredits107')
  if (more) { const modal=screen.querySelector('#rights77'); modal.insertBefore(more,modal.querySelector('footer')); more.hidden=false }
  pane.appendChild(screen)
  pane.classList.add('titleMode77')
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
      pane.classList.remove('titleMode77')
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

