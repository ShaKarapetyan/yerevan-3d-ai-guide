import { useRef } from "react"
import { useFrame } from "@react-three/fiber"

export default function LandmarkMesh({ item, isActive, onSelectLandmark }) {
  const materialRef = useRef()

  useFrame((state) => {
    if (isActive && materialRef.current) {
      const pulse = Math.sin(state.clock.elapsedTime * 3) * 0.3 + 0.5
      materialRef.current.emissiveIntensity = pulse
    }
  })

  return (
    <mesh onClick={() => onSelectLandmark && onSelectLandmark(item)}>
      <boxGeometry args={[0.8, item.position[1] * 2, 0.8]} />
      <meshStandardMaterial
        ref={materialRef}
        color={isActive ? "#38bdf8" : item.color}
        emissive={isActive ? "#38bdf8" : "#000000"}
        emissiveIntensity={isActive ? 0.5 : 0}
      />
    </mesh>
  )
}