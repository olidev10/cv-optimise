import { ResumeData } from "@/lib/types";

interface Props {
  resume: ResumeData;
}

export default function ModernTemplate({ resume }: Props) {
  const { personal, contact, languages, softSkills, interests, education, experience, projects, skills } = resume;

  return (
    <div
      id="resume-template"
      className="w-[794px] min-h-[1123px] bg-white font-sans text-[13px] leading-snug"
      style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif" }}
    >
      {/* ── HEADER ── */}
      <div className="bg-slate-800 text-white px-10 py-7 flex gap-6 items-start">
        {/* Photo */}
        {personal.photo ? (
          <img
            src={personal.photo}
            alt={personal.name}
            className="w-24 h-24 rounded-full object-cover border-4 border-sky-400 flex-shrink-0 mt-1"
          />
        ) : (
          <div className="w-24 h-24 rounded-full bg-sky-500 border-4 border-sky-300 flex items-center justify-center text-2xl font-bold text-white flex-shrink-0 mt-1">
            {personal.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
          </div>
        )}

        {/* Title block */}
        <div className="flex-1 min-w-0">
          {personal.seekingType && (
            <p className="text-sky-400 text-xs font-semibold uppercase tracking-widest mb-0.5">
              {personal.seekingType}{personal.seekingDetails ? ` — ${personal.seekingDetails}` : ""}
            </p>
          )}
          <h1 className="text-3xl font-bold text-white">{personal.jobTitle}</h1>
          {personal.subtitle && (
            <h2 className="text-sky-400 text-base font-semibold mt-0.5">{personal.subtitle}</h2>
          )}
          {personal.name && (
            <p className="text-slate-300 text-sm mt-1 font-medium">{personal.name}{personal.age ? `, ${personal.age} ans` : ""}</p>
          )}
          {personal.summary && (
            <p className="text-slate-300 text-[12px] mt-2 leading-relaxed max-w-xl">
              {personal.summary}
            </p>
          )}
        </div>
      </div>

      {/* ── BODY ── */}
      <div className="flex">
        {/* LEFT SIDEBAR */}
        <div className="w-[230px] flex-shrink-0 border-r border-slate-100 px-5 py-6 flex flex-col gap-5 bg-slate-50">

          {/* Contact */}
          <div>
            <SidebarHeading>Contacts</SidebarHeading>
            <ul className="space-y-1.5 text-[11.5px] text-slate-700">
              {contact.phone && <li className="flex gap-2 items-start"><span className="text-sky-500 flex-shrink-0 mt-0.5">📞</span>{contact.phone}</li>}
              {contact.email && <li className="flex gap-2 items-start break-all"><span className="text-sky-500 flex-shrink-0 mt-0.5">✉</span>{contact.email}</li>}
              {contact.location && <li className="flex gap-2 items-start"><span className="text-sky-500 flex-shrink-0 mt-0.5">📍</span>{contact.location}</li>}
              {contact.github && (
                <li className="flex gap-2 items-start">
                  <span className="text-sky-500 flex-shrink-0 mt-0.5">⌥</span>
                  <a href={contact.github} className="text-sky-600 underline" target="_blank">{contact.github.replace("https://", "")}</a>
                </li>
              )}
              {contact.linkedin && (
                <li className="flex gap-2 items-start">
                  <span className="text-sky-500 flex-shrink-0 mt-0.5">in</span>
                  <a href={contact.linkedin} className="text-sky-600 underline break-all" target="_blank">{contact.linkedin.replace("https://", "")}</a>
                </li>
              )}
              {contact.portfolio && (
                <li className="flex gap-2 items-start">
                  <span className="text-sky-500 flex-shrink-0 mt-0.5">🌐</span>
                  <a href={contact.portfolio} className="text-sky-600 underline break-all" target="_blank">{contact.portfolio.replace("https://", "")}</a>
                </li>
              )}
            </ul>
          </div>

          {/* Languages */}
          {languages.length > 0 && (
            <div>
              <SidebarHeading>Langues</SidebarHeading>
              <ul className="space-y-1 text-[11.5px] text-slate-700">
                {languages.map((l) => (
                  <li key={l.id} className="flex justify-between">
                    <span>{l.name}</span>
                    <span className="text-sky-600 font-semibold">{l.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Skills */}
          {skills.length > 0 && (
            <div>
              <SidebarHeading>Stack technique</SidebarHeading>
              <div className="space-y-2.5">
                {skills.map((cat) => (
                  <div key={cat.id}>
                    <p className="text-[10px] font-bold text-sky-600 uppercase tracking-wider mb-1">{cat.label}</p>
                    <div className="flex flex-wrap gap-1">
                      {cat.items.map((item, i) => (
                        <span key={i} className="bg-sky-100 text-sky-700 text-[10px] font-medium px-1.5 py-0.5 rounded">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Soft Skills */}
          {softSkills.length > 0 && (
            <div>
              <SidebarHeading>Soft Skills</SidebarHeading>
              <ul className="space-y-0.5 text-[11.5px] text-slate-700">
                {softSkills.map((s, i) => (
                  <li key={i} className="flex gap-1.5 items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 flex-shrink-0"></span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Interests */}
          {interests.length > 0 && (
            <div>
              <SidebarHeading>Intérêts</SidebarHeading>
              <ul className="space-y-0.5 text-[11.5px] text-slate-700">
                {interests.map((item, i) => (
                  <li key={i} className="flex gap-1.5 items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 flex-shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* RIGHT MAIN */}
        <div className="flex-1 px-7 py-6 flex flex-col gap-5">

          {/* Projects */}
          {projects.length > 0 && (
            <section>
              <MainHeading>Projets</MainHeading>
              <div className="space-y-3">
                {projects.map((p) => (
                  <div key={p.id}>
                    <div className="flex items-baseline gap-2">
                      <span className="font-bold text-slate-800">{p.name}</span>
                      {(p.codeUrl || p.demoUrl) && (
                        <span className="text-[11px] text-sky-600">
                          {p.codeUrl && <a href={p.codeUrl} target="_blank" className="underline mr-2">code</a>}
                          {p.demoUrl && <a href={p.demoUrl} target="_blank" className="underline">démo</a>}
                        </span>
                      )}
                    </div>
                    {p.description && (
                      <p className="text-slate-600 text-[11.5px] mt-0.5 leading-relaxed">{p.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {education.length > 0 && (
            <section>
              <MainHeading>Formation</MainHeading>
              <div className="space-y-3">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <div className="flex justify-between items-baseline flex-wrap gap-1">
                      <p className="font-bold text-slate-800 text-[12.5px]">{edu.degree}</p>
                      <span className="text-sky-600 text-[11px] font-medium whitespace-nowrap">{edu.period}</span>
                    </div>
                    <p className="text-slate-500 text-[11.5px] italic">{edu.school}{edu.location ? ` / ${edu.location}` : ""}</p>
                    {edu.bullets.length > 0 && (
                      <ul className="mt-0.5 space-y-0.5 text-slate-600 text-[11.5px]">
                        {edu.bullets.map((b, i) => (
                          <li key={i} className="flex gap-1.5">
                            <span className="text-sky-400 flex-shrink-0 mt-0.5">•</span>{b}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
          
          {/* Experience */}
          {experience.length > 0 && (
            <section>
              <MainHeading>Expérience</MainHeading>
              <div className="space-y-4">
                {experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-baseline flex-wrap gap-1">
                      <div>
                        <span className="font-bold text-slate-800">{exp.role}</span>
                        <span className="text-slate-500 text-[11.5px]"> · {exp.company}{exp.location ? `, ${exp.location}` : ""}</span>
                      </div>
                      <span className="text-sky-600 text-[11px] font-medium whitespace-nowrap">{exp.period}</span>
                    </div>
                    {exp.bullets.length > 0 && (
                      <ul className="mt-1 space-y-0.5 text-slate-600 text-[11.5px]">
                        {exp.bullets.map((b, i) => (
                          <li key={i} className="flex gap-1.5">
                            <span className="text-sky-400 flex-shrink-0 mt-0.5">•</span>{b}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

function SidebarHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-bold uppercase text-[10px] tracking-widest text-slate-500 mb-2 border-b border-slate-200 pb-1">
      {children}
    </h3>
  );
}

function MainHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-bold text-slate-800 text-sm uppercase tracking-wide border-b-2 border-sky-400 pb-1 mb-2">
      {children}
    </h2>
  );
}
