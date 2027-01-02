const PLACEHOLDER_PATTERN =
  /^(?:-|–|—|\.|na|n\/a|none|null|tbd|not\s*specified|not\s*applicable)$/i;
const EMPTY_SUMMARY_PATTERN = /^\[empty\s*\/?\s*no summary provided\]$/i;

const KNOWN_ACRONYMS = new Set([
  'SLIIT',
  'ICBT',
  'NSBM',
  'NIBM',
  'IIT',
  'KDU',
  'SLTC',
  'BMS',
  'BCI',
  'KIU',
  'IIHE',
  'CINEC',
  'ICST',
  'UNIVOTECH',
  'UNIVOTEC',
  'KONGRA',
  'SILLARAPOINT',
  'PRISMATECH',
  'AGC',
  'UK',
  'PVT',
  'LTD',
  'SKM',
  'SLT',
  'AI',
  'UCSC',
]);

const LOWERCASE_CONNECTORS = new Set([
  'of',
  'and',
  'for',
  'in',
  'on',
  'at',
  'the',
  'to',
  'with',
  'by',
]);

const AFFILIATION_GROUPS = [
  {
    label: 'State Universities',
    options: [
      'University of Moratuwa',
      'University of Sri Jayewardenepura',
      'University of Kelaniya',
      'Open University of Sri Lanka',
      'Uva Wellassa University',
      'University of Sabaragamuwa',
      'South Eastern University of Sri Lanka',
      'University of Vavuniya',
      'Rajarata University of Sri Lanka',
      'University of Peradeniya',
      'Gampaha Wickramarachchi University of Indigenous Medicine',
      'Wayamba University of Sri Lanka',
      'University of Jaffna',
      'University of Colombo',
      'University of Ruhuna',
      'Eastern University, Sri Lanka',
      'University of the Visual and Performing Arts',
    ],
  },
  {
    label: 'Non-State Universities & Institutes',
    options: [
      'Curtin University Colombo',
      'CINEC Campus',
      'NSBM Green University',
      'ICST University',
      'National Institute of Business Management (NIBM)',
      'Sri Lanka Technological Campus (SLTC)',
      'Sri Lanka Institute of Information Technology (SLIIT)',
      'Horizon Campus',
      'Informatics Institute of Technology (IIT)',
      'KDU',
      'ICBT',
      'UNIVOTEC',
    ],
  },
  {
    label: 'Other',
    options: ['Other'],
  },
];

const AFFILIATION_ALIAS_MAP = new Map([
  // State Universities
  ['university of moratuwa', 'University of Moratuwa'],
  ['university of sri jayewardenepura', 'University of Sri Jayewardenepura'],
  ['university of kelaniya', 'University of Kelaniya'],
  ['open university of sri lanka', 'Open University of Sri Lanka'],
  ['the open university of sri lanka', 'Open University of Sri Lanka'],
  ['uva wellassa university', 'Uva Wellassa University'],
  ['university of uva wellassa', 'Uva Wellassa University'],
  ['university of sabaragamuwa', 'University of Sabaragamuwa'],
  ['sabaragamuwa university of sri lanka', 'University of Sabaragamuwa'],
  ['south eastern university of sri lanka', 'South Eastern University of Sri Lanka'],
  ['university of vavuniya', 'University of Vavuniya'],
  ['rajarata university of sri lanka', 'Rajarata University of Sri Lanka'],
  ['university of peradeniya', 'University of Peradeniya'],
  [
    'gampaha wickramarachchi university of indigenous medicine',
    'Gampaha Wickramarachchi University of Indigenous Medicine',
  ],
  ['wayamba university of sri lanka', 'Wayamba University of Sri Lanka'],
  ['wayamba', 'Wayamba University of Sri Lanka'],
  ['university of jaffna', 'University of Jaffna'],
  ['jaffna', 'University of Jaffna'],
  ['university of colombo', 'University of Colombo'],
  ['colombo', 'University of Colombo'],
  ['university of ruhuna', 'University of Ruhuna'],
  ['ruhuna', 'University of Ruhuna'],
  ['eastern university, sri lanka', 'Eastern University, Sri Lanka'],
  [
    'university of the visual and performing arts',
    'University of the Visual and Performing Arts',
  ],

  // Non-State Universities & Institutes
  ['curtin university colombo', 'Curtin University Colombo'],
  ['curtin university', 'Curtin University Colombo'],
  ['cinec campus', 'CINEC Campus'],
  ['cinec', 'CINEC Campus'],
  ['nsbm green university', 'NSBM Green University'],
  ['nsbm', 'NSBM Green University'],
  ['icst university', 'ICST University'],
  ['icst', 'ICST University'],
  [
    'national institute of business management (nibm)',
    'National Institute of Business Management (NIBM)',
  ],
  ['nibm', 'National Institute of Business Management (NIBM)'],
  [
    'sri lanka technological campus (sltc)',
    'Sri Lanka Technological Campus (SLTC)',
  ],
  ['sltc', 'Sri Lanka Technological Campus (SLTC)'],
  [
    'sri lanka institute of information technology (sliit)',
    'Sri Lanka Institute of Information Technology (SLIIT)',
  ],
  ['sliit', 'Sri Lanka Institute of Information Technology (SLIIT)'],
  ['horizon campus', 'Horizon Campus'],
  ['horizone campus', 'Horizon Campus'],
  [
    'informatics institute of technology (iit)',
    'Informatics Institute of Technology (IIT)',
  ],
  ['iit', 'Informatics Institute of Technology (IIT)'],
  ['kdu', 'KDU'],
  ['general sir john kotelawala defence university', 'KDU'],
  ['general sir john kotelawala defence university (kdu)', 'KDU'],
  ['icbt', 'ICBT'],
  ['icbt campus', 'ICBT'],
  ['univotec', 'UNIVOTEC'],
  ['univotech', 'UNIVOTEC'],
  ['university of vocational technology', 'UNIVOTEC'],
]);

const GROUP_INDEX_BY_CANONICAL = new Map();
AFFILIATION_GROUPS.forEach((group, idx) => {
  group.options.forEach((opt) => {
    GROUP_INDEX_BY_CANONICAL.set(opt.toLowerCase(), idx);
  });
});

function cleanText(value) {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/[\u00A0\u200B-\u200D\uFEFF]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function smartTitleCaseWord(word, isFirstOrLast) {
  const upper = word.toUpperCase();
  if (KNOWN_ACRONYMS.has(upper)) {
    return upper;
  }
  const lower = word.toLowerCase();
  if (!isFirstOrLast && LOWERCASE_CONNECTORS.has(lower)) {
    return lower;
  }
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

function smartTitleCasePhrase(text) {
  const tokens = text.split(' ');
  return tokens
    .map((token, idx) => {
      const parenMatch = token.match(/^(\()([^)]+)(\)[,.;]?)$/);
      if (parenMatch) {
        const inner = parenMatch[2].trim();
        const innerFormatted = KNOWN_ACRONYMS.has(inner.toUpperCase())
          ? inner.toUpperCase()
          : inner;
        return `${parenMatch[1]}${innerFormatted}${parenMatch[3]}`;
      }
      return smartTitleCaseWord(token, idx === 0 || idx === tokens.length - 1);
    })
    .join(' ');
}

function toComparisonKey(value) {
  return cleanText(value)
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanAffiliation(rawAffiliation) {
  let value = cleanText(rawAffiliation);
  if (!value || PLACEHOLDER_PATTERN.test(value)) {
    return 'Not Specified';
  }

  value = value
    .replace(/\(\s+/g, '(')
    .replace(/\s+\)/g, ')')
    .replace(/\s+,/g, ',')
    .replace(/,\s*,+/g, ',')
    .replace(/[,;\s]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (!value || PLACEHOLDER_PATTERN.test(value)) {
    return 'Not Specified';
  }

  if (/^ind[ei]pend[ae]nt\s+researcher$/i.test(value)) {
    return 'Independent Researcher';
  }
  if (/^start\s*ups?$/i.test(value)) {
    return 'Startup';
  }

  value = value.replace(
    /\bInd[ei]pend[ae]nt\s+Researcher\b/gi,
    'Independent Researcher'
  );

  const canonicalMatch = AFFILIATION_ALIAS_MAP.get(toComparisonKey(value));
  if (canonicalMatch) {
    return canonicalMatch;
  }

  const hasLetters = /[a-zA-Z]/.test(value);
  const isAllUpper = hasLetters && value === value.toUpperCase();
  const wordCount = value.split(/\s+/).length;
  if (isAllUpper && wordCount >= 2) {
    value = smartTitleCasePhrase(value);
  }

  return value;
}

function resolveAffiliationFilterValue(affiliation) {
  const cleaned = cleanAffiliation(affiliation);
  if (cleaned === 'Not Specified') {
    return 'Other';
  }
  const matched = AFFILIATION_ALIAS_MAP.get(toComparisonKey(cleaned));
  return matched || 'Other';
}

function getAffiliationGroupIndex(affiliation) {
  const filterValue = resolveAffiliationFilterValue(affiliation);
  const idx = GROUP_INDEX_BY_CANONICAL.get(filterValue.toLowerCase());
  return idx !== undefined ? idx : AFFILIATION_GROUPS.length - 1;
}

function scoreCasingQuality(str) {
  let score = 0;
  const words = str.split(/\s+/);
  const capitalizedWords = words.filter((w) => /^[A-Z]/.test(w)).length;
  score += capitalizedWords * 2;

  if (str !== str.toLowerCase() && !(words.length > 1 && str === str.toUpperCase())) {
    score += 10;
  }
  return score;
}

function getField(rawRow, candidates) {
  const keys = Object.keys(rawRow);
  for (const candidate of candidates) {
    if (candidate in rawRow) return rawRow[candidate];
    const match = keys.find(
      (k) => k.trim().toLowerCase() === candidate.toLowerCase()
    );
    if (match) return rawRow[match];
  }
  return '';
}

function pickCanonicalMap(values) {
  const groups = new Map();

  for (const val of values) {
    if (!val || val === 'Not Specified') continue;
    const key = toComparisonKey(val);
    if (!groups.has(key)) {
      groups.set(key, new Map());
    }
    const counts = groups.get(key);
    counts.set(val, (counts.get(val) || 0) + 1);
  }

  const canonicalByKey = new Map();
  for (const [key, counts] of groups.entries()) {
    let best = null;
    let bestScore = -Infinity;
    for (const [candidate, count] of counts.entries()) {
      const score = scoreCasingQuality(candidate) * 100 + count;
      if (score > bestScore) {
        bestScore = score;
        best = candidate;
      }
    }
    canonicalByKey.set(key, best);
  }

  return canonicalByKey;
}

function normalizeDataset(rawRows) {
  const prelim = [];

  for (let i = 0; i < rawRows.length; i += 1) {
    const raw = rawRows[i];
    if (!raw || typeof raw !== 'object') continue;

    const rawCategory = cleanText(getField(raw, ['Category']));
    const rawDomain = cleanText(getField(raw, ['Domain']));
    const rawAffiliation = getField(raw, [
      'Affiliation / Organization Name',
      'Standardized Affiliation',
      'Affiliation',
      'Organization Name',
      'University',
    ]);
    const rawTitle = cleanText(getField(raw, ['Research Title', 'Title']));
    const rawSummary = cleanText(getField(raw, ['40-Word Summary', 'Summary']));
    const cohort = cleanText(raw.cohort) || '2026';

    if (!rawTitle || PLACEHOLDER_PATTERN.test(rawTitle)) {
      continue;
    }

    const category =
      !rawCategory || PLACEHOLDER_PATTERN.test(rawCategory)
        ? 'Not Specified'
        : rawCategory;
    const domain =
      !rawDomain || PLACEHOLDER_PATTERN.test(rawDomain) ? 'Other' : rawDomain;
    const affiliation = cleanAffiliation(rawAffiliation);
    const affiliationFilterValue = resolveAffiliationFilterValue(affiliation);
    const title = rawTitle;
    const summary =
      !rawSummary ||
      PLACEHOLDER_PATTERN.test(rawSummary) ||
      EMPTY_SUMMARY_PATTERN.test(rawSummary)
        ? ''
        : rawSummary;

    prelim.push({
      id: prelim.length + 1,
      cohort,
      category,
      domain,
      affiliation,
      affiliationFilterValue,
      affiliationDisplayKey: toComparisonKey(affiliation),
      title,
      summary,
    });
  }

  const canonicalAffiliations = pickCanonicalMap(prelim.map((r) => r.affiliation));
  const canonicalDomains = pickCanonicalMap(prelim.map((r) => r.domain));
  const canonicalCategories = pickCanonicalMap(prelim.map((r) => r.category));

  const records = prelim.map((item) => {
    const affiliation =
      item.affiliation === 'Not Specified'
        ? 'Not Specified'
        : canonicalAffiliations.get(item.affiliationDisplayKey) || item.affiliation;
    const affiliationFilterValue = resolveAffiliationFilterValue(affiliation);
    const domain =
      canonicalDomains.get(toComparisonKey(item.domain)) || item.domain;
    const category =
      item.category === 'Not Specified'
        ? 'Not Specified'
        : canonicalCategories.get(toComparisonKey(item.category)) || item.category;

    return {
      id: item.id,
      cohort: item.cohort,
      category,
      domain,
      affiliation,
      affiliationFilterValue,
      affiliationKey: toComparisonKey(affiliationFilterValue),
      title: item.title,
      summary: item.summary,
    };
  });

  const universities = AFFILIATION_GROUPS.flatMap((g) => g.options);
  const universityGroups = AFFILIATION_GROUPS.map((g) => ({
    label: g.label,
    options: [...g.options],
  }));

  const domains = Array.from(
    new Set(records.map((r) => r.domain).filter(Boolean))
  ).sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }));

  const categories = Array.from(
    new Set(
      records
        .map((r) => r.category)
        .filter((c) => c && c !== 'Not Specified')
    )
  ).sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }));

  const cohorts = Array.from(new Set(records.map((r) => r.cohort))).sort((a, b) =>
    b.localeCompare(a)
  );

  return {
    records,
    filtersMeta: {
      universities,
      universityGroups,
      domains,
      categories,
      cohorts,
      totalRecords: records.length,
    },
  };
}

module.exports = {
  AFFILIATION_GROUPS,
  cleanText,
  toComparisonKey,
  cleanAffiliation,
  resolveAffiliationFilterValue,
  getAffiliationGroupIndex,
  normalizeDataset,
};

