import { useState, useMemo } from 'react';
import { Card, CardGame } from '../types';
import { ALL_MARKETPLACE_CARDS } from '../data';
import { Search, SlidersHorizontal, ArrowUpDown, Cpu, ShieldAlert, Sparkles } from 'lucide-react';

interface SearchViewProps {
  onCardSelect: (card: Card) => void;
  onOpenScanner: () => void;
  initialGameFilter?: string;
  onClearInitialFilter?: () => void;
}

export default function SearchView({
  onCardSelect,
  onOpenScanner,
  initialGameFilter = 'all',
  onClearInitialFilter
}: SearchViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGame, setSelectedGame] = useState<string>(initialGameFilter);
  const [sortBy, setSortBy] = useState<'price-desc' | 'price-asc' | 'trend-desc'>('price-desc');

  const games = [
    { id: 'all', label: 'All Games' },
    { id: 'pokemon', label: 'Pokemon' },
    { id: 'magic', label: 'Magic' },
    { id: 'yugioh', label: 'Yu-Gi-Oh!' },
    { id: 'others', label: 'Others' }
  ];

  // Sync state if initialGameFilter updates from home click
  useMemo(() => {
    if (initialGameFilter !== selectedGame) {
      setSelectedGame(initialGameFilter);
    }
  }, [initialGameFilter]);

  // Handle category chip click
  const handleGameSelect = (gameId: string) => {
    setSelectedGame(gameId);
    if (onClearInitialFilter) {
      onClearInitialFilter();
    }
  };

  // Filter & Sort Logic
  const filteredCards = useMemo(() => {
    return ALL_MARKETPLACE_CARDS.filter((card) => {
      const matchesSearch = card.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            card.rarity.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            card.grade.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesGame = selectedGame === 'all' ? true : card.game === selectedGame;

      return matchesSearch && matchesGame;
    }).sort((a, b) => {
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'trend-desc') return b.trend - a.trend;
      return 0;
    });
  }, [searchQuery, selectedGame, sortBy]);

  return (
    <div className="space-y-md pb-24 animate-fadeIn">
      {/* Search Input and Sort controls */}
      <div className="space-y-sm">
        <div className="relative">
          <input
            type="text"
            placeholder="Search assets, sets, rarities..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-surface-container-high border border-outline-variant/30 text-on-surface placeholder:text-outline/40 rounded-xl px-12 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all font-sans font-medium"
          />
          <Search className="w-5 h-5 text-outline/50 absolute left-4 top-1/2 -translate-y-1/2" />
        </div>

        {/* Filters and Sorting buttons */}
        <div className="flex gap-2 items-center overflow-x-auto no-scrollbar py-1">
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-surface-container-high rounded-lg text-outline border border-outline-variant/10 text-xs select-none">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span className="font-sans font-semibold">Filter</span>
          </div>

          <div className="flex gap-1.5">
            {games.map((game) => (
              <button
                key={game.id}
                onClick={() => handleGameSelect(game.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-sans font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedGame === game.id
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container/60 text-outline border border-outline-variant/15 hover:bg-surface-container-high hover:text-on-surface'
                }`}
              >
                {game.label}
              </button>
            ))}
          </div>
        </div>

        {/* Sort select dropdown */}
        <div className="flex justify-between items-center px-1 text-xs">
          <span className="text-outline font-sans">Showing {filteredCards.length} results</span>
          <div className="flex items-center gap-1.5 text-outline-variant">
            <ArrowUpDown className="w-3.5 h-3.5 text-primary" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent border-none text-primary focus:ring-0 text-xs font-sans font-semibold cursor-pointer py-1"
            >
              <option value="price-desc">Price: High to Low</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="trend-desc">Trending Spark</option>
            </select>
          </div>
        </div>
      </div>

      {/* Premium AI Vault Banner */}
      <section 
        onClick={onOpenScanner}
        className="relative rounded-2xl p-lg overflow-hidden border border-secondary/30 bg-gradient-to-br from-surface-container via-surface-container-high to-surface-container/90 cursor-pointer hover:border-secondary/60 active:scale-[0.99] transition-all duration-300 shadow-xl shadow-secondary/5 group"
      >
        {/* Holographic glowing lines */}
        <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-secondary to-transparent shimmer-effect"></div>
        <div className="absolute -inset-10 bg-radial-gradient(circle, rgba(76,215,246,0.06)_0%,_transparent_70%) pointer-events-none"></div>

        <div className="relative z-10 flex items-start gap-4 justify-between">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-secondary/10 text-secondary border border-secondary/20 font-label-bold text-[8px] font-sans font-extrabold uppercase tracking-widest">
              <Cpu className="w-3 h-3 text-secondary" />
              AI Vault Verification
            </div>
            <h3 className="font-headline text-headline-lg-mobile text-white leading-snug">
              Scan &amp; Authenticate Assets
            </h3>
            <p className="font-sans text-xs text-on-surface-variant max-w-[85%] leading-relaxed">
              Launch our neural network analysis to evaluate corners, edges, centering, and card details with <span className="text-secondary font-bold">99.8% precision</span>.
            </p>
          </div>

          <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary relative group-hover:scale-105 transition-transform">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>
        </div>

        <div className="relative z-10 mt-4 flex items-center gap-1 text-[11px] font-headline font-bold text-secondary">
          <span>LAUNCH AI SCANNER NOW</span>
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </div>
      </section>

      {/* Grid of Cards */}
      {filteredCards.length > 0 ? (
        <div className="grid grid-cols-2 gap-gutter py-2">
          {filteredCards.map((card) => (
            <div
              key={card.id}
              onClick={() => onCardSelect(card)}
              className="holo-card rounded-xl bg-surface-container-low border border-outline-variant/20 hover:border-primary/30 flex flex-col cursor-pointer group"
            >
              <div className="relative aspect-[2.5/3.5] bg-surface-container-highest overflow-hidden rounded-t-xl">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-2 right-2 bg-black/75 backdrop-blur-md text-white px-2 py-0.5 rounded font-sans font-extrabold text-[9px] shadow-sm select-none">
                  {card.grade}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                  <span className="text-[10px] font-headline font-bold text-white uppercase tracking-tighter">
                    View Specs
                  </span>
                </div>
              </div>

              <div className="p-sm flex flex-col gap-xs flex-grow justify-between">
                <div className="flex justify-between items-start gap-1">
                  <span className="font-sans text-[9px] px-1.5 py-0.5 font-bold uppercase tracking-wider rounded bg-primary-container/20 text-primary-fixed truncate max-w-[65%]">
                    {card.rarity}
                  </span>
                  <span className="font-headline font-bold text-xs text-secondary-fixed-dim shrink-0">
                    ${card.price.toLocaleString('en-US')}
                  </span>
                </div>
                <h4 className="font-sans font-semibold text-xs text-on-surface truncate mt-1">
                  {card.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 space-y-3">
          <p className="font-sans text-sm text-outline">No cards matched your query.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedGame('all');
            }}
            className="text-primary text-xs font-headline font-bold hover:underline"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
