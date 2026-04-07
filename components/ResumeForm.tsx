import React, { useState } from 'react';
import { ResumeData, Experience, Education } from '../types';
import PhotoEditor from './PhotoEditor';
import { generateTextContent } from '../services/geminiService';
import { Plus, Trash2, Sparkles, Loader2, ChevronDown, ChevronUp, Wand2, GraduationCap, Target } from 'lucide-react';

interface ResumeFormProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

const ResumeForm: React.FC<ResumeFormProps> = ({ data, onChange }) => {
  const [loadingField, setLoadingField] = useState<string | null>(null);
  const [expandedSection, setExpandedSection] = useState<string | null>('personal');

  const updateField = (field: keyof ResumeData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  const handleAiGenerate = async (field: keyof ResumeData | string, prompt: string, context: string) => {
    setLoadingField(field as string);
    try {
      const content = await generateTextContent(prompt, context);
      
      if (field === 'summary') {
        updateField('summary', content);
      } else if (field === 'objective') {
        updateField('objective', content);
      } else if (field.startsWith('experience-')) {
        const id = field.split('experience-')[1];
        const newExp = data.experience.map(exp => 
          exp.id === id ? { ...exp, description: content } : exp
        );
        updateField('experience', newExp);
      } else if (field.startsWith('education-')) {
        const id = field.split('education-')[1];
        const newEdu = data.education.map(edu => 
          edu.id === id ? { ...edu, degree: content.split('\n')[0].replace(/^[0-9.\-\s]+/, '') } : edu
        );
        updateField('education', newEdu);
      }
    } catch (error) {
      alert("AI Generation failed.");
    } finally {
      setLoadingField(null);
    }
  };

  const handleExperienceAi = (exp: Experience) => {
    const isEditing = exp.description && exp.description.length > 10;
    const prompt = isEditing 
      ? `Refine and professionalize these resume bullet points: "${exp.description}". Ensure they use strong action verbs and highlight quantifiable achievements for a ${exp.title} role at ${exp.company}.`
      : `Generate 3-5 professional, high-impact resume bullet points for the role of ${exp.title || 'Professional'} at ${exp.company || 'a company'}. Focus on specific responsibilities and quantifiable achievements using strong action verbs.`;
    
    handleAiGenerate(`experience-${exp.id}`, prompt, `Job Title: ${exp.title}, Company: ${exp.company}`);
  };

  const handleEducationAi = (edu: Education) => {
    const fieldOfStudy = prompt("Enter your field of study (e.g., Computer Science, Business Administration):");
    if (!fieldOfStudy) return;

    const aiPrompt = `Suggest the most professional and standard degree title for someone studying ${fieldOfStudy} at ${edu.school || 'a university'}. Return ONLY the single most appropriate degree title (e.g., "Bachelor of Science in Computer Science").`;
    handleAiGenerate(`education-${edu.id}`, aiPrompt, `School: ${edu.school}, Field: ${fieldOfStudy}`);
  };

  const addExperience = () => {
    const newExp: Experience = {
      id: Date.now().toString(),
      title: '',
      company: '',
      startDate: '',
      endDate: '',
      description: ''
    };
    updateField('experience', [...data.experience, newExp]);
  };

  const removeExperience = (id: string) => {
    updateField('experience', data.experience.filter(e => e.id !== id));
  };

  const updateExperience = (id: string, field: keyof Experience, value: string) => {
    const newExp = data.experience.map(exp => 
      exp.id === id ? { ...exp, [field]: value } : exp
    );
    updateField('experience', newExp);
  };

  const addEducation = () => {
    const newEdu: Education = {
      id: Date.now().toString(),
      school: '',
      degree: '',
      year: ''
    };
    updateField('education', [...data.education, newEdu]);
  };

  const removeEducation = (id: string) => {
    updateField('education', data.education.filter(e => e.id !== id));
  };

  const updateEducationField = (id: string, field: keyof Education, value: string) => {
    const newEdu = data.education.map(edu => 
      edu.id === id ? { ...edu, [field]: value } : edu
    );
    updateField('education', newEdu);
  };

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="space-y-6 pb-20">
      
      {/* Personal Info */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <button 
          onClick={() => toggleSection('personal')}
          className="w-full px-6 py-4 flex justify-between items-center bg-slate-50 hover:bg-slate-100 transition-colors"
        >
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-slate-800">Personal Information</h3>
          </div>
          {expandedSection === 'personal' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        
        {expandedSection === 'personal' && (
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  value={data.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Job Title</label>
                <input
                  type="text"
                  value={data.jobTitle}
                  onChange={(e) => updateField('jobTitle', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="Software Engineer"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                <input
                  type="email"
                  value={data.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                <input
                  type="tel"
                  value={data.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
                <input
                  type="text"
                  value={data.address}
                  onChange={(e) => updateField('address', e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="City, Country"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Photo Editor */}
      <PhotoEditor 
        currentPhoto={data.photoBase64} 
        onPhotoUpdate={(newPhoto) => updateField('photoBase64', newPhoto)} 
      />

      {/* Career Objective */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <button 
           onClick={() => toggleSection('objective')}
           className="w-full px-6 py-4 flex justify-between items-center bg-slate-50 hover:bg-slate-100 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-blue-600" />
            <h3 className="font-semibold text-slate-800">Career Objective</h3>
          </div>
          {expandedSection === 'objective' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {expandedSection === 'objective' && (
          <div className="p-6">
             <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-slate-700">Objective</label>
                <button
                  onClick={() => handleAiGenerate('objective', `Write a short, professional, and impactful career objective for a ${data.jobTitle || 'professional'} role. Focus on what I seek to achieve and the value I offer.`, `Job Title: ${data.jobTitle}`)}
                  disabled={loadingField === 'objective'}
                  className="text-xs flex items-center gap-1 text-indigo-600 hover:text-indigo-700 font-semibold bg-indigo-50 px-2 py-1 rounded-md transition-colors"
                >
                   {loadingField === 'objective' ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                   Generate with AI
                </button>
             </div>
             <textarea
                value={data.objective}
                onChange={(e) => updateField('objective', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                placeholder="Briefly state your career goals and what you aim to bring to a potential employer..."
             />
          </div>
        )}
      </div>

      {/* Professional Summary */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <button 
           onClick={() => toggleSection('summary')}
           className="w-full px-6 py-4 flex justify-between items-center bg-slate-50 hover:bg-slate-100 transition-colors"
        >
          <h3 className="font-semibold text-slate-800">Professional Summary</h3>
          {expandedSection === 'summary' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {expandedSection === 'summary' && (
          <div className="p-6">
             <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-slate-700">Summary</label>
                <button
                  onClick={() => handleAiGenerate('summary', `Write a professional resume summary for a ${data.jobTitle || 'professional'}.`, `Job Title: ${data.jobTitle}, Hard Skills: ${data.hardSkills}, Software: ${data.softwareSkills}`)}
                  disabled={loadingField === 'summary'}
                  className="text-xs flex items-center gap-1 text-indigo-600 hover:text-indigo-700 font-semibold bg-indigo-50 px-2 py-1 rounded-md transition-colors"
                >
                   {loadingField === 'summary' ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                   Generate with AI
                </button>
             </div>
             <textarea
                value={data.summary}
                onChange={(e) => updateField('summary', e.target.value)}
                rows={4}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                placeholder="Briefly describe your professional background..."
             />
          </div>
        )}
      </div>

      {/* Experience */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <button 
           onClick={() => toggleSection('experience')}
           className="w-full px-6 py-4 flex justify-between items-center bg-slate-50 hover:bg-slate-100 transition-colors"
        >
          <h3 className="font-semibold text-slate-800">Experience</h3>
          {expandedSection === 'experience' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        
        {expandedSection === 'experience' && (
          <div className="p-6 space-y-8">
            {data.experience.map((exp) => (
              <div key={exp.id} className="p-5 border border-slate-200 rounded-xl bg-white shadow-sm relative group">
                <button 
                  onClick={() => removeExperience(exp.id)}
                  className="absolute top-2 right-2 p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all opacity-0 group-hover:opacity-100"
                  title="Remove Entry"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                   <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-slate-400 ml-1">Job Title</label>
                      <input
                          placeholder="e.g. Senior Product Designer"
                          value={exp.title}
                          onChange={(e) => updateExperience(exp.id, 'title', e.target.value)}
                          className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm font-medium"
                      />
                   </div>
                   <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-slate-400 ml-1">Company</label>
                      <input
                          placeholder="e.g. Google"
                          value={exp.company}
                          onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                          className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm font-medium"
                      />
                   </div>
                   <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-slate-400 ml-1">Start Date</label>
                      <input
                          placeholder="e.g. Jan 2020"
                          value={exp.startDate}
                          onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                          className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                      />
                   </div>
                   <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-slate-400 ml-1">End Date</label>
                      <input
                          placeholder="e.g. Present"
                          value={exp.endDate}
                          onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                          className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                      />
                   </div>
                </div>
                <div>
                   <div className="flex justify-between items-center mb-2">
                      <label className="text-xs font-bold text-slate-600 uppercase tracking-tight ml-1">Role Description & Achievements</label>
                      <button
                        onClick={() => handleExperienceAi(exp)}
                        disabled={loadingField === `experience-${exp.id}`}
                        className="text-xs flex items-center gap-1.5 text-indigo-700 hover:text-indigo-800 font-bold bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg transition-all border border-indigo-100 shadow-sm disabled:opacity-50"
                      >
                         {loadingField === `experience-${exp.id}` ? (
                           <Loader2 className="w-3.5 h-3.5 animate-spin" />
                         ) : (
                           <Wand2 className="w-3.5 h-3.5" />
                         )}
                         {exp.description ? 'Improve with AI' : 'AI Generate Bullets'}
                      </button>
                   </div>
                   <textarea
                      value={exp.description}
                      onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                      rows={5}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none resize-y text-sm leading-relaxed"
                      placeholder="List your key responsibilities and impact here..."
                   />
                </div>
              </div>
            ))}
            <button
              onClick={addExperience}
              className="w-full py-4 border-2 border-dashed border-slate-300 rounded-xl text-slate-500 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all flex items-center justify-center gap-2 font-bold"
            >
              <Plus className="w-5 h-5" /> Add New Position
            </button>
          </div>
        )}
      </div>

      {/* Education Section */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <button 
           onClick={() => toggleSection('education')}
           className="w-full px-6 py-4 flex justify-between items-center bg-slate-50 hover:bg-slate-100 transition-colors"
        >
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-slate-800">Education</h3>
          </div>
          {expandedSection === 'education' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {expandedSection === 'education' && (
          <div className="p-6 space-y-6">
             {data.education.map((edu) => (
               <div key={edu.id} className="p-5 border border-slate-200 rounded-xl bg-white shadow-sm relative group">
                  <button 
                    onClick={() => removeEducation(edu.id)}
                    className="absolute top-2 right-2 p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-slate-400 ml-1">School / University</label>
                        <input
                          placeholder="e.g. Stanford University"
                          value={edu.school}
                          onChange={(e) => updateEducationField(edu.id, 'school', e.target.value)}
                          className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm font-medium"
                        />
                     </div>
                     <div className="space-y-1">
                        <label className="text-[10px] uppercase font-bold text-slate-400 ml-1">Graduation Year</label>
                        <input
                          placeholder="e.g. 2022"
                          value={edu.year}
                          onChange={(e) => updateEducationField(edu.id, 'year', e.target.value)}
                          className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                        />
                     </div>
                     <div className="md:col-span-2 space-y-1">
                        <div className="flex justify-between items-center mb-1">
                          <label className="text-[10px] uppercase font-bold text-slate-400 ml-1">Degree / Certification</label>
                          <button
                            onClick={() => handleEducationAi(edu)}
                            disabled={loadingField === `education-${edu.id}`}
                            className="text-xs flex items-center gap-1.5 text-indigo-700 hover:text-indigo-800 font-bold bg-indigo-50 px-2 py-1 rounded transition-all disabled:opacity-50"
                          >
                             {loadingField === `education-${edu.id}` ? (
                               <Loader2 className="w-3 h-3 animate-spin" />
                             ) : (
                               <Sparkles className="w-3 h-3" />
                             )}
                             AI Suggest Degree
                          </button>
                        </div>
                        <input
                          placeholder="e.g. Bachelor of Science in Computer Science"
                          value={edu.degree}
                          onChange={(e) => updateEducationField(edu.id, 'degree', e.target.value)}
                          className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm font-medium"
                        />
                     </div>
                  </div>
               </div>
             ))}
             <button
               onClick={addEducation}
               className="w-full py-4 border-2 border-dashed border-slate-300 rounded-xl text-slate-500 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all flex items-center justify-center gap-2 font-bold"
             >
               <GraduationCap className="w-5 h-5" /> Add Education
             </button>
          </div>
        )}
      </div>

       {/* Skills Section */}
       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <button 
           onClick={() => toggleSection('skills')}
           className="w-full px-6 py-4 flex justify-between items-center bg-slate-50 hover:bg-slate-100 transition-colors"
        >
          <h3 className="font-semibold text-slate-800">Skills & Expertise</h3>
          {expandedSection === 'skills' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
        {expandedSection === 'skills' && (
          <div className="p-6 space-y-4">
             <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Hard Skills (e.g. Project Management, SEO, Data Analysis)</label>
                <textarea
                  value={data.hardSkills}
                  onChange={(e) => updateField('hardSkills', e.target.value)}
                  rows={2}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                  placeholder="Comma separated skills..."
                />
             </div>
             <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Software & Technical Skills (e.g. React, Excel, Photoshop)</label>
                <textarea
                  value={data.softwareSkills}
                  onChange={(e) => updateField('softwareSkills', e.target.value)}
                  rows={2}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                  placeholder="Comma separated tools/software..."
                />
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeForm;