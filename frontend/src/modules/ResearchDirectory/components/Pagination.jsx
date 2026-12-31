import { ChevronLeft, ChevronRight } from 'lucide-react';

function buildPageNumbers(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages = new Set([1, totalPages, currentPage, currentPage - 1, currentPage + 1]);
  const sorted = Array.from(pages)
    .filter((p) => p >= 1 && p <= totalPages)
    .sort((a, b) => a - b);

  const result = [];
  for (let i = 0; i < sorted.length; i += 1) {
    if (i > 0 && sorted[i] - sorted[i - 1] > 1) {
      result.push('...');
    }
    result.push(sorted[i]);
  }
  return result;
}

export default function Pagination({ pagination, onPageChange }) {
  const { page, totalPages, totalItems, limit } = pagination;
  if (totalItems === 0 || totalPages <= 1) {
    return null;
  }

  const pageNumbers = buildPageNumbers(page, totalPages);
  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, totalItems);

  return (
    <nav
      aria-label="Proposals pagination"
      className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-[#EBEFF5] bg-white px-4 py-3 shadow-[0_1px_4px_rgba(15,23,42,0.03)] sm:flex-row"
    >
      <p className="text-xs text-[#64748B]">
        Showing <span className="tabular-nums font-semibold text-[#0F172A]">{start}</span>–
        <span className="tabular-nums font-semibold text-[#0F172A]">{end}</span> of{' '}
        <span className="tabular-nums font-semibold text-[#0F172A]">
          {totalItems.toLocaleString()}
        </span>{' '}
        researchers
      </p>

      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-[#475569] transition hover:bg-[#F8F9FD] disabled:cursor-not-allowed disabled:opacity-40 sm:min-h-[36px]"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Prev</span>
        </button>

        <div className="flex flex-wrap items-center justify-center gap-1">
          {pageNumbers.map((item, idx) =>
            item === '...' ? (
              <span
                key={`ellipsis-${idx}`}
                className="px-2 text-xs text-[#94A3B8]"
              >
                ...
              </span>
            ) : (
              <button
                key={item}
                type="button"
                onClick={() => onPageChange(item)}
                aria-current={item === page ? 'page' : undefined}
                className={`tabular-nums min-h-[44px] min-w-[40px] rounded-lg px-2.5 py-1.5 text-xs font-semibold transition sm:min-h-[36px] sm:min-w-[32px] ${
                  item === page
                    ? 'bg-[#4F35E3] text-white shadow-sm'
                    : 'border border-[#E2E8F0] bg-white text-[#475569] hover:bg-[#F8F9FD]'
                }`}
              >
                {item}
              </button>
            )
          )}
        </div>

        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-[#475569] transition hover:bg-[#F8F9FD] disabled:cursor-not-allowed disabled:opacity-40 sm:min-h-[36px]"
        >
          <span>Next</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </nav>
  );
}
