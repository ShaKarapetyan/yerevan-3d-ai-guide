import { useState, useEffect } from "react";
import { useTourRoute } from "../hooks/useTourRoute";
import { LANDMARKS } from "../data/landmarks";

export default function AiChatPanel({ onRouteGenerated }) {
  const [input, setInput] = useState("");
  const { routeIds, guideMessage, loading, error, generateRoute } = useTourRoute();

  // Ճիշտ մոտեցում՝ useEffect-ով, ոչ թե render-ի ժամանակ
  useEffect(() => {
    if (routeIds.length > 0 && onRouteGenerated) {
      onRouteGenerated(routeIds);
    }
  }, [routeIds, onRouteGenerated]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const landmarksInfo = LANDMARKS.map(
      (l) => `${l.id}: ${l.name} (${l.category})`
    ).join(", ");

    await generateRoute(input, landmarksInfo);
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 md:right-auto md:w-96 bg-slate-900/95 border border-slate-700 rounded-xl p-4 text-white shadow-xl">
      <form onSubmit={handleSubmit} className="flex gap-2 mb-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Օրինակ՝ ունեմ 2 ժամ, սիրում եմ պատմություն..."
          className="flex-1 bg-slate-800 border border-slate-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-sky-500"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="bg-sky-600 hover:bg-sky-500 disabled:bg-slate-700 disabled:cursor-not-allowed rounded-lg px-4 py-2 text-sm font-medium transition-colors"
        >
          {loading ? "..." : "Հարցնել"}
        </button>
      </form>

      {error && (
        <div className="bg-red-900/50 border border-red-700 rounded-lg px-3 py-2 text-sm text-red-200">
          {error}
        </div>
      )}

      {guideMessage && !error && (
        <div className="bg-slate-800/50 rounded-lg px-3 py-2 text-sm text-slate-200 max-h-40 overflow-y-auto">
          {guideMessage}
        </div>
      )}
    </div>
  );
}