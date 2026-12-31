const ALLOWED_YOUTUBE_HOSTS = new Set([
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
  'youtu.be',
  'www.youtube-nocookie.com',
]);

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

/**
 * Strictly extracts a validated 11-character YouTube video ID from an official YouTube URL.
 * Rejects non-HTTP(S) schemes and non-YouTube domains to prevent XSS / arbitrary iframe embeds.
 */
export function extractYouTubeId(rawUrl) {
  if (typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.length > 500) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    const host = parsed.hostname.toLowerCase();
    if (!ALLOWED_YOUTUBE_HOSTS.has(host)) return null;

    let id = null;
    if (host === 'youtu.be') {
      id = parsed.pathname.split('/').filter(Boolean)[0] || null;
    } else if (parsed.searchParams.has('v')) {
      id = parsed.searchParams.get('v');
    } else {
      const segments = parsed.pathname.split('/').filter(Boolean);
      const markerIdx = segments.findIndex((seg) =>
        ['embed', 'shorts', 'live', 'v'].includes(seg.toLowerCase())
      );
      if (markerIdx !== -1 && segments[markerIdx + 1]) {
        id = segments[markerIdx + 1];
      }
    }

    return id && YOUTUBE_ID_REGEX.test(id) ? id : null;
  } catch {
    return null;
  }
}

export function isValidYouTubeUrl(rawUrl) {
  return Boolean(extractYouTubeId(rawUrl));
}

export function getYouTubeEmbedUrl(rawUrl, { autoplay = false } = {}) {
  const id = extractYouTubeId(rawUrl);
  if (!id) return null;
  const params = new URLSearchParams({ rel: '0' });
  if (autoplay) params.set('autoplay', '1');
  return `https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`;
}

export function getYouTubeThumbnailUrl(rawUrl) {
  const id = extractYouTubeId(rawUrl);
  if (!id) return null;
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

/**
 * Merges legacy `videoUrl` and `videoUrls` into a clean, deduplicated array of YouTube URLs.
 */
export function normalizeEventVideos(event) {
  if (!event) return [];
  const raw = [];
  if (Array.isArray(event.videoUrls)) {
    raw.push(...event.videoUrls);
  }
  if (typeof event.videoUrl === 'string' && event.videoUrl.trim()) {
    raw.push(event.videoUrl);
  }

  const seenKeys = new Set();
  const result = [];
  for (const item of raw) {
    if (typeof item !== 'string') continue;
    const trimmed = item.trim();
    if (!trimmed) continue;
    const key = extractYouTubeId(trimmed) || trimmed;
    if (seenKeys.has(key)) continue;
    seenKeys.add(key);
    result.push(trimmed);
  }
  return result;
}
