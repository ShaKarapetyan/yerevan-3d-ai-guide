import { useRef, useEffect } from "react"
import { useThree, useFrame } from "@react-three/fiber"
import { Vector3 } from "three"
import { LANDMARKS } from "../data/landmarks"

export default function CameraController({ activeRouteIds = [] }) {
  const { camera, controls } = useThree()
  const targetPosition = useRef(new Vector3())
  const isAnimating = useRef(false)

  useEffect(() => {
    if (activeRouteIds.length === 0) return

    const firstLandmark = LANDMARKS.find((l) => l.id === activeRouteIds[0])
    if (!firstLandmark) return

    const [x, y, z] = firstLandmark.position
    targetPosition.current.set(x + 4, y + 4, z + 4)
    isAnimating.current = true
  }, [activeRouteIds])

  useFrame(() => {
    if (!isAnimating.current) return

    camera.position.lerp(targetPosition.current, 0.015)

    if (controls) {
      const firstLandmark = LANDMARKS.find((l) => l.id === activeRouteIds[0])
      if (firstLandmark) {
        const [x, y, z] = firstLandmark.position
        controls.target.lerp(new Vector3(x, y, z), 0.015)
        controls.update()
      }
    }

    if (camera.position.distanceTo(targetPosition.current) < 0.1) {
      isAnimating.current = false
    }
  })

  return null
}