export default function SkeletonGrid({ viewMode = 'cards', count = 6 }) {
  if (viewMode === 'table') {
    return (
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="divide-y divide-slate-100 p-4">
          {Array.from({ length: count }).map((_, idx) => (
            <div
              key={idx}
              className="grid animate-pulse grid-cols-12 items-center gap-4 py-3.5"
            >
              <div className="col-span-5 h-4 rounded bg-slate-200" />
              <div className="col-span-3 h-4 rounded bg-slate-100" />
              <div className="col-span-2 h-5 rounded-full bg-slate-100" />
              <div className="col-span-2 h-4 rounded bg-slate-200" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="flex h-60 animate-pulse flex-col justify-between rounded-2xl border border-[#EBEFF5] bg-white p-5 shadow-[0_1px_4px_rgba(15,23,42,0.03)]"
        >
          <div>
            <div className="flex items-start gap-3.5">
              <div className="h-11 w-11 shrink-0 rounded-xl bg-[#F1F5F9]" />
              <div className="flex-1 space-y-2 pt-0.5">
                <div className="h-4 w-full rounded bg-[#E2E8F0]" />
                <div className="h-4 w-3/4 rounded bg-[#E2E8F0]" />
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <div className="h-5 w-24 rounded-full bg-[#FEF3C7]/70" />
              <div className="h-5 w-36 rounded-md bg-[#EEF2FF]" />
            </div>
            <div className="mt-3.5 h-3.5 w-2/3 rounded bg-[#F1F5F9]" />
          </div>
          <div className="mt-5 pt-3">
            <div className="h-9 w-full rounded-lg bg-[#EEF2FF]" />
          </div>
        </div>
      ))}
    </div>
  );
}
