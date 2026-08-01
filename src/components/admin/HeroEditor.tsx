import React, { useState } from 'react';
import { HeroContent } from '../../types';
import { api } from '../../lib/api';
import { Save, Upload, Sparkles, CheckCircle } from 'lucide-react';

interface HeroEditorProps {
  hero: HeroContent;
  onUpdate: (updated: HeroContent) => void;
  onToast: (msg: string) => void;
}

export const HeroEditor: React.FC<HeroEditorProps> = ({ hero, onUpdate, onToast }) => {
  const [formData, setFormData] = useState<HeroContent>({ ...hero });
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const updated = await api.updateHero(formData);
      onUpdate(updated);
      onToast('Hero section saved successfully!');
    } catch (err: any) {
      alert('Error saving hero section: ' + err.message);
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
      onToast('Hero image uploaded!');
    } catch (err: any) {
      alert('Upload failed: ' + err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between pb-6 mb-6 border-b border-gray-100">
        <div>
          <h2 className="text-2xl font-black text-gray-950 tracking-tight">Hero Section Manager</h2>
          <p className="text-xs text-gray-500">Manage headline, subtext paragraph, hero videographer photo, and call-to-actions.</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div>
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
            Hero Badge Text
          </label>
          <input
            type="text"
            value={formData.badge_text || ''}
            onChange={(e) => setFormData({ ...formData, badge_text: e.target.value })}
            placeholder="e.g. ★ Award-Winning Studio"
            className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-black outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
            Main Headline *
          </label>
          <textarea
            required
            rows={2}
            value={formData.headline}
            onChange={(e) => setFormData({ ...formData, headline: e.target.value })}
            placeholder="e.g. Special Video for Your Project"
            className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-4 text-base font-bold text-gray-900 focus:ring-2 focus:ring-black outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
            Subtext Paragraph *
          </label>
          <textarea
            required
            rows={3}
            value={formData.subtext}
            onChange={(e) => setFormData({ ...formData, subtext: e.target.value })}
            className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-4 text-sm text-gray-700 focus:ring-2 focus:ring-black outline-none"
          />
        </div>

        {/* Image Upload & URL */}
        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">
            Hero Videographer / Studio Image
          </label>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-36 h-28 rounded-2xl overflow-hidden bg-gray-200 border border-gray-300 shrink-0">
              {formData.image_url ? (
                <img src={formData.image_url} alt="Hero preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">No Image</div>
              )}
            </div>

            <div className="flex-1 w-full space-y-3">
              <input
                type="text"
                value={formData.image_url}
                onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                placeholder="Image URL or upload file below..."
                className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-xs font-mono text-gray-800"
              />

              <label className="cursor-pointer inline-flex items-center gap-2 bg-black hover:bg-gray-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-colors">
                <Upload className="w-4 h-4" />
                {uploading ? 'Uploading...' : 'Upload Image File'}
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
              Primary CTA Label
            </label>
            <input
              type="text"
              value={formData.cta_label}
              onChange={(e) => setFormData({ ...formData, cta_label: e.target.value })}
              className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-sm font-medium"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
              Primary CTA Link Target
            </label>
            <input
              type="text"
              value={formData.cta_link}
              onChange={(e) => setFormData({ ...formData, cta_link: e.target.value })}
              className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-sm font-medium"
            />
          </div>
        </div>

        <div className="pt-4 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="bg-black hover:bg-gray-800 text-white font-bold text-sm px-8 py-3.5 rounded-2xl shadow-md transition-all flex items-center gap-2"
          >
            <Save className="w-4 h-4 text-orange-400" />
            {saving ? 'Saving Changes...' : 'Save Hero Content'}
          </button>
        </div>
      </form>
    </div>
  );
};
