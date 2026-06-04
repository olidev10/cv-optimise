"use client";

import { useRouter } from "next/navigation";
import { useResumes } from "@/lib/useResumes";
import ResumeForm from "@/components/ResumeForm";
import { ResumeData } from "@/lib/types";

const blankResume: Omit<ResumeData, "id" | "meta"> = {
  personal: {
    name: "",
    jobTitle: "",
    subtitle: "",
    summary: "",
    seekingType: "",
    seekingDetails: "",
  },
  contact: {
    phone: "",
    email: "",
    location: "",
    linkedin: "",
    github: "",
    portfolio: "",
    codingame: "",
  },
  languages: [],
  softSkills: [],
  interests: [],
  mobility: "",
  education: [],
  experience: [],
  projects: [],
  skills: [],
};

export default function NewResumePage() {
  const router = useRouter();
  const { createResume } = useResumes();

  const handleSave = (data: ResumeData) => {
    const id = createResume(data);
    router.push(`/resumes/${id}/preview`);
  };

  const initialData: ResumeData = {
    ...blankResume,
    id: "",
    meta: {
      title: "Mon nouveau CV",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Nouveau CV</h1>
        <p className="text-slate-500 mt-1">Remplissez les informations ci-dessous pour créer votre CV.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-sky-100 p-8">
        <ResumeForm initialData={initialData} onSave={handleSave} />
      </div>
    </div>
  );
}
