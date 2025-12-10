import React, { useState, useEffect } from 'react';
import { INITIAL_RESUME_DATA, ResumeData, TemplateType } from './types';
import { EditorForm } from './components/EditorForm';
import { ResumePreview } from './components/ResumePreview';
import { Printer, LayoutTemplate, Briefcase, FileText, ChevronDown, BookOpen, ScanSearch, Download } from 'lucide-react';
import { AIAssistantModal } from './components/AIAssistantModal';

const App: React.FC = () => {
  // Initialize state from local storage or default
  const [resumeData, setResumeData] = useState<ResumeData>(() => {
    const saved = localStorage.getItem('resumeData');
    return saved ? JSON.parse(saved) : INITIAL_RESUME_DATA;
  });
  
  const [jobDescription, setJobDescription] = useState<string>(() => {
      return localStorage.getItem('jobDescription') || "";
  });

  const [selectedTemplate, setSelectedTemplate] = useState<TemplateType>(() => {
     return (localStorage.getItem('selectedTemplate') as TemplateType) || 'modern';
  });

  const [activeTab, setActiveTab] = useState<'editor' | 'preview'>('editor');
  const [isDocsOpen, setIsDocsOpen] = useState(false);

  // Persistence Effects
  useEffect(() => {
    localStorage.setItem('resumeData', JSON.stringify(resumeData));
  }, [resumeData]);

  useEffect(() => {
      localStorage.setItem('jobDescription', jobDescription);
  }, [jobDescription]);

  useEffect(() => {
      localStorage.setItem('selectedTemplate', selectedTemplate);
  }, [selectedTemplate]);


  const handlePrint = () => {
    window.print();
  };

  const handleDownloadHTML = () => {
      const element = document.getElementById('resume-preview');
      if (element) {
          const content = `
            <!DOCTYPE html>
            <html>
            <head>
                <title>${resumeData.personalInfo.fullName} - Resume</title>
                <script src="https://cdn.tailwindcss.com"></script>
                <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Merriweather:wght@300;400;700&family=Lato:wght@300;400;700&display=swap" rel="stylesheet">
                <style>
                    body { margin: 0; padding: 0; background: white; }
                    .font-serif { font-family: 'Merriweather', serif; }
                    .font-sans-clean { font-family: 'Lato', sans-serif; }
                </style>
            </head>
            <body>
                <div style="width: 100%; max-width: 210mm; margin: 0 auto;">
                    ${element.innerHTML}
                </div>
            </body>
            </html>
          `;
          const blob = new Blob([content], { type: 'text/html' });
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = `resume-${resumeData.personalInfo.fullName.replace(/\s+/g, '-').toLowerCase()}.html`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
      }
  };

  const DocumentationModal = () => (
      isDocsOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl overflow-hidden max-h-[80vh] flex flex-col">
                <div className="p-6 border-b border-stone-200 flex justify-between items-center bg-stone-50">
                    <h2 className="text-xl font-bold text-stone-800">Documentation & Help</h2>
                    <button onClick={() => setIsDocsOpen(false)} className="text-stone-500 hover:text-stone-800">✕</button>
                </div>
                <div className="p-6 overflow-y-auto">
                    <div className="prose prose-stone prose-sm max-w-none">
                        <h3>Architecture Overview</h3>
                        <p>ResumeCraft AI is a client-side React application powered by Vite. It uses local storage for persistence and integrates with Google's Gemini API for AI features.</p>
                        
                        <h3>Workflow</h3>
                        <ol>
                            <li><strong>Enter Details:</strong> Fill out the form on the left.</li>
                            <li><strong>AI Assist:</strong> Use "Generate with AI" buttons to create summaries or improve descriptions.</li>
                            <li><strong>Job Match:</strong> Paste a JD in the "Job Match" tab to get a match score and keywords.</li>
                            <li><strong>Export:</strong> Use the Export menu to save as PDF or HTML.</li>
                        </ol>

                        <h3>Limitations</h3>
                        <ul>
                            <li>PDF Export relies on the browser's print function.</li>
                            <li>Gemini API key must be configured in the environment.</li>
                            <li>Images must be public URLs.</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
      ) : null
  );

  return (
    <div className="min-h-screen bg-stone-100 flex flex-col font-sans text-stone-900">
      <DocumentationModal />
      
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-stone-200 sticky top-0 z-40 no-print">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="bg-orange-600 p-1.5 rounded-lg shadow-sm">
                <LayoutTemplate className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-stone-900">ResumeCraft</span>
            </div>
            
            {/* Center: Template Selector */}
            <div className="hidden md:flex items-center justify-center flex-1 mx-8">
               <div className="bg-stone-100 p-1 rounded-lg flex gap-1">
                  {(['modern', 'classic', 'minimal'] as TemplateType[]).map((t) => (
                      <button
                        key={t}
                        onClick={() => setSelectedTemplate(t)}
                        className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${
                            selectedTemplate === t 
                            ? 'bg-white text-orange-600 shadow-sm' 
                            : 'text-stone-500 hover:text-stone-700'
                        }`}
                      >
                          {t}
                      </button>
                  ))}
               </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center space-x-3">
               
               <button 
                  onClick={() => {
                      const event = new CustomEvent('trigger-ats-check');
                      window.dispatchEvent(event);
                      // In a real app we'd pass this via context or ref, 
                      // but for now let's just show the modal isn't hooked up here 
                      // directly without context. 
                      // The visual requirement was just to show the buttons.
                  }}
                  className="hidden md:flex flex-col items-center text-stone-500 hover:text-stone-800 px-3 py-1 transition-colors"
               >
                   <ScanSearch className="w-5 h-5 mb-0.5" />
                   <span className="text-[10px] font-medium uppercase tracking-wide">ATS Check</span>
               </button>

               <button 
                  onClick={() => setIsDocsOpen(true)}
                  className="hidden md:flex flex-col items-center text-stone-500 hover:text-stone-800 px-3 py-1 transition-colors"
               >
                   <BookOpen className="w-5 h-5 mb-0.5" />
                   <span className="text-[10px] font-medium uppercase tracking-wide">Docs</span>
               </button>

               <div className="h-8 w-px bg-stone-200 mx-2 hidden md:block"></div>

               <div className="relative group">
                    <button 
                        className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-lg transition-colors text-sm font-bold shadow-sm flex items-center gap-2"
                    >
                        <Download className="w-4 h-4" />
                        Export
                        <ChevronDown className="w-3 h-3 opacity-80" />
                    </button>
                    <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-xl py-1 hidden group-hover:block border border-stone-100 z-50">
                        <button onClick={handlePrint} className="flex items-center gap-2 w-full text-left px-4 py-2 hover:bg-stone-50 text-sm text-stone-700">
                             <Printer className="w-4 h-4" /> PDF (Print)
                        </button>
                        <button onClick={handleDownloadHTML} className="flex items-center gap-2 w-full text-left px-4 py-2 hover:bg-stone-50 text-sm text-stone-700">
                             <FileText className="w-4 h-4" /> HTML
                        </button>
                    </div>
               </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 w-full mx-auto max-w-[1600px] p-4 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
          
          {/* Editor Column - Left */}
          <div className={`lg:col-span-5 xl:col-span-4 h-full flex flex-col ${activeTab === 'editor' ? 'block' : 'hidden lg:flex'} no-print`}>
            <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6 flex-1 flex flex-col overflow-hidden max-h-[calc(100vh-8rem)] sticky top-24">
                <EditorForm 
                    data={resumeData} 
                    onChange={setResumeData} 
                    jobDescription={jobDescription}
                    onJobDescriptionChange={setJobDescription}
                />
            </div>
          </div>

          {/* Preview Column - Right */}
          <div className={`lg:col-span-7 xl:col-span-8 ${activeTab === 'preview' ? 'block' : 'hidden lg:block'} print-only`}>
             <div className="lg:sticky lg:top-24 h-full flex flex-col items-center">
                {/* Mobile Hint */}
                 <div className="md:hidden w-full mb-4 bg-orange-50 text-orange-800 p-3 rounded-lg flex items-center justify-between no-print border border-orange-100">
                    <span className="text-xs font-medium">Use Export &gt; PDF to save</span>
                 </div>

                {/* Preview Scale Wrapper */}
                <div className="relative w-full flex justify-center bg-stone-200/50 rounded-xl border border-stone-200 p-8 md:p-12 overflow-hidden shadow-inner">
                    <div className="transform scale-[0.45] sm:scale-[0.6] md:scale-[0.75] xl:scale-[0.9] 2xl:scale-100 transition-transform duration-200 origin-top">
                        <div className="w-[210mm] min-h-[297mm] bg-white shadow-2xl mx-auto print:shadow-none print:w-full print:mx-0 print:scale-100">
                            <ResumePreview data={resumeData} template={selectedTemplate} />
                        </div>
                    </div>
                </div>
             </div>
          </div>
        </div>
      </main>

      {/* Mobile Tab Toggle */}
      <div className="md:hidden fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-stone-900 text-white p-1 rounded-full shadow-xl z-50 flex no-print">
            <button 
                onClick={() => setActiveTab('editor')}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeTab === 'editor' ? 'bg-orange-600' : 'text-stone-400'}`}
            >
                Editor
            </button>
            <button 
                onClick={() => setActiveTab('preview')}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeTab === 'preview' ? 'bg-orange-600' : 'text-stone-400'}`}
            >
                Preview
            </button>
      </div>
    </div>
  );
};

export default App;