// Starter animasi 3D — Three.js + Motion + Tone.js
// Jalankan: npm run dev, lalu buka http://localhost:5173
import * as THREE from 'three'
import { animate } from 'motion'
import * as Tone from 'tone'

const container = document.getElementById('app')

// --- Scene dasar ---
const scene = new THREE.Scene()
scene.background = new THREE.Color(0x0b0b14)

const camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.1, 100)
camera.position.set(0, 1.2, 6)

const renderer = new THREE.WebGLRenderer({ antialias: true })
renderer.setSize(innerWidth, innerHeight)
renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
container.appendChild(renderer.domElement)

// --- Lampu ---
scene.add(new THREE.AmbientLight(0xffffff, 0.6))
const key = new THREE.DirectionalLight(0xffffff, 2)
key.position.set(4, 6, 4)
scene.add(key)
const rim = new THREE.PointLight(0x7c5cff, 30, 20)
rim.position.set(-4, 2, -3)
scene.add(rim)

// --- Objek: simpul torus warna-warni ---
const geo = new THREE.TorusKnotGeometry(1.1, 0.32, 220, 36)
const mat = new THREE.MeshStandardMaterial({
  color: 0xff5c8a,
  metalness: 0.4,
  roughness: 0.25,
})
const knot = new THREE.Mesh(geo, mat)
scene.add(knot)

// Lantai bayangan halus
const floor = new THREE.Mesh(
  new THREE.CircleGeometry(3.4, 48),
  new THREE.MeshStandardMaterial({ color: 0x17172a, roughness: 0.9 })
)
floor.rotation.x = -Math.PI / 2
floor.position.y = -2.1
scene.add(floor)

// --- Animasi masuk pakai Motion ---
animate(knot.scale, { x: [0, 1], y: [0, 1], z: [0, 1] }, { duration: 0.9, ease: 'easeOut' })
animate(knot.position, { y: [0.4, 0] }, { duration: 0.9, ease: 'easeOut' })

// Warna objek berubah-ubah pelan
const palette = [0xff5c8a, 0xffb020, 0x37d67a, 0x4aa8ff, 0x9b6bff]
let colorIndex = 0
setInterval(() => {
  colorIndex = (colorIndex + 1) % palette.length
  animate(mat.color, new THREE.Color(palette[colorIndex]), { duration: 1.2 })
}, 2500)

// --- Suara pakai Tone.js (klik layar = bunyi) ---
const synth = new Tone.PolySynth(Tone.Synth, {
  oscillator: { type: 'triangle' },
  envelope: { attack: 0.01, decay: 0.25, sustain: 0.1, release: 0.6 },
}).toDestination()
const notes = ['C5', 'E5', 'G5', 'B5', 'D6']

addEventListener('pointerdown', async () => {
  await Tone.start()
  synth.triggerAttackRelease(notes[Math.floor(Math.random() * notes.length)], '8n')
  animate(knot.scale, { x: 1.15, y: 1.15, z: 1.15 }, { duration: 0.12 })
  animate(knot.scale, { x: 1, y: 1, z: 1 }, { duration: 0.4, ease: 'easeOut' })
})

// --- Seret buat muter kamera ---
let dragging = false, px = 0, py = 0, theta = 0, phi = 0.2
addEventListener('pointerdown', (e) => { dragging = true; px = e.clientX; py = e.clientY })
addEventListener('pointerup', () => { dragging = false })
addEventListener('pointermove', (e) => {
  if (!dragging) return
  theta -= (e.clientX - px) * 0.005
  phi = Math.max(-0.4, Math.min(0.9, phi + (e.clientY - py) * 0.005))
  px = e.clientX; py = e.clientY
})

// --- Loop render ---
const clock = new THREE.Clock()
function tick() {
  const t = clock.getElapsedTime()
  knot.rotation.x = t * 0.35
  knot.rotation.y = t * 0.5
  knot.position.y = Math.sin(t * 1.2) * 0.15
  camera.position.x = Math.sin(theta) * 6 * Math.cos(phi)
  camera.position.y = 1.2 + Math.sin(phi) * 6
  camera.position.z = Math.cos(theta) * 6 * Math.cos(phi)
  camera.lookAt(0, 0, 0)
  renderer.render(scene, camera)
  requestAnimationFrame(tick)
}
tick()

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(innerWidth, innerHeight)
})
