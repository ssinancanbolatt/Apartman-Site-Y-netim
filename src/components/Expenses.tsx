import React from 'react';
import { 
  TrendingDown, 
  Download, 
  Search, 
  Filter, 
  Plus, 
  ArrowUpRight,
  TrendingUp,
  CheckCircle2,
  Clock,
  AlertCircle,
  Wrench,
  Zap,
  Droplets,
  ShieldCheck
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

const expenses = [
  { id: 'EXP-001', category: 'Bakım', description: 'Asansör Periyodik Bakımı', amount: '₺4,500.00', status: 'Approved', date: '10 Mar 2025' },
  { id: 'EXP-002', category: 'Enerji', description: 'Ortak Alan Elektrik Gideri', amount: '₺12,280.00', status: 'Pending', date: '15 Mar 2025' },
  { id: 'EXP-003', category: 'Güvenlik', description: 'Güvenlik Personeli Maaşları', amount: '₺45,000.00', status: 'Approved', date: '01 Mar 2025' },
  { id: 'EXP-004', category: 'Su', description: 'Bahçe Sulama ve Havuz Suyu', amount: '₺3,400.00', status: 'Paid', date: '05 Mar 2025' },
  { id: 'EXP-005', category: 'Temizlik', description: 'Temizlik Malzemeleri Alımı', amount: '₺1,150.00', status: 'Paid', date: '08 Mar 2025' },
];

interface ExpensesProps {
  onNavigate: (screen: any) => void;
}

export const Expenses: React.FC<ExpensesProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-bold text-primary tracking-widest uppercase mb-1">GİDER YÖNETİMİ</p>
          <h2 className="text-3xl font-headline font-extrabold text-on-background">Giderler</h2>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 bg-surface-container-high hover:bg-surface-container-highest text-on-surface-variant rounded-lg font-semibold transition-all">
            <Download className="w-4 h-4" /> Dışa Aktar
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-primary text-on-primary rounded-lg font-semibold hover:opacity-90 transition-all shadow-sm">
            <Plus className="w-4 h-4" /> Yeni Gider Kaydı
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Aylık Toplam Gider" value="₺66,330" trend="+%5" icon={<TrendingDown className="w-5 h-5" />} color="primary" />
        <StatCard title="Onaylanan" value="₺54,050" trend="%81" icon={<CheckCircle2 className="w-5 h-5" />} color="emerald" />
        <StatCard title="Bekleyen Onay" value="₺12,280" trend="1 Gider" icon={<Clock className="w-5 h-5" />} color="amber" />
      </div>

      <div className="bg-surface-container-low rounded-3xl overflow-hidden p-1">
        <div className="p-6 border-b border-white/10 flex flex-col md:flex-row justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
            <input 
              type="text" 
              placeholder="Gider veya kategori ara..." 
              className="w-full pl-10 pr-4 py-2 bg-surface-container-lowest border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/20"
            />
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-surface-container-lowest border border-surface-container-highest rounded-xl text-sm font-bold flex items-center gap-2">
              <Filter className="w-4 h-4" /> Filtrele
            </button>
          </div>
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
              <th className="px-6 py-4">Gider No</th>
              <th className="px-6 py-4">Kategori</th>
              <th className="px-6 py-4">Açıklama</th>
              <th className="px-6 py-4">Tutar</th>
              <th className="px-6 py-4">Durum</th>
              <th className="px-6 py-4">Tarih</th>
              <th className="px-6 py-4 text-right">İşlem</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {expenses.map((exp) => (
              <tr key={exp.id} className="hover:bg-surface-container-lowest transition-colors group">
                <td className="px-6 py-4 font-bold">{exp.id}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className={cn(
                      "p-1.5 rounded-lg",
                      exp.category === 'Bakım' ? "bg-amber-50 text-amber-600" :
                      exp.category === 'Enerji' ? "bg-blue-50 text-blue-600" :
                      exp.category === 'Güvenlik' ? "bg-slate-50 text-slate-600" :
                      "bg-emerald-50 text-emerald-600"
                    )}>
                      {exp.category === 'Bakım' ? <Wrench className="w-3 h-3" /> :
                       exp.category === 'Enerji' ? <Zap className="w-3 h-3" /> :
                       exp.category === 'Güvenlik' ? <ShieldCheck className="w-3 h-3" /> :
                       <Droplets className="w-3 h-3" />}
                    </div>
                    <span className="text-sm font-medium">{exp.category}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm">{exp.description}</td>
                <td className="px-6 py-4 font-bold">{exp.amount}</td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "px-2 py-1 text-[10px] font-bold rounded-md uppercase",
                    exp.status === 'Paid' ? "bg-emerald-50 text-emerald-600" :
                    exp.status === 'Approved' ? "bg-blue-50 text-blue-600" :
                    "bg-amber-50 text-amber-600"
                  )}>
                    {exp.status === 'Paid' ? 'Ödendi' : exp.status === 'Approved' ? 'Onaylandı' : 'Bekliyor'}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-outline">{exp.date}</td>
                <td className="px-6 py-4 text-right">
                  <button className="text-primary text-xs font-bold hover:underline">Detaylar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ title: string; value: string; trend: string; icon: React.ReactNode; color: string }> = ({ title, value, trend, icon, color }) => (
  <div className="bg-surface-container-low p-6 rounded-3xl border border-white/10 space-y-4">
    <div className="flex justify-between items-start">
      <div className={cn(
        "p-2.5 rounded-xl",
        color === 'primary' ? "bg-primary-fixed text-primary" :
        color === 'emerald' ? "bg-emerald-50 text-emerald-600" :
        "bg-amber-50 text-amber-600"
      )}>
        {icon}
      </div>
      <span className={cn(
        "text-xs font-bold px-2 py-1 rounded-full",
        color === 'primary' ? "bg-primary/10 text-primary" :
        color === 'emerald' ? "bg-emerald-50 text-emerald-600" :
        "bg-amber-50 text-amber-600"
      )}>{trend}</span>
    </div>
    <div>
      <p className="text-sm text-outline font-medium">{title}</p>
      <h4 className="text-2xl font-black font-headline text-on-surface">{value}</h4>
    </div>
  </div>
);
