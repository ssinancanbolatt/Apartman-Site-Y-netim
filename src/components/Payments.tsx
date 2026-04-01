import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Search, 
  Bell, 
  Settings, 
  Download, 
  Filter, 
  ChevronLeft, 
  ChevronRight,
  TrendingUp,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Sparkles,
  Edit,
  BellRing,
  Send,
  Building,
  Trash2,
  X
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { db, collection, onSnapshot, OperationType, handleFirestoreError, updateDoc, deleteDoc, doc } from '../lib/firebase';

const payments = [
  { id: '402-A', resident: 'James Richards', month: 'Mart', amount: '₺2,400', status: 'Paid', date: '02 Mart 2025', initials: 'JR' },
  { id: '105-C', resident: 'Sarah Jenkins', month: 'Mart', amount: '₺1,850', status: 'Overdue', date: '—', img: 'https://picsum.photos/seed/sarah/32/32' },
  { id: '208-B', resident: 'Marcus Lee', month: 'Mart', amount: '₺3,100', status: 'Partial', date: '05 Mart 2025', initials: 'ML' },
  { id: '512-E', resident: 'David Chen', month: 'Mart', amount: '₺2,250', status: 'Unpaid', date: '—', img: 'https://picsum.photos/seed/david/32/32' },
  { id: '303-F', resident: 'Elena Moretti', month: 'Mart', amount: '₺4,500', status: 'Paid', date: '01 Mart 2025', initials: 'EM' },
];

interface PaymentsProps {
  onNavigate: (screen: any) => void;
}

import { useFirebase } from '../lib/FirebaseProvider';

export const Payments: React.FC<PaymentsProps> = ({ onNavigate }) => {
  const { isAuthReady } = useFirebase();
  const [livePayments, setLivePayments] = useState<any[]>([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingPayment, setEditingPayment] = useState<any>(null);

  const handleUpdatePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPayment) return;
    try {
      const payRef = doc(db, 'payments', editingPayment.id);
      const { id, ...data } = editingPayment;
      await updateDoc(payRef, data);
      setIsEditModalOpen(false);
      setEditingPayment(null);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, 'payments');
    }
  };

  const handleDeletePayment = async (id: string) => {
    if (!window.confirm('Bu ödemeyi silmek istediğinize emin misiniz?')) return;
    try {
      await deleteDoc(doc(db, 'payments', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, 'payments');
    }
  };

  useEffect(() => {
    if (!isAuthReady) return;
    const unsubscribe = onSnapshot(
      collection(db, 'payments'),
      (snapshot) => {
        if (snapshot.empty) {
          setLivePayments(payments);
          return;
        }
        const pays = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setLivePayments(pays);
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'payments');
      }
    );

    return () => unsubscribe();
  }, [isAuthReady]);

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h2 className="text-4xl font-black font-headline tracking-tight text-on-surface">Aidat ve Ödemeler</h2>
          <p className="text-on-surface-variant font-medium">Skyline Heights'ta 124 ünite yönetiliyor</p>
        </div>
        <div className="flex items-center bg-surface-container-low p-1.5 rounded-full shadow-inner">
          <button className="px-6 py-2.5 rounded-full text-sm font-bold text-slate-400 hover:text-on-surface transition-all">Şubat</button>
          <button className="px-8 py-2.5 rounded-full text-sm font-bold bg-white text-primary shadow-sm ring-1 ring-black/5">Mart 2025</button>
          <button className="px-6 py-2.5 rounded-full text-sm font-bold text-slate-400 hover:text-on-surface transition-all">Nisan</button>
          <div className="w-px h-6 bg-surface-container-highest mx-2"></div>
          <button className="p-2 text-slate-500 hover:text-primary transition-colors">
            <Calendar className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SummaryCard 
          title="Toplam Aidat" 
          value="₺42,850" 
          trend="+ geçen aya göre %4" 
          icon={<Building className="w-5 h-5" />} 
          color="primary"
        />
        <SummaryCard 
          title="Tahsil Edilen" 
          value="₺31,200" 
          trend="%72.8 Tamamlandı" 
          icon={<CheckCircle2 className="w-5 h-5" />} 
          color="emerald"
        />
        <SummaryCard 
          title="Bekleyen" 
          value="₺9,450" 
          trend="18 ödenmemiş daire" 
          icon={<Clock className="w-5 h-5" />} 
          color="amber"
        />
        <SummaryCard 
          title="Gecikme Ücretleri" 
          value="₺2,200" 
          trend="%12 Artış" 
          icon={<AlertTriangle className="w-5 h-5" />} 
          color="error"
        />
      </div>

      {/* AI Banner */}
      <div className="relative overflow-hidden bg-on-background rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-8 group">
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary blur-[100px]"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-container blur-[80px]"></div>
        </div>
        <div className="relative z-10 space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/20 text-primary-fixed text-[10px] font-bold tracking-widest uppercase rounded-full border border-primary/30">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></span> Yapay Zeka Analizi
          </div>
          <h3 className="text-2xl font-black font-headline text-white">Gecikme Takiplerini Otomatikleştir</h3>
          <p className="text-slate-400 max-w-md">Yapay zekamız 18 bekleyen ödemeyi analiz etti. Tüm gecikmiş sakinler için ödeme geçmişlerine dayalı kişiselleştirilmiş hatırlatıcılar hazırladık.</p>
        </div>
        <div className="relative z-10">
          <button 
            onClick={() => onNavigate('ai-assistant')}
            className="bg-white text-on-background hover:bg-primary-fixed px-8 py-4 rounded-xl font-bold flex items-center gap-3 transition-all transform hover:scale-105 active:scale-95 shadow-2xl"
          >
            Hatırlatıcıları Gönder <Sparkles className="w-5 h-5 text-primary" />
          </button>
        </div>
      </div>

      {/* Edit Payment Modal */}
      {isEditModalOpen && editingPayment && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-surface-container-low w-full max-w-md rounded-3xl shadow-2xl border border-white/10 overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-white/10 flex justify-between items-center">
              <h3 className="text-xl font-headline font-bold">Ödemeyi Düzenle</h3>
              <button onClick={() => setIsEditModalOpen(false)} className="p-2 hover:bg-surface-container-high rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleUpdatePayment} className="p-6 space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-outline uppercase px-1">SAKİN</label>
                <input 
                  type="text" 
                  required
                  value={editingPayment.resident}
                  onChange={e => setEditingPayment({...editingPayment, resident: e.target.value})}
                  className="w-full px-4 py-2.5 bg-surface-container-lowest border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-outline uppercase px-1">TUTAR</label>
                <input 
                  type="text" 
                  required
                  value={editingPayment.amount}
                  onChange={e => setEditingPayment({...editingPayment, amount: e.target.value})}
                  className="w-full px-4 py-2.5 bg-surface-container-lowest border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-outline uppercase px-1">DURUM</label>
                <select 
                  value={editingPayment.status}
                  onChange={e => setEditingPayment({...editingPayment, status: e.target.value})}
                  className="w-full px-4 py-2.5 bg-surface-container-lowest border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-primary/20"
                >
                  <option value="Paid">Ödendi</option>
                  <option value="Unpaid">Ödenmedi</option>
                  <option value="Overdue">Gecikmiş</option>
                  <option value="Partial">Kısmi</option>
                </select>
              </div>
              <div className="pt-4 flex gap-3">
                <button 
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="flex-1 py-2.5 bg-surface-container-high text-on-surface font-bold rounded-xl hover:bg-surface-container-highest transition-all"
                >
                  İptal
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-2.5 bg-primary text-on-primary font-bold rounded-xl hover:opacity-90 transition-all shadow-lg"
                >
                  Güncelle
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-surface-container-lowest rounded-2xl shadow-sm overflow-hidden">
        <div className="px-8 py-6 flex items-center justify-between border-b border-surface-container">
          <h4 className="font-headline font-bold text-lg text-on-surface">Ödeme Defteri</h4>
          <div className="flex gap-2">
            <button className="p-2 text-slate-400 hover:bg-surface-container-low rounded-lg transition-colors">
              <Filter className="w-5 h-5" />
            </button>
            <button className="p-2 text-slate-400 hover:bg-surface-container-low rounded-lg transition-colors">
              <Download className="w-5 h-5" />
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low/50">
                <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Daire #</th>
                <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Sakin</th>
                <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Ay</th>
                <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Tutar</th>
                <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Durum</th>
                <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Tarih</th>
                <th className="px-8 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">İşlemler</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container">
              {livePayments.map((p) => (
                <tr key={p.id} className="hover:bg-surface-container-low transition-colors group">
                  <td className="px-8 py-5 font-bold text-on-surface">{p.id}</td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      {p.img ? (
                        <img src={p.img} alt={p.resident} className="w-8 h-8 rounded-full object-cover" referrerPolicy="no-referrer" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-surface-container text-xs font-bold flex items-center justify-center text-slate-500">
                          {p.initials}
                        </div>
                      )}
                      <span className="font-medium text-on-surface">{p.resident}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-slate-500 text-sm">{p.month}</td>
                  <td className="px-8 py-5 font-bold text-on-surface">{p.amount}</td>
                  <td className="px-8 py-5">
                    <span className={cn(
                      "px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-full",
                      p.status === 'Paid' ? "bg-emerald-50 text-emerald-600" :
                      p.status === 'Overdue' ? "bg-error-container text-error" :
                      p.status === 'Partial' ? "bg-amber-50 text-amber-600" :
                      "bg-surface-container-highest text-slate-500"
                    )}>
                      {p.status === 'Paid' ? 'Ödendi' : p.status === 'Overdue' ? 'Gecikmiş' : p.status === 'Partial' ? 'Kısmi' : 'Ödenmedi'}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-slate-500 text-sm italic">{p.date}</td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      {p.status === 'Overdue' && (
                        <button 
                          onClick={() => onNavigate('ai-assistant')}
                          className="p-2 text-primary hover:bg-primary-fixed rounded-lg transition-colors"
                        >
                          <BellRing className="w-4 h-4" />
                        </button>
                      )}
                      {p.status === 'Partial' && (
                        <button 
                          onClick={() => onNavigate('ai-assistant')}
                          className="p-2 text-primary hover:bg-primary-fixed rounded-lg transition-colors"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      )}
                      <button 
                        onClick={() => {
                          setEditingPayment(p);
                          setIsEditModalOpen(true);
                        }}
                        className="p-2 text-slate-400 hover:text-primary transition-colors"
                        title="Düzenle"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDeletePayment(p.id)}
                        className="p-2 text-slate-400 hover:text-error transition-colors"
                        title="Sil"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-8 py-6 bg-surface-container-low/30 border-t border-surface-container flex items-center justify-between">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">124 daireden 5 tanesi gösteriliyor</span>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white border border-surface-container-highest rounded-lg text-sm font-bold text-on-surface hover:bg-surface-container-low transition-colors flex items-center gap-1">
              <ChevronLeft className="w-4 h-4" /> Önceki
            </button>
            <button className="px-4 py-2 bg-white border border-surface-container-highest rounded-lg text-sm font-bold text-on-surface hover:bg-surface-container-low transition-colors flex items-center gap-1">
              Sonraki <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const SummaryCard: React.FC<{ title: string; value: string; trend: string; icon: React.ReactNode; color: string }> = ({
  title, value, trend, icon, color
}) => {
  const colorStyles = {
    primary: "bg-primary-fixed text-primary border-primary",
    emerald: "bg-emerald-50 text-emerald-600 border-emerald-500",
    amber: "bg-amber-50 text-amber-600 border-amber-400",
    error: "bg-error-container text-error border-error"
  }[color as keyof typeof colorStyles];

  return (
    <div className={cn("bg-surface-container-lowest p-6 rounded-xl border-b-4 transition-all hover:translate-y-[-4px] shadow-sm", colorStyles)}>
      <div className="flex justify-between items-start mb-4">
        <div className={cn("p-2 rounded-lg", colorStyles.split(' ')[0])}>
          {icon}
        </div>
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{title}</span>
      </div>
      <div className="text-3xl font-black font-headline text-on-surface">{value}</div>
      <div className="mt-2 flex items-center gap-1 text-xs font-semibold">
        {trend.includes('%') && <TrendingUp className="w-3 h-3" />}
        <span>{trend}</span>
      </div>
    </div>
  );
};
