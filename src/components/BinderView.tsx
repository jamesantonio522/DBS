import React, { useState } from 'react';
import { Card, UserProfile, CardGame, CardGrade, CardStatus } from '../types';
import { ALL_MARKETPLACE_CARDS } from '../data';
import { PlusCircle, History, Filter, Grid, SlidersHorizontal, ArrowUpRight, CheckCircle2, X, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BinderViewProps {
  userProfile: UserProfile;
  binderCards: Card[];
  onAddCard: (card: Card) => void;
  onCardSelect: (card: Card) => void;
  transactions: any[];
}

export default function BinderView({
  userProfile,
  binderCards,
  onAddCard,
  onCardSelect,
  transactions
}: BinderViewProps) {
  const [isListModalOpen, setIsListModalOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // New Card Form States
  const [newTitle, setNewTitle] = useState('');
  const [newGame, setNewGame] = useState<CardGame>('pokemon');
  const [newGrade, setNewGrade] = useState<CardGrade>('RAW');
  const [newPrice, setNewPrice] = useState('');
  const [newRarity, setNewRarity] = useState('ULTRA RARE');
  const [newImage, setNewImage] = useState('');

  const gameOptions: { value: CardGame; label: string }[] = [
    { value: 'pokemon', label: 'Pokemon' },
    { value: 'magic', label: 'Magic: The Gathering' },
    { value: 'yugioh', label: 'Yu-Gi-Oh!' },
    { value: 'others', label: 'Others' }
  ];

  const gradeOptions: CardGrade[] = ['PSA 10', 'PSA 9', 'BGS 9.5', 'BGS 10', 'RAW'];

  // Presets of images that users can pick quickly if they don't want to paste a URL
  const imagePresets = [
    { label: 'Charizard', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAiXGDMK69ppI1mMoQn9i-ZZ26vk6q35Z6Y4jn_fdoc1ktHxoS6eo6JeM5gO8oRQAjA-UACV6s-KmpIL4gBwKJNjJ_GqAwfT9bt7kHuTsXOykluqDAOwUM6wJBvpPUBP09SV0Um3_7qv0h1YlmObGd6PNMkICqDTv6Tr_NOiwsPgorVpew4kXYPf0Ne5GebyMRJFFocJ7ZO9-QaZ5tDESlrCo8UWZgqUBmRG_z-UgnlSq0Nyi-vd06PNZuZh5CfX3d4LkKVBEbDPJg' },
    { label: 'Black Lotus', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzGFX5ZUbmWb-gtQDWq7jcBQWmYtvDMsI97p94zPtHg-gsFq8VyeLhndATsAZwpUAyCsbeB5VAMb2LWazuLS-Y6mAu2X0JJknepmPWJ6PGKTx7gyT6w9whutylB-mPB8uKiPR8rA4mK6bFujgNZn0u3EgTsKt8iNP-ZX5h-KvrnorVaTPW3nGo_77p2U1ytLIyDJ1QsfWLGN3emls35vnOOecz9s2zeSm6_ZF0QWctgQm8NK7aXMxCy9vASdBYZiTgYN8TbnKTWkQ' },
    { label: 'Blue-Eyes', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCF-ZnXr1S5b57VYsszafVufePVCY5pBo9Pjr_va_PTMj_cN1zaMb-mcSUyz-LE7_BAAm6ynBCKA5UTsB4VMpIphg4tPdkjPXPaZTQJzrVSuBdUeJ8LZZkbvzfKghtiD1-2WDqwammh_11bOGWnuA-rA3CT5eyfBfKFoTngmUTOeWtEi4W5Pf3nmsBgQUJhDstc7Om3KGRuhxfrDaTuMLLUERmLPoWHgPSOeGxxLGv5-kFV9G3a_TPTEdhhjTWvvoRSNOesVzy9DWI' },
    { label: 'Umbreon Alt', url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB0oHnZOLJzb0arZkqZIcOqvJDF7r8wJ8uDGihCUDwNG9TXPFDm1HQwn5DHDxxU2t_SvBfaUO2uFI57URWOLr7mpAlyOI5V8cHVjnUB4rvcpd-YdrON25gz6nqWkAIhtcG9UHX3R1Brb6t1ux21JxQTzDyqHEQJilkK1IGZ5I_85U9ErMaUwtYJeGpMDql89hMaRQpMJ4YuYI9nxgy1iSm2oUy_8JthZghM9DSuQJfxVVshdaGEYH8z-hsKOxQaaLzhW3hRqylcQMc' }
  ];

  const handleListSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newPrice) return;

    const imgUrl = newImage || imagePresets[0].url;

    const addedCard: Card = {
      id: `binder-custom-${Date.now()}`,
      title: newTitle,
      game: newGame,
      rarity: newRarity,
      image: imgUrl,
      price: parseFloat(newPrice) || 0,
      trend: 4.2, // standard starting trend
      grade: newGrade,
      status: 'Graded',
      description: `Vault collection addition. Beautiful grading finish. Authenticated inside binder index.`,
      year: new Date().getFullYear(),
      language: 'English',
      finish: newGrade === 'RAW' ? 'Standard' : 'Holo',
      region: 'Me',
      seller: { name: 'Me', rating: 5, reviewsCount: 0, avatar: userProfile.avatar }
    };

    onAddCard(addedCard);

    // Reset Form & Close
    setNewTitle('');
    setNewPrice('');
    setNewRarity('ULTRA RARE');
    setNewImage('');
    setIsListModalOpen(false);
  };

  const totalValuation = binderCards.reduce((acc, card) => acc + card.price, 0);

  return (
    <div className="space-y-lg pb-24 animate-fadeIn select-none">
      
      {/* Portfolio Value Hero Panel */}
      <section className="relative rounded-xl overflow-hidden glass-panel p-lg border border-primary/20 bg-primary/5">
        <div className="relative z-10">
          <p className="font-sans font-extrabold text-[10px] text-outline uppercase tracking-widest mb-1.5">
            My Collection Value
          </p>
          <div className="flex items-end gap-2.5">
            <h2 className="font-headline font-extrabold text-3xl text-primary leading-none">
              ${totalValuation.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </h2>
            <div className="flex items-center text-tertiary mb-0.5 select-none">
              <ArrowUpRight className="w-4 h-4" />
              <span className="font-sans font-bold text-xs ml-0.5">+12.4%</span>
            </div>
          </div>

          {/* Quick Buttons List / History */}
          <div className="mt-5 flex gap-3 select-none">
            <button
              onClick={() => setIsListModalOpen(true)}
              className="flex-1 bg-primary text-on-primary font-headline font-bold text-xs py-3 rounded-lg active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer hover:bg-opacity-95 shadow-md"
            >
              <PlusCircle className="w-4 h-4 fill-on-primary text-primary" />
              List a Card
            </button>
            <button
              onClick={() => setIsHistoryOpen(!isHistoryOpen)}
              className={`flex-1 font-headline font-bold text-xs py-3 rounded-lg active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer border ${
                isHistoryOpen
                  ? 'bg-primary-container text-white border-primary-container'
                  : 'bg-surface-container-highest text-on-surface border-outline-variant/30 hover:bg-surface-container-high'
              }`}
            >
              <History className="w-4 h-4" />
              {isHistoryOpen ? 'Hide Log' : 'History'}
            </button>
          </div>
        </div>
      </section>

      {/* Transaction History Sub-Section (Animate Log details if toggled) */}
      {isHistoryOpen && (
        <section className="space-y-sm bg-surface-container-low p-4 rounded-xl border border-outline-variant/10 animate-scaleUp">
          <div className="flex justify-between items-center">
            <h3 className="font-headline text-xs text-on-surface-variant font-bold uppercase tracking-wider">
              Transaction Activity Logs
            </h3>
            <span className="text-[10px] font-sans font-bold text-outline uppercase">Completed Ledger</span>
          </div>

          <div className="space-y-2 max-h-48 overflow-y-auto no-scrollbar">
            {transactions.length > 0 ? (
              transactions.map((tx) => (
                <div key={tx.id} className="flex gap-2.5 items-center justify-between py-2 border-b border-outline-variant/10 last:border-none text-xs">
                  <div className="flex items-center gap-2">
                    <img src={tx.cardImage} alt="" className="w-8 h-10 object-cover rounded bg-surface-container" />
                    <div className="min-w-0">
                      <p className="font-sans font-bold text-on-surface truncate max-w-[130px]">{tx.cardTitle}</p>
                      <p className="text-[10px] text-outline">{tx.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-headline font-bold ${tx.type === 'buy' ? 'text-error' : 'text-tertiary'}`}>
                      {tx.type === 'buy' ? '-' : '+'}${tx.price.toLocaleString('en-US')}
                    </p>
                    <span className="text-[9px] font-sans font-bold uppercase text-outline/50">{tx.type}</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-outline text-center py-4">No recent transactions recorded.</p>
            )}
          </div>
        </section>
      )}

      {/* Filter and layout grid switcher */}
      <div className="flex items-center justify-between pt-1">
        <h3 className="font-headline text-headline-lg-mobile text-on-surface">
          Binder <span className="text-outline font-normal font-sans text-sm">({binderCards.length})</span>
        </h3>
        <div className="flex gap-2">
          <button 
            onClick={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
            className="p-2 rounded-lg bg-surface-container-high hover:bg-surface-container-highest transition-colors cursor-pointer text-on-surface-variant"
            aria-label="Toggle view layout"
          >
            {viewMode === 'grid' ? <Filter className="w-4 h-4 text-primary" /> : <Grid className="w-4 h-4 text-primary" />}
          </button>
        </div>
      </div>

      {/* Card collection rendering (Supports Grid and list modes) */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-2 gap-gutter py-1">
          {binderCards.map((card) => (
            <div
              key={card.id}
              onClick={() => onCardSelect(card)}
              className="holo-card rounded-xl bg-surface-container-low border border-outline-variant/20 hover:border-primary/20 flex flex-col cursor-pointer group"
            >
              <div className="relative aspect-[2.5/3.5] bg-surface-container-highest overflow-hidden rounded-t-xl">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover select-none"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-2 right-2 bg-black/85 text-white px-2 py-0.5 rounded font-extrabold text-[9px] shadow-sm select-none">
                  {card.grade}
                </div>
              </div>

              <div className="p-sm flex flex-col gap-1.5 flex-grow justify-between">
                <div className="flex justify-between items-start select-none">
                  <span className={`text-[8px] font-extrabold px-1.5 py-0.5 rounded font-sans uppercase ${
                    card.status === 'In Vault'
                      ? 'bg-tertiary/10 text-tertiary border border-tertiary/20'
                      : card.status === 'For Sale'
                      ? 'bg-error-container/20 text-error border border-error-container/30'
                      : 'bg-primary-container/20 text-primary-fixed border border-primary-container/30'
                  }`}>
                    {card.status}
                  </span>
                  <span className="font-headline font-bold text-xs text-on-surface shrink-0">
                    ${card.price.toLocaleString('en-US')}
                  </span>
                </div>
                <h4 className="font-sans font-semibold text-xs text-on-surface truncate">
                  {card.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* List View option */
        <div className="space-y-sm py-1">
          {binderCards.map((card) => (
            <div
              key={card.id}
              onClick={() => onCardSelect(card)}
              className="glass-panel p-3 rounded-xl border border-outline-variant/10 hover:border-primary/20 cursor-pointer flex items-center justify-between gap-4 active:scale-[0.99] transition-all"
            >
              <div className="flex items-center gap-3">
                <img src={card.image} alt="" className="w-10 h-14 object-cover rounded bg-surface-container select-none" referrerPolicy="no-referrer" />
                <div>
                  <h4 className="font-sans font-bold text-xs text-on-surface line-clamp-1">{card.title}</h4>
                  <p className="text-[10px] text-outline font-sans mt-0.5 uppercase tracking-wide">{card.game} • {card.grade}</p>
                </div>
              </div>

              <div className="text-right">
                <p className="font-headline font-bold text-xs text-primary">${card.price.toLocaleString('en-US')}</p>
                <span className={`inline-block text-[8px] font-extrabold px-1.5 py-0.5 rounded font-sans uppercase mt-1 select-none ${
                  card.status === 'In Vault' ? 'bg-tertiary/10 text-tertiary' : 'bg-primary-container/20 text-primary-fixed'
                }`}>
                  {card.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Show All assets mock button */}
      <div className="py-lg flex flex-col items-center select-none">
        <button className="text-primary font-headline font-bold text-xs flex items-center gap-1 active:opacity-50 cursor-pointer">
          Show All Assets ({binderCards.length})
          <span>▼</span>
        </button>
      </div>

      {/* List a Card Modal overlay */}
      <AnimatePresence>
        {isListModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="w-full max-w-sm bg-surface-container border border-outline-variant/30 rounded-2xl p-lg space-y-md shadow-2xl relative"
            >
              <button
                onClick={() => setIsListModalOpen(false)}
                className="absolute top-4 right-4 text-outline hover:text-on-surface p-1 rounded-full hover:bg-surface-container-high transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1">
                <h3 className="font-headline text-headline-lg-mobile text-primary">List a New Asset</h3>
                <p className="font-sans text-[11px] text-outline leading-snug">Add a physical or digital card into your collection binder index.</p>
              </div>

              <form onSubmit={handleListSubmit} className="space-y-sm">
                {/* Title */}
                <div className="space-y-1">
                  <label className="text-[10px] text-outline uppercase tracking-wider font-bold">Card Title</label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="e.g. Charizard GX Shiny"
                    className="w-full bg-surface-container-low border border-outline-variant/40 rounded-lg px-3 py-2 text-xs text-on-surface placeholder:text-outline/30 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {/* Game */}
                  <div className="space-y-1">
                    <label className="text-[10px] text-outline uppercase tracking-wider font-bold">Game Category</label>
                    <select
                      value={newGame}
                      onChange={(e) => setNewGame(e.target.value as any)}
                      className="w-full bg-surface-container-low border border-outline-variant/40 rounded-lg px-3 py-2 text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                    >
                      {gameOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  </div>

                  {/* Grade */}
                  <div className="space-y-1">
                    <label className="text-[10px] text-outline uppercase tracking-wider font-bold">Grading Slab</label>
                    <select
                      value={newGrade}
                      onChange={(e) => setNewGrade(e.target.value as any)}
                      className="w-full bg-surface-container-low border border-outline-variant/40 rounded-lg px-3 py-2 text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                    >
                      {gradeOptions.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {/* Price */}
                  <div className="space-y-1">
                    <label className="text-[10px] text-outline uppercase tracking-wider font-bold">Market Value ($)</label>
                    <input
                      type="number"
                      required
                      value={newPrice}
                      onChange={(e) => setNewPrice(e.target.value)}
                      placeholder="e.g. 520"
                      className="w-full bg-surface-container-low border border-outline-variant/40 rounded-lg px-3 py-2 text-xs text-on-surface placeholder:text-outline/30 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                    />
                  </div>

                  {/* Rarity */}
                  <div className="space-y-1">
                    <label className="text-[10px] text-outline uppercase tracking-wider font-bold">Rarity Tier</label>
                    <input
                      type="text"
                      value={newRarity}
                      onChange={(e) => setNewRarity(e.target.value)}
                      placeholder="e.g. SECRETE RARE"
                      className="w-full bg-surface-container-low border border-outline-variant/40 rounded-lg px-3 py-2 text-xs text-on-surface placeholder:text-outline/30 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Pre-installed image suggestions */}
                <div className="space-y-1 pt-1">
                  <label className="text-[10px] text-outline uppercase tracking-wider font-bold block">Quick Image Artwork</label>
                  <div className="flex gap-2">
                    {imagePresets.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => setNewImage(preset.url)}
                        className={`px-2.5 py-1 text-[9px] font-sans font-extrabold tracking-wider border rounded transition-all cursor-pointer ${
                          newImage === preset.url
                            ? 'bg-primary/20 text-primary border-primary'
                            : 'bg-surface-container-low text-outline border-outline-variant/30 hover:text-on-surface'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-3">
                  <button
                    type="submit"
                    className="w-full py-3 bg-primary text-on-primary font-headline font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 active:scale-95 transition-all cursor-pointer shadow-lg hover:brightness-105"
                  >
                    <Plus className="w-4 h-4" />
                    List Card in Binder
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
