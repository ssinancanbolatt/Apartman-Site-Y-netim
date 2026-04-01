import React from 'react';
import { 
  MessageSquare, 
  Search, 
  Filter, 
  Plus, 
  CheckCircle2,
  Clock,
  AlertCircle,
  User,
  MoreVertical
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

const complaints = [
  { id: 'CMP-001', unit: 'A-102', subject: 'Asansör Arızası', priority: 'High', status: 'In Progress', date: '12 Mar 2025', resident: 'Alexander Wright' },
  { id: 'CMP-002', unit: 'B-405', subject: 'Gürültü Şikayeti', priority: 'Medium', status: 'Resolved', date: '15 Mar 2025', resident: 'Elena Rossi' },
  { id: 'CMP-003', unit: 'C-201', subject: 'Su Sızıntısı', priority: 'High', status: 'Pending', date: '10 Mar 2025', resident: 'Marcus Thorne' },
  { id: 'CMP-004', unit: 'A-502', subject: 'İnternet Bağlantısı', priority: 'Low', status: 'Resolved', date: '01 Mar 2025', resident: 'David Chen' },
  { id: 'CMP-005', unit: 'B-204', subject: 'Isınma Sorunu', priority: 'Medium', status: 'Pending', date: '05 Mar 2025', resident: 'Sophia Chen' },
];

interface ComplaintsProps {
  onNavigate: (screen: any) => void;
}

export const Complaints: React.FC<ComplaintsProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-bold text-primary tracking-widest uppercase mb-1">İLETİŞİM MERKEZİ</p>
          <h2 className="text-3xl font-headline font-extrabold text-on-background">Şikayet ve Talepler</h2>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 bg-primary text-on-primary rounded-lg font-semibold hover:opacity-90 transition-all shadow-sm">
            <Plus className="w-4 h-4" /> Yeni Talep Oluştur
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Toplam Talepler" value="24" trend="+3 bugün" icon={<MessageSquare className="w-5 h-5" />} color="primary" />
        <StatCard title="Çözülen" value="18" trend="%75" icon={<CheckCircle2 className="w-5 h-5" />} color="emerald" />
        <StatCard title="Bekleyen" value="6" trend="2 Yüksek Öncelik" icon={<Clock className="w-5 h-5" />} color="amber" />
      </div>

      <div className="bg-surface-container-low rounded-3xl overflow-hidden p-1">
        <div className="p-6 border-b border-white/10 flex flex-col md:flex-row justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
            <input 
              type="text" 
              placeholder="Talep veya ünite ara..." 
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
              <th className="px-6 py-4">Talep No</th>
              <th className="px-6 py-4">Ünite / Sakin</th>
              <th className="px-6 py-4">Konu</th>
              <th className="px-6 py-4">Öncelik</th>
              <th className="px-6 py-4">Durum</th>
              <th className="px-6 py-4">Tarih</th>
              <th className="px-6 py-4 text-right">İşlem</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {complaints.map((cmp) => (
              <tr key={cmp.id} className="hover:bg-surface-container-lowest transition-colors group">
                <td className="px-6 py-4 font-bold">{cmp.id}</td>
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="font-bold text-sm">{cmp.unit}</span>
                    <span className="text-xs text-outline">{cmp.resident}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm">{cmp.subject}</td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "px-2 py-1 text-[10px] font-bold rounded-md uppercase",
                    cmp.priority === 'High' ? "bg-error-container text-error" :
                    cmp.priority === 'Medium' ? "bg-amber-50 text-amber-600" :
                    "bg-blue-50 text-blue-600"
                  )}>
                    {cmp.priority === 'High' ? 'Yüksek' : cmp.priority === 'Medium' ? 'Orta' : 'Düşük'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "px-2 py-1 text-[10px] font-bold rounded-md uppercase",
                    cmp.status === 'Resolved' ? "bg-emerald-50 text-emerald-600" :
                    cmp.status === 'In Progress' ? "bg-blue-50 text-blue-600" :
                    "bg-amber-50 text-amber-600"
                  )}>
                    {cmp.status === 'Resolved' ? 'Çözüldü' : cmp.status === 'In Progress' ? 'İşlemde' : 'Bekliyor'}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-outline">{cmp.date}</td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 text-outline hover:text-primary transition-colors">
                    <MoreVertical className="w-4 h-4" />
                  </button>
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
