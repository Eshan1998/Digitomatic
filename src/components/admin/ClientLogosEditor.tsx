import React, { useState } from 'react';
import { ClientLogo } from '../../types';
import { api } from '../../lib/api';
import { Plus, Trash2, Edit3, ArrowUp, ArrowDown, Save, Upload, Check } from 'lucide-react';

interface ClientLogosEditorProps {
  logos: ClientLogo[];
  onUpdateLogos: (updated: ClientLogo[]) => void;
  onToast: (msg: string) => void;
}

export const ClientLogosEditor: React.FC<ClientLogosEditorProps> = ({
  logos,
  onUpdateLogos,
  onToast,
}) => {
  const [editingItem, setEditingItem] = useState<Partial<ClientLogo> | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    try {
      if (editingItem.id) {
        await api.updateClientLogo(editingItem.id, editingItem);
      } else {
        await api.addClientLogo(editingItem);
      }
      const fullContent = await api.getContent();
      onUpdateLogos(fullContent.client_logos);
      setEditingItem(null);
      onToast('Client logo saved!');
    } catch (err: any) {
      alert('Save failed: ' + err.message);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this client logo?')) return;
    try {
      await api.deleteClientLogo(id);
      onUpdateLogos(logos.filter((l) => l.id !== id));
      onToast('Client logo removed.');
    } catch (err: any) {
      alert('Delete failed: ' + err.message);
    }
  };

  const handleMove = async (index: number, direction: 'up' | 'down') => {
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= logos.length) return;

    const newLogos = [...logos];
    const temp = newLogos[index];
    newLogos[index] = newLogos[targetIdx];
    newLogos[targetIdx] = temp;

    // re-assign sort_order
    const orderedIds = newLogos.map((l) => l.id);
    await api.reorderClientLogos(orderedIds);
    onUpdateLogos(newLogos);
    onToast('Order updated!');
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await api.uploadImage(file);
      setEditingItem((prev) => ({ ...prev, logo_url: url }));
      onToast('Logo image uploaded!');
    } catch (err: any) {
      alert('Upload failed: ' + err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
      <div className="flex items-center justify-between pb-6 border-b border-gray-100">
        <div>
          <h2 className="text-2xl font-black text-gray-950 tracking-tight">Client Logos Manager</h2>
          <p className="text-xs text-gray-500">Add, edit, or reorder partner & client brand logos displayed on the site.</p>
        </div>
        <button
          onClick={() => setEditingItem({ name: '', logo_url: '', sort_order: logos.length + 1 })}
          className="bg-black hover:bg-gray-800 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4 text-orange-400" /> Add Client Logo
        </button>
      </div>

      {/* Edit Form Modal */}
      {editingItem && (
        <form onSubmit={handleSave} className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-4">
          <h3 className="font-extrabold text-sm text-gray-900">
            {editingItem.id ? 'Edit Client Logo' : 'Add New Client Logo'}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Client / Brand Name *
              </label>
              <input
                type="text"
                required
                value={editingItem.name || ''}
                onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                placeholder="e.g. Netflix, Red Bull, Sony"
                className="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2 text-sm font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Logo Image URL or Upload
              </label>
              <input
                type="text"
                value={editingItem.logo_url || ''}
                onChange={(e) => setEditingItem({ ...editingItem, logo_url: e.target.value })}
                placeholder="https://... or SVG URL"
                className="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2 text-xs font-mono"
              />
            </div>
          </div>

          <div className="flex items-center gap-4 pt-2">
            <label className="cursor-pointer bg-gray-200 hover:bg-gray-300 text-gray-800 text-xs font-bold px-3.5 py-2 rounded-xl flex items-center gap-1.5">
              <Upload className="w-3.5 h-3.5" />
              {uploading ? 'Uploading...' : 'Upload Logo SVG/PNG'}
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>

            <div className="flex-1" />

            <button
              type="button"
              onClick={() => setEditingItem(null)}
              className="px-4 py-2 text-xs font-bold text-gray-600 hover:text-black"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-black text-white font-bold text-xs px-5 py-2 rounded-xl flex items-center gap-1"
            >
              <Save className="w-3.5 h-3.5 text-orange-400" /> Save Logo
            </button>
          </div>
        </form>
      )}

      {/* Logos List */}
      <div className="space-y-3">
        {logos.map((logo, idx) => (
          <div
            key={logo.id}
            className="flex items-center justify-between p-4 bg-gray-50/70 border border-gray-100 rounded-2xl hover:border-gray-200 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-10 bg-white rounded-lg border border-gray-200 p-1 flex items-center justify-center">
                {logo.logo_url ? (
                  <img src={logo.logo_url} alt={logo.name} className="max-h-full max-w-full object-contain" referrerPolicy="no-referrer" />
                ) : (
                  <span className="text-xs font-bold">{logo.name}</span>
                )}
              </div>
              <div>
                <h4 className="font-bold text-sm text-gray-900">{logo.name}</h4>
                <p className="text-[11px] text-gray-400 font-mono">{logo.logo_url || 'Text logo'}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                disabled={idx === 0}
                onClick={() => handleMove(idx, 'up')}
                className="p-1.5 text-gray-500 hover:bg-gray-200 rounded-lg disabled:opacity-30"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
              <button
                disabled={idx === logos.length - 1}
                onClick={() => handleMove(idx, 'down')}
                className="p-1.5 text-gray-500 hover:bg-gray-200 rounded-lg disabled:opacity-30"
              >
                <ArrowDown className="w-4 h-4" />
              </button>
              <button
                onClick={() => setEditingItem(logo)}
                className="p-1.5 text-gray-700 hover:bg-gray-200 rounded-lg"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(logo.id)}
                className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
