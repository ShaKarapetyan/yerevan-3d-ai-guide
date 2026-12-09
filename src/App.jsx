import { useState } from "react"
import MapScene from "./components/MapScene"
import AiChatPanel from "./components/AiChatPanel"
import "./App.css"

function App() {
  const [activeRouteIds, setActiveRouteIds] = useState([])

  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <MapScene
        activeRouteIds={activeRouteIds}
        onSelectLandmark={(item) => console.log("Selected:", item.name)}
      />
      <AiChatPanel onRouteGenerated={setActiveRouteIds} />
    </div>
  )
}

export default App