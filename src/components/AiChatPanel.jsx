import { useState, useEffect, useMemo } from "react";
import { useTourRoute } from "../hooks/useTourRoute";
import { LANDMARKS } from "../data/landmarks";

export default function AiChatPanel({ onRouteGenerated }) {
  const [input, setInput] = useState("");
  const { routeIds, guideMessage, loading, error, generateRoute } = useTourRoute();

  const landmarksInfo = useMemo(
    () => LANDMARKS.map((l) => `${l.id}: ${l.name} (${l.category})`).join(", "),
    []
  );

  useEffect(() => {
    if (routeIds.length > 0 && onRouteGenerated) {
      onRouteGenerated(routeIds);
    }
  }, [routeIds, onRouteGenerated]);

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = input.trim();

    if (!trimmed || loading) return;

    if (trimmed.length < 3) {
      alert("Խնդրում ենք գրել մի փոքր ավելի մանրամասն հարցում։");
      return;
    }

    if (trimmed.length > 300) {
      alert("Հարցումը չափազանց երկար է։ Խնդրում ենք կարճացնել։");
      return;
    }

    await generateRoute(trimmed, landmarksInfo);
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 md:right-auto md:w-96 max-h-[80vh] overflow-y-auto bg-slate-900/95 border border-slate-700 rounded-xl p-4 text-white shadow-xl">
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
          className="bg-sky-600 hover:bg-sky-500 disabled:bg-slate-700 disabled:cursor-not-allowed rounded-lg px-4 py-2 text-sm font-medium transition-colors min-w-20 flex items-center justify-center"
        >
          {loading ? (
            <span className="flex gap-1">
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:-0.3s]"></span>
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:-0.15s]"></span>
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce"></span>
            </span>
          ) : (
            "Հարցնել"
          )}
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
          {routeIds.length === 0 && (
            <p className="text-amber-300 text-xs mt-2">
              AI-ն չգտավ հստակ երթուղի։ Փորձիր ավելի կոնկրետ նկարագրել (օրինակ՝ քանի ժամ ունես, ինչ ես սիրում)։
            </p>
          )}
        </div>
      )}
    </div>
  );
}