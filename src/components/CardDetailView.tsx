import { useState } from 'react';
import { Card } from '../types';
import { Heart, Share2, TrendingUp, ShieldCheck, ShoppingBag, Lock, HelpCircle, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

interface CardDetailViewProps {
  card: Card;
  onBack: () => void;
  onBuyClick: (card: Card) => void;
  isOwner?: boolean;
}

export default function CardDetailView({ card, onBack, onBuyClick, isOwner = false }: CardDetailViewProps) {
  const [isFavorited, setIsFavorited] = useState(card.isFavorite || false);

  const toggleFavorite = () => {
    setIsFavorited(!isFavorited);
    card.isFavorite = !card.isFavorite;
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: card.title,
        text: card.description,
        url: window.location.href,
      }).catch(console.error);
    } else {
      alert("Asset link copied to clipboard!");
    }
  };

  // Sparkline chart coordinate points
  const points = "0,80 Q20,85 40,60 T80,30 T100,15";
  const filledArea = "M0,80 Q20,85 40,60 T80,30 T100,15 L100,100 L0,100 Z";

  return (
    <div className="space-y-lg pb-32 animate-fadeIn relative">
      {/* Top action details header */}
      <div className="flex justify-between items-center -mt-2">
        <button
          onClick={onBack}
          className="p-1.5 rounded-full hover:bg-surface-container-high text-primary transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="font-headline font-bold text-xs tracking-wider uppercase text-outline">
          Asset Specifications
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={toggleFavorite}
            className={`p-1.5 rounded-full hover:bg-surface-container-high transition-colors cursor-pointer ${
              isFavorited ? 'text-error' : 'text-outline hover:text-on-surface'
            }`}
          >
            <Heart className={`w-5 h-5 ${isFavorited ? 'fill-current' : ''}`} />
          </button>
          <button
            onClick={handleShare}
            className="p-1.5 rounded-full hover:bg-surface-container-high text-outline hover:text-on-surface transition-colors cursor-pointer"
          >
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Hero Card Section (Slab frame display) */}
      <section className="relative pt-2">
        <div className="holo-border holo-glow shimmer-effect aspect-[2.5/3.5] w-full max-w-xs mx-auto overflow-hidden shadow-2xl">
          <div className="w-full h-full rounded-xl bg-surface-container relative overflow-hidden">
            <img
              src={card.image}
              alt={card.title}
              className="w-full h-full object-cover select-none"
              referrerPolicy="no-referrer"
            />
            {/* Grading Slab absolute overlay */}
            <div className="absolute top-4 right-4 glass-card px-2.5 py-1 rounded bg-surface-container-lowest/80 backdrop-blur-md border border-primary/30 flex items-center gap-1 select-none shadow-md">
              <ShieldCheck className="w-3.5 h-3.5 text-primary fill-primary/10" />
              <span className="font-sans font-extrabold text-[9px] text-on-primary-container tracking-wider">
                {card.grade}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Product Identity & Metadata */}
      <section className="space-y-sm">
        <div className="flex flex-col gap-1">
          <h2 className="font-headline text-headline-xl text-on-surface leading-tight">
            {card.title}
          </h2>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 bg-tertiary/10 text-tertiary border border-tertiary/20 rounded-full font-sans font-bold text-[8px] tracking-wider uppercase">
              {card.rarity}
            </span>
            <span className="text-outline font-sans text-xs">ID: #001-LUSTRE</span>
          </div>
        </div>

        <div className="flex items-baseline justify-between pt-2">
          <span className="font-headline text-3xl font-extrabold text-on-surface select-all">
            ${card.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </span>
          <div className="flex items-center gap-1 text-tertiary font-headline font-bold text-xs select-none">
            <TrendingUp className="w-4 h-4" />
            <span>+{card.trend}%</span>
          </div>
        </div>
      </section>

      {/* Price Trend Chart (Bento Style) */}
      <section className="glass-panel rounded-xl p-md space-y-md border border-outline-variant/20">
        <div className="flex justify-between items-center select-none">
          <h3 className="font-sans font-extrabold text-[10px] text-on-surface-variant uppercase tracking-widest">
            Price Trend (6M)
          </h3>
          <span className="font-sans text-xs text-outline">Market Average</span>
        </div>

        {/* Dynamic Sparkline chart */}
        <div className="relative h-28 w-full flex items-end">
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
            <defs>
              <linearGradient id="detailGradient" x1="0%" x2="0%" y1="0%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#10B981', stopOpacity: 0.2 }} />
                <stop offset="100%" style={{ stopColor: '#10B981', stopOpacity: 0 }} />
              </linearGradient>
            </defs>
            <path d={filledArea} fill="url(#detailGradient)"></path>
            <path
              className="sparkline-path"
              d={points}
              fill="none"
              stroke="#10B981"
              strokeWidth="2.5"
              strokeLinecap="round"
            ></path>
          </svg>

          {/* Coordinate grid helper lines */}
          <div className="absolute inset-0 flex justify-between px-1 pointer-events-none items-end pb-1 select-none">
            <span className="text-[9px] font-sans text-outline/50 font-bold">Jan</span>
            <span className="text-[9px] font-sans text-outline/50 font-bold">Mar</span>
            <span className="text-[9px] font-sans text-outline/50 font-bold">Jun</span>
          </div>
        </div>
      </section>

      {/* Seller info & AI Grade breakdown */}
      <section className="grid grid-cols-2 gap-gutter">
        {/* Seller Info Card */}
        <div className="glass-panel rounded-xl p-md flex flex-col items-center text-center space-y-2 border border-outline-variant/20">
          <div className="w-12 h-12 rounded-full border-2 border-primary overflow-hidden">
            <img
              src={card.seller.avatar}
              alt={card.seller.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="space-y-0.5">
            <p className="font-headline text-xs font-bold text-on-surface">
              {card.seller.name}
            </p>
            <p className="text-[10px] font-sans text-tertiary flex items-center justify-center gap-0.5">
              <span>★</span>
              <span className="font-bold">{card.seller.rating}</span>
              <span className="text-outline/60">({card.seller.reviewsCount})</span>
            </p>
          </div>
        </div>

        {/* AI Verification Stats */}
        {card.metrics ? (
          <div className="glass-panel rounded-xl p-md flex flex-col justify-between border border-secondary/20 bg-secondary/5 relative overflow-hidden">
            <div className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-secondary fill-secondary/10" />
              <p className="font-sans font-extrabold text-[10px] text-on-surface uppercase tracking-wider">
                AI Authenticated
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-x-2 gap-y-1.5 pt-2">
              <div className="flex flex-col">
                <span className="text-[8px] text-outline font-bold uppercase font-sans">Surface</span>
                <span className="text-secondary font-headline text-xs font-bold">{card.metrics.surface}%</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[8px] text-outline font-bold uppercase font-sans">Corners</span>
                <span className="text-secondary font-headline text-xs font-bold">{card.metrics.corners}%</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[8px] text-outline font-bold uppercase font-sans">Edges</span>
                <span className="text-secondary font-headline text-xs font-bold">{card.metrics.edges}%</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[8px] text-outline font-bold uppercase font-sans">Centering</span>
                <span className="text-secondary font-headline text-xs font-bold">{card.metrics.centering}%</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="glass-panel rounded-xl p-md flex flex-col items-center justify-center text-center space-y-1.5 border border-outline-variant/20">
            <HelpCircle className="w-8 h-8 text-outline" />
            <div className="space-y-0.5">
              <p className="font-headline text-xs font-bold text-on-surface">Unscanned Asset</p>
              <p className="text-[9px] font-sans text-outline leading-snug">Authenticate to view detail grades</p>
            </div>
          </div>
        )}
      </section>

      {/* Description */}
      <section className="space-y-sm">
        <h3 className="font-sans font-extrabold text-[10px] text-outline-variant uppercase tracking-widest select-none">
          Description &amp; Overview
        </h3>
        <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
          {card.description}
        </p>

        {/* Dynamic Card Specs Table */}
        <div className="grid grid-cols-2 gap-x-md gap-y-1 pt-2">
          <div className="border-b border-outline-variant/10 py-1.5 flex justify-between text-[11px] font-sans">
            <span className="text-outline">Year</span>
            <span className="text-on-surface font-bold">{card.year}</span>
          </div>
          <div className="border-b border-outline-variant/10 py-1.5 flex justify-between text-[11px] font-sans">
            <span className="text-outline">Language</span>
            <span className="text-on-surface font-bold truncate max-w-[60%]">{card.language}</span>
          </div>
          <div className="border-b border-outline-variant/10 py-1.5 flex justify-between text-[11px] font-sans">
            <span className="text-outline">Finish</span>
            <span className="text-on-surface font-bold truncate max-w-[60%]">{card.finish}</span>
          </div>
          <div className="border-b border-outline-variant/10 py-1.5 flex justify-between text-[11px] font-sans">
            <span className="text-outline">Region</span>
            <span className="text-on-surface font-bold truncate max-w-[60%]">{card.region}</span>
          </div>
        </div>
      </section>

      {/* Sticky Bottom CTA Actions */}
      <div className="fixed bottom-0 left-0 right-0 z-40 px-margin pb-6 pt-4 bg-gradient-to-t from-background via-background to-transparent select-none">
        <div className="max-w-xl mx-auto space-y-3">
          {isOwner ? (
            <div className="w-full h-14 bg-surface-container-highest border border-outline-variant/30 text-outline-variant font-headline font-bold flex items-center justify-center rounded-xl select-none">
              Your Owned Asset
            </div>
          ) : (
            <button
              onClick={() => onBuyClick(card)}
              className="w-full h-14 bg-[#10B981] hover:bg-[#059669] text-background font-headline font-bold text-sm flex items-center justify-center gap-2 rounded-xl active:scale-95 transition-all duration-150 shadow-xl shadow-tertiary/10 cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5 fill-current" />
              Buy Now
            </button>
          )}

          <div className="flex items-center justify-center gap-margin">
            <div className="flex items-center gap-1 opacity-60">
              <span className="text-[10px] text-outline font-headline font-bold">Credit Card</span>
            </div>
            <div className="w-px h-3 bg-outline-variant/30"></div>
            <div className="flex items-center gap-1 opacity-60">
              <span className="text-[10px] text-outline font-headline font-bold">E-Money</span>
            </div>
            <div className="w-px h-3 bg-outline-variant/30"></div>
            <div className="flex items-center gap-1">
              <Lock className="w-3.5 h-3.5 text-primary" />
              <span className="text-[10px] text-primary font-headline font-bold">Escrow Protected</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
