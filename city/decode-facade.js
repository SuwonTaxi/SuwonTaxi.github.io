/* Static, self-contained GLB v2 facades. No URL resolver, network or scene globals. */
(function (host) {
  'use strict';
  const types = {5120:Int8Array,5121:Uint8Array,5122:Int16Array,
                 5123:Uint16Array,5125:Uint32Array,5126:Float32Array};
  const sizes = {SCALAR:1,VEC2:2,VEC3:3,VEC4:4};
  function check(ok, message) {
    if (!ok) throw new Error('decodeFacade: ' + message);
  }
  function nat(value) {
    check(Number.isSafeInteger(value) && value >= 0, 'invalid offset or count');
    return value;
  }
  function ptr(list, i) {
    check(list && nat(i) < list.length, 'invalid reference');
    return list[i];
  }
  function vector(a, size) {
    check(Array.isArray(a) && a.length === size && a.every(Number.isFinite), 'invalid vector');
    return a;
  }
  function parse(source) {
    let bytes;
    if (typeof source === 'string') {
      const bin = host.atob(source.replace(/^data:(?:model\/gltf-binary|application\/octet-stream);base64,/i, ''));
      bytes = new Uint8Array(bin.length);
      for (let j = 0; j < bin.length; ++j) bytes[j] = bin.charCodeAt(j);
    } else if (source instanceof ArrayBuffer) {
      bytes = new Uint8Array(source);
    } else {
      check(ArrayBuffer.isView(source), 'expected GLB base64 or typed array');
      bytes = new Uint8Array(source.buffer,source.byteOffset,source.byteLength);
      if (bytes.byteOffset % 4) bytes = new Uint8Array(bytes);
    }
    const v = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const u32 = k => v.getUint32(k,true);
    check(v.byteLength >= 28 && u32(0) === 0x46546c67 && u32(4) === 2 &&
          u32(8) === v.byteLength && u32(16) === 0x4e4f534a, 'invalid GLB v2 header');
    const end = 20 + u32(12);
    check(end % 4 === 0 && end + 8 <= v.byteLength &&
          u32(end+4) === 0x004e4942 && end + 8 + u32(end) === v.byteLength, 'invalid binary chunk');
    const g = JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes.subarray(20,end)));
    check(g.asset?.version === '2.0' && g.buffers?.length === 1 && g.buffers[0].uri === undefined,
          'only one embedded GLB buffer supported');
    const length = nat(g.buffers[0].byteLength);
    check(length <= u32(end) && u32(end)-length < 4,'invalid buffer size');
    check(!g.images?.length && !g.textures?.length && !g.animations?.length && !g.skins?.length,
          'static untextured meshes only');
    check((g.extensionsRequired || []).every(x => x === 'KHR_materials_emissive_strength'),
          'unsupported required extension');
    return {g, buffer:bytes.buffer, start:bytes.byteOffset+end+8, length};
  }
  host.decodeFacade = function decodeFacade(T, source) {
    const {g,buffer,start,length} = parse(source);
    const attrs = new Map(), materials = new Map(), geometries = new Map();
    function attr(i) {
      if (attrs.has(i)) return attrs.get(i);
      const a = ptr(g.accessors,i), v = ptr(g.bufferViews,a.bufferView);
      const Type = types[nat(a.componentType)], size = sizes[a.type];
      check(Type && Number.isInteger(size) && !a.sparse && v.buffer === 0 &&
            !v.extensions?.EXT_meshopt_compression,'unsupported accessor');
      const count = nat(a.count), bytes = Type.BYTES_PER_ELEMENT;
      const lengthV = nat(v.byteLength), offset = nat(v.byteOffset ?? 0), skip = nat(a.byteOffset ?? 0);
      const stride = nat(v.byteStride ?? size*bytes);
      check(count > 0 && offset+lengthV <= length &&
            stride >= size*bytes && stride % bytes === 0 && (offset+skip)%bytes === 0 &&
            skip+(count-1)*stride+size*bytes <= lengthV,'accessor outside buffer');
      const base = start+offset+skip;
      const array = new Type(count*size);
      if (stride === size*bytes) array.set(new Type(buffer,base,array.length));
      else {
        const step = stride/bytes, src = new Type(buffer,base,(count-1)*step+size);
        for (let j = 0; j < count; ++j) array.set(src.subarray(j*step,j*step+size),j*size);
      }
      const result = new T.BufferAttribute(array,size,!!a.normalized);
      attrs.set(i,result);
      return result;
    }
    function material(i) {
      if (materials.has(i)) return materials.get(i);
      const m = i === undefined ? {} : ptr(g.materials,i);
      const p = m.pbrMetallicRoughness || {}, mode = m.alphaMode || 'OPAQUE';
      check(!p.baseColorTexture && !p.metallicRoughnessTexture && !m.normalTexture &&
            !m.emissiveTexture && !m.occlusionTexture, 'textures unsupported');
      const rgba = vector(p.baseColorFactor || [1,1,1,1],4);
      // glTF color factors already use linear RGB.
      const mat = new T.MeshStandardMaterial({
        color:new T.Color().fromArray(rgba),
        roughness:p.roughnessFactor ?? 1, metalness:p.metallicFactor ?? 1,
        side:m.doubleSided ? T.DoubleSide : T.FrontSide,
        emissive:new T.Color().fromArray(vector(m.emissiveFactor || [0,0,0],3)),
        emissiveIntensity:m.extensions?.KHR_materials_emissive_strength?.emissiveStrength ?? 1,
        opacity:mode === 'OPAQUE' ? 1 : rgba[3], transparent:mode === 'BLEND',
        depthWrite:mode !== 'BLEND', alphaTest:mode === 'MASK' ? m.alphaCutoff ?? 0.5 : 0
      });
      mat.name = 'facade-material-' + (i ?? 'default');
      materials.set(i,mat);
      return mat;
    }
    function geometry(p) {
      if (geometries.has(p)) return geometries.get(p);
      check((p.mode ?? 4) === 4 && !p.targets && !p.extensions?.KHR_draco_mesh_compression,
            'only uncompressed triangles supported');
      const geo = new T.BufferGeometry(), xyz = attr(p.attributes.POSITION);
      check(xyz.itemSize === 3 && xyz.array instanceof Float32Array,'invalid positions');
      geo.setAttribute('position',xyz);
      if (p.indices !== undefined) {
        const ind = attr(p.indices);
        check(ind.itemSize === 1 && !ind.normalized && ind.count % 3 === 0 &&
              [Uint8Array,Uint16Array,Uint32Array].includes(ind.array.constructor),'invalid indices');
        for (let j = 0; j < ind.count; ++j) check(ind.array[j] < xyz.count,'index outside mesh');
        geo.setIndex(ind);
      } else check(xyz.count % 3 === 0,'incomplete triangle');
      if (p.attributes.NORMAL !== undefined) {
        const normals = attr(p.attributes.NORMAL);
        check(normals.itemSize === 3 && normals.count === xyz.count,'invalid normals');
        geo.setAttribute('normal',normals);
      } else geo.computeVertexNormals();
      geo.computeBoundingBox();
      geo.computeBoundingSphere();
      check(Number.isFinite(geo.boundingSphere.radius),'invalid geometry');
      geometries.set(p,geo);
      return geo;
    }
    const visited = new Set();
    function node(i) {
      check(!visited.has(i),'cyclic or duplicate scene node');
      visited.add(i);
      const n = ptr(g.nodes,i);
      const prims = n.mesh === undefined ? [] : ptr(g.meshes,n.mesh).primitives;
      const mesh = p => new T.Mesh(geometry(p),material(p.material));
      const obj = prims.length === 1 ? mesh(prims[0]) : new T.Group();
      if (prims.length > 1) for (const p of prims) obj.add(mesh(p));
      obj.name = 'facade-node-' + i;
      if (n.matrix) {
        obj.matrix.fromArray(vector(n.matrix,16));
        obj.matrix.decompose(obj.position,obj.quaternion,obj.scale);
        obj.matrixAutoUpdate = false;
      } else {
        if (n.translation) obj.position.fromArray(vector(n.translation,3));
        if (n.rotation) obj.quaternion.fromArray(vector(n.rotation,4));
        if (n.scale) obj.scale.fromArray(vector(n.scale,3));
      }
      for (const c of n.children || []) obj.add(node(c));
      return obj;
    }
    const root = new T.Group();
    root.name = 'facade';
    for (const i of ptr(g.scenes,g.scene ?? 0).nodes || []) root.add(node(i));
    root.updateMatrixWorld(true);
    return root;
  };
})(typeof window === 'undefined' ? globalThis : window);
