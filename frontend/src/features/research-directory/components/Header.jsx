import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, RefreshCw } from 'lucide-react';
import './Header.css';

export default function Header({ summary, isLoading, onRefresh }) {
  const metrics = [
    {
      label: 'Total Research Found',
      value: isLoading ? '—' : (summary?.totalCount ?? 0).toLocaleString(),
    },
    {
      label: 'Domains',
      value: isLoading ? '—' : (summary?.domainCount ?? 0).toLocaleString(),
    },
  ];

  return (
    <header className="research-directory-header">
      <div className="research-directory-banner">
        <h1 className="research-directory-banner__title">
          Research Directory
        </h1>
        <p className="research-directory-banner__subtitle">
          Explore research proposals and projects across universities, domains,
          and cohorts within the TRACE community.
        </p>
      </div>

      <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/projects/research-plus#research-directory"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-trace-iris-hover hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Research Plus</span>
          </Link>

          {onRefresh && (
            <button
              type="button"
              onClick={onRefresh}
              disabled={isLoading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-semibold text-[#475569] shadow-sm transition hover:border-[#4F35E3]/40 hover:text-[#4F35E3] disabled:opacity-60"
              title="Sync latest changes from Google Sheet"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>Sync Sheet</span>
            </button>
          )}
        </div>

        <div
          aria-label="Directory summary metrics"
          className="grid w-full grid-cols-2 gap-3 sm:w-auto sm:gap-4"
        >
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="min-w-0 rounded-xl border border-[#EBEFF5] bg-white px-4 py-2.5 shadow-sm sm:min-w-[160px] sm:px-5 sm:py-3"
            >
              <p className="tabular-nums font-display text-xl font-extrabold text-[#4F35E3] sm:text-2xl">
                {metric.value}
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#64748B]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
