import React, { useState } from 'react';
import { Lock, Mail, ArrowRight, Building2, Eye, EyeOff } from 'lucide-react';

interface SuperAdminLoginProps {
  onLoginSuccess: () => void;
  onCancel: () => void;
}

export const SuperAdminLogin: React.FC<SuperAdminLoginProps> = ({ onLoginSuccess, onCancel }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would be a secure API call.
    if (password === '223Mcclyn...') {
      onLoginSuccess();
    } else {
      setError('Hatalı şifre!');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-surface-container-low w-full max-w-md p-8 rounded-[2rem] shadow-2xl border border-white/10 animate-in zoom-in-95 duration-300">
        <div className="flex flex-col items-center text-center space-y-4 mb-8">
          <div className="w-16 h-16 bg-primary/10 rounded-3xl flex items-center justify-center text-primary">
            <Lock className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-2xl font-headline font-black">Süper Admin Girişi</h2>
            <p className="text-sm text-on-surface-variant mt-1">Global kontrol merkezine erişim için şifre gereklidir.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-outline uppercase px-1">ŞİFRE</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5" />
              <input 
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoFocus
                className="w-full px-12 py-4 bg-surface-container-lowest border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                required
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface transition-colors"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>
          
          {error && <p className="text-xs text-error font-medium px-1 animate-in slide-in-from-top-2">{error}</p>}
          
          <div className="flex gap-3 pt-2">
            <button 
              type="button"
              onClick={onCancel}
              className="flex-1 py-4 bg-surface-container-high text-on-surface rounded-2xl font-bold text-sm hover:bg-surface-container-highest transition-all"
            >
              İptal
            </button>
            <button 
              type="submit"
              className="flex-1 py-4 bg-primary text-white rounded-2xl font-bold text-sm hover:opacity-90 transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
            >
              Giriş Yap <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
