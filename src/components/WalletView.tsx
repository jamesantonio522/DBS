import React, { useState } from 'react';
import { UserProfile, Transaction } from '../types';
import { Wallet, ArrowDownLeft, ArrowUpRight, DollarSign, PlusCircle, CreditCard, History, ShieldCheck, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface WalletViewProps {
  userProfile: UserProfile;
  transactions: Transaction[];
  onDeposit: (amount: number) => void;
  onWithdraw: (amount: number) => void;
}

export default function WalletView({ userProfile, transactions, onDeposit, onWithdraw }: WalletViewProps) {
  const [isDepositModalOpen, setIsDepositModalOpen] = useState(false);
  const [depositAmount, setDepositAmount] = useState('');
  const [isSuccessMessage, setIsSuccessMessage] = useState(false);

  const handleDepositSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(depositAmount);
    if (isNaN(amount) || amount <= 0) return;

    onDeposit(amount);
    setIsSuccessMessage(true);
    setDepositAmount('');

    setTimeout(() => {
      setIsSuccessMessage(false);
      setIsDepositModalOpen(false);
    }, 1200);
  };

  return (
    <div className="space-y-lg pb-24 animate-fadeIn select-none">
      
      {/* Wallet Balance: Premium Metallic Card Display */}
      <section className="relative rounded-2xl overflow-hidden holo-border bg-gradient-to-br from-[#1E293B] via-[#0F172A] to-[#1E293B] p-lg shadow-2xl shimmer-effect">
        <div className="absolute inset-0 bg-radial-gradient(circle, rgba(210,187,255,0.06)_0%,_transparent_60%) pointer-events-none"></div>

        <div className="relative z-10 flex flex-col justify-between h-44">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="font-sans font-bold text-[9px] text-outline uppercase tracking-wider">
                Lustre Secured Balance
              </span>
              <h2 className="font-headline font-extrabold text-3xl text-white select-all">
                ${userProfile.walletBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </h2>
            </div>
            <Wallet className="w-8 h-8 text-primary animate-pulse" />
          </div>

          <div className="flex justify-between items-end border-t border-outline-variant/20 pt-4">
            <div className="space-y-0.5">
              <span className="text-[8px] text-outline font-sans uppercase font-bold">Holder Identity</span>
              <p className="font-headline text-xs text-on-surface font-bold uppercase">{userProfile.name}</p>
            </div>
            <div className="text-right space-y-0.5">
              <span className="text-[8px] text-outline font-sans uppercase font-bold">Escrow Account</span>
              <p className="font-sans text-[10px] text-secondary font-extrabold tracking-widest">**** **** 9010</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Interactive Wallet Actions */}
      <section className="grid grid-cols-2 gap-sm">
        <button
          onClick={() => setIsDepositModalOpen(true)}
          className="bg-primary/10 border border-primary/20 text-primary py-4 rounded-xl font-headline font-bold text-xs flex items-center justify-center gap-1.5 active:scale-95 transition-transform cursor-pointer hover:bg-primary/15"
        >
          <ArrowDownLeft className="w-4 h-4" />
          Deposit Funds
        </button>
        <button
          onClick={() => {
            if (userProfile.walletBalance > 100) {
              onWithdraw(100);
              alert("Withdrew $100.00 directly to your card!");
            } else {
              alert("Insufficient funds to withdraw.");
            }
          }}
          className="bg-surface-container-high border border-outline-variant/30 text-on-surface py-4 rounded-xl font-headline font-bold text-xs flex items-center justify-center gap-1.5 active:scale-95 transition-transform cursor-pointer hover:bg-surface-container-highest"
        >
          <ArrowUpRight className="w-4 h-4" />
          Withdraw $100
        </button>
      </section>

      {/* Security escrow check */}
      <div className="flex items-center gap-3 p-md rounded-xl bg-tertiary-container/10 border border-tertiary-container/20">
        <ShieldCheck className="w-5 h-5 text-tertiary fill-tertiary/10 shrink-0" />
        <p className="font-sans text-xs text-tertiary-fixed leading-relaxed">
          Your wallet assets are secured under the <span className="font-bold">Lustre Escrow Smart Wallet Protection System</span>. Fully transparent liquidity.
        </p>
      </div>

      {/* Transaction Log Ledger */}
      <section className="space-y-md">
        <div className="flex justify-between items-center border-b border-outline-variant/10 pb-2">
          <h3 className="font-headline text-headline-lg-mobile text-on-surface">
            Transaction Activity Ledger
          </h3>
          <span className="text-[10px] font-sans font-bold text-outline uppercase tracking-wider">
            Ledger ({transactions.length})
          </span>
        </div>

        <div className="space-y-3">
          {transactions.map((tx) => (
            <div
              key={tx.id}
              className="glass-panel p-md rounded-xl border border-outline-variant/10 flex justify-between items-center gap-4 transition-all hover:bg-surface-container-high/40"
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  tx.type === 'deposit' 
                    ? 'bg-tertiary/10 text-tertiary' 
                    : 'bg-error-container/20 text-error'
                }`}>
                  {tx.type === 'deposit' ? <ArrowDownLeft className="w-5 h-5" /> : <CreditCard className="w-5 h-5" />}
                </div>
                <div>
                  <h4 className="font-sans font-bold text-xs text-on-surface line-clamp-1">
                    {tx.cardTitle}
                  </h4>
                  <p className="font-sans text-[10px] text-outline mt-0.5">
                    {tx.date} • {tx.type.toUpperCase()}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className={`font-headline font-bold text-sm ${
                  tx.type === 'deposit' ? 'text-tertiary' : 'text-error'
                }`}>
                  {tx.type === 'deposit' ? '+' : '-'}${tx.price.toLocaleString('en-US')}
                </p>
                <span className="text-[9px] font-sans font-bold text-outline-variant uppercase">
                  {tx.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Deposit modal */}
      <AnimatePresence>
        {isDepositModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="w-full max-w-sm bg-surface-container border border-outline-variant/30 rounded-2xl p-lg space-y-md shadow-2xl relative"
            >
              <button
                onClick={() => setIsDepositModalOpen(false)}
                className="absolute top-4 right-4 text-outline hover:text-on-surface p-1 rounded-full hover:bg-surface-container-high transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1">
                <h3 className="font-headline text-headline-lg-mobile text-primary">Deposit Liquidity</h3>
                <p className="font-sans text-[11px] text-outline leading-snug">Instantly deposit funds into your secure Lustre Wallet vault.</p>
              </div>

              {isSuccessMessage ? (
                <div className="text-center py-6 space-y-2 animate-scaleUp">
                  <div className="w-12 h-12 rounded-full bg-tertiary/20 text-tertiary flex items-center justify-center mx-auto">
                    <ShieldCheck className="w-6 h-6 animate-pulse" />
                  </div>
                  <h4 className="font-headline text-sm font-bold text-tertiary">Deposit Successful!</h4>
                  <p className="text-[10px] text-outline">Funds have been updated in your ledger.</p>
                </div>
              ) : (
                <form onSubmit={handleDepositSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] text-outline uppercase tracking-wider font-bold">Amount to Deposit ($)</label>
                    <div className="relative">
                      <input
                        type="number"
                        required
                        value={depositAmount}
                        onChange={(e) => setDepositAmount(e.target.value)}
                        placeholder="e.g. 5000"
                        className="w-full bg-surface-container-low border border-outline-variant/40 rounded-lg pl-10 pr-4 py-3 text-xs text-on-surface placeholder:text-outline/30 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                      />
                      <DollarSign className="w-4 h-4 text-outline absolute left-3.5 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-primary text-on-primary font-headline font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 active:scale-95 transition-all cursor-pointer shadow-lg hover:brightness-105"
                  >
                    <PlusCircle className="w-4 h-4" />
                    Load Instant Balance
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
