"use client";

import { useResumes } from "@/lib/useResumes";
import ResumeCard from "@/components/ResumeCard";
import Link from "next/link";

export default function HomePage() {
  const { resumes, loaded, deleteResume } = useResumes();

  if (!loaded) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-sky-200 border-t-sky-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div>
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Mes CVs</h1>
        <p className="text-slate-500 mt-1">Gérez, prévisualisez et exportez vos CVs en PDF.</p>
      </div>

      {resumes.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="text-6xl mb-4">📄</div>
          <h2 className="text-xl font-semibold text-slate-700 mb-2">Aucun CV pour l'instant</h2>
          <p className="text-slate-400 mb-6">Créez votre premier CV en quelques minutes.</p>
          <Link
            href="/resumes/new"
            className="px-6 py-3 bg-sky-500 hover:bg-sky-600 text-white font-semibold rounded-xl transition-colors shadow"
          >
            + Créer mon premier CV
          </Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {resumes.map((r) => (
              <ResumeCard key={r.id} resume={r} onDelete={deleteResume} />
            ))}

            {/* Add new card */}
            <Link
              href="/resumes/new"
              className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-sky-200 hover:border-sky-400 bg-white hover:bg-sky-50 transition-colors min-h-[220px] gap-3 text-sky-400 hover:text-sky-600"
            >
              <span className="text-4xl">+</span>
              <span className="text-sm font-semibold">Nouveau CV</span>
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
