"use client";

import { useState, useRef } from "react";
import { ResumeData, EducationEntry, ExperienceEntry, ProjectEntry, SkillCategory, Language } from "@/lib/types";

type Section = "personal" | "contact" | "education" | "experience" | "projects" | "skills" | "extra";

const TABS: { id: Section; label: string }[] = [
  { id: "personal", label: "Identité" },
  { id: "contact", label: "Contact" },
  { id: "education", label: "Formation" },
  { id: "experience", label: "Expérience" },
  { id: "projects", label: "Projets" },
  { id: "skills", label: "Compétences" },
  { id: "extra", label: "Divers" },
];

function uid() {
  return `id_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

interface Props {
  initialData: ResumeData;
  onSave: (data: ResumeData) => void;
  isSaving?: boolean;
}

export default function ResumeForm({ initialData, onSave, isSaving }: Props) {
  const [data, setData] = useState<ResumeData>(initialData);
  const [tab, setTab] = useState<Section>("personal");
  const photoRef = useRef<HTMLInputElement>(null);

  const update = (path: string, value: unknown) => {
    setData((prev) => {
      const next = JSON.parse(JSON.stringify(prev)) as ResumeData;
      const parts = path.split(".");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let obj: any = next;
      for (let i = 0; i < parts.length - 1; i++) obj = obj[parts[i]];
      obj[parts[parts.length - 1]] = value;
      return next;
    });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      update("personal.photo", ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  // Education helpers
  const addEducation = () => {
    const entry: EducationEntry = { id: uid(), school: "", location: "", period: "", degree: "", bullets: [] };
    setData((p) => ({ ...p, education: [...p.education, entry] }));
  };
  const updateEducation = (id: string, key: keyof EducationEntry, val: unknown) => {
    setData((p) => ({ ...p, education: p.education.map((e) => e.id === id ? { ...e, [key]: val } : e) }));
  };
  const removeEducation = (id: string) => {
    setData((p) => ({ ...p, education: p.education.filter((e) => e.id !== id) }));
  };

  // Experience helpers
  const addExperience = () => {
    const entry: ExperienceEntry = { id: uid(), company: "", role: "", location: "", period: "", bullets: [] };
    setData((p) => ({ ...p, experience: [...p.experience, entry] }));
  };
  const updateExperience = (id: string, key: keyof ExperienceEntry, val: unknown) => {
    setData((p) => ({ ...p, experience: p.experience.map((e) => e.id === id ? { ...e, [key]: val } : e) }));
  };
  const removeExperience = (id: string) => {
    setData((p) => ({ ...p, experience: p.experience.filter((e) => e.id !== id) }));
  };

  // Project helpers
  const addProject = () => {
    const entry: ProjectEntry = { id: uid(), name: "", description: "", codeUrl: "", demoUrl: "" };
    setData((p) => ({ ...p, projects: [...p.projects, entry] }));
  };
  const updateProject = (id: string, key: keyof ProjectEntry, val: string) => {
    setData((p) => ({ ...p, projects: p.projects.map((e) => e.id === id ? { ...e, [key]: val } : e) }));
  };
  const removeProject = (id: string) => {
    setData((p) => ({ ...p, projects: p.projects.filter((e) => e.id !== id) }));
  };

  // Skills helpers
  const addSkillCategory = () => {
    const entry: SkillCategory = { id: uid(), label: "", items: [] };
    setData((p) => ({ ...p, skills: [...p.skills, entry] }));
  };
  const updateSkillCategory = (id: string, key: keyof SkillCategory, val: unknown) => {
    setData((p) => ({ ...p, skills: p.skills.map((s) => s.id === id ? { ...s, [key]: val } : s) }));
  };
  const removeSkillCategory = (id: string) => {
    setData((p) => ({ ...p, skills: p.skills.filter((s) => s.id !== id) }));
  };

  // Language helpers
  const addLanguage = () => {
    const entry: Language = { id: uid(), name: "", level: "" };
    setData((p) => ({ ...p, languages: [...p.languages, entry] }));
  };
  const updateLanguage = (id: string, key: keyof Language, val: string) => {
    setData((p) => ({ ...p, languages: p.languages.map((l) => l.id === id ? { ...l, [key]: val } : l) }));
  };
  const removeLanguage = (id: string) => {
    setData((p) => ({ ...p, languages: p.languages.filter((l) => l.id !== id) }));
  };

  const handleListField = (field: "softSkills" | "interests", raw: string) => {
    const arr = raw.split("\n").map((s) => s.trim()).filter(Boolean);
    setData((p) => ({ ...p, [field]: arr }));
  };

  const handleBullets = (
    list: "education" | "experience",
    id: string,
    raw: string
  ) => {
    const arr = raw.split("\n").map((s) => s.trim()).filter(Boolean);
    if (list === "education") updateEducation(id, "bullets", arr);
    else updateExperience(id, "bullets", arr);
  };

  const handleSkillItems = (id: string, raw: string) => {
    const arr = raw.split(",").map((s) => s.trim()).filter(Boolean);
    updateSkillCategory(id, "items", arr);
  };

  return (
    <div>
      {/* Title field */}
      <div className="mb-6">
        <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
          Titre du CV
        </label>
        <input
          className={inputCls}
          value={data.meta.title}
          onChange={(e) => update("meta.title", e.target.value)}
          placeholder="Ex : Mon CV Développeur"
        />
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1 mb-6 border-b border-sky-100 pb-3">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              tab === t.id
                ? "bg-sky-500 text-white"
                : "text-slate-600 hover:bg-sky-50 hover:text-sky-700"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* ──────────── PERSONAL ──────────── */}
      {tab === "personal" && (
        <div className="space-y-4">
          <SectionTitle>Informations personnelles</SectionTitle>

          {/* Photo */}
          <div>
            <label className={labelCls}>Photo (optionnel)</label>
            <div className="flex items-center gap-4">
              {data.personal.photo ? (
                <img src={data.personal.photo} alt="photo" className="w-20 h-20 rounded-full object-cover border-2 border-sky-300" />
              ) : (
                <div className="w-20 h-20 rounded-full bg-sky-100 border-2 border-sky-200 flex items-center justify-center text-sky-400 text-2xl font-bold">
                  {data.personal.name ? data.personal.name.split(" ").map((n) => n[0]).join("").slice(0, 2) : "?"}
                </div>
              )}
              <div>
                <button
                  type="button"
                  onClick={() => photoRef.current?.click()}
                  className="px-3 py-1.5 bg-sky-50 text-sky-700 border border-sky-200 rounded-lg text-sm hover:bg-sky-100 transition-colors"
                >
                  Choisir une photo
                </button>
                {data.personal.photo && (
                  <button
                    type="button"
                    onClick={() => update("personal.photo", "")}
                    className="ml-2 px-3 py-1.5 bg-red-50 text-red-600 border border-red-200 rounded-lg text-sm hover:bg-red-100 transition-colors"
                  >
                    Supprimer
                  </button>
                )}
                <input ref={photoRef} type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
              </div>
            </div>
          </div>

          <Row>
            <Field label="Nom complet *">
              <input className={inputCls} value={data.personal.name} onChange={(e) => update("personal.name", e.target.value)} placeholder="Ex : Olivier KOUASSI" />
            </Field>
            <Field label="Âge">
              <input className={inputCls} type="number" value={data.personal.age ?? ""} onChange={(e) => update("personal.age", e.target.value ? Number(e.target.value) : undefined)} placeholder="26" />
            </Field>
          </Row>

          <Row>
            <Field label="Titre du poste *">
              <input className={inputCls} value={data.personal.jobTitle} onChange={(e) => update("personal.jobTitle", e.target.value)} placeholder="Ex : Développeur Fullstack" />
            </Field>
            <Field label="Sous-titre">
              <input className={inputCls} value={data.personal.subtitle ?? ""} onChange={(e) => update("personal.subtitle", e.target.value)} placeholder="Ex : TypeScript | React" />
            </Field>
          </Row>

          <Row>
            <Field label="Type de recherche">
              <input className={inputCls} value={data.personal.seekingType ?? ""} onChange={(e) => update("personal.seekingType", e.target.value)} placeholder="Ex : Alternance, CDI, Stage…" />
            </Field>
            <Field label="Détails">
              <input className={inputCls} value={data.personal.seekingDetails ?? ""} onChange={(e) => update("personal.seekingDetails", e.target.value)} placeholder="Ex : (18 mois) 1 sem école / 3 sem entreprise" />
            </Field>
          </Row>

          <Field label="Résumé / Accroche">
            <textarea
              className={`${inputCls} h-24 resize-none`}
              value={data.personal.summary ?? ""}
              onChange={(e) => update("personal.summary", e.target.value)}
              placeholder="Décrivez votre profil en quelques phrases…"
            />
          </Field>
        </div>
      )}

      {/* ──────────── CONTACT ──────────── */}
      {tab === "contact" && (
        <div className="space-y-4">
          <SectionTitle>Coordonnées</SectionTitle>
          <Row>
            <Field label="Téléphone">
              <input className={inputCls} value={data.contact.phone} onChange={(e) => update("contact.phone", e.target.value)} placeholder="+33 6 00 00 00 00" />
            </Field>
            <Field label="Email">
              <input className={inputCls} type="email" value={data.contact.email} onChange={(e) => update("contact.email", e.target.value)} placeholder="nom@email.com" />
            </Field>
          </Row>
          <Field label="Localisation">
            <input className={inputCls} value={data.contact.location ?? ""} onChange={(e) => update("contact.location", e.target.value)} placeholder="Paris, France" />
          </Field>
          <Row>
            <Field label="LinkedIn (URL)">
              <input className={inputCls} value={data.contact.linkedin ?? ""} onChange={(e) => update("contact.linkedin", e.target.value)} placeholder="https://linkedin.com/in/…" />
            </Field>
            <Field label="GitHub (URL)">
              <input className={inputCls} value={data.contact.github ?? ""} onChange={(e) => update("contact.github", e.target.value)} placeholder="https://github.com/…" />
            </Field>
          </Row>
          <Row>
            <Field label="Portfolio (URL)">
              <input className={inputCls} value={data.contact.portfolio ?? ""} onChange={(e) => update("contact.portfolio", e.target.value)} placeholder="https://…" />
            </Field>
            <Field label="Codingame (URL)">
              <input className={inputCls} value={data.contact.codingame ?? ""} onChange={(e) => update("contact.codingame", e.target.value)} placeholder="https://…" />
            </Field>
          </Row>
        </div>
      )}

      {/* ──────────── EDUCATION ──────────── */}
      {tab === "education" && (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <SectionTitle>Formations</SectionTitle>
            <AddBtn onClick={addEducation}>+ Ajouter</AddBtn>
          </div>
          {data.education.length === 0 && <EmptyState>Aucune formation. Cliquez sur « + Ajouter ».</EmptyState>}
          {data.education.map((edu) => (
            <div key={edu.id} className="border border-sky-100 rounded-xl p-4 space-y-3 bg-sky-50/30">
              <div className="flex justify-between items-center">
                <p className="font-semibold text-slate-700 text-sm">{edu.school || "Nouvelle formation"}</p>
                <button onClick={() => removeEducation(edu.id)} className="text-red-400 hover:text-red-600 text-xs">Supprimer</button>
              </div>
              <Row>
                <Field label="École / Établissement">
                  <input className={inputCls} value={edu.school} onChange={(e) => updateEducation(edu.id, "school", e.target.value)} placeholder="Ex : OpenClassrooms" />
                </Field>
                <Field label="Ville / Pays">
                  <input className={inputCls} value={edu.location} onChange={(e) => updateEducation(edu.id, "location", e.target.value)} placeholder="Paris, France" />
                </Field>
              </Row>
              <Row>
                <Field label="Période">
                  <input className={inputCls} value={edu.period} onChange={(e) => updateEducation(edu.id, "period", e.target.value)} placeholder="Septembre 2023 – Juin 2025" />
                </Field>
                <Field label="Diplôme / Titre">
                  <input className={inputCls} value={edu.degree} onChange={(e) => updateEducation(edu.id, "degree", e.target.value)} placeholder="Titre professionnel …" />
                </Field>
              </Row>
              <Field label="Points clés (1 par ligne)">
                <textarea
                  className={`${inputCls} h-20 resize-none`}
                  value={edu.bullets.join("\n")}
                  onChange={(e) => handleBullets("education", edu.id, e.target.value)}
                  placeholder={"Réalisation de sites web responsives\nMise en œuvre d'APIs REST"}
                />
              </Field>
            </div>
          ))}
        </div>
      )}

      {/* ──────────── EXPERIENCE ──────────── */}
      {tab === "experience" && (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <SectionTitle>Expériences professionnelles</SectionTitle>
            <AddBtn onClick={addExperience}>+ Ajouter</AddBtn>
          </div>
          {data.experience.length === 0 && <EmptyState>Aucune expérience. Cliquez sur « + Ajouter ».</EmptyState>}
          {data.experience.map((exp) => (
            <div key={exp.id} className="border border-sky-100 rounded-xl p-4 space-y-3 bg-sky-50/30">
              <div className="flex justify-between items-center">
                <p className="font-semibold text-slate-700 text-sm">{exp.company || "Nouvelle expérience"}</p>
                <button onClick={() => removeExperience(exp.id)} className="text-red-400 hover:text-red-600 text-xs">Supprimer</button>
              </div>
              <Row>
                <Field label="Entreprise">
                  <input className={inputCls} value={exp.company} onChange={(e) => updateExperience(exp.id, "company", e.target.value)} placeholder="Ex : Google" />
                </Field>
                <Field label="Rôle / Poste">
                  <input className={inputCls} value={exp.role} onChange={(e) => updateExperience(exp.id, "role", e.target.value)} placeholder="Ex : Développeur Frontend" />
                </Field>
              </Row>
              <Row>
                <Field label="Lieu">
                  <input className={inputCls} value={exp.location} onChange={(e) => updateExperience(exp.id, "location", e.target.value)} placeholder="Paris" />
                </Field>
                <Field label="Période">
                  <input className={inputCls} value={exp.period} onChange={(e) => updateExperience(exp.id, "period", e.target.value)} placeholder="Jan 2023 – Déc 2024" />
                </Field>
              </Row>
              <Field label="Missions (1 par ligne)">
                <textarea
                  className={`${inputCls} h-20 resize-none`}
                  value={exp.bullets.join("\n")}
                  onChange={(e) => handleBullets("experience", exp.id, e.target.value)}
                  placeholder={"Développement de fonctionnalités\nTests unitaires et revues de code"}
                />
              </Field>
            </div>
          ))}
        </div>
      )}

      {/* ──────────── PROJECTS ──────────── */}
      {tab === "projects" && (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <SectionTitle>Projets</SectionTitle>
            <AddBtn onClick={addProject}>+ Ajouter</AddBtn>
          </div>
          {data.projects.length === 0 && <EmptyState>Aucun projet. Cliquez sur « + Ajouter ».</EmptyState>}
          {data.projects.map((proj) => (
            <div key={proj.id} className="border border-sky-100 rounded-xl p-4 space-y-3 bg-sky-50/30">
              <div className="flex justify-between items-center">
                <p className="font-semibold text-slate-700 text-sm">{proj.name || "Nouveau projet"}</p>
                <button onClick={() => removeProject(proj.id)} className="text-red-400 hover:text-red-600 text-xs">Supprimer</button>
              </div>
              <Field label="Nom du projet">
                <input className={inputCls} value={proj.name} onChange={(e) => updateProject(proj.id, "name", e.target.value)} placeholder="Ex : MangaPrompt" />
              </Field>
              <Field label="Description">
                <textarea
                  className={`${inputCls} h-20 resize-none`}
                  value={proj.description}
                  onChange={(e) => updateProject(proj.id, "description", e.target.value)}
                  placeholder="Décrivez le projet, les technologies utilisées…"
                />
              </Field>
              <Row>
                <Field label="URL du code">
                  <input className={inputCls} value={proj.codeUrl ?? ""} onChange={(e) => updateProject(proj.id, "codeUrl", e.target.value)} placeholder="https://github.com/…" />
                </Field>
                <Field label="URL de démo">
                  <input className={inputCls} value={proj.demoUrl ?? ""} onChange={(e) => updateProject(proj.id, "demoUrl", e.target.value)} placeholder="https://…" />
                </Field>
              </Row>
            </div>
          ))}
        </div>
      )}

      {/* ──────────── SKILLS ──────────── */}
      {tab === "skills" && (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <SectionTitle>Compétences techniques</SectionTitle>
            <AddBtn onClick={addSkillCategory}>+ Catégorie</AddBtn>
          </div>
          {data.skills.length === 0 && <EmptyState>Aucune catégorie. Cliquez sur « + Catégorie ».</EmptyState>}
          {data.skills.map((cat) => (
            <div key={cat.id} className="border border-sky-100 rounded-xl p-4 space-y-3 bg-sky-50/30">
              <div className="flex justify-between items-center">
                <p className="font-semibold text-slate-700 text-sm">{cat.label || "Nouvelle catégorie"}</p>
                <button onClick={() => removeSkillCategory(cat.id)} className="text-red-400 hover:text-red-600 text-xs">Supprimer</button>
              </div>
              <Row>
                <Field label="Nom de la catégorie">
                  <input className={inputCls} value={cat.label} onChange={(e) => updateSkillCategory(cat.id, "label", e.target.value)} placeholder="Ex : Frontend, Backend, Outils…" />
                </Field>
                <Field label="Éléments (séparés par des virgules)">
                  <input className={inputCls} value={cat.items.join(", ")} onChange={(e) => handleSkillItems(cat.id, e.target.value)} placeholder="React, TypeScript, Next.js" />
                </Field>
              </Row>
            </div>
          ))}
        </div>
      )}

      {/* ──────────── EXTRA ──────────── */}
      {tab === "extra" && (
        <div className="space-y-5">
          <SectionTitle>Informations complémentaires</SectionTitle>

          {/* Languages */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className={labelCls}>Langues</label>
              <AddBtn onClick={addLanguage}>+ Langue</AddBtn>
            </div>
            {data.languages.map((lang) => (
              <div key={lang.id} className="flex gap-2 mb-2 items-center">
                <input className={`${inputCls} flex-1`} value={lang.name} onChange={(e) => updateLanguage(lang.id, "name", e.target.value)} placeholder="Anglais" />
                <input className={`${inputCls} w-28`} value={lang.level} onChange={(e) => updateLanguage(lang.id, "level", e.target.value)} placeholder="B2" />
                <button onClick={() => removeLanguage(lang.id)} className="text-red-400 hover:text-red-600 text-sm px-2">✕</button>
              </div>
            ))}
          </div>

          <Field label="Mobilité">
            <input className={inputCls} value={data.mobility ?? ""} onChange={(e) => update("mobility", e.target.value)} placeholder="Permis B - France" />
          </Field>

          <Field label="Savoir-être (1 par ligne)">
            <textarea
              className={`${inputCls} h-24 resize-none`}
              value={data.softSkills.join("\n")}
              onChange={(e) => handleListField("softSkills", e.target.value)}
              placeholder={"Autonomie\nEsprit d'équipe\nApprentissage continu"}
            />
          </Field>

          <Field label="Centres d'intérêts (1 par ligne)">
            <textarea
              className={`${inputCls} h-24 resize-none`}
              value={data.interests.join("\n")}
              onChange={(e) => handleListField("interests", e.target.value)}
              placeholder={"Chess\nFootball\nGuitare"}
            />
          </Field>

          <div className="border border-sky-100 rounded-xl p-4 space-y-3 bg-sky-50/30">
            <p className="font-semibold text-slate-700 text-sm">Contact référent (optionnel)</p>
            <Row>
              <Field label="Nom">
                <input className={inputCls} value={data.referent?.name ?? ""} onChange={(e) => setData((p) => ({ ...p, referent: { ...p.referent!, name: e.target.value } }))} placeholder="Leslie Bitene" />
              </Field>
              <Field label="Entreprise">
                <input className={inputCls} value={data.referent?.company ?? ""} onChange={(e) => setData((p) => ({ ...p, referent: { ...p.referent!, company: e.target.value } }))} placeholder="Simplon" />
              </Field>
            </Row>
            <Field label="Email">
              <input className={inputCls} value={data.referent?.email ?? ""} onChange={(e) => setData((p) => ({ ...p, referent: { ...p.referent!, email: e.target.value } }))} placeholder="contact@simplon.com" />
            </Field>
          </div>
        </div>
      )}

      {/* Save button */}
      <div className="mt-8 pt-6 border-t border-sky-100 flex justify-end">
        <button
          onClick={() => onSave(data)}
          disabled={isSaving}
          className="px-6 py-2.5 bg-sky-500 hover:bg-sky-600 disabled:bg-sky-300 text-white font-semibold rounded-xl transition-colors text-sm shadow-sm"
        >
          {isSaving ? "Sauvegarde…" : "Sauvegarder le CV"}
        </button>
      </div>
    </div>
  );
}

// ──────────── Sub-components ────────────

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-sky-700 font-bold text-base mb-1">{children}</h2>;
}

function Row({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{children}</div>;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className={labelCls}>{label}</label>
      {children}
    </div>
  );
}

function AddBtn({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="px-3 py-1 text-sm bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors font-medium"
    >
      {children}
    </button>
  );
}

function EmptyState({ children }: { children: React.ReactNode }) {
  return <p className="text-slate-400 text-sm italic text-center py-6">{children}</p>;
}

const inputCls =
  "w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-300 focus:border-sky-400 bg-white transition-shadow placeholder:text-slate-300";

const labelCls = "block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1";
