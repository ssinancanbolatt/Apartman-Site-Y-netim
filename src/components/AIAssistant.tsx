import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Paperclip, 
  Info, 
  Building2, 
  CalendarDays,
  Search,
  Download,
  TrendingUp,
  Sparkles
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { db, collection, getDocs, query, where, OperationType, handleFirestoreError } from '../lib/firebase';
import { useFirebase } from '../lib/FirebaseProvider';

import { GoogleGenAI } from "@google/genai";

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  time: string;
  isProactive?: boolean;
  table?: {
    headers: string[];
    rows: string[][];
    footer?: { label: string; value: string };
  };
}

interface AIAssistantProps {
  onNavigate: (screen: any) => void;
  activeScreen?: string;
  contextScreen?: string;
}

export const AIAssistant: React.FC<AIAssistantProps> = ({ onNavigate, activeScreen, contextScreen }) => {
  const { user, isAuthReady } = useFirebase();
  const [isGenerating, setIsGenerating] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      role: 'assistant',
      content: 'Merhaba! Ben Mimari AI. Skyline Heights mülklerinizle ilgili finansal verileri, bakım durumlarını ve doluluk oranlarını gerçek zamanlı analiz edebilirim. Size nasıl yardımcı olabilirim?',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Proactive Insight Logic
  useEffect(() => {
    if (isAuthReady && contextScreen) {
      generateProactiveInsight();
    }
  }, [isAuthReady, contextScreen]);

  const generateProactiveInsight = async () => {
    if (isGenerating) return;
    setIsGenerating(true);

    try {
      let contextData = "";
      
      // Fetch relevant data based on contextScreen
      if (contextScreen === 'payments') {
        const snapshot = await getDocs(collection(db, 'payments'));
        const overdue = snapshot.docs.filter(d => d.data().status === 'Overdue').length;
        const total = snapshot.docs.length;
        contextData = `Şu an Aidat ve Ödemeler ekranındasınız. Toplam ${total} ödeme kaydı var ve bunlardan ${overdue} tanesi gecikmiş durumda.`;
      } else if (contextScreen === 'apartments') {
        const snapshot = await getDocs(collection(db, 'apartments'));
        const vacant = snapshot.docs.filter(d => d.data().status === 'Vacant').length;
        contextData = `Şu an Daire Yönetimi ekranındasınız. Toplam ${snapshot.docs.length} daireden ${vacant} tanesi şu an boş.`;
      } else if (contextScreen === 'dashboard') {
        contextData = `Şu an ana kontrol panelindesiniz. Genel mülk performansını inceliyorsunuz.`;
      }

      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Kullanıcı şu an "${contextScreen}" ekranında. Bağlam verisi: ${contextData}. 
        Kullanıcıya bu ekranla ilgili proaktif, kısa ve profesyonel bir içgörü veya öneri sun. 
        Örneğin: "Gecikmiş ödemeler için otomatik hatırlatıcı göndermemi ister misiniz?" veya "Boş daireler için ilan oluşturabilirim."
        Yanıtın sadece asistanın söyleyeceği cümle olsun.`,
        config: {
          systemInstruction: "Sen profesyonel bir mülk yönetimi asistanısın. Kullanıcının bulunduğu ekrana göre proaktif içgörüler sunarsın.",
          temperature: 0.7,
        }
      });

      const insight = response.text;
      if (insight) {
        const newMessage: Message = {
          id: Date.now().toString(),
          role: 'assistant',
          content: insight,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isProactive: true
        };
        setMessages(prev => [...prev, newMessage]);
      }
    } catch (error) {
      console.error("Proactive insight error:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  // Dynamic data fetching for "Ocak aidatlarını özetle"
  const fetchJanuarySummary = async () => {
    if (!isAuthReady) return;
    
    try {
      const q = query(collection(db, 'payments'), where('month', '==', 'Ocak'));
      const querySnapshot = await getDocs(q);
      
      const rows: string[][] = [];
      let totalAmount = 0;
      
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        // Extract numeric value from amount string (e.g., "₺12.450" -> 12450)
        const numericAmount = parseInt(data.amount.replace(/[^\d]/g, '')) || 0;
        totalAmount += numericAmount;
        
        rows.push([
          data.unitId || 'Bilinmiyor',
          data.status === 'Paid' ? 'Ödendi' : 'Bekliyor',
          data.amount
        ]);
      });

      if (rows.length === 0) {
        return {
          content: 'Ocak ayı için henüz herhangi bir ödeme kaydı bulunamadı.',
          table: undefined
        };
      }

      return {
        content: 'Elbette! Veritabanından aldığım güncel verilere göre Ocak ayı tahsilat özeti şu şekildedir:',
        table: {
          headers: ['Blok/Ünite', 'Durum', 'Tutar'],
          rows: rows,
          footer: { label: 'Toplam Tahsilat', value: `${totalAmount.toLocaleString('tr-TR')} ₺` }
        }
      };
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'payments');
      return {
        content: 'Üzgünüm, verileri çekerken bir hata oluştu. Lütfen daha sonra tekrar deneyin.',
        table: undefined
      };
    }
  };

  const handleSend = async (overrideInput?: string) => {
    const messageText = overrideInput || input;
    if (!messageText.trim()) return;
    
    const newMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: messageText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages(prev => [...prev, newMessage]);
    setInput(''); // Always clear input after sending
    setIsGenerating(true);
    
    try {
      // Check for specific query
      if (messageText.toLowerCase().includes('ocak') && messageText.toLowerCase().includes('aidat')) {
        const summary = await fetchJanuarySummary();
        const aiResponse: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: summary?.content || 'Verilere şu an ulaşılamıyor.',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          table: summary?.table
        };
        setMessages(prev => [...prev, aiResponse]);
      } else {
        // Generic AI response using Gemini
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
        const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: `Kullanıcı sorusu: "${messageText}". 
          Şu anki ekran bağlamı: ${contextScreen}. 
          Lütfen profesyonel, mülk yönetimi odaklı bir yanıt ver.`,
          config: {
            systemInstruction: "Sen Skyline Heights mülk yönetim asistanısın. Kullanıcılara mülkleri, ödemeleri ve kiracıları hakkında bilgi verirsin.",
            temperature: 0.7,
          }
        });

        const aiResponse: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: response.text || "Üzgünüm, şu an yanıt oluşturamıyorum.",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, aiResponse]);
      }
    } catch (error) {
      console.error("AI Error:", error);
      const errorMsg: Message = {
        id: Date.now().toString(),
        role: 'assistant',
        content: "Üzgünüm, bir hata oluştu. Lütfen tekrar deneyin.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSuggestionClick = (label: string) => {
    setInput(label);
    // We trigger handleSend with the label directly to ensure immediate response
    handleSend(label);
  };

  return (
    <div className="flex h-[calc(100vh-80px)] bg-surface-container-low/40 backdrop-blur-sm rounded-3xl overflow-hidden border border-surface-container-highest/30">
      {/* Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-8">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={cn(
                "flex flex-col gap-2 max-w-[90%]",
                msg.role === 'user' ? "items-end ml-auto" : "items-start",
                msg.isProactive && "animate-in slide-in-from-left-4 duration-500"
              )}
            >
              {msg.role === 'assistant' && (
                <div className="flex items-center gap-3 mb-1">
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center text-white",
                    msg.isProactive ? "bg-indigo-600 shadow-indigo-500/20" : "bg-gradient-to-br from-primary to-primary-container"
                  )}>
                    <Sparkles className="w-4 h-4 fill-current" />
                  </div>
                  <span className="font-headline font-bold text-xs uppercase tracking-widest text-primary">
                    {msg.isProactive ? "PROAKTİF İÇGÖRÜ" : "MİMARİ AI"}
                  </span>
                </div>
              )}
              
              <div className={cn(
                "px-6 py-4 shadow-sm font-body text-[15px] leading-relaxed transition-all",
                msg.role === 'user' 
                  ? "bg-white rounded-3xl rounded-tr-none text-on-surface" 
                  : cn(
                      "rounded-3xl rounded-tl-none w-full md:w-auto min-w-[320px]",
                      msg.isProactive 
                        ? "bg-indigo-50 border border-indigo-100 text-indigo-900" 
                        : "bg-secondary-container text-on-secondary-container"
                    )
              )}>
                <p>{msg.content}</p>
                
                {msg.table && (
                  <div className="mt-4 bg-white/40 rounded-xl overflow-hidden backdrop-blur-md">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-on-secondary-container/10">
                          {msg.table.headers.map(h => (
                            <th key={h} className="px-4 py-3 font-bold uppercase tracking-wider text-[10px]">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="font-medium">
                        {msg.table.rows.map((row, i) => (
                          <tr key={i} className="hover:bg-white/20 transition-colors">
                            {row.map((cell, j) => (
                              <td key={j} className={cn("px-4 py-3", j === row.length - 1 && "text-right font-bold")}>{cell}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                      {msg.table.footer && (
                        <tfoot>
                          <tr className="bg-white/60">
                            <td className="px-4 py-3 font-bold uppercase tracking-wider text-[10px]" colSpan={msg.table.headers.length - 1}>
                              {msg.table.footer.label}
                            </td>
                            <td className="px-4 py-3 text-right font-black text-primary text-sm">
                              {msg.table.footer.value}
                            </td>
                          </tr>
                        </tfoot>
                      )}
                    </table>
                  </div>
                )}
                
                {msg.role === 'assistant' && (
                  <p className="text-[10px] italic opacity-80 mt-4">Bu ay tahsilat verimliliği %94.2 seviyesindedir.</p>
                )}
              </div>
              
              <span className="text-[10px] text-on-surface-variant/60 font-medium px-2 uppercase tracking-tighter">
                {msg.role === 'user' ? 'İletildi' : 'Yanıtlandı'} • {msg.time}
              </span>
            </div>
          ))}
          
          {isGenerating && (
            <div className="flex items-center gap-3 animate-pulse ml-2">
              <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center text-outline">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="px-4 py-2 bg-surface-container-highest rounded-2xl rounded-tl-none text-[10px] font-black uppercase tracking-widest text-outline">
                MİMARİ AI ANALİZ EDİYOR...
              </div>
            </div>
          )}

          {/* Suggestions */}
          <div className="flex flex-wrap gap-2 pt-4">
            <SuggestionButton 
              icon={<Search className="w-4 h-4" />} 
              label="Geciktirenler kimler?" 
              onClick={() => handleSuggestionClick("Geciktirenler kimler?")}
            />
            <SuggestionButton 
              icon={<Download className="w-4 h-4" />} 
              label="Aylık raporu dışa aktar" 
              onClick={() => handleSuggestionClick("Aylık raporu dışa aktar")}
            />
            <SuggestionButton 
              icon={<TrendingUp className="w-4 h-4" />} 
              label="Yüksek giderleri göster" 
              onClick={() => handleSuggestionClick("Yüksek giderleri göster")}
            />
          </div>
        </div>

        {/* Input Area */}
        <div className="p-8 pt-0">
          <div className="relative group max-w-4xl mx-auto">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-primary-container/20 rounded-full blur opacity-25 group-focus-within:opacity-100 transition duration-1000 group-focus-within:duration-200"></div>
            <div className="relative flex items-center bg-white rounded-full p-2 shadow-xl ring-1 ring-surface-container-highest/20">
              <div className="ml-4 flex items-center text-primary">
                <Sparkles className="w-5 h-5 fill-current" />
              </div>
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                className="flex-1 border-none focus:ring-0 px-4 py-4 font-body text-sm placeholder:text-on-surface-variant/40 bg-transparent"
                placeholder="Mülk yönetimi hakkında bana her şeyi sorabilirsiniz..."
              />
              <div className="flex gap-2 mr-2">
                <button className="p-3 text-on-surface-variant/60 hover:text-primary transition-colors">
                  <Paperclip className="w-5 h-5" />
                </button>
                <button 
                  onClick={handleSend}
                  className="p-3 bg-gradient-to-r from-primary to-primary-container text-white rounded-full shadow-lg shadow-primary/30 transform active:scale-95 transition-all"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
            <p className="text-center mt-3 text-[10px] text-on-surface-variant/40 font-medium uppercase">
              MİMARİ ZEKA FİNANSAL VERİLERİ, BAKIM VE DOLULUK VERİLERİNİ GERÇEK ZAMANLI OLARAK ANALİZ EDEBİLİR.
            </p>
          </div>
        </div>
      </div>

      {/* Context Sidebar */}
      <div className="hidden lg:flex flex-col w-80 bg-surface-container-low p-6 gap-6 overflow-y-auto border-l border-surface-container-highest/30">
        <div className="flex items-center justify-between">
          <h3 className="font-headline font-bold text-on-surface-variant text-xs uppercase tracking-wider">Aktif Bağlam</h3>
          <Info className="w-4 h-4 text-on-surface-variant/40" />
        </div>

        <div className="bg-surface-container-lowest p-5 rounded-3xl shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-tertiary-fixed text-on-tertiary-fixed rounded-lg flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <p className="font-headline font-bold text-sm">Block A</p>
              <p className="text-[11px] text-on-surface-variant">Konut Kanadı</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-on-surface-variant">Toplam Doluluk</span>
              <span className="font-semibold">94%</span>
            </div>
            <div className="w-full bg-surface-container rounded-full h-1.5 overflow-hidden">
              <div className="bg-primary h-full rounded-full" style={{ width: '94%' }}></div>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              <div className="bg-surface-container-low p-2 rounded-lg text-center">
                <p className="text-[10px] text-on-surface-variant uppercase">Üniteler</p>
                <p className="font-bold text-sm">48</p>
              </div>
              <div className="bg-surface-container-low p-2 rounded-lg text-center">
                <p className="text-[10px] text-on-surface-variant uppercase">Personel</p>
                <p className="font-bold text-sm">12</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-5 rounded-3xl shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-secondary-container text-on-secondary-container rounded-lg flex items-center justify-center">
              <CalendarDays className="w-5 h-5" />
            </div>
            <p className="font-headline font-bold text-sm">Ocak Ayı Öngörüleri</p>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              <p className="text-xs text-on-surface-variant">Tahsilatlar Ara'ya göre <span className="text-primary font-bold">%12</span> arttı</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-error"></div>
              <p className="text-xs text-on-surface-variant">Bakım maliyetlerinde <span className="text-error font-bold">%5</span> artış öngörülüyor</p>
            </div>
            <button 
              onClick={() => onNavigate('dashboard')}
              className="w-full py-2 bg-surface-container text-on-surface text-[11px] font-bold rounded-lg hover:bg-surface-container-highest transition-colors"
            >
              TAM RAPORU GÖRÜNTÜLE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const SuggestionButton: React.FC<{ icon: React.ReactNode; label: string; onClick?: () => void }> = ({ icon, label, onClick }) => (
  <button 
    onClick={onClick}
    className="px-4 py-2 bg-white/80 border border-transparent hover:border-primary-container hover:text-primary transition-all rounded-full text-xs font-semibold flex items-center gap-2 shadow-sm"
  >
    {icon} {label}
  </button>
);
