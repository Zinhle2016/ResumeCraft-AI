import React from 'react';
import { ResumeData, TemplateType } from '../types';
import { MapPin, Mail, Phone, Globe, Linkedin, ExternalLink } from 'lucide-react';

interface ResumePreviewProps {
  data: ResumeData;
  template: TemplateType;
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({ data, template }) => {
  
  // Classic Template
  if (template === 'classic') {
      return (
        <div id="resume-preview" className="bg-white w-full h-full min-h-[1100px] shadow-2xl print:shadow-none p-12 text-stone-900 font-serif">
            <header className="text-center border-b-2 border-stone-800 pb-6 mb-8">
                {data.personalInfo.profilePicture && (
                    <div className="flex justify-center mb-4">
                        <img 
                            src={data.personalInfo.profilePicture} 
                            alt={data.personalInfo.fullName} 
                            className="w-32 h-32 rounded-full object-cover border-2 border-stone-800 shadow-sm"
                        />
                    </div>
                )}
                <h1 className="text-4xl font-bold uppercase tracking-widest mb-2">{data.personalInfo.fullName}</h1>
                {data.targetRole && (
                     <p className="text-xl italic text-stone-600 mb-4">{data.targetRole}</p>
                )}
                <div className="flex flex-wrap justify-center gap-4 text-sm text-stone-600 italic">
                    {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
                    {data.personalInfo.phone && <span>• {data.personalInfo.phone}</span>}
                    {data.personalInfo.location && <span>• {data.personalInfo.location}</span>}
                    {data.personalInfo.linkedin && <span>• {data.personalInfo.linkedin}</span>}
                </div>
            </header>

            {data.personalInfo.summary && (
                <section className="mb-8 text-center">
                    <p className="leading-relaxed text-stone-800 max-w-2xl mx-auto">{data.personalInfo.summary}</p>
                </section>
            )}

             {data.experience.length > 0 && (
                <section className="mb-8">
                    <h2 className="text-center font-bold text-lg uppercase border-b border-stone-300 pb-2 mb-4 tracking-wider">Professional Experience</h2>
                    <div className="space-y-6">
                        {data.experience.map((exp) => (
                        <div key={exp.id}>
                            <div className="flex justify-between items-baseline mb-1">
                                <h3 className="font-bold text-lg">{exp.company}</h3>
                                <span className="italic text-stone-600">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                            </div>
                            <div className="font-semibold text-stone-700 mb-2">{exp.position}</div>
                            <p className="text-sm leading-relaxed whitespace-pre-wrap">{exp.description}</p>
                        </div>
                        ))}
                    </div>
                </section>
            )}

            <div className="grid grid-cols-1 gap-8">
                 {data.education.length > 0 && (
                    <section>
                        <h2 className="text-center font-bold text-lg uppercase border-b border-stone-300 pb-2 mb-4 tracking-wider">Education</h2>
                        <div className="space-y-4">
                            {data.education.map((edu) => (
                            <div key={edu.id} className="flex justify-between">
                                <div>
                                    <div className="font-bold">{edu.institution}</div>
                                    <div className="italic">{edu.degree}</div>
                                </div>
                                <div className="italic text-stone-600">{edu.startDate} – {edu.current ? 'Present' : edu.endDate}</div>
                            </div>
                            ))}
                        </div>
                    </section>
                )}
                 {data.skills.length > 0 && (
                    <section>
                        <h2 className="text-center font-bold text-lg uppercase border-b border-stone-300 pb-2 mb-4 tracking-wider">Skills</h2>
                        <div className="text-center leading-loose">
                            {data.skills.map((skill, index) => (
                                <span key={skill.id} className="mx-2">{skill.name} {index < data.skills.length - 1 ? '•' : ''}</span>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
      )
  }

  // Minimal Template
  if (template === 'minimal') {
      return (
        <div id="resume-preview" className="bg-white w-full h-full min-h-[1100px] shadow-2xl print:shadow-none p-12 text-slate-900 font-sans-clean">
             <header className="mb-12 flex items-center gap-8">
                {data.personalInfo.profilePicture && (
                    <img 
                        src={data.personalInfo.profilePicture} 
                        alt={data.personalInfo.fullName} 
                        className="w-24 h-24 rounded-full object-cover grayscale opacity-90"
                    />
                )}
                <div>
                    <h1 className="text-5xl font-light tracking-tight mb-2">{data.personalInfo.fullName}</h1>
                    {data.targetRole && (
                        <p className="text-xl text-slate-400 font-light mb-4">{data.targetRole}</p>
                    )}
                    <div className="text-sm text-slate-500 space-y-1">
                        {data.personalInfo.email && <div>{data.personalInfo.email}</div>}
                        {data.personalInfo.phone && <div>{data.personalInfo.phone}</div>}
                        {data.personalInfo.location && <div>{data.personalInfo.location}</div>}
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-12 gap-8">
                <div className="col-span-4 space-y-8 border-r border-slate-100 pr-4">
                     {data.skills.length > 0 && (
                        <section>
                            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Skills</h2>
                            <div className="flex flex-col gap-2">
                                {data.skills.map((skill) => (
                                <span key={skill.id} className="text-sm font-medium">
                                    {skill.name}
                                </span>
                                ))}
                            </div>
                        </section>
                    )}
                     {data.education.length > 0 && (
                        <section>
                            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Education</h2>
                            <div className="space-y-4">
                                {data.education.map((edu) => (
                                <div key={edu.id}>
                                    <div className="font-bold text-sm">{edu.institution}</div>
                                    <div className="text-sm text-slate-600">{edu.degree}</div>
                                    <div className="text-xs text-slate-400 mt-1">
                                    {edu.startDate} – {edu.endDate}
                                    </div>
                                </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
                
                <div className="col-span-8 space-y-10">
                    {data.personalInfo.summary && (
                        <section>
                            <p className="text-lg font-light leading-relaxed text-slate-700">{data.personalInfo.summary}</p>
                        </section>
                    )}

                    {data.experience.length > 0 && (
                        <section>
                            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">Experience</h2>
                            <div className="space-y-8">
                                {data.experience.map((exp) => (
                                <div key={exp.id}>
                                    <h3 className="font-bold text-lg mb-1">{exp.position}</h3>
                                    <div className="text-sm text-slate-500 mb-3">{exp.company}  |  {exp.startDate} – {exp.current ? 'Present' : exp.endDate}</div>
                                    <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">{exp.description}</p>
                                </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {data.projects.length > 0 && (
                        <section>
                            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">Projects</h2>
                            <div className="space-y-6">
                                {data.projects.map((proj) => (
                                <div key={proj.id}>
                                    <div className="font-bold text-base mb-1 flex items-center gap-2">
                                        {proj.name}
                                        {proj.link && <ExternalLink className="w-3 h-3 text-slate-400" />}
                                    </div>
                                    <p className="text-sm text-slate-700 leading-relaxed">{proj.description}</p>
                                </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        </div>
      )
  }

  // Modern Template (Redesigned with split layout)
  return (
    <div id="resume-preview" className="flex w-full h-full min-h-[1100px] shadow-2xl print:shadow-none bg-white font-sans overflow-hidden">
      
      {/* Left Sidebar - Dark */}
      <div className="w-[32%] bg-[#262524] text-white p-8 flex flex-col gap-8 flex-shrink-0">
          
          <div className="space-y-4">
              {data.personalInfo.profilePicture && (
                <div className="w-40 h-40 mx-auto rounded-full overflow-hidden border-4 border-white/10 shadow-lg mb-4">
                    <img 
                        src={data.personalInfo.profilePicture} 
                        alt={data.personalInfo.fullName} 
                        className="w-full h-full object-cover"
                    />
                </div>
              )}
              
              <div className="text-center">
                  <h1 className="text-2xl font-bold uppercase tracking-wider leading-tight mb-2">{data.personalInfo.fullName}</h1>
                  {data.targetRole && (
                      <div className="text-orange-500 font-medium text-sm tracking-widest uppercase">{data.targetRole}</div>
                  )}
              </div>
          </div>

          {/* Contact */}
          <section className="mt-4">
              <h3 className="text-xs font-bold uppercase text-white/50 tracking-widest mb-4 border-b border-white/10 pb-2">Contact</h3>
              <div className="space-y-3 text-sm text-stone-300">
                  {data.personalInfo.email && (
                    <div className="flex items-center gap-3">
                        <div className="bg-white/10 p-1.5 rounded"><Mail className="w-3 h-3" /></div>
                        <span className="break-all">{data.personalInfo.email}</span>
                    </div>
                  )}
                  {data.personalInfo.phone && (
                    <div className="flex items-center gap-3">
                        <div className="bg-white/10 p-1.5 rounded"><Phone className="w-3 h-3" /></div>
                        <span>{data.personalInfo.phone}</span>
                    </div>
                  )}
                  {data.personalInfo.location && (
                    <div className="flex items-center gap-3">
                        <div className="bg-white/10 p-1.5 rounded"><MapPin className="w-3 h-3" /></div>
                        <span>{data.personalInfo.location}</span>
                    </div>
                  )}
                   {data.personalInfo.linkedin && (
                    <div className="flex items-center gap-3">
                        <div className="bg-white/10 p-1.5 rounded"><Linkedin className="w-3 h-3" /></div>
                        <span className="truncate">{data.personalInfo.linkedin.replace(/^https?:\/\//, '')}</span>
                    </div>
                  )}
                  {data.personalInfo.website && (
                    <div className="flex items-center gap-3">
                        <div className="bg-white/10 p-1.5 rounded"><Globe className="w-3 h-3" /></div>
                        <span className="truncate">{data.personalInfo.website.replace(/^https?:\/\//, '')}</span>
                    </div>
                  )}
              </div>
          </section>

          {/* Education - Moved to Sidebar */}
          {data.education.length > 0 && (
             <section>
                <h3 className="text-xs font-bold uppercase text-white/50 tracking-widest mb-4 border-b border-white/10 pb-2">Education</h3>
                <div className="space-y-4">
                    {data.education.map((edu) => (
                    <div key={edu.id}>
                        <div className="text-white font-bold text-sm">{edu.institution}</div>
                        <div className="text-stone-400 text-xs mt-0.5">{edu.degree}</div>
                        <div className="text-orange-500/80 text-[10px] uppercase font-medium mt-1">
                           {edu.startDate} – {edu.current ? 'Present' : edu.endDate}
                        </div>
                    </div>
                    ))}
                </div>
            </section>
          )}

           {/* Skills - Moved to Sidebar */}
           {data.skills.length > 0 && (
             <section>
                <h3 className="text-xs font-bold uppercase text-white/50 tracking-widest mb-4 border-b border-white/10 pb-2">Skills</h3>
                <div className="flex flex-wrap gap-2">
                    {data.skills.map((skill) => (
                    <span key={skill.id} className="bg-white/10 text-stone-200 px-2 py-1 rounded text-xs">
                        {skill.name}
                    </span>
                    ))}
                </div>
            </section>
          )}

      </div>

      {/* Right Content - White */}
      <div className="flex-1 p-8 md:p-12 text-stone-800 bg-white">
          
          {/* Summary */}
          {data.personalInfo.summary && (
            <section className="mb-10">
                <h2 className="text-lg font-bold uppercase tracking-wider text-stone-800 mb-4 flex items-center gap-3">
                    <span className="w-8 h-1 bg-orange-500 rounded-full"></span>
                    Profile
                </h2>
                <p className="text-stone-600 leading-relaxed text-sm text-justify">{data.personalInfo.summary}</p>
            </section>
          )}

          {/* Experience */}
          {data.experience.length > 0 && (
            <section className="mb-10">
                 <h2 className="text-lg font-bold uppercase tracking-wider text-stone-800 mb-6 flex items-center gap-3">
                    <span className="w-8 h-1 bg-orange-500 rounded-full"></span>
                    Experience
                </h2>
                <div className="space-y-8 border-l-2 border-stone-100 ml-3 pl-8 relative">
                    {data.experience.map((exp) => (
                    <div key={exp.id} className="relative">
                        <span className="absolute -left-[39px] top-1.5 w-4 h-4 rounded-full bg-white border-4 border-orange-500"></span>
                        <div className="flex justify-between items-baseline mb-1">
                             <h3 className="font-bold text-lg text-stone-900">{exp.position}</h3>
                             <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2 py-1 rounded">
                                {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                             </span>
                        </div>
                        <div className="text-sm font-semibold text-stone-500 mb-3">{exp.company}</div>
                        <p className="text-sm text-stone-600 leading-relaxed whitespace-pre-wrap">{exp.description}</p>
                    </div>
                    ))}
                </div>
            </section>
          )}

          {/* Projects */}
          {data.projects.length > 0 && (
            <section>
                 <h2 className="text-lg font-bold uppercase tracking-wider text-stone-800 mb-6 flex items-center gap-3">
                    <span className="w-8 h-1 bg-orange-500 rounded-full"></span>
                    Projects
                </h2>
                <div className="grid grid-cols-1 gap-6">
                    {data.projects.map((proj) => (
                        <div key={proj.id} className="bg-stone-50 p-5 rounded-lg border border-stone-100">
                             <div className="flex items-center gap-2 mb-2">
                                <h3 className="font-bold text-stone-900">{proj.name}</h3>
                                {proj.link && (
                                    <a href={`https://${proj.link}`} target="_blank" rel="noreferrer" className="text-xs text-orange-500 hover:underline flex items-center gap-1">
                                        <ExternalLink className="w-3 h-3"/>
                                        Link
                                    </a>
                                )}
                            </div>
                            <p className="text-sm text-stone-600 leading-relaxed">{proj.description}</p>
                        </div>
                    ))}
                </div>
            </section>
          )}

      </div>

    </div>
  );
};