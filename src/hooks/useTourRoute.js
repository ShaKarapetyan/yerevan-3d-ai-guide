import { useState } from "react";

export function useTourRoute() {
  const [routeIds, setRouteIds] = useState([]);
  const [guideMessage, setGuideMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function generateRoute(userPrompt, landmarksInfo) {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/generate-route", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userPrompt, landmarksInfo }),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();

      if (data.error) {
        throw new Error(data.error);
      }

      setRouteIds(data.routeIds || []);
      setGuideMessage(data.guideMessage || "");
    } catch (err) {
      setError(err.message || "Ինչ-որ բան սխալ գնաց։ Փորձիր կրկին։");
      setRouteIds([]);
      setGuideMessage("");
    } finally {
      setLoading(false);
    }
  }

  return { routeIds, guideMessage, loading, error, generateRoute };
}