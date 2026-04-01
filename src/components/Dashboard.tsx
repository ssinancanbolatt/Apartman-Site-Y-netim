import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  TrendingUp, 
  Users, 
  Wallet, 
  AlertCircle, 
  Clock, 
  ArrowRight,
  Calendar,
  CheckCircle2,
  TrendingDown
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { cn } from '@/src/lib/utils';
import { ActivityItem } from '@/src/types';
import { db, collection, getDocs, query, orderBy, limit, onSnapshot } from '../lib/firebase';

const data = [
  { name: 'EKİ', income: 3200, expense: 2000 },
  { name: 'KAS', income: 4800, expense: 2800 },
  { name: 'ARA', income: 3600, expense: 1600 },
  { name: 'OCA', income: 5600, expense: 3200 },
  { name: 'ŞUB', income: 4000, expense: 2400 },
  { name: 'MAR', income: 5200, expense: 2800 },
];

const activities: ActivityItem[] = [
  {
    id: '1',
    type: 'ai',
    title: 'AI Anomalisi Tespit Edildi',
    description: "Kuzey Kanadı'nda bahçe su kullanımında beklenmedik artış tespit edildi.",
    time: '12 dakika önce'
  },
  {
    id: '2',
    type: 'payment',
    title: 'Ödeme Alındı',
    description: 'B Blok, 402 numaralı daire aylık aidatlarını ödedi.',
    time: '2 saat önce',
    amount: '1.250,00 ₺'
  },
  {
    id: '3',
    type: 'complaint',
    title: 'Yeni Şikayet',
    description: "A Blok'taki birden fazla kiracı tarafından asansör arızası bildirildi.",
    time: '5 saat önce'
  },
  {
    id: '4',
    type: 'optimization',
    title: 'Enerji Optimizasyonu',
    description: 'Lobi aydınlatma programı yaya trafiği modellerine göre optimize edildi.',
    time: 'Dün'
  }
];

interface DashboardProps {
  onNavigate: (screen: any) => void;
}

import { useFirebase } from '../lib/FirebaseProvider';

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const { isAuthReady } = useFirebase();
  const [stats, setStats] = useState({
    totalRevenue: '₺124.500',
    occupancyRate: '94%',
    activeTenants: '142',
    pendingPayments: '12'
  });
  const [liveActivities, setLiveActivities] = useState<ActivityItem[]>([]);

  useEffect(() => {
    if (!isAuthReady) return;
    const fetchStats = async () => {
      try {
        const aptsSnapshot = await getDocs(collection(db, 'apartments'));
        const paysSnapshot = await getDocs(collection(db, 'payments'));
        
        const totalApts = aptsSnapshot.size || 8; 
        const occupiedApts = aptsSnapshot.docs.filter(doc => doc.data().status === 'Occupied').length;
        const occupancy = totalApts > 0 ? Math.round((occupiedApts / totalApts) * 100) : 94;
        
        const pending = paysSnapshot.docs.filter(doc => doc.data().status !== 'Paid').length;
        
        setStats({
          totalRevenue: '₺124.500',
          occupancyRate: `${occupancy}%`,
          activeTenants: occupiedApts > 0 ? occupiedApts.toString() : '142',
          pendingPayments: pending > 0 ? pending.toString() : '12'
        });
      } catch (e) {
        console.error("Error fetching stats:", e);
      }
    };

    const unsubscribe = onSnapshot(
      query(collection(db, 'payments'), orderBy('date', 'desc'), limit(5)),
      (snapshot) => {
        if (snapshot.empty) {
          setLiveActivities(activities); 
          return;
        }
        const newActivities: ActivityItem[] = snapshot.docs.map(doc => {
          const data = doc.data();
          return {
            id: doc.id,
            type: data.status === 'Paid' ? 'payment' : 'complaint',
            title: data.status === 'Paid' ? 'Ödeme Alındı' : 'Ödeme Gecikti',
            description: `${data.unitId} numaralı daire ${data.month} ayı aidatını ${data.status === 'Paid' ? 'ödedi' : 'geciktirdi'}.`,
            time: data.date || 'Yeni',
            amount: data.amount
          };
        });
        setLiveActivities(newActivities);
      }
    );

    fetchStats();
    return () => unsubscribe();
  }, [isAuthReady]);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section>
        <div className="relative overflow-hidden bg-surface-container-lowest rounded-3xl p-8 ambient-shadow group">
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-tertiary/5 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-primary fill-primary/10" />
                <span className="text-xs font-bold uppercase tracking-widest text-primary">Zeka Raporu</span>
              </div>
              <h2 className="text-4xl font-headline font-extrabold mb-4 text-on-surface leading-tight">
                Mart Ayı Özeti: <span className="text-primary">%88</span> aidat tahsil edildi.
              </h2>
              <p className="text-lg text-on-surface-variant font-body mb-8 max-w-2xl">
                Analiz, geçmiş kalıplara dayanarak A Blok için <span className="font-bold text-on-surface">3 gecikmiş ödeme</span> öngörüyor. Şu anda önceliklendirme gerektiren <span className="font-bold text-on-surface">{stats.pendingPayments} aktif ödeme takibi</span> bulunmaktadır.
              </p>
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={() => onNavigate('apartments')}
                  className="bg-primary text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-primary-container transition-all"
                >
                  A Blok Riskini Görüntüle <TrendingUp className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => onNavigate('complaints')}
                  className="bg-surface-container-high text-on-surface px-6 py-3 rounded-xl font-bold hover:bg-surface-container-highest transition-all"
                >
                  Talepleri Yönet
                </button>
              </div>
            </div>
            
            <div className="hidden lg:block w-72 h-48 rounded-2xl bg-surface-container-low relative overflow-hidden">
              <img 
                src="https://picsum.photos/seed/building/400/300" 
                alt="Building" 
                className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/80 to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4">
                <div className="text-[10px] uppercase font-bold text-on-surface-variant mb-1">Portföy Değeri</div>
                <div className="text-xl font-headline font-extrabold">142.8M ₺</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Doluluk Oranı" 
          value={stats.occupancyRate} 
          change="+2.4%" 
          icon={<Users className="w-5 h-5" />} 
          variant="primary"
        />
        <StatCard 
          title="Toplam Tahsilat" 
          value={stats.totalRevenue} 
          badge="Hedef Karşılandı" 
          icon={<Wallet className="w-5 h-5" />} 
          variant="secondary"
        />
        <StatCard 
          title="Bekleyen Aidatlar" 
          value={stats.pendingPayments} 
          badge="Dikkat" 
          icon={<AlertCircle className="w-5 h-5" />} 
          variant="error"
        />
        <StatCard 
          title="Aktif Şikayetler" 
          value="12" 
          badge="1 Yeni" 
          icon={<AlertCircle className="w-5 h-5" />} 
          variant="neutral"
        />
      </section>

      {/* Main Content Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Charts */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-surface-container-lowest rounded-3xl p-8 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <h4 className="text-xl font-headline font-extrabold">Gelir ve Giderler</h4>
              <div className="flex items-center gap-4 text-xs font-bold text-on-surface-variant">
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-primary"></span> Gelir</div>
                <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-surface-container-highest"></span> Giderler</div>
              </div>
            </div>
            
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f2f4f6" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fontWeight: 700, fill: '#464554' }} 
                    dy={10}
                  />
                  <YAxis hide />
                  <Tooltip 
                    cursor={{ fill: '#f7f9fb' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 20px rgba(0,0,0,0.05)' }}
                  />
                  <Bar dataKey="income" fill="#4648d4" radius={[4, 4, 0, 0]} barSize={16} />
                  <Bar dataKey="expense" fill="#e0e3e5" radius={[4, 4, 0, 0]} barSize={16} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-surface-container-lowest p-6 rounded-2xl flex items-center gap-4 shadow-sm">
              <div className="flex-1">
                <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wide mb-1">Yaklaşan Denetim</p>
                <h5 className="font-headline font-bold">C Blok Çatı Bahçesi</h5>
                <p className="text-xs text-on-surface-variant mt-2">24 Mart 2024 için planlandı</p>
              </div>
              <div className="text-primary bg-primary-fixed p-3 rounded-xl">
                <Calendar className="w-6 h-6" />
              </div>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-2xl flex items-center gap-4 shadow-sm">
              <div className="flex-1">
                <p className="text-xs font-bold text-on-surface-variant uppercase tracking-wide mb-1">Portföy Doluluğu</p>
                <div className="w-full bg-surface-container-low h-2 rounded-full mt-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: stats.occupancyRate }}></div>
                </div>
                <p className="text-[10px] text-on-surface-variant mt-2">100 birimden {100 - parseInt(stats.occupancyRate)}'i boş</p>
              </div>
            </div>
          </div>
        </div>

        {/* Activity Sidebar */}
        <div className="bg-surface-container-low rounded-3xl p-6 flex flex-col shadow-sm">
          <h4 className="text-lg font-headline font-bold mb-6 flex items-center gap-2">
            Son Aktiviteler <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          </h4>
          <div className="space-y-4 overflow-y-auto pr-2 flex-1">
            {liveActivities.map((activity) => (
              <div 
                key={activity.id} 
                className={cn(
                  "bg-surface-container-lowest p-4 rounded-xl shadow-sm border-l-4",
                  activity.type === 'ai' || activity.type === 'optimization' ? "border-primary" : 
                  activity.type === 'complaint' ? "border-error/20" : "border-transparent"
                )}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {activity.type === 'ai' || activity.type === 'optimization' ? (
                      <Sparkles className="w-3 h-3 text-primary fill-primary/10" />
                    ) : null}
                    <span className={cn(
                      "text-[10px] font-bold uppercase tracking-widest",
                      activity.type === 'ai' || activity.type === 'optimization' ? "text-primary" :
                      activity.type === 'payment' ? "text-green-600" : "text-error"
                    )}>
                      {activity.title}
                    </span>
                  </div>
                  {activity.amount && <span className="text-xs font-bold">{activity.amount}</span>}
                </div>
                <p className="text-xs font-medium leading-relaxed">{activity.description}</p>
                <p className="text-[10px] text-on-surface-variant mt-2">{activity.time}</p>
              </div>
            ))}
          </div>
          <button 
            onClick={() => onNavigate('complaints')}
            className="mt-6 w-full py-3 text-xs font-bold text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center gap-2"
          >
            Tüm geçmişi görüntüle <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};

const StatCard: React.FC<{ title: string; value: string; change?: string; badge?: string; icon: React.ReactNode; variant: string }> = ({ 
  title, value, change, badge, icon, variant 
}) => {
  const variantStyles = {
    primary: "bg-primary-fixed text-primary",
    secondary: "bg-secondary-fixed text-secondary",
    error: "bg-error-container text-error",
    neutral: "bg-surface-container-high text-on-surface-variant"
  }[variant as keyof typeof variantStyles];

  const badgeStyles = {
    primary: "text-green-600 bg-green-50",
    secondary: "text-blue-600 bg-blue-50",
    error: "text-error bg-error-container",
    neutral: "text-on-surface-variant bg-surface-container"
  }[variant as keyof typeof badgeStyles];

  return (
    <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm transition-transform hover:-translate-y-1">
      <div className="flex justify-between items-start mb-4">
        <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", variantStyles)}>
          {icon}
        </div>
        {change && <span className={cn("text-xs font-bold px-2 py-1 rounded-full", badgeStyles)}>{change}</span>}
        {badge && <span className={cn("text-xs font-bold px-2 py-1 rounded-full", badgeStyles)}>{badge}</span>}
      </div>
      <p className="text-sm font-medium text-on-surface-variant">{title}</p>
      <h3 className="text-3xl font-headline font-extrabold mt-1">{value}</h3>
    </div>
  );
};
