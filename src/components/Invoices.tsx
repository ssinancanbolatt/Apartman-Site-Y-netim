import React from 'react';
import { 
  FileText, 
  Download, 
  Search, 
  Filter, 
  Plus, 
  ArrowUpRight,
  TrendingUp,
  CheckCircle2,
  Clock,
  AlertCircle
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

const invoices = [
  { id: 'INV-001', unit: 'A-102', type: 'Elektrik', amount: '₺450.00', status: 'Paid', date: '12 Mar 2025' },
  { id: 'INV-002', unit: 'B-405', type: 'Su', amount: '₺280.00', status: 'Pending', date: '15 Mar 2025' },
  { id: 'INV-003', unit: 'C-201', type: 'Doğalgaz', amount: '₺1,200.00', status: 'Overdue', date: '10 Mar 2025' },
  { id: 'INV-004', unit: 'A-502', type: 'Aidat', amount: '₺2,400.00', status: 'Paid', date: '01 Mar 2025' },
  { id: 'INV-005', unit: 'B-204', type: 'İnternet', amount: '₺150.00', status: 'Paid', date: '05 Mar 2025' },
];

interface InvoicesProps {
  onNavigate: (screen: any) => void;
}

export const Invoices: React.FC<InvoicesProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-bold text-primary tracking-widest uppercase mb-1">FİNANSAL YÖNETİM</p>
          <h2 className="text-3xl font-headline font-extrabold text-on-background">Faturalar</h2>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 bg-surface-container-high hover:bg-surface-container-highest text-on-surface-variant rounded-lg font-semibold transition-all">
            <Download className="w-4 h-4" /> Dışa Aktar
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-primary text-on-primary rounded-lg font-semibold hover:opacity-90 transition-all shadow-sm">
            <Plus className="w-4 h-4" /> Yeni Fatura
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Toplam Faturalar" value="₺12,450" trend="+%12" icon={<FileText className="w-5 h-5" />} color="primary" />
        <StatCard title="Ödenen" value="₺8,200" trend="%65" icon={<CheckCircle2 className="w-5 h-5" />} color="emerald" />
        <StatCard title="Gecikmiş" value="₺1,850" trend="5 Fatura" icon={<AlertCircle className="w-5 h-5" />} color="error" />
      </div>

      <div className="bg-surface-container-low rounded-3xl overflow-hidden p-1">
        <div className="p-6 border-b border-white/10 flex flex-col md:flex-row justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
            <input 
              type="text" 
              placeholder="Fatura veya ünite ara..." 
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
              <th className="px-6 py-4">Fatura No</th>
              <th className="px-6 py-4">Ünite</th>
              <th className="px-6 py-4">Tür</th>
              <th className="px-6 py-4">Tutar</th>
              <th className="px-6 py-4">Durum</th>
              <th className="px-6 py-4">Tarih</th>
              <th className="px-6 py-4 text-right">İşlem</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {invoices.map((inv) => (
              <tr key={inv.id} className="hover:bg-surface-container-lowest transition-colors group">
                <td className="px-6 py-4 font-bold">{inv.id}</td>
                <td className="px-6 py-4 text-sm">{inv.unit}</td>
                <td className="px-6 py-4 text-sm">{inv.type}</td>
                <td className="px-6 py-4 font-bold">{inv.amount}</td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "px-2 py-1 text-[10px] font-bold rounded-md uppercase",
                    inv.status === 'Paid' ? "bg-emerald-50 text-emerald-600" :
                    inv.status === 'Pending' ? "bg-amber-50 text-amber-600" :
                    "bg-error-container text-error"
                  )}>
                    {inv.status === 'Paid' ? 'Ödendi' : inv.status === 'Pending' ? 'Bekliyor' : 'Gecikmiş'}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-outline">{inv.date}</td>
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
        "bg-error-container text-error"
      )}>
        {icon}
      </div>
      <span className={cn(
        "text-xs font-bold px-2 py-1 rounded-full",
        color === 'primary' ? "bg-primary/10 text-primary" :
        color === 'emerald' ? "bg-emerald-50 text-emerald-600" :
        "bg-error-container text-error"
      )}>{trend}</span>
    </div>
    <div>
      <p className="text-sm text-outline font-medium">{title}</p>
      <h4 className="text-2xl font-black font-headline text-on-surface">{value}</h4>
    </div>
  </div>
);
