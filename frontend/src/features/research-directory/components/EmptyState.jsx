import { RotateCcw, SearchX } from 'lucide-react';

export default function EmptyState({ onReset }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#CBD5E1] bg-white px-6 py-14 text-center shadow-[0_1px_4px_rgba(15,23,42,0.03)]">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F8F9FD] text-[#64748B]">
        <SearchX className="h-6 w-6" />
      </div>
      <h3 className="mt-4 font-display text-base font-bold text-[#0F172A]">
        No researchers match your current criteria
      </h3>
      <p className="mt-1.5 max-w-md text-sm text-[#64748B]">
        Try clearing your search keyword or selecting a different cohort,
        university, domain, or category.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#4F35E3] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#3B22D4] focus:outline-none focus:ring-2 focus:ring-[#4F35E3]/40"
      >
        <RotateCcw className="h-4 w-4" />
        <span>Reset Filters</span>
      </button>
    </div>
  );
}
