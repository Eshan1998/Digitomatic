import React, { useState } from 'react';
import { api } from '../../lib/api';
import { Upload, Copy, Check, Image as ImageIcon } from 'lucide-react';

interface MediaLibraryProps {
  mediaAssets: string[];
  onToast: (msg: string) => void;
}

export const MediaLibrary: React.FC<MediaLibraryProps> = ({ mediaAssets, onToast }) => {
  const [uploading, setUploading] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await api.uploadImage(file);
      onToast('Image uploaded to media library!');
    } catch (err: any) {
      alert('Upload failed: ' + err.message);
    } finally {
      setUploading(false);
    }
  };

  const copyToClipboard = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    onToast('URL copied to clipboard!');
    setTimeout(() => setCopiedUrl(null), 2000);
  };

  return (
    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
      <div className="flex items-center justify-between pb-6 border-b border-gray-100">
        <div>
          <h2 className="text-2xl font-black text-gray-950 tracking-tight">Media Library & Storage</h2>
          <p className="text-xs text-gray-500">Upload studio photography, project banners, and client logos to obtain asset URLs.</p>
        </div>

        <label className="cursor-pointer bg-black text-white font-bold text-xs px-5 py-2.5 rounded-xl flex items-center gap-2 shadow hover:bg-gray-800 transition-colors">
          <Upload className="w-4 h-4 text-orange-400" />
          {uploading ? 'Uploading...' : 'Upload New Media'}
          <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
        </label>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {mediaAssets.map((assetUrl, idx) => (
          <div
            key={idx}
            className="group relative bg-gray-100 rounded-2xl overflow-hidden aspect-[4/3] border border-gray-200 shadow-sm"
          >
            <img
              src={assetUrl}
              alt={`Asset ${idx}`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2 text-center">
              <button
                onClick={() => copyToClipboard(assetUrl)}
                className="bg-white text-black font-bold text-xs px-3 py-1.5 rounded-xl shadow flex items-center gap-1"
              >
                {copiedUrl === assetUrl ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-green-600" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Copy Link
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      {mediaAssets.length === 0 && (
        <div className="text-center py-12 bg-gray-50 rounded-2xl border border-gray-200">
          <ImageIcon className="w-10 h-10 text-gray-300 mx-auto mb-2" />
          <p className="text-xs text-gray-500">No custom uploaded images yet.</p>
        </div>
      )}
    </div>
  );
};
