import React, { useState, useEffect } from 'react';
import { workshopService, programService, uploadService } from '../../../features/academy/services/api';
import { formatImageUrl, handleImageError } from '../../../features/academy/utils/imageUrl';
import { toast } from '../../../features/academy/context/ToastContext';
import {
  Plus,
  Edit,
  Trash2,
  Calendar,
  Clock,
  User,
  AlertCircle,
  X,
  Save,
  Upload,
  Loader2,
} from 'lucide-react';

const createEmptyFacilitator = (isLead = false) => ({
  name: '',
  designation: '',
  role: isLead ? 'Session Lead' : 'Facilitator',
  avatar: '',
});

export default function AdminWorkshops() {
  const [workshops, setWorkshops] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingAlbum, setUploadingAlbum] = useState(false);
  const [uploadingAvatarIdx, setUploadingAvatarIdx] = useState(null);
  const [avatarUploadError, setAvatarUploadError] = useState({ idx: null, message: '' });
  const [uploadError, setUploadError] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    programId: '',
    description: '',
    date: '',
    startTime: '',
    endTime: '',
    venue: 'TRACE Expert City, Bay 07, Maradana',
    isOnline: false,
    meetingLink: '',
    facilitators: [createEmptyFacilitator(true)],
    topicsCovered: '',
    learningOutcomes: '',
    additionalInstructions: '',
    status: 'Upcoming',
    displaySection: 'Upcoming',
    capacity: 45,
    coverImage: '',
    albumImages: [],
    youtubeUrl: '',
  });

  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [workRes, progRes] = await Promise.all([
        workshopService.getWorkshops({ _t: Date.now() }),
        programService.getPrograms({ _t: Date.now() }),
      ]);
      if (workRes.success) setWorkshops(workRes.data);
      if (progRes.success) setPrograms(progRes.data);
    } catch (err) {
      console.warn('Failed to load workshops or programs:', err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCoverFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file (PNG, JPG, WEBP, etc.)');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setUploadError('Image size exceeds 10MB limit.');
      return;
    }

    setUploadingCover(true);
    setUploadError('');

    try {
      const res = await uploadService.uploadImage(file);
      if (res.success && res.url) {
        setFormData((prev) => ({
          ...prev,
          coverImage: res.url,
        }));
      } else {
        setUploadError(res.message || 'Image upload failed');
      }
    } catch (err) {
      setUploadError(err.response?.data?.message || 'Failed to upload image from computer');
    } finally {
      setUploadingCover(false);
      e.target.value = '';
    }
  };

  const handleAlbumUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const invalid = files.find((file) => !file.type.startsWith('image/') || file.size > 10 * 1024 * 1024);
    if (invalid) {
      setUploadError(invalid.size > 10 * 1024 * 1024 ? `${invalid.name} exceeds the 10MB limit.` : 'Select image files for the album.');
      e.target.value = '';
      return;
    }
    setUploadingAlbum(true);
    setUploadError('');
    try {
      const urls = [];
      for (const file of files) {
        const res = await uploadService.uploadImage(file);
        if (!res.success || !res.url) throw new Error(res.message || `Failed to upload ${file.name}`);
        urls.push(res.url);
      }
      setFormData((prev) => ({ ...prev, albumImages: [...(prev.albumImages || []), ...urls] }));
      toast.success(`${urls.length} album photo${urls.length === 1 ? '' : 's'} uploaded`);
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Album upload failed';
      setUploadError(msg);
      toast.error(msg);
    } finally {
      setUploadingAlbum(false);
      e.target.value = '';
    }
  };

  const openCreateModal = () => {
    setIsEditing(false);
    setFormData({
      title: '',
      programId: programs[0]?._id || '',
      description: '',
      date: '',
      startTime: '',
      endTime: '',
      venue: 'TRACE Expert City, Bay 07, Maradana',
      isOnline: false,
      meetingLink: '',
      facilitators: [createEmptyFacilitator(true)],
      topicsCovered: 'Ideation, Prototyping, Validation',
      learningOutcomes: 'Practical design thinking skills',
      additionalInstructions: '',
      status: 'Upcoming',
      displaySection: 'Upcoming',
      capacity: 45,
      coverImage: '',
      albumImages: [],
      youtubeUrl: '',
    });
    setErrorMsg('');
    setUploadError('');
    setAvatarUploadError({ idx: null, message: '' });
    setModalOpen(true);
  };

  const openEditModal = (w) => {
    setIsEditing(true);
    const initialFacilitators =
      Array.isArray(w.facilitators) && w.facilitators.length > 0
        ? w.facilitators.map((f, idx) => ({
            name: f?.name || '',
            designation: f?.designation || '',
            role: f?.role || (idx === 0 ? 'Session Lead' : 'Facilitator'),
            avatar: f?.avatar || '',
          }))
        : [
            {
              name: w.speakerName || '',
              designation: w.speakerDescription || '',
              role: 'Session Lead',
              avatar: w.speakerAvatar || '',
            },
          ];

    setFormData({
      id: w._id || w.id || w.slug || '',
      title: w.title || '',
      programId: w.programId?._id || w.programId || programs[0]?._id || '',
      description: w.description || '',
      date: w.date || '',
      startTime: w.startTime || '',
      endTime: w.endTime || '',
      venue: w.venue || 'TRACE Expert City, Bay 07, Maradana',
      isOnline: Boolean(w.isOnline),
      meetingLink: w.meetingLink || '',
      facilitators: initialFacilitators,
      topicsCovered: Array.isArray(w.topicsCovered)
        ? w.topicsCovered.join(', ')
        : w.topicsCovered || '',
      learningOutcomes: Array.isArray(w.learningOutcomes)
        ? w.learningOutcomes.join(', ')
        : w.learningOutcomes || '',
      additionalInstructions: w.additionalInstructions || '',
      status: w.status || 'Upcoming',
      displaySection: w.displaySection || (w.status === 'Completed' ? 'Previous' : 'Upcoming'),
      capacity: w.capacity || 45,
      coverImage: w.coverImage || '',
      albumImages: Array.isArray(w.albumImages) ? w.albumImages : [],
      youtubeUrl: w.youtubeUrl || '',
    });
    setErrorMsg('');
    setUploadError('');
    setAvatarUploadError({ idx: null, message: '' });
    setModalOpen(true);
  };

  const handleFormChange = (e) => {
    const { name } = e.target;
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData((prev) => {
      if (name === 'status') {
        return { ...prev, status: value, displaySection: value === 'Completed' ? 'Previous' : 'Upcoming' };
      }
      if (name === 'displaySection') {
        return { ...prev, displaySection: value, status: value === 'Previous' ? 'Completed' : 'Upcoming' };
      }
      return { ...prev, [name]: value };
    });
  };

  const handleFacilitatorChange = (idx, field, value) => {
    setFormData((prev) => ({
      ...prev,
      facilitators: prev.facilitators.map((item, i) =>
        i === idx ? { ...item, [field]: value } : item
      ),
    }));
  };

  const handleAddFacilitator = () => {
    setFormData((prev) => ({
      ...prev,
      facilitators: [...prev.facilitators, createEmptyFacilitator(prev.facilitators.length === 0)],
    }));
  };

  const handleRemoveFacilitator = (idx) => {
    setFormData((prev) => ({
      ...prev,
      facilitators:
        prev.facilitators.length > 1
          ? prev.facilitators.filter((_, i) => i !== idx)
          : [createEmptyFacilitator(true)],
    }));
  };

  const optimizeAvatarFile = (file) =>
    new Promise((resolve) => {
      if (!file || file.type === 'image/svg+xml' || file.type === 'image/gif') {
        resolve({ file, dataUrl: null });
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 512;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width >= height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve({ file, dataUrl: typeof reader.result === 'string' ? reader.result : null });
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
          canvas.toBlob(
            (blob) => {
              if (!blob) {
                resolve({ file, dataUrl });
                return;
              }
              const baseName = (file.name || 'facilitator').replace(/\.[^.]+$/, '');
              const optimizedFile = new File([blob], `${baseName}.jpg`, { type: 'image/jpeg' });
              resolve({ file: optimizedFile, dataUrl });
            },
            'image/jpeg',
            0.85
          );
        };
        img.onerror = () => resolve({ file, dataUrl: null });
        img.src = reader.result;
      };
      reader.onerror = () => resolve({ file, dataUrl: null });
      reader.readAsDataURL(file);
    });

  const handleFacilitatorAvatarUpload = async (idx, e) => {
    const inputEl = e.target;
    const rawFile = inputEl.files?.[0];
    if (!rawFile) return;

    const isImageExt = /\.(jpe?g|png|webp|gif|avif|bmp|svg|jfif|heic|heif)$/i.test(rawFile.name || '');
    if (rawFile.type && !rawFile.type.startsWith('image/') && !isImageExt) {
      const msg = 'Please select a valid image file (PNG, JPG, WEBP, etc.)';
      setAvatarUploadError({ idx, message: msg });
      toast.error(msg);
      inputEl.value = '';
      return;
    }

    setUploadingAvatarIdx(idx);
    setAvatarUploadError({ idx: null, message: '' });

    let prepared = { file: rawFile, dataUrl: null };
    try {
      prepared = await optimizeAvatarFile(rawFile);

      if (prepared.file.size > 10 * 1024 * 1024) {
        const msg = 'Image size exceeds 10MB limit.';
        setAvatarUploadError({ idx, message: msg });
        toast.error(msg);
        return;
      }

      const res = await uploadService.uploadImage(prepared.file);
      if (res.success && res.url) {
        handleFacilitatorChange(idx, 'avatar', res.url);
        toast.success(`Facilitator #${idx + 1} photo uploaded!`);
      } else if (prepared.dataUrl && prepared.dataUrl.length <= 200000) {
        handleFacilitatorChange(idx, 'avatar', prepared.dataUrl);
        toast.success(`Facilitator #${idx + 1} photo ready!`);
      } else {
        const msg = res.message || 'Facilitator photo upload failed';
        setAvatarUploadError({ idx, message: msg });
        toast.error(msg);
      }
    } catch (err) {
      const status = err.response?.status;
      if (status !== 401 && status !== 403 && prepared.dataUrl && prepared.dataUrl.length <= 200000) {
        handleFacilitatorChange(idx, 'avatar', prepared.dataUrl);
        toast.success(`Facilitator #${idx + 1} photo ready!`);
      } else {
        const msg = err.response?.data?.message || err.message || 'Failed to upload facilitator photo';
        setAvatarUploadError({ idx, message: msg });
        toast.error(msg);
      }
    } finally {
      setUploadingAvatarIdx(null);
      inputEl.value = '';
    }
  };

  const handleSaveWorkshop = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanedFacilitators = (formData.facilitators || [])
      .map((f, idx) => ({
        name: String(f.name || '').trim(),
        designation: String(f.designation || '').trim(),
        role: String(f.role || (idx === 0 ? 'Session Lead' : 'Facilitator')).trim() || 'Facilitator',
        avatar: String(f.avatar || '').trim(),
      }))
      .filter((f) => f.name.length > 0);

    if (!formData.title?.trim() || !formData.programId || !formData.description?.trim() || cleanedFacilitators.length === 0) {
      const validationMsg = 'Please fill in Workshop Title, Parent Program, Description, and at least one Facilitator Name.';
      setErrorMsg(validationMsg);
      toast.error(validationMsg);
      return;
    }

    const payload = {
      ...formData,
      facilitators: cleanedFacilitators,
      speakerName: cleanedFacilitators.map((f) => f.name).join(', '),
      speakerDescription: cleanedFacilitators[0]?.designation || '',
      speakerAvatar: cleanedFacilitators[0]?.avatar || '',
    };

    setIsSaving(true);

    try {
      if (isEditing) {
        const targetId = formData.id || formData._id || formData.slug;
        const res = await workshopService.updateWorkshop(targetId, payload);
        if (res.success) {
          if (res.data) {
            setWorkshops((prev) =>
              prev.map((w) => ((w._id || w.id || w.slug) === targetId ? { ...w, ...res.data } : w))
            );
          }
          toast.success(`Workshop "${formData.title}" updated successfully!`);
          setModalOpen(false);
          await fetchData();
        } else {
          const msg = res.message || 'Failed to update workshop';
          setErrorMsg(msg);
          toast.error(msg);
        }
      } else {
        const res = await workshopService.createWorkshop(payload);
        if (res.success) {
          toast.success(`Workshop "${formData.title}" created successfully!`);
          setModalOpen(false);
          await fetchData();
        } else {
          const msg = res.message || 'Failed to create workshop';
          setErrorMsg(msg);
          toast.error(msg);
        }
      }
    } catch (err) {
      console.error('Failed to save workshop:', err);
      const msg = err.response?.data?.message || err.message || 'Failed to save workshop';
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteWorkshop = async (id) => {
    try {
      const res = await workshopService.deleteWorkshop(id);
      if (res.success) {
        toast.success('Workshop deleted successfully');
        setDeleteConfirmId(null);
        fetchData();
      } else {
        toast.error(res.message || 'Failed to delete workshop');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete workshop');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-4 border-trace-royal border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // Group workshops by parent program
  const workshopsByProgram = programs.map((prog) => ({
    program: prog,
    items: workshops.filter(
      (w) =>
        (w.programId?._id || w.programId) === prog._id ||
        w.programSlug === prog.slug
    ),
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-trace-ink">Workshop Management</h2>
          <p className="text-xs sm:text-sm text-trace-copy mt-1">
            Workshops are organized under their respective parent programs. Participants enrolled in a
            program gain automatic admission to all its sessions.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="px-4 py-2.5 rounded-lg bg-trace-iris hover:bg-trace-iris-hover text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors shadow-sm self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Create Workshop</span>
        </button>
      </div>

      {/* Grouped by Parent Program */}
      <div className="space-y-10">
        {workshopsByProgram.map(({ program, items }) => (
          <div key={program._id} className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b-2 border-trace-royal/30">
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 rounded bg-trace-iris text-white text-[10px] font-extrabold uppercase tracking-widest">
                  {program.badge || program.slug?.toUpperCase()}
                </span>
                <h3 className="text-lg font-bold text-trace-ink">{program.title}</h3>
              </div>
              <span className="text-xs font-bold text-trace-muted">
                {items.length} Active Sessions
              </span>
            </div>

            {items.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {items.map((w) => (
                  <div
                    key={w._id}
                    className="bg-white rounded-2xl border border-trace-line p-5 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group overflow-hidden"
                  >
                    <div>
                      {w.coverImage && (
                        <div className="w-full -mt-1 mb-3 rounded-xl overflow-hidden bg-white border border-trace-line flex items-center justify-center p-1">
                          <img
                            src={formatImageUrl(w.coverImage)}
                            alt={w.title}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-auto max-h-80 object-contain rounded-lg"
                            onError={handleImageError}
                          />
                        </div>
                      )}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${w.status === 'Ongoing'
                              ? 'bg-amber-100 text-amber-800'
                              : w.status === 'Completed'
                                ? 'bg-trace-surface text-trace-copy'
                                : 'bg-emerald-100 text-emerald-800'
                              }`}
                          >
                            {w.status}
                          </span>
                          <span className="text-xs font-semibold text-trace-muted">
                            {w.isOnline ? 'Virtual Google Meet' : 'Bay 07 Physical'}
                          </span>
                        </div>

                        <h4 className="text-base font-bold text-trace-ink leading-snug line-clamp-2">
                          {w.title}
                        </h4>

                        <div className="pt-2 text-xs text-trace-copy space-y-1">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-3.5 h-3.5 text-trace-royal" />
                            <span>{w.date || 'Date TBA'}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="w-3.5 h-3.5 text-trace-royal" />
                            <span>
                              {w.startTime || w.endTime
                                ? [w.startTime, w.endTime].filter(Boolean).join(' – ')
                                : 'Time TBA'}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <User className="w-3.5 h-3.5 text-trace-royal" />
                            <span className="truncate">{w.speakerName}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 pt-3 border-t border-trace-line flex items-center justify-between gap-2">
                      <button
                        onClick={() => openEditModal(w)}
                        className="flex-1 py-1.5 px-3 rounded-lg bg-trace-iris-tint hover:bg-trace-iris-light text-trace-royal font-bold text-xs transition-colors flex items-center justify-center gap-1"
                      >
                        <Edit className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>

                      {deleteConfirmId === (w._id || w.id || w.slug) ? (
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleDeleteWorkshop(w._id || w.id || w.slug)}
                            className="px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors cursor-pointer"
                          >
                            Confirm
                          </button>
                          <button
                            onClick={() => setDeleteConfirmId(null)}
                            className="px-2 py-1 rounded-lg bg-trace-line hover:bg-slate-300 text-trace-copy text-xs font-bold transition-colors cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setDeleteConfirmId(w._id || w.id || w.slug)}
                          className="p-2 rounded-lg text-trace-muted hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                          title="Delete Workshop"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center bg-white rounded-2xl border border-dashed border-trace-border text-xs text-trace-muted">
                No workshops added to this program yet. Click "Create Workshop" to add one.
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Create / Edit Workshop Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6">
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[92vh] flex flex-col overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header (Fixed at top of modal, never cut off) */}
            <div className="flex items-center justify-between border-b border-trace-line px-6 py-4 bg-white shrink-0 z-10">
              <h3 className="text-lg font-bold text-trace-ink">
                {isEditing ? 'Edit Workshop Details' : 'Create New Workshop'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-trace-copy hover:bg-trace-surface transition-colors"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Form Body */}
            <div className="p-6 overflow-y-auto flex-1">
              {errorMsg && (
                <div className="p-3 mb-4 rounded-xl bg-red-50 text-red-800 text-xs font-semibold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <form noValidate onSubmit={handleSaveWorkshop} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-trace-ink mb-1">
                    Workshop Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="title"
                    required
                    value={formData.title}
                    onChange={handleFormChange}
                    placeholder="e.g. Design Thinking & Grand Challenges"
                    className="w-full h-10 px-3 rounded-lg border border-trace-border text-xs focus:border-trace-royal outline-none"
                  />
                </div>

                {/* Parent Program Selection */}
                <div>
                  <label className="block text-xs font-bold text-trace-ink mb-1">
                    Parent Program <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="programId"
                    required
                    value={formData.programId}
                    onChange={handleFormChange}
                    className="w-full h-10 px-3 rounded-lg border border-trace-border text-xs focus:border-trace-royal outline-none bg-white"
                  >
                    {programs.map((p) => (
                      <option key={p._id} value={p._id}>
                        {p.title} ({p.badge || p.slug})
                      </option>
                    ))}
                  </select>
                  <span className="text-[11px] text-trace-muted mt-0.5 block">
                    Participants enrolled in this parent program will automatically have access.
                  </span>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-bold text-trace-ink">
                      Workshop Description <span className="text-red-500">*</span>
                    </label>
                    <span className="text-[11px] text-trace-muted">Supports emojis &amp; multiline formatted text</span>
                  </div>
                  <textarea
                    name="description"
                    required
                    rows={8}
                    value={formData.description}
                    onChange={handleFormChange}
                    placeholder="Outline the workshop agenda, framework, exercises, learning objectives..."
                    className="w-full min-h-[180px] p-3.5 rounded-xl border border-trace-border text-sm focus:border-trace-royal focus:ring-2 focus:ring-trace-royal/20 outline-none leading-relaxed font-sans"
                  ></textarea>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-trace-ink mb-1">
                      Date <span className="text-[11px] font-normal text-slate-400">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      name="date"
                      placeholder="e.g. Saturday, May 24, 2025"
                      value={formData.date}
                      onChange={handleFormChange}
                      className="w-full h-10 px-3 rounded-lg border border-trace-border text-xs focus:border-trace-royal outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-trace-ink mb-1">
                      Start Time <span className="text-[11px] font-normal text-slate-400">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      name="startTime"
                      placeholder="e.g. 09:30 AM"
                      value={formData.startTime}
                      onChange={handleFormChange}
                      className="w-full h-10 px-3 rounded-lg border border-trace-border text-xs focus:border-trace-royal outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-trace-ink mb-1">
                      End Time <span className="text-[11px] font-normal text-slate-400">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      name="endTime"
                      placeholder="e.g. 12:30 PM"
                      value={formData.endTime}
                      onChange={handleFormChange}
                      className="w-full h-10 px-3 rounded-lg border border-trace-border text-xs focus:border-trace-royal outline-none"
                    />
                  </div>
                </div>

                {/* Dynamic Multiple Facilitators */}
                <div className="p-4 rounded-xl bg-trace-iris-tint border border-trace-line space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <label className="block text-xs font-bold text-trace-ink">
                        Workshop Facilitators <span className="text-red-500">*</span>
                      </label>
                      <span className="text-[11px] text-trace-muted">
                        Add one or more facilitators with their designation &amp; optional photo
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleAddFacilitator}
                      className="px-3 py-1.5 rounded-lg bg-trace-iris hover:bg-trace-iris-hover text-white text-[11px] font-bold flex items-center gap-1 shadow-xs transition-colors cursor-pointer shrink-0"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Facilitator</span>
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {formData.facilitators.map((fac, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-white border border-trace-line/90 space-y-2.5 relative"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-extrabold uppercase tracking-wider text-trace-royal">
                            Facilitator #{idx + 1}
                          </span>
                          {formData.facilitators.length > 1 && (
                            <button
                              type="button"
                              onClick={() => handleRemoveFacilitator(idx)}
                              className="p-1 text-slate-400 hover:text-red-600 rounded transition-colors cursor-pointer"
                              title="Remove facilitator"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          <div className="sm:col-span-2">
                            <label className="block text-[11px] font-bold text-trace-ink mb-1">
                              Name <span className="text-red-500">*</span>
                            </label>
                            <input
                              type="text"
                              required
                              placeholder="e.g. Mr. Heminda Jayaweera"
                              value={fac.name}
                              onChange={(e) => handleFacilitatorChange(idx, 'name', e.target.value)}
                              className="w-full h-9 px-3 rounded-lg border border-trace-border text-xs focus:border-trace-royal outline-none"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold text-trace-ink mb-1">
                              Role Badge
                            </label>
                            <input
                              type="text"
                              placeholder="Session Lead"
                              value={fac.role}
                              onChange={(e) => handleFacilitatorChange(idx, 'role', e.target.value)}
                              className="w-full h-9 px-3 rounded-lg border border-trace-border text-xs focus:border-trace-royal outline-none"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-trace-ink mb-1">
                            Designation / Title
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Senior Architect & Industry Innovation Lead at TRACE Studio"
                            value={fac.designation}
                            onChange={(e) => handleFacilitatorChange(idx, 'designation', e.target.value)}
                            className="w-full h-9 px-3 rounded-lg border border-trace-border text-xs focus:border-trace-royal outline-none"
                          />
                        </div>

                        <div className="space-y-2 pt-0.5">
                          <div className="flex flex-wrap items-center gap-2">
                            {fac.avatar && (
                              <img
                                key={fac.avatar}
                                src={formatImageUrl(fac.avatar)}
                                alt={fac.name || 'Facilitator'}
                                className="w-10 h-10 rounded-full object-cover object-top border border-trace-line shrink-0 bg-trace-surface"
                                onError={handleImageError}
                              />
                            )}
                            <label
                              className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer border transition-colors shrink-0 ${
                                uploadingAvatarIdx !== null
                                  ? 'bg-trace-surface text-slate-400 border-trace-line cursor-not-allowed'
                                  : 'bg-trace-surface hover:bg-trace-surface text-trace-copy border-trace-line'
                              }`}
                            >
                              {uploadingAvatarIdx === idx ? (
                                <>
                                  <Loader2 className="w-3 h-3 animate-spin" />
                                  <span>Uploading...</span>
                                </>
                              ) : (
                                <>
                                  <Upload className="w-3 h-3 text-trace-royal" />
                                  <span>{fac.avatar ? 'Change Photo' : 'Upload Photo'}</span>
                                </>
                              )}
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => handleFacilitatorAvatarUpload(idx, e)}
                                disabled={uploadingAvatarIdx !== null}
                              />
                            </label>
                            <input
                              type="text"
                              placeholder="Or paste photo URL (https://...)"
                              value={fac.avatar}
                              onChange={(e) => handleFacilitatorChange(idx, 'avatar', e.target.value)}
                              className="flex-1 min-w-[160px] h-8 px-2.5 rounded-lg border border-trace-border text-[11px] focus:border-trace-royal outline-none bg-white"
                            />
                            {fac.avatar && (
                              <button
                                type="button"
                                onClick={() => {
                                  handleFacilitatorChange(idx, 'avatar', '');
                                  setAvatarUploadError({ idx: null, message: '' });
                                }}
                                className="text-[11px] font-semibold text-red-600 hover:underline cursor-pointer shrink-0"
                              >
                                Remove
                              </button>
                            )}
                          </div>

                          {avatarUploadError.idx === idx && avatarUploadError.message && (
                            <p className="text-red-600 text-[11px] font-semibold flex items-center gap-1.5">
                              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                              <span>{avatarUploadError.message}</span>
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Status & Capacity */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-trace-ink mb-1">Status</label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleFormChange}
                      className="w-full h-10 px-3 rounded-lg border border-trace-border text-xs focus:border-trace-royal outline-none bg-white"
                    >
                      <option value="Upcoming">Upcoming</option>
                      <option value="Ongoing">Ongoing</option>
                      <option value="Completed">Completed (Previous)</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-trace-ink mb-1">Display under</label>
                    <select
                      name="displaySection"
                      value={formData.displaySection}
                      onChange={handleFormChange}
                      className="w-full h-10 px-3 rounded-lg border border-trace-border text-xs focus:border-trace-royal outline-none bg-white"
                    >
                      <option value="Upcoming">Upcoming Workshops</option>
                      <option value="Previous">Previous Workshops</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-trace-ink mb-1">
                      Capacity (Seats)
                    </label>
                    <input
                      type="number"
                      min="1"
                      name="capacity"
                      placeholder="45"
                      value={formData.capacity}
                      onChange={handleFormChange}
                      className="w-full h-10 px-3 rounded-lg border border-trace-border text-xs focus:border-trace-royal outline-none"
                    />
                  </div>
                </div>

                {/* Online vs Physical Switch */}
                <div className="p-3.5 rounded-xl bg-trace-iris-tint border border-trace-line space-y-3">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="isOnline"
                      name="isOnline"
                      checked={formData.isOnline}
                      onChange={handleFormChange}
                      className="w-4 h-4 text-trace-royal rounded"
                    />
                    <label htmlFor="isOnline" className="text-xs font-bold text-trace-ink cursor-pointer">
                      This is an Online Virtual Session (Google Meet / Zoom)
                    </label>
                  </div>

                  {formData.isOnline ? (
                    <div>
                      <label className="block text-[11px] font-bold text-trace-ink mb-1">
                        Online Meeting Link
                      </label>
                      <input
                        type="url"
                        name="meetingLink"
                        placeholder="https://meet.google.com/xyz-abc-def"
                        value={formData.meetingLink}
                        onChange={handleFormChange}
                        className="w-full h-9 px-3 rounded-lg border border-trace-border text-xs focus:border-trace-royal outline-none"
                      />
                    </div>
                  ) : (
                    <div>
                      <label className="block text-[11px] font-bold text-trace-ink mb-1">
                        Physical Venue
                      </label>
                      <input
                        type="text"
                        name="venue"
                        placeholder="TRACE Expert City, Bay 07, Maradana"
                        value={formData.venue}
                        onChange={handleFormChange}
                        className="w-full h-9 px-3 rounded-lg border border-trace-border text-xs focus:border-trace-royal outline-none"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-trace-ink mb-1">
                    Topics Covered (Comma separated)
                  </label>
                  <input
                    type="text"
                    name="topicsCovered"
                    placeholder="e.g. Empathy Maps, Journey Mapping, Root Cause"
                    value={formData.topicsCovered}
                    onChange={handleFormChange}
                    className="w-full h-10 px-3 rounded-lg border border-trace-border text-xs focus:border-trace-royal outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-trace-ink mb-1">
                    Key Learning Outcomes (Comma separated)
                  </label>
                  <textarea
                    name="learningOutcomes"
                    rows={2}
                    placeholder="e.g. Formulate architectural blueprints, Practical design thinking skills"
                    value={formData.learningOutcomes}
                    onChange={handleFormChange}
                    className="w-full p-2.5 rounded-lg border border-trace-border text-xs focus:border-trace-royal outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-trace-ink mb-1">
                    Additional Instructions <span className="text-[11px] font-normal text-slate-400">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    name="additionalInstructions"
                    placeholder="e.g. Bring your laptop and charger"
                    value={formData.additionalInstructions}
                    onChange={handleFormChange}
                    className="w-full h-10 px-3 rounded-lg border border-trace-border text-xs focus:border-trace-royal outline-none"
                  />
                </div>

                {/* Cover Image Upload from Computer or URL */}
                <div className="p-4 rounded-xl bg-trace-iris-tint border border-trace-line space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-bold text-trace-ink">
                      Workshop Cover Image
                    </label>
                    <span className="text-[11px] text-trace-muted">Upload file or enter URL</span>
                  </div>

                  {/* Image Preview if available - Full Flyer Preview */}
                  {formData.coverImage && (
                    <div className="relative w-full rounded-xl overflow-hidden border border-trace-line bg-white group shadow-inner flex items-center justify-center p-2 min-h-[200px]">
                      <img
                        src={formatImageUrl(formData.coverImage)}
                        alt="Workshop Cover Preview"
                        className="w-full h-auto max-h-96 object-contain rounded-lg"
                        onError={handleImageError}
                        loading="lazy" decoding="async"
                      />
                      <span className="absolute bottom-2.5 left-3 text-[11px] font-bold text-white bg-black/60 px-2 py-0.5 rounded backdrop-blur-sm truncate max-w-[80%]">
                        {formData.coverImage}
                      </span>
                      <button
                        type="button"
                        onClick={() => setFormData((prev) => ({ ...prev, coverImage: '' }))}
                        className="absolute top-2.5 right-2.5 p-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold shadow-md transition-colors"
                        title="Remove Image"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  <div className="space-y-2">
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                      {/* Upload Button */}
                      <label className={`px-4 py-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-all shadow-xs shrink-0 ${uploadingCover
                        ? 'bg-trace-line text-trace-muted cursor-not-allowed'
                        : 'bg-trace-iris hover:bg-trace-iris-hover text-white'
                        }`}>
                        {uploadingCover ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Uploading from PC...</span>
                          </>
                        ) : (
                          <>
                            <Upload className="w-4 h-4" />
                            <span>Upload from Computer</span>
                          </>
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={handleCoverFileUpload}
                          disabled={uploadingCover}
                        />
                      </label>

                      <div className="flex-1 relative">
                        <input
                          type="text"
                          name="coverImage"
                          value={formData.coverImage}
                          onChange={handleFormChange}
                          placeholder="Or paste image URL (e.g. https://...)"
                          className="w-full h-10 px-3 rounded-lg border border-trace-border text-xs focus:border-trace-royal outline-none bg-white"
                        />
                      </div>
                    </div>

                    {uploadError && (
                      <p className="text-red-500 text-xs font-semibold flex items-center gap-1.5 pt-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{uploadError}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white border border-trace-line space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-trace-ink">Workshop Photo Album</label>
                    <p className="text-[11px] text-trace-muted mt-1">Choose multiple photos to add to this workshop’s album.</p>
                  </div>
                  {formData.albumImages?.length > 0 && (
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {formData.albumImages.map((image, idx) => (
                        <div key={`${image}-${idx}`} className="relative aspect-square rounded-lg overflow-hidden border border-trace-line">
                          <img src={formatImageUrl(image)} alt={`Workshop album photo ${idx + 1}`} className="w-full h-full object-cover" onError={handleImageError} />
                          <button type="button" onClick={() => setFormData((prev) => ({ ...prev, albumImages: prev.albumImages.filter((_, imageIdx) => imageIdx !== idx) }))} className="absolute top-1 right-1 p-1 rounded-md bg-red-600 text-white" aria-label={`Remove album photo ${idx + 1}`}>
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                  <label className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold cursor-pointer ${uploadingAlbum ? 'bg-trace-line text-trace-muted' : 'bg-trace-iris text-white hover:bg-trace-iris-hover'}`}>
                    {uploadingAlbum ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                    <span>{uploadingAlbum ? 'Uploading album…' : 'Add photos to album'}</span>
                    <input type="file" accept="image/*" multiple className="hidden" onChange={handleAlbumUpload} disabled={uploadingAlbum} />
                  </label>
                </div>

                <div>
                  <label htmlFor="workshop-youtube-url" className="block text-xs font-bold text-trace-ink mb-1.5">YouTube Workshop Video</label>
                  <input id="workshop-youtube-url" type="url" name="youtubeUrl" value={formData.youtubeUrl} onChange={handleFormChange} placeholder="Paste a YouTube video link" className="w-full h-10 px-3 rounded-lg border border-trace-border text-xs focus:border-trace-royal outline-none" />
                  <p className="text-[11px] text-trace-muted mt-1">Paste the YouTube link after the video is uploaded to YouTube.</p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-4 mt-6 border-t border-trace-line">
                  {errorMsg ? (
                    <div className="text-red-600 text-xs font-semibold flex items-center gap-1.5 truncate max-w-xs sm:max-w-md">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span className="truncate">{errorMsg}</span>
                    </div>
                  ) : (
                    <div />
                  )}
                  <div className="flex items-center gap-2.5 shrink-0 ml-auto">
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      className="px-4 py-2 rounded-lg bg-trace-surface hover:bg-trace-line text-xs font-bold text-trace-copy transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSaving || uploadingCover || uploadingAlbum || uploadingAvatarIdx !== null}
                      className="px-5 py-2 rounded-lg bg-trace-iris hover:bg-trace-iris-hover text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-sm transition-all hover:shadow cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSaving ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Saving...</span>
                        </>
                      ) : (
                        <>
                          <Save className="w-3.5 h-3.5" />
                          <span>{isEditing ? 'Update Workshop' : 'Create Workshop'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

