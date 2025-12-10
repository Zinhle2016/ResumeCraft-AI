import React, { useState } from 'react';
import { ResumeData, Experience, Education, Skill, Project, AnalysisResult } from '../types';
import { Plus, Trash2, Sparkles, Target, ScanSearch, User, Briefcase, GraduationCap, Code, FolderGit2, Upload } from 'lucide-react';
import { generateProfessionalSummary, improveDescription, checkATS, analyzeJobMatch } from '../services/geminiService';
import { AIAssistantModal } from './AIAssistantModal';

interface EditorFormProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
  jobDescription: string;
  onJobDescriptionChange: (jd: string) => void;
}

export const EditorForm: React.FC<EditorFormProps> = ({ data, onChange, jobDescription, onJobDescriptionChange }) => {
  const [activeTab, setActiveTab] = useState<string>('personal');
  
  // AI Modal State
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiContent, setAiContent] = useState<string | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<AnalysisResult | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiMode, setAiMode] = useState<'generate' | 'analyze'>('generate');
  
  // For 'generate' mode targeting
  const [aiTargetField, setAiTargetField] = useState<{ type: 'summary' | 'experience', id?: string } | null>(null);
  const [modalTitle, setModalTitle] = useState("");

  const updatePersonalInfo = (field: keyof typeof data.personalInfo, value: string) => {
    onChange({
      ...data,
      personalInfo: { ...data.personalInfo, [field]: value }
    });
  };

  const handleGenerateSummary = async () => {
    setAiTargetField({ type: 'summary' });
    setAiMode('generate');
    setModalTitle("Generate Summary");
    setAiModalOpen(true);
    setAiLoading(true);
    setAiError(null);
    setAiContent(null);
    
    try {
      const summary = await generateProfessionalSummary(data);
      setAiContent(summary);
    } catch (err) {
      setAiError("Failed to generate summary. Please check your API key and try again.");
    } finally {
      setAiLoading(false);
    }
  };

  const handleImproveExperience = async (id: string, text: string, position: string) => {
    setAiTargetField({ type: 'experience', id });
    setAiMode('generate');
    setModalTitle("Polish Description");
    setAiModalOpen(true);
    setAiLoading(true);
    setAiError(null);
    setAiContent(null);

    try {
        const improved = await improveDescription(text, position);
        setAiContent(improved);
    } catch (err) {
        setAiError("Failed to improve text.");
    } finally {
        setAiLoading(false);
    }
  };

  const handleATSCheck = async () => {
      setAiMode('analyze');
      setModalTitle("ATS Compatibility Check");
      setAiModalOpen(true);
      setAiLoading(true);
      setAiError(null);
      setAiAnalysis(null);

      try {
          const result = await checkATS(data);
          setAiAnalysis(result);
      } catch (err) {
          setAiError("Failed to analyze ATS compatibility.");
      } finally {
          setAiLoading(false);
      }
  };

  const handleJobMatch = async () => {
      if (!jobDescription.trim()) {
          alert("Please enter a job description first.");
          return;
      }
      setAiMode('analyze');
      setModalTitle("Job Description Match");
      setAiModalOpen(true);
      setAiLoading(true);
      setAiError(null);
      setAiAnalysis(null);

      try {
          const result = await analyzeJobMatch(data, jobDescription);
          setAiAnalysis(result);
      } catch (err) {
          setAiError("Failed to analyze job match.");
      } finally {
          setAiLoading(false);
      }
  }

  const applyAIContent = (text: string) => {
      if (aiMode !== 'generate' || !aiTargetField) return;
      
      if (aiTargetField.type === 'summary') {
          updatePersonalInfo('summary', text);
      } else if (aiTargetField.type === 'experience' && aiTargetField.id) {
          const newExp = data.experience.map(exp => exp.id === aiTargetField.id ? { ...exp, description: text } : exp);
          onChange({ ...data, experience: newExp });
      }
      setAiModalOpen(false);
  };

  const addExperience = () => {
    const newExp: Experience = {
      id: Date.now().toString(),
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      current: false,
      description: ''
    };
    onChange({ ...data, experience: [...data.experience, newExp] });
  };

  const updateExperience = (id: string, field: keyof Experience, value: any) => {
    onChange({
      ...data,
      experience: data.experience.map(exp => exp.id === id ? { ...exp, [field]: value } : exp)
    });
  };

  const removeExperience = (id: string) => {
    onChange({ ...data, experience: data.experience.filter(exp => exp.id !== id) });
  };

  const updateEducation = (id: string, field: keyof Education, value: any) => {
    onChange({
        ...data,
        education: data.education.map(edu => edu.id === id ? { ...edu, [field]: value } : edu)
    })
  }
  const addEducation = () => {
      onChange({...data, education: [...data.education, { id: Date.now().toString(), institution: '', degree: '', startDate: '', endDate: '', current: false, description: '' }]})
  }
  const removeEducation = (id: string) => onChange({...data, education: data.education.filter(e => e.id !== id)});

  const updateSkill = (id: string, value: string) => {
    onChange({...data, skills: data.skills.map(s => s.id === id ? {...s, name: value} : s)});
  }
  const addSkill = () => onChange({...data, skills: [...data.skills, {id: Date.now().toString(), name: 'New Skill', level: 'Intermediate'}]});
  const removeSkill = (id: string) => onChange({...data, skills: data.skills.filter(s => s.id !== id)});

  const updateProject = (id: string, field: keyof Project, value: string) => {
      onChange({...data, projects: data.projects.map(p => p.id === id ? {...p, [field]: value} : p)});
  }
  const addProject = () => onChange({...data, projects: [...data.projects, {id: Date.now().toString(), name: '', description: ''}]});
  const removeProject = (id: string) => onChange({...data, projects: data.projects.filter(p => p.id !== id)});

  const tabs = [
      { id: 'personal', label: 'Personal', icon: User },
      { id: 'experience', label: 'Experience', icon: Briefcase },
      { id: 'education', label: 'Education', icon: GraduationCap },
      { id: 'projects', label: 'Projects', icon: FolderGit2 },
      { id: 'skills', label: 'Skills', icon: Code },
      { id: 'job-match', label: 'Job Match', icon: Target },
  ];

  return (
    <div className="flex flex-col h-full bg-white">
      <AIAssistantModal 
        isOpen={aiModalOpen}
        onClose={() => setAiModalOpen(false)}
        isLoading={aiLoading}
        generatedContent={aiContent}
        analysisResult={aiAnalysis}
        error={aiError}
        onConfirm={applyAIContent}
        title={modalTitle}
        mode={aiMode}
      />

      {/* Top Section Inputs */}
      <div className="mb-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-orange-600 uppercase mb-1 tracking-wider flex items-center gap-2">
                <Target className="w-3 h-3" /> Target Role / Job Title
            </label>
            <input 
                type="text" 
                className="input-field w-full bg-orange-50/50 border-orange-200 focus:border-orange-500 focus:ring-orange-200"
                value={data.targetRole || ''}
                onChange={(e) => onChange({...data, targetRole: e.target.value})}
                placeholder="e.g. Senior Frontend Developer"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-orange-600 uppercase mb-1 tracking-wider flex items-center gap-2">
                <ScanSearch className="w-3 h-3" /> Industry Keywords / Jargon (Optional)
            </label>
            <input 
                type="text" 
                className="input-field w-full bg-orange-50/50 border-orange-200 focus:border-orange-500 focus:ring-orange-200"
                value={data.industryKeywords || ''}
                onChange={(e) => onChange({...data, industryKeywords: e.target.value})}
                placeholder="e.g. Microservices, AWS, CI/CD, Agile"
            />
          </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex border-b border-stone-200 mb-6 overflow-x-auto scrollbar-hide">
          {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors border-b-2 whitespace-nowrap ${
                        activeTab === tab.id 
                        ? 'border-orange-500 text-orange-600' 
                        : 'border-transparent text-stone-500 hover:text-stone-700 hover:border-stone-300'
                    }`}
                >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                </button>
              )
          })}
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto pr-1 pb-10">
        
        {/* Job Description & ATS */}
        {activeTab === 'job-match' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-200 space-y-4">
                <div className="p-4 bg-stone-50 rounded-xl border border-stone-100">
                    <label className="block text-sm font-semibold text-stone-700 mb-2">Target Job Description</label>
                    <textarea 
                        rows={8}
                        className="input-field w-full mb-4 resize-none"
                        value={jobDescription}
                        onChange={(e) => onJobDescriptionChange(e.target.value)}
                        placeholder="Paste the job description here to analyze match..."
                    />
                    <div className="flex gap-3">
                        <button 
                            onClick={handleJobMatch}
                            className="flex-1 bg-orange-600 hover:bg-orange-700 text-white py-2.5 rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2 shadow-sm"
                        >
                            <Target className="w-4 h-4" /> Analyze Match
                        </button>
                        <button 
                            onClick={handleATSCheck}
                            className="flex-1 bg-stone-800 hover:bg-stone-900 text-white py-2.5 rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2 shadow-sm"
                        >
                            <ScanSearch className="w-4 h-4" /> ATS Check
                        </button>
                    </div>
                </div>
            </div>
        )}

        {/* Personal Info */}
        {activeTab === 'personal' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-200 space-y-5">
                 {/* Profile Picture Input */}
                <div className="bg-stone-50 p-4 rounded-xl border border-stone-100 mb-4">
                    <label className="block text-xs font-semibold text-stone-500 uppercase mb-2">Profile Picture (Optional)</label>
                    <div className="flex gap-3 items-center">
                        <div className="w-12 h-12 rounded-full bg-stone-200 flex items-center justify-center overflow-hidden border border-stone-300 shrink-0">
                            {data.personalInfo.profilePicture ? (
                                <img src={data.personalInfo.profilePicture} alt="Profile" className="w-full h-full object-cover" />
                            ) : (
                                <User className="w-6 h-6 text-stone-400" />
                            )}
                        </div>
                        <div className="flex-1">
                             <input 
                                type="text" 
                                placeholder="Image URL (e.g. https://...)" 
                                className="input-field"
                                value={data.personalInfo.profilePicture || ''}
                                onChange={(e) => updatePersonalInfo('profilePicture', e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                    type="text" 
                    placeholder="Full Name" 
                    className="input-field"
                    value={data.personalInfo.fullName}
                    onChange={(e) => updatePersonalInfo('fullName', e.target.value)}
                />
                <input 
                    type="email" 
                    placeholder="Email" 
                    className="input-field"
                    value={data.personalInfo.email}
                    onChange={(e) => updatePersonalInfo('email', e.target.value)}
                />
                <input 
                    type="text" 
                    placeholder="Phone" 
                    className="input-field"
                    value={data.personalInfo.phone}
                    onChange={(e) => updatePersonalInfo('phone', e.target.value)}
                />
                <input 
                    type="text" 
                    placeholder="Location" 
                    className="input-field"
                    value={data.personalInfo.location}
                    onChange={(e) => updatePersonalInfo('location', e.target.value)}
                />
                <input 
                    type="text" 
                    placeholder="LinkedIn URL" 
                    className="input-field"
                    value={data.personalInfo.linkedin}
                    onChange={(e) => updatePersonalInfo('linkedin', e.target.value)}
                />
                <input 
                    type="text" 
                    placeholder="Website / Portfolio" 
                    className="input-field"
                    value={data.personalInfo.website}
                    onChange={(e) => updatePersonalInfo('website', e.target.value)}
                />
                </div>
                <div className="relative pt-2">
                <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-semibold text-stone-500 uppercase">Professional Summary</label>
                    <button 
                        onClick={handleGenerateSummary}
                        className="flex items-center gap-1.5 text-xs font-semibold text-white bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 px-3 py-1.5 rounded-full transition-all shadow-sm"
                    >
                        <Sparkles className="w-3 h-3" />
                        Generate with AI
                    </button>
                </div>
                <textarea 
                    rows={6}
                    className="input-field w-full resize-none"
                    value={data.personalInfo.summary}
                    onChange={(e) => updatePersonalInfo('summary', e.target.value)}
                    placeholder="Briefly describe your professional background..."
                />
                </div>
            </div>
        )}

        {/* Experience */}
        {activeTab === 'experience' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-200 space-y-4">
                {data.experience.map((exp) => (
                <div key={exp.id} className="bg-stone-50 p-5 rounded-xl border border-stone-100 relative group transition-all hover:border-orange-200 hover:shadow-sm">
                    <button 
                        onClick={() => removeExperience(exp.id)}
                        className="absolute top-4 right-4 text-stone-300 hover:text-red-500 transition-colors p-1"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div className="col-span-2 md:col-span-1">
                             <label className="text-xs font-medium text-stone-500 mb-1 block">Role / Title</label>
                             <input 
                                type="text" 
                                placeholder="e.g. Senior Frontend Developer" 
                                className="input-field font-medium"
                                value={exp.position}
                                onChange={(e) => updateExperience(exp.id, 'position', e.target.value)}
                            />
                        </div>
                        <div className="col-span-2 md:col-span-1">
                             <label className="text-xs font-medium text-stone-500 mb-1 block">Company</label>
                             <input 
                                type="text" 
                                placeholder="Company Name" 
                                className="input-field"
                                value={exp.company}
                                onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                            />
                        </div>
                        
                        <div className="flex gap-3">
                            <div className="flex-1">
                                <label className="text-xs font-medium text-stone-500 mb-1 block">Start Date</label>
                                <input 
                                    type="text" 
                                    placeholder="MM/YYYY" 
                                    className="input-field"
                                    value={exp.startDate}
                                    onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                                />
                            </div>
                            <div className="flex-1">
                                <label className="text-xs font-medium text-stone-500 mb-1 block">End Date</label>
                                <input 
                                    type="text" 
                                    placeholder="MM/YYYY" 
                                    disabled={exp.current}
                                    className={`input-field ${exp.current ? 'bg-stone-100 text-stone-400' : ''}`}
                                    value={exp.endDate}
                                    onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="flex items-end pb-3">
                            <div className="flex items-center gap-2 cursor-pointer" onClick={() => updateExperience(exp.id, 'current', !exp.current)}>
                                <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${exp.current ? 'bg-orange-600 border-orange-600' : 'border-stone-300 bg-white'}`}>
                                    {exp.current && <span className="text-white text-xs">✓</span>}
                                </div>
                                <label className="text-sm font-medium text-stone-700 cursor-pointer">Current</label>
                            </div>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="flex justify-between items-center mb-2">
                            <label className="text-xs font-semibold text-stone-500 uppercase">Description</label>
                            <button 
                                onClick={() => handleImproveExperience(exp.id, exp.description, exp.position)}
                                disabled={!exp.description || !exp.position}
                                className="flex items-center gap-1.5 text-xs font-semibold text-white bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 px-3 py-1.5 rounded-full transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <Sparkles className="w-3 h-3" />
                                Improve with AI
                            </button>
                        </div>
                        <textarea 
                            className="input-field w-full text-sm leading-relaxed"
                            rows={5}
                            value={exp.description}
                            onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                            placeholder="• Achieved X by doing Y..."
                        />
                    </div>
                </div>
                ))}
                <button onClick={addExperience} className="w-full py-3 flex items-center justify-center gap-2 text-orange-600 font-semibold bg-white border-2 border-dashed border-orange-200 rounded-xl hover:bg-orange-50 hover:border-orange-300 transition-all">
                    <Plus className="w-4 h-4" /> Add Experience
                </button>
            </div>
        )}

        {/* Education */}
        {activeTab === 'education' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-200 space-y-4">
                {data.education.map((edu) => (
                <div key={edu.id} className="bg-stone-50 p-5 rounded-xl border border-stone-100 relative group transition-all hover:border-orange-200">
                    <button 
                        onClick={() => removeEducation(edu.id)}
                        className="absolute top-4 right-4 text-stone-300 hover:text-red-500 transition-colors p-1"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input 
                            type="text" 
                            placeholder="Institution" 
                            className="input-field"
                            value={edu.institution}
                            onChange={(e) => updateEducation(edu.id, 'institution', e.target.value)}
                        />
                        <input 
                            type="text" 
                            placeholder="Degree" 
                            className="input-field"
                            value={edu.degree}
                            onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                        />
                        <input 
                            type="text" 
                            placeholder="Start Date" 
                            className="input-field"
                            value={edu.startDate}
                            onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)}
                        />
                        <input 
                            type="text" 
                            placeholder="End Date" 
                            className="input-field"
                            value={edu.endDate}
                            onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)}
                        />
                    </div>
                </div>
                ))}
                <button onClick={addEducation} className="w-full py-3 flex items-center justify-center gap-2 text-orange-600 font-semibold bg-white border-2 border-dashed border-orange-200 rounded-xl hover:bg-orange-50 hover:border-orange-300 transition-all">
                    <Plus className="w-4 h-4" /> Add Education
                </button>
            </div>
        )}

        {/* Skills */}
        {activeTab === 'skills' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-200">
                <div className="bg-stone-50 p-6 rounded-xl border border-stone-100 min-h-[300px]">
                    <div className="flex flex-wrap gap-3 mb-6">
                        {data.skills.map(skill => (
                            <div key={skill.id} className="flex items-center gap-2 bg-white border border-stone-200 shadow-sm rounded-lg px-3 py-2 text-sm group focus-within:ring-2 focus-within:ring-orange-500">
                                <input 
                                    type="text" 
                                    className="bg-transparent border-none outline-none w-32 text-stone-700 placeholder-stone-400 font-medium"
                                    value={skill.name}
                                    onChange={(e) => updateSkill(skill.id, e.target.value)}
                                    placeholder="Skill Name"
                                    autoFocus={skill.name === 'New Skill'}
                                />
                                <button onClick={() => removeSkill(skill.id)} className="text-stone-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Trash2 className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        ))}
                    </div>
                    <button onClick={addSkill} className="w-full py-3 flex items-center justify-center gap-2 text-orange-600 font-semibold bg-white border-2 border-dashed border-orange-200 rounded-xl hover:bg-orange-50 hover:border-orange-300 transition-all">
                        <Plus className="w-4 h-4" /> Add Skill
                    </button>
                </div>
            </div>
        )}

        {/* Projects */}
        {activeTab === 'projects' && (
            <div className="animate-in fade-in slide-in-from-bottom-2 duration-200 space-y-4">
                {data.projects.map((proj) => (
                <div key={proj.id} className="bg-stone-50 p-5 rounded-xl border border-stone-100 relative group hover:border-orange-200">
                    <button 
                        onClick={() => removeProject(proj.id)}
                        className="absolute top-4 right-4 text-stone-300 hover:text-red-500 transition-colors p-1"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                        <input 
                            type="text" 
                            placeholder="Project Name" 
                            className="input-field font-medium"
                            value={proj.name}
                            onChange={(e) => updateProject(proj.id, 'name', e.target.value)}
                        />
                        <input 
                            type="text" 
                            placeholder="Link (optional)" 
                            className="input-field"
                            value={proj.link}
                            onChange={(e) => updateProject(proj.id, 'link', e.target.value)}
                        />
                    </div>
                    <textarea 
                        className="input-field w-full text-sm"
                        rows={3}
                        value={proj.description}
                        onChange={(e) => updateProject(proj.id, 'description', e.target.value)}
                        placeholder="Project description..."
                    />
                </div>
                ))}
                <button onClick={addProject} className="w-full py-3 flex items-center justify-center gap-2 text-orange-600 font-semibold bg-white border-2 border-dashed border-orange-200 rounded-xl hover:bg-orange-50 hover:border-orange-300 transition-all">
                    <Plus className="w-4 h-4" /> Add Project
                </button>
            </div>
        )}

      </div>

      <style>{`
        .input-field {
            width: 100%;
            padding: 0.6rem 0.85rem;
            border-radius: 0.5rem;
            border: 1px solid #e7e5e4;
            background-color: #fff;
            color: #1c1917;
            font-size: 0.9rem;
            line-height: 1.25rem;
            transition: all 0.2s;
        }
        .input-field:focus {
            outline: none;
            border-color: #f97316;
            box-shadow: 0 0 0 3px rgba(249, 115, 22, 0.1);
        }
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};