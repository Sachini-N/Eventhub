import { useEffect } from 'react';
import {
  Award,
  Building2,
  ArrowRight,
  FileText,
  Layers,
  X,
} from 'lucide-react';
import { CONTACT_HREF, navigateTo, shouldHandleSpaClick } from '../../../common/navigation';

export default function ProposalDetailsModal({ proposal, onClose }) {
  useEffect(() => {
    if (!proposal) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [proposal, onClose]);

  if (!proposal) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="proposal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-sm sm:p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-[95vw] max-w-2xl overflow-y-auto rounded-2xl border border-[#EBEFF5] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-[#EBEFF5] bg-gradient-to-r from-[#F8F9FD] to-white px-5 py-4 sm:gap-4 sm:px-6 sm:py-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-full border border-[#E0E7FF] bg-[#EEF2FF] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[#4F35E3]">
                Research Proposal Details
              </span>
              {proposal.cohort && (
                <span className="inline-flex items-center rounded-full border border-[#E2E8F0] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#475569]">
                  {proposal.cohort} Cohort
                </span>
              )}
            </div>
            <h2
              id="proposal-modal-title"
              className="mt-2.5 font-display text-lg font-bold leading-snug text-[#0F172A] sm:text-xl"
            >
              {proposal.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white p-2 text-[#64748B] transition hover:bg-[#F8F9FD] hover:text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#4F35E3]/30"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Detailed Metadata & 40-Word Summary */}
        <div className="space-y-4 px-5 py-4 sm:px-6 sm:py-5">
          <div className="rounded-xl border border-[#EBEFF5] bg-[#F8F9FD] p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#4F35E3]">
              <FileText className="h-3.5 w-3.5" />
              <span>Research Summary</span>
            </div>
            <p
              className={`mt-2 text-sm leading-relaxed ${
                proposal.summary
                  ? 'text-[#1E293B]'
                  : 'italic text-[#64748B]'
              }`}
            >
              {proposal.summary || 'No summary provided.'}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[#EBEFF5] bg-[#F8F9FD] p-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#64748B]">
                <Award className="h-3.5 w-3.5 text-[#D97706]" />
                <span>Lead Category</span>
              </div>
              <p className="mt-1.5 text-sm font-semibold text-[#0F172A]">
                {proposal.category}
              </p>
            </div>

            <div className="rounded-xl border border-[#EBEFF5] bg-[#F8F9FD] p-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#64748B]">
                <Layers className="h-3.5 w-3.5 text-[#4F46E5]" />
                <span>Research Domain</span>
              </div>
              <p className="mt-1.5 text-sm font-semibold text-[#0F172A]">
                {proposal.domain}
              </p>
            </div>

            <div className="rounded-xl border border-[#EBEFF5] bg-[#F8F9FD] p-3.5 sm:col-span-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#64748B]">
                <Building2 className="h-3.5 w-3.5 text-[#475569]" />
                <span>Institution / Affiliation</span>
              </div>
              <p
                className={`mt-1.5 text-sm font-semibold ${
                  proposal.affiliation === 'Not Specified'
                    ? 'italic text-[#94A3B8]'
                    : 'text-[#0F172A]'
                }`}
              >
                {proposal.affiliation}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[#E0E7FF] bg-[#EEF2FF]/60 px-4 py-3 text-sm text-[#1E293B]">
            Interested in collaborating, investing, or inquiring about this research
            project? Reach out to the TRACE team to connect with the researchers.
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col-reverse gap-2.5 border-t border-[#EBEFF5] bg-[#F8F9FD] px-5 py-4 sm:flex-row sm:items-center sm:justify-end sm:px-6">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-sm font-medium text-[#475569] transition hover:bg-[#F8F9FD] hover:text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#4F35E3]/25 sm:w-auto"
          >
            Close
          </button>

          <a
            href={CONTACT_HREF}
            onClick={(event) => {
              onClose();
              if (shouldHandleSpaClick(event, CONTACT_HREF)) {
                event.preventDefault();
                navigateTo(CONTACT_HREF);
              }
            }}
            style={{ color: '#ffffff' }}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#4F35E3] px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#3B22D4] focus:outline-none focus:ring-2 focus:ring-[#4F35E3]/40 sm:w-auto"
          >
            <span>Contact Us</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
