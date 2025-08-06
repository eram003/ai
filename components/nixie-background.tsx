"use client"

import type React from "react"
import { useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { Plane } from "@react-three/drei"
import type * as THREE from "three"

const NixieBackground: React.FC = () => {
  const shaderRef = useRef<THREE.ShaderMaterial>(null)

  const vertexShader = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `

  const fragmentShader = `
    uniform float time;
    varying vec2 vUv;

    float random(vec2 st) {
      return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
    }

    void main() {
      vec2 st = vUv;
      float r = random(st + time);
      
      vec3 color = vec3(0.0);
      
      // Nixie tube effect
      float nixie = step(0.95, r);
      color += nixie * vec3(1.0, 0.5, 0.2);
      
      // Add some blue glow
      color += smoothstep(0.9, 1.0, r) * vec3(0.2, 0.4, 1.0);
      
      gl_FragColor = vec4(color, 1.0);
    }
  `

  useFrame(({ clock }) => {
    if (shaderRef.current) {
      shaderRef.current.uniforms.time.value = clock.getElapsedTime()
    }
  })

  return (
    <Plane args={[2, 2]} position={[0, 0, -1]}>
      <shaderMaterial
        ref={shaderRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{
          time: { value: 0 },
        }}
      />
    </Plane>
  )
}

export default NixieBackground
