// Only the active model is submitted to the preview renderer. Its geometry belongs to body56.
;(() => {
 'use strict'
 let session = null
 const won = value => Math.round(value).toLocaleString('ko-KR') + '원'
 const number = value => String(value).padStart(2, '0')
 const node = (tag, text, name) => {
   const el = document.createElement(tag)
   if (name) el.className = name
   if (text != null) el.textContent = text
   return el
 }
 function swatch(id, taxi, color) {
   const paint = window.own54?.colors?.(id, taxi)?.[color]
   const tone = x => x?.baseColorFactor && '#' + new THREE.Color().fromArray(x.baseColorFactor).getHexString()
   const a = tone(paint?.paint), b = tone(paint?.paint2)
   return a && b ? 'linear-gradient(135deg,' + a + ' 50%,' + b + ' 50%)' : a || 'transparent'
 }

 function studio(container) {
   const T = window.THREE
   const renderer = new T.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
   const canvas = renderer.domElement
   canvas.tabIndex = 0
   canvas.setAttribute('aria-label','차량 미리보기. 좌우로 드래그하거나 방향키로 회전하세요.')
   container.prepend(canvas)
   const scene = new T.Scene(), camera = new T.PerspectiveCamera(27, 1, .08, 100)
   const light = (color, amount, x, y, z) => {
     const lamp = new T.DirectionalLight(color, amount)
     lamp.position.set(x,y,z)
     scene.add(lamp)
   }
   scene.add(new T.HemisphereLight(0xeef6ff, 0xbecee0, 1.65))
   light(0xffedda, 2.16, -3, 5, -4)
   light(0xc0e1ff, 1.6, 3, 2, 3)
   light(0xfff4ef, .55, 1, 2, -3)

   // A soft contact shadow, sized from this model. No scene or image fetch.
   const map = document.createElement('canvas')
   map.width = 256; map.height = 512
   const ctx = map.getContext('2d')
   ctx.fillStyle = '#061424'
   ctx.filter = 'blur(22px)'
   ctx.fillRect(42, 54, 172, 404)
   ctx.globalAlpha = .65
   ctx.filter = 'blur(7px)'
   ctx.fillRect(43, 68, 170, 370)
   const texture = new T.CanvasTexture(map)
   texture.colorSpace = T.SRGBColorSpace
   const shadow = new T.Mesh(new T.PlaneGeometry(1,1),
     new T.MeshBasicMaterial({map:texture, opacity:.86, transparent:true, depthWrite:false}))
   shadow.rotation.x = -Math.PI/2
   shadow.renderOrder = -1
   scene.add(shadow)

   const bounds = new T.Box3(), size = new T.Vector3(), target = new T.Vector3()
   let group, modelKey, width = 0, height = 0, pending = 0, angle = -.90, drag
   // Three attaches renderer-specific disposal listeners to each geometry and material.
   // Keep those listeners off the persistent game objects. Only wrappers are local,
   // all indices and vertex attributes still reference the pack's original buffers.
   const geometries = new Map(), materials = new Map()
   function bindPreview(mesh, withGeometry) {
     if (!mesh.isMesh) return
     const source = mesh.material
     if (!materials.has(source)) {
       const copy = source.clone()
       copy.onBeforeCompile = source.onBeforeCompile
       materials.set(source, copy)
     }
     mesh.material = materials.get(source)
     if (!withGeometry) return
     const raw = mesh.geometry
     if (!geometries.has(raw)) {
       const geometry = new T.BufferGeometry()
       for (const [key, attr] of Object.entries(raw.attributes)) geometry.setAttribute(key, attr)
       geometry.setIndex(raw.index)
       geometry.boundingSphere = raw.boundingSphere
       geometry.boundingBox = raw.boundingBox
       geometries.set(raw, geometry)
     }
     mesh.geometry = geometries.get(raw)
   }
   function removeModel() {
     if (group) scene.remove(group)
     for (const item of geometries.values()) item.dispose()
     geometries.clear()
   }
   function render() {
     pending = 0
     if (!group || !width || !height) return
     const reach = Math.hypot(size.x, size.z), tilt = .206
     const v = Math.tan(camera.fov * Math.PI/360)
     // Frame the whole vehicle even on narrow screens and long coaches.
     const distance = Math.max(reach*.56/(camera.aspect*v) + reach*.12,
                               (size.y*.56 + reach*.12)/v + reach*.14)
     camera.position.set(
       target.x + Math.sin(angle) * distance * Math.cos(tilt),
       target.y + Math.sin(tilt) * distance,
       target.z - Math.cos(angle) * distance * Math.cos(tilt))
     camera.lookAt(target)
     renderer.render(scene, camera)
   }
   function update() {
     if (!pending) pending = requestAnimationFrame(render)
   }
   function fit() {
     width = container.clientWidth; height = container.clientHeight
     if (!width || !height) return
     renderer.setPixelRatio(Math.min(devicePixelRatio || 1,mobile107.lean?1:1.7))
     renderer.setSize(width, height, false)
     camera.aspect = width/height
     camera.updateProjectionMatrix()
     update()
   }
   const observer = new ResizeObserver(fit)
   observer.observe(container)
   canvas.onpointerdown = e => {
     if (!e.isPrimary || e.button !== 0) return
     canvas.setPointerCapture(e.pointerId)
     drag = {x:e.clientX, start:angle}
   }
   canvas.onpointermove = e => {
     if (!drag || !canvas.hasPointerCapture(e.pointerId)) return
     angle = drag.start - (e.clientX - drag.x) * 2 * Math.PI / width
     update()
   }
   canvas.onlostpointercapture = () => { drag = null }
   canvas.onkeydown = e => {
     if (e.key === 'Home') angle = -.90
     else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') angle += e.key === 'ArrowRight' ? .27 : -.27
     else return
     e.preventDefault()
     update()
   }
   return {
     show(item, taxi, color) {
       const key = item.id + '/' + taxi
       if (key === modelKey) {
         window.body56.paint(group, color)
         group.traverse(mesh => bindPreview(mesh, false))
         update()
         return
       }
       const next = window.body56.make(item.id, taxi, color, false)
       removeModel()
       next.traverse(mesh => bindPreview(mesh, true))
       scene.add(group = next)
       modelKey = key
       bounds.setFromObject(group)
       bounds.getSize(size)
       bounds.getCenter(target)
       shadow.position.set(target.x, bounds.min.y - .006, target.z)
       shadow.scale.set(size.x * 1.55, size.z * 1.26, 1)
       fit()
     },
     view(value) { angle = value; update() },
     dispose() {
       observer.disconnect()
       cancelAnimationFrame(pending)
       removeModel()
       for (const item of materials.values()) item.dispose()
       materials.clear()
       scene.clear()
       texture.dispose()
       shadow.material.dispose()
       shadow.geometry.dispose()
       renderer.dispose()
       renderer.forceContextLoss()
       canvas.remove()
     }
   }
 }

 function open(options) {
   if (session) return false
   const {starter, items, civil=[], cash=0, locked=false, selected, choose, close} = options
   const dlg = node('dialog')
   dlg.id = 'showroom56'
   dlg.setAttribute('aria-labelledby','showroomTitle56')
   dlg.classList.toggle('s56-first', !!starter)
   dlg.innerHTML = `
     <header>
       <div class="s56-logo">
         <svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M4 20v-2l3-1 3-7h16l3 7 3 1v10h-4v-3H8v3H4zM8 17h20M15 7h6M9 21h2m14 0h2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
         <h2 id="showroomTitle56"></h2>
       </div>
       <nav aria-label="차량 종류"><button data-mode="taxi">택시 <b></b></button><button data-mode="civil">일반 차량 <b></b></button></nav>
       <span class="s56-balance"></span>
       <button data-close aria-label="차량 목록 닫기">×</button>
     </header>
     <div class="s56-main">
       <section aria-label="차량 보기">
         <div class="s56-stand">
           <div class="s56-top">
             <div><small></small><h3 aria-live="polite"></h3></div>
             <div class="s56-turn" aria-label="보기 각도">
               <button data-angle="-.9" title="처음 각도로 돌아가기">기본</button>
               <button data-angle="-1.571">측면</button>
               <button data-angle="3.142">후면</button>
             </div>
           </div>
           <div class="s56-studio"><span hidden role="alert">미리보기를 열 수 없습니다</span></div>
           <div class="s56-bottom">
             <div class="s56-paint" aria-label="차량 색상"></div>
             <small>드래그해서 회전</small>
           </div>
         </div>
         <dl aria-label="선택 차량 정보"></dl>
         <p class="s56-info"></p>
       </section>
       <aside aria-label="차량 목록">
         <div class="s56-nav">
           <strong></strong>
           <button data-move="-1" aria-label="이전 차량">‹</button>
           <button data-move="1" aria-label="다음 차량">›</button>
         </div>
         <div class="s56-filter"></div>
         <div class="s56-cars"></div>
         <div class="s56-action">
           <p role="status"></p>
           <button data-choose></button>
         </div>
       </aside>
     </div>`
   const find = selector => dlg.querySelector(selector)
   find('#showroomTitle56').textContent = starter ? '첫 택시를 고르세요' : '차량 목록'
   find('[data-mode=taxi] b').textContent = items.length
   find('[data-mode=civil] b').textContent = civil.length
   find('nav').hidden = !!starter || !civil.length
   find('[data-close]').hidden = !!starter
   find('.s56-balance').textContent = starter ? '첫 차 무료' : '보유 금액  ' + won(cash)
   const list = find('.s56-cars'), action = find('[data-choose]'), message = find('.s56-action p')
   const state = {
     taxi: {id:items.some(x=>x.id === selected) ? selected : items[0].id, filter:0},
     civil: {id:civil[0]?.id, filter:0}
   }
   const paints = new Map([['taxi/' + selected, options.color || 0]])
   for(const item of items)if(options.savedColors?.[item.id]===1)paints.set('taxi/'+item.id,1)
   let mode = 'taxi', current, color, rows, preview, ended = false
   const inTaxi = () => mode === 'taxi'
   const key = () => mode + '/' + current.id
   function details() {
     const b = current.base, d = current.dimensions, taxi = inTaxi()
     find('.s56-top small').textContent = taxi ? current.tier + '단계  /  ' + (b?.desc || '택시') : '일반 차량  /  전시용'
     find('.s56-top h3').textContent = current.title
     const info = find('dl')
     const facts = taxi && b ?
       [['게임 연료',b.code === 'K015' ? 'LPG' : '휘발유'], ['연비', b.km + ' km/L'], ['정원', b.seats+'명'], ['조향',b.t], ['승차감',b.comfort]] :
       [['길이',d.length+' m'],['너비',d.width+' m'],['높이',d.height+' m'],['축간거리',d.wheelbase+' m']]
     info.replaceChildren()
     for (const [label, value] of facts) {
       const cell = node('div')
       cell.append(node('dt',label), node('dd',value))
       info.append(cell)
     }
     find('.s56-info').textContent = taxi ?
       '연료와 성능은 차고의 ' + (b?.name || '기본 차량') + ' 기준입니다.' :
       '표시한 크기는 게임 모델 기준입니다.'
     const paint = find('.s56-paint')
     paint.replaceChildren()
     current.colors.forEach((title,i) => {
       const el = node('button')
       el.dataset.color = i
       el.setAttribute('aria-pressed', i === color)
       const spot = node('i')
       spot.style.background = swatch(current.id, taxi, i)
       el.append(spot, title)
       paint.append(el)
     })
     for (const row of list.children) {
       row.setAttribute('aria-pressed', row.dataset.car === current.id)
       if (row.dataset.car === current.id) {
         if (row.offsetTop < list.scrollTop) list.scrollTop = row.offsetTop
         else if (row.offsetTop + row.offsetHeight > list.scrollTop + list.clientHeight)
           list.scrollTop = row.offsetTop + row.offsetHeight - list.clientHeight
       }
     }
     const cost = current.owned ? 0 : (current.price || 0), poor = cost > cash
     message.textContent = !taxi ? '일반 차량은 외관과 색상을 둘러볼 수 있습니다.' :
       locked ? '빈차로 완전히 정차한 뒤 바꿀 수 있습니다.' :
       starter ? (mobile107.touch?'첫 차는 연료가 가득 차 있어요. 메뉴에서 차고를 여세요.':'첫 차는 연료를 가득 채워 드려요. V로 차고 열기') :
       poor ? won(cost-cash) + ' 부족' :
       cost ? '구매 후 잔액  ' + won(cash - cost) : '추가 비용 없음'
     action.hidden = !taxi
     action.disabled = locked || poor
     action.textContent = starter ? '이 택시로 시작하기' : cost ? won(cost) + ' 구매 후 선택' : '이 택시 선택'
     try {
       preview?.show(current, taxi, color)
     } catch (err) {
       console.error(err)
       preview?.dispose()
       preview = null
       find('.s56-studio span').hidden = false
     }
   }
   function select(item) {
     current = item
     state[mode].id = item.id
     color = paints.get(key()) || 0
     details()
   }
   function catalog() {
     const taxi = inTaxi(), source = taxi ? items : civil, active = state[mode]
     find('[data-mode=taxi]').setAttribute('aria-pressed', taxi)
     find('[data-mode=civil]').setAttribute('aria-pressed', !taxi)
     const filters = find('.s56-filter')
     filters.replaceChildren()
     filters.hidden = !!starter
     const bus = x => /^(bus-|universe)/.test(x.id)
     const groups = taxi ? [['전체',source], ['보유',source.filter(x=>x.owned)], ['미보유',source.filter(x=>!x.owned)]] :
       [['전체',source],['자동차',source.filter(x=>!bus(x))],['버스',source.filter(bus)]]
     rows = groups[active.filter][1]
     groups.forEach(([title, arr], i) => {
       const button = node('button',title+' '+arr.length)
       button.setAttribute('aria-pressed', active.filter === i)
       button.dataset.filter = i
       button.disabled = !arr.length
       filters.append(button)
     })
     find('.s56-nav strong').textContent = starter ? '입문 택시  ' + rows.length + '대' : taxi ? '택시 선택' : '차량 둘러보기'
     list.replaceChildren()
     const chosen = rows.find(item => item.id === active.id) || rows[0]
     for (const item of rows) {
       const row = node('button'), text = node('span')
       row.dataset.car = item.id
       const sub = taxi ? item.tier+'단계 · '+ (item.base ?
         (item.base.code === 'K015' ? 'LPG' : '휘발유')+' · '+item.base.seats+'명' : '택시') :
         item.colors.join(' / ')
       text.append(node('strong',item.title),node('small',starter && item.base ? item.base.desc : sub))
       const status = taxi ? starter ? '무료' : item.id === selected ? '운행 중' :
         item.owned ? '보유' : item.price ? won(item.price) : '무료' : ''
       const label = node('b',status)
       if (taxi && item.id === selected && !starter) label.className = 's56-now'
       row.append(node('i',number(source.indexOf(item)+1)),text,label)
       if (starter && item.base) {
         const b = item.base
         row.append(node('span', '연비 '+b.km+' km/L　조향 '+b.t+'　승차감 '+b.comfort,'s56-compare'))
       }
       list.append(row)
     }
     select(chosen)
   }
   function step(n) {
     select(rows[(rows.indexOf(current) + n + rows.length) % rows.length])
   }
   function finish(success = false) {
     if (ended || (starter && !success)) return
     ended = true
     if (dlg.open) dlg.close()
     preview?.dispose()
     dlg.remove()
     session = null
     close?.()
   }
   dlg.oncancel = e => { e.preventDefault(); finish() }
   dlg.onkeydown = e => {
     e.stopPropagation()
     if (e.defaultPrevented || e.ctrlKey || e.altKey || e.metaKey) return
     if (e.key === 'Escape') { e.preventDefault(); finish() }
     else if (e.key === 'Enter' && !e.repeat && starter && e.target.dataset.car === current.id) {
       e.preventDefault()
       action.click()
     }
     else if (e.key.startsWith('Arrow')) {
       e.preventDefault()
       step(e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 1)
       if (e.target.dataset.car) list.querySelector('[aria-pressed=true]')?.focus({preventScroll:true})
     }
   }
   dlg.onclick = e => {
     const btn = e.target.closest('button')
     if (!btn || btn.disabled) return
     const d = btn.dataset
     if ('close' in d) finish()
     else if ('mode' in d) { mode = d.mode; catalog() }
     else if ('filter' in d) {
       state[mode].filter = +d.filter
       catalog()
       find('[data-filter="'+d.filter+'"]').focus({preventScroll:true})
     }
     else if ('move' in d) step(+d.move)
     else if ('car' in d) select(rows.find(item=>item.id===d.car))
     else if ('angle' in d) preview?.view(+d.angle)
     else if ('color' in d) {
       color = +d.color
       paints.set(key(), color)
       details()
       find('[data-color="'+color+'"]').focus({preventScroll:true})
     }
     else if ('choose' in d && inTaxi() && !ended && !locked) {
       action.disabled = true
       if (choose(current, color)) finish(true)
       else { action.disabled = false; message.textContent = '선택하지 못했습니다. 정차 상태와 잔액을 확인하세요.' }
     }
   }
   session = {finish}
   document.body.append(dlg)
   dlg.showModal()
   try { preview = studio(find('.s56-studio')) }
   catch (err) { console.error(err); find('.s56-studio span').hidden = false }
   catalog()
   list.querySelector('[aria-pressed=true]')?.focus({preventScroll:true})
   return true
 }
 window.showroom56 = Object.freeze({open, active:()=>!!session, close:()=>session?.finish()})
})()
