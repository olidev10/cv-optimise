"use client";

import { useParams, useRouter } from "next/navigation";
import { useResumes } from "@/lib/useResumes";
import ResumeForm from "@/components/ResumeForm";
import { ResumeData } from "@/lib/types";
import Link from "next/link";

export default function EditResumePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { getResume, updateResume, loaded } = useResumes();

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

  const handleSave = (data: ResumeData) => {
    updateResume(id, data);
    router.push(`/resumes/${id}/preview`);
  };

  return (
    <div>
      <div className="mb-8 flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Modifier le CV</h1>
          <p className="text-slate-500 mt-1">{resume.meta.title}</p>
        </div>
        <Link
          href={`/resumes/${id}/preview`}
          className="px-4 py-2 bg-sky-50 hover:bg-sky-100 text-sky-700 border border-sky-200 rounded-xl text-sm font-medium transition-colors"
        >
          Aperçu →
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-sky-100 p-8">
        <ResumeForm initialData={resume} onSave={handleSave} />
      </div>
    </div>
  );
}
