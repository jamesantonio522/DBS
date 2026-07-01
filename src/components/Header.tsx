import { UserProfile } from '../types';
import { Search, ChevronLeft, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  userProfile?: UserProfile;
  onSearchClick?: () => void;
  onProfileClick?: () => void;
}

export default function Header({
  title = "Lustre TCG",
  showBack = false,
  onBack,
  userProfile,
  onSearchClick,
  onProfileClick,
}: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 z-50 backdrop-blur-xl bg-surface-container/80 border-b border-outline-variant/20">
      <div className="max-w-xl mx-auto h-full px-margin flex items-center justify-between">
        <div className="flex items-center gap-4">
          {showBack ? (
            <button
              onClick={onBack}
              className="p-1.5 -ml-1 rounded-full text-primary hover:bg-surface-container-high transition-colors active:scale-95 duration-150"
              aria-label="Back"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          ) : (
            onSearchClick && (
              <button
                onClick={onSearchClick}
                className="p-1.5 -ml-1 rounded-full text-primary hover:bg-surface-container-high transition-colors active:scale-95 duration-150"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>
            )
          )}
        </div>

        <div className="font-headline font-bold text-headline-lg-mobile text-primary tracking-tight select-none">
          {title}
        </div>

        <div className="flex items-center">
          {userProfile ? (
            <button
              onClick={onProfileClick}
              className="w-8 h-8 rounded-full overflow-hidden border border-outline-variant/30 hover:opacity-80 active:scale-95 transition-all duration-150 cursor-pointer"
            >
              <img
                src={userProfile.avatar}
                alt={userProfile.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </button>
          ) : (
            <div className="w-8 h-8" />
          )}
        </div>
      </div>
    </header>
  );
}
