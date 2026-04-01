import React from 'react';
import { 
  LayoutDashboard, 
  Building2, 
  Wallet, 
  ReceiptText, 
  CreditCard, 
  AlertTriangle, 
  Bot, 
  Settings,
  Sparkles,
  ShieldCheck,
  LogOut,
  Globe,
  Users
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { Screen } from '@/src/types';

interface SidebarProps {
  activeScreen: Screen;
  onNavigate: (screen: Screen) => void;
  isSuperAdmin?: boolean;
  onLogout: () => void;
  onSuperAdminClick?: () => void;
  onBackToLanding?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeScreen, onNavigate, isSuperAdmin, onLogout, onSuperAdminClick, onBackToLanding }) => {
  const navItems = [
    { id: 'landing', label: 'Websitesine Dön', icon: Globe },
    ...(isSuperAdmin ? [
      { id: 'super-admin', label: 'Global Kontrol', icon: ShieldCheck },
      { id: 'super-admin-sites', label: 'Tüm Siteler', icon: Building2 },
      { id: 'super-admin-apartments', label: 'Tüm Daireler', icon: LayoutDashboard },
      { id: 'super-admin-payments', label: 'Global Finans', icon: Wallet },
      { id: 'super-admin-settings', label: 'Sistem Ayarları', icon: Settings },
      { id: 'super-admin-managers', label: 'Yöneticiler', icon: Users },
    ] : [
      { id: 'dashboard', label: 'Panel', icon: LayoutDashboard },
      { id: 'apartments', label: 'Daireler', icon: Building2 },
      { id: 'payments', label: 'Aidatlar', icon: Wallet },
      { id: 'invoices', label: 'Faturalar', icon: ReceiptText },
      { id: 'expenses', label: 'Giderler', icon: CreditCard },
      { id: 'complaints', label: 'Şikayetler', icon: AlertTriangle },
    ]),
    { id: 'settings', label: 'Ayarlar', icon: Settings },
  ] as const;

  return (
    <aside className="hidden md:flex flex-col h-screen sticky top-0 w-64 bg-surface-container-low border-r border-transparent">
      <div className="p-8 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-container rounded-xl flex items-center justify-center text-white shadow-lg">
            <Building2 className="w-6 h-6 fill-current" />
          </div>
          <div>
            <h1 className="font-headline font-bold text-on-background text-lg leading-tight">Skyline Heights</h1>
            <p className="text-[10px] uppercase tracking-widest text-on-surface-variant opacity-70">Premium Yönetim</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              if (item.id === 'landing' && onBackToLanding) {
                onBackToLanding();
              } else {
                onNavigate(item.id as Screen);
              }
            }}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-sm font-medium",
              activeScreen === item.id || (item.id === 'super-admin' && activeScreen.startsWith('super-admin'))
                ? "text-primary font-bold bg-surface-container-lowest shadow-sm translate-x-1"
                : "text-on-surface-variant hover:text-primary hover:bg-surface-container-lowest/50"
            )}
          >
            <item.icon className={cn("w-5 h-5", activeScreen === item.id && "fill-primary/10")} />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-6 space-y-3">
        <button 
          onClick={() => onNavigate('ai-assistant')}
          className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-br from-primary to-primary-container text-white rounded-xl shadow-lg hover:opacity-90 transition-all font-bold text-sm"
        >
          <Sparkles className="w-4 h-4 fill-current" />
          <span>AI Asistanına Sor</span>
        </button>

        <button 
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-surface-container-high text-on-surface-variant rounded-xl hover:bg-surface-container-highest transition-all font-bold text-sm"
        >
          <LogOut className="w-4 h-4" />
          <span>Çıkış Yap</span>
        </button>

        {!isSuperAdmin && onSuperAdminClick && (
          <div className="flex justify-center opacity-0 hover:opacity-10 transition-opacity">
            <button onClick={onSuperAdminClick} className="p-1">
              <ShieldCheck className="w-3 h-3 text-outline" />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
};
