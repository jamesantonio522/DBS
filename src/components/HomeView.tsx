import { Card } from '../types';
import { ALL_MARKETPLACE_CARDS } from '../data';
import { Flame, Sparkles, Swords, AlignJustify, ArrowUpRight, CheckCircle2, Library } from 'lucide-react';
import { motion } from 'motion/react';

interface HomeViewProps {
  onCardSelect: (card: Card) => void;
  onTabChange: (tab: string) => void;
  onGameFilterSelect: (game: string) => void;
}

export default function HomeView({ onCardSelect, onTabChange, onGameFilterSelect }: HomeViewProps) {
  // Main trending card (Charizard)
  const trendingCard = ALL_MARKETPLACE_CARDS.find(c => c.id === 'charizard-1st-edition') || ALL_MARKETPLACE_CARDS[1];

  // Hot releases cards (excluding the main hero card)
  const hotReleases = ALL_MARKETPLACE_CARDS.filter(c => c.id !== 'charizard-1st-edition');

  const categories = [
    { id: 'pokemon', label: 'Pokemon', icon: Flame, color: 'text-primary' },
    { id: 'magic', label: 'Magic', icon: Sparkles, color: 'text-secondary' },
    { id: 'yugioh', label: 'Yu-Gi-Oh!', icon: Swords, color: 'text-tertiary' },
    { id: 'others', label: 'Others', icon: AlignJustify, color: 'text-outline' },
  ];

  return (
    <div className="space-y-xl pb-24 animate-fadeIn">
      {/* Hero Section: Trending Now */}
      <section className="space-y-md">
        <div className="flex justify-between items-end">
          <h2 className="font-headline text-headline-lg-mobile text-on-surface">Trending Now</h2>
          <button 
            onClick={() => onTabChange('search')} 
            className="text-primary text-label-bold font-semibold uppercase hover:opacity-80 transition-opacity"
          >
            View All
          </button>
        </div>

        <div 
          onClick={() => onCardSelect(trendingCard)}
          className="relative group cursor-pointer overflow-hidden rounded-xl border border-outline-variant/30 bg-surface-container-high transition-transform duration-300 hover:scale-[1.01] hover:border-primary/40"
        >
          {/* Main Card Media container */}
          <div className="relative aspect-[2.5/3.5] bg-surface-container-highest overflow-hidden">
            <img 
              src={trendingCard.image} 
              alt={trendingCard.title} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            {/* Dark bottom gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10"></div>
            
            {/* PSA Badge */}
            <div className="absolute top-4 right-4 z-20 bg-white/95 text-background px-3 py-1 rounded font-bold text-[10px] flex items-center gap-1 shadow-lg select-none">
              <span className="font-sans font-extrabold tracking-wider">{trendingCard.grade}</span>
              <div className="w-1.5 h-1.5 rounded-full bg-secondary"></div>
            </div>

            {/* Bottom Card Content */}
            <div className="absolute bottom-0 left-0 p-lg w-full z-20">
              <div className="flex flex-col gap-xs">
                <span className="text-tertiary text-label-bold font-bold tracking-wider flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 fill-tertiary/20" />
                  AUTHENTICATED
                </span>
                <h3 className="font-headline text-headline-lg text-white leading-tight drop-shadow-md">
                  {trendingCard.title}
                </h3>
                <div className="flex justify-between items-center mt-1">
                  <span className="font-headline font-bold text-lg text-secondary">
                    ${trendingCard.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                  <div className="flex items-center gap-1 text-tertiary text-label-bold">
                    <ArrowUpRight className="w-4 h-4" />
                    +{trendingCard.trend}%
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hot New Releases: Horizontal Scroll */}
      <section className="space-y-md">
        <div className="flex justify-between items-end">
          <h2 className="font-headline text-headline-lg-mobile text-on-surface">Hot New Releases</h2>
          <button 
            onClick={() => onTabChange('search')} 
            className="text-primary text-label-bold font-semibold uppercase hover:opacity-80 transition-opacity"
          >
            LATEST
          </button>
        </div>

        <div className="flex gap-gutter overflow-x-auto no-scrollbar -mx-margin px-margin py-2">
          {hotReleases.map((card) => (
            <div 
              key={card.id}
              onClick={() => onCardSelect(card)}
              className="flex-shrink-0 w-44 space-y-sm cursor-pointer group"
            >
              <div className="aspect-[2.5/3.5] rounded-lg bg-surface-container-high border border-outline-variant/20 overflow-hidden relative">
                <img 
                  src={card.image} 
                  alt={card.title} 
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-2 right-2 bg-primary-container text-white px-2 py-0.5 rounded-full font-label-bold text-[8px] tracking-wider select-none font-sans font-bold">
                  {card.rarity.toUpperCase()}
                </div>
              </div>
              <div className="space-y-xs px-1">
                <p className="font-sans font-semibold text-xs text-on-surface-variant truncate group-hover:text-primary transition-colors">
                  {card.title}
                </p>
                <p className="font-headline font-bold text-sm text-on-surface">
                  ${card.price.toLocaleString('en-US')}
                </p>
                <div className="flex items-center gap-1 text-[9px] text-tertiary font-bold uppercase tracking-wider select-none">
                  <CheckCircle2 className="w-3 h-3 fill-tertiary/15" /> 
                  Verified
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* By Game: Category Chips */}
      <section className="space-y-md">
        <h2 className="font-headline text-headline-lg-mobile text-on-surface">By Game</h2>
        <div className="flex gap-sm overflow-x-auto no-scrollbar -mx-margin px-margin py-1">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => onGameFilterSelect(cat.id)}
                className="flex-shrink-0 px-6 py-4 rounded-xl bg-surface-container-high border border-outline-variant/20 flex flex-col items-center gap-2 group active:scale-95 transition-all cursor-pointer hover:border-primary/20 hover:bg-surface-container-highest"
              >
                <div className={`w-12 h-12 flex items-center justify-center rounded-lg bg-background/50 ${cat.color} group-hover:scale-105 transition-transform`}>
                  <Icon className="w-7 h-7" />
                </div>
                <span className="font-sans font-bold text-[12px] tracking-wide text-on-surface">
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Vault Insights (Extra Value) */}
      <section className="glass-panel p-lg rounded-2xl space-y-md relative overflow-hidden border border-outline-variant/20">
        <div className="absolute top-0 right-0 p-lg opacity-10 pointer-events-none">
          <Library className="w-24 h-24 text-primary" />
        </div>
        
        <div className="relative z-10 space-y-xs">
          <h3 className="font-headline text-headline-lg-mobile text-on-surface">Vault Insights</h3>
          <p className="font-sans text-xs text-on-surface-variant max-w-[75%] leading-relaxed">
            Your binder value has increased by <span className="text-tertiary font-bold">4.2%</span> this week. Keep tracking your rare grails.
          </p>
        </div>

        <div className="relative z-10 pt-1">
          <button 
            onClick={() => onTabChange('binder')}
            className="bg-primary text-on-primary px-lg py-2.5 rounded-lg font-headline font-bold text-xs active:scale-95 transition-all shadow-md cursor-pointer hover:bg-opacity-90"
          >
            VIEW PORTFOLIO
          </button>
        </div>
      </section>
    </div>
  );
}
