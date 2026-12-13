import { Line } from "@react-three/drei"
import { LANDMARKS } from "../data/landmarks"

export default function RouteLine({ activeRouteIds = [] }) {
  if (activeRouteIds.length < 2) return null

  const points = activeRouteIds
    .map((id) => {
      const landmark = LANDMARKS.find((l) => l.id === id)
      if (!landmark) return null
      // Գիծը մի փոքր բարձրացնում ենք landmark-ի գագաթից, որպեսզի տեսանելի լինի
      return [
        landmark.position[0],
        landmark.position[1] + 0.3,
        landmark.position[2],
      ]
    })
    .filter(Boolean)

  if (points.length < 2) return null

  return (
    <Line
      points={points}
      color="#38bdf8"
      lineWidth={3}
      dashed={false}
    />
  )
}