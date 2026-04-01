import React from 'react';

interface AuthPageProps {
  email: string;
  setEmail: (email: string) => void;
  password: string;
  setPassword: (password: string) => void;
  handleEmailAuth: (e: React.FormEvent) => void;
  authError: string;
  onSuperAdminClick: () => void;
  onBackToLanding: () => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ 
  email, setEmail, password, setPassword, handleEmailAuth, 
  authError, onSuperAdminClick, onBackToLanding
}) => {
  return (
    <div className="flex min-h-screen bg-surface font-body text-on-surface antialiased overflow-hidden">
      {/* Left Side: Hero Image Section */}
      <div className="hidden lg:flex lg:w-3/5 relative overflow-hidden">
        <div className="absolute inset-0 z-10 bg-linear-to-r from-[rgba(25,28,30,0.4)] to-transparent"></div>
        <img 
          alt="Luxury Modern Architecture" 
          className="absolute inset-0 h-full w-full object-cover" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBO6jrtAaSdsGNuI3u3_SY-yDoxTwhR8Ya7kmkqBN46-TRA6xChujC-f6xeJVP3Eggzfck_ZTfpFB58hzePrjkdf3jgDjFvEj24ZDtsz1H59OciLmoI3p2NparjQgwsLn9N2LFX48bE7E4yEOW6d5UBPKGe58FB2_Nnmt5ksAxTWxDRLfVejMRXKDpO3mudFNPQTPmRYsFD7Tk7_4kjmDAqh79LF6KgYRJYEaNYfMWm1oEZ2lVNeu1ZC4B0XbmoSledMy5M1mUqdgNm"
          referrerPolicy="no-referrer"
        />
        <div className="relative z-20 flex flex-col justify-between p-16 w-full">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={onBackToLanding}>
            <span className="material-symbols-outlined text-primary-fixed text-4xl">domain</span>
            <span className="font-headline font-extrabold text-2xl tracking-tighter text-white">Aura Management</span>
          </div>
          <div className="max-w-xl">
            <h1 className="font-headline text-5xl font-bold text-white mb-6 leading-tight">
              Mülk Yönetiminde <br />
              <span className="text-primary-fixed">Yapay Zeka</span> Dönemi.
            </h1>
            <p className="text-white/80 text-lg font-light leading-relaxed max-w-md">
              Portföyünüzü akıllı algoritmalarla yönetin, verimliliği en üst seviyeye taşıyın.
            </p>
          </div>
          <div className="flex items-center space-x-4 text-white/60 text-sm">
            <span>© 2024 Aura Intelligence</span>
            <span className="h-1 w-1 bg-white/40 rounded-full"></span>
            <span>High-End Editorial Property Management</span>
          </div>
        </div>
      </div>

      {/* Right Side: Login Form Section */}
      <div className="w-full lg:w-2/5 flex flex-col justify-center items-center px-8 sm:px-16 lg:px-24 bg-surface-container-low relative">
        {/* Back Button */}
        <button 
          onClick={onBackToLanding}
          className="absolute top-8 left-8 lg:left-auto lg:right-8 flex items-center gap-2 text-xs font-bold text-outline hover:text-primary transition-colors"
        >
          <span className="material-symbols-outlined text-sm">arrow_back</span>
          Anasayfaya Dön
        </button>

        {/* Mobile Logo */}
        <div className="lg:hidden absolute top-20 left-8 flex items-center space-x-2">
          <span className="material-symbols-outlined text-primary text-3xl">domain</span>
          <span className="font-headline font-bold text-xl tracking-tighter">Aura Management</span>
        </div>
        
        <div className="w-full max-w-md space-y-10">
          <div className="space-y-3">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-on-surface">
              Yönetici Girişi
            </h2>
            <p className="text-on-surface-variant font-medium">Aura akıllı yönetim paneline hoş geldiniz.</p>
          </div>
          <form onSubmit={handleEmailAuth} className="space-y-6">
            <div className="space-y-5">
              <div className="space-y-2">
                <label className="font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant ml-1" htmlFor="email">
                  E-posta Adresi
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-xl">mail</span>
                  <input 
                    className="w-full bg-surface-container-lowest border-none rounded-xl py-4 pl-12 pr-4 text-on-surface placeholder:text-outline/50 focus:ring-2 focus:ring-primary/20 transition-all outline-none" 
                    id="email" 
                    name="email" 
                    placeholder="admin@auramgmt.com" 
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <label className="font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant" htmlFor="password">
                    Şifre
                  </label>
                  <a className="text-xs font-semibold text-primary hover:text-primary-container transition-colors" href="#">
                    Şifremi Unuttum
                  </a>
                </div>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-xl">lock</span>
                  <input 
                    className="w-full bg-surface-container-lowest border-none rounded-xl py-4 pl-12 pr-4 text-on-surface placeholder:text-outline/50 focus:ring-2 focus:ring-primary/20 transition-all outline-none" 
                    id="password" 
                    name="password" 
                    placeholder="••••••••" 
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button className="absolute right-4 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface transition-colors" type="button">
                    <span className="material-symbols-outlined text-xl">visibility</span>
                  </button>
                </div>
              </div>
            </div>
            {authError && <p className="text-xs text-error font-medium px-1">{authError}</p>}
            <div className="flex items-center space-x-2 px-1">
              <input className="rounded border-outline-variant text-primary focus:ring-primary/20 h-4 w-4" id="remember" type="checkbox" />
              <label className="text-sm text-on-surface-variant font-medium cursor-pointer" htmlFor="remember">Oturumu açık tut</label>
            </div>
            <button 
              className="w-full bg-primary hover:bg-primary-container text-white font-headline font-semibold py-4 rounded-xl transition-all duration-300 shadow-lg shadow-primary/10 active:scale-[0.98] flex justify-center items-center space-x-2" 
              type="submit"
            >
              <span>Giriş Yap</span>
              <span className="material-symbols-outlined text-lg">arrow_forward</span>
            </button>
          </form>

          <div className="pt-6 border-t border-outline-variant/10">
            <div className="bg-primary-fixed/30 p-4 rounded-xl flex items-start space-y-0 space-x-3">
              <span className="material-symbols-outlined text-primary text-xl mt-0.5">info</span>
              <p className="text-xs text-on-primary-fixed-variant leading-relaxed">
                Bu panel sadece yetkili <strong>Aura Management</strong> personeli içindir. Tüm aktiviteler güvenlik amacıyla kayıt altına alınmaktadır.
              </p>
            </div>
          </div>
        </div>
        {/* Language Selector Footer */}
        <div className="absolute bottom-8 flex space-x-6 text-xs font-medium text-outline">
          <button className="text-primary underline underline-offset-4 decoration-primary/30">Türkçe</button>
          <button className="hover:text-on-surface transition-colors">English</button>
          <button className="hover:text-on-surface transition-colors">Deutsch</button>
        </div>

        {/* Super Admin Hidden Entry */}
        <div className="absolute bottom-4 right-4 group">
          <button 
            onClick={onSuperAdminClick}
            className="opacity-0 group-hover:opacity-100 transition-all duration-500 cursor-pointer p-2 hover:bg-primary/5 rounded-full" 
            title="Süper Admin Girişi"
          >
            <span className="material-symbols-outlined text-[14px] text-primary/20 hover:text-primary transition-colors">shield_person</span>
          </button>
        </div>
      </div>
    </div>
  );
};
