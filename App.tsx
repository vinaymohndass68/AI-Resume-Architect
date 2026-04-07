import React, { useState } from 'react';
import { ResumeData, TemplateId } from './types';
import ResumeForm from './components/ResumeForm';
import ResumePreview from './components/ResumePreview';
import { FileText, Eye, Download, Menu, X, Layout } from 'lucide-react';

const INITIAL_DATA: ResumeData = {
  fullName: '',
  jobTitle: '',
  email: '',
  phone: '',
  address: '',
  objective: '',
  summary: '',
  hardSkills: '',
  softwareSkills: '',
  experience: [],
  education: [],
  photoBase64: null,
  templateId: 'standard'
};

const App: React.FC = () => {
  const [resumeData, setResumeData] = useState<ResumeData>(INITIAL_DATA);
  const [activeTab, setActiveTab] = useState<'editor' | 'preview'>('editor');

  const handlePrint = () => {
    // Force preview tab on mobile before printing to ensure it's rendered correctly
    if (window.innerWidth < 768) {
      setActiveTab('preview');
      // Small timeout to allow render if needed, though window.print is usually fine
      setTimeout(() => window.print(), 100);
    } else {
      window.print();
    }
  };

  const templates: { id: TemplateId; name: string }[] = [
    { id: 'standard', name: 'Standard' },
    { id: 'minimalist', name: 'Minimalist' },
    { id: 'sidebar', name: 'Modern Sidebar' },
  ];

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col h-screen overflow-hidden print:h-auto print:overflow-visible">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 h-16 flex-shrink-0 z-20 print:hidden">
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-slate-800 text-lg tracking-tight hidden sm:inline">AI Resume Architect</span>
          </div>

          {/* Desktop Controls */}
          <div className="flex items-center gap-3 md:gap-4">
             {/* Template Selector */}
             <div className="hidden lg:flex items-center gap-2 mr-4 border-r border-slate-200 pr-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                  <Layout className="w-3 h-3" /> Template:
                </span>
                <div className="flex bg-slate-100 p-1 rounded-lg">
                  {templates.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setResumeData({...resumeData, templateId: t.id})}
                      className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${resumeData.templateId === t.id ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                      {t.name}
                    </button>
                  ))}
                </div>
             </div>

             <div className="flex bg-slate-100 p-1 rounded-lg">
                <button
                  onClick={() => setActiveTab('editor')}
                  className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${activeTab === 'editor' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  Editor
                </button>
                <button
                  onClick={() => setActiveTab('preview')}
                  className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${activeTab === 'preview' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  Preview
                </button>
             </div>
             <button 
               onClick={handlePrint}
               className="bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-900 transition-colors flex items-center gap-2"
             >
               <Download className="w-4 h-4" /> Export
             </button>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="flex-grow flex overflow-hidden relative print:block print:overflow-visible">
        
        {/* Editor Pane (Left) */}
        <div className={`
          editor-pane absolute inset-0 md:static md:w-1/2 lg:w-5/12 xl:w-1/3 bg-slate-50 border-r border-slate-200 overflow-y-auto no-scrollbar transition-transform duration-300 z-10 print:hidden
          ${activeTab === 'editor' ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}>
          <div className="p-4 md:p-6 lg:p-8 max-w-3xl mx-auto">
            {/* Template picker for mobile */}
            <div className="lg:hidden mb-6 p-4 bg-white rounded-xl border border-slate-200">
               <label className="text-xs font-bold text-slate-400 uppercase mb-2 block">Choose Template</label>
               <select 
                  value={resumeData.templateId}
                  onChange={(e) => setResumeData({...resumeData, templateId: e.target.value as TemplateId})}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
               >
                  {templates.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
               </select>
            </div>

            <div className="mb-6">
              <h2 className="text-2xl font-bold text-slate-800">Build Your Resume</h2>
              <p className="text-slate-500 text-sm">Fill in your details and let AI handle the rest.</p>
            </div>
            <ResumeForm data={resumeData} onChange={setResumeData} />
          </div>
        </div>

        {/* Preview Pane (Right) */}
        <div className={`
          preview-pane absolute inset-0 md:static md:w-1/2 lg:w-7/12 xl:w-2/3 bg-slate-200 overflow-y-auto no-scrollbar transition-transform duration-300 print:relative print:translate-x-0 print:w-full print:bg-white print:overflow-visible
          ${activeTab === 'preview' ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}
        `}>
           <div className="h-full w-full flex justify-center p-4 md:p-8 lg:p-12 print:p-0 print:block">
              <div className="resume-card w-full max-w-[210mm] shadow-2xl origin-top transition-transform print:shadow-none print:max-w-none print:w-full">
                <ResumePreview data={resumeData} />
              </div>
           </div>
        </div>

        {/* Mobile Floating Action Button for Switching Views */}
        <div className="md:hidden absolute bottom-6 right-6 z-30 print:hidden">
          <button
            onClick={() => setActiveTab(activeTab === 'editor' ? 'preview' : 'editor')}
            className="bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-colors"
          >
            {activeTab === 'editor' ? <Eye className="w-6 h-6" /> : <FileText className="w-6 h-6" />}
          </button>
        </div>
      </div>
      
      {/* Print Styles */}
      <style>{`
        @media print {
          @page {
            margin: 0;
            size: auto;
          }
          body, html {
            height: auto !important;
            overflow: visible !important;
            background: white !important;
          }
          #root, #root > div {
            height: auto !important;
            overflow: visible !important;
          }
          .editor-pane, nav, .md\\:hidden, button, .lg\\:hidden, .print\\:hidden {
            display: none !important;
          }
          .preview-pane {
            position: static !important;
            width: 100% !important;
            height: auto !important;
            overflow: visible !important;
            padding: 0 !important;
            margin: 0 !important;
            transform: none !important;
            background: white !important;
          }
          .resume-card {
            box-shadow: none !important;
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            transform: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default App;