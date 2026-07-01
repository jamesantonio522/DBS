import { Home, Search, Library, Wallet } from 'lucide-react';
import { motion } from 'motion/react';

interface BottomNavProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
}

export default function BottomNav({ currentTab, onTabChange }: BottomNavProps) {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'search', label: 'Search', icon: Search },
    { id: 'binder', label: 'Binder', icon: Library },
    { id: 'wallet', label: 'Wallet', icon: Wallet },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 z-50 backdrop-blur-xl bg-surface-container-low/90 border-t border-outline-variant/30 shadow-lg">
      <div className="max-w-xl mx-auto h-full flex justify-around items-center px-4">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center justify-center w-16 h-full relative group transition-colors duration-200 ${
                isActive ? 'text-primary' : 'text-outline hover:text-primary-fixed'
              }`}
            >
              <div className="relative p-1">
                <Icon className="w-5 h-5 transition-transform duration-200 group-active:scale-90" />
              </div>
              <span className="text-label-bold text-[10px] mt-0.5 tracking-wide">
                {tab.label}
              </span>

              {isActive && (
                <motion.div
                  layoutId="bottomTabIndicator"
                  className="absolute bottom-1 w-8 h-1 bg-primary rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
