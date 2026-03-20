'use client'

import { Suspense, useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sphere, Box, Torus, Icosahedron } from '@react-three/drei'
import * as THREE from 'three'

function FloatingParticles({ count = 200 }: { count?: number }) {
  const mesh = useRef<THREE.Points>(null)
  const { mouse } = useThree()
  
  const [positions, sizes] = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20
      sizes[i] = Math.random() * 2 + 0.5
    }
    
    return [positions, sizes]
  }, [count])

  useFrame((state) => {
    if (!mesh.current) return
    mesh.current.rotation.x = state.clock.elapsedTime * 0.05
    mesh.current.rotation.y = state.clock.elapsedTime * 0.08
    mesh.current.position.x = mouse.x * 0.5
    mesh.current.position.y = mouse.y * 0.5
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={count}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#00d4ff"
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function FloatingCube() {
  const mesh = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!mesh.current) return
    mesh.current.rotation.x = state.clock.elapsedTime * 0.3
    mesh.current.rotation.y = state.clock.elapsedTime * 0.4
  })

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <Box ref={mesh} args={[1, 1, 1]} position={[-3, 1, -2]}>
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={0.3}
          wireframe
          transparent
          opacity={0.8}
        />
      </Box>
    </Float>
  )
}

function FloatingSphere() {
  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={1.5}>
      <Sphere args={[0.8, 32, 32]} position={[3, -1, -1]}>
        <MeshDistortMaterial
          color="#6366f1"
          emissive="#6366f1"
          emissiveIntensity={0.2}
          distort={0.4}
          speed={2}
          transparent
          opacity={0.7}
        />
      </Sphere>
    </Float>
  )
}

function FloatingTorus() {
  const mesh = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!mesh.current) return
    mesh.current.rotation.x = state.clock.elapsedTime * 0.2
    mesh.current.rotation.z = state.clock.elapsedTime * 0.3
  })

  return (
    <Float speed={2.5} rotationIntensity={0.4} floatIntensity={0.8}>
      <Torus ref={mesh} args={[0.6, 0.2, 16, 32]} position={[2, 2, -3]}>
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={0.4}
          wireframe
        />
      </Torus>
    </Float>
  )
}

function FloatingIcosahedron() {
  const mesh = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!mesh.current) return
    mesh.current.rotation.x = state.clock.elapsedTime * 0.15
    mesh.current.rotation.y = state.clock.elapsedTime * 0.25
  })

  return (
    <Float speed={1.8} rotationIntensity={0.6} floatIntensity={1.2}>
      <Icosahedron ref={mesh} args={[0.7]} position={[-2.5, -1.5, -2]}>
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={0.3}
          wireframe
          transparent
          opacity={0.9}
        />
      </Icosahedron>
    </Float>
  )
}

function CentralOrb() {
  const mesh = useRef<THREE.Mesh>(null)
  const { mouse } = useThree()

  useFrame((state) => {
    if (!mesh.current) return
    mesh.current.rotation.x = state.clock.elapsedTime * 0.1
    mesh.current.rotation.y = state.clock.elapsedTime * 0.15
    mesh.current.position.x = mouse.x * 0.3
    mesh.current.position.y = mouse.y * 0.3
  })

  return (
    <Sphere ref={mesh} args={[1.5, 64, 64]} position={[0, 0, 0]}>
      <MeshDistortMaterial
        color="#0a0a14"
        emissive="#00d4ff"
        emissiveIntensity={0.1}
        distort={0.3}
        speed={1.5}
        roughness={0.2}
        metalness={0.8}
      />
    </Sphere>
  )
}

export default function Scene3D() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.2} />
          <pointLight position={[10, 10, 10]} intensity={0.8} color="#00d4ff" />
          <pointLight position={[-10, -10, -10]} intensity={0.4} color="#a855f7" />
          <spotLight
            position={[0, 10, 0]}
            angle={0.3}
            penumbra={1}
            intensity={0.5}
            color="#00d4ff"
          />
          
          <FloatingParticles count={300} />
          <CentralOrb />
          <FloatingCube />
          <FloatingSphere />
          <FloatingTorus />
          <FloatingIcosahedron />
          
          <fog attach="fog" args={['#0a0a14', 5, 20]} />
        </Suspense>
      </Canvas>
    </div>
  )
}
