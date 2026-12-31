import { FolderKanban, X } from 'lucide-react';
import { BUDGET_BRACKETS } from './FilterPanel';

export default function SummaryBar({
  summary,
  totalAvailable,
  appliedFilters,
  onClearSingleFilter,
  isLoading,
}) {
  const activeChips = [];
  if (appliedFilters.university) {
    activeChips.push({
      key: 'university',
      label: `Affiliation: ${appliedFilters.university}`,
    });
  }
  if (appliedFilters.domain) {
    activeChips.push({
      key: 'domain',
      label: `Domain: ${appliedFilters.domain}`,
    });
  }
  if (appliedFilters.category) {
    activeChips.push({
      key: 'category',
      label: `Category: ${appliedFilters.category}`,
    });
  }
  if (appliedFilters.budgetBracket) {
    const bracketLabel =
      BUDGET_BRACKETS.find((b) => b.id === appliedFilters.budgetBracket)?.label ||
      appliedFilters.budgetBracket;
    activeChips.push({
      key: 'budget',
      label: `Budget: ${bracketLabel}`,
    });
  }

  return (
    <section aria-label="Proposal summary metrics" className="space-y-3">
      <div className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
          <FolderKanban className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
            Matching Proposals
          </p>
          <div className="mt-0.5 flex items-baseline gap-2">
            <span className="tabular-nums text-2xl font-bold text-slate-900">
              {isLoading ? '—' : summary.totalCount.toLocaleString()}
            </span>
            {!isLoading && totalAvailable > 0 && (
              <span className="text-xs text-slate-500">
                of {totalAvailable.toLocaleString()} total
              </span>
            )}
          </div>
        </div>
      </div>

      {activeChips.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-indigo-100 bg-indigo-50/60 px-3.5 py-2.5 text-xs">
          <span className="font-semibold text-indigo-900">Active filters:</span>
          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={() => onClearSingleFilter(chip.key)}
              className="inline-flex items-center gap-1 rounded-full border border-indigo-200 bg-white px-2.5 py-1 font-medium text-indigo-800 shadow-sm transition hover:border-indigo-300 hover:bg-indigo-50"
            >
              <span className="max-w-[240px] truncate">{chip.label}</span>
              <X className="h-3.5 w-3.5 text-indigo-500" />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
