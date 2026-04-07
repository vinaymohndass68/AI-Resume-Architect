import React from 'react';
import { ResumeData } from '../types';
import { Mail, Phone, MapPin, Globe, GraduationCap, Briefcase, Target } from 'lucide-react';

interface ResumePreviewProps {
  data: ResumeData;
}

const ResumePreview: React.FC<ResumePreviewProps> = ({ data }) => {
  const { templateId } = data;

  // --- STANDARD TEMPLATE ---
  const StandardTemplate = () => (
    <div className="w-full h-full bg-white flex flex-col min-h-[1000px]">
      <div className="bg-slate-800 text-white p-8 flex justify-between items-start">
        <div className="space-y-4 max-w-[70%]">
          <div>
            <h1 className="text-4xl font-bold tracking-tight">{data.fullName || 'Your Name'}</h1>
            <p className="text-xl text-slate-300 font-medium mt-1">{data.jobTitle || 'Professional Title'}</p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-slate-300 mt-4">
             {data.email && <div className="flex items-center gap-1"><Mail className="w-3 h-3" /> {data.email}</div>}
             {data.phone && <div className="flex items-center gap-1"><Phone className="w-3 h-3" /> {data.phone}</div>}
             {data.address && <div className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {data.address}</div>}
          </div>
        </div>
        {data.photoBase64 && (
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white overflow-hidden bg-white shadow-lg flex-shrink-0">
             <img src={data.photoBase64} alt="Profile" className="w-full h-full object-cover" />
          </div>
        )}
      </div>
      <div className="p-8 space-y-8 flex-grow">
        {data.objective && (
          <section>
            <h2 className="text-lg font-bold text-slate-800 uppercase tracking-wider border-b-2 border-slate-200 pb-1 mb-3">Career Objective</h2>
            <p className="text-slate-600 leading-relaxed text-sm whitespace-pre-wrap">{data.objective}</p>
          </section>
        )}

        {data.summary && (
          <section>
            <h2 className="text-lg font-bold text-slate-800 uppercase tracking-wider border-b-2 border-slate-200 pb-1 mb-3">Professional Summary</h2>
            <p className="text-slate-600 leading-relaxed text-sm whitespace-pre-wrap">{data.summary}</p>
          </section>
        )}
        
        {data.experience.length > 0 && (
          <section>
            <h2 className="text-lg font-bold text-slate-800 uppercase tracking-wider border-b-2 border-slate-200 pb-1 mb-4">Experience</h2>
            <div className="space-y-5">
              {data.experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-bold text-slate-800">{exp.title}</h3>
                    <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-1 rounded">{exp.startDate} - {exp.endDate}</span>
                  </div>
                  <div className="text-sm text-blue-700 font-medium mb-2">{exp.company}</div>
                  <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {data.education.length > 0 && (
          <section>
            <h2 className="text-lg font-bold text-slate-800 uppercase tracking-wider border-b-2 border-slate-200 pb-1 mb-4">Education</h2>
            <div className="space-y-4">
              {data.education.map((edu) => (
                <div key={edu.id}>
                   <div className="flex justify-between items-baseline mb-0.5">
                      <h3 className="font-bold text-slate-800">{edu.school}</h3>
                      <span className="text-xs font-semibold text-slate-500">{edu.year}</span>
                   </div>
                   <p className="text-sm text-slate-600">{edu.degree}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="grid grid-cols-2 gap-8">
          {data.hardSkills && (
            <section>
              <h2 className="text-lg font-bold text-slate-800 uppercase tracking-wider border-b-2 border-slate-200 pb-1 mb-3">Hard Skills</h2>
              <div className="flex flex-wrap gap-2">
                  {data.hardSkills.split(',').map((skill, idx) => skill.trim() && (
                    <span key={idx} className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tight border border-slate-200">
                      {skill.trim()}
                    </span>
                  ))}
              </div>
            </section>
          )}
          {data.softwareSkills && (
            <section>
              <h2 className="text-lg font-bold text-slate-800 uppercase tracking-wider border-b-2 border-slate-200 pb-1 mb-3">Software</h2>
              <div className="flex flex-wrap gap-2">
                  {data.softwareSkills.split(',').map((skill, idx) => skill.trim() && (
                    <span key={idx} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tight border border-blue-100">
                      {skill.trim()}
                    </span>
                  ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );

  // --- MINIMALIST TEMPLATE ---
  const MinimalistTemplate = () => (
    <div className="w-full h-full bg-white p-12 flex flex-col min-h-[1000px] text-slate-800">
      <div className="text-center mb-10 space-y-4">
        <h1 className="text-5xl font-light tracking-tight uppercase text-slate-900">{data.fullName || 'Your Name'}</h1>
        <div className="flex justify-center items-center gap-6 text-xs font-semibold text-slate-400 uppercase tracking-widest">
           {data.jobTitle && <span>{data.jobTitle}</span>}
           <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
           {data.email && <span>{data.email}</span>}
           <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
           {data.phone && <span>{data.phone}</span>}
        </div>
      </div>
      <div className="space-y-12">
        {(data.objective || data.summary) && (
          <section className="max-w-3xl mx-auto text-center space-y-4">
            {data.objective && <p className="text-slate-500 font-medium italic leading-relaxed uppercase text-[10px] tracking-widest border-b border-slate-100 pb-2">Objective</p>}
            {data.objective && <p className="text-slate-500 italic leading-relaxed">{data.objective}</p>}
            {data.summary && <p className="text-slate-600 leading-relaxed">{data.summary}</p>}
          </section>
        )}
        {data.experience.length > 0 && (
          <section>
            <h2 className="text-sm font-black text-slate-900 uppercase tracking-[0.2em] mb-6 border-b border-slate-100 pb-2">Experience</h2>
            <div className="space-y-8">
              {data.experience.map((exp) => (
                <div key={exp.id} className="grid grid-cols-[1fr_2fr] gap-8">
                  <div className="text-right">
                    <div className="text-xs font-bold text-slate-400 mb-1 uppercase tracking-wider">{exp.startDate} — {exp.endDate}</div>
                    <div className="font-bold text-slate-900">{exp.company}</div>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg mb-2">{exp.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed whitespace-pre-wrap">{exp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
        {data.education.length > 0 && (
          <section>
            <h2 className="text-sm font-black text-slate-900 uppercase tracking-[0.2em] mb-6 border-b border-slate-100 pb-2">Education</h2>
            <div className="space-y-6">
               {data.education.map((edu) => (
                 <div key={edu.id} className="grid grid-cols-[1fr_2fr] gap-8">
                    <div className="text-right">
                       <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">{edu.year}</div>
                    </div>
                    <div>
                       <h3 className="font-bold text-slate-800 uppercase tracking-tight">{edu.school}</h3>
                       <p className="text-sm text-slate-500">{edu.degree}</p>
                    </div>
                 </div>
               ))}
            </div>
          </section>
        )}
        <div className="grid grid-cols-2 gap-12">
          {data.hardSkills && (
            <section>
              <h2 className="text-sm font-black text-slate-900 uppercase tracking-[0.2em] mb-4 border-b border-slate-100 pb-2">Expertise</h2>
              <ul className="grid grid-cols-1 gap-1 text-sm text-slate-500 list-none p-0">
                {data.hardSkills.split(',').map((skill, idx) => skill.trim() && <li key={idx}>• {skill.trim()}</li>)}
              </ul>
            </section>
          )}
          {data.softwareSkills && (
            <section>
              <h2 className="text-sm font-black text-slate-900 uppercase tracking-[0.2em] mb-4 border-b border-slate-100 pb-2">Technology</h2>
              <ul className="grid grid-cols-1 gap-1 text-sm text-slate-500 list-none p-0">
                {data.softwareSkills.split(',').map((skill, idx) => skill.trim() && <li key={idx}>• {skill.trim()}</li>)}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );

  // --- SIDEBAR TEMPLATE ---
  const SidebarTemplate = () => (
    <div className="w-full h-full bg-white flex min-h-[1000px]">
      {/* Sidebar */}
      <div className="w-1/3 bg-slate-900 text-white p-8 flex flex-col gap-10">
        <div className="flex flex-col items-center text-center gap-4">
           {data.photoBase64 ? (
             <div className="w-32 h-32 rounded-xl overflow-hidden shadow-2xl border-2 border-slate-700">
                <img src={data.photoBase64} alt="Profile" className="w-full h-full object-cover" />
             </div>
           ) : (
             <div className="w-24 h-24 bg-slate-800 rounded-xl flex items-center justify-center text-slate-500">
               <Globe className="w-10 h-10" />
             </div>
           )}
           <div>
              <h1 className="text-2xl font-bold leading-tight">{data.fullName || 'Your Name'}</h1>
              <p className="text-blue-400 text-sm font-medium mt-1">{data.jobTitle || 'Professional Title'}</p>
           </div>
        </div>

        <div className="space-y-6">
           <section>
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Contact</h2>
              <div className="space-y-3 text-sm text-slate-300">
                 {data.email && <div className="flex items-center gap-2"><Mail className="w-3 h-3 text-blue-400" /> <span className="truncate">{data.email}</span></div>}
                 {data.phone && <div className="flex items-center gap-2"><Phone className="w-3 h-3 text-blue-400" /> {data.phone}</div>}
                 {data.address && <div className="flex items-center gap-2"><MapPin className="w-3 h-3 text-blue-400" /> {data.address}</div>}
              </div>
           </section>

           <section>
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Education</h2>
              <div className="space-y-4">
                 {data.education.map((edu) => (
                   <div key={edu.id} className="space-y-1">
                      <div className="text-[10px] font-black text-blue-400 uppercase tracking-widest">{edu.year}</div>
                      <div className="text-xs font-bold text-white uppercase">{edu.school}</div>
                      <div className="text-[10px] text-slate-400">{edu.degree}</div>
                   </div>
                 ))}
              </div>
           </section>

           {data.hardSkills && (
             <section>
               <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Core Skills</h2>
               <div className="flex flex-wrap gap-2">
                  {data.hardSkills.split(',').map((skill, idx) => skill.trim() && (
                    <span key={idx} className="bg-slate-800 px-2 py-1 rounded text-[10px] font-bold text-slate-300 border border-slate-700 uppercase">
                      {skill.trim()}
                    </span>
                  ))}
               </div>
             </section>
           )}

           {data.softwareSkills && (
             <section>
               <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Software</h2>
               <div className="flex flex-wrap gap-2">
                  {data.softwareSkills.split(',').map((skill, idx) => skill.trim() && (
                    <span key={idx} className="bg-blue-900/40 text-blue-300 px-2 py-1 rounded text-[10px] font-bold border border-blue-800 uppercase">
                      {skill.trim()}
                    </span>
                  ))}
               </div>
             </section>
           )}
        </div>
      </div>

      {/* Main Content */}
      <div className="w-2/3 p-10 flex flex-col gap-10 bg-white">
        {data.objective && (
           <section>
              <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-4">
                <div className="w-6 h-0.5 bg-blue-600"></div>
                Objective
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap italic">{data.objective}</p>
           </section>
        )}

        {data.summary && (
           <section>
              <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-4">
                <div className="w-6 h-0.5 bg-blue-600"></div>
                About Me
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">{data.summary}</p>
           </section>
        )}

        {data.experience.length > 0 && (
           <section>
              <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-6">
                <div className="w-6 h-0.5 bg-blue-600"></div>
                Work Experience
              </h2>
              <div className="space-y-8">
                {data.experience.map((exp) => (
                  <div key={exp.id} className="relative pl-6 border-l border-slate-100">
                    <div className="absolute top-1.5 -left-1.5 w-3 h-3 bg-blue-600 rounded-full border-2 border-white"></div>
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-bold text-slate-900 leading-none">{exp.title}</h3>
                      <span className="text-[10px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded uppercase tracking-wider">{exp.startDate} - {exp.endDate}</span>
                    </div>
                    <div className="text-xs font-bold text-blue-600 mb-3">{exp.company}</div>
                    <p className="text-sm text-slate-500 leading-relaxed whitespace-pre-wrap">{exp.description}</p>
                  </div>
                ))}
              </div>
           </section>
        )}
      </div>
    </div>
  );

  return (
    <div className="w-full h-full bg-white shadow-2xl overflow-hidden print:shadow-none print:w-full">
      {templateId === 'standard' && <StandardTemplate />}
      {templateId === 'minimalist' && <MinimalistTemplate />}
      {templateId === 'sidebar' && <SidebarTemplate />}
      
      {/* Universal Footer for Print */}
      <div className="hidden print:block absolute bottom-4 right-8 text-[8px] text-slate-300">
        Created with AI Resume Architect
      </div>
    </div>
  );
};

export default ResumePreview;