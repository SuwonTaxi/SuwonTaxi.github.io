// R54 local taxi exterior. Axes: forward -Z, right +X, contact Y=0 (metres).
(function (scope) {
  'use strict';
  const entry = document.currentScript;
  const base = new URL('.', entry && entry.src || document.baseURI);
  const pending = new Map();
  const packed = new Map();

  function accept(data) {
    if (data && (data.key === 'nf' || data.key === 'dn8') && data.chunks.length) {
      packed.set(data.key, data);
    }
  }
  function get(key) {
    if (key !== 'nf' && key !== 'dn8') throw new RangeError('Unknown vehicle exterior');
    if (packed.has(key)) return Promise.resolve(packed.get(key));
    if (!pending.has(key)) {
      const promise = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = new URL('parts-' + key + '54.js', base).href;
        script.async = true;
        script.onload = script.onerror = () => {
          script.remove();
          if (packed.has(key)) resolve(packed.get(key));
          else reject(new Error('Taxi exterior unavailable: ' + key));
        };
        window.assets55.load(script);
      });
      pending.set(key, promise.finally(() => pending.delete(key)));
    }
    return pending.get(key);
  }
  function bytes(s) {
    if (typeof Uint8Array.fromBase64 === 'function') return Uint8Array.fromBase64(s).buffer;
    const binary = atob(s), buf = new Uint8Array(binary.length);
    for (let i=0; i<binary.length; i++) buf[i] = binary.charCodeAt(i);
    return buf.buffer;
  }
  function material(T, src) {
    const p = src.pbrMetallicRoughness, rgba = p.baseColorFactor;
    const coat = src.extensions && src.extensions.KHR_materials_clearcoat;
    const m = coat ? new T.MeshPhysicalMaterial({
      clearcoat:coat.clearcoatFactor, clearcoatRoughness:coat.clearcoatRoughnessFactor || 0
    }) : new T.MeshStandardMaterial();
    m.name = src.name;
    m.color.setRGB(rgba[0], rgba[1], rgba[2]);
    m.metalness = p.metallicFactor;
    m.roughness = p.roughnessFactor;
    m.emissive.setRGB(...(src.emissiveFactor || [0,0,0]));
    m.side = src.doubleSided ? T.DoubleSide : T.FrontSide;
    m.transparent = src.alphaMode === 'BLEND';
    m.opacity = rgba[3];
    m.depthWrite = !m.transparent;
    return m;
  }
  async function load(T, key) {
    const data = await get(key);
    const groups = Object.create(null);
    function group(parent, name) {
      const g = new T.Group();
      g.name = key + '-' + name;
      if (parent) parent.add(g);
      groups[name] = g;
      return g;
    }
    const root = group(null,'taxi');
    group(root,'body');
    const wheels = {}, rolling = [];
    for (const [name, params] of Object.entries(data.wheels)) {
      const pivot = group(root, name + 'Fixed');
      pivot.position.fromArray(params.center);
      const roller = group(pivot,name);
      wheels[name] = { pivot, roller, radius:params.radius, front:name[0] === 'f' };
      rolling.push(wheels[name]);
    }
    const materials = data.materials.map(s => material(T, s));
    const geometry = [];
    let disposed = false;
    function dispose() {
      if (disposed) return;
      disposed = true;
      if (root.parent) root.parent.remove(root);
      for (const g of geometry) g.dispose();
      for (const m of materials) m.dispose();
      root.clear();
    }
    try {
      for (const part of data.chunks) {
        const meshData = new T.BufferGeometry();
        geometry.push(meshData);
        meshData.setAttribute('position', new T.BufferAttribute(new Float32Array(bytes(part.p)), 3));
        meshData.setAttribute('normal', new T.BufferAttribute(new Int16Array(bytes(part.n)), 3, true));
        const Index = part.bits === 32 ? Uint32Array : Uint16Array;
        meshData.setIndex(new T.BufferAttribute(new Index(bytes(part.i)), 1));
        meshData.computeBoundingSphere();
        const mesh = new T.Mesh(meshData, materials[part.m]);
        mesh.name = key + '-' + part.g + '-' + part.m;
        mesh.castShadow = !mesh.material.transparent;
        mesh.receiveShadow = !mesh.material.transparent;
        groups[part.g].add(mesh);
      }
    } catch (error) {
      dispose();
      throw error;
    }
    const lamps = data.lights;
    const lights = {
      head:lamps.head.map(i => materials[i]),
      rear:materials[lamps.rear],
      sign:materials[lamps.sign],
      drl:materials[lamps.drl]
    };
    const nf = key === 'nf';
    // The NF shared clear lens has been split so its reverse lamps never light with headlights.
    if (nf) lights.head[0].emissive.setRGB(.80, .88, .97);
    const turn = Math.PI * 2;
    function update(distanceMetres, steerRadians, braking, night) {
      if (disposed) return;
      const travel = Number.isFinite(distanceMetres) ? distanceMetres : 0;
      const steer = Number.isFinite(steerRadians) ? steerRadians : 0;
      for (const w of rolling) {
        if (w.front) w.pivot.rotation.y = -steer;
        w.roller.rotation.x = (w.roller.rotation.x - travel / w.radius) % turn;
      }
      const dark = night === true ? 1 : (Number.isFinite(night) ? Math.min(1, Math.max(0,night)) : 0);
      lights.sign.emissiveIntensity = 1 + 3.7 * dark;
      lights.rear.emissiveIntensity = braking ? (nf ? 19 : 3.5) : 1 + (nf ? 3.8 : .4) * dark;
      if (nf) lights.head[0].emissiveIntensity = dark * 1.45;
      else {
        lights.head[0].emissiveIntensity = 1 + 17 * dark;
        lights.head[1].emissiveIntensity = 1 + 2.5 * dark;
        lights.drl.emissiveIntensity = 1 + .3 * dark;
      }
    }
    update(0,0,false,false);
    return {root, update, dispose, key, wheels, lights, materials,
      dimensions:{...data.dimensions}, triangles:data.triangles};
  }
  scope.vehicles54 = Object.freeze({load,accept});
})(window);
