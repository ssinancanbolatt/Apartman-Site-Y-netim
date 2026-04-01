import React, { useState, useEffect } from 'react';
import { 
  Download, 
  Upload, 
  Plus, 
  Search, 
  MoreVertical, 
  UserMinus, 
  Sparkles,
  TrendingUp,
  Edit,
  Trash2
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { Apartment } from '@/src/types';
import { db, collection, onSnapshot, OperationType, handleFirestoreError, addDoc, updateDoc, deleteDoc, doc, getDocs } from '../lib/firebase';
import { X } from 'lucide-react';

const apartments: Apartment[] = [
  {
    id: '1',
    unit: 'A-102',
    type: '3+1 Premium',
    location: 'Level 2, North Wing',
    status: 'Occupied',
    resident: 'Alexander Wright',
    leaseEnd: 'Dec 12, 2024',
    residents: ['alex', 'sarah']
  },
  {
    id: '2',
    unit: 'B-405',
    type: '2+1 Standard',
    location: 'Level 4, South Wing',
    status: 'Occupied',
    resident: 'Elena Rossi',
    leaseEnd: 'Oct 15, 2023',
    aiInsight: 'TAHMİNİ BOŞALMA',
    probability: '94%'
  },
  {
    id: '3',
    unit: 'C-201',
    type: 'Penthouse',
    location: 'Top Level, Panoramic',
    status: 'Vacant'
  },
  {
    id: '4',
    unit: 'A-502',
    type: '1+1 Compact',
    location: 'Level 5, East Wing',
    status: 'For Rent',
    price: '2.400 ₺ / ay',
    applicants: 8
  },
  {
    id: '5',
    unit: 'B-204',
    type: '3+1 Premium',
    location: 'Level 2, South Wing',
    status: 'Occupied',
    resident: 'Sophia Chen',
    leaseEnd: 'Mar 22, 2025'
  },
  {
    id: '6',
    unit: 'A-601',
    type: 'Penthouse',
    location: 'Top Level, Panoramic',
    status: 'Occupied',
    resident: 'Marcus Thorne',
    leaseEnd: 'Nov 02, 2023',
    aiInsight: 'TAHMİNİ BOŞALMA',
    probability: '81%'
  },
  {
    id: '7',
    unit: 'C-104',
    type: '2+1 Standard',
    location: 'Level 1, Garden View',
    status: 'Occupied',
    resident: 'Julia Mendez',
    leaseEnd: 'Jun 15, 2025'
  },
  {
    id: '8',
    unit: 'B-303',
    type: '2+1 Standard',
    location: 'Level 3, West Wing',
    status: 'Vacant'
  }
];

interface ApartmentsProps {
  onNavigate: (screen: any) => void;
}

import { useFirebase } from '../lib/FirebaseProvider';

export const Apartments: React.FC<ApartmentsProps> = ({ onNavigate }) => {
  const { isAuthReady, user } = useFirebase();
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [liveApartments, setLiveApartments] = useState<Apartment[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingApt, setEditingApt] = useState<Apartment | null>(null);
  const [newApt, setNewApt] = useState<Partial<Apartment>>({
    unit: '',
    type: '2+1 Standart',
    location: '',
    status: 'Vacant'
  });

  const handleAddApartment = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'apartments'), {
        ...newApt,
        residents: []
      });
      setIsAddModalOpen(false);
      setNewApt({ unit: '', type: '2+1 Standart', location: '', status: 'Vacant' });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'apartments');
    }
  };

  const handleUpdateApartment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingApt) return;
    try {
      const aptRef = doc(db, 'apartments', editingApt.id);
      await updateDoc(aptRef, editingApt);
      setIsEditModalOpen(false);
      setEditingApt(null);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, 'apartments');
    }
  };

  const handleDeleteApartment = async (id: string) => {
    if (!window.confirm('Bu daireyi silmek istediğinize emin misiniz?')) return;
    try {
      await deleteDoc(doc(db, 'apartments', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, 'apartments');
    }
  };

  useEffect(() => {
    console.log('Apartments useEffect, isAuthReady:', isAuthReady, 'user:', user);
    if (!isAuthReady || !user) {
      console.log('Apartments useEffect, not ready or no user');
      return;
    }
    
    console.log('Apartments useEffect, user:', user.uid, user.email);

    const fetchApartments = async () => {
      try {
        console.log('Apartments fetchApartments start');
        const querySnapshot = await getDocs(collection(db, 'apartments'));
        console.log('Apartments fetchApartments success, docs count:', querySnapshot.size);
        if (querySnapshot.empty) {
          setLiveApartments(apartments);
          return;
        }
        const apts = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Apartment));
        setLiveApartments(apts);
      } catch (error) {
        console.error('Apartments fetchApartments error:', error);
        handleFirestoreError(error, OperationType.LIST, 'apartments');
      }
    };
    fetchApartments();
  }, [isAuthReady, user, db]);

  const filteredApartments = liveApartments.filter(apt => {
    const matchesFilter = filter === 'All' || apt.status === filter;
    const matchesSearch = apt.unit.toLowerCase().includes(search.toLowerCase()) || 
                         (apt.resident?.toLowerCase() || '').includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-8">
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-bold text-primary tracking-widest uppercase mb-1">PORTFÖY GENEL BAKIŞ</p>
          <h2 className="text-3xl font-headline font-extrabold text-on-background">Daire Yönetimi</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <button 
            onClick={() => onNavigate('settings')}
            className="flex items-center gap-2 px-5 py-2.5 bg-surface-container-high hover:bg-surface-container-highest text-on-surface-variant rounded-lg font-semibold transition-all"
          >
            <Download className="w-4 h-4" /> Listeyi Dışa Aktar
          </button>
          <button 
            onClick={() => onNavigate('settings')}
            className="flex items-center gap-2 px-5 py-2.5 bg-surface-container-high hover:bg-surface-container-highest text-on-surface-variant rounded-lg font-semibold transition-all"
          >
            <Upload className="w-4 h-4" /> Toplu İçe Aktar
          </button>
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-primary text-on-primary rounded-lg font-semibold hover:opacity-90 transition-all shadow-sm"
          >
            <Plus className="w-4 h-4" /> Yeni Daire Ekle
          </button>
        </div>
      </div>

      {/* Add Apartment Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-surface-container-low w-full max-w-md rounded-3xl shadow-2xl border border-white/10 overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-white/10 flex justify-between items-center">
              <h3 className="text-xl font-headline font-bold">Yeni Daire Ekle</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="p-2 hover:bg-surface-container-high rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddApartment} className="p-6 space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-outline uppercase px-1">ÜNİTE NO</label>
                <input 
                  type="text" 
                  required
                  value={newApt.unit}
                  onChange={e => setNewApt({...newApt, unit: e.target.value})}
                  placeholder="Örn: A-102"
                  className="w-full px-4 py-2.5 bg-surface-container-lowest border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-outline uppercase px-1">DAİRE TİPİ</label>
                <select 
                  value={newApt.type}
                  onChange={e => setNewApt({...newApt, type: e.target.value})}
                  className="w-full px-4 py-2.5 bg-surface-container-lowest border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-primary/20"
                >
                  <option>1+1 Kompakt</option>
                  <option>2+1 Standart</option>
                  <option>3+1 Premium</option>
                  <option>Penthouse</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-outline uppercase px-1">KONUM / BLOK</label>
                <input 
                  type="text" 
                  required
                  value={newApt.location}
                  onChange={e => setNewApt({...newApt, location: e.target.value})}
                  placeholder="Örn: A Blok, 1. Kat"
                  className="w-full px-4 py-2.5 bg-surface-container-lowest border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-outline uppercase px-1">DURUM</label>
                <select 
                  value={newApt.status}
                  onChange={e => setNewApt({...newApt, status: e.target.value as any})}
                  className="w-full px-4 py-2.5 bg-surface-container-lowest border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-primary/20"
                >
                  <option value="Vacant">Boş</option>
                  <option value="Occupied">Dolu</option>
                  <option value="For Rent">Kiralık</option>
                </select>
              </div>
              <div className="pt-4 flex gap-3">
                <button 
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="flex-1 py-2.5 bg-surface-container-high text-on-surface font-bold rounded-xl hover:bg-surface-container-highest transition-all"
                >
                  İptal
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-2.5 bg-primary text-on-primary font-bold rounded-xl hover:opacity-90 transition-all shadow-lg"
                >
                  Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Apartment Modal */}
      {isEditModalOpen && editingApt && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-surface-container-low w-full max-w-md rounded-3xl shadow-2xl border border-white/10 overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-white/10 flex justify-between items-center">
              <h3 className="text-xl font-headline font-bold">Daireyi Düzenle</h3>
              <button onClick={() => setIsEditModalOpen(false)} className="p-2 hover:bg-surface-container-high rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleUpdateApartment} className="p-6 space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-outline uppercase px-1">ÜNİTE NO</label>
                <input 
                  type="text" 
                  required
                  value={editingApt.unit}
                  onChange={e => setEditingApt({...editingApt, unit: e.target.value})}
                  className="w-full px-4 py-2.5 bg-surface-container-lowest border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-outline uppercase px-1">DAİRE TİPİ</label>
                <select 
                  value={editingApt.type}
                  onChange={e => setEditingApt({...editingApt, type: e.target.value})}
                  className="w-full px-4 py-2.5 bg-surface-container-lowest border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-primary/20"
                >
                  <option>1+1 Kompakt</option>
                  <option>2+1 Standart</option>
                  <option>3+1 Premium</option>
                  <option>Penthouse</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-outline uppercase px-1">KONUM / BLOK</label>
                <input 
                  type="text" 
                  required
                  value={editingApt.location}
                  onChange={e => setEditingApt({...editingApt, location: e.target.value})}
                  className="w-full px-4 py-2.5 bg-surface-container-lowest border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-outline uppercase px-1">DURUM</label>
                <select 
                  value={editingApt.status}
                  onChange={e => setEditingApt({...editingApt, status: e.target.value as any})}
                  className="w-full px-4 py-2.5 bg-surface-container-lowest border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-primary/20"
                >
                  <option value="Vacant">Boş</option>
                  <option value="Occupied">Dolu</option>
                  <option value="For Rent">Kiralık</option>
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

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-surface-container-low rounded-2xl">
        <FilterSelect label="Blok" options={['Tüm Bloklar', 'A Blok', 'B Blok', 'C Blok']} />
        <FilterSelect label="Durum" options={['Tüm Durumlar', 'Dolu', 'Boş', 'Kiralık']} />
        <FilterSelect label="Daire Tipi" options={['Tüm Tipler', '1+1 Kompakt', '2+1 Standart', '3+1 Premium', 'Penthouse']} />
        <div className="flex items-end">
          <button className="w-full py-2.5 bg-surface-container-highest hover:bg-outline-variant/30 text-on-surface font-bold rounded-xl transition-all">
            Filtreleri Temizle
          </button>
        </div>
      </div>

      {/* Apartment Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredApartments.map((apt) => (
          <ApartmentCard 
            key={apt.id} 
            apartment={apt} 
            onNavigate={onNavigate} 
            onEdit={() => {
              setEditingApt(apt);
              setIsEditModalOpen(true);
            }}
            onDelete={() => handleDeleteApartment(apt.id)}
          />
        ))}
      </div>

      {/* Future Changes Table */}
      <section className="mt-12 space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary-fixed rounded-lg">
            <TrendingUp className="w-5 h-5 text-primary" />
          </div>
          <h3 className="text-xl font-headline font-bold">Gelecek Portföy Değişimleri</h3>
        </div>
        <div className="bg-surface-container-low rounded-3xl overflow-hidden p-1">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                <th className="px-6 py-4">Ünite</th>
                <th className="px-6 py-4">Tip</th>
                <th className="px-6 py-4">Mevcut Sakin</th>
                <th className="px-6 py-4">Kira Durumu</th>
                <th className="px-6 py-4">AI Tahmini</th>
                <th className="px-6 py-4">İşlem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/20">
              {liveApartments.filter(a => a.aiInsight || a.leaseEnd?.includes('2023')).map((apt) => (
                <tr key={apt.id} className="hover:bg-surface-container-lowest transition-colors group">
                  <td className="px-6 py-4 font-bold">{apt.unit}</td>
                  <td className="px-6 py-4 text-sm">{apt.type}</td>
                  <td className="px-6 py-4 text-sm">{apt.resident}</td>
                  <td className={cn(
                    "px-6 py-4 text-sm font-medium",
                    apt.aiInsight ? "text-error" : "text-on-surface-variant"
                  )}>
                    {apt.aiInsight ? `Sona Eriyor (${apt.unit === 'B-405' ? '28' : '45'} gün)` : `Aktif (14 ay kaldı)`}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-1.5 bg-surface-container rounded-full overflow-hidden">
                        <div 
                          className={cn("h-full", apt.probability ? (parseInt(apt.probability) > 90 ? "bg-error" : "bg-primary-container") : "bg-green-500")} 
                          style={{ width: apt.probability || '12%' }}
                        ></div>
                      </div>
                      <span className={cn("text-[10px] font-bold", apt.probability ? (parseInt(apt.probability) > 90 ? "text-error" : "text-primary") : "text-outline")}>
                        {apt.probability ? (parseInt(apt.probability) > 90 ? "Yüksek Olasılık" : "Muhtemel Boşalma") : "Düşük Risk"}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <button 
                      onClick={() => onNavigate('settings')}
                      className="text-primary text-xs font-bold hover:underline"
                    >
                      {apt.unit === 'A-601' ? 'İlana Ver' : apt.unit === 'B-405' ? 'Yenile' : 'Yönet'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

const FilterSelect: React.FC<{ label: string; options: string[] }> = ({ label, options }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-[10px] font-bold text-outline-variant uppercase px-1">{label}</label>
    <select className="bg-surface-container-lowest border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-primary/20 cursor-pointer py-2.5">
      {options.map(opt => <option key={opt}>{opt}</option>)}
    </select>
  </div>
);

const ApartmentCard: React.FC<{ 
  apartment: Apartment; 
  onNavigate: (screen: any) => void;
  onEdit: () => void;
  onDelete: () => void;
}> = ({ apartment, onNavigate, onEdit, onDelete }) => {
  const statusStyles = {
    Occupied: "bg-secondary-container text-on-secondary-container",
    Vacant: "bg-surface-container-highest text-on-surface-variant",
    'For Rent': "bg-tertiary-fixed text-on-tertiary-fixed-variant"
  }[apartment.status];

  const statusLabel = {
    Occupied: "Dolu",
    Vacant: "Boş",
    'For Rent': "Kiralık"
  }[apartment.status];

  return (
    <div className={cn(
      "group relative bg-surface-container-lowest p-5 rounded-2xl transition-all hover:ring-1 hover:ring-primary-fixed duration-300 shadow-sm",
      apartment.aiInsight && "border-2 border-primary-fixed/30 bg-gradient-to-br from-white to-primary-fixed/5"
    )}>
      {apartment.aiInsight && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 glass-ai px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm border border-primary-fixed">
          <span className="text-[10px] font-bold text-primary whitespace-nowrap">AI: {apartment.aiInsight}</span>
        </div>
      )}
      
      <div className="flex justify-between items-start mb-4 mt-2">
        <div className="flex items-center gap-3">
          <div className={cn(
            "w-12 h-12 rounded-xl flex items-center justify-center font-headline font-extrabold text-lg",
            apartment.status === 'Vacant' ? "bg-surface-container-low text-slate-400" : "bg-primary-fixed text-primary"
          )}>
            {apartment.unit}
          </div>
          <div>
            <h4 className="font-bold text-on-surface">{apartment.type}</h4>
            <p className="text-xs text-outline">{apartment.location}</p>
          </div>
        </div>
        <span className={cn("px-2 py-1 text-[10px] font-bold rounded-md uppercase", statusStyles)}>
          {statusLabel}
        </span>
      </div>

      {apartment.status === 'Vacant' ? (
        <div className="py-10 flex flex-col items-center justify-center text-center space-y-2 opacity-60">
          <UserMinus className="w-10 h-10 text-outline-variant" />
          <p className="text-xs font-medium text-outline">Şu Anda Boş</p>
        </div>
      ) : (
        <div className="space-y-3 py-4">
          <div className="flex justify-between items-center text-sm">
            <span className="text-outline">{apartment.status === 'For Rent' ? 'İstenen Fiyat' : 'Sakin'}</span>
            <span className="font-semibold">{apartment.status === 'For Rent' ? apartment.price : apartment.resident}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-outline">{apartment.status === 'For Rent' ? 'Başvuranlar' : 'Kira Sonu'}</span>
            <span className={cn("font-semibold", apartment.aiInsight && "text-error")}>
              {apartment.status === 'For Rent' ? `${apartment.applicants} Aktif` : apartment.leaseEnd}
            </span>
          </div>
        </div>
      )}

      <div className="pt-4 flex items-center justify-between">
        <button 
          onClick={() => onNavigate('settings')}
          className="text-sm font-bold text-primary hover:underline"
        >
          {apartment.status === 'Vacant' ? 'Sakin Ata' : apartment.status === 'For Rent' ? 'Teklifleri İncele' : apartment.aiInsight ? 'Taşınmayı Yönet' : 'Detayları Gör'}
        </button>
        {apartment.status === 'Occupied' ? (
          <div className="flex -space-x-2">
            <img 
              src={`https://picsum.photos/seed/${apartment.unit}1/32/32`} 
              className="h-6 w-6 rounded-full ring-2 ring-white" 
              alt="Resident"
              referrerPolicy="no-referrer"
            />
            {apartment.residents && (
              <img 
                src={`https://picsum.photos/seed/${apartment.unit}2/32/32`} 
                className="h-6 w-6 rounded-full ring-2 ring-white" 
                alt="Resident"
                referrerPolicy="no-referrer"
              />
            )}
          </div>
        ) : (
          <div className="flex gap-2">
            <button 
              onClick={onEdit}
              className="p-2 text-outline hover:text-primary transition-colors"
              title="Düzenle"
            >
              <Edit className="w-4 h-4" />
            </button>
            <button 
              onClick={onDelete}
              className="p-2 text-outline hover:text-error transition-colors"
              title="Sil"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
