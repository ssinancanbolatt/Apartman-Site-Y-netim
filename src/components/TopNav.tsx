import React, { useState } from 'react';
import { Search, Bell, Settings, Menu, X, LayoutDashboard, Building2, Wallet, ReceiptText, CreditCard, AlertTriangle, Bot, LogOut, ShieldCheck } from 'lucide-react';
import { Screen } from '../types';
import { cn } from '../lib/utils';

interface TopNavProps {
  title: string;
  onNavigate: (screen: Screen) => void;
  activeScreen: Screen;
  isSuperAdmin?: boolean;
  onLogout: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({ title, onNavigate, activeScreen, isSuperAdmin, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    ...(isSuperAdmin ? [
      { id: 'super-admin', label: 'Global Kontrol', icon: ShieldCheck },
      { id: 'super-admin-sites', label: 'Tüm Siteler', icon: Building2 },
      { id: 'super-admin-apartments', label: 'Tüm Daireler', icon: LayoutDashboard },
      { id: 'super-admin-payments', label: 'Global Finans', icon: Wallet },
    ] : [
      { id: 'dashboard', label: 'Panel', icon: LayoutDashboard },
      { id: 'apartments', label: 'Daireler', icon: Building2 },
      { id: 'payments', label: 'Aidatlar', icon: Wallet },
      { id: 'invoices', label: 'Faturalar', icon: ReceiptText },
      { id: 'expenses', label: 'Giderler', icon: CreditCard },
      { id: 'complaints', label: 'Şikayetler', icon: AlertTriangle },
    ]),
    { id: 'ai-assistant', label: 'AI Asistanı', icon: Bot },
    { id: 'settings', label: 'Ayarlar', icon: Settings },
  ] as const;

  return (
    <header className="flex justify-between items-center w-full px-4 md:px-8 py-4 bg-surface sticky top-0 z-40 border-b border-surface-container-highest md:border-none">
      <div className="flex items-center gap-4 md:gap-8 flex-1">
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="p-2 md:hidden text-on-surface-variant hover:bg-surface-container-low rounded-full transition-colors"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
        <h1 className="text-lg md:text-xl font-black text-primary tracking-tight font-headline truncate">{title}</h1>
        <div className="relative w-full max-w-md hidden lg:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant w-4 h-4" />
          <input
            type="text"
            className="w-full bg-surface-container-low border-none rounded-full py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/20"
            placeholder="Mülk veya AI kayıtlarını ara..."
          />
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <button 
          onClick={() => onNavigate('complaints')}
          className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-full transition-colors"
        >
          <Bell className="w-5 h-5" />
        </button>
        <button 
          onClick={() => onNavigate('settings')}
          className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-full transition-colors hidden sm:block"
        >
          <Settings className="w-5 h-5" />
        </button>
        
        <div className="flex items-center gap-2 md:gap-3 ml-2 md:ml-4 pl-2 md:pl-4 border-l border-surface-container-highest">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold leading-none">Marcus Vane</p>
            <p className="text-[10px] text-on-surface-variant">Mülk Yöneticisi</p>
          </div>
          <div className="w-8 h-8 md:w-10 md:h-10 rounded-full overflow-hidden border-2 border-primary-fixed">
            <img
              src="https://picsum.photos/seed/marcus/100/100"
              alt="Marcus Vane"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 top-[73px] z-50 bg-surface md:hidden overflow-y-auto animate-in slide-in-from-left duration-300">
          <nav className="p-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsMenuOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-4 px-4 py-4 rounded-xl transition-all text-base font-bold",
                  activeScreen === item.id || (item.id === 'super-admin' && activeScreen.startsWith('super-admin'))
                    ? "text-primary bg-primary/5 shadow-sm"
                    : "text-on-surface-variant hover:bg-surface-container-low"
                )}
              >
                <item.icon className={cn("w-6 h-6", activeScreen === item.id && "fill-primary/10")} />
                <span>{item.label}</span>
              </button>
            ))}
            <button 
              onClick={() => {
                onLogout();
                setIsMenuOpen(false);
              }}
              className="w-full flex items-center gap-4 px-4 py-4 rounded-xl text-error hover:bg-error/5 transition-all font-bold text-base mt-8"
            >
              <LogOut className="w-6 h-6" />
              <span>Çıkış Yap</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
