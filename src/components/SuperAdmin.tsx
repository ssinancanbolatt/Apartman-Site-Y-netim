import React, { useState, useEffect } from 'react';
import { db, collection, onSnapshot, OperationType, handleFirestoreError, registerWithEmail, setDoc, doc, serverTimestamp } from '../lib/firebase';
import { Apartment } from '../types';
import { Building2, Users, CreditCard, TrendingUp, Search, Filter, ShieldCheck, AlertCircle, ArrowRight, ExternalLink, MapPin, Plus, Download, Settings as SettingsIcon, Globe, Bell, Lock } from 'lucide-react';
import { cn } from '../lib/utils';
import { Apartments } from './Apartments';
import { Payments } from './Payments';

interface Site {
  id: string;
  name: string;
  location: string;
  totalUnits: number;
  occupiedUnits: number;
  monthlyRevenue: string;
  status: 'Healthy' | 'Needs Attention' | 'Critical';
  pendingPayments: number;
  maintenanceRequests: number;
}

type SuperAdminScreen = 'dashboard' | 'sites' | 'apartments' | 'payments' | 'settings' | 'managers';

interface SuperAdminProps {
  activeSubScreen?: SuperAdminScreen;
  onNavigate?: (screen: any) => void;
}

import { useFirebase } from '../lib/FirebaseProvider';

export const SuperAdmin: React.FC<SuperAdminProps> = ({ activeSubScreen = 'dashboard', onNavigate }) => {
  const { isAuthReady } = useFirebase();
  const [sites, setSites] = useState<Site[]>([
    { id: '1', name: 'Skyline Heights', location: 'İstanbul, Maslak', totalUnits: 120, occupiedUnits: 118, monthlyRevenue: '₺842.500', status: 'Healthy', pendingPayments: 5, maintenanceRequests: 2 },
    { id: '2', name: 'Aura Residences', location: 'Ankara, Çankaya', totalUnits: 85, occupiedUnits: 72, monthlyRevenue: '₺512.000', status: 'Needs Attention', pendingPayments: 12, maintenanceRequests: 8 },
    { id: '3', name: 'Emerald Towers', location: 'İzmir, Bornova', totalUnits: 200, occupiedUnits: 195, monthlyRevenue: '₺1.240.000', status: 'Healthy', pendingPayments: 3, maintenanceRequests: 1 },
    { id: '4', name: 'Azure Suites', location: 'Antalya, Lara', totalUnits: 45, occupiedUnits: 30, monthlyRevenue: '₺285.000', status: 'Critical', pendingPayments: 18, maintenanceRequests: 12 },
    { id: '5', name: 'Bosphorus View', location: 'İstanbul, Bebek', totalUnits: 30, occupiedUnits: 28, monthlyRevenue: '₺450.000', status: 'Healthy', pendingPayments: 1, maintenanceRequests: 0 },
    { id: '6', name: 'Pine Valley', location: 'Muğla, Bodrum', totalUnits: 60, occupiedUnits: 45, monthlyRevenue: '₺320.000', status: 'Needs Attention', pendingPayments: 7, maintenanceRequests: 5 },
  ]);

  const [apartments, setApartments] = useState<Apartment[]>([]);
  const [managers, setManagers] = useState<{ email: string }[]>([]);
  const [newManagerEmail, setNewManagerEmail] = useState('');
  const [newManagerPassword, setNewManagerPassword] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSite, setSelectedSite] = useState<string | null>(null);

  const handleAddManager = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const userCredential = await registerWithEmail(newManagerEmail, newManagerPassword);
      const user = userCredential.user;
      
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        email: user.email,
        role: 'manager',
        createdAt: serverTimestamp()
      });
      
      setManagers([...managers, { email: newManagerEmail }]);
      setNewManagerEmail('');
      setNewManagerPassword('');
    } catch (err) {
      console.error(err);
    }
  };

  const renderManagers = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-2xl font-headline font-bold">Yöneticiler</h2>
      <form onSubmit={handleAddManager} className="bg-surface-container-lowest p-6 rounded-3xl border border-white/10 space-y-4">
        <h3 className="font-bold">Yeni Yönetici Ekle</h3>
        <div className="flex gap-4">
          <input type="email" placeholder="E-posta" value={newManagerEmail} onChange={(e) => setNewManagerEmail(e.target.value)} className="flex-1 px-4 py-3 bg-surface-container-low border-none rounded-xl text-sm" required />
          <input type="password" placeholder="Şifre" value={newManagerPassword} onChange={(e) => setNewManagerPassword(e.target.value)} className="flex-1 px-4 py-3 bg-surface-container-low border-none rounded-xl text-sm" required />
          <button type="submit" className="px-6 py-3 bg-primary text-white rounded-xl font-bold text-sm">Ekle</button>
        </div>
      </form>
      <div className="bg-surface-container-lowest p-6 rounded-3xl border border-white/10">
        <h3 className="font-bold mb-4">Mevcut Yöneticiler</h3>
        <div className="space-y-2">
          {managers.map((m, i) => (
            <div key={i} className="p-4 bg-surface-container-low rounded-xl text-sm">{m.email}</div>
          ))}
        </div>
      </div>
    </div>
  );

  useEffect(() => {
    if (!isAuthReady) return;
    const path = 'apartments';
    const unsubscribe = onSnapshot(collection(db, path), (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Apartment));
      setApartments(data);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    });
    return () => unsubscribe();
  }, [isAuthReady]);

  const stats = [
    { title: 'Toplam Kayıtlı Site', value: sites.length.toString(), icon: <Building2 className="w-5 h-5" />, color: 'bg-primary/10 text-primary' },
    { title: 'Toplam Bağımsız Bölüm', value: sites.reduce((acc, s) => acc + s.totalUnits, 0).toString(), icon: <Users className="w-5 h-5" />, color: 'bg-secondary-container text-on-secondary-container' },
    { title: 'Global Aylık Gelir', value: '₺3.650.000', icon: <CreditCard className="w-5 h-5" />, color: 'bg-emerald-100 text-emerald-700' },
    { title: 'Ortalama Doluluk', value: '%89', icon: <TrendingUp className="w-5 h-5" />, color: 'bg-amber-100 text-amber-700' },
  ];

  const renderSites = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-headline font-bold">Tüm Kayıtlı Siteler</h2>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl font-bold text-sm shadow-lg hover:opacity-90 transition-all">
          <Plus className="w-4 h-4" /> Yeni Site Ekle
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sites.map((site) => (
          <div key={site.id} className="bg-surface-container-lowest p-6 rounded-3xl border border-white/10 shadow-sm hover:shadow-md transition-all group">
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-primary/10 text-primary rounded-2xl">
                <Building2 className="w-8 h-8" />
              </div>
              <div className={cn(
                "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest",
                site.status === 'Healthy' ? "bg-emerald-100 text-emerald-700" :
                site.status === 'Needs Attention' ? "bg-amber-100 text-amber-700" : "bg-error-container text-on-error-container"
              )}>
                {site.status === 'Healthy' ? 'Sorunsuz' : site.status === 'Needs Attention' ? 'Dikkat' : 'Kritik'}
              </div>
            </div>
            
            <h3 className="text-xl font-bold mb-2">{site.name}</h3>
            <div className="flex items-center gap-2 text-sm text-on-surface-variant mb-6">
              <MapPin className="w-4 h-4" />
              {site.location}
            </div>
            
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
              <div>
                <div className="text-xs text-outline uppercase font-bold mb-1">Doluluk</div>
                <div className="text-lg font-black">{Math.round((site.occupiedUnits / site.totalUnits) * 100)}%</div>
                <div className="text-[10px] text-on-surface-variant">{site.occupiedUnits} / {site.totalUnits} Ünite</div>
              </div>
              <div>
                <div className="text-xs text-outline uppercase font-bold mb-1">Aylık Gelir</div>
                <div className="text-lg font-black">{site.monthlyRevenue}</div>
                <div className="text-[10px] text-on-surface-variant">Tahsilat: 94%</div>
              </div>
              <div className="pt-4">
                <div className="text-xs text-outline uppercase font-bold mb-1">Bekleyen Ödeme</div>
                <div className="text-lg font-black text-amber-600">{site.pendingPayments}</div>
              </div>
              <div className="pt-4">
                <div className="text-xs text-outline uppercase font-bold mb-1">Bakım Talebi</div>
                <div className="text-lg font-black text-error">{site.maintenanceRequests}</div>
              </div>
            </div>
            
            <button 
              onClick={() => onNavigate?.('dashboard')}
              className="w-full mt-6 py-3 bg-surface-container-low text-primary font-bold rounded-xl hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2"
            >
              Yönetim Paneline Git <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const [activeSetting, setActiveSetting] = useState('Genel Yapılandırma');

  const renderSettings = () => (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-4">
          <div className="p-6 bg-surface-container-low rounded-3xl border border-white/10">
            <h3 className="font-bold mb-4">Global Ayarlar</h3>
            <nav className="space-y-1">
              {['Genel Yapılandırma', 'Güvenlik & Erişim', 'Finansal Kurallar', 'Bildirim Merkezi', 'API & Entegrasyonlar'].map((item, i) => (
                <button 
                  key={i}
                  onClick={() => setActiveSetting(item)}
                  className={cn(
                    "w-full text-left px-4 py-2 rounded-xl text-sm font-medium transition-all",
                    activeSetting === item ? "bg-primary text-white shadow-md" : "text-on-surface-variant hover:bg-surface-container-high"
                  )}
                >
                  {item}
                </button>
              ))}
            </nav>
          </div>
        </div>
        
        <div className="md:col-span-2 space-y-6">
          <div className="bg-surface-container-lowest p-8 rounded-[2rem] border border-white/10 shadow-sm space-y-8">
            <div className="space-y-6">
              <h4 className="text-lg font-bold flex items-center gap-2">
                <Globe className="w-5 h-5 text-primary" /> {activeSetting}
              </h4>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-2xl">
                  <div>
                    <div className="font-bold text-sm">Otomatik Yedekleme</div>
                    <div className="text-xs text-on-surface-variant">Tüm site verilerini her 24 saatte bir yedekle.</div>
                  </div>
                  <div className="w-12 h-6 bg-primary rounded-full relative cursor-pointer">
                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-2xl">
                  <div>
                    <div className="font-bold text-sm">Global Bildirimler</div>
                    <div className="text-xs text-on-surface-variant">Kritik durumlarda tüm site yöneticilerine SMS gönder.</div>
                  </div>
                  <div className="w-12 h-6 bg-surface-container-highest rounded-full relative cursor-pointer">
                    <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6 pt-6 border-t border-white/10">
              <h4 className="text-lg font-bold flex items-center gap-2">
                <Lock className="w-5 h-5 text-primary" /> Güvenlik Protokolleri
              </h4>
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-outline uppercase px-1">SÜPER ADMİN ŞİFRESİ</label>
                  <input 
                    type="password" 
                    defaultValue="••••••••••••"
                    className="w-full px-4 py-2.5 bg-surface-container-low border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-primary/20"
                  />
                </div>
                <button className="px-6 py-2.5 bg-primary text-white rounded-xl font-bold text-sm shadow-lg hover:opacity-90 transition-all">
                  Şifreyi Güncelle
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDashboard = () => (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Global Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-surface-container-lowest p-6 rounded-3xl border border-white/10 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className={cn("p-3 rounded-2xl", stat.color)}>
                {stat.icon}
              </div>
              <span className="text-[10px] font-bold text-outline uppercase tracking-widest">Global</span>
            </div>
            <div className="text-2xl font-black">{stat.value}</div>
            <div className="text-sm text-on-surface-variant font-medium">{stat.title}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Sites List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-headline font-bold">Kayıtlı Siteler</h2>
            <button 
              onClick={() => onNavigate?.('super-admin-sites')}
              className="text-sm text-primary font-bold hover:underline"
            >
              Tümünü Gör
            </button>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {sites.slice(0, 4).map((site) => (
              <div 
                key={site.id}
                onClick={() => setSelectedSite(site.id)}
                className={cn(
                  "p-6 rounded-3xl border transition-all cursor-pointer group",
                  selectedSite === site.id 
                    ? "bg-primary text-white border-primary shadow-xl scale-[1.02]" 
                    : "bg-surface-container-lowest border-white/10 hover:border-primary/20 hover:shadow-md"
                )}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className={cn("p-2 rounded-xl", selectedSite === site.id ? "bg-white/20" : "bg-primary/10 text-primary")}>
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div className={cn(
                    "px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider",
                    site.status === 'Healthy' ? "bg-emerald-100 text-emerald-700" :
                    site.status === 'Needs Attention' ? "bg-amber-100 text-amber-700" : "bg-error-container text-on-error-container"
                  )}>
                    {site.status}
                  </div>
                </div>
                <h3 className="text-lg font-bold mb-1">{site.name}</h3>
                <p className={cn("text-sm mb-4", selectedSite === site.id ? "text-white/80" : "text-on-surface-variant")}>
                  {site.location}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="text-xs">
                    <div className="font-bold">{site.occupiedUnits}/{site.totalUnits}</div>
                    <div className="opacity-70">Doluluk</div>
                  </div>
                  <div className="text-xs text-right">
                    <div className="font-bold">{site.monthlyRevenue}</div>
                    <div className="opacity-70">Aylık Gelir</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Site Details / Alerts */}
        <div className="space-y-6">
          <h2 className="text-xl font-headline font-bold">Kritik Uyarılar</h2>
          <div className="space-y-4">
            <div className="bg-error-container/20 p-4 rounded-2xl border border-error/10 flex gap-4">
              <div className="p-2 bg-error-container text-on-error-container rounded-xl h-fit">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-sm text-on-error-container">Azure Suites - Ödeme Gecikmesi</div>
                <p className="text-xs text-on-error-container/80 mt-1">Aidat tahsilat oranı %65'e düştü. Müdahale gerekebilir.</p>
                <button className="mt-2 text-xs font-bold text-error flex items-center gap-1 hover:underline">
                  Detayları Gör <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
            <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 flex gap-4">
              <div className="p-2 bg-amber-100 text-amber-700 rounded-xl h-fit">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-sm text-amber-800">Aura Residences - Bakım Talebi</div>
                <p className="text-xs text-amber-700/80 mt-1">Asansör arızası 24 saattir giderilmedi. Şikayetler artıyor.</p>
                <button className="mt-2 text-xs font-bold text-amber-700 flex items-center gap-1 hover:underline">
                  Teknik Ekibi Ara <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-low p-6 rounded-3xl space-y-4">
            <h3 className="font-bold">Hızlı İşlemler</h3>
            <div className="grid grid-cols-2 gap-2">
              <button 
                onClick={() => onNavigate?.('dashboard')}
                className="p-3 bg-white rounded-xl text-xs font-bold flex flex-col items-center gap-2 hover:bg-slate-50 transition-colors border border-slate-200"
              >
                <ExternalLink className="w-4 h-4 text-primary" />
                Siteye Git
              </button>
              <button 
                onClick={() => onNavigate?.('super-admin-payments')}
                className="p-3 bg-white rounded-xl text-xs font-bold flex flex-col items-center gap-2 hover:bg-slate-50 transition-colors border border-slate-200"
              >
                <CreditCard className="w-4 h-4 text-primary" />
                Finansal Rapor
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Global Activity Table */}
      <div className="bg-surface-container-lowest rounded-[2rem] border border-white/10 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <h2 className="text-xl font-headline font-bold">Global Ödeme Akışı</h2>
          <button className="text-sm font-bold text-primary">Tümünü İndir (Excel)</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-surface-container-low/50 text-[10px] font-bold text-outline uppercase tracking-widest">
                <th className="px-6 py-4">Site</th>
                <th className="px-6 py-4">Daire</th>
                <th className="px-6 py-4">Sakin</th>
                <th className="px-6 py-4">Tutar</th>
                <th className="px-6 py-4">Tarih</th>
                <th className="px-6 py-4">Durum</th>
                <th className="px-6 py-4 text-right">İşlem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {[
                { site: 'Skyline Heights', unit: 'A-12', name: 'Ahmet Yılmaz', amount: '₺2.450', date: 'Bugün', status: 'Ödendi' },
                { site: 'Aura Residences', unit: 'B-04', name: 'Mehmet Demir', amount: '₺1.800', date: 'Dün', status: 'Beklemede' },
                { site: 'Emerald Towers', unit: 'C-45', name: 'Ayşe Kaya', amount: '₺3.200', date: '2 gün önce', status: 'Ödendi' },
                { site: 'Azure Suites', unit: 'A-01', name: 'Caner Öz', amount: '₺4.500', date: '3 gün önce', status: 'Gecikmiş' },
                { site: 'Bosphorus View', unit: 'D-10', name: 'Zeynep Ak', amount: '₺5.100', date: '4 gün önce', status: 'Ödendi' },
                { site: 'Pine Valley', unit: 'V-02', name: 'Murat Can', amount: '₺2.900', date: '5 gün önce', status: 'Beklemede' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-surface-container-low/30 transition-colors">
                  <td className="px-6 py-4 text-sm font-bold">{row.site}</td>
                  <td className="px-6 py-4 text-sm font-medium">{row.unit}</td>
                  <td className="px-6 py-4 text-sm text-on-surface-variant">{row.name}</td>
                  <td className="px-6 py-4 text-sm font-black">{row.amount}</td>
                  <td className="px-6 py-4 text-sm text-on-surface-variant">{row.date}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2 py-1 rounded-full text-[10px] font-bold uppercase",
                      row.status === 'Ödendi' ? "bg-emerald-100 text-emerald-700" :
                      row.status === 'Beklemede' ? "bg-amber-100 text-amber-700" : "bg-error-container text-on-error-container"
                    )}>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-primary hover:underline font-bold text-xs">Müdahale Et</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-black flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-primary" />
            {activeSubScreen === 'dashboard' ? 'Global Kontrol Merkezi' : 
             activeSubScreen === 'sites' ? 'Kayıtlı Siteler' :
             activeSubScreen === 'apartments' ? 'Global Daire Portföyü' :
             activeSubScreen === 'payments' ? 'Global Finansal Akış' : 
             activeSubScreen === 'managers' ? 'Yöneticiler' : 'Global Ayarlar'}
          </h1>
          <p className="text-on-surface-variant">Tüm portföyünüzü ve finansal özetleri tek bir merkezden yönetin.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
            <input 
              type="text" 
              placeholder="Site veya apartman ara..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-surface-container-low border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/20 w-64"
            />
          </div>
          <button className="p-2 bg-surface-container-low rounded-xl hover:bg-surface-container-high transition-colors">
            <Filter className="w-5 h-5 text-on-surface-variant" />
          </button>
        </div>
      </div>

      {activeSubScreen === 'dashboard' && renderDashboard()}
      {activeSubScreen === 'sites' && renderSites()}
      {activeSubScreen === 'apartments' && <Apartments onNavigate={onNavigate || (() => {})} />}
      {activeSubScreen === 'payments' && <Payments onNavigate={onNavigate || (() => {})} />}
      {activeSubScreen === 'settings' && renderSettings()}
      {activeSubScreen === 'managers' && renderManagers()}
    </div>
  );
};
