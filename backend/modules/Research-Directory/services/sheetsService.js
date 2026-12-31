const { parseCsv } = require('../utils/csvParser');
const {
  getAffiliationGroupIndex,
  normalizeDataset,
  resolveAffiliationFilterValue,
  toComparisonKey,
} = require('../utils/normalize');

const DEFAULT_2026_CSV_URL =
  'https://docs.google.com/spreadsheets/d/1AKlEoND5acHE8OmNtEhei78ZeAAwkUPYbUVp1ez63QU/gviz/tq?tqx=out:csv&sheet=2026%20Data';
const DEFAULT_2025_CSV_URL =
  'https://docs.google.com/spreadsheets/d/1AKlEoND5acHE8OmNtEhei78ZeAAwkUPYbUVp1ez63QU/gviz/tq?tqx=out:csv&sheet=2025%20Data';

const CACHE_TTL_MS = Number.parseInt(
  process.env.RESEARCH_DIRECTORY_CACHE_TTL_MS || process.env.CACHE_TTL_MS || '45000',
  10
);

const GOOGLE_SHEET_2026_CSV_URL = (
  process.env.GOOGLE_SHEET_2026_CSV_URL || DEFAULT_2026_CSV_URL
).trim();

const GOOGLE_SHEET_2025_CSV_URL = (
  process.env.GOOGLE_SHEET_2025_CSV_URL || DEFAULT_2025_CSV_URL
).trim();

let cacheEntry = null;
let pendingLoad = null;

function resolveSheetCsvUrl(rawUrl, defaultTabName) {
  if (!rawUrl) return rawUrl;
  if (/\/gviz\/tq|output=csv|export\?format=csv/i.test(rawUrl)) {
    return rawUrl;
  }
  const sheetMatch = rawUrl.match(
    /^https?:\/\/docs\.google\.com\/spreadsheets\/d\/([^/]+)/i
  );
  if (sheetMatch) {
    return `https://docs.google.com/spreadsheets/d/${encodeURIComponent(
      sheetMatch[1]
    )}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(defaultTabName)}`;
  }
  return rawUrl;
}

async function fetchLiveCsvTab(url, cohortLabel, tabName) {
  const targetUrl = resolveSheetCsvUrl(url, tabName);
  const response = await fetch(targetUrl, {
    headers: { Accept: 'text/csv,text/plain,*/*' },
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    throw new Error(
      `Google Sheet tab "${cohortLabel}" responded with HTTP ${response.status}`
    );
  }

  const contentType = (response.headers.get('content-type') || '').toLowerCase();
  if (contentType.includes('text/html') || contentType.includes('application/json')) {
    throw new Error(
      `Google Sheet tab "${cohortLabel}" returned ${contentType} instead of CSV (verify sheet sharing settings).`
    );
  }

  const csvText = await response.text();
  if (/^\s*(?:<!doctype\s+html|<html|<script|\{)/i.test(csvText)) {
    throw new Error(
      `Google Sheet tab "${cohortLabel}" returned HTML/non-CSV content instead of CSV.`
    );
  }

  const records = parseCsv(csvText);
  if (records.length === 0) {
    throw new Error(`Google Sheet tab "${cohortLabel}" returned 0 records.`);
  }

  const headers = Object.keys(records[0]).map((k) => k.trim().toLowerCase());
  if (!headers.includes('research title') && !headers.includes('title')) {
    throw new Error(
      `Google Sheet tab "${cohortLabel}" is missing the expected "Research Title" column.`
    );
  }

  return records.map((row) => ({
    ...row,
    cohort: cohortLabel,
  }));
}

async function fetchAndNormalize() {
  const [rows2026, rows2025] = await Promise.all([
    fetchLiveCsvTab(GOOGLE_SHEET_2026_CSV_URL, '2026', '2026 Data'),
    fetchLiveCsvTab(GOOGLE_SHEET_2025_CSV_URL, '2025', '2025 Data'),
  ]);

  const combinedRows = [...rows2026, ...rows2025];
  const normalized = normalizeDataset(combinedRows);
  const now = Date.now();

  return {
    ...normalized,
    sourceInfo: {
      mode: 'google-sheets-csv',
      tabs: ['2026 Data', '2025 Data'],
      countsByCohort: {
        2026: normalized.records.filter((r) => r.cohort === '2026').length,
        2025: normalized.records.filter((r) => r.cohort === '2025').length,
      },
      lastSyncedAt: new Date(now).toISOString(),
      cacheTtlMs: CACHE_TTL_MS,
    },
    expiresAt: now + CACHE_TTL_MS,
  };
}

async function getProposalsDataset({ forceRefresh = false } = {}) {
  const now = Date.now();
  if (!forceRefresh && cacheEntry && cacheEntry.expiresAt > now) {
    return cacheEntry;
  }

  if (!pendingLoad) {
    pendingLoad = fetchAndNormalize()
      .then((dataset) => {
        cacheEntry = dataset;
        return dataset;
      })
      .finally(() => {
        pendingLoad = null;
      });
  }

  return pendingLoad;
}

function isUnfilteredParam(val) {
  if (val === undefined || val === null) return true;
  const trimmed = String(val).trim().toLowerCase();
  return trimmed === '' || trimmed === 'all';
}

function queryProposals(records, query = {}) {
  const cohortFilter = isUnfilteredParam(query.cohort)
    ? null
    : String(query.cohort).trim();
  const universityFilter = isUnfilteredParam(query.university)
    ? null
    : toComparisonKey(resolveAffiliationFilterValue(query.university));
  const domainFilter = isUnfilteredParam(query.domain)
    ? null
    : toComparisonKey(query.domain);
  const categoryFilter = isUnfilteredParam(query.category)
    ? null
    : toComparisonKey(query.category);
  const searchFilter = query.search ? String(query.search).trim().toLowerCase() : '';

  const filtered = records.filter((item) => {
    if (cohortFilter && item.cohort !== cohortFilter) {
      return false;
    }
    if (universityFilter && item.affiliationKey !== universityFilter) {
      return false;
    }
    if (domainFilter && toComparisonKey(item.domain) !== domainFilter) {
      return false;
    }
    if (categoryFilter && toComparisonKey(item.category) !== categoryFilter) {
      return false;
    }
    if (searchFilter && !item.title.toLowerCase().includes(searchFilter)) {
      return false;
    }
    return true;
  });

  const sort = String(query.sort || 'default').trim();
  const sorted = [...filtered];
  if (sort === 'title_asc') {
    sorted.sort((a, b) =>
      a.title.localeCompare(b.title, 'en', { sensitivity: 'base' })
    );
  } else if (sort === 'institution_asc') {
    sorted.sort((a, b) => {
      const groupDiff =
        getAffiliationGroupIndex(a.affiliation) -
        getAffiliationGroupIndex(b.affiliation);
      if (groupDiff !== 0) return groupDiff;
      const nameDiff = a.affiliation.localeCompare(b.affiliation, 'en', {
        sensitivity: 'base',
      });
      return nameDiff !== 0 ? nameDiff : a.id - b.id;
    });
  }

  const uniqueDomains = new Set();
  const uniqueInstitutions = new Set();

  for (const item of sorted) {
    if (item.domain) {
      uniqueDomains.add(item.domain);
    }
    if (item.affiliation && item.affiliation !== 'Not Specified') {
      uniqueInstitutions.add(item.affiliation);
    }
  }

  const totalCount = sorted.length;

  const rawLimit = String(query.limit ?? '24').trim().toLowerCase();
  const returnAll = rawLimit === 'all';
  const limit = returnAll
    ? Math.max(totalCount, 1)
    : Math.min(Math.max(Number.parseInt(rawLimit, 10) || 24, 1), 200);

  const totalPages = totalCount === 0 ? 1 : Math.ceil(totalCount / limit);
  const requestedPage = Number.parseInt(String(query.page ?? '1'), 10) || 1;
  const page = returnAll ? 1 : Math.min(Math.max(requestedPage, 1), totalPages);
  const startIndex = (page - 1) * limit;
  const pageData = returnAll ? sorted : sorted.slice(startIndex, startIndex + limit);

  return {
    data: pageData,
    totalCount,
    summary: {
      totalCount,
      domainCount: uniqueDomains.size,
      institutionCount: uniqueInstitutions.size,
    },
    pagination: {
      page,
      limit,
      totalItems: totalCount,
      totalPages,
      hasMore: page < totalPages,
    },
  };
}

module.exports = {
  getProposalsDataset,
  queryProposals,
};

