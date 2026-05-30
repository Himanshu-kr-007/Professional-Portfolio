import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const EMAIL = "himanshukr0007@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/kumar--himanshu/";

const ContactModal = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  const modal = (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-[fadeIn_0.2s_ease-out]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" />

      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-2xl border border-white/10 bg-gradient-to-b from-slate-900 to-slate-950 shadow-[0_20px_70px_-20px_rgba(34,211,238,0.4)] overflow-hidden"
        style={{ animation: "scaleIn 0.25s cubic-bezier(0.16, 1, 0.3, 1)" }}
      >
        {/* Top gradient bar */}
        <div className="h-1 w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500" />

        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 transition"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="p-7 sm:p-8">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center text-slate-900 font-extrabold shadow-lg shadow-cyan-500/20">
              HK
            </div>
            <div>
              <h2 id="contact-modal-title" className="text-lg font-bold text-white">
                Let&apos;s Connect
              </h2>
              <p className="text-xs text-slate-400">
                Happy to discuss roles, collaborations or ideas.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {/* Email row */}
            <div className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 hover:border-cyan-400/40 transition-colors">
              <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center text-cyan-300">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l9 6 9-6M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[11px] uppercase tracking-wider text-slate-400">
                  Email
                </div>
                <a
                  href={`mailto:${EMAIL}`}
                  className="block text-sm text-white font-medium truncate hover:text-cyan-300 transition-colors"
                >
                  {EMAIL}
                </a>
              </div>
              <button
                onClick={copyEmail}
                className="shrink-0 text-xs font-semibold px-3 py-1.5 rounded-md border border-white/10 text-slate-200 hover:border-cyan-400/40 hover:text-cyan-300 transition"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>

            {/* LinkedIn row */}
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 hover:border-cyan-400/40 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-400/20 flex items-center justify-center text-blue-300">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5V9h3zM6.5 7.7A1.7 1.7 0 116.5 4.3a1.7 1.7 0 010 3.4zM19 19h-3v-5.3c0-1.3-.5-2-1.6-2-1.2 0-1.8.8-1.8 2V19h-3V9h3v1.4c.5-.8 1.6-1.6 3.1-1.6 2.2 0 3.3 1.4 3.3 4.1z" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[11px] uppercase tracking-wider text-slate-400">
                  LinkedIn
                </div>
                <div className="text-sm text-white font-medium truncate group-hover:text-cyan-300 transition-colors">
                  linkedin.com/in/kumar--himanshu
                </div>
              </div>
              <span className="shrink-0 text-slate-400 group-hover:text-cyan-300 transition" aria-hidden>
                ↗
              </span>
            </a>
          </div>

          <a
            href={`mailto:${EMAIL}`}
            onClick={onClose}
            className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-[1.02] transition-all"
          >
            Send an Email
          </a>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes scaleIn { from { opacity: 0; transform: scale(0.94) translateY(8px) } to { opacity: 1; transform: scale(1) translateY(0) } }
      `}</style>
    </div>
  );

  return createPortal(modal, document.body);
};

export default ContactModal;
