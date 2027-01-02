const lkrFormatter = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

const compactLkrFormatter = new Intl.NumberFormat('en-US', {
  notation: 'compact',
  maximumFractionDigits: 2,
});

export function formatLkr(amount) {
  if (amount === null || amount === undefined || !Number.isFinite(amount)) {
    return 'Not Specified';
  }
  return `LKR ${lkrFormatter.format(amount)}`;
}

export function formatCompactLkr(amount) {
  if (amount === null || amount === undefined || !Number.isFinite(amount)) {
    return 'LKR 0';
  }
  return `LKR ${compactLkrFormatter.format(amount)}`;
}

export function formatSourceMode(mode) {
  switch (mode) {
    case 'google-sheets-api':
      return 'Live Google Sheets API';
    case 'google-sheets-csv':
      return 'Live Google Sheet CSV';
    case 'local-seed-csv':
    default:
      return 'Local Seed Dataset';
  }
}

export function formatSyncTimestamp(isoString) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

const DOMAIN_BADGE_STYLES = {
  'Information Technology & Computer Science':
    'bg-indigo-50 text-indigo-700 ring-indigo-600/15',
  'Medical & Healthcare Sciences':
    'bg-rose-50 text-rose-700 ring-rose-600/15',
  'Engineering & Technology':
    'bg-sky-50 text-sky-700 ring-sky-600/15',
  'Agriculture & Agritech':
    'bg-emerald-50 text-emerald-700 ring-emerald-600/15',
  'Environmental Science & Sustainability':
    'bg-teal-50 text-teal-700 ring-teal-600/15',
  'Biotechnology & Life Sciences':
    'bg-violet-50 text-violet-700 ring-violet-600/15',
  'Business, Management & Economics':
    'bg-amber-50 text-amber-800 ring-amber-600/20',
  'Social Sciences & Humanities':
    'bg-fuchsia-50 text-fuchsia-700 ring-fuchsia-600/15',
  'Ayurveda & Traditional Medicine':
    'bg-lime-50 text-lime-800 ring-lime-600/20',
  'Food Science & Technology':
    'bg-orange-50 text-orange-700 ring-orange-600/15',
  'Natural & Physical Sciences':
    'bg-cyan-50 text-cyan-700 ring-cyan-600/15',
  'Transport & Automotive Technology':
    'bg-blue-50 text-blue-700 ring-blue-600/15',
  'Construction & Built Environment':
    'bg-stone-100 text-stone-700 ring-stone-600/15',
};

export function getDomainBadgeClass(domain) {
  return (
    DOMAIN_BADGE_STYLES[domain] ||
    'bg-slate-100 text-slate-700 ring-slate-600/15'
  );
}

const CATEGORY_PILL_STYLES = {
  'Undergraduate Student': 'bg-blue-50 text-blue-700 border-blue-200',
  'Lecturer / Academic': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'Postgraduate Student': 'bg-purple-50 text-purple-700 border-purple-200',
  'Independent Researcher': 'bg-amber-50 text-amber-800 border-amber-200',
  Startup: 'bg-rose-50 text-rose-700 border-rose-200',
};

export function getCategoryPillClass(category) {
  return (
    CATEGORY_PILL_STYLES[category] ||
    'bg-slate-50 text-slate-700 border-slate-200'
  );
}
