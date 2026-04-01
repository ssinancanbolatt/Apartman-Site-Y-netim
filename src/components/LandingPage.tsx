import React from 'react';
import { motion } from 'motion/react';
import { 
  Building2, 
  ArrowRight, 
  LayoutDashboard,
  Lock,
  Globe,
  CheckCircle2,
  BarChart3,
  MessageSquare,
  Smartphone,
  ShieldCheck,
  Wallet,
  Zap
} from 'lucide-react';

interface LandingPageProps {
  onLoginClick: () => void;
  onSuperAdminClick: () => void;
  isLoggedIn: boolean;
  onGoToDashboard: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLoginClick, onSuperAdminClick, isLoggedIn, onGoToDashboard }) => {
  return (
    <div className="min-h-screen bg-surface text-on-surface font-body">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-sm">
        <div className="max-w-screen-2xl mx-auto flex justify-between items-center px-8 py-4">
          <div className="text-xl font-bold tracking-tighter text-slate-900 font-headline">
            Aura Management
          </div>
          <div className="hidden md:flex items-center gap-8 font-headline font-semibold text-sm tracking-tight">
            <a className="text-indigo-600 border-b-2 border-indigo-600 pb-1" href="#">Çözümler</a>
            <a className="text-slate-600 hover:text-slate-900 transition-colors" href="#">Sakin Portalı</a>
            <a className="text-slate-600 hover:text-slate-900 transition-colors" href="#">Yapay Zeka</a>
            <a className="text-slate-600 hover:text-slate-900 transition-colors" href="#">Fiyatlandırma</a>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-slate-600 font-semibold text-sm hover:text-indigo-600 transition-colors">Bize Ulaşın</button>
            {isLoggedIn ? (
              <button 
                onClick={onGoToDashboard}
                className="bg-primary hover:bg-primary-container text-white px-6 py-2.5 rounded-lg font-bold text-sm transition-all transform hover:scale-105 active:scale-95 shadow-md flex items-center gap-2"
              >
                <LayoutDashboard className="w-4 h-4" />
                Yönetim Paneli
              </button>
            ) : (
              <button 
                onClick={onLoginClick}
                className="bg-primary hover:bg-primary-container text-white px-6 py-2.5 rounded-lg font-bold text-sm transition-all transform hover:scale-105 active:scale-95 shadow-md"
              >
                Yönetici Girişi
              </button>
            )}
          </div>
        </div>
      </nav>

      <main className="pt-24">
        {/* Hero Section */}
        <section className="relative px-8 py-20 lg:py-32 max-w-7xl mx-auto overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-semibold mb-6">
                <Zap className="w-3 h-3" />
                Profesyonel Site & Apartman Yönetimi
              </div>
              <h1 className="text-5xl lg:text-7xl font-extrabold text-on-surface leading-[1.1] tracking-tighter mb-8">
                Yapay Zeka ile <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-container">Kusursuz</span> Yaşam Alanları
              </h1>
              <p className="text-lg text-on-surface-variant leading-relaxed mb-10 max-w-xl">
                Aura Management, apartman ve site yöneticileri için geliştirilmiş AI tabanlı otomasyon sistemidir. Aidat takibi, sakin iletişimi ve teknik operasyonları tek merkezden akıllıca yönetin.
              </p>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={onLoginClick}
                  className="bg-gradient-to-r from-primary to-primary-container text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-primary/20 transition-all flex items-center gap-2"
                >
                  Yönetime Başlayın
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button className="bg-surface-container-high hover:bg-surface-container-highest text-on-surface px-8 py-4 rounded-xl font-bold text-lg transition-all">
                  Özellikleri Keşfet
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary-fixed opacity-20 blur-[100px] rounded-full"></div>
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-outline-variant/10">
                <img alt="Modern Residence Architecture" className="w-full h-[500px] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBT2gVuzN4aEpTHy_Qk814DQCgesAqiE4rX9puc5868n_rnidPD7zoORZxugQ342g-ie8KCGcisws93pJOrgtU88j5UoWi5Kqf86gn03rWlER7DTyB9rOltAAx4Wq_uu7j_eCOztB2KAFnM7xOaen2oVpx0K9vMFiuzTXWl76BnA1aE-bya4MTUjIkoSaNCXxq5OlZna9PfyQ1WKQTfErirYfmFuB-tJRUFAlDwxfbsd6oUCPNX0DQJ28gbfDSMsbPOetJ-PsrvPegG"/>
                {/* Floating Glass Dashboard Elements */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/80 backdrop-blur-md p-6 rounded-xl border border-white/20 shadow-xl">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <Wallet className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs text-on-surface-variant font-medium">Aylık Aidat Tahsilat Oranı</div>
                        <div className="text-lg font-bold text-on-surface">%98.5</div>
                      </div>
                    </div>
                    <div className="text-xs font-bold text-emerald-600 bg-emerald-100 px-2 py-1 rounded">+5.2%</div>
                  </div>
                  <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
                    <div className="h-full w-[98.5%] bg-primary"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Bento Grid */}
        <section className="py-24 bg-surface-container-low">
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-4">Akıllı Yönetim, Mutlu Sakinler</h2>
              <p className="text-on-surface-variant max-w-2xl mx-auto">Yönetim süreçlerinizi dijitalleştirin. Aura'nın akıllı algoritmaları sitenizin huzuru ve verimliliği için 7/24 çalışır.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2 bg-surface-container-lowest p-8 rounded-2xl shadow-sm hover:shadow-md transition-all group border border-transparent hover:border-primary/10">
                <div className="flex flex-col md:flex-row gap-8 items-center">
                  <div className="flex-1">
                    <MessageSquare className="w-10 h-10 text-primary mb-4" />
                    <h3 className="text-2xl font-bold mb-3">Gerçek Zamanlı Sakin İletişimi</h3>
                    <p className="text-on-surface-variant mb-6">Duyuruları anında iletin, talepleri AI ile kategorize edin ve sakinlerinize saniyeler içinde geri dönüş yapın.</p>
                    <ul className="space-y-3">
                      <li className="flex items-center gap-2 text-sm font-medium text-on-surface">
                        <CheckCircle2 className="text-primary w-4 h-4" />
                        Otomatik Duyuru Sistemi
                      </li>
                      <li className="flex items-center gap-2 text-sm font-medium text-on-surface">
                        <CheckCircle2 className="text-primary w-4 h-4" />
                        Akıllı Talep Takibi
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm hover:shadow-md transition-all border border-transparent hover:border-primary/10">
                <Wallet className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-3">Akıllı Aidat Otomasyonu</h3>
                <p className="text-on-surface-variant mb-6">Ödemeleri otomatik eşleştirin, gecikmeleri AI ile tahmin edin ve nazik hatırlatıcılar gönderin.</p>
                <div className="text-3xl font-bold text-on-surface">₺1.2M <span className="text-xs font-normal text-on-surface-variant tracking-normal">Yıllık Tasarruf</span></div>
              </div>
              <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-sm hover:shadow-md transition-all border border-transparent hover:border-primary/10">
                <BarChart3 className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-2xl font-bold mb-3">Anomali ve Gider Analizi</h3>
                <p className="text-on-surface-variant">Su kaçağı veya enerji israfı gibi olağandışı gider artışlarını anında tespit eden akıllı analiz motoru.</p>
              </div>
              <div className="md:col-span-2 bg-gradient-to-br from-indigo-900 to-slate-900 text-white p-8 rounded-2xl shadow-xl overflow-hidden relative">
                <div className="relative z-10 flex flex-col justify-between h-full">
                  <div>
                    <h3 className="text-3xl font-bold mb-4">Bütünleşik Site Yönetim Paneli</h3>
                    <p className="text-indigo-100/70 max-w-sm">Tüm blokları, sosyal tesisleri ve personel görevlerini tek bir akıllı arayüzden takip edin.</p>
                  </div>
                  <div className="flex gap-4 mt-8">
                    <div className="text-center">
                      <div className="text-2xl font-bold">450+</div>
                      <div className="text-xs text-indigo-300">Aktif Blok</div>
                    </div>
                    <div className="w-px h-10 bg-indigo-500/30"></div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">%100</div>
                      <div className="text-xs text-indigo-300">Şeffaf Raporlama</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-8 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { val: "500+", label: "Profesyonel Yönetici" },
              { val: "₺2.4B", label: "Yönetilen Varlık" },
              { val: "25k+", label: "Mutlu Sakin" },
              { val: "%60", label: "Operasyonel Verim" }
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-4xl font-extrabold text-primary mb-2">{stat.val}</div>
                <div className="text-sm font-semibold text-on-surface-variant uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 max-w-7xl mx-auto px-8">
          <div className="bg-primary p-12 lg:p-20 rounded-[2.5rem] text-center text-white relative overflow-hidden shadow-2xl">
            <h2 className="text-4xl lg:text-6xl font-bold mb-8 relative z-10">Yönetimde AI çağına geçin.</h2>
            <p className="text-xl text-indigo-100 mb-10 max-w-2xl mx-auto relative z-10">Karmaşık Excel tablolarına ve manuel takiplere son verin. Aura Intelligence ile tanışın, ilk 30 gün yönetim bizden.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
              <button 
                onClick={onLoginClick}
                className="bg-white text-primary px-10 py-4 rounded-xl font-bold text-lg hover:bg-indigo-50 transition-colors shadow-lg"
              >
                Ücretsiz Deneyin
              </button>
              <button className="bg-primary-container text-white border border-white/20 px-10 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-colors">Uzmanla Görüşün</button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 border-t border-slate-100 bg-white font-body text-xs text-slate-500 relative">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <div className="font-headline font-bold text-slate-900 text-lg mb-4">Aura Intelligence</div>
            <p className="mb-6 max-w-sm leading-relaxed">© 2024 Aura Intelligence. Profesyonel Site ve Apartman Yönetim Sistemleri. Yapay zeka ile modern yaşam alanlarını optimize ediyoruz.</p>
          </div>
          <div className="flex flex-col md:items-end justify-between">
            <div className="grid grid-cols-2 gap-12 text-right">
              <div className="space-y-3">
                <div className="font-bold text-slate-900 uppercase tracking-wider mb-2">Ürün</div>
                <a className="block hover:underline decoration-indigo-500 underline-offset-4" href="#">Yönetici Paneli</a>
              </div>
              <div className="space-y-3">
                <div className="font-bold text-slate-900 uppercase tracking-wider mb-2">Kurumsal</div>
                <a className="block hover:underline decoration-indigo-500 underline-offset-4" href="#">Hakkımızda</a>
              </div>
            </div>
          </div>
        </div>
        {/* Super Admin Hidden Entry */}
        <div className="absolute bottom-4 right-4 group">
          <button 
            onClick={onSuperAdminClick}
            className="opacity-20 hover:opacity-100 transition-opacity duration-500 cursor-pointer" 
            title="Süper Admin Girişi"
          >
            <Lock className="w-4 h-4" />
          </button>
        </div>
      </footer>
    </div>
  );
};
