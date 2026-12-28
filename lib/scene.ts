import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  Mesh,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from 'three'

const vertexShader = `
  attribute float finish;
  varying vec3 vNormal, vPos;
  varying float vMaterial;
  void main(){
    vMaterial=finish;
    vNormal=normalMatrix*normal;
    vPos=position;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`
const fragmentShader = `
  varying vec3 vNormal, vPos;
  varying float vMaterial;
  uniform float opened;
  float noise(vec3 p){
    p=fract(p*.1031);
    p+=dot(p, p.yzx+33.33);
    return fract((p.x+p.y)*p.z);
  }
  void main(){
    vec3 n=normalize(vNormal);
    float stone = noise(floor(vPos*198.))*.13 + noise(floor(vPos*99.))*.06;
    float seam = exp(-abs(vPos.y)*9.)*(1.+opened*4.);
    vec3 key=normalize(vec3(-.74,.44,.11));
    float edge=pow(1.-abs(n.z),3.);
    float light=max(0.,dot(n,key));
    float streak=pow(abs(sin(vPos.y*110.+stone*2.)),32.);
    vec3 metal=vec3(1.,.57,.235);
    vec3 col=vec3(.036,.020,.014)+metal*((.22+stone)*light+.13*edge+stone*.23+seam*.41+streak*.03);
    if(vMaterial>.5){
      float shine=pow(max(0.,dot(n, normalize(vec3(.4,.2,.95)))),12.);
      col=metal*(.25+light*.67+edge*.48+shine+seam*.35+stone)+.042;
    }
    if(vMaterial>1.5)col=vec3(1.,.71,.3)+vec3(0.,.2,.4)*max(0.,n.y);
    if(vMaterial>2.5)col=metal*(.08+light*.32+edge*.24+stone*.7);
    gl_FragColor=vec4(col,1.);
  }
`

// One draw per collection in the Blender source. Positions use 1/10,000 scene units.
function unpack(buffer: ArrayBuffer, surface: ShaderMaterial) {
  const data = new DataView(buffer)
  const parts: Mesh[] = []
  let cursor = 0
  while (cursor < buffer.byteLength) {
    const count = data.getUint32(cursor, true)
    cursor += 4
    const packed = new Int16Array(buffer, cursor, count * 4)
    const position = new Float32Array(count * 3)
    const finish = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      for (let j = 0; j < 3; j++) position[i * 3 + j] = packed[i * 4 + j] / 10000
      finish[i] = packed[i * 4 + 3]
    }
    cursor += count * 8
    const geometry = new BufferGeometry()
    geometry.setAttribute('position', new BufferAttribute(position, 3))
    geometry.setAttribute('finish', new BufferAttribute(finish, 1))
    geometry.computeVertexNormals()
    parts.push(new Mesh(geometry, surface))
  }
  return parts
}

export function createScene(canvas: HTMLCanvasElement, buffer: ArrayBuffer) {
  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'low-power',
  })
  const scene = new Scene()
  const camera = new PerspectiveCamera(34, 1, 0.1, 40)
  camera.position.z = 7.8
  const rig = new Group()
  const shader = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    side: DoubleSide,
    uniforms: { opened: { value: 0 } },
  })
  const parts = unpack(buffer, shader)
  const [top, bottom, first, second, third, heart] = parts
  rig.add(...parts)
  scene.add(rig)

  const dustGeometry = new BufferGeometry()
  const particles = new Float32Array(1350)
  const dustCoords = new Float32BufferAttribute(particles, 3)
  dustGeometry.setAttribute('position', dustCoords)
  const glints = new PointsMaterial({
    color: 0xffb568,
    size: 0.016,
    transparent: true,
    blending: AdditiveBlending,
    depthWrite: false,
  })
  const dust = new Points(dustGeometry, glints)
  dust.frustumCulled = false
  scene.add(dust)

  function render(
    px: number,
    py: number,
    turn: number,
    progress: number,
    open: number,
    pulse: number,
  ) {
    const size = Math.min(
      1600,
      Math.round(canvas.clientWidth * Math.min(2, window.devicePixelRatio)),
    )
    if (size !== canvas.width) renderer.setSize(size, size, false)
    rig.rotation.set(
      0.105 + py * 0.38 + progress * 0.38,
      px * 0.64 + turn + 0.25 + progress * 2.1,
      px * 0.085 + progress * 0.12,
    )
    rig.position.set(px * 0.14, -py * 0.13, 0)
    shader.uniforms.opened.value = open
    const lift = open * 0.52
    top.position.y = lift
    bottom.position.y = -lift
    top.rotation.y = open * Math.PI * 0.75
    bottom.rotation.y = -top.rotation.y
    first.rotation.set(0.19 + open * 1.3, -0.1 + progress * 3, -0.32 + progress * 2.1 + open * 2)
    second.rotation.set(1.13 + open * 1.55 + progress * 3, 0.2, 0.46 + open)
    third.rotation.set(0.47 + open * 2 + progress * 4, -0.2, 0.74 - progress * 2)
    heart.scale.setScalar(open * 1.08)
    heart.rotation.y = open * 3
    glints.opacity = Math.sin(pulse * Math.PI) * 0.96
    dust.visible = glints.opacity > 0.001
    if (dust.visible) {
      for (let i = 0; i < dustCoords.count; i++) {
        const a = i * 2.39996 + pulse * 0.7
        const r = (0.5 + 0.5 * Math.sin(i * 181.34)) * 0.8 + 0.2 + pulse * 1.8
        dustCoords.setXYZ(
          i,
          Math.cos(a) * r,
          Math.sin(a) * r - pulse * pulse * 0.45,
          Math.cos(i * 83.1) * r,
        )
      }
      dustCoords.needsUpdate = true
    }
    renderer.render(scene, camera)
  }
  function dispose() {
    parts.forEach((part) => part.geometry.dispose())
    shader.dispose()
    dustGeometry.dispose()
    glints.dispose()
    renderer.dispose()
  }
  return { render, dispose }
}
