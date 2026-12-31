import { RotateCcw, Search } from 'lucide-react';

export const COHORT_OPTIONS = [
  { value: '', label: 'All Cohorts' },
  { value: '2026', label: '2026 Cohort' },
  { value: '2025', label: '2025 Cohort' },
];

export default function FilterPanel({
  filters,
  searchInput,
  onFilterChange,
  onSearchInputChange,
  onReset,
  filterOptions,
  hasActiveFilters,
  totalMatching,
  isLoading,
}) {
  const { universityGroups = [], domains = [], categories = [] } =
    filterOptions || {};

  return (
    <section
      aria-label="Filter research proposals"
      className="rounded-2xl border border-[#EBEFF5] bg-white p-4 shadow-[0_2px_12px_rgba(15,23,42,0.04)] sm:p-6"
    >
      {/* Row 1: Affiliation / University, Search Research Title, Reset */}
      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-12 lg:items-end lg:gap-4">
        <div className="lg:col-span-5">
          <label
            htmlFor="university-filter"
            className="mb-1.5 block text-xs font-semibold text-[#475569]"
          >
            Affiliation / University
          </label>
          <select
            id="university-filter"
            value={filters.university}
            onChange={(e) => onFilterChange('university', e.target.value)}
            className="min-h-[44px] w-full rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-base text-[#0F172A] transition hover:border-[#CBD5E1] focus:border-[#4F35E3] focus:outline-none focus:ring-2 focus:ring-[#4F35E3]/25 sm:text-sm"
          >
            <option value="">All Universities & Organizations</option>
            {universityGroups.map((group) => (
              <optgroup key={group.label} label={group.label}>
                {group.options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>

        <div className="lg:col-span-5">
          <label
            htmlFor="title-search-filter"
            className="mb-1.5 block text-xs font-semibold text-[#475569]"
          >
            Search Research Title
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
            <input
              id="title-search-filter"
              type="text"
              value={searchInput}
              onChange={(e) => onSearchInputChange(e.target.value)}
              placeholder="Search by keyword or project title..."
              className="min-h-[44px] w-full rounded-lg border border-[#E2E8F0] bg-white py-2 pl-10 pr-3.5 text-base text-[#0F172A] placeholder:text-[#94A3B8] transition hover:border-[#CBD5E1] focus:border-[#4F35E3] focus:outline-none focus:ring-2 focus:ring-[#4F35E3]/25 sm:text-sm"
            />
          </div>
        </div>

        <div className="md:col-span-2 lg:col-span-2 lg:flex lg:justify-end">
          <button
            type="button"
            onClick={onReset}
            disabled={!hasActiveFilters && searchInput === ''}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-base font-medium text-[#475569] transition hover:bg-[#F8F9FD] hover:text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#4F35E3]/25 disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm lg:w-full"
          >
            <RotateCcw className="h-4 w-4 shrink-0" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Row 2: Cohort, Research Domain, Category, Dynamic Count */}
      <div className="mt-4 flex flex-col gap-3.5 lg:flex-row lg:items-end lg:justify-between">
        <div className="grid flex-1 grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <label
              htmlFor="cohort-filter"
              className="mb-1 block text-xs font-medium text-[#64748B]"
            >
              Cohort
            </label>
            <select
              id="cohort-filter"
              value={filters.cohort}
              onChange={(e) => onFilterChange('cohort', e.target.value)}
              className="min-h-[44px] w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-base text-[#0F172A] transition hover:border-[#CBD5E1] focus:border-[#4F35E3] focus:outline-none focus:ring-2 focus:ring-[#4F35E3]/25 sm:text-sm"
            >
              {COHORT_OPTIONS.map((opt) => (
                <option key={opt.value || 'all'} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="domain-filter"
              className="mb-1 block text-xs font-medium text-[#64748B]"
            >
              Research Domain
            </label>
            <select
              id="domain-filter"
              value={filters.domain}
              onChange={(e) => onFilterChange('domain', e.target.value)}
              className="min-h-[44px] w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-base text-[#0F172A] transition hover:border-[#CBD5E1] focus:border-[#4F35E3] focus:outline-none focus:ring-2 focus:ring-[#4F35E3]/25 sm:text-sm"
            >
              <option value="">All Domains</option>
              {domains.map((domain) => (
                <option key={domain} value={domain}>
                  {domain}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2 lg:col-span-1">
            <label
              htmlFor="category-filter"
              className="mb-1 block text-xs font-medium text-[#64748B]"
            >
              Category
            </label>
            <select
              id="category-filter"
              value={filters.category}
              onChange={(e) => onFilterChange('category', e.target.value)}
              className="min-h-[44px] w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-base text-[#0F172A] transition hover:border-[#CBD5E1] focus:border-[#4F35E3] focus:outline-none focus:ring-2 focus:ring-[#4F35E3]/25 sm:text-sm"
            >
              <option value="">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="shrink-0 text-left text-sm text-[#64748B] lg:pb-2.5 lg:pl-3 lg:text-right">
          {isLoading ? (
            'Loading researchers...'
          ) : (
            <>
              <span className="tabular-nums font-bold text-[#0F172A]">
                {totalMatching.toLocaleString()}
              </span>{' '}
              {totalMatching === 1 ? 'researcher found' : 'researchers found'}
            </>
          )}
        </p>
      </div>
    </section>
  );
}
