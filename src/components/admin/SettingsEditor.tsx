import React, { useState } from 'react';
import { SiteSettings } from '../../types';
import { api } from '../../lib/api';
import { Save, Upload, Database, RefreshCw, Key, CheckCircle2 } from 'lucide-react';
import { isSupabaseConfigured } from '../../lib/supabaseClient';

interface SettingsEditorProps {
  settings: SiteSettings;
  onUpdateSettings: (updated: SiteSettings) => void;
  onToast: (msg: string) => void;
}

export const SettingsEditor: React.FC<SettingsEditorProps> = ({
  settings,
  onUpdateSettings,
  onToast,
}) => {
  const [formData, setFormData] = useState<SiteSettings>({ ...settings });
  const [saving, setSaving] = useState(false);

  const [supabaseUrl, setSupabaseUrl] = useState(
    localStorage.getItem('digitomatic_supabase_url') || ''
  );
  const [supabaseKey, setSupabaseKey] = useState(
    localStorage.getItem('digitomatic_supabase_key') || ''
  );

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const updated = await api.updateSettings(formData);
      onUpdateSettings(updated);
      onToast('Studio settings saved!');
    } catch (err: any) {
      alert('Save failed: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveSupabaseConfig = () => {
    if (supabaseUrl && supabaseKey) {
      localStorage.setItem('digitomatic_supabase_url', supabaseUrl);
      localStorage.setItem('digitomatic_supabase_key', supabaseKey);
      onToast('Supabase connection saved! Reloading...');
      setTimeout(() => window.location.reload(), 1000);
    } else {
      localStorage.removeItem('digitomatic_supabase_url');
      localStorage.removeItem('digitomatic_supabase_key');
      onToast('Cleared custom Supabase config.');
    }
  };

  const handleResetToDefaultSeed = async () => {
    if (confirm('Are you sure you want to reset all studio content back to initial default seed values?')) {
      await api.resetToSeed();
      const fresh = await api.getContent();
      onUpdateSettings(fresh.site_settings);
      onToast('Database reset to default seed!');
      setTimeout(() => window.location.reload(), 1000);
    }
  };

  return (
    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-8">
      <div>
        <h2 className="text-2xl font-black text-gray-950 tracking-tight">Studio Settings</h2>
        <p className="text-xs text-gray-500">Manage studio name, contact info, address, social links & database sync.</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
              Studio Name *
            </label>
            <input
              type="text"
              required
              value={formData.studio_name}
              onChange={(e) => setFormData({ ...formData, studio_name: e.target.value })}
              className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-sm font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
              Tagline
            </label>
            <input
              type="text"
              value={formData.tagline}
              onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
              className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-sm font-medium"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
              Contact Email *
            </label>
            <input
              type="email"
              required
              value={formData.contact_email}
              onChange={(e) => setFormData({ ...formData, contact_email: e.target.value })}
              className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-sm font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
              Contact Phone
            </label>
            <input
              type="text"
              value={formData.contact_phone}
              onChange={(e) => setFormData({ ...formData, contact_phone: e.target.value })}
              className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-sm font-medium"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
            Studio Physical Address *
          </label>
          <input
            type="text"
            required
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-sm font-bold"
          />
        </div>

        {/* Social Links */}
        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-4">
          <h3 className="font-extrabold text-xs text-gray-700 uppercase tracking-wider">
            Social Media Handles
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-medium">
            <input
              type="text"
              value={formData.social_links?.instagram || ''}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  social_links: { ...formData.social_links, instagram: e.target.value },
                })
              }
              placeholder="Instagram URL"
              className="bg-white border border-gray-300 rounded-xl px-3 py-2"
            />
            <input
              type="text"
              value={formData.social_links?.youtube || ''}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  social_links: { ...formData.social_links, youtube: e.target.value },
                })
              }
              placeholder="YouTube URL"
              className="bg-white border border-gray-300 rounded-xl px-3 py-2"
            />
            <input
              type="text"
              value={formData.social_links?.vimeo || ''}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  social_links: { ...formData.social_links, vimeo: e.target.value },
                })
              }
              placeholder="Vimeo URL"
              className="bg-white border border-gray-300 rounded-xl px-3 py-2"
            />
            <input
              type="text"
              value={formData.social_links?.linkedin || ''}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  social_links: { ...formData.social_links, linkedin: e.target.value },
                })
              }
              placeholder="LinkedIn URL"
              className="bg-white border border-gray-300 rounded-xl px-3 py-2"
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="bg-black text-white font-bold text-sm px-8 py-3 rounded-2xl flex items-center gap-2"
          >
            <Save className="w-4 h-4 text-orange-400" /> Save Studio Info
          </button>
        </div>
      </form>

      {/* Supabase External Connection Config */}
      <div className="pt-8 border-t border-gray-200 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-indigo-600" />
            <h3 className="font-extrabold text-base text-gray-900">Supabase Backend Configuration</h3>
          </div>
          {isSupabaseConfigured() ? (
            <span className="text-xs bg-green-100 text-green-800 font-bold px-3 py-1 rounded-full flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Connected to External Supabase
            </span>
          ) : (
            <span className="text-xs bg-gray-100 text-gray-600 font-bold px-3 py-1 rounded-full">
              Using Built-In Express Persistent Engine
            </span>
          )}
        </div>

        <p className="text-xs text-gray-600 leading-relaxed">
          This application automatically persists content via our full-stack Node/Express engine. Optionally enter your own Supabase project credentials below to connect directly to your live Supabase database instance.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              Supabase Project URL
            </label>
            <input
              type="text"
              value={supabaseUrl}
              onChange={(e) => setSupabaseUrl(e.target.value)}
              placeholder="https://xyz.supabase.co"
              className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3.5 py-2 text-xs font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              Supabase Anon Key
            </label>
            <input
              type="password"
              value={supabaseKey}
              onChange={(e) => setSupabaseKey(e.target.value)}
              placeholder="eyJhbG..."
              className="w-full bg-gray-50 border border-gray-300 rounded-xl px-3.5 py-2 text-xs font-mono"
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={handleResetToDefaultSeed}
            className="text-xs font-bold text-red-600 hover:bg-red-50 px-3 py-2 rounded-xl flex items-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Reset Site Data to Seed
          </button>

          <button
            type="button"
            onClick={handleSaveSupabaseConfig}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow"
          >
            Save Supabase Sync Keys
          </button>
        </div>
      </div>
    </div>
  );
};
