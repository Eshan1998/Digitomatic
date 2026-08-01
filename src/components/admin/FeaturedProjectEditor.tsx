import React, { useState } from 'react';
import { FeaturedProject, TimelineStep } from '../../types';
import { api } from '../../lib/api';
import { Save, Upload, Plus, Trash2 } from 'lucide-react';

interface FeaturedProjectEditorProps {
  project: FeaturedProject;
  onUpdate: (updated: FeaturedProject) => void;
  onToast: (msg: string) => void;
}

export const FeaturedProjectEditor: React.FC<FeaturedProjectEditorProps> = ({
  project,
  onUpdate,
  onToast,
}) => {
  const [formData, setFormData] = useState<FeaturedProject>({ ...project });
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const updated = await api.updateFeaturedProject(formData);
      onUpdate(updated);
      onToast('Featured project timeline saved!');
    } catch (err: any) {
      alert('Save failed: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await api.uploadImage(file);
      setFormData((prev) => ({ ...prev, image_url: url }));
      onToast('Project image uploaded!');
    } catch (err: any) {
      alert('Upload failed: ' + err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleUpdateStep = (idx: number, field: keyof TimelineStep, val: any) => {
    const copy = [...(formData.timeline || [])];
    copy[idx] = { ...copy[idx], [field]: val };
    setFormData({ ...formData, timeline: copy });
  };

  const handleAddStep = () => {
    const newStep: TimelineStep = {
      step_number: (formData.timeline?.length || 0) + 1,
      icon: 'Film',
      title: 'New Production Phase',
      description: 'Phase details here',
    };
    setFormData({ ...formData, timeline: [...(formData.timeline || []), newStep] });
  };

  const handleDeleteStep = (idx: number) => {
    const copy = formData.timeline.filter((_, i) => i !== idx);
    setFormData({ ...formData, timeline: copy });
  };

  return (
    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
      <div className="flex items-center justify-between pb-6 border-b border-gray-100">
        <div>
          <h2 className="text-2xl font-black text-gray-950 tracking-tight">Featured Project & Timeline</h2>
          <p className="text-xs text-gray-500">Manage the "Coming Soon Projects" cover image, trailer URL, and 3-step production timeline.</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div>
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
            Featured Project Heading *
          </label>
          <input
            type="text"
            required
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="e.g. Coming Soon Projects Movie"
            className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-sm font-bold"
          />
        </div>

        {/* Image Upload */}
        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">
            Cover Image
          </label>
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-40 h-24 rounded-xl overflow-hidden bg-gray-200 border border-gray-300 shrink-0">
              {formData.image_url ? (
                <img src={formData.image_url} alt="Cover" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">No Image</div>
              )}
            </div>

            <div className="flex-1 w-full space-y-3">
              <input
                type="text"
                value={formData.image_url}
                onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                placeholder="Image URL..."
                className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2 text-xs font-mono"
              />

              <label className="cursor-pointer inline-flex items-center gap-2 bg-black text-white text-xs font-bold px-4 py-2 rounded-xl">
                <Upload className="w-4 h-4" />
                {uploading ? 'Uploading...' : 'Upload Cover Image'}
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            </div>
          </div>
        </div>

        {/* Video Trailer URL */}
        <div>
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
            Teaser Video Embed URL (YouTube/Vimeo)
          </label>
          <input
            type="text"
            value={formData.video_url || ''}
            onChange={(e) => setFormData({ ...formData, video_url: e.target.value })}
            placeholder="e.g. https://www.youtube.com/embed/dQw4w9WgXcQ"
            className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-xs font-mono"
          />
        </div>

        {/* Timeline Steps Editor */}
        <div className="space-y-4 pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-gray-900 uppercase tracking-wider">
              Production Timeline Steps
            </h3>
            <button
              type="button"
              onClick={handleAddStep}
              className="text-xs font-bold text-black hover:text-orange-600 flex items-center gap-1"
            >
              <Plus className="w-4 h-4" /> Add Step
            </button>
          </div>

          {formData.timeline?.map((step, idx) => (
            <div key={idx} className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-500">Step 0{idx + 1}</span>
                <button
                  type="button"
                  onClick={() => handleDeleteStep(idx)}
                  className="text-red-600 text-xs font-semibold flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remove
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={step.title}
                  onChange={(e) => handleUpdateStep(idx, 'title', e.target.value)}
                  placeholder="Phase Title (e.g. Pre-Production)"
                  className="bg-white border border-gray-300 rounded-xl px-3 py-2 text-xs font-bold"
                />
                <input
                  type="text"
                  value={step.icon}
                  onChange={(e) => handleUpdateStep(idx, 'icon', e.target.value)}
                  placeholder="Icon Name (e.g. FileText, Video, Film)"
                  className="bg-white border border-gray-300 rounded-xl px-3 py-2 text-xs font-mono"
                />
              </div>

              <textarea
                rows={2}
                value={step.description}
                onChange={(e) => handleUpdateStep(idx, 'description', e.target.value)}
                placeholder="Step description..."
                className="w-full bg-white border border-gray-300 rounded-xl p-3 text-xs"
              />
            </div>
          ))}
        </div>

        <div className="pt-4 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="bg-black text-white font-bold text-sm px-8 py-3.5 rounded-2xl flex items-center gap-2"
          >
            <Save className="w-4 h-4 text-orange-400" />
            {saving ? 'Saving...' : 'Save Featured Project'}
          </button>
        </div>
      </form>
    </div>
  );
};
