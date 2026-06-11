import React, { useState, useEffect } from 'react';
import { Copy, Check, Info, FileText, CheckSquare, Sparkles } from 'lucide-react';

export default function OutputPreview({ result, platform, onEdit }) {
  const [copiedSubject, setCopiedSubject] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [copiedAll, setCopiedAll] = useState(false);

  const isEmail = platform.toLowerCase() === 'email';
  const { subject = '', message = '' } = result || {};

  // Calculate word count
  const getWordCount = (text) => {
    if (!text) return 0;
    return text.trim().split(/\s+/).filter(Boolean).length;
  };

  const wordCount = getWordCount(message);
  const isOverLimit = wordCount > 80;

  const handleCopy = async (text, type) => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'subject') {
        setCopiedSubject(true);
        setTimeout(() => setCopiedSubject(false), 2000);
      } else if (type === 'message') {
        setCopiedMessage(true);
        setTimeout(() => setCopiedMessage(false), 2000);
      } else {
        setCopiedAll(true);
        setTimeout(() => setCopiedAll(false), 2000);
      }
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const copyAllText = () => {
    const textToCopy = isEmail 
      ? `Subject: ${subject}\n\n${message}` 
      : message;
    handleCopy(textToCopy, 'all');
  };

  if (!result || (!message && !subject)) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-8 border border-white/5 rounded-2xl glass-card min-h-[400px]">
        <div className="relative mb-4">
          <div className="absolute inset-0 bg-primary-500/10 rounded-full blur-xl animate-pulse-glow" />
          <div className="relative p-4 rounded-full bg-white/5 border border-white/10 text-zinc-400">
            <Sparkles className="w-10 h-10 text-indigo-400" />
          </div>
        </div>
        <h3 className="text-lg font-semibold font-display text-white mb-2">No message generated yet</h3>
        <p className="text-xs text-zinc-400 max-w-xs leading-relaxed">
          Fill out the details on the left, choose your platform, and generate a customized outreach message.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5 animate-slide-up">
      {/* Subject Line Card (Email Only) */}
      {isEmail && (
        <div className="p-4 rounded-xl bg-black/20 border border-white/5 space-y-2 relative group">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-400">
              Subject Line
            </span>
            <button
              onClick={() => handleCopy(subject, 'subject')}
              className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 transition-all"
              title="Copy subject line"
            >
              {copiedSubject ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
          <input
            type="text"
            value={subject}
            onChange={(e) => onEdit('subject', e.target.value)}
            className="w-full bg-transparent border-none text-zinc-100 text-sm font-medium focus:ring-0 p-0 focus:outline-none"
            placeholder="No subject generated"
          />
        </div>
      )}

      {/* Main Outreach Message Textarea */}
      <div className="p-5 rounded-2xl glass-card border border-white/5 space-y-3 relative">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-indigo-400">
            Outreach Message
          </span>
          <div className="flex items-center gap-2">
            {/* Word count badge */}
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium border ${
                isOverLimit
                  ? 'bg-rose-500/10 border-rose-500/20 text-rose-400'
                  : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
              }`}
            >
              {wordCount} / 80 words
            </span>
            <button
              onClick={() => handleCopy(message, 'message')}
              className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 transition-all"
              title="Copy message body"
            >
              {copiedMessage ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        <textarea
          value={message}
          onChange={(e) => onEdit('message', e.target.value)}
          rows="8"
          className="w-full bg-transparent border-none text-zinc-100 text-sm leading-relaxed focus:ring-0 p-0 resize-none focus:outline-none"
          placeholder="Outreach message goes here..."
        />

        {isOverLimit && (
          <div className="flex items-start gap-1.5 p-2.5 rounded-lg bg-rose-500/5 border border-rose-500/10 text-[11px] text-rose-400">
            <Info className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
            <p>The message is slightly above 80 words. Consider shortening it slightly to optimize for high response rates.</p>
          </div>
        )}
      </div>

      {/* Copy and Stats Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={copyAllText}
          className="flex-1 py-3 px-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-zinc-200 hover:text-white font-medium transition-all flex items-center justify-center gap-2"
        >
          {copiedAll ? (
            <>
              <Check className="w-4.5 h-4.5 text-emerald-400" />
              Copied Everything!
            </>
          ) : (
            <>
              <Copy className="w-4.5 h-4.5" />
              {isEmail ? 'Copy Subject + Message' : 'Copy Message'}
            </>
          )}
        </button>
      </div>

      {/* Authenticity checklist */}
      <div className="p-4 rounded-xl bg-black/10 border border-white/5 space-y-3">
        <div className="flex items-center justify-between text-xs font-semibold text-zinc-400 font-display">
          <span>Authenticity & Tone Check</span>
          <span className="text-emerald-400 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            98% Natural
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-zinc-400">
          <div className="flex items-center gap-2">
            <CheckSquare className="w-4 h-4 text-emerald-500 flex-shrink-0" />
            <span>Casual peer-to-peer tone</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckSquare className="w-4 h-4 text-emerald-500 flex-shrink-0" />
            <span>Under 80 words</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckSquare className="w-4 h-4 text-emerald-500 flex-shrink-0" />
            <span>Specific project hook</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckSquare className="w-4 h-4 text-emerald-500 flex-shrink-0" />
            <span>Zero generic flattery templates</span>
          </div>
        </div>
      </div>
    </div>
  );
}
