import React, { useState } from 'react';
import { Sparkles, User, Briefcase, Target, Plus, X } from 'lucide-react';

const SUGGESTED_SKILLS = ['React', 'Next.js', 'Flutter', 'AI', 'Tailwind CSS', 'TypeScript', 'Node.js', 'Python'];

const PLATFORMS = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    color: 'border-blue-500/30 hover:border-blue-500 text-blue-400 bg-blue-500/5',
    activeColor: 'border-blue-500 bg-blue-500/10 ring-2 ring-blue-500/20 text-blue-400',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
      </svg>
    )
  },
  {
    id: 'email',
    name: 'Email',
    color: 'border-indigo-500/30 hover:border-indigo-500 text-indigo-400 bg-indigo-500/5',
    activeColor: 'border-indigo-500 bg-indigo-500/10 ring-2 ring-indigo-500/20 text-indigo-400',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
      </svg>
    )
  },
  {
    id: 'twitter',
    name: 'Twitter / X',
    color: 'border-zinc-500/30 hover:border-zinc-300 text-zinc-300 bg-zinc-500/5',
    activeColor: 'border-zinc-100 bg-zinc-100/10 ring-2 ring-zinc-100/20 text-zinc-100',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    )
  },
  {
    id: 'reddit',
    name: 'Reddit',
    color: 'border-orange-500/30 hover:border-orange-500 text-orange-400 bg-orange-500/5',
    activeColor: 'border-orange-500 bg-orange-500/10 ring-2 ring-orange-500/20 text-orange-400',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 11.5c0-1.65-1.35-3-3-3-.96 0-1.86.48-2.42 1.24-1.64-1-3.85-1.64-6.29-1.72l1.35-4.24 4.37.93c.03.95.82 1.72 1.79 1.72 1 0 1.8-.8 1.8-1.8s-.8-1.8-1.8-1.8c-.88 0-1.62.62-1.77 1.45l-4.78-1.02c-.17-.04-.34.05-.4.21l-1.57 4.93c-2.52.06-4.82.72-6.5 1.74-.58-.78-1.5-1.27-2.52-1.27-1.65 0-3 1.35-3 3 0 1.05.54 1.98 1.37 2.52-.08.38-.12.78-.12 1.18 0 4.14 4.7 7.5 10.5 7.5s10.5-3.36 10.5-7.5c0-.4-.04-.8-.13-1.18.84-.54 1.38-1.47 1.38-2.52zm-18 0c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5c0 .83-.67 1.5-1.5 1.5s-1.5-.67-1.5-1.5zm11 4.5c-1.78 1.78-5.15 1.78-6.93 0-.17-.17-.17-.44 0-.61.17-.17.44-.17.61 0 1.45 1.45 4.27 1.45 5.72 0 .17-.17.44-.17.61 0 .17.18.17.45 0 .61zm-.28-3c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
      </svg>
    )
  }
];

export default function OutreachForm({ onSubmit, isLoading, hasApiKey }) {
  const [formData, setFormData] = useState({
    senderName: '',
    clientName: '',
    clientCompany: '',
    clientRole: '',
    project: '',
    painPoint: '',
    platform: 'linkedin'
  });
  
  const [skills, setSkills] = useState(['React', 'Next.js', 'AI']);
  const [skillInput, setSkillInput] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddSkill = (e) => {
    e.preventDefault();
    const cleanSkill = skillInput.trim();
    if (cleanSkill && !skills.includes(cleanSkill)) {
      setSkills((prev) => [...prev, cleanSkill]);
      setSkillInput('');
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setSkills((prev) => prev.filter((skill) => skill !== skillToRemove));
  };

  const handleToggleSuggestSkill = (skill) => {
    if (skills.includes(skill)) {
      handleRemoveSkill(skill);
    } else {
      setSkills((prev) => [...prev, skill]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      senderSkills: skills.join(', ')
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* 1. Sender Section */}
      <div className="p-5 rounded-2xl glass-card border border-white/5 space-y-4">
        <h3 className="text-sm font-semibold tracking-wider text-primary-500 uppercase flex items-center gap-2 font-display">
          <User className="w-4 h-4" />
          Sender Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-zinc-400 font-medium mb-1.5">Your Name</label>
            <input
              type="text"
              name="senderName"
              value={formData.senderName}
              onChange={handleInputChange}
              placeholder="e.g. John Doe"
              className="w-full px-4 py-2.5 rounded-xl glass-input text-sm text-zinc-100"
              required
            />
          </div>

          <div>
            <label className="block text-xs text-zinc-400 font-medium mb-1.5">Custom Skill</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddSkill(e)}
                placeholder="Type and press enter"
                className="w-full px-4 py-2.5 rounded-xl glass-input text-sm text-zinc-100"
              />
              <button
                type="button"
                onClick={handleAddSkill}
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-zinc-300 hover:text-white hover:bg-white/10 transition-all"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Selected skills & presets */}
        <div className="space-y-3 pt-1">
          <div>
            <span className="block text-xs text-zinc-400 font-medium mb-2">Selected Skills:</span>
            <div className="flex flex-wrap gap-2 min-h-[32px] p-2 rounded-xl bg-black/20 border border-white/5">
              {skills.length === 0 ? (
                <span className="text-xs text-zinc-500 self-center px-1">No skills added yet</span>
              ) : (
                skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary-500/10 border border-primary-500/20 text-xs text-primary-300 font-medium animate-fade-in"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(skill)}
                      className="text-primary-400 hover:text-primary-200 transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                ))
              )}
            </div>
          </div>

          <div>
            <span className="block text-xs text-zinc-500 font-medium mb-1.5">Suggestions:</span>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED_SKILLS.map((skill) => {
                const isSelected = skills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => handleToggleSuggestSkill(skill)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all duration-200 ${
                      isSelected
                        ? 'bg-primary-500/20 text-primary-300 border border-primary-500/40'
                        : 'bg-white/5 text-zinc-400 border border-white/5 hover:bg-white/10 hover:text-zinc-300'
                    }`}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Client Section */}
      <div className="p-5 rounded-2xl glass-card border border-white/5 space-y-4">
        <h3 className="text-sm font-semibold tracking-wider text-primary-500 uppercase flex items-center gap-2 font-display">
          <Briefcase className="w-4 h-4" />
          Client Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs text-zinc-400 font-medium mb-1.5">Client Name</label>
            <input
              type="text"
              name="clientName"
              value={formData.clientName}
              onChange={handleInputChange}
              placeholder="e.g. Alex"
              className="w-full px-4 py-2.5 rounded-xl glass-input text-sm text-zinc-100"
              required
            />
          </div>

          <div>
            <label className="block text-xs text-zinc-400 font-medium mb-1.5">Company Name</label>
            <input
              type="text"
              name="clientCompany"
              value={formData.clientCompany}
              onChange={handleInputChange}
              placeholder="e.g. Acme Corp"
              className="w-full px-4 py-2.5 rounded-xl glass-input text-sm text-zinc-100"
              required
            />
          </div>

          <div>
            <label className="block text-xs text-zinc-400 font-medium mb-1.5">Client Role / Title</label>
            <input
              type="text"
              name="clientRole"
              value={formData.clientRole}
              onChange={handleInputChange}
              placeholder="e.g. Head of Product"
              className="w-full px-4 py-2.5 rounded-xl glass-input text-sm text-zinc-100"
              required
            />
          </div>
        </div>
      </div>

      {/* 3. Project Section */}
      <div className="p-5 rounded-2xl glass-card border border-white/5 space-y-4">
        <h3 className="text-sm font-semibold tracking-wider text-primary-500 uppercase flex items-center gap-2 font-display">
          <Target className="w-4 h-4" />
          Outreach Objectives
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-xs text-zinc-400 font-medium mb-1.5">Project they want to build</label>
            <textarea
              name="project"
              value={formData.project}
              onChange={handleInputChange}
              placeholder="e.g. An AI-powered SaaS dashboard for real estate metrics"
              rows="2"
              className="w-full px-4 py-2.5 rounded-xl glass-input text-sm text-zinc-100 resize-none"
              required
            />
          </div>

          <div>
            <label className="block text-xs text-zinc-400 font-medium mb-1.5">Their main pain point</label>
            <input
              type="text"
              name="painPoint"
              value={formData.painPoint}
              onChange={handleInputChange}
              placeholder="e.g. Finding a freelancer who understands Next.js and has AI integration experience"
              className="w-full px-4 py-2.5 rounded-xl glass-input text-sm text-zinc-100"
              required
            />
          </div>
        </div>
      </div>

      {/* 4. Platform Selection */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-zinc-300">Target Platform</label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {PLATFORMS.map((platform) => {
            const isSelected = formData.platform === platform.id;
            return (
              <button
                key={platform.id}
                type="button"
                onClick={() => setFormData((prev) => ({ ...prev, platform: platform.id }))}
                className={`flex flex-col items-center justify-center p-4 rounded-xl border text-center transition-all duration-300 gap-2 cursor-pointer ${
                  isSelected ? platform.activeColor : platform.color
                }`}
              >
                {platform.icon}
                <span className="text-xs font-semibold tracking-wide font-display">{platform.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Submit Button */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={isLoading || !hasApiKey}
          className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-primary-600 to-indigo-500 hover:from-primary-500 hover:to-indigo-400 active:from-primary-700 active:to-indigo-600 disabled:from-zinc-800 disabled:to-zinc-800 disabled:text-zinc-500 disabled:cursor-not-allowed text-white font-semibold shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/25 transition-all flex items-center justify-center gap-2 glow-btn text-sm uppercase tracking-wider"
        >
          {isLoading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-indigo-200" />
              Generate Cold Outreach
            </>
          )}
        </button>
        {!hasApiKey && (
          <p className="text-center text-xs text-amber-400/80 mt-2">
            Please add a Google Gemini API Key in the settings first to generate messages.
          </p>
        )}
      </div>
    </form>
  );
}
