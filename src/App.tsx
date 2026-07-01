import { useState, useTransition } from 'react';
import { Card, UserProfile, Transaction } from './types';
import {
  INITIAL_PROFILE,
  INITIAL_BINDER_CARDS,
  INITIAL_TRANSACTIONS,
  ALL_MARKETPLACE_CARDS
} from './data';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import HomeView from './components/HomeView';
import SearchView from './components/SearchView';
import BinderView from './components/BinderView';
import WalletView from './components/WalletView';
import ScannerView from './components/ScannerView';
import CardDetailView from './components/CardDetailView';
import CheckoutView from './components/CheckoutView';
import { ShieldAlert, CheckCircle } from 'lucide-react';

export default function App() {
  // Main view states
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);
  
  // App-wide reactive data stores
  const [userProfile, setUserProfile] = useState<UserProfile>(INITIAL_PROFILE);
  const [binderCards, setBinderCards] = useState<Card[]>(INITIAL_BINDER_CARDS);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  
  // Search query state triggered from home game clicks
  const [searchGameFilter, setSearchGameFilter] = useState<string>('all');
  
  // Navigation stack for back button flows
  const [navHistory, setNavHistory] = useState<string[]>([]);
  
  // Status Banner / Alert message
  const [alertConfig, setAlertConfig] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  // Set up tab changes
  const handleTabChange = (newTab: string) => {
    setSelectedCard(null);
    setCurrentTab(newTab);
    setNavHistory([]);
  };

  // Navigate to standard details page
  const handleCardSelect = (card: Card) => {
    setNavHistory((prev) => [...prev, currentTab]);
    setSelectedCard(card);
    setCurrentTab('detail');
  };

  // Back button handler
  const handleBack = () => {
    if (navHistory.length > 0) {
      const prevTab = navHistory[navHistory.length - 1];
      setNavHistory((prev) => prev.slice(0, prev.length - 1));
      
      if (prevTab === 'detail' && selectedCard) {
        setCurrentTab('detail');
      } else {
        setSelectedCard(null);
        setCurrentTab(prevTab);
      }
    } else {
      setSelectedCard(null);
      setCurrentTab('home');
    }
  };

  // Handle direct category chip click on home page
  const handleGameFilterSelect = (gameId: string) => {
    setSearchGameFilter(gameId);
    setCurrentTab('search');
  };

  // AI Scanner flow success callback
  const handleConfirmScan = (scannedCard: Card) => {
    // Generate a secure clone of the scanned card to add to the binder
    const newScannedCard: Card = {
      ...scannedCard,
      id: `binder-scan-${Date.now()}`,
      status: 'In Vault',
      grade: 'PSA 10',
      description: `Scanned and verified through Lustre AI Vault Neural Scanner. Confirmed authenticity at 99.8%. Safe escrow lock applied.`,
    };

    setBinderCards((prev) => [newScannedCard, ...prev]);
    
    // Register deposit transaction
    const scanTx: Transaction = {
      id: `tx-scan-${Date.now()}`,
      cardId: scannedCard.id,
      cardTitle: `${scannedCard.title} (Scanned)`,
      cardImage: scannedCard.image,
      price: scannedCard.price,
      type: 'deposit',
      status: 'completed',
      date: new Date().toISOString().split('T')[0]
    };
    
    setTransactions((prev) => [scanTx, ...prev]);

    // Show Success alert banner
    setAlertConfig({
      message: `${scannedCard.title} has been authenticated at 99.8% and vaulted in your Binder!`,
      type: 'success'
    });

    setTimeout(() => {
      setAlertConfig(null);
    }, 4500);

    // Redirect to Binder view
    setCurrentTab('binder');
  };

  // Checkout successful purchase callback
  const handlePaymentSuccess = (purchasedCard: Card) => {
    // Subtract card price from balance
    setUserProfile((prev) => ({
      ...prev,
      walletBalance: prev.walletBalance - purchasedCard.price
    }));

    // Clone and add the card to user's owned binder cards
    const newOwnedCard: Card = {
      ...purchasedCard,
      id: `binder-bought-${Date.now()}`,
      status: 'In Vault',
      description: `Purchased securely via Lustre Escrow. Escrow protections verified and stored in vaults.`
    };

    setBinderCards((prev) => [newOwnedCard, ...prev]);

    // Add transaction history record
    const buyTx: Transaction = {
      id: `tx-buy-${Date.now()}`,
      cardId: purchasedCard.id,
      cardTitle: purchasedCard.title,
      cardImage: purchasedCard.image,
      price: purchasedCard.price,
      type: 'buy',
      status: 'completed',
      date: new Date().toISOString().split('T')[0]
    };

    setTransactions((prev) => [buyTx, ...prev]);

    // Show Success Alert
    setAlertConfig({
      message: `Congratulations! ${purchasedCard.title} purchased successfully. Vaulted in your binder.`,
      type: 'success'
    });

    setTimeout(() => {
      setAlertConfig(null);
    }, 4500);

    // Redirect back to Binder tab
    setSelectedCard(null);
    setCurrentTab('binder');
  };

  // Add standard user-listed card into binder
  const handleAddListedCard = (newCard: Card) => {
    setBinderCards((prev) => [newCard, ...prev]);
    
    // Trigger success notification
    setAlertConfig({
      message: `Card "${newCard.title}" has been added to your Binder portfolio!`,
      type: 'success'
    });

    setTimeout(() => {
      setAlertConfig(null);
    }, 3000);
  };

  // Deposit Cash into account wallet
  const handleDepositCash = (amount: number) => {
    setUserProfile((prev) => ({
      ...prev,
      walletBalance: prev.walletBalance + amount
    }));

    const depositTx: Transaction = {
      id: `tx-dep-${Date.now()}`,
      cardId: 'wallet-deposit',
      cardTitle: 'Instant Vault Deposit',
      cardImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAyKIu5euEOfvr85x-rSr1ScwQEkDnThN68wJt55WSn39JPewDaEBWSCw2Fh8U_PNTlGv3-AM6Ki2dgpon0_jywOmKy9riJaeznDQA4VOlTAWUOGbkZMlmbborC42DijQWBmrZCgrPcl52ZWYO0HfZBHjsYdSJvecdSLmgWBdHNUnHFMcSFBM0yvR9MQf3x1PEwRAzWGep4FhVkHzuPDE_kdmtuDcJh49oDvJLjgVudjyHVJcIVbfIm1_ySAq0jROsOTO3cTQ7hVKo',
      price: amount,
      type: 'deposit',
      status: 'completed',
      date: new Date().toISOString().split('T')[0]
    };

    setTransactions((prev) => [depositTx, ...prev]);
  };

  // Withdraw Cash from account wallet
  const handleWithdrawCash = (amount: number) => {
    setUserProfile((prev) => ({
      ...prev,
      walletBalance: Math.max(0, prev.walletBalance - amount)
    }));

    const withdrawTx: Transaction = {
      id: `tx-with-${Date.now()}`,
      cardId: 'wallet-withdrawal',
      cardTitle: 'Instant Cash Withdrawal',
      cardImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAyKIu5euEOfvr85x-rSr1ScwQEkDnThN68wJt55WSn39JPewDaEBWSCw2Fh8U_PNTlGv3-AM6Ki2dgpon0_jywOmKy9riJaeznDQA4VOlTAWUOGbkZMlmbborC42DijQWBmrZCgrPcl52ZWYO0HfZBHjsYdSJvecdSLmgWBdHNUnHFMcSFBM0yvR9MQf3x1PEwRAzWGep4FhVkHzuPDE_kdmtuDcJh49oDvJLjgVudjyHVJcIVbfIm1_ySAq0jROsOTO3cTQ7hVKo',
      price: amount,
      type: 'buy', // subtracts
      status: 'completed',
      date: new Date().toISOString().split('T')[0]
    };

    setTransactions((prev) => [withdrawTx, ...prev]);
  };

  // Determine active view to render in mobile stage
  const renderActiveView = () => {
    switch (currentTab) {
      case 'home':
        return (
          <HomeView
            onCardSelect={handleCardSelect}
            onTabChange={handleTabChange}
            onGameFilterSelect={handleGameFilterSelect}
          />
        );
      case 'search':
        return (
          <SearchView
            onCardSelect={handleCardSelect}
            onOpenScanner={() => setCurrentTab('scanner')}
            initialGameFilter={searchGameFilter}
            onClearInitialFilter={() => setSearchGameFilter('all')}
          />
        );
      case 'binder':
        return (
          <BinderView
            userProfile={userProfile}
            binderCards={binderCards}
            onAddCard={handleAddListedCard}
            onCardSelect={handleCardSelect}
            transactions={transactions}
          />
        );
      case 'wallet':
        return (
          <WalletView
            userProfile={userProfile}
            transactions={transactions}
            onDeposit={handleDepositCash}
            onWithdraw={handleWithdrawCash}
          />
        );
      case 'scanner':
        return (
          <ScannerView
            onClose={() => setCurrentTab('search')}
            onConfirmScan={handleConfirmScan}
          />
        );
      case 'detail':
        if (!selectedCard) return null;
        // Check if user already owns this card in their binder based on name/properties
        const isOwner = binderCards.some((bc) => bc.title === selectedCard.title && bc.grade === selectedCard.grade);
        return (
          <CardDetailView
            card={selectedCard}
            onBack={handleBack}
            onBuyClick={(card) => {
              setNavHistory((prev) => [...prev, 'detail']);
              setCurrentTab('checkout');
            }}
            isOwner={isOwner}
          />
        );
      case 'checkout':
        if (!selectedCard) return null;
        return (
          <CheckoutView
            card={selectedCard}
            onBack={handleBack}
            onPaymentSuccess={handlePaymentSuccess}
            walletBalance={userProfile.walletBalance}
          />
        );
      default:
        return null;
    }
  };

  // Check if header needs to display back button
  const showBackInHeader = currentTab === 'scanner' || currentTab === 'detail' || currentTab === 'checkout';

  return (
    <div className="min-h-screen bg-background text-on-surface font-sans antialiased pb-20">
      
      {/* Alert Notification Banners */}
      {alertConfig && (
        <div className="fixed top-20 left-4 right-4 z-50 animate-scaleUp max-w-lg mx-auto select-none">
          <div className="p-4 bg-surface-container-high border border-tertiary/30 text-tertiary rounded-xl flex items-start gap-3 shadow-xl backdrop-blur-md">
            <CheckCircle className="w-5 h-5 shrink-0 text-tertiary" />
            <div className="space-y-0.5">
              <p className="font-headline font-bold text-xs">Security Verified</p>
              <p className="text-[11px] text-on-surface leading-snug">{alertConfig.message}</p>
            </div>
          </div>
        </div>
      )}

      {/* Main Top App bar */}
      <Header
        title={
          currentTab === 'checkout'
            ? 'Checkout'
            : currentTab === 'scanner'
            ? 'AI Vault'
            : 'Lustre TCG'
        }
        showBack={showBackInHeader}
        onBack={handleBack}
        userProfile={userProfile}
        onSearchClick={() => handleTabChange('search')}
        onProfileClick={() => handleTabChange('wallet')}
      />

      {/* Stage Wrapper: Styled desktop-first centering viewport */}
      <main className="pt-20 px-margin max-w-md mx-auto min-h-screen relative">
        {renderActiveView()}
      </main>

      {/* Bottom active Navigation frame */}
      {currentTab !== 'scanner' && currentTab !== 'checkout' && (
        <BottomNav currentTab={currentTab} onTabChange={handleTabChange} />
      )}
    </div>
  );
}
