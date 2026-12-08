

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { invalidateApiCache } from '../../../../common/apiCache';

const BLOG_CATEGORIES = ['Visit', 'Events', 'Session', 'Technology'];
const normalizeBlogCategory = (cat) => {
  if (!cat || cat === 'News' || cat === 'Community') return 'Visit';
  if (cat === 'Innovation') return 'Session';
  return cat;
};
const EMPTY_PHOTOS = ['', '', '', ''];

const getTodayDate = () => {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const getCurrentTime = () => {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
};

const buildEmptyForm = () => ({
  title: '',
  category: 'Visit',
  publishedDate: getTodayDate(),
  publishedTime: getCurrentTime(),
  location: 'TRACE Expert City, Colombo 10',
  description: '',
  photos: [...EMPTY_PHOTOS],
  featured: false,
});

export default function AdminBlogTab({ token, showToast }) {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingSlot, setUploadingSlot] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [form, setForm] = useState(buildEmptyForm);

  const formRef = useRef(null);
  const batchFileInputRef = useRef(null);

  const getAuthToken = useCallback(
    () => localStorage.getItem('eventhub_token') || token || '',
    [token]
  );

  const notify = useCallback(
    (msg, type = 'success') => {
      if (showToast) {
        showToast(msg, type);
      }
    },
    [showToast]
  );

  const fetchBlogs = useCallback(async () => {
    setLoading(true);
    try {
      const authToken = getAuthToken();
      const res = await fetch('/api/blogs?includeDrafts=true', {
        headers: authToken ? { Authorization: `Bearer ${authToken}` } : {},
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setBlogs(Array.isArray(json.data) ? json.data : []);
      } else {
        notify(json.message || 'Failed to load blog posts', 'error');
      }
    } catch (err) {
      console.error('Error fetching admin blogs:', err);
      notify('Network error loading blog posts', 'error');
    } finally {
      setLoading(false);
    }
  }, [getAuthToken, notify]);

  useEffect(() => {
    fetchBlogs();
  }, [fetchBlogs]);

  const uploadSingleFile = async (file) => {
    const MAX_BYTES = 10 * 1024 * 1024;
    if (file.size > MAX_BYTES) {
      throw new Error(`${file.name} exceeds the 10MB image limit.`);
    }
    const fd = new FormData();
    fd.append('file', file);
    const authToken = getAuthToken();
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: authToken ? { Authorization: `Bearer ${authToken}` } : {},
      body: fd,
    });
    const json = await res.json();
    if (!res.ok || !json.success || !json.data?.url) {
      throw new Error(json.message || 'Image upload failed');
    }
    return json.data.url;
  };

  const handleSlotFileUpload = async (slotIndex, e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setUploadingSlot(slotIndex);
    try {
      const url = await uploadSingleFile(file);
      setForm((prev) => {
        const nextPhotos = [...prev.photos];
        nextPhotos[slotIndex] = url;
        return { ...prev, photos: nextPhotos };
      });
      notify(`Photo ${slotIndex + 1} uploaded!`, 'success');
    } catch (err) {
      notify(err.message || 'Failed to upload photo', 'error');
    } finally {
      setUploadingSlot(null);
    }
  };

  const handleBatchUpload = async (e) => {
    const files = Array.from(e.target.files || []).slice(0, 4);
    e.target.value = '';
    if (files.length === 0) return;

    setUploadingSlot('batch');
    try {
      const urls = [];
      for (const file of files) {
        const url = await uploadSingleFile(file);
        urls.push(url);
      }
      setForm((prev) => {
        const nextPhotos = [...prev.photos];
        let urlCursor = 0;
        for (let i = 0; i < 4 && urlCursor < urls.length; i += 1) {
          if (!nextPhotos[i]) {
            nextPhotos[i] = urls[urlCursor];
            urlCursor += 1;
          }
        }
        // Overwrite from start if slots were already filled
        while (urlCursor < urls.length) {
          nextPhotos[urlCursor] = urls[urlCursor];
          urlCursor += 1;
        }
        return { ...prev, photos: nextPhotos };
      });
      notify(`${urls.length} photo(s) uploaded!`, 'success');
    } catch (err) {
      notify(err.message || 'Batch upload failed', 'error');
    } finally {
      setUploadingSlot(null);
    }
  };

  const handlePhotoUrlChange = (idx, value) => {
    setForm((prev) => {
      const nextPhotos = [...prev.photos];
      nextPhotos[idx] = value;
      return { ...prev, photos: nextPhotos };
    });
  };

  const handleRemovePhoto = (idx) => {
    setForm((prev) => {
      const nextPhotos = [...prev.photos];
      nextPhotos[idx] = '';
      return { ...prev, photos: nextPhotos };
    });
  };

  const handleMakeCover = (idx) => {
    if (idx === 0) return;
    setForm((prev) => {
      const nextPhotos = [...prev.photos];
      const chosen = nextPhotos[idx];
      nextPhotos[idx] = nextPhotos[0];
      nextPhotos[0] = chosen;
      return { ...prev, photos: nextPhotos };
    });
  };

  const handleResetForm = () => {
    setEditingId(null);
    setForm(buildEmptyForm());
  };

  const handleEditBlog = (blog) => {
    const imgs = Array.isArray(blog.images) ? blog.images.slice(0, 4) : [];
    const padded = [imgs[0] || '', imgs[1] || '', imgs[2] || '', imgs[3] || ''];
    setEditingId(blog._id);
    setForm({
      title: blog.title || '',
      category: normalizeBlogCategory(blog.category),
      publishedDate: blog.publishedDate || getTodayDate(),
      publishedTime: blog.publishedTime || getCurrentTime(),
      location: blog.location || 'TRACE Expert City, Colombo 10',
      description: blog.description || '',
      photos: padded,
      featured: Boolean(blog.featured),
    });
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanImages = form.photos.map((p) => String(p || '').trim()).filter(Boolean).slice(0, 4);

    if (!form.title.trim()) {
      notify('Please enter a blog title', 'error');
      return;
    }
    if (!form.description.trim()) {
      notify('Please enter the blog description', 'error');
      return;
    }
    if (!form.publishedDate) {
      notify('Please select a published date', 'error');
      return;
    }
    if (cleanImages.length === 0) {
      notify('Please add at least 1 photo (up to 4 photos)', 'error');
      return;
    }

    setSaving(true);
    try {
      const authToken = getAuthToken();
      const endpoint = editingId ? `/api/blogs/${editingId}` : '/api/blogs';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
        },
        body: JSON.stringify({
          title: form.title.trim(),
          category: form.category,
          publishedDate: form.publishedDate,
          publishedTime: form.publishedTime,
          location: form.location.trim() || 'TRACE Expert City, Colombo 10',
          description: form.description.trim(),
          images: cleanImages,
          featured: form.featured,
        }),
      });

      const json = await res.json();
      if (res.ok && json.success) {
        invalidateApiCache('/api/blogs');
        notify(editingId ? 'Blog post updated!' : 'Blog post published!', 'success');
        handleResetForm();
        await fetchBlogs();
      } else {
        notify(json.message || 'Failed to save blog post', 'error');
      }
    } catch (err) {
      console.error('Error saving blog:', err);
      notify('Network error saving blog post', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteBlog = async (blog) => {
    if (!window.confirm(`Delete "${blog.title}"?`)) return;
    try {
      const authToken = getAuthToken();
      const res = await fetch(`/api/blogs/${blog._id}`, {
        method: 'DELETE',
        headers: authToken ? { Authorization: `Bearer ${authToken}` } : {},
      });
      const json = await res.json();
      if (res.ok && json.success) {
        invalidateApiCache('/api/blogs');
        notify('Blog post deleted', 'success');
        if (editingId === blog._id) {
          handleResetForm();
        }
        setBlogs((prev) => prev.filter((item) => item._id !== blog._id));
      } else {
        notify(json.message || 'Failed to delete blog post', 'error');
      }
    } catch (err) {
      console.error('Error deleting blog:', err);
      notify('Network error deleting blog post', 'error');
    }
  };

  const activePhotoCount = form.photos.filter((p) => Boolean(p && p.trim())).length;

  const displayedBlogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return blogs.filter((b) => {
      if (categoryFilter !== 'All' && normalizeBlogCategory(b.category) !== categoryFilter) return false;
      if (!q) return true;
      return (
        (b.title || '').toLowerCase().includes(q) ||
        (b.description || '').toLowerCase().includes(q)
      );
    });
  }, [blogs, searchQuery, categoryFilter]);

  return (
    <div className="manage-blog-container">
      {/* Header Row */}
      <div className="admin-dashboard-title-row">
        <div>
          <h1 className="admin-page-title">Blog &amp; News Manager</h1>
          <p style={{ fontSize: '0.95rem', color: '#64748b', marginTop: '0.2rem' }}>
            Publish and manage blog articles with up to 4 photos, description, date, and time.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <a
            href="/blog"
            target="_blank"
            rel="noreferrer"
            style={{
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: '#f8fafc',
              color: '#334155',
              border: '1px solid #cbd5e1',
              padding: '0.65rem 1.1rem',
              borderRadius: '8px',
              fontWeight: 600,
              fontSize: '0.88rem',
            }}
          >
            <i className="fa-solid fa-arrow-up-right-from-square"></i> View Blog Page
          </a>
        </div>
      </div>

      {/* Add / Edit Blog Form */}
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        style={{
          background: '#ffffff',
          borderRadius: '16px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
          padding: '1.5rem',
          marginBottom: '1.75rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0f172a', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <i className={`fa-solid ${editingId ? 'fa-pen-to-square' : 'fa-circle-plus'}`} style={{ color: '#2563eb' }}></i>
            {editingId ? 'Edit Blog Post' : 'Create New Blog Post'}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={handleResetForm}
              style={{
                background: '#f1f5f9',
                color: '#475569',
                border: 'none',
                borderRadius: '8px',
                padding: '0.45rem 0.9rem',
                fontSize: '0.82rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Cancel Edit
            </button>
          )}
        </div>

        {/* Title & Category */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
          <div style={{ gridColumn: 'span 2' }}>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
              Blog Title *
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
              placeholder="Enter headline..."
              required
              style={{
                width: '100%',
                boxSizing: 'border-box',
                height: '42px',
                padding: '0.6rem 0.85rem',
                borderRadius: '8px',
                border: '1px solid #cbd5e1',
                fontSize: '0.9rem',
                color: '#0f172a',
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
              Category
            </label>
            <select
              value={form.category}
              onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
              style={{
                width: '100%',
                boxSizing: 'border-box',
                height: '42px',
                padding: '0.6rem 0.85rem',
                borderRadius: '8px',
                border: '1px solid #cbd5e1',
                fontSize: '0.9rem',
                color: '#0f172a',
                background: '#ffffff',
              }}
            >
              {BLOG_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Date, Time & Location */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', alignItems: 'end' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
              Date *
            </label>
            <input
              type="date"
              value={form.publishedDate}
              onChange={(e) => setForm((prev) => ({ ...prev, publishedDate: e.target.value }))}
              required
              style={{
                width: '100%',
                boxSizing: 'border-box',
                height: '42px',
                padding: '0.6rem 0.85rem',
                borderRadius: '8px',
                border: '1px solid #cbd5e1',
                fontSize: '0.9rem',
                color: '#0f172a',
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
              Time
            </label>
            <input
              type="time"
              value={form.publishedTime}
              onChange={(e) => setForm((prev) => ({ ...prev, publishedTime: e.target.value }))}
              style={{
                width: '100%',
                boxSizing: 'border-box',
                height: '42px',
                padding: '0.6rem 0.85rem',
                borderRadius: '8px',
                border: '1px solid #cbd5e1',
                fontSize: '0.9rem',
                color: '#0f172a',
              }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
              Location
            </label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm((prev) => ({ ...prev, location: e.target.value }))}
              placeholder="TRACE Expert City, Colombo 10"
              style={{
                width: '100%',
                boxSizing: 'border-box',
                height: '42px',
                padding: '0.6rem 0.85rem',
                borderRadius: '8px',
                border: '1px solid #cbd5e1',
                fontSize: '0.9rem',
                color: '#0f172a',
              }}
            />
          </div>

          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', height: '42px', cursor: 'pointer', fontSize: '0.88rem', fontWeight: 600, color: '#1e293b' }}>
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm((prev) => ({ ...prev, featured: e.target.checked }))}
              style={{ width: '16px', height: '16px', accentColor: '#2563eb' }}
            />
            Pin as Featured Article
          </label>
        </div>

        {/* Description */}
        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
            Description *
          </label>
          <textarea
            rows={5}
            value={form.description}
            onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
            placeholder="Write the full blog article content / description..."
            required
            style={{
              width: '100%',
              boxSizing: 'border-box',
              padding: '0.75rem 0.85rem',
              borderRadius: '8px',
              border: '1px solid #cbd5e1',
              fontSize: '0.9rem',
              lineHeight: 1.55,
              color: '#0f172a',
              resize: 'vertical',
            }}
          />
        </div>

        {/* 4 Photos Grid */}
        <div style={{ background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0', padding: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.9rem' }}>
            <div>
              <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#0f172a' }}>
                Blog Photos ({activePhotoCount} / 4)
              </span>
              <span style={{ fontSize: '0.78rem', color: '#64748b', marginLeft: '0.5rem' }}>
                Upload up to 4 photos (Photo 1 is used as the cover card image)
              </span>
            </div>

            <div>
              <input
                ref={batchFileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleBatchUpload}
                style={{ display: 'none' }}
              />
              <button
                type="button"
                onClick={() => batchFileInputRef.current?.click()}
                disabled={uploadingSlot !== null}
                style={{
                  background: '#e0f2fe',
                  color: '#0369a1',
                  border: '1px solid #bae6fd',
                  borderRadius: '8px',
                  padding: '0.45rem 0.9rem',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                }}
              >
                <i className={`fa-solid ${uploadingSlot === 'batch' ? 'fa-spinner fa-spin' : 'fa-images'}`}></i>
                {uploadingSlot === 'batch' ? 'Uploading...' : 'Upload Multiple (Max 4)'}
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '0.9rem' }}>
            {form.photos.map((photoUrl, idx) => (
              <div
                key={`photo-slot-${idx}`}
                style={{
                  background: '#ffffff',
                  borderRadius: '10px',
                  border: idx === 0 ? '1px solid #93c5fd' : '1px solid #e2e8f0',
                  padding: '0.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.55rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: idx === 0 ? '#1d4ed8' : '#475569' }}>
                    {idx === 0 ? 'Photo 1 (Cover)' : `Photo ${idx + 1}`}
                  </span>
                  <div style={{ display: 'flex', gap: '0.35rem' }}>
                    {idx > 0 && photoUrl && (
                      <button
                        type="button"
                        onClick={() => handleMakeCover(idx)}
                        style={{
                          fontSize: '0.68rem',
                          fontWeight: 600,
                          background: '#eff6ff',
                          color: '#2563eb',
                          border: 'none',
                          borderRadius: '5px',
                          padding: '2px 6px',
                          cursor: 'pointer',
                        }}
                      >
                        Set Cover
                      </button>
                    )}
                    {photoUrl && (
                      <button
                        type="button"
                        onClick={() => handleRemovePhoto(idx)}
                        aria-label={`Remove photo ${idx + 1}`}
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          background: '#fee2e2',
                          color: '#dc2626',
                          border: 'none',
                          borderRadius: '5px',
                          padding: '2px 7px',
                          cursor: 'pointer',
                        }}
                      >
                        ×
                      </button>
                    )}
                  </div>
                </div>

                {/* Preview Box */}
                <div
                  style={{
                    height: '110px',
                    borderRadius: '8px',
                    background: '#f1f5f9',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px dashed #cbd5e1',
                  }}
                >
                  {photoUrl ? (
                    <img
                      src={photoUrl}
                      alt={`Slot ${idx + 1}`}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  ) : (
                    <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>No photo selected</span>
                  )}
                </div>

                <label
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.4rem',
                    padding: '0.4rem 0.65rem',
                    borderRadius: '7px',
                    background: '#f8fafc',
                    border: '1px solid #cbd5e1',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    color: '#334155',
                    cursor: 'pointer',
                  }}
                >
                  <i className={`fa-solid ${uploadingSlot === idx ? 'fa-spinner fa-spin' : 'fa-cloud-arrow-up'}`}></i>
                  {uploadingSlot === idx ? 'Uploading...' : 'Upload Photo'}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleSlotFileUpload(idx, e)}
                    disabled={uploadingSlot !== null}
                    style={{ display: 'none' }}
                  />
                </label>

                <input
                  type="text"
                  value={photoUrl}
                  onChange={(e) => handlePhotoUrlChange(idx, e.target.value)}
                  placeholder="Or paste image URL..."
                  style={{
                    width: '100%',
                    boxSizing: 'border-box',
                    padding: '0.4rem 0.6rem',
                    borderRadius: '6px',
                    border: '1px solid #e2e8f0',
                    fontSize: '0.75rem',
                    color: '#334155',
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Submit Row */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
          <button
            type="submit"
            disabled={saving || uploadingSlot !== null}
            className="btn-create-event-blue"
            style={{
              padding: '0.7rem 1.4rem',
              borderRadius: '10px',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <i className={`fa-solid ${saving ? 'fa-spinner fa-spin' : 'fa-paper-plane'}`}></i>
            {saving ? 'Saving...' : editingId ? 'Update Blog Post' : 'Publish Blog Post'}
          </button>
        </div>
      </form>

      {/* Published Blog Posts List */}
      <div
        style={{
          background: '#ffffff',
          borderRadius: '16px',
          border: '1px solid #e2e8f0',
          boxShadow: '0 4px 12px rgba(0,0,0,0.03)',
          padding: '1.5rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              style={{
                height: '38px',
                padding: '0 0.75rem',
                borderRadius: '8px',
                border: '1px solid #cbd5e1',
                fontSize: '0.85rem',
                background: '#ffffff',
                color: '#0f172a',
              }}
            >
              <option value="All">All Categories</option>
              {BLOG_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search blog posts..."
              style={{
                height: '38px',
                width: '220px',
                padding: '0 0.85rem',
                borderRadius: '8px',
                border: '1px solid #cbd5e1',
                fontSize: '0.85rem',
                color: '#0f172a',
              }}
            />
          </div>
        </div>

        {loading ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
            Loading blog posts...
          </div>
        ) : displayedBlogs.length === 0 ? (
          <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
            No blog posts match your filter.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {displayedBlogs.map((blog) => {
              const photos = Array.isArray(blog.images) ? blog.images : [];
              return (
                <div
                  key={blog._id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '1rem',
                    padding: '0.9rem 1rem',
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    background: '#f8fafc',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: '1 1 320px', minWidth: 0 }}>
                    <img
                      src={photos[0] || '/about-us/hero.jpeg'}
                      alt={blog.title}
                      onError={(e) => {
                        e.currentTarget.src = '/about-us/hero.jpeg';
                      }}
                      style={{
                        width: '84px',
                        height: '62px',
                        borderRadius: '8px',
                        objectFit: 'cover',
                        flexShrink: 0,
                        background: '#e2e8f0',
                      }}
                    />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.4rem', marginBottom: '0.25rem' }}>
                        {blog.featured && (
                          <span style={{ fontSize: '0.68rem', fontWeight: 700, background: '#0b4f71', color: '#ffffff', padding: '2px 7px', borderRadius: '999px' }}>
                            Featured
                          </span>
                        )}
                        <span style={{ fontSize: '0.68rem', fontWeight: 700, background: '#e0f2fe', color: '#0284c7', padding: '2px 7px', borderRadius: '999px' }}>
                          {normalizeBlogCategory(blog.category)}
                        </span>
                        <span style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600 }}>
                          {blog.publishedDate} {blog.publishedTime ? `• ${blog.publishedTime}` : ''}
                        </span>
                        <span style={{ fontSize: '0.72rem', color: '#64748b' }}>
                          ({photos.length}/4 photos)
                        </span>
                      </div>

                      <h4 style={{ fontSize: '0.92rem', fontWeight: 700, color: '#0f172a', margin: '0 0 0.2rem 0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {blog.title}
                      </h4>
                      <p style={{ fontSize: '0.78rem', color: '#64748b', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {blog.description}
                      </p>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
                    <button
                      type="button"
                      onClick={() => handleEditBlog(blog)}
                      style={{
                        background: '#ffffff',
                        color: '#1d4ed8',
                        border: '1px solid #bfdbfe',
                        borderRadius: '8px',
                        padding: '0.45rem 0.85rem',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      <i className="fa-solid fa-pen"></i> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteBlog(blog)}
                      style={{
                        background: '#fff1f2',
                        color: '#dc2626',
                        border: '1px solid #fecdd3',
                        borderRadius: '8px',
                        padding: '0.45rem 0.85rem',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      <i className="fa-solid fa-trash"></i> Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
