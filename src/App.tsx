import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopNav } from './components/TopNav';
import { Dashboard } from './components/Dashboard';
import { Apartments } from './components/Apartments';
import { Payments } from './components/Payments';
import { Invoices } from './components/Invoices';
import { Expenses } from './components/Expenses';
import { Complaints } from './components/Complaints';
import { Settings } from './components/Settings';
import { AIAssistant } from './components/AIAssistant';
import { LandingPage } from './components/LandingPage';
import { AuthPage } from './components/AuthPage';
import { SuperAdmin } from './components/SuperAdmin';
import { SuperAdminLogin } from './components/SuperAdminLogin';
import Contact from './components/Contact';
import { Screen } from './types';
import { Sparkles, LogIn, Mail, Lock, UserPlus, ArrowLeft, Building2 } from 'lucide-react';
import { Toaster } from 'sonner';
import { FirebaseProvider, useFirebase, seedDatabase } from './lib/FirebaseProvider';
import { logout, loginWithEmail, registerWithEmail } from './lib/firebase';

function AppContent() {
  const [activeScreen, setActiveScreen] = useState<Screen>('dashboard');
  const [previousScreen, setPreviousScreen] = useState<Screen>('dashboard');
  const { user, loading, isAuthReady } = useFirebase();

  const handleNavigate = (screen: Screen) => {
    if (screen !== 'ai-assistant') {
      setPreviousScreen(screen);
    }
    setActiveScreen(screen);
  };
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [showContact, setShowContact] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [viewingLandingPage, setViewingLandingPage] = useState(false);
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);
  const [showSuperAdminLogin, setShowSuperAdminLogin] = useState(false);

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    try {
      await loginWithEmail(email, password);
    } catch (err: any) {
      setAuthError(err.message);
    }
  };


  const renderScreen = () => {
    const props = { onNavigate: handleNavigate };
    switch (activeScreen) {
      case 'dashboard':
        return <Dashboard {...props} />;
      case 'apartments':
        return <Apartments {...props} />;
      case 'payments':
        return <Payments {...props} />;
      case 'invoices':
        return <Invoices {...props} />;
      case 'expenses':
        return <Expenses {...props} />;
      case 'complaints':
        return <Complaints {...props} />;
      case 'settings':
        return <Settings {...props} />;
      case 'ai-assistant':
        return <AIAssistant {...props} activeScreen={activeScreen} contextScreen={previousScreen} />;
      case 'super-admin':
        return <SuperAdmin onNavigate={handleNavigate} activeSubScreen="dashboard" />;
      case 'super-admin-sites':
        return <SuperAdmin onNavigate={handleNavigate} activeSubScreen="sites" />;
      case 'super-admin-apartments':
        return <SuperAdmin onNavigate={handleNavigate} activeSubScreen="apartments" />;
      case 'super-admin-payments':
        return <SuperAdmin onNavigate={handleNavigate} activeSubScreen="payments" />;
      case 'super-admin-settings':
        return <SuperAdmin onNavigate={handleNavigate} activeSubScreen="settings" />;
      case 'super-admin-managers':
        return <SuperAdmin onNavigate={handleNavigate} activeSubScreen="managers" />;
      case 'contact':
        return <Contact />;
      default:
        return <Dashboard {...props} />;
    }
  };

  const getTitle = () => {
    switch (activeScreen) {
      case 'dashboard': return 'Mimari Zeka';
      case 'apartments': return 'Daire Yönetimi';
      case 'payments': return 'Aidat ve Ödemeler';
      case 'invoices': return 'Faturalar';
      case 'expenses': return 'Giderler';
      case 'complaints': return 'Şikayet ve Talepler';
      case 'settings': return 'Ayarlar';
      case 'ai-assistant': return 'Yapay Zeka Asistanı';
      case 'super-admin': return 'Global Kontrol Merkezi';
      case 'super-admin-sites': return 'Kayıtlı Siteler';
      case 'super-admin-apartments': return 'Global Daire Portföyü';
      case 'super-admin-payments': return 'Global Finansal Akış';
      case 'super-admin-settings': return 'Global Ayarlar';
      case 'contact': return 'İletişim';
      default: return 'Skyline Heights';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const handleLogout = async () => {
    if (isSuperAdmin) {
      setIsSuperAdmin(false);
    }
    setShowAuth(false);
    setViewingLandingPage(false);
    setActiveScreen('dashboard');
    if (user) {
      await logout();
    }
  };

  const renderMainContent = () => {
    if ((!user && !isSuperAdmin) || viewingLandingPage) {
      if (showContact) {
        return (
          <div className="min-h-screen bg-surface relative">
            <button 
              onClick={() => setShowContact(false)}
              className="absolute top-8 left-8 z-50 text-slate-600 dark:text-slate-400 hover:text-indigo-600 flex items-center gap-2 font-bold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Geri Dön
            </button>
            <div className="pt-20">
              <Contact />
            </div>
          </div>
        );
      }

      if (showAuth) {
        return (
          <AuthPage 
            email={email}
            setEmail={setEmail}
            password={password}
            setPassword={setPassword}
            handleEmailAuth={handleEmailAuth}
            authError={authError}
            onSuperAdminClick={() => setShowSuperAdminLogin(true)}
            onBackToLanding={() => setShowAuth(false)}
          />
        );
      }

      return (
        <LandingPage 
          isLoggedIn={!!user || isSuperAdmin}
          onGoToDashboard={() => setViewingLandingPage(false)}
          onLoginClick={() => {
            setViewingLandingPage(false);
            setShowAuth(true);
          }}
          onSuperAdminClick={() => setShowSuperAdminLogin(true)}
        />
      );
    }

    return (
      <div className="flex min-h-screen bg-surface">
        <Sidebar 
          activeScreen={activeScreen} 
          onNavigate={handleNavigate} 
          isSuperAdmin={isSuperAdmin} 
          onLogout={handleLogout}
          onSuperAdminClick={() => setShowSuperAdminLogin(true)}
          onBackToLanding={() => setViewingLandingPage(true)}
        />
        
        <div className="flex-1 flex flex-col min-w-0">
          <TopNav 
            title={getTitle()} 
            onNavigate={handleNavigate} 
            activeScreen={activeScreen}
            isSuperAdmin={isSuperAdmin}
            onLogout={handleLogout}
          />
          
          <main className="flex-1 p-4 md:p-8">
            {renderScreen()}
          </main>
        </div>
      </div>
    );
  };

  return (
    <>
      <Toaster position="top-right" richColors />
      {renderMainContent()}

      {showSuperAdminLogin && (
        <SuperAdminLogin 
          onLoginSuccess={() => {
            setIsSuperAdmin(true);
            setActiveScreen('super-admin');
            setShowSuperAdminLogin(false);
          }}
          onCancel={() => setShowSuperAdminLogin(false)}
        />
      )}

      {/* Floating AI FAB */}
      {user && activeScreen !== 'ai-assistant' && (
        <div className="fixed bottom-8 right-8 z-50">
          <button 
            onClick={() => handleNavigate('ai-assistant')}
            className="w-14 h-14 bg-gradient-to-br from-primary to-primary-container text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-105 transition-transform group relative"
          >
            <Sparkles className="w-8 h-8 fill-current" />
            <div className="absolute right-16 bg-white py-2 px-4 rounded-xl shadow-xl border border-primary/10 whitespace-nowrap text-xs font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              Bugün mülklerinizle ilgili size nasıl yardımcı olabilirim?
            </div>
          </button>
        </div>
      )}

    </>
  );
}

export default function App() {
  return (
    <FirebaseProvider>
      <AppContent />
    </FirebaseProvider>
  );
}
