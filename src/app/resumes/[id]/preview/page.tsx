"use client";

import { useParams } from "next/navigation";
import { useResumes } from "@/lib/useResumes";
import ClassicTemplate from "@/components/templates/ClassicTemplate";
import ModernTemplate from "@/components/templates/ModernTemplate";
import ATSEvaluator from "@/components/ATSEvaluator";
import Link from "next/link";
import { useState } from "react";
import { ResumeData } from "@/lib/types";

type Template = "classic" | "modern";

const TEMPLATES: { id: Template; name: string; description: string }[] = [
  {
    id: "modern",
    name: "Modern",
    description: "Header sombre + layout épuré",
  },
  {
    id: "classic",
    name: "Classic",
    description: "Sidebar colorée + contenu structuré",
  },
];

export default function PreviewPage() {
  const { id } = useParams<{ id: string }>();
  const { getResume, updateResume, loaded } = useResumes();
  const [template, setTemplate] = useState<Template>("modern");
  const [showATS, setShowATS] = useState(false);
  // Local override: when the user applies an optimised resume we show it here
  // without permanently saving until they explicitly confirm.
  const [previewOverride, setPreviewOverride] = useState<ResumeData | null>(null);

  if (!loaded) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-sky-200 border-t-sky-500 rounded-full animate-spin" />
      </div>
    );
  }

  const resume = getResume(id);

  if (!resume) {
    return (
      <div className="text-center py-24">
        <p className="text-slate-500 mb-4">CV introuvable.</p>
        <Link href="/" className="text-sky-500 underline">Retour à l&apos;accueil</Link>
      </div>
    );
  }

  const displayed = previewOverride ?? resume;

  const handleExportPDF = () => {
    const originalTitle = document.title;
    document.title = `${displayed.personal.name.replace(/\s+/g, "_")}_CV`;
    window.print();
    document.title = originalTitle;
  };

  const handleApplyOptimized = (optimized: ResumeData) => {
    setPreviewOverride(optimized);
  };

  const handleSaveOptimized = () => {
    if (!previewOverride) return;
    updateResume(id, previewOverride);
    setPreviewOverride(null);
  };

  return (
    <div>
      {/* ATS optimised banner */}
      {previewOverride && (
        <div className="mb-4 flex items-center gap-3 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">
          <span className="text-emerald-600 text-sm font-medium flex-1">
            ✓ Aperçu du CV optimisé par ATS — les modifications ne sont pas encore sauvegardées.
          </span>
          <button
            onClick={handleSaveOptimized}
            className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold rounded-lg transition-colors"
          >
            Sauvegarder
          </button>
          <button
            onClick={() => setPreviewOverride(null)}
            className="px-3 py-1.5 bg-white hover:bg-slate-50 text-slate-600 text-xs font-medium border border-slate-200 rounded-lg transition-colors"
          >
            Annuler
          </button>
        </div>
      )}

      {/* Toolbar */}
      <div className="mb-6 flex flex-wrap items-center gap-4 justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Aperçu du CV</h1>
          <p className="text-slate-500 mt-0.5 text-sm">{displayed.meta.title}</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Link
            href={`/resumes/${id}/edit`}
            className="px-4 py-2 bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 rounded-xl text-sm font-medium transition-colors"
          >
            ✏️ Modifier
          </Link>
          <button
            onClick={() => setShowATS(true)}
            className="px-4 py-2 bg-violet-500 hover:bg-violet-600 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm"
          >
            🤖 Évaluation ATS
          </button>
          <button
            onClick={handleExportPDF}
            className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-white text-sm font-semibold rounded-xl transition-colors shadow-sm"
          >
            ⬇ Exporter PDF
          </button>
        </div>
      </div>

      {/* Template selector */}
      <div className="mb-6">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Template</p>
        <div className="flex gap-3">
          {TEMPLATES.map((t) => (
            <button
              key={t.id}
              onClick={() => setTemplate(t.id)}
              className={`px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                template === t.id
                  ? "bg-sky-500 text-white border-sky-500 shadow-sm"
                  : "bg-white text-slate-600 border-slate-200 hover:border-sky-300 hover:text-sky-600"
              }`}
            >
              <span className="font-semibold">{t.name}</span>
              <span className={`block text-xs mt-0.5 ${template === t.id ? "text-sky-100" : "text-slate-400"}`}>
                {t.description}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Resume preview */}
      <div className="overflow-x-auto">
        <div className="shadow-xl rounded-lg overflow-hidden inline-block">
          {template === "classic" ? (
            <ClassicTemplate resume={displayed} />
          ) : (
            <ModernTemplate resume={displayed} />
          )}
        </div>
      </div>

      {/* ATS modal */}
      {showATS && (
        <ATSEvaluator
          resume={resume}
          onApplyOptimized={handleApplyOptimized}
          onClose={() => setShowATS(false)}
        />
      )}
    </div>
  );
}
