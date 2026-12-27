// Coordinates in the supplied pack already match the game's -Z forward, +Y up axes.
// Keep the original taxi as the pose/visibility node. No changes to the driving model.
window.body56 = (() => {
  'use strict'
  const definitions = new Map(), geometryByBuffer = new WeakMap(), instances = new WeakMap()
  const wheelKeys = ['fl', 'fr', 'rl', 'rr']
  const roadBox = {width: 2.27, length: 4.882}
  let stock, current = null

  // Soft sky / horizon reflection for glossy surfaces. This is a procedural approximation,
  // independent of map tiles, shadow quality and GPU environment-map capture.
  function reflectSky(shader) {
    shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', `
      vec3 r56 = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix);
      float edge56 = 1. - saturate(dot(normal, normalize(vViewPosition)));
      vec3 sky56 = mix(vec3(0.123,0.142,0.175), vec3(0.78,0.87,0.98), smoothstep(-0.12,0.09,r56.y));
      sky56 = mix(sky56, vec3(0.16,0.37,0.65), smoothstep(0.09,0.85,r56.y));
      float light56 = clamp(length(ambientLightColor)+length(irradiance),0.02,1.);
      outgoingLight += sky56 * light56 * (0.038+0.25*metalnessFactor+0.42*edge56*edge56*edge56)
                       * (1.-roughnessFactor);
      #include <opaque_fragment>`)
  }

  function material(m) {
    const p = m.pbrMetallicRoughness
    const result = new THREE.MeshStandardMaterial({
      name: m.name,
      color: new THREE.Color().fromArray(p.baseColorFactor),
      roughness: p.roughnessFactor,
      metalness: p.metallicFactor,
      side: m.doubleSided ? THREE.DoubleSide : THREE.FrontSide
    })
    if (m.emissiveFactor) result.emissive.fromArray(m.emissiveFactor)
    if (['paint','paint2','window','gloss','chrome','silver','satin','steel'].includes(m.name)) {
      result.onBeforeCompile = reflectSky
    }
    return result
  }

  function geometry({p,n,i}) {
    // A single blob may serve both a taxi and its unmarked variant.
    let result = geometryByBuffer.get(p)
    if (!result) {
      result = new THREE.BufferGeometry()
      result.setAttribute('position', new THREE.BufferAttribute(p,3))
      result.setAttribute('normal', new THREE.BufferAttribute(n,3,true))
      result.setIndex(new THREE.BufferAttribute(i,1))
      result.computeBoundingBox()
      result.computeBoundingSphere()
      geometryByBuffer.set(p,result)
    }
    return result
  }

  function prepare(id, taxiMode = false, low = false) {
    const key = id + '/' + Number(taxiMode) + '/' + Number(low)
    if (definitions.has(key)) return definitions.get(key)
    const data = window.own54.get(id,{taxi:taxiMode,low,typed:true,color:0})
    const bounds = new THREE.Box3(), offset = new THREE.Vector3()
    const parts = data.chunks.map(ch => {
      const g = geometry(ch)
      const wheel = data.wheels[ch.g.slice(0,2)]
      if (wheel) bounds.union(g.boundingBox.clone().translate(offset.fromArray(wheel.center)))
      else bounds.union(g.boundingBox)
      return {g,name:ch.g,index:ch.m}
    })
    const palette = data.materials.map(material)
    const def = {id,taxiMode,low,bounds,parts,wheels:data.wheels,lights:data.lights,
                 sizes:data.dimensions,palettes:[palette],drivePalettes:[]}
    definitions.set(key,def)
    return def
  }

  function paletteFor(def, color, inGame) {
    if (!def.palettes[color]) {
      const variant = window.own54.get(def.id,{taxi:def.taxiMode,low:def.low,typed:true,color})
      def.palettes[color] = variant.materials.map((m,i) =>
        ['paint','paint2','door_text'].includes(m.name) ? material(m) : def.palettes[0][i])
    }
    if (!inGame) return def.palettes[color]
    // Don't illuminate preview or parked models when the player presses the brakes.
    if (!def.drivePalettes[color]) {
      const lamps = new Set([...def.lights.head,def.lights.rear,def.lights.sign])
      def.drivePalettes[color] = def.palettes[color].map((m,i) => lamps.has(i) ? m.clone() : m)
    }
    return def.drivePalettes[color]
  }

  function paint(group, color = 0) {
    const state = instances.get(group)
    if (!state) throw new TypeError('차량 외관을 찾을 수 없습니다.')
    const {def, meshes} = state
    const palette = paletteFor(def,color,state.inGame)
    for (let i=0; i<meshes.length; i++) meshes[i].material = palette[def.parts[i].index]
    state.palette = palette
    group.userData.color56 = color
    if (state.inGame) lights(state)
    return group
  }

  function make(id, taxiMode = false, color = 0, low = false) {
    const def = prepare(id,taxiMode,low)
    const root = new THREE.Group()
    root.name = 'Body56-' + id + (taxiMode ? '-taxi' : '')
    root.userData = {id56:id,taxi56:taxiMode,low56:low,color56:color,dimensions56:{...def.sizes}}
    const mounts = {body:root}
    const wheels = wheelKeys.map(k => {
      const wheel = def.wheels[k]
      const knuckle = new THREE.Group(), rim = new THREE.Group()
      knuckle.name = k + 'Fixed'
      knuckle.position.fromArray(wheel.center)
      rim.name = k
      knuckle.add(rim)
      root.add(knuckle)
      mounts[knuckle.name] = knuckle
      mounts[rim.name] = rim
      return {knuckle,rim,radius:wheel.radius}
    })
    const palette = paletteFor(def,color,false)
    const meshes = def.parts.map(({g,name,index}) => {
      const mesh = new THREE.Mesh(g,palette[index])
      mesh.name = name + '/' + palette[index].name
      mesh.castShadow = mesh.receiveShadow = !low
      mounts[name].add(mesh)
      return mesh
    })
    instances.set(root,{def,meshes,wheels,palette,inGame:false})
    return root
  }

  function lights(state) {
    const night = sky.material.uniforms?.night37?.value ?? 0
    const speed = drive.speed()
    const brake = keys.Space || (speed>0 && (keys.ArrowDown || keys.KeyS)) ||
                  (speed<0 && (keys.ArrowUp || keys.KeyW))
    const {head,rear,sign} = state.def.lights
    for (const h of head) state.palette[h].emissiveIntensity = 0.42+2.5*night
    state.palette[rear].emissiveIntensity = brake ? 6.5 : 0.33+night
    state.palette[sign].emissiveIntensity = 0.7+3.9*night
  }

  function mount(id, color = 0) {
    if (current && id === current.userData.id56) return paint(current,color)
    const next = id ? make(id,true,color) : null
    if (!stock) stock = taxi.children.map(child => [child,child.visible])
    if (next) {
      const state = instances.get(next)
      state.inGame = true
      paint(next,color)
      // Retain native proportions, recenter over the physics pivot and prevent longer
      // models from poking through the front or rear of the shared collision box.
      const {min,max} = state.def.bounds
      const scale = Math.min(1,roadBox.width/(max.x-min.x),roadBox.length/(max.z-min.z))
      next.scale.setScalar(scale)
      next.position.set(-scale*(min.x+max.x)/2,-scale*min.y,-scale*(min.z+max.z)/2)
    }
    if (current) taxi.remove(current)
    for (const [part,visible] of stock) part.visible = !next && visible
    if (next) taxi.add(next)
    current = next
    return next
  }

  function step(dt, metres) {
    if (!current) return
    const state = instances.get(current)
    const v = drive.speed()
    const distance = (metres == null ? v*dt : (v<0 ? -metres : metres)) / current.scale.x
    for (let i=0; i<4; i++) {
      const {knuckle,rim,radius} = state.wheels[i]
      if (i<2) knuckle.rotation.y = -drive.steering()
      rim.rotation.x = (rim.rotation.x-distance/radius) % (2*Math.PI)
    }
    lights(state)
  }
  return Object.freeze({make,paint,mount,step,prepare,get current(){return current}})
})()
