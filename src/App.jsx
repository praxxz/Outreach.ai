import React, { useState, useEffect } from 'react';
import { Key, Sparkles, Settings, AlertCircle, History, RotateCcw, Copy, Trash2, Mail, MessageCircle } from 'lucide-react';
import OutreachForm from './components/OutreachForm';
import OutputPreview from './components/OutputPreview';
import ApiKeyModal from './components/ApiKeyModal';
import { generateOutreach } from './utils/gemini';

const EXAMPLE_DATA = {
  senderName: 'Alex Rivers',
  senderSkills: 'React, Next.js, Node.js, AI Integration',
  clientName: 'Sarah Jenkins',
  clientCompany: 'Velo Health',
  clientRole: 'VP of Product',
  project: 'An AI-powered patient triage dashboard that integrates with their current EHR',
  painPoint: 'Lacking developer resources with hands-on generative AI experience to prototype quickly',
  platform: 'email'
};

export default function App() {
  const [apiKey, setApiKey] = useState(() => {
    return localStorage.getItem('gemini_outreach_api_key') || import.meta.env.VITE_GEMINI_API_KEY || '';
  });
  const [isApiModalOpen, setIsApiModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [activePlatform, setActivePlatform] = useState('linkedin');
  
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState(() => {
    try {
      const saved = localStorage.getItem('outreach_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const handleSaveApiKey = (key) => {
    setApiKey(key);
    if (key) {
      localStorage.setItem('gemini_outreach_api_key', key);
    } else {
      localStorage.removeItem('gemini_outreach_api_key');
    }
  };

  const handleFormSubmit = async (formData) => {
    setIsLoading(true);
    setError('');
    setActivePlatform(formData.platform);

    try {
      if (!apiKey) {
        throw new Error("Missing Google Gemini API Key. Click 'Settings' to add one.");
      }

      const response = await generateOutreach(formData, apiKey);
      setResult(response);
      
      // Save to history
      const historyItem = {
        id: Date.now().toString(),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        platform: formData.platform,
        clientName: formData.clientName,
        clientCompany: formData.clientCompany,
        ...response
      };
      
      const updatedHistory = [historyItem, ...history].slice(0, 5);
      setHistory(updatedHistory);
      localStorage.setItem('outreach_history', JSON.stringify(updatedHistory));
    } catch (err) {
      setError(err.message || "An unexpected error occurred. Please check your API key and network.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditResult = (field, value) => {
    setResult((prev) => ({ ...prev, [field]: value }));
  };

  const handleRestoreHistory = (item) => {
    setResult({ subject: item.subject, message: item.message });
    setActivePlatform(item.platform);
    // Smooth scroll to preview on mobile
    document.getElementById('preview-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem('outreach_history');
  };

  const getPlatformIcon = (platformId) => {
    switch (platformId.toLowerCase()) {
      case 'linkedin': 
        return (
          <svg className="w-3.5 h-3.5 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
          </svg>
        );
      case 'email': 
        return <Mail className="w-3.5 h-3.5 text-indigo-400" />;
      case 'twitter': 
        return (
          <svg className="w-3.5 h-3.5 text-zinc-300" fill="currentColor" viewBox="0 0 24 24">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
          </svg>
        );
      case 'reddit': 
        return <MessageCircle className="w-3.5 h-3.5 text-orange-400" />;
      default: 
        return <Mail className="w-3.5 h-3.5 text-zinc-400" />;
    }
  };

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <header className="border-b border-white/5 bg-background-card/50 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-gradient-to-tr from-primary-600 to-indigo-500 text-white shadow-md shadow-primary-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-md font-bold tracking-tight font-display text-white">
                Outreach<span className="text-primary-500">.AI</span>
              </h1>
              <p className="text-[10px] text-zinc-500 font-medium tracking-wide uppercase">Cold outreach generator</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Status indicator */}
            <div 
              onClick={() => setIsApiModalOpen(true)}
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium cursor-pointer transition-all ${
                apiKey 
                  ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/10' 
                  : 'bg-amber-500/5 border-amber-500/20 text-amber-400 hover:bg-amber-500/10'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${apiKey ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
              {apiKey ? 'API Connected' : 'API Key Required'}
            </div>

            <button
              onClick={() => setIsApiModalOpen(true)}
              className="p-2 rounded-xl bg-white/5 border border-white/10 text-zinc-300 hover:text-white hover:bg-white/10 transition-all"
              title="API Settings"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Dashboard */}
      <main className="max-w-7xl mx-auto px-4 pt-8">
        {/* Banner if no API Key */}
        {!apiKey && (
          <div className="mb-6 p-4 rounded-xl bg-amber-500/5 border border-amber-500/20 flex flex-col sm:flex-row items-center justify-between gap-3 animate-fade-in">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0" />
              <p className="text-xs text-amber-300">
                You need a Google Gemini API Key to generate outreach copy. The key is stored safely inside your browser.
              </p>
            </div>
            <button
              onClick={() => setIsApiModalOpen(true)}
              className="py-1.5 px-3 rounded-lg bg-amber-500 hover:bg-amber-400 active:bg-amber-600 text-black text-xs font-semibold transition-all shadow-md shadow-amber-500/10"
            >
              Configure Now
            </button>
          </div>
        )}

        {/* Error Alert */}
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-rose-500/5 border border-rose-500/20 flex items-start gap-3 animate-fade-in">
            <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-rose-300 uppercase tracking-wider mb-0.5">Generation Failed</h4>
              <p className="text-xs text-rose-400">{error}</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Side */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold font-display text-white">Outreach Parameters</h2>
                <p className="text-xs text-zinc-500">Configure target details and hooks</p>
              </div>
              
              <button
                type="button"
                onClick={() => {
                  // Trigger example loading by reloading form state
                  const event = new CustomEvent('load-example');
                  window.dispatchEvent(event);
                }}
                className="text-xs text-primary-400 hover:text-primary-300 flex items-center gap-1 transition-colors font-medium border border-primary-500/10 px-2.5 py-1.5 rounded-lg bg-primary-500/5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Fill Sample Data
              </button>
            </div>
            
            <OutreachForm 
              onSubmit={handleFormSubmit} 
              isLoading={isLoading} 
              hasApiKey={!!apiKey} 
            />
          </div>

          {/* Output Side */}
          <div id="preview-section" className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <div>
              <h2 className="text-xl font-bold font-display text-white">Generated Message</h2>
              <p className="text-xs text-zinc-500">Tweak and copy the personalized hook</p>
            </div>
            
            <OutputPreview 
              result={result} 
              platform={activePlatform} 
              onEdit={handleEditResult} 
            />

            {/* History Card */}
            {history.length > 0 && (
              <div className="p-4 rounded-2xl glass-card border border-white/5 space-y-3">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="text-xs font-semibold font-display text-zinc-300 flex items-center gap-1.5">
                    <History className="w-4 h-4 text-zinc-400" />
                    Recent Outreaches
                  </span>
                  <button 
                    onClick={handleClearHistory}
                    className="text-[10px] text-zinc-500 hover:text-red-400 transition-colors flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" />
                    Clear
                  </button>
                </div>
                <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                  {history.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => handleRestoreHistory(item)}
                      className="p-2.5 rounded-lg bg-black/20 hover:bg-black/40 border border-white/5 hover:border-white/10 cursor-pointer transition-all flex items-center justify-between gap-3 text-left group"
                    >
                      <div className="flex items-center gap-2 overflow-hidden">
                        <span className="p-1.5 rounded-md bg-white/5 border border-white/5">
                          {getPlatformIcon(item.platform)}
                        </span>
                        <div className="overflow-hidden">
                          <p className="text-xs font-medium text-zinc-300 truncate">
                            {item.clientName} @ {item.clientCompany}
                          </p>
                          <p className="text-[10px] text-zinc-500 truncate">
                            {item.subject || item.message.slice(0, 40) + '...'}
                          </p>
                        </div>
                      </div>
                      <span className="text-[9px] text-zinc-600 group-hover:text-primary-400 font-medium flex-shrink-0 transition-colors">
                        {item.timestamp}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Settings Modal */}
      <ApiKeyModal 
        isOpen={isApiModalOpen} 
        onClose={() => setIsApiModalOpen(false)} 
        apiKey={apiKey}
        onSave={handleSaveApiKey}
      />

      {/* Global listener hook to fill sample data inside OutreachForm */}
      <ExampleLoader />
    </div>
  );
}

// Side helper to handle sample data trigger event across form components
function ExampleLoader() {
  useEffect(() => {
    const handleLoadExample = () => {
      // Find form inputs and trigger state simulation
      const form = document.querySelector('form');
      if (!form) return;
      
      const inputs = {
        senderName: EXAMPLE_DATA.senderName,
        clientName: EXAMPLE_DATA.clientName,
        clientCompany: EXAMPLE_DATA.clientCompany,
        clientRole: EXAMPLE_DATA.clientRole,
        project: EXAMPLE_DATA.project,
        painPoint: EXAMPLE_DATA.painPoint,
      };

      Object.entries(inputs).forEach(([name, value]) => {
        const input = form.querySelector(`[name="${name}"]`);
        if (input) {
          // Set native values and dispatch input event
          const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
            window.HTMLInputElement.prototype === input.constructor.prototype 
              ? window.HTMLInputElement.prototype 
              : window.HTMLTextAreaElement.prototype, 
            "value"
          ).set;
          nativeInputValueSetter.call(input, value);
          input.dispatchEvent(new Event('input', { bubbles: true }));
        }
      });
    };

    window.addEventListener('load-example', handleLoadExample);
    return () => window.removeEventListener('load-example', handleLoadExample);
  }, []);

  return null;
}
