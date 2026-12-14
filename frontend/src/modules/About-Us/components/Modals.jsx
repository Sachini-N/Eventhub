import React from 'react';
import { Linkedin, X } from 'lucide-react';
import { MemberAvatar } from './Visuals';

export function ModalShell({ open, onClose, title, children }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-trace-line relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-trace-copy hover:bg-trace-surface transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
        {children}
      </div>
    </div>
  );
}

export function MemberModal({ member, onClose }) {
  return (
    <ModalShell open={Boolean(member)} onClose={onClose} title={member?.name || 'Member Details'}>
      {member && (
        <div className="text-center space-y-3 pt-2">
          <MemberAvatar
            name={member.name}
            image={member.image}
            initials={member.initials}
            size="lg"
          />
          <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-trace-iris-hover">
            {member.groupTitle}
          </p>
          <h3 className="text-xl font-bold text-trace-ink">{member.name}</h3>
          {member.country && <p className="text-sm font-semibold text-trace-copy">{member.country}</p>}
          {member.role && <p className="text-sm text-trace-copy">{member.role}</p>}
          {member.linkedinUrl && member.hasLinkedIn !== false && (
            <a
              href={member.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-trace-iris-tint px-3 py-2 text-sm font-semibold text-trace-iris-hover hover:bg-trace-iris-hover hover:text-white"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              LinkedIn Profile
            </a>
          )}
          <p className="text-xs text-trace-muted leading-relaxed bg-trace-surface p-4 rounded-xl border border-trace-line">
            Serving on TRACE Expert City’s leadership and stewardship network to advance
            Sri Lanka’s technology exports, research ecosystems, and startup growth.
          </p>
        </div>
      )}
    </ModalShell>
  );
}

