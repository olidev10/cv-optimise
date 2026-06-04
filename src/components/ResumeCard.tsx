"use client";

import Link from "next/link";
import { ResumeData } from "@/lib/types";

interface Props {
  resume: ResumeData;
  onDelete: (id: string) => void;
}

export default function ResumeCard({ resume, onDelete }: Props) {
  const updatedAt = new Date(resume.meta.updatedAt).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const initials = resume.personal.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="bg-white rounded-2xl border border-sky-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden group">
      {/* Card header */}
      <div className="bg-gradient-to-br from-sky-50 to-sky-100 p-6 flex items-center gap-4">
        {resume.personal.photo ? (
          <img
            src={resume.personal.photo}
            alt={resume.personal.name}
            className="w-14 h-14 rounded-full object-cover border-2 border-white shadow"
          />
        ) : (
          <div className="w-14 h-14 rounded-full bg-sky-500 border-2 border-white shadow flex items-center justify-center text-white text-lg font-bold">
            {initials}
          </div>
        )}
        <div className="min-w-0">
          <h3 className="font-bold text-slate-800 truncate">{resume.personal.name}</h3>
          <p className="text-sky-600 text-sm truncate">{resume.personal.jobTitle}</p>
          {resume.contact.location && (
            <p className="text-slate-400 text-xs">{resume.contact.location}</p>
          )}
        </div>
      </div>

      {/* Card body */}
      <div className="p-4">
        <p className="text-xs text-slate-400 mb-1 font-medium truncate">{resume.meta.title}</p>
        <p className="text-xs text-slate-400">Modifié le {updatedAt}</p>

        <div className="mt-4 flex gap-2">
          <Link
            href={`/resumes/${resume.id}/preview`}
            className="flex-1 text-center px-3 py-2 bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold rounded-lg transition-colors"
          >
            Aperçu & PDF
          </Link>
          <Link
            href={`/resumes/${resume.id}/edit`}
            className="flex-1 text-center px-3 py-2 bg-sky-50 hover:bg-sky-100 text-sky-700 text-xs font-semibold rounded-lg border border-sky-200 transition-colors"
          >
            Modifier
          </Link>
          <button
            onClick={() => {
              if (confirm(`Supprimer « ${resume.meta.title} » ?`)) {
                onDelete(resume.id);
              }
            }}
            className="px-3 py-2 bg-red-50 hover:bg-red-100 text-red-500 text-xs font-semibold rounded-lg border border-red-100 transition-colors"
          >
            🗑
          </button>
        </div>
      </div>
    </div>
  );
}
