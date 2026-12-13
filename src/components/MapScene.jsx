import { useState, useEffect } from "react"
import { Canvas } from "@react-three/fiber"
import { OrbitControls, Html } from "@react-three/drei"
import { LANDMARKS } from "../data/landmarks"
import RouteLine from "./RouteLine"
import CameraController from "./CameraController"

export default function MapScene({ activeRouteIds = [], onSelectLandmark }) {
  return (
    <Canvas camera={{ position: [10, 10, 10], fov: 45 }} dpr={[1, 2]}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 15, 10]} intensity={1} />
      <OrbitControls makeDefault maxPolarAngle={Math.PI / 2.2} />
      <CameraController activeRouteIds={activeRouteIds} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[3, 0, 5]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>

      {/* Dummy Html՝ drei-ի mounting race-ը խուսափելու համար */}
      <Html style={{ display: "none" }}>
        <div />
      </Html>

      {LANDMARKS.map((item) => {
        const isActive = activeRouteIds.includes(item.id)

        return (
          <group key={item.id} position={item.position}>
            <mesh onClick={() => onSelectLandmark && onSelectLandmark(item)}>
              <boxGeometry args={[0.8, item.position[1] * 2, 0.8]} />
              <meshStandardMaterial
                color={isActive ? "#38bdf8" : item.color}
                emissive={isActive ? "#38bdf8" : "#000000"}
                emissiveIntensity={isActive ? 0.5 : 0}
              />
            </mesh>
            <Html position={[0, item.position[1] + 0.6, 0]} center>
              <div
                className={`text-xs px-2 py-1 rounded whitespace-nowrap border ${
                  isActive
                    ? "bg-sky-600/90 border-sky-400 text-white font-semibold"
                    : "bg-slate-900/90 border-slate-700 text-white"
                }`}
              >
                {item.name}
              </div>
            </Html>
          </group>
        )
      })}

      <RouteLine activeRouteIds={activeRouteIds} />
    </Canvas>
  )
}