import React, { useState } from 'react';
import { 
  User, 
  Bell, 
  Shield, 
  Smartphone, 
  Globe, 
  Database, 
  LogOut,
  ChevronRight,
  CreditCard,
  CheckCircle2,
  Lock,
  Eye,
  EyeOff,
  Languages,
  History,
  Plus
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { logout } from '../lib/firebase';
import { toast } from 'sonner';
import { useFirebase } from '../lib/FirebaseProvider';

interface SettingsProps {
  onNavigate: (screen: any) => void;
}

type SettingsTabType = 'profile' | 'notifications' | 'security' | 'payments' | 'devices' | 'language' | 'privacy';

export const Settings: React.FC<SettingsProps> = ({ onNavigate }) => {
  const { user } = useFirebase();
  const [activeTab, setActiveTab] = useState<SettingsTabType>('profile');
  const [isSaving, setIsSaving] = useState(false);
  
  // Profile State
  const [profile, setProfile] = useState({
    name: user?.displayName || 'Can Bolat',
    email: user?.email || 'canbolatf7@gmail.com',
    phone: '+90 555 123 45 67',
    role: 'Mülk Yöneticisi'
  });

  // Toggles State
  const [preferences, setPreferences] = useState({
    darkMode: true,
    emailNotifications: true,
    aiInsights: true,
    twoFactor: false,
    autoBackup: true
  });

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    setIsSaving(false);
    toast.success('Ayarlar başarıyla güncellendi.');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <section className="bg-surface-container-low p-8 rounded-3xl border border-white/10 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h3 className="text-xl font-headline font-bold">Kişisel Bilgiler</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-outline uppercase px-1">AD SOYAD</label>
                <input 
                  type="text" 
                  value={profile.name} 
                  onChange={(e) => setProfile({...profile, name: e.target.value})}
                  className="w-full px-4 py-2.5 bg-surface-container-lowest border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-primary/20" 
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-outline uppercase px-1">E-POSTA</label>
                <input 
                  type="email" 
                  value={profile.email} 
                  onChange={(e) => setProfile({...profile, email: e.target.value})}
                  className="w-full px-4 py-2.5 bg-surface-container-lowest border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-primary/20" 
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-outline uppercase px-1">TELEFON</label>
                <input 
                  type="tel" 
                  value={profile.phone} 
                  onChange={(e) => setProfile({...profile, phone: e.target.value})}
                  className="w-full px-4 py-2.5 bg-surface-container-lowest border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-primary/20" 
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-outline uppercase px-1">GÖREV</label>
                <input 
                  type="text" 
                  value={profile.role} 
                  onChange={(e) => setProfile({...profile, role: e.target.value})}
                  className="w-full px-4 py-2.5 bg-surface-container-lowest border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-primary/20" 
                />
              </div>
            </div>
            
            <div className="pt-6 border-t border-white/5">
              <h3 className="text-xl font-headline font-bold mb-6">Uygulama Tercihleri</h3>
              <div className="space-y-4">
                <ToggleItem 
                  label="Karanlık Mod" 
                  description="Göz yorgunluğunu azaltmak için koyu temayı kullanın." 
                  checked={preferences.darkMode}
                  onChange={(checked) => setPreferences({...preferences, darkMode: checked})}
                />
                <ToggleItem 
                  label="E-posta Bildirimleri" 
                  description="Önemli güncellemeler hakkında e-posta alın." 
                  checked={preferences.emailNotifications}
                  onChange={(checked) => setPreferences({...preferences, emailNotifications: checked})}
                />
                <ToggleItem 
                  label="AI Öngörüleri" 
                  description="Yapay zeka analizlerini dashboard'da görüntüleyin." 
                  checked={preferences.aiInsights}
                  onChange={(checked) => setPreferences({...preferences, aiInsights: checked})}
                />
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button 
                onClick={handleSave}
                disabled={isSaving}
                className="px-8 py-2.5 bg-primary text-on-primary rounded-xl font-bold hover:opacity-90 transition-all shadow-sm disabled:opacity-50 flex items-center gap-2"
              >
                {isSaving ? 'Kaydediliyor...' : 'Değişiklikleri Kaydet'}
              </button>
            </div>
          </section>
        );
      case 'notifications':
        return (
          <section className="bg-surface-container-low p-8 rounded-3xl border border-white/10 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h3 className="text-xl font-headline font-bold">Bildirim Ayarları</h3>
            <div className="space-y-6">
              <div className="space-y-4">
                <h4 className="text-sm font-bold text-primary uppercase tracking-wider">SİSTEM BİLDİRİMLERİ</h4>
                <ToggleItem label="Yeni Ödeme Bildirimleri" description="Bir ödeme yapıldığında anında bildirim alın." checked={true} onChange={() => {}} />
                <ToggleItem label="Gecikmiş Aidat Uyarıları" description="Ödeme tarihi geçen daireler için uyarı alın." checked={true} onChange={() => {}} />
                <ToggleItem label="Yeni Şikayet/Talep" description="Sakinlerden yeni bir talep geldiğinde haber ver." checked={true} onChange={() => {}} />
              </div>
              <div className="space-y-4 pt-6 border-t border-white/5">
                <h4 className="text-sm font-bold text-primary uppercase tracking-wider">PAZARLAMA VE İPUÇLARI</h4>
                <ToggleItem label="Haftalık Raporlar" description="Haftalık performans özetini e-posta ile al." checked={false} onChange={() => {}} />
                <ToggleItem label="Yeni Özellikler" description="Uygulamaya eklenen yeni özelliklerden haberdar ol." checked={true} onChange={() => {}} />
              </div>
            </div>
            <div className="pt-4 flex justify-end">
              <button onClick={handleSave} className="px-8 py-2.5 bg-primary text-on-primary rounded-xl font-bold hover:opacity-90 transition-all shadow-sm">
                Tercihleri Kaydet
              </button>
            </div>
          </section>
        );
      case 'security':
        return (
          <section className="bg-surface-container-low p-8 rounded-3xl border border-white/10 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h3 className="text-xl font-headline font-bold">Güvenlik Ayarları</h3>
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-2xl border border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 text-primary rounded-xl">
                      <Lock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">Şifre Değiştir</p>
                      <p className="text-xs text-outline">En son 3 ay önce değiştirildi.</p>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-surface-container-high text-on-surface rounded-lg text-xs font-bold hover:bg-surface-container-highest transition-all">
                    Güncelle
                  </button>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-2xl border border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-amber-100 text-amber-700 rounded-xl">
                      <Shield className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">İki Faktörlü Doğrulama (2FA)</p>
                      <p className="text-xs text-outline">Hesabınıza ekstra bir güvenlik katmanı ekleyin.</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" checked={preferences.twoFactor} onChange={(e) => setPreferences({...preferences, twoFactor: e.target.checked})} />
                    <div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
              </div>

              <div className="space-y-4 pt-6 border-t border-white/5">
                <h4 className="text-sm font-bold text-primary uppercase tracking-wider">AKTİF OTURUMLAR</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 text-xs">
                    <div className="flex items-center gap-3">
                      <Smartphone className="w-4 h-4 text-outline" />
                      <div>
                        <p className="font-bold">iPhone 15 Pro - İstanbul, TR</p>
                        <p className="text-outline">Şu an aktif</p>
                      </div>
                    </div>
                    <span className="text-primary font-bold">Bu Cihaz</span>
                  </div>
                  <div className="flex items-center justify-between p-3 text-xs">
                    <div className="flex items-center gap-3">
                      <Globe className="w-4 h-4 text-outline" />
                      <div>
                        <p className="font-bold">Chrome on MacOS - Ankara, TR</p>
                        <p className="text-outline">2 saat önce</p>
                      </div>
                    </div>
                    <button className="text-error font-bold hover:underline">Oturumu Kapat</button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      case 'payments':
        return (
          <section className="bg-surface-container-low p-8 rounded-3xl border border-white/10 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h3 className="text-xl font-headline font-bold">Ödeme Yöntemleri</h3>
            <div className="space-y-4">
              <div className="p-4 bg-surface-container-lowest rounded-2xl border border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 text-primary rounded-xl">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Visa ending in 4242</p>
                    <p className="text-xs text-outline">Varsayılan ödeme yöntemi</p>
                  </div>
                </div>
                <button className="text-primary font-bold text-xs hover:underline">Düzenle</button>
              </div>
              <button className="w-full py-3 border-2 border-dashed border-outline/20 rounded-2xl text-sm font-bold text-outline hover:border-primary/40 hover:text-primary transition-all flex items-center justify-center gap-2">
                <Plus className="w-4 h-4" /> Yeni Kart Ekle
              </button>
            </div>
          </section>
        );
      case 'devices':
        return (
          <section className="bg-surface-container-low p-8 rounded-3xl border border-white/10 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h3 className="text-xl font-headline font-bold">Cihaz Yönetimi</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-2xl border border-white/5">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/10 text-primary rounded-xl">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">iPhone 15 Pro</p>
                    <p className="text-xs text-outline">İstanbul, Türkiye • Şu an aktif</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold text-primary uppercase bg-primary/10 px-2 py-1 rounded">BU CİHAZ</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-surface-container-lowest rounded-2xl border border-white/5">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-surface-container-high text-outline rounded-xl">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">MacBook Pro - Chrome</p>
                    <p className="text-xs text-outline">Ankara, Türkiye • 2 saat önce</p>
                  </div>
                </div>
                <button className="text-error font-bold text-xs hover:underline">Oturumu Kapat</button>
              </div>
            </div>
          </section>
        );
      case 'language':
        return (
          <section className="bg-surface-container-low p-8 rounded-3xl border border-white/10 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h3 className="text-xl font-headline font-bold">Dil ve Bölge</h3>
            <div className="space-y-6">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-outline uppercase px-1">UYGULAMA DİLİ</label>
                <select className="w-full px-4 py-2.5 bg-surface-container-lowest border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-primary/20">
                  <option value="tr">Türkçe (TR)</option>
                  <option value="en">English (US)</option>
                  <option value="de">Deutsch (DE)</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-outline uppercase px-1">PARA BİRİMİ</label>
                <select className="w-full px-4 py-2.5 bg-surface-container-lowest border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-primary/20">
                  <option value="try">Türk Lirası (₺)</option>
                  <option value="usd">US Dollar ($)</option>
                  <option value="eur">Euro (€)</option>
                </select>
              </div>
            </div>
            <div className="pt-4 flex justify-end">
              <button onClick={handleSave} className="px-8 py-2.5 bg-primary text-on-primary rounded-xl font-bold hover:opacity-90 transition-all shadow-sm">
                Kaydet
              </button>
            </div>
          </section>
        );
      case 'privacy':
        return (
          <section className="bg-surface-container-low p-8 rounded-3xl border border-white/10 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h3 className="text-xl font-headline font-bold">Veri ve Gizlilik</h3>
            <div className="space-y-4">
              <ToggleItem 
                label="Veri Paylaşımı" 
                description="Uygulama deneyimini iyileştirmek için anonim kullanım verilerini paylaşın." 
                checked={true} 
                onChange={() => {}} 
              />
              <ToggleItem 
                label="Profil Görünürlüğü" 
                description="Diğer site yöneticileri profilinizi görebilir." 
                checked={false} 
                onChange={() => {}} 
              />
              <div className="pt-6 border-t border-white/5 space-y-4">
                <button className="w-full py-3 bg-surface-container-high text-on-surface font-bold rounded-xl text-sm hover:bg-surface-container-highest transition-all flex items-center justify-center gap-2">
                  <Database className="w-4 h-4" /> Tüm Verilerimi İndir
                </button>
                <button className="w-full py-3 text-error font-bold text-sm hover:bg-error-container/20 rounded-xl transition-all">
                  Hesabımı ve Verilerimi Sil
                </button>
              </div>
            </div>
          </section>
        );
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-bold text-primary tracking-widest uppercase mb-1">YÖNETİM PANELİ</p>
          <h2 className="text-3xl font-headline font-extrabold text-on-background">Ayarlar</h2>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold text-outline">
          <History className="w-4 h-4" />
          Son Güncelleme: Bugün 10:45
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-2">
          <SettingsTab 
            icon={<User className="w-4 h-4" />} 
            label="Profil Bilgileri" 
            active={activeTab === 'profile'} 
            onClick={() => setActiveTab('profile')}
          />
          <SettingsTab 
            icon={<Bell className="w-4 h-4" />} 
            label="Bildirimler" 
            active={activeTab === 'notifications'} 
            onClick={() => setActiveTab('notifications')}
          />
          <SettingsTab 
            icon={<Shield className="w-4 h-4" />} 
            label="Güvenlik" 
            active={activeTab === 'security'} 
            onClick={() => setActiveTab('security')}
          />
          <SettingsTab 
            icon={<CreditCard className="w-4 h-4" />} 
            label="Ödeme Yöntemleri" 
            active={activeTab === 'payments'} 
            onClick={() => setActiveTab('payments')}
          />
          <SettingsTab 
            icon={<Smartphone className="w-4 h-4" />} 
            label="Cihaz Yönetimi" 
            active={activeTab === 'devices'} 
            onClick={() => setActiveTab('devices')}
          />
          <SettingsTab 
            icon={<Globe className="w-4 h-4" />} 
            label="Dil ve Bölge" 
            active={activeTab === 'language'} 
            onClick={() => setActiveTab('language')}
          />
          <SettingsTab 
            icon={<Database className="w-4 h-4" />} 
            label="Veri ve Gizlilik" 
            active={activeTab === 'privacy'} 
            onClick={() => setActiveTab('privacy')}
          />
          <div className="pt-4">
            <button 
              onClick={() => {
                toast.promise(logout(), {
                  loading: 'Çıkış yapılıyor...',
                  success: 'Başarıyla çıkış yapıldı.',
                  error: 'Çıkış yapılırken bir hata oluştu.'
                });
              }}
              className="w-full flex items-center gap-3 px-4 py-3 text-sm font-bold text-error hover:bg-error-container/20 rounded-xl transition-all"
            >
              <LogOut className="w-4 h-4" /> Çıkış Yap
            </button>
          </div>
        </div>

        <div className="md:col-span-2">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

const SettingsTab: React.FC<{ icon: React.ReactNode; label: string; active?: boolean; onClick: () => void }> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={cn(
      "w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all group",
      active ? "bg-primary text-on-primary shadow-md" : "text-on-surface-variant hover:bg-surface-container-high"
    )}
  >
    <div className="flex items-center gap-3">
      {icon}
      <span className="text-sm font-bold">{label}</span>
    </div>
    <ChevronRight className={cn("w-4 h-4 transition-transform group-hover:translate-x-0.5", active ? "text-on-primary" : "text-outline")} />
  </button>
);

const ToggleItem: React.FC<{ label: string; description: string; checked: boolean; onChange: (checked: boolean) => void }> = ({ label, description, checked, onChange }) => (
  <div className="flex items-center justify-between gap-4">
    <div className="space-y-0.5">
      <p className="text-sm font-bold text-on-surface">{label}</p>
      <p className="text-xs text-outline">{description}</p>
    </div>
    <label className="relative inline-flex items-center cursor-pointer">
      <input 
        type="checkbox" 
        className="sr-only peer" 
        checked={checked} 
        onChange={(e) => onChange(e.target.checked)} 
      />
      <div className="w-11 h-6 bg-surface-container-highest peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
    </label>
  </div>
);

const SettingsIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
