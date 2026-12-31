import React, { useState } from 'react';
import { getYouTubeEmbedUrl, getYouTubeThumbnailUrl } from '../utils/youtubeUtils';

/**
 * Responsive, accessible YouTube Video Showcase for Event Details & Past Event Details pages.
 * - First video renders as a full-width featured hero player ("Featured Session").
 * - Additional videos render below in a compact responsive grid ("More Event Recordings").
 * - Lazy-loads thumbnails (zero CLS with 16:9 aspect-ratio) and only mounts iframes on play click.
 * - Uses privacy-enhanced youtube-nocookie.com embeds validated by strict 11-char video ID extraction.
 */
export default function EventVideoGrid({
  videos = [],
  eventTitle = 'Event',
  fallbackThumbnail = '',
  showToast,
}) {
  const [playingIndexes, setPlayingIndexes] = useState({});

  const validVideos = (Array.isArray(videos) ? videos : [])
    .map((url) => ({
      url,
      embedUrl: getYouTubeEmbedUrl(url, { autoplay: true }),
      thumbnailUrl: getYouTubeThumbnailUrl(url),
    }))
    .filter((v) => Boolean(v.embedUrl));

  if (validVideos.length === 0) return null;

  const [featuredVideo, ...secondaryVideos] = validVideos;

  const handlePlay = (idx, label) => {
    setPlayingIndexes((prev) => ({ ...prev, [idx]: true }));
    if (showToast) {
      showToast(`Playing ${label}...`, 'info');
    }
  };

  const renderVideoCard = (video, idx, isFeatured) => {
    const isPlaying = Boolean(playingIndexes[idx]);
    const thumbSrc = video.thumbnailUrl || fallbackThumbnail;
    const badgeLabel = isFeatured ? 'Featured Session' : 'Session Highlight';
    const actionLabel = isFeatured ? 'Watch Full Recording' : 'Play Session';

    return (
      <div
        key={`${video.url}-${idx}`}
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: '16 / 9',
          borderRadius: isFeatured ? '16px' : '12px',
          overflow: 'hidden',
          background: '#0f172a',
          border: '1px solid rgba(15, 23, 42, 0.08)',
          boxShadow: isFeatured
            ? '0 12px 32px rgba(15, 23, 42, 0.12)'
            : '0 6px 18px rgba(15, 23, 42, 0.07)',
        }}
      >
        {isPlaying ? (
          <iframe
            src={video.embedUrl}
            title={`${eventTitle} - ${badgeLabel}`}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              border: 'none',
            }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => handlePlay(idx, badgeLabel)}
            aria-label={`${actionLabel} for ${eventTitle}`}
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              padding: 0,
              border: 'none',
              background: '#0f172a',
              cursor: 'pointer',
              display: 'block',
              textAlign: 'left',
            }}
          >
            {thumbSrc && (
              <img
                src={thumbSrc}
                alt={`${eventTitle} ${badgeLabel.toLowerCase()} thumbnail`}
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  if (fallbackThumbnail && e.currentTarget.src !== fallbackThumbnail) {
                    e.currentTarget.src = fallbackThumbnail;
                  }
                }}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  filter: 'brightness(0.84)',
                  transition: 'transform 0.25s ease, filter 0.25s ease',
                }}
              />
            )}

            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(15, 23, 42, 0.14) 0%, rgba(15, 23, 42, 0.64) 100%)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: isFeatured ? '0.75rem' : '0.45rem',
                padding: isFeatured ? '1.25rem' : '0.75rem',
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  top: isFeatured ? '14px' : '10px',
                  left: isFeatured ? '14px' : '10px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: isFeatured ? '0.74rem' : '0.68rem',
                  fontWeight: 700,
                  letterSpacing: '0.03em',
                  textTransform: 'uppercase',
                  color: '#ffffff',
                  background: isFeatured ? 'rgba(93, 77, 246, 0.9)' : 'rgba(15, 23, 42, 0.78)',
                  backdropFilter: 'blur(6px)',
                  padding: isFeatured ? '5px 12px' : '3px 9px',
                  borderRadius: '999px',
                }}
              >
                <i
                  className={isFeatured ? 'fa-solid fa-star' : 'fa-solid fa-clapperboard'}
                  style={{ fontSize: '0.65rem' }}
                  aria-hidden="true"
                ></i>
                {badgeLabel}
              </span>

              <span
                aria-hidden="true"
                style={{
                  width: isFeatured ? '68px' : '46px',
                  height: isFeatured ? '68px' : '46px',
                  borderRadius: '50%',
                  background: 'rgba(239, 68, 68, 0.95)',
                  color: '#ffffff',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: isFeatured ? '1.4rem' : '0.95rem',
                  boxShadow: '0 8px 24px rgba(239, 68, 68, 0.45)',
                  paddingLeft: '3px',
                }}
              >
                <i className="fa-solid fa-play"></i>
              </span>

              <span
                style={{
                  color: '#ffffff',
                  fontSize: isFeatured ? '0.95rem' : '0.78rem',
                  fontWeight: 700,
                  textShadow: '0 1px 4px rgba(0,0,0,0.6)',
                }}
              >
                {actionLabel}
              </span>
            </div>
          </button>
        )}
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem', marginTop: '0.85rem' }}>
      {/* Main Featured Video */}
      {renderVideoCard(featuredVideo, 0, true)}

      {/* Remaining Secondary Videos in Compact Grid */}
      {secondaryVideos.length > 0 && (
        <div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '0.65rem',
            }}
          >
            <span
              style={{
                fontSize: '0.82rem',
                fontWeight: 700,
                color: 'var(--trace-slate-600, #475569)',
                letterSpacing: '0.02em',
                textTransform: 'uppercase',
              }}
            >
              More Event Recordings
            </span>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
              gap: '0.9rem',
            }}
          >
            {secondaryVideos.map((video, sIdx) => renderVideoCard(video, sIdx + 1, false))}
          </div>
        </div>
      )}
    </div>
  );
}
