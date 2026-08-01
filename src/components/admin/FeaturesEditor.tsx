import React, { useState } from 'react';
import { Feature } from '../../types';
import { api } from '../../lib/api';
import { Plus, Trash2, Edit3, ArrowUp, ArrowDown, Save, Sparkles } from 'lucide-react';

interface FeaturesEditorProps {
  features: Feature[];
  onUpdateFeatures: (updated: Feature[]) => void;
  onToast: (msg: string) => void;
}

const colorOptions = ['orange', 'indigo', 'red', 'yellow', 'teal'];
const iconOptions = ['Sparkles', 'Camera', 'Zap', 'Clapperboard', 'Tv', 'Users', 'Film', 'Video', 'Star', 'Layers', 'Globe'];

export const FeaturesEditor: React.FC<FeaturesEditorProps> = ({
  features,
  onUpdateFeatures,
  onToast,
}) => {
  const [editingItem, setEditingItem] = useState<Partial<Feature> | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    try {
      if (editingItem.id) {
        await api.updateFeature(editingItem.id, editingItem);
      } else {
        await api.addFeature(editingItem);
      }
      const full = await api.getContent();
      onUpdateFeatures(full.features);
      setEditingItem(null);
      onToast('Feature saved!');
    } catch (err: any) {
      alert('Save failed: ' + err.message);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete feature card?')) return;
    try {
      await api.deleteFeature(id);
      onUpdateFeatures(features.filter((f) => f.id !== id));
      onToast('Feature removed.');
    } catch (err: any) {
      alert('Delete failed: ' + err.message);
    }
  };

  const handleMove = async (index: number, direction: 'up' | 'down') => {
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= features.length) return;

    const copy = [...features];
    const temp = copy[index];
    copy[index] = copy[targetIdx];
    copy[targetIdx] = temp;

    const orderedIds = copy.map((f) => f.id);
    await api.reorderFeatures(orderedIds);
    onUpdateFeatures(copy);
    onToast('Order saved!');
  };

  return (
    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
      <div className="flex items-center justify-between pb-6 border-b border-gray-100">
        <div>
          <h2 className="text-2xl font-black text-gray-950 tracking-tight">Feature Cards Manager</h2>
          <p className="text-xs text-gray-500">Manage the 6 core studio features, icon badges, accent colors, and descriptions.</p>
        </div>
        <button
          onClick={() =>
            setEditingItem({
              title: '',
              description: '',
              icon: 'Sparkles',
              accent_color: 'orange',
              sort_order: features.length + 1,
            })
          }
          className="bg-black hover:bg-gray-800 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4 text-orange-400" /> Add Feature Card
        </button>
      </div>

      {/* Edit Form */}
      {editingItem && (
        <form onSubmit={handleSave} className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-4">
          <h3 className="font-extrabold text-sm text-gray-900">
            {editingItem.id ? 'Edit Feature Card' : 'Add New Feature Card'}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Feature Title *
              </label>
              <input
                type="text"
                required
                value={editingItem.title || ''}
                onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                placeholder="e.g. Increased Brand Awareness"
                className="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2 text-sm font-bold"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Lucide Icon
                </label>
                <select
                  value={editingItem.icon || 'Sparkles'}
                  onChange={(e) => setEditingItem({ ...editingItem, icon: e.target.value })}
                  className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-xs font-medium"
                >
                  {iconOptions.map((i) => (
                    <option key={i} value={i}>{i}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Accent Color
                </label>
                <select
                  value={editingItem.accent_color || 'orange'}
                  onChange={(e) => setEditingItem({ ...editingItem, accent_color: e.target.value })}
                  className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 text-xs font-medium"
                >
                  {colorOptions.map((c) => (
                    <option key={c} value={c}>{c.toUpperCase()}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              Short Description *
            </label>
            <textarea
              required
              rows={2}
              value={editingItem.description || ''}
              onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
              className="w-full bg-white border border-gray-300 rounded-xl p-3 text-xs font-medium"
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
              <Save className="w-3.5 h-3.5 text-orange-400" /> Save Feature
            </button>
          </div>
        </form>
      )}

      {/* List */}
      <div className="space-y-3">
        {features.map((feat, idx) => (
          <div
            key={feat.id}
            className="flex items-center justify-between p-4 bg-gray-50/70 border border-gray-100 rounded-2xl hover:border-gray-200 transition-colors"
          >
            <div className="flex items-center gap-4">
              <span className="w-8 h-8 rounded-xl bg-gray-200 text-gray-800 font-bold text-xs flex items-center justify-center shrink-0">
                0{feat.sort_order}
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-sm text-gray-900">{feat.title}</h4>
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded uppercase bg-gray-200 text-gray-700">
                    {feat.accent_color}
                  </span>
                </div>
                <p className="text-xs text-gray-500 line-clamp-1">{feat.description}</p>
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
                disabled={idx === features.length - 1}
                onClick={() => handleMove(idx, 'down')}
                className="p-1.5 text-gray-500 hover:bg-gray-200 rounded-lg disabled:opacity-30"
              >
                <ArrowDown className="w-4 h-4" />
              </button>
              <button
                onClick={() => setEditingItem(feat)}
                className="p-1.5 text-gray-700 hover:bg-gray-200 rounded-lg"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(feat.id)}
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
