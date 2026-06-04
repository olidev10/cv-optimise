import { ResumeData } from "@/lib/types";

interface Props {
  resume: ResumeData;
}

export default function ClassicTemplate({ resume }: Props) {
  const { personal, contact, languages, softSkills, interests, mobility, education, experience, projects, skills, referent } = resume;

  return (
    <div
      id="resume-template"
      className="flex w-[794px] min-h-[1123px] bg-white font-sans text-[13px] leading-snug"
      style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
    >
      {/* ── LEFT SIDEBAR ── */}
      <div className="w-[260px] flex-shrink-0 bg-sky-600 text-white px-5 py-8 flex flex-col gap-5">
        {/* Photo */}
        {personal.photo ? (
          <div className="flex justify-center">
            <img
              src={personal.photo}
              alt={personal.name}
              className="w-28 h-28 rounded-full object-cover border-4 border-white shadow-lg"
            />
          </div>
        ) : (
          <div className="flex justify-center">
            <div className="w-28 h-28 rounded-full bg-sky-400 border-4 border-white flex items-center justify-center text-3xl font-bold text-white">
              {personal.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
            </div>
          </div>
        )}

        {/* Name & Age */}
        <div className="text-center">
          <h1 className="font-bold text-lg uppercase tracking-wide">{personal.name}</h1>
          {personal.age && <p className="text-sky-200 text-xs mt-0.5">{personal.age} ans</p>}
        </div>

        {/* Summary */}
        {personal.summary && (
          <p className="text-sky-100 text-[11.5px] italic text-center leading-relaxed">
            {personal.summary}
          </p>
        )}

        {/* Contacts */}
        <div>
          <SidebarHeading>Contacts</SidebarHeading>
          <ul className="space-y-1 text-[11.5px] text-sky-100">
            {contact.phone && <li className="flex gap-1.5"><span>📞</span>{contact.phone}</li>}
            {contact.email && <li className="flex gap-1.5 break-all"><span>✉</span>{contact.email}</li>}
            {contact.linkedin && (
              <li className="flex gap-1.5">
                <span>in</span>
                <a href={contact.linkedin} className="underline text-sky-200 break-all" target="_blank">LinkedIn</a>
              </li>
            )}
            {contact.github && (
              <li className="flex gap-1.5">
                <span>⌥</span>
                <a href={contact.github} className="underline text-sky-200" target="_blank">GitHub</a>
              </li>
            )}
            {contact.portfolio && (
              <li className="flex gap-1.5">
                <span>🌐</span>
                <a href={contact.portfolio} className="underline text-sky-200 break-all" target="_blank">Portfolio</a>
              </li>
            )}
            {contact.codingame && (
              <li className="flex gap-1.5">
                <span>⚡</span>
                <a href={contact.codingame} className="underline text-sky-200" target="_blank">Codingame</a>
              </li>
            )}
            {contact.location && <li className="flex gap-1.5"><span>📍</span>{contact.location}</li>}
          </ul>
        </div>

        {/* Mobility */}
        {mobility && (
          <div>
            <SidebarHeading>Mobilité</SidebarHeading>
            <p className="text-sky-100 text-[11.5px]">{mobility}</p>
          </div>
        )}

        {/* Languages */}
        {languages.length > 0 && (
          <div>
            <SidebarHeading>Langue</SidebarHeading>
            <ul className="space-y-0.5 text-[11.5px] text-sky-100">
              {languages.map((l) => (
                <li key={l.id}>{l.name} : <span className="font-semibold">{l.level}</span></li>
              ))}
            </ul>
          </div>
        )}

        {/* Soft Skills */}
        {softSkills.length > 0 && (
          <div>
            <SidebarHeading>Savoir-être</SidebarHeading>
            <ul className="space-y-0.5 text-[11.5px] text-sky-100">
              {softSkills.map((s, i) => <li key={i}>• {s}</li>)}
            </ul>
          </div>
        )}

        {/* Interests */}
        {interests.length > 0 && (
          <div>
            <SidebarHeading>Centres d&apos;intérêts</SidebarHeading>
            <ul className="space-y-0.5 text-[11.5px] text-sky-100">
              {interests.map((i, idx) => <li key={idx}>• {i}</li>)}
            </ul>
          </div>
        )}

        {/* Referent */}
        {referent && (
          <div>
            <SidebarHeading>Contact référent</SidebarHeading>
            <p className="text-sky-100 text-[11.5px]">{referent.name} | {referent.company}</p>
            <p className="text-sky-200 text-[11px] break-all">{referent.email}</p>
          </div>
        )}
      </div>

      {/* ── RIGHT MAIN ── */}
      <div className="flex-1 px-8 py-8 flex flex-col gap-5">
        {/* Header / Seeking */}
        {personal.seekingType && (
          <div className="text-center mb-1">
            <h2 className="text-sky-600 text-2xl font-bold">{personal.seekingType}</h2>
            {personal.seekingDetails && (
              <p className="text-sky-500 text-xs">{personal.seekingDetails}</p>
            )}
            <h3 className="text-sky-700 text-xl font-semibold mt-1">{personal.jobTitle}</h3>
            {personal.subtitle && <p className="text-sky-500 text-sm">{personal.subtitle}</p>}
          </div>
        )}
        {!personal.seekingType && (
          <div className="mb-1">
            <h2 className="text-sky-700 text-xl font-bold">{personal.jobTitle}</h2>
            {personal.subtitle && <p className="text-sky-500 text-sm">{personal.subtitle}</p>}
          </div>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section>
            <MainHeading>Projets</MainHeading>
            <ul className="space-y-1.5 text-[12px] text-gray-700">
              {projects.map((p) => (
                <li key={p.id} className="flex gap-1">
                  <span className="text-sky-500 mt-0.5 flex-shrink-0">•</span>
                  <div>
                    <span className="font-semibold">{p.name}</span>
                    {(p.codeUrl || p.demoUrl) && (
                      <span className="ml-1 text-sky-600 text-[11px]">
                        {p.codeUrl && <a href={p.codeUrl} target="_blank" className="underline mr-1">code</a>}
                        {p.demoUrl && <a href={p.demoUrl} target="_blank" className="underline">démo</a>}
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section>
            <MainHeading>Formations</MainHeading>
            <div className="space-y-3">
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline">
                    <p className="font-bold text-gray-800">{edu.school}{edu.location ? `, ${edu.location}` : ""}</p>
                    <p className="text-gray-500 text-[11px] whitespace-nowrap ml-2">{edu.period}</p>
                  </div>
                  <p className="text-gray-700 text-[12px] italic">{edu.degree}</p>
                  {edu.bullets.length > 0 && (
                    <ul className="mt-0.5 space-y-0.5 text-gray-600 text-[11.5px]">
                      {edu.bullets.map((b, i) => <li key={i} className="flex gap-1"><span className="text-sky-500 mt-0.5">•</span>{b}</li>)}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section>
            <MainHeading>Compétences techniques</MainHeading>
            <div className="space-y-1 text-[12px]">
              {skills.map((cat) => (
                <div key={cat.id} className="flex gap-2">
                  <span className="font-semibold text-gray-700 w-28 flex-shrink-0">{cat.label}</span>
                  <span className="text-gray-600">=&gt; {cat.items.join(" | ")}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section>
            <MainHeading>Expériences professionnelles</MainHeading>
            <div className="space-y-3">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline flex-wrap gap-1">
                    <p className="font-bold text-gray-800">
                      {exp.company} / <span className="font-normal italic">{exp.role}</span>
                      {exp.location ? ` — ${exp.location}` : ""}
                    </p>
                    <p className="text-gray-500 text-[11px] whitespace-nowrap">{exp.period}</p>
                  </div>
                  {exp.bullets.length > 0 && (
                    <ul className="mt-0.5 space-y-0.5 text-gray-600 text-[11.5px]">
                      {exp.bullets.map((b, i) => <li key={i} className="flex gap-1"><span className="text-sky-500 mt-0.5">•</span>{b}</li>)}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

function SidebarHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-white font-bold uppercase text-[11px] tracking-widest mb-1.5 border-b border-sky-400 pb-0.5">
      {children}
    </h3>
  );
}

function MainHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-sky-600 font-bold uppercase text-sm tracking-wide border-b-2 border-sky-200 pb-0.5 mb-2">
      {children}
    </h2>
  );
}
