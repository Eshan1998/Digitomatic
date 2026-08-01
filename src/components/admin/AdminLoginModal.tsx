import React, { useState } from 'react';
import { api } from '../../lib/api';
import { Profile } from '../../types';
import { ShieldCheck, Lock, Mail, AlertCircle, Sparkles, KeyRound } from 'lucide-react';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (user: Profile) => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [email, setEmail] = useState('digitomatic2020@gmail.com');
  const [password, setPassword] = useState('digitomatic2020');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await api.login(email, password);
      if (res.success && res.user) {
        onSuccess(res.user);
        onClose();
      } else {
        setError(res.message || 'Invalid login credentials');
      }
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-2xl border border-gray-100 relative">
        <div className="text-center mb-6">
          <div className="w-14 h-14 bg-black text-orange-400 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-md">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h3 className="text-2xl font-black text-gray-950 tracking-tight">Admin Gate</h3>
          <p className="text-xs text-gray-500 mt-1">
            Access Digitomatic CMS to edit hero text, portfolio, features & settings.
          </p>
        </div>

        {/* Demo Hint Banner */}
        <div className="bg-orange-50 border border-orange-200 p-3.5 rounded-2xl mb-6 text-xs text-orange-900 font-medium">
          <div className="font-bold flex items-center gap-1.5 mb-1 text-orange-800">
            <KeyRound className="w-4 h-4 text-orange-600" /> Default Credentials:
          </div>
          <p>Email: <code className="bg-orange-100 px-1 py-0.5 rounded font-mono">digitomatic2020@gmail.com</code></p>
          <p>Password: <code className="bg-orange-100 px-1 py-0.5 rounded font-mono">digitomatic2020</code> or <code className="bg-orange-100 px-1 py-0.5 rounded font-mono">admin123</code></p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-xl text-xs flex items-center gap-2 mb-4">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-3.5 text-gray-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-sm font-medium focus:ring-2 focus:ring-black focus:bg-white outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3.5 top-3.5 text-gray-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-2.5 text-sm font-medium focus:ring-2 focus:ring-black focus:bg-white outline-none"
              />
            </div>
          </div>

          <div className="pt-2 flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="w-1/3 py-3 border border-gray-300 rounded-xl text-xs font-bold text-gray-700 hover:bg-gray-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="w-2/3 py-3 bg-black hover:bg-gray-800 text-white rounded-xl text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2"
            >
              {loading ? 'Authenticating...' : 'Unlock CMS Panel'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
