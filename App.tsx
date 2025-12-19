import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import LandingPage from './components/LandingPage';
import ChatInterface from './components/ChatInterface';
import OnboardingQuiz from './components/OnboardingQuiz'; 
import Dashboard from './components/Dashboard';
import TemplatesLibrary from './components/TemplatesLibrary';
import Pricing from './components/Pricing';
import Settings from './components/Settings';
import AuthScreen from './components/AuthScreen';
import CoachInterface from './components/CoachInterface';
import LegalDocs from './components/LegalDocs';
import { ToastContainer, useToast } from './components/Toast';
import { ViewState, RewrittenResult, AppSettings, SubscriptionTier, RelationshipProfile, Memory } from './types';
import { Gift, Calendar, X, WifiOff } from 'lucide-react';
import { supabase, upsertProfile, fetchProfile, fetchHistory, logRewrite } from './services/supabase';
import { initializePurchases, checkCurrentSubscription } from './services/purchases';

const STORAGE_KEY = 'resolveai_history';
const SETTINGS_KEY = 'resolveai_settings';

interface UpcomingEvent {
  type: 'Birthday' | 'Anniversary';
  daysLeft: number;
  dateStr: string;
  name: string;
}

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.LANDING);
  const [history, setHistory] = useState<RewrittenResult[]>([]);
  const [settings, setSettings] = useState<AppSettings>({
    zeroKnowledgeMode: false,
    partnerLinked: false,
    subscriptionTier: SubscriptionTier.FREE,
    subscriptionRole: 'OWNER', 
    onboardingCompleted: false
  });
  
  const [activeReminder, setActiveReminder] = useState<UpcomingEvent | null>(null);
  const [userSession, setUserSession] = useState<any>(null);
  const [isOfflineMode, setIsOfflineMode] = useState(false);
  const { toasts, showToast, dismissToast } = useToast();

  useEffect(() => {
    const initApp = async () => {
      // 0. Initialize Purchases (RevenueCat)
      await initializePurchases();
      const verifiedTier = await checkCurrentSubscription();
      if (verifiedTier !== SubscriptionTier.FREE) {
        setSettings(prev => ({ ...prev, subscriptionTier: verifiedTier }));
      }

      let session = null;
      let localSettings: AppSettings | null = null;

      // 1. Load Local Settings
      try {
        const savedSettings = localStorage.getItem(SETTINGS_KEY);
        localSettings = savedSettings ? JSON.parse(savedSettings) : null;
      } catch (e) {
        console.error("Failed to load local settings", e);
      }

      // 2. Try Supabase Connection
      try {
        const { data, error } = await supabase.auth.getSession();
        if (error) throw error;
        session = data.session;
        setUserSession(session);
        setIsOfflineMode(false);
      } catch (e) {
        console.error("Supabase connection failed (Offline Mode active):", e);
        setIsOfflineMode(true);
      }

      // 3. If User Logged In & Online, Fetch Cloud Data
      if (session) {
        try {
          const cloudProfile = await fetchProfile();
          if (cloudProfile) {
             localSettings = { ...localSettings, profile: cloudProfile, onboardingCompleted: true } as AppSettings;
          }
          
          const cloudHistory = await fetchHistory();
          if (cloudHistory.length > 0) {
            setHistory(cloudHistory);
          } else {
             loadLocalHistory();
          }
        } catch (e) {
          console.error("Cloud sync failed (Data might be missing):", e);
          loadLocalHistory();
        }
      } else {
        loadLocalHistory();
      }

      // 4. Apply Settings to State
      if (localSettings) {
        setSettings(prev => ({
            ...prev, 
            ...localSettings, 
            // Keep the verified tier if it's better than local storage
            subscriptionTier: verifiedTier !== SubscriptionTier.FREE ? verifiedTier : (localSettings?.subscriptionTier || SubscriptionTier.FREE)
        }));
        if (localSettings?.profile) {
          checkDates(localSettings.profile);
        }
      }
      
      // Listener for Auth Changes
      try {
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
          setUserSession(session);
          if (session && currentView === ViewState.AUTH) {
             setCurrentView(ViewState.APP); 
          }
        });
        return () => subscription.unsubscribe();
      } catch (e) {
        console.error("Auth listener failed", e);
      }
    };

    initApp();
  }, []);

  const loadLocalHistory = () => {
     try {
       const savedHistory = localStorage.getItem(STORAGE_KEY);
       if (savedHistory) {
          const parsed = JSON.parse(savedHistory);
          setHistory(parsed.map((item: any) => ({ ...item, timestamp: new Date(item.timestamp) })));
       }
     } catch (e) {
       console.error("Failed to parse local history", e);
     }
  };

  const checkDates = (profile: RelationshipProfile) => {
    const events: UpcomingEvent[] = [];
    const today = new Date();
    today.setHours(0,0,0,0);

    const checkEvent = (dateStr: string | undefined, type: 'Birthday' | 'Anniversary') => {
      if (!dateStr) return;
      const evtDate = new Date(dateStr);
      evtDate.setFullYear(today.getFullYear());
      if (evtDate < today) evtDate.setFullYear(today.getFullYear() + 1);
      const diffTime = evtDate.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      if (diffDays <= 14) {
        events.push({
          type,
          daysLeft: diffDays,
          dateStr: evtDate.toLocaleDateString(undefined, { month: 'long', day: 'numeric' }),
          name: profile.partnerName
        });
      }
    };
    checkEvent(profile.partnerBirthday, 'Birthday');
    checkEvent(profile.anniversary, 'Anniversary');
    events.sort((a, b) => a.daysLeft - b.daysLeft);
    if (events.length > 0) setActiveReminder(events[0]);
  };

  useEffect(() => {
    if (!settings.zeroKnowledgeMode) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    }
  }, [history, settings.zeroKnowledgeMode]);

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }, [settings]);

  const handleSaveToHistory = async (result: RewrittenResult) => {
    if (settings.zeroKnowledgeMode) return;
    setHistory((prev) => [result, ...prev]);
    if (userSession && !isOfflineMode) {
      logRewrite(result).catch(err => console.error("Background sync failed", err));
    }
  };

  const handleNewMemory = (content: string, category: string) => {
    if (!settings.profile) return;
    const newMemory: Memory = {
      id: Date.now().toString(),
      content,
      category: category as any,
      dateAdded: new Date()
    };
    const updatedProfile = {
      ...settings.profile,
      memories: [newMemory, ...(settings.profile.memories || [])]
    };
    setSettings(prev => ({ ...prev, profile: updatedProfile }));
    if(userSession && !isOfflineMode) {
       upsertProfile(updatedProfile).catch(e => console.error("Memory sync failed", e));
    }
  };

  const handleDeleteMemory = (id: string) => {
    if (!settings.profile) return;
    const updatedProfile = {
      ...settings.profile,
      memories: (settings.profile.memories || []).filter(m => m.id !== id)
    };
    setSettings(prev => ({ ...prev, profile: updatedProfile }));
    if(userSession && !isOfflineMode) {
       upsertProfile(updatedProfile).catch(e => console.error("Memory delete sync failed", e));
    }
  };

  const handleUpdateProfile = (updated: Partial<RelationshipProfile>) => {
    if (!settings.profile) return;
    const newProfile = { ...settings.profile, ...updated };
    setSettings(prev => ({ ...prev, profile: newProfile }));
    if(userSession && !isOfflineMode) {
       upsertProfile(newProfile).catch(e => console.error("Profile sync failed", e));
    }
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  const handleUpdateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const handleUpgrade = (tier: SubscriptionTier) => {
    const role = 'OWNER'; 
    setSettings(prev => ({ ...prev, subscriptionTier: tier, subscriptionRole: role }));
    showToast(`Successfully upgraded to ${tier} plan!`, 'success');
    setCurrentView(ViewState.COACH); 
  };

  const handleGetStarted = () => {
    if (userSession) {
       if (settings.onboardingCompleted) {
         setCurrentView(ViewState.APP);
       } else {
         setCurrentView(ViewState.ONBOARDING);
       }
    } else {
       setCurrentView(ViewState.AUTH);
    }
  };

  const handleAuthComplete = () => {
    if (settings.onboardingCompleted) {
      setCurrentView(ViewState.APP);
    } else {
      setCurrentView(ViewState.ONBOARDING);
    }
  };

  const handleQuizComplete = async (profile: RelationshipProfile) => {
    setSettings(prev => ({
      ...prev,
      profile: profile,
      onboardingCompleted: true
    }));
    checkDates(profile);
    if (userSession && !isOfflineMode) {
      try {
        await upsertProfile(profile);
      } catch (e) {
        console.error("Profile save failed", e);
      }
    }
    setCurrentView(ViewState.APP);
  };

  const getDailyUsageCount = () => {
    const today = new Date();
    return history.filter(item => 
      item.timestamp.getDate() === today.getDate() &&
      item.timestamp.getMonth() === today.getMonth() &&
      item.timestamp.getFullYear() === today.getFullYear()
    ).length;
  };

  const renderContent = () => {
    const dailyUsage = getDailyUsageCount();

    switch (currentView) {
      case ViewState.LANDING:
        return (
          <LandingPage 
            onGetStarted={handleGetStarted} 
            onSeePricing={() => setCurrentView(ViewState.PRICING)} 
          />
        );
      case ViewState.AUTH:
        return (
          <AuthScreen 
            onComplete={handleAuthComplete}
            onSkip={() => setCurrentView(ViewState.ONBOARDING)}
            onShowToast={showToast}
          />
        );
      case ViewState.ONBOARDING:
        return (
          <OnboardingQuiz onComplete={handleQuizComplete} />
        );
      case ViewState.APP:
        return (
          <ChatInterface 
            onSaveToHistory={handleSaveToHistory} 
            subscriptionTier={settings.subscriptionTier}
            dailyUsage={dailyUsage}
            profile={settings.profile}
            onNewMemory={handleNewMemory}
            onNavigate={(view) => setCurrentView(view as ViewState)}
          />
        );
      case ViewState.COACH:
        return (
          <CoachInterface 
            profile={settings.profile}
            subscriptionTier={settings.subscriptionTier}
            onUpgradeClick={() => setCurrentView(ViewState.PRICING)}
            onDeleteMemory={handleDeleteMemory}
            onUpdateProfile={handleUpdateProfile} 
          />
        );
      case ViewState.DASHBOARD:
        return <Dashboard history={history} profile={settings.profile} />;
      case ViewState.TEMPLATES:
        return (
          <TemplatesLibrary 
            subscriptionTier={settings.subscriptionTier} 
            onUpgradeClick={() => setCurrentView(ViewState.PRICING)}
          />
        );
      case ViewState.PRICING:
        return (
          <Pricing 
            currentTier={settings.subscriptionTier}
            onUpgrade={handleUpgrade}
            onShowToast={showToast}
          />
        );
      case ViewState.SETTINGS:
        return (
          <Settings 
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
            onClearHistory={handleClearHistory} 
            onNavigate={setCurrentView}
            onShowToast={showToast}
          />
        );
      case ViewState.LEGAL:
        return (
          <LegalDocs onNavigate={setCurrentView} />
        );
      default:
        return <LandingPage onGetStarted={handleGetStarted} onSeePricing={() => setCurrentView(ViewState.PRICING)} />;
    }
  };

  if (currentView === ViewState.ONBOARDING || currentView === ViewState.AUTH) {
    return renderContent();
  }

  return (
    <>
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      <Layout currentView={currentView} onNavigate={setCurrentView}>
        {isOfflineMode && (
           <div className="bg-slate-800 text-slate-300 px-4 py-1 text-xs text-center flex justify-center items-center">
              <WifiOff size={12} className="mr-2" />
              Offline Mode: Changes will not sync to cloud.
           </div>
        )}

        {activeReminder && currentView !== ViewState.LANDING && (
        <div className="bg-brand-600 text-white px-4 py-3 shadow-lg relative z-40 animate-fade-in-down">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-white/20 p-2 rounded-full">
                {activeReminder.type === 'Birthday' ? <Gift size={20} /> : <Calendar size={20} />}
              </div>
              <div>
                <p className="font-bold text-sm md:text-base">
                  Upcoming Event: {activeReminder.name}'s {activeReminder.type}
                </p>
                <p className="text-xs md:text-sm text-brand-100">
                  {activeReminder.daysLeft === 0 
                    ? "It's TODAY! Make it special." 
                    : `In ${activeReminder.daysLeft} days (${activeReminder.dateStr}). Plan something nice!`}
                </p>
              </div>
            </div>
            <button 
              onClick={() => setActiveReminder(null)}
              className="p-1 hover:bg-white/20 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      )}
        {renderContent()}
      </Layout>
    </>
  );
};

export default App;