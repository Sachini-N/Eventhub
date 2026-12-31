import {
  Award,
  Building2,
  FlaskConical,
  GraduationCap,
  Mail,
  Rocket,
  UserCheck,
} from 'lucide-react';

function getCategoryIcon(category) {
  const normalized = (category || '').toLowerCase();
  if (
    normalized.includes('undergraduate') ||
    normalized.includes('postgraduate')
  ) {
    return GraduationCap;
  }
  if (normalized.includes('startup')) {
    return Rocket;
  }
  if (normalized.includes('independent')) {
    return UserCheck;
  }
  if (normalized.includes('lecturer') || normalized.includes('academic')) {
    return FlaskConical;
  }
  return Building2;
}

export default function ProposalCard({ proposal, onRequestDetails }) {
  const CategoryIcon = getCategoryIcon(proposal.category);

  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#EBEFF5] bg-white p-4 shadow-[0_1px_4px_rgba(15,23,42,0.03)] transition hover:border-[#4F35E3]/30 hover:shadow-md sm:p-5">
      <div>
        {/* Card Header: Avatar/Icon on left, 2-line clamped Research Title + Cohort badge on right */}
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#EBEFF5] bg-[#F8F9FD] text-[#4F35E3]">
            <CategoryIcon className="h-5 w-5" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <h3
                title={proposal.title}
                className="line-clamp-2 font-display text-[15px] font-bold leading-snug text-[#0F172A] transition group-hover:text-[#4F35E3]"
              >
                {proposal.title}
              </h3>
              {proposal.cohort && (
                <span className="shrink-0 rounded-md border border-[#E2E8F0] bg-[#F8F9FD] px-2 py-0.5 text-[11px] font-semibold text-[#475569]">
                  {proposal.cohort}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Badges / Pills */}
        <div className="mt-3.5 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full border border-[#FDE68A] bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-semibold text-[#D97706]">
            <Award className="h-3 w-3 shrink-0" />
            <span>{proposal.category}</span>
          </span>

          <span className="inline-flex items-center rounded-md border border-[#E0E7FF] bg-[#EEF2FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#4F46E5]">
            {proposal.domain}
          </span>
        </div>

        {/* University / Affiliation */}
        <div className="mt-3.5 flex items-start gap-2 text-xs text-[#475569]">
          <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#94A3B8]" />
          <span
            className={`leading-relaxed ${
              proposal.affiliation === 'Not Specified'
                ? 'italic text-[#94A3B8]'
                : 'font-medium text-[#475569]'
            }`}
          >
            {proposal.affiliation}
          </span>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="mt-5 pt-3">
        <button
          type="button"
          onClick={() => onRequestDetails(proposal)}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#4F35E3] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#3B22D4] focus:outline-none focus:ring-2 focus:ring-[#4F35E3]/40 sm:text-xs"
        >
          <Mail className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
          <span>Request More Details</span>
        </button>
      </div>
    </article>
  );
}
