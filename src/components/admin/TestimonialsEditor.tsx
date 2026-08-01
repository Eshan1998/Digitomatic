import React, { useState } from 'react';
import { Testimonial } from '../../types';
import { api } from '../../lib/api';
import { Plus, Trash2, Edit3, Save, Star } from 'lucide-react';

interface TestimonialsEditorProps {
  testimonials: Testimonial[];
  onUpdateTestimonials: (updated: Testimonial[]) => void;
  onToast: (msg: string) => void;
}

export const TestimonialsEditor: React.FC<TestimonialsEditorProps> = ({
  testimonials,
  onUpdateTestimonials,
  onToast,
}) => {
  const [editingItem, setEditingItem] = useState<Partial<Testimonial> | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    try {
      if (editingItem.id) {
        await api.updateTestimonial(editingItem.id, editingItem);
      } else {
        await api.addTestimonial(editingItem);
      }
      const full = await api.getContent();
      onUpdateTestimonials(full.testimonials);
      setEditingItem(null);
      onToast('Testimonial saved!');
    } catch (err: any) {
      alert('Save failed: ' + err.message);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete testimonial?')) return;
    try {
      await api.deleteTestimonial(id);
      onUpdateTestimonials(testimonials.filter((t) => t.id !== id));
      onToast('Testimonial removed.');
    } catch (err: any) {
      alert('Delete failed: ' + err.message);
    }
  };

  return (
    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
      <div className="flex items-center justify-between pb-6 border-b border-gray-100">
        <div>
          <h2 className="text-2xl font-black text-gray-950 tracking-tight">Testimonials Manager</h2>
          <p className="text-xs text-gray-500">Manage client feedback, ratings, roles, and project titles.</p>
        </div>
        <button
          onClick={() =>
            setEditingItem({
              client_name: '',
              role_company: '',
              quote: '',
              rating: 5,
              project_title: '',
            })
          }
          className="bg-black text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4 text-orange-400" /> Add Testimonial
        </button>
      </div>

      {/* Edit Form */}
      {editingItem && (
        <form onSubmit={handleSave} className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-4">
          <h3 className="font-extrabold text-sm text-gray-900">
            {editingItem.id ? 'Edit Testimonial' : 'Add New Testimonial'}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Client Name *
              </label>
              <input
                type="text"
                required
                value={editingItem.client_name || ''}
                onChange={(e) => setEditingItem({ ...editingItem, client_name: e.target.value })}
                className="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2 text-sm font-bold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Role & Company
              </label>
              <input
                type="text"
                value={editingItem.role_company || ''}
                onChange={(e) => setEditingItem({ ...editingItem, role_company: e.target.value })}
                placeholder="e.g. Creative Lead, Apex Media"
                className="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2 text-sm font-medium"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              Review Quote *
            </label>
            <textarea
              required
              rows={3}
              value={editingItem.quote || ''}
              onChange={(e) => setEditingItem({ ...editingItem, quote: e.target.value })}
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
              <Save className="w-3.5 h-3.5 text-orange-400" /> Save Testimonial
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="flex items-center justify-between p-4 bg-gray-50/70 border border-gray-100 rounded-2xl"
          >
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-sm text-gray-900">{t.client_name}</h4>
                <span className="text-xs text-gray-500">({t.role_company})</span>
              </div>
              <p className="text-xs text-gray-600 italic line-clamp-1 mt-0.5">"{t.quote}"</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setEditingItem(t)}
                className="p-1.5 text-gray-700 hover:bg-gray-200 rounded-lg"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(t.id)}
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
