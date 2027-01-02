import React, { useState, useEffect } from 'react';
import { facilitatorService, uploadService } from '../../../features/academy/services/api';
import { formatImageUrl, handleImageError } from '../../../features/academy/utils/imageUrl';
import { toast } from '../../../features/academy/context/ToastContext';
import {
  Plus,
  Edit,
  Trash2,
  User,
  BadgeCheck,
  AlertCircle,
  X,
  Save,
  Upload,
  Loader2,
  Linkedin,
} from 'lucide-react';

const INITIAL_FORM = {
  name: '',
  designation: '',
  bio: '',
  avatar: '',
  expertise: '',
  linkedinUrl: '',
  verified: true,
  order: 0,
};

export default function AdminFacilitators() {
  const [facilitators, setFacilitators] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [formData, setFormData] = useState(INITIAL_FORM);

  useEffect(() => {
    fetchFacilitators();
  }, []);

  const fetchFacilitators = async () => {
    setLoading(true);
    try {
      const res = await facilitatorService.getFacilitators({ _t: Date.now() });
      if (res.success && Array.isArray(res.data)) {
        setFacilitators(res.data);
      }
    } catch (err) {
      console.warn('Failed to load facilitators:', err.message);
    } finally {
      setLoading(false);
    }
  };

  const openCreateModal = () => {
    setIsEditing(false);
    setFormData(INITIAL_FORM);
    setErrorMsg('');
    setModalOpen(true);
  };

  const openEditModal = (fac) => {
    setIsEditing(true);
    setFormData({
      id: fac._id || fac.id,
      name: fac.name || '',
      designation: fac.designation || '',
      bio: fac.bio || '',
      avatar: fac.avatar || '',
      expertise: Array.isArray(fac.expertise) ? fac.expertise.join(', ') : fac.expertise || '',
      linkedinUrl: fac.linkedinUrl || '',
      verified: fac.verified !== false,
      order: fac.order ?? 0,
    });
    setErrorMsg('');
    setModalOpen(true);
  };

  const handleFormChange = (e) => {
    const { name, type, checked, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleAvatarUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please select a valid image file (PNG, JPG, WEBP)');
      e.target.value = '';
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error('Image size exceeds 10MB limit.');
      e.target.value = '';
      return;
    }

    setUploadingAvatar(true);
    try {
      const res = await uploadService.uploadImage(file);
      if (res.success && res.url) {
        setFormData((prev) => ({ ...prev, avatar: res.url }));
      } else {
        toast.error(res.message || 'Photo upload failed');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to upload photo');
    } finally {
      setUploadingAvatar(false);
      e.target.value = '';
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name?.trim()) {
      const msg = 'Please enter the Facilitator Name.';
      setErrorMsg(msg);
      toast.error(msg);
      return;
    }

    setIsSaving(true);
    try {
      if (isEditing) {
        const res = await facilitatorService.updateFacilitator(formData.id, formData);
        if (res.success) {
          toast.success(`Facilitator "${formData.name}" updated!`);
          setModalOpen(false);
          await fetchFacilitators();
        } else {
          setErrorMsg(res.message || 'Failed to update facilitator');
        }
      } else {
        const res = await facilitatorService.createFacilitator(formData);
        if (res.success) {
          toast.success(`Facilitator "${formData.name}" added!`);
          setModalOpen(false);
          await fetchFacilitators();
        } else {
          setErrorMsg(res.message || 'Failed to add facilitator');
        }
      }
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Failed to save facilitator';
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await facilitatorService.deleteFacilitator(id);
      if (res.success) {
        toast.success('Facilitator deleted successfully');
        setDeleteConfirmId(null);
        await fetchFacilitators();
      } else {
        toast.error(res.message || 'Failed to delete facilitator');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete facilitator');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-4 border-trace-royal border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-trace-ink tracking-tight">
            Facilitator Details
          </h1>
          <p className="text-xs sm:text-sm text-trace-copy">
            Manage academy mentors, facilitators, and speaker profiles shown on the public Facilitators page.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="px-4 py-2.5 rounded-xl bg-trace-iris hover:bg-trace-iris-hover text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-sm transition-all self-start cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Facilitator</span>
        </button>
      </div>

      {/* Facilitators List Grid */}
      {facilitators.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {facilitators.map((fac) => {
            const facId = fac._id || fac.id;
            const expertiseList = Array.isArray(fac.expertise) ? fac.expertise.filter(Boolean) : [];

            return (
              <div
                key={facId}
                className="rounded-2xl bg-white border border-trace-line p-5 shadow-xs flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-16 h-16 rounded-xl bg-trace-ink text-white flex items-center justify-center shrink-0 overflow-hidden border border-trace-line">
                        {fac.avatar ? (
                          <img
                            src={formatImageUrl(fac.avatar)}
                            alt={fac.name}
                            className="w-full h-full object-cover object-top"
                            onError={handleImageError}
                          />
                        ) : (
                          <User className="w-7 h-7" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1">
                          <h3 className="text-sm font-bold text-trace-ink truncate">{fac.name}</h3>
                          {fac.verified !== false && (
                            <BadgeCheck className="w-4 h-4 text-trace-iris-hover shrink-0" />
                          )}
                        </div>
                        <p className="text-xs text-trace-muted truncate">
                          {fac.designation || 'No designation added'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {fac.linkedinUrl && (
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                      <a
                        href={fac.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-trace-iris-light text-trace-royal font-semibold hover:underline"
                      >
                        <Linkedin className="w-3 h-3" />
                        <span>LinkedIn</span>
                      </a>
                    </div>
                  )}

                  {fac.bio && (
                    <p className="text-xs text-trace-copy leading-relaxed line-clamp-3">{fac.bio}</p>
                  )}

                  {expertiseList.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {expertiseList.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-full bg-trace-iris-light/80 text-trace-royal text-[10px] font-semibold"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-trace-line flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => openEditModal(fac)}
                    className="px-3 py-1.5 rounded-lg bg-trace-iris-tint hover:bg-trace-iris-light text-trace-royal text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <Edit className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteConfirmId(facId)}
                    className="px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl bg-white border border-trace-line p-12 text-center shadow-xs">
          <div className="w-12 h-12 rounded-2xl bg-trace-iris-light text-trace-royal flex items-center justify-center mx-auto mb-3">
            <User className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-trace-ink">No Facilitators Added Yet</h3>
          <p className="text-xs text-trace-muted mt-1 mb-4">
            Add facilitator profiles here to display them on the public Meet Our Facilitators page.
          </p>
          <button
            type="button"
            onClick={openCreateModal}
            className="px-4 py-2 rounded-xl bg-trace-iris hover:bg-trace-iris-hover text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add First Facilitator</span>
          </button>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-trace-line max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-trace-ink">Remove Facilitator</h3>
                <p className="text-xs text-trace-copy mt-1">
                  Are you sure you want to remove this facilitator from the public directory?
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeleteConfirmId(null)}
                className="px-4 py-2 rounded-lg bg-trace-surface hover:bg-trace-line text-xs font-bold text-trace-copy cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleDelete(deleteConfirmId)}
                className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-xs font-bold text-white cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl border border-trace-border max-w-2xl w-full shadow-2xl overflow-hidden my-6">
            <div className="px-6 py-4 bg-trace-ink text-white flex items-center justify-between">
              <h2 className="text-base font-bold">
                {isEditing ? 'Edit Facilitator Details' : 'Add New Facilitator'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="text-slate-300 hover:text-white p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4 max-h-[82vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-trace-ink mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="e.g. Dr. Kanishka Perera"
                    value={formData.name}
                    onChange={handleFormChange}
                    className="w-full h-10 px-3 rounded-lg border border-trace-border text-xs focus:border-trace-royal outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-trace-ink mb-1">
                    Designation &amp; Organization
                  </label>
                  <input
                    type="text"
                    name="designation"
                    placeholder="e.g. Head of AI Systems @ TRACE Studio"
                    value={formData.designation}
                    onChange={handleFormChange}
                    className="w-full h-10 px-3 rounded-lg border border-trace-border text-xs focus:border-trace-royal outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-trace-ink mb-1">Bio / Overview</label>
                <textarea
                  name="bio"
                  rows={3}
                  placeholder="Short background, industry leadership experience, and mentoring focus..."
                  value={formData.bio}
                  onChange={handleFormChange}
                  className="w-full p-3 rounded-lg border border-trace-border text-xs focus:border-trace-royal outline-none leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-trace-ink mb-1">
                    Expertise Tags (Comma separated)
                  </label>
                  <input
                    type="text"
                    name="expertise"
                    placeholder="e.g. Design Thinking, Venture Building, AI Systems"
                    value={formData.expertise}
                    onChange={handleFormChange}
                    className="w-full h-10 px-3 rounded-lg border border-trace-border text-xs focus:border-trace-royal outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-trace-ink mb-1">
                    LinkedIn URL (Optional)
                  </label>
                  <input
                    type="url"
                    name="linkedinUrl"
                    placeholder="https://www.linkedin.com/in/..."
                    value={formData.linkedinUrl}
                    onChange={handleFormChange}
                    className="w-full h-10 px-3 rounded-lg border border-trace-border text-xs focus:border-trace-royal outline-none"
                  />
                </div>
              </div>

              {/* Photo Upload + Preview */}
              <div className="p-4 rounded-xl bg-trace-iris-tint border border-trace-line space-y-3">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold text-trace-ink">Profile Photo</label>
                  <span className="text-[11px] text-trace-muted">Upload from PC or enter URL</span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  {formData.avatar && (
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-trace-line shrink-0 bg-white">
                      <img
                        src={formatImageUrl(formData.avatar)}
                        alt="Avatar preview"
                        className="w-full h-full object-cover object-top"
                        onError={handleImageError}
                      />
                    </div>
                  )}

                  <label
                    className={`px-4 py-2 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors shrink-0 ${
                      uploadingAvatar
                        ? 'bg-trace-line text-trace-muted cursor-not-allowed'
                        : 'bg-trace-iris hover:bg-trace-iris-hover text-white'
                    }`}
                  >
                    {uploadingAvatar ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Uploading...</span>
                      </>
                    ) : (
                      <>
                        <Upload className="w-4 h-4" />
                        <span>Upload Photo</span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleAvatarUpload}
                      disabled={uploadingAvatar}
                    />
                  </label>

                  <input
                    type="text"
                    name="avatar"
                    value={formData.avatar}
                    onChange={handleFormChange}
                    placeholder="Or paste photo URL (e.g. https://...)"
                    className="flex-1 h-10 px-3 rounded-lg border border-trace-border text-xs focus:border-trace-royal outline-none bg-white"
                  />

                  {formData.avatar && (
                    <button
                      type="button"
                      onClick={() => setFormData((prev) => ({ ...prev, avatar: '' }))}
                      className="text-xs font-semibold text-red-600 hover:underline cursor-pointer shrink-0"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <label className="inline-flex items-center gap-2 text-xs font-bold text-trace-ink cursor-pointer">
                  <input
                    type="checkbox"
                    name="verified"
                    checked={formData.verified}
                    onChange={handleFormChange}
                    className="w-4 h-4 text-trace-royal rounded"
                  />
                  <span>Show Verified Badge</span>
                </label>

                <div className="flex items-center gap-2">
                  <label className="text-xs font-bold text-trace-ink">Order:</label>
                  <input
                    type="number"
                    name="order"
                    value={formData.order}
                    onChange={handleFormChange}
                    className="w-20 h-9 px-2.5 rounded-lg border border-trace-border text-xs focus:border-trace-royal outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-4 border-t border-trace-line">
                {errorMsg ? (
                  <div className="text-red-600 text-xs font-semibold flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                ) : (
                  <div />
                )}

                <div className="flex items-center gap-2.5 ml-auto">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2 rounded-lg bg-trace-surface hover:bg-trace-line text-xs font-bold text-trace-copy cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving || uploadingAvatar}
                    className="px-5 py-2 rounded-lg bg-trace-iris hover:bg-trace-iris-hover text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-sm cursor-pointer disabled:opacity-60"
                  >
                    {isSaving ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Saving...</span>
                      </>
                    ) : (
                      <>
                        <Save className="w-3.5 h-3.5" />
                        <span>{isEditing ? 'Update Facilitator' : 'Save Facilitator'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

