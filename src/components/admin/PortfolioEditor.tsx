import React, { useState } from 'react';
import { PortfolioProject } from '../../types';
import { api } from '../../lib/api';
import { Plus, Trash2, Edit3, Save, Upload, Film, ArrowUp, ArrowDown } from 'lucide-react';

interface PortfolioEditorProps {
  projects: PortfolioProject[];
  onUpdateProjects: (updated: PortfolioProject[]) => void;
  onToast: (msg: string) => void;
}

const categoryList = ['Cinematography', 'Commercial', 'Music Video', 'Documentary'];

export const PortfolioEditor: React.FC<PortfolioEditorProps> = ({
  projects,
  onUpdateProjects,
  onToast,
}) => {
  const [editingItem, setEditingItem] = useState<Partial<PortfolioProject> | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    try {
      if (editingItem.id) {
        await api.updatePortfolioProject(editingItem.id, editingItem);
      } else {
        await api.addPortfolioProject(editingItem);
      }
      const full = await api.getContent();
      onUpdateProjects(full.portfolio_projects);
      setEditingItem(null);
      onToast('Portfolio project saved!');
    } catch (err: any) {
      alert('Save failed: ' + err.message);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this project from portfolio?')) return;
    try {
      await api.deletePortfolioProject(id);
      onUpdateProjects(projects.filter((p) => p.id !== id));
      onToast('Project deleted.');
    } catch (err: any) {
      alert('Delete failed: ' + err.message);
    }
  };

  const handleMove = async (index: number, direction: 'up' | 'down') => {
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= projects.length) return;

    const copy = [...projects];
    const temp = copy[index];
    copy[index] = copy[targetIdx];
    copy[targetIdx] = temp;

    const orderedIds = copy.map((p) => p.id);
    await api.reorderPortfolioProjects(orderedIds);
    onUpdateProjects(copy);
    onToast('Portfolio order saved!');
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await api.uploadImage(file);
      setEditingItem((prev) => ({ ...prev, thumbnail_url: url }));
      onToast('Thumbnail uploaded!');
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
          <h2 className="text-2xl font-black text-gray-950 tracking-tight">Portfolio Manager</h2>
          <p className="text-xs text-gray-500">Manage video portfolio films, thumbnails, client names, and video playback URLs.</p>
        </div>
        <button
          onClick={() =>
            setEditingItem({
              title: '',
              category: 'Cinematography',
              year: new Date().getFullYear(),
              thumbnail_url: '',
              description: '',
              video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
              client_name: '',
              featured: true,
              sort_order: projects.length + 1,
            })
          }
          className="bg-black text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4 text-orange-400" /> Add Portfolio Project
        </button>
      </div>

      {/* Edit Form */}
      {editingItem && (
        <form onSubmit={handleSave} className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-4">
          <h3 className="font-extrabold text-sm text-gray-900">
            {editingItem.id ? 'Edit Portfolio Project' : 'Add New Portfolio Project'}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Project Title *
              </label>
              <input
                type="text"
                required
                value={editingItem.title || ''}
                onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                placeholder="e.g. Aura Sound - Electric Beats"
                className="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2 text-sm font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Client / Brand Name
              </label>
              <input
                type="text"
                value={editingItem.client_name || ''}
                onChange={(e) => setEditingItem({ ...editingItem, client_name: e.target.value })}
                placeholder="e.g. Aura Records"
                className="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2 text-sm font-medium"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Category
              </label>
              <select
                value={editingItem.category || 'Cinematography'}
                onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                className="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2 text-xs font-medium"
              >
                {categoryList.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Production Year
              </label>
              <input
                type="number"
                value={editingItem.year || 2026}
                onChange={(e) => setEditingItem({ ...editingItem, year: Number(e.target.value) })}
                className="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2 text-sm font-medium"
              />
            </div>
          </div>

          {/* Thumbnail & Video URL */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Thumbnail URL
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={editingItem.thumbnail_url || ''}
                  onChange={(e) => setEditingItem({ ...editingItem, thumbnail_url: e.target.value })}
                  placeholder="https://..."
                  className="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2 text-xs font-mono"
                />
                <label className="cursor-pointer bg-black text-white text-xs font-bold px-3 py-2 rounded-xl shrink-0">
                  <Upload className="w-3.5 h-3.5" />
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Video Embed URL (YouTube/Vimeo) *
              </label>
              <input
                type="text"
                required
                value={editingItem.video_url || ''}
                onChange={(e) => setEditingItem({ ...editingItem, video_url: e.target.value })}
                placeholder="https://www.youtube.com/embed/..."
                className="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2 text-xs font-mono"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              Description
            </label>
            <textarea
              rows={2}
              value={editingItem.description || ''}
              onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
              className="w-full bg-white border border-gray-300 rounded-xl p-3 text-xs"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setEditingItem(null)}
              className="px-4 py-2 text-xs font-bold text-gray-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-black text-white font-bold text-xs px-5 py-2 rounded-xl flex items-center gap-1"
            >
              <Save className="w-3.5 h-3.5 text-orange-400" /> Save Project
            </button>
          </div>
        </form>
      )}

      {/* Projects List */}
      <div className="space-y-3">
        {projects.map((p, idx) => (
          <div
            key={p.id}
            className="flex items-center justify-between p-4 bg-gray-50/70 border border-gray-100 rounded-2xl hover:border-gray-200 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-12 rounded-lg bg-gray-900 overflow-hidden shrink-0">
                <img src={p.thumbnail_url} alt={p.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-sm text-gray-900">{p.title}</h4>
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded uppercase bg-orange-100 text-orange-700">
                    {p.category}
                  </span>
                  <span className="text-[10px] text-gray-400 font-bold">{p.year}</span>
                </div>
                <p className="text-xs text-gray-500 line-clamp-1">{p.description}</p>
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
                disabled={idx === projects.length - 1}
                onClick={() => handleMove(idx, 'down')}
                className="p-1.5 text-gray-500 hover:bg-gray-200 rounded-lg disabled:opacity-30"
              >
                <ArrowDown className="w-4 h-4" />
              </button>
              <button
                onClick={() => setEditingItem(p)}
                className="p-1.5 text-gray-700 hover:bg-gray-200 rounded-lg"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(p.id)}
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
