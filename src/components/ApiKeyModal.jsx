import React, { useState, useEffect } from 'react';
import { Key, Eye, EyeOff, X, ExternalLink, CheckCircle } from 'lucide-react';

export default function ApiKeyModal({ isOpen, onClose, apiKey, onSave }) {
  const [keyInput, setKeyInput] = useState(apiKey || '');
  const [showKey, setShowKey] = useState(false);
  const [status, setStatus] = useState('');

  useEffect(() => {
    setKeyInput(apiKey || '');
  }, [apiKey]);

  if (!isOpen) return null;

  const handleSave = (e) => {
    e.preventDefault();
    if (!keyInput.trim()) {
      setStatus('error');
      return;
    }
    onSave(keyInput.trim());
    setStatus('success');
    setTimeout(() => {
      setStatus('');
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md p-6 glass-panel rounded-2xl border border-white/10 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-zinc-400 hover:text-zinc-100 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 rounded-lg bg-primary-500/10 border border-primary-500/20 text-primary-500">
            <Key className="w-6 h-6 animate-pulse-glow" />
          </div>
          <div>
            <h3 className="text-xl font-semibold font-display text-white">Gemini API Key</h3>
            <p className="text-xs text-zinc-400">Stored locally in your browser</p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-1.5">
              Google AI Studio API Key
            </label>
            <div className="relative">
              <input
                type={showKey ? 'text' : 'password'}
                value={keyInput}
                onChange={(e) => setKeyInput(e.target.value)}
                placeholder="AIzaSy..."
                className="w-full px-4 py-2.5 pr-10 rounded-xl glass-input text-sm text-zinc-100 font-mono"
                required
              />
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-200"
              >
                {showKey ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-zinc-400">
            <a
              href="https://aistudio.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-primary-500 hover:text-primary-600 transition-colors font-medium"
            >
              Get a free API Key
              <ExternalLink className="w-3 h-3" />
            </a>
            {apiKey && (
              <button
                type="button"
                onClick={() => {
                  onSave('');
                  setKeyInput('');
                }}
                className="text-red-400 hover:text-red-300 transition-colors"
              >
                Remove Key
              </button>
            )}
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-xl bg-primary-500 hover:bg-primary-600 active:bg-primary-700 text-white font-medium shadow-lg shadow-primary-500/20 hover:shadow-primary-500/30 transition-all flex items-center justify-center gap-2"
            >
              {status === 'success' ? (
                <>
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                  Saved!
                </>
              ) : (
                'Save API Key'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
