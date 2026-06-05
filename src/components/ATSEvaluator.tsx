"use client";

import { useState } from "react";
import { ResumeData } from "@/lib/types";
import { ATSResult } from "@/app/api/ats-evaluate/route";

interface Props {
  resume: ResumeData;
  onApplyOptimized: (optimized: ResumeData) => void;
  onClose: () => void;
}

function ScoreBadge({ score, label }: { score: number; label: string }) {
  const color =
    score >= 80
      ? "bg-emerald-100 text-emerald-700 border-emerald-300"
      : score >= 60
      ? "bg-amber-100 text-amber-700 border-amber-300"
      : "bg-red-100 text-red-700 border-red-300";

  const ring =
    score >= 80 ? "text-emerald-600" : score >= 60 ? "text-amber-500" : "text-red-500";

  return (
    <div className="flex flex-col items-center gap-1">
      <div className={`relative w-24 h-24 flex items-center justify-center rounded-full border-4 ${color}`}>
        <span className={`text-3xl font-bold ${ring}`}>{score}</span>
      </div>
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{label}</p>
    </div>
  );
}

export default function ATSEvaluator({ resume, onApplyOptimized, onClose }: Props) {
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ATSResult | null>(null);

  const handleEvaluate = async () => {
    if (!jobDescription.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/ats-evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resume, jobDescription }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Erreur inconnue");
        return;
      }
      setResult(data as ATSResult);
    } catch (e) {
      setError("Impossible de contacter l'API. Vérifiez votre connexion.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-800">Évaluation ATS</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Collez la fiche de poste — OpenAI optimise votre CV et calcule le score ATS
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 text-xl leading-none"
          >
            ✕
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto flex-1 px-6 py-5 space-y-5">
          {/* Job description input */}
          {!result && (
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                Description du poste
              </label>
              <textarea
                className="w-full h-52 px-3 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-800
                           focus:outline-none focus:ring-2 focus:ring-sky-300 focus:border-sky-400
                           placeholder:text-slate-300 resize-none"
                placeholder="Collez ici l'intégralité de la fiche de poste…"
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                disabled={loading}
              />
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">
              {error}
            </div>
          )}

          {/* Loading */}
          {loading && (
            <div className="flex flex-col items-center gap-3 py-8">
              <div className="w-10 h-10 border-4 border-sky-200 border-t-sky-500 rounded-full animate-spin" />
              <p className="text-sm text-slate-500">OpenAI analyse et optimise votre CV…</p>
            </div>
          )}

          {/* Results */}
          {result && (
            <div className="space-y-5">
              {/* Scores */}
              <div className="flex items-center justify-center gap-10 py-4 bg-slate-50 rounded-xl">
                <ScoreBadge score={result.originalScore} label="Score actuel" />
                <div className="flex flex-col items-center gap-1">
                  <span className="text-2xl text-slate-300">→</span>
                  <span className={`text-xs font-bold ${
                    result.optimizedScore > result.originalScore ? "text-emerald-600" : "text-slate-400"
                  }`}>
                    {result.optimizedScore > result.originalScore
                      ? `+${result.optimizedScore - result.originalScore} pts`
                      : ""}
                  </span>
                </div>
                <ScoreBadge score={result.optimizedScore} label="Score optimisé" />
              </div>

              {/* Feedback on original */}
              {result.originalFeedback?.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Problèmes détectés
                  </h3>
                  <ul className="space-y-1.5">
                    {result.originalFeedback.map((f, i) => (
                      <li key={i} className="flex gap-2 text-sm text-slate-700">
                        <span className="text-red-400 flex-shrink-0 mt-0.5">✗</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Improvements made */}
              {result.improvements?.length > 0 && (
                <div>
                  <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                    Améliorations apportées
                  </h3>
                  <ul className="space-y-1.5">
                    {result.improvements.map((imp, i) => (
                      <li key={i} className="flex gap-2 text-sm text-slate-700">
                        <span className="text-emerald-500 flex-shrink-0 mt-0.5">✓</span>
                        {imp}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="px-6 py-4 border-t border-slate-100 flex justify-between items-center gap-3">
          {!result ? (
            <>
              <button
                onClick={onClose}
                className="px-4 py-2 text-sm text-slate-600 hover:text-slate-800 transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={handleEvaluate}
                disabled={!jobDescription.trim() || loading}
                className="px-5 py-2 bg-sky-500 hover:bg-sky-600 disabled:bg-sky-200 text-white
                           text-sm font-semibold rounded-xl transition-colors shadow-sm"
              >
                {loading ? "Analyse en cours…" : "Lancer l'évaluation"}
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => { setResult(null); setJobDescription(""); }}
                className="px-4 py-2 text-sm text-slate-600 hover:text-slate-800 transition-colors"
              >
                ← Nouvelle évaluation
              </button>
              <button
                onClick={() => { onApplyOptimized(result.optimizedResume); onClose(); }}
                className="px-5 py-2 bg-emerald-500 hover:bg-emerald-600 text-white
                           text-sm font-semibold rounded-xl transition-colors shadow-sm"
              >
                Appliquer le CV optimisé
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
