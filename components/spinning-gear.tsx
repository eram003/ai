"use client"

import type React from "react"
import { useRef, useMemo } from "react"
import { useFrame } from "@react-three/fiber"
import * as THREE from "three"

interface SpinningGearProps {
  position: [number, number, number]
  scale?: number
  rotation?: [number, number, number]
  color?: string
}

const SpinningGear: React.FC<SpinningGearProps> = ({
  position,
  scale = 1,
  rotation = [0, 0, 0],
  color = "#808080",
}) => {
  const gearRef = useRef<THREE.Mesh>(null)

  const gearGeometry = useMemo(() => {
    const outerRadius = 1
    const innerRadius = 0.8
    const teeth = 10
    const toothDepth = 0.2

    const shape = new THREE.Shape()
    shape.moveTo(outerRadius, 0)

    for (let i = 0; i < teeth; i++) {
      const angle = (i / teeth) * Math.PI * 2
      const nextAngle = ((i + 1) / teeth) * Math.PI * 2

      shape.lineTo(Math.cos(angle) * outerRadius, Math.sin(angle) * outerRadius)

      shape.lineTo(
        Math.cos(angle + 0.1) * (outerRadius + toothDepth),
        Math.sin(angle + 0.1) * (outerRadius + toothDepth),
      )

      shape.lineTo(
        Math.cos(nextAngle - 0.1) * (outerRadius + toothDepth),
        Math.sin(nextAngle - 0.1) * (outerRadius + toothDepth),
      )

      shape.lineTo(Math.cos(nextAngle) * outerRadius, Math.sin(nextAngle) * outerRadius)
    }

    const hole = new THREE.Path()
    hole.moveTo(innerRadius, 0)
    for (let i = 0; i < 50; i++) {
      const angle = (i / 50) * Math.PI * 2
      hole.lineTo(Math.cos(angle) * innerRadius, Math.sin(angle) * innerRadius)
    }
    shape.holes.push(hole)

    const extrudeSettings = {
      steps: 1,
      depth: 0.1,
      bevelEnabled: false,
    }

    return new THREE.ExtrudeGeometry(shape, extrudeSettings)
  }, [])

  useFrame((state, delta) => {
    if (gearRef.current) {
      gearRef.current.rotation.z += delta * 0.5
    }
  })

  return (
    <mesh ref={gearRef} position={position} scale={scale} rotation={rotation} geometry={gearGeometry}>
      <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
    </mesh>
  )
}

export default SpinningGear
