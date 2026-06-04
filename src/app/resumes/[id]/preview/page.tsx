"use client";

import { useParams } from "next/navigation";
import { useResumes } from "@/lib/useResumes";
import ClassicTemplate from "@/components/templates/ClassicTemplate";
import ModernTemplate from "@/components/templates/ModernTemplate";
import Link from "next/link";
import { useState } from "react";

type Template = "classic" | "modern";

const TEMPLATES: { id: Template; name: string; description: string }[] = [
  {
    id: "classic",
    name: "Classic",
    description: "Sidebar colorée + contenu structuré",
  },
  {
    id: "modern",
    name: "Modern",
    description: "Header sombre + layout épuré",
  },
];

export default function PreviewPage() {
  const { id } = useParams<{ id: string }>();
  const { getResume, loaded } = useResumes();
  const [template, setTemplate] = useState<Template>("classic");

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

  const handleExportPDF = () => {
    // Use the browser's native print-to-PDF — produces a real text-based PDF
    // (fonts, selectable text, vectors) without any image rasterisation.
    // The @media print rules in globals.css hide everything except #resume-template.
    const originalTitle = document.title;
    document.title = `${resume.personal.name.replace(/\s+/g, "_")}_CV`;
    window.print();
    document.title = originalTitle;
  };

  return (
    <div>
      {/* Toolbar */}
      <div className="mb-6 flex flex-wrap items-center gap-4 justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Aperçu du CV</h1>
          <p className="text-slate-500 mt-0.5 text-sm">{resume.meta.title}</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Link
            href={`/resumes/${id}/edit`}
            className="px-4 py-2 bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 rounded-xl text-sm font-medium transition-colors"
          >
            ✏️ Modifier
          </Link>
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
            <ClassicTemplate resume={resume} />
          ) : (
            <ModernTemplate resume={resume} />
          )}
        </div>
      </div>
    </div>
  );
}
