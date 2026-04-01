import * as THREE from 'three'
import vertexShader from './shaders/vertex.glsl'
import fragmentShader from './shaders/fragment.glsl'
import catImage from './img/cat.png'
import './style.css'

// ── Scene setup ──
const renderer = new THREE.WebGLRenderer({ antialias: true })
renderer.setSize(window.innerWidth, window.innerHeight)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
document.body.appendChild(renderer.domElement)

const scene = new THREE.Scene()
const camera = new THREE.OrthographicCamera(-0.5, 0.5, 0.5, -0.5, 0.1, 10)
camera.position.z = 1

// ── Shader material ──
const pointer = new THREE.Vector2(0.5, 0.5)
const pointerTarget = new THREE.Vector2(0.5, 0.5)
const ar = window.innerWidth / window.innerHeight

const texture = await new THREE.TextureLoader().loadAsync(catImage)

const uniforms = {
  texture: { value: texture },
  time: { value: 0 },
  moveScale: { value: 3.0 },
  ar: { value: ar },
  pointer: { value: pointer },
}

const material = new THREE.RawShaderMaterial({
  vertexShader,
  fragmentShader,
  uniforms,
})

const geometry = new THREE.PlaneGeometry(1, 1)
const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)

// ── Pointer tracking ──
window.addEventListener('mousemove', (e) => {
  pointerTarget.x = e.clientX / window.innerWidth
  pointerTarget.y = 1.0 - e.clientY / window.innerHeight
})

window.addEventListener('touchmove', (e) => {
  e.preventDefault()
  const t = e.touches[0]
  pointerTarget.x = t.clientX / window.innerWidth
  pointerTarget.y = 1.0 - t.clientY / window.innerHeight
}, { passive: false })

// ── Resize ──
window.addEventListener('resize', () => {
  renderer.setSize(window.innerWidth, window.innerHeight)
  uniforms.ar.value = window.innerWidth / window.innerHeight
})

// ── Render loop ──
const clock = new THREE.Clock()

function animate() {
  requestAnimationFrame(animate)
  const dt = clock.getDelta()
  uniforms.time.value = clock.getElapsedTime()

  // Smooth pointer follow
  pointer.x += (pointerTarget.x - pointer.x) * 0.08
  pointer.y += (pointerTarget.y - pointer.y) * 0.08
  console.log(pointer)
  renderer.render(scene, camera)
}

animate()
