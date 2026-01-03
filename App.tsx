
import React, { useState, useEffect } from 'react';
import { Step, UserData, NavTab, PLANS, DeployedSite } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import StepSearch from './components/StepSearch';
import StepUserInfo from './components/StepUserInfo';
import StepPlans from './components/StepPlans';
import StepPayment from './components/StepPayment';
import StepDeploy from './components/StepDeploy';
import StepSuccess from './components/StepSuccess';
import StepDashboard from './components/StepDashboard';
import Login from './components/Login';
import TabContent from './components/TabContent';
import PromotionBanner from './components/PromotionBanner';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<Step>(Step.SEARCH);
  const [activeTab, setActiveTab] = useState<NavTab>(NavTab.HOME);
  const [showLogin, setShowLogin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isOfferActive, setIsOfferActive] = useState(true);
  
  const initialUserData: UserData = {
    domain: '',
    country: 'Bangladesh',
    address: '',
    mobile: '',
    planDuration: 1,
    totalPrice: 1800,
    email: '',
    paymentNumber: '',
    transactionId: '',
    sites: []
  };

  const [userData, setUserData] = useState<UserData>(initialUserData);

  // Check offer expiry
  useEffect(() => {
    const checkOffer = () => {
      const now = new Date();
      const endOfDay = new Date();
      endOfDay.setHours(23, 59, 59, 999);
      if (now.getTime() > endOfDay.getTime()) {
        setIsOfferActive(false);
      }
    };
    checkOffer();
    const interval = setInterval(checkOffer, 60000);
    return () => clearInterval(interval);
  }, []);

  // Load accounts and session on mount
  useEffect(() => {
    const savedAccounts = localStorage.getItem('cloudnode_v4_accounts');
    const allAccs = savedAccounts ? JSON.parse(savedAccounts) : {};
    
    const activeSession = localStorage.getItem('cloudnode_v4_session');
    if (activeSession && allAccs[activeSession]) {
      setUserData(allAccs[activeSession]);
      setIsLoggedIn(true);
      setCurrentStep(Step.DASHBOARD);
    }
  }, []);

  // Sync current userData to localStorage
  useEffect(() => {
    if (isLoggedIn && userData.email) {
      const savedAccounts = localStorage.getItem('cloudnode_v4_accounts');
      const allAccs = savedAccounts ? JSON.parse(savedAccounts) : {};
      const updatedAccounts = { ...allAccs, [userData.email]: userData };
      localStorage.setItem('cloudnode_v4_accounts', JSON.stringify(updatedAccounts));
    }
  }, [userData, isLoggedIn]);

  const finalizeRegistration = () => {
    const plan = PLANS.find(p => p.years === userData.planDuration) || PLANS[0];
    const isAfifSite = userData.email === 'afif34643@gmail.com' && userData.domain === 'abidasfoodgallary';
    
    const newSite: DeployedSite = {
      id: 'CN-' + Math.random().toString(36).substr(2, 6).toUpperCase(),
      domain: userData.domain,
      planLabel: plan.label,
      planDuration: userData.planDuration,
      price: userData.totalPrice,
      paymentNumber: userData.paymentNumber || userData.mobile,
      transactionId: userData.transactionId || 'TXN' + Math.random().toString(36).substr(2, 8).toUpperCase(),
      registrationDate: new Date().toLocaleDateString(),
      expiryDate: new Date(new Date().setFullYear(new Date().getFullYear() + userData.planDuration)).toLocaleDateString(),
      logoUrl: isAfifSite ? 'https://i.postimg.cc/vZcHYFJV/abidasfoodgallary.jpg' : undefined
    };

    setUserData(prev => ({
      ...prev,
      sites: [newSite, ...prev.sites]
    }));
  };

  const deleteSite = (id: string) => {
    if (window.confirm("Are you sure? This will remove the node from your inventory.")) {
      setUserData(prev => ({
        ...prev,
        sites: prev.sites.filter(s => s.id !== id)
      }));
    }
  };

  const nextStep = () => {
    if (currentStep === Step.DEPLOY) {
      finalizeRegistration();
    }
    const steps = Object.values(Step);
    const currentIndex = steps.indexOf(currentStep);
    if (currentIndex < steps.length - 1) setCurrentStep(steps[currentIndex + 1]);
  };

  const handleLoginSuccess = (email: string) => {
    setIsLoggedIn(true);
    setShowLogin(false);
    localStorage.setItem('cloudnode_v4_session', email);
    
    const savedAccounts = localStorage.getItem('cloudnode_v4_accounts');
    const allAccs = savedAccounts ? JSON.parse(savedAccounts) : {};
    
    if (allAccs[email]) {
      setUserData({
        ...allAccs[email],
        domain: userData.domain || allAccs[email].domain,
        mobile: userData.mobile || allAccs[email].mobile
      });
      if (allAccs[email].sites.length > 0 && !userData.domain) {
        setCurrentStep(Step.DASHBOARD);
      }
    } else {
      let newUser = { ...initialUserData, email, sites: [] };
      if (email === 'afif34643@gmail.com') {
        newUser.sites = [{
          id: 'CN-AFIF-001',
          domain: 'abidasfoodgallary',
          planLabel: 'Ultimate Enterprise',
          planDuration: 4,
          price: 4500,
          paymentNumber: '01892604589',
          transactionId: 'TXN8K4P2Q9',
          registrationDate: '01/01/2026',
          expiryDate: '01/01/2030',
          logoUrl: 'https://i.postimg.cc/vZcHYFJV/abidasfoodgallary.jpg'
        }];
      }
      setUserData(newUser);
      setCurrentStep(newUser.sites.length > 0 ? Step.DASHBOARD : Step.SEARCH);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserData(initialUserData);
    localStorage.removeItem('cloudnode_v4_session');
    setCurrentStep(Step.SEARCH);
    setActiveTab(NavTab.HOME);
  };

  const renderStep = () => {
    if (activeTab !== NavTab.HOME) {
      return (
        <TabContent 
          tab={activeTab} 
          isLoggedIn={isLoggedIn} 
          userData={userData} 
          onManageDomain={() => { setActiveTab(NavTab.HOME); setCurrentStep(Step.DASHBOARD); }}
          onStartRegistration={() => { setActiveTab(NavTab.HOME); setCurrentStep(Step.SEARCH); }}
        />
      );
    }

    switch (currentStep) {
      case Step.SEARCH:
        return <StepSearch onNext={(domain) => { setUserData(p => ({ ...p, domain })); nextStep(); }} />;
      case Step.USER_INFO:
        return <StepUserInfo data={userData} onUpdate={d => setUserData(p => ({ ...p, ...d }))} onNext={nextStep} onBack={() => setCurrentStep(Step.SEARCH)} />;
      case Step.PLANS:
        return <StepPlans isOfferActive={isOfferActive} data={userData} onUpdate={d => setUserData(p => ({ ...p, ...d }))} onNext={nextStep} onBack={() => setCurrentStep(Step.USER_INFO)} />;
      case Step.PAYMENT:
        return <StepPayment data={userData} onUpdate={d => setUserData(p => ({ ...p, ...d }))} onNext={nextStep} onBack={() => setCurrentStep(Step.PLANS)} />;
      case Step.DEPLOY:
        return <StepDeploy onNext={nextStep} />;
      case Step.SUCCESS:
        return <StepSuccess data={userData} onDashboard={() => setCurrentStep(Step.DASHBOARD)} />;
      case Step.DASHBOARD:
        return <StepDashboard data={userData} onAddNew={() => setCurrentStep(Step.SEARCH)} onDeleteSite={deleteSite} />;
      default:
        return <StepSearch onNext={(domain) => { setUserData(p => ({ ...p, domain })); nextStep(); }} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <PromotionBanner />
      <Header 
        isLoggedIn={isLoggedIn} 
        userData={userData}
        onLoginClick={() => setShowLogin(true)} 
        onLogout={handleLogout}
        onTabChange={setActiveTab}
        activeTab={activeTab}
      />
      {showLogin && <Login onClose={() => setShowLogin(false)} onLoginSuccess={handleLoginSuccess} />}
      <main className="flex-grow flex items-center justify-center p-4 md:p-8">
        <div className={`w-full ${currentStep === Step.DASHBOARD ? 'max-w-7xl' : 'max-w-4xl'} bg-white rounded-[3rem] shadow-[0_25px_100px_-15px_rgba(0,0,0,0.1)] border border-slate-100 transition-all duration-500 overflow-hidden`}>
          {currentStep !== Step.DASHBOARD && activeTab === NavTab.HOME && (
            <div className="h-1.5 bg-slate-50 w-full overflow-hidden">
              <div className="h-full bg-blue-600 transition-all duration-700" style={{ width: `${(Object.values(Step).indexOf(currentStep) + 1) / (Object.values(Step).length - 1) * 100}%` }} />
            </div>
          )}
          <div className="p-6 md:p-14">{renderStep()}</div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
