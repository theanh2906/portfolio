import { Component, Suspense, useEffect, useLayoutEffect, useMemo, useRef } from 'react'
import type { ReactNode } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Line, RoundedBox, useTexture } from '@react-three/drei'
import { CanvasTexture, MathUtils, PMREMGenerator, RepeatWrapping, SRGBColorSpace } from 'three'
import type { Group, Texture } from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

type ArchitectureSceneProps = { reducedMotion: boolean; active: boolean; onReady?: () => void; onError?: () => void }
type Point = [number, number, number]

function Plate({ position, size, texture, dark = false, children }: {
  position: Point; size: Point; texture?: Texture; dark?: boolean; children?: ReactNode
}) {
  return (
    <group position={position}>
      <RoundedBox args={size} radius={0.075} smoothness={4} bevelSegments={3} castShadow receiveShadow>
        <meshStandardMaterial color={dark ? '#17211e' : '#edf0eb'} map={texture}
          bumpMap={texture} bumpScale={0.004} metalness={dark ? 0.65 : 0.9} roughness={dark ? 0.34 : 0.28} envMapIntensity={1.8} />
      </RoundedBox>
      {children}
    </group>
  )
}

function Glass({ position, width, height, rotation = 0 }: { position: Point; width: number; height: number; rotation?: number }) {
  const outline = useMemo(() => {
    const points: Point[] = []
    const radius = 0.1
    for (let corner = 0; corner < 4; corner += 1) {
      const angle = corner * Math.PI / 2
      const centerX = (corner === 0 || corner === 3 ? 1 : -1) * (width / 2 - radius)
      const centerY = (corner < 2 ? 1 : -1) * (height / 2 - radius)
      for (let step = 0; step <= 6; step += 1) {
        const theta = angle + step / 6 * Math.PI / 2
        points.push([centerX + Math.cos(theta) * radius, centerY + Math.sin(theta) * radius, 0.137])
      }
    }
    points.push(points[0])
    return points
  }, [width, height])

  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <RoundedBox args={[width, height, 0.27]} radius={0.1} smoothness={5} bevelSegments={4} castShadow receiveShadow>
        <meshPhysicalMaterial color="#e4f0e7" metalness={0.05} roughness={0.08} transmission={0.96}
          thickness={0.6} attenuationDistance={1.5} attenuationColor="#087a58" ior={1.48}
          clearcoat={1} clearcoatRoughness={0.04} envMapIntensity={1.65} />
      </RoundedBox>
      <Line points={outline} color="#14775b" lineWidth={0.9} transparent opacity={0.6} />
    </group>
  )
}

function Signal({ points, bright = false }: { points: Point[]; bright?: boolean }) {
  const end = points[points.length - 1]
  return (
    <group>
      <Line points={points} color="#039b73" lineWidth={1.5} />
      <mesh position={points[0]}><sphereGeometry args={[0.035, 12, 8]} /><meshStandardMaterial color="#05684c" metalness={0.5} roughness={0.3} /></mesh>
      <mesh position={end}><sphereGeometry args={[bright ? 0.043 : 0.031, 12, 8]} /><meshBasicMaterial color={bright ? '#baffdb' : '#028965'} toneMapped={false} /></mesh>
      {bright && <mesh position={end}><sphereGeometry args={[0.082, 12, 8]} /><meshBasicMaterial color="#23ef9d" transparent opacity={0.16} depthWrite={false} /></mesh>}
    </group>
  )
}

function Inscription({ position, kind }: { position: Point; kind: 'signature' | 'build' | 'code' }) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 512
    const context = canvas.getContext('2d')!
    context.textAlign = 'center'
    context.fillStyle = '#173a30'
    if (kind === 'signature') {
      context.font = '500 105px Arial, sans-serif'
      context.fillText('TA', 242, 290)
      context.fillStyle = '#00876b'
      context.beginPath()
      context.arc(322, 285, 7, 0, Math.PI * 2)
      context.fill()
    } else if (kind === 'build') {
      context.font = '500 32px monospace'
      ;['B U I L D', 'S O L V E', 'S H I P'].forEach((line, index) => context.fillText(line, 256, 205 + index * 53))
      context.fillRect(188, 382, 49, 3)
    } else {
      context.font = '300 100px monospace'
      context.fillStyle = '#76a38d'
      context.fillText('‹/›', 256, 294)
    }
    const label = new CanvasTexture(canvas)
    label.colorSpace = SRGBColorSpace
    return label
  }, [kind])
  useEffect(() => () => texture.dispose(), [texture])
  return (
    <mesh position={position}>
      <planeGeometry args={[kind === 'build' ? 1.15 : 1.2, kind === 'build' ? 1.5 : 1.2]} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  )
}

function Assembly({ metal }: { metal: Texture }) {
  return (
    <group>
      <Glass position={[-1.86, 3.35, 0.65]} width={1.64} height={3.5} rotation={-0.06} />
      <Inscription position={[-1.9, 2.91, 0.85]} kind="build" />
      <Glass position={[-1.02, 2.79, -0.7]} width={1.55} height={3.08} />
      <Glass position={[-0.05, 3.1, -1.05]} width={1.75} height={3.45} />
      <Plate position={[-0.13, 3.17, -0.06]} size={[1.72, 3.42, 0.56]} dark>
        {Array.from({ length: 15 }, (_, index) => (
          <RoundedBox key={index} args={[0.052, 3.24, 0.15]} radius={0.018} smoothness={2} bevelSegments={2}
            position={[(index - 7) * 0.108, 0, 0.35]} castShadow receiveShadow>
            <meshStandardMaterial color={index % 2 === 0 ? '#29382f' : '#1f2c25'} metalness={0.76} roughness={0.32} />
          </RoundedBox>
        ))}
      </Plate>
      <Plate position={[1.01, 3.05, 0.98]} size={[1.58, 2.68, 0.29]} texture={metal}>
        <Inscription position={[0.03, 0.03, 0.154]} kind="signature" />
      </Plate>
      <Plate position={[1.12, 5.04, -0.62]} size={[1.47, 1.47, 0.24]} texture={metal} />
      <Glass position={[2.66, 4.52, -0.76]} width={0.95} height={1.82} rotation={-0.03} />
      <Inscription position={[2.66, 4.5, -0.6]} kind="code" />
      <Glass position={[2.7, 2.4, -0.12]} width={1.02} height={2.12} />
      <Signal points={[[-1.63, 3.51, 0.5], [-0.61, 3.51, 0.3], [-0.61, 3.32, 0.3]]} bright />
      <Signal points={[[-1.02, 1.72, -0.56], [-0.43, 1.72, 0.17], [-0.43, 1.5, 0.17]]} />
      <Signal points={[[0.13, 4.77, -0.13], [0.82, 5.15, -0.62], [1.1, 5.15, -0.62]]} />
      <Signal points={[[1.75, 3.1, 0.98], [2.4, 2.75, 0.1], [2.4, 2.62, 0.1]]} bright />
      <Signal points={[[1.8, 4.96, -0.48], [2.32, 4.73, -0.59], [2.35, 4.73, -0.59]]} />
      <Signal points={[[2.7, 3.57, -0.6], [2.7, 3.36, -0.6], [2.62, 3.29, -0.12]]} />
      <Signal points={[[0.33, 1.5, 0.26], [0.33, 1.16, 0.26], [0.33, 0.94, 0.26]]} bright />
      <Plate position={[0.22, 0.63, 0.09]} size={[4.02, 0.43, 2.39]} texture={metal} />
      <mesh position={[0.22, 0.402, 0.09]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.65, 1.98]} /><meshStandardMaterial color="#17523f" metalness={0.45} roughness={0.4} />
      </mesh>
      <mesh position={[-0.08, 0.49, 1.291]}>
        <planeGeometry args={[2.73, 0.035]} /><meshBasicMaterial color="#3effb4" toneMapped={false} />
      </mesh>
      <pointLight position={[-0.1, 0.38, 0.87]} color="#40eea1" intensity={2} distance={2.3} decay={2} />
    </group>
  )
}

function Architecture({ reducedMotion, active, onReady, onError }: ArchitectureSceneProps) {
  const source = useTexture('/images/systems/brushed-metal.webp')
  const metal = useMemo(() => {
    const texture = source.clone()
    texture.wrapS = texture.wrapT = RepeatWrapping
    texture.repeat.set(0.5, 0.5)
    texture.colorSpace = SRGBColorSpace
    texture.anisotropy = 4
    texture.needsUpdate = true
    return texture
  }, [source])
  const { gl, camera, scene, size, invalidate } = useThree()
  const group = useRef<Group>(null)
  const target = useRef({ x: 0, y: 0 })
  const rendered = useRef(false)

  useLayoutEffect(() => {
    const room = new RoomEnvironment()
    room.rotation.y = -0.6
    const generator = new PMREMGenerator(gl)
    const environment = generator.fromScene(room, 0.035)
    const previous = scene.environment
    // eslint-disable-next-line react-hooks/immutability -- The Three.js scene is an imperative rendering object.
    scene.environment = environment.texture
    invalidate()
    return () => {
      scene.environment = previous
      environment.dispose()
      generator.dispose()
      room.dispose()
    }
  }, [gl, scene, invalidate])

  useLayoutEffect(() => {
    const fit = Math.max(1, 1.18 / (size.width / Math.max(size.height, 1)))
    camera.position.set(5.8 * fit, 3 + 1.9 * fit, 12 * fit)
    camera.lookAt(0.24, 3.04, 0)
    camera.updateProjectionMatrix()
    invalidate()
  }, [camera, size.width, size.height, invalidate])

  useEffect(() => () => metal.dispose(), [metal])
  useEffect(() => {
    const lost = () => onError?.()
    const element = gl.domElement
    element.addEventListener('webglcontextlost', lost)
    return () => element.removeEventListener('webglcontextlost', lost)
  }, [gl, onError])

  useEffect(() => {
    if (reducedMotion || !active) {
      target.current = { x: 0, y: 0 }
      group.current?.rotation.set(0, 0, 0)
      invalidate()
      return
    }
    const element = gl.domElement
    const move = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      const bounds = element.getBoundingClientRect()
      target.current = { x: ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.055, y: ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.14 }
      invalidate()
    }
    const leave = () => { target.current = { x: 0, y: 0 }; invalidate() }
    element.addEventListener('pointermove', move, { passive: true })
    element.addEventListener('pointerleave', leave, { passive: true })
    return () => { element.removeEventListener('pointermove', move); element.removeEventListener('pointerleave', leave) }
  }, [active, reducedMotion, gl, invalidate])

  useFrame((_, delta) => {
    if (!rendered.current) { rendered.current = true; queueMicrotask(() => onReady?.()) }
    if (!group.current || reducedMotion || !active) return
    group.current.rotation.x = MathUtils.damp(group.current.rotation.x, target.current.x, 5, delta)
    group.current.rotation.y = MathUtils.damp(group.current.rotation.y, target.current.y, 5, delta)
    if (Math.abs(group.current.rotation.x - target.current.x) > 0.0001 || Math.abs(group.current.rotation.y - target.current.y) > 0.0001) invalidate()
  })

  return (
    <>
      <color attach="background" args={['#fdfdfb']} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[-4, 8, 6]} intensity={3.1} color="#ffffff" castShadow shadow-mapSize={[1024, 1024]} shadow-intensity={0.3}
        shadow-camera-left={-5} shadow-camera-right={5} shadow-camera-top={7} shadow-camera-bottom={-3} shadow-normalBias={0.025} />
      <directionalLight position={[5, 6, -4]} intensity={2} color="#ffffff" />
      <group ref={group}><Assembly metal={metal} /></group>
      <ContactShadows position={[0, 0, 0]} opacity={0.3} scale={10} blur={3.7} far={6} resolution={512} frames={1} color="#436556" />
    </>
  )
}

class SceneBoundary extends Component<{ children: ReactNode; onError?: () => void }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch() { this.props.onError?.() }
  render() { return this.state.failed ? null : this.props.children }
}

export default function ArchitectureScene(props: ArchitectureSceneProps) {
  return (
    <SceneBoundary onError={props.onError}>
      <Canvas shadows="percentage" dpr={[1, 1.5]} frameloop="demand" resize={{ scroll: false }}
        camera={{ position: [5.8, 4.9, 12], fov: 28.5, near: 0.1, far: 100 }}
        // Contact shadow render targets need a transparent clear alpha.
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        fallback="An architectural systems illustration is available when 3D is unsupported."
        style={{ width: '100%', height: '100%', touchAction: 'pan-y' }} aria-hidden="true">
        <Suspense fallback={null}><Architecture {...props} /></Suspense>
      </Canvas>
    </SceneBoundary>
  )
}
