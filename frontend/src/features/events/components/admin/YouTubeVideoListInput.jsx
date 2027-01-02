import React from 'react';
import { getYouTubeThumbnailUrl, isValidYouTubeUrl } from '../../utils/youtubeUtils';

/**
 * Reusable Admin Dashboard input for managing unlimited YouTube video links.
 * Follows accessible form patterns: visible labels, inline validation, 44px touch targets, and live thumbnail previews.
 */
export default function YouTubeVideoListInput({
  videoUrls = [],
  onChange,
  idPrefix = 'yt-video',
}) {
  const items = Array.isArray(videoUrls) && videoUrls.length > 0 ? videoUrls : [''];

  const handleUpdate = (index, value) => {
    const next = [...items];
    next[index] = value;
    onChange(next);
  };

  const handleAdd = () => {
    onChange([...items, '']);
  };

  const handleRemove = (index) => {
    if (items.length <= 1) {
      onChange(['']);
      return;
    }
    onChange(items.filter((_, i) => i !== index));
  };

  const validCount = items.filter((u) => isValidYouTubeUrl(u)).length;

  return (
    <div
      className="yt-video-list-manager"
      style={{
        marginTop: '0.85rem',
        padding: '0.9rem 1rem',
        background: '#ffffff',
        border: '1px solid #e2e8f0',
        borderRadius: '10px',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          flexWrap: 'wrap',
          marginBottom: '0.65rem',
        }}
      >
        <label
          htmlFor={`${idPrefix}-0`}
          style={{
            fontSize: '0.85rem',
            fontWeight: 700,
            color: '#0f172a',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            margin: 0,
          }}
        >
          <i className="fa-brands fa-youtube" style={{ color: '#ef4444', fontSize: '1rem' }} aria-hidden="true"></i>
          <span>YouTube Video Links</span>
          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              color: '#475569',
              background: '#f1f5f9',
              padding: '2px 8px',
              borderRadius: '999px',
            }}
          >
            {validCount} {validCount === 1 ? 'video' : 'videos'}
          </span>
        </label>

        <button
          type="button"
          onClick={handleAdd}
          aria-label="Add another YouTube video link"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            minHeight: '36px',
            padding: '0.35rem 0.85rem',
            fontSize: '0.8rem',
            fontWeight: 700,
            color: '#ffffff',
            background: '#ef4444',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            transition: 'background 0.15s ease',
          }}
        >
          <i className="fa-solid fa-plus" aria-hidden="true"></i>
          <span>Add Video</span>
        </button>
      </div>

      <p style={{ fontSize: '0.78rem', color: '#64748b', margin: '0 0 0.75rem 0', lineHeight: 1.4 }}>
        Paste any YouTube watch, share (`youtu.be`), or Shorts link. Click <strong>Add Video</strong> to attach as many recordings as needed.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        {items.map((url, idx) => {
          const trimmed = (url || '').trim();
          const hasValue = trimmed.length > 0;
          const valid = hasValue && isValidYouTubeUrl(trimmed);
          const invalid = hasValue && !valid;
          const thumbUrl = valid ? getYouTubeThumbnailUrl(trimmed) : null;

          return (
            <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {thumbUrl ? (
                  <img
                    src={thumbUrl}
                    alt={`YouTube video ${idx + 1} preview`}
                    width={64}
                    height={36}
                    loading="lazy"
                    decoding="async"
                    style={{
                      width: '64px',
                      height: '36px',
                      objectFit: 'cover',
                      borderRadius: '6px',
                      border: '1px solid #cbd5e1',
                      flexShrink: 0,
                    }}
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      background: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      color: '#64748b',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    #{idx + 1}
                  </div>
                )}

                <input
                  id={`${idPrefix}-${idx}`}
                  type="url"
                  value={url}
                  onChange={(e) => handleUpdate(idx, e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=..."
                  aria-label={`YouTube video link ${idx + 1}`}
                  aria-invalid={invalid ? 'true' : 'false'}
                  style={{
                    flex: 1,
                    minHeight: '40px',
                    fontSize: '0.85rem',
                    borderColor: invalid ? '#ef4444' : valid ? '#10b981' : undefined,
                  }}
                />

                <button
                  type="button"
                  onClick={() => handleRemove(idx)}
                  aria-label={`Remove YouTube video ${idx + 1}`}
                  title={items.length > 1 ? 'Remove video link' : 'Clear video link'}
                  style={{
                    minWidth: '40px',
                    minHeight: '40px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '8px',
                    border: '1px solid #fecaca',
                    background: '#fef2f2',
                    color: '#dc2626',
                    cursor: 'pointer',
                    flexShrink: 0,
                  }}
                >
                  <i className="fa-solid fa-trash-can" aria-hidden="true"></i>
                </button>
              </div>

              {invalid && (
                <span role="alert" style={{ fontSize: '0.75rem', color: '#dc2626', paddingLeft: '44px' }}>
                  Please enter a valid YouTube link (e.g. https://www.youtube.com/watch?v=... or https://youtu.be/...).
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
