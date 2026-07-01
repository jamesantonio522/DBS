import React, { useState, useEffect } from 'react';
import { Card } from '../types';
import { CreditCard, ShieldCheck, Lock, ChevronRight, CheckCircle2, Loader2, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

interface CheckoutViewProps {
  card: Card;
  onBack: () => void;
  onPaymentSuccess: (purchasedCard: Card) => void;
  walletBalance: number;
}

export default function CheckoutView({ card, onBack, onPaymentSuccess, walletBalance }: CheckoutViewProps) {
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [paymentState, setPaymentState] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  // Handle Card Number Formatter
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    let formattedValue = '';
    for (let i = 0; i < value.length; i++) {
      if (i > 0 && i % 4 === 0) {
        formattedValue += ' ';
      }
      formattedValue += value[i];
    }
    setCardNumber(formattedValue.substring(0, 19));
  };

  // Handle Expiry Formatter (MM/YY)
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    let formattedValue = '';
    if (value.length > 2) {
      formattedValue = value.substring(0, 2) + ' / ' + value.substring(2, 4);
    } else {
      formattedValue = value;
    }
    setExpiry(formattedValue.substring(0, 7));
  };

  // Detect card brand based on starting digit
  const getCardType = () => {
    if (cardNumber.startsWith('4')) return 'Visa';
    if (cardNumber.startsWith('5')) return 'MasterCard';
    return '';
  };

  const handleConfirmPurchase = () => {
    // Validate balance
    if (walletBalance < card.price) {
      setErrorMessage("Insufficient wallet balance. Please add funds in the Wallet tab.");
      setPaymentState('error');
      return;
    }

    setErrorMessage('');
    setPaymentState('processing');

    // Simulate payment transaction
    setTimeout(() => {
      setPaymentState('success');
      
      // Delay transition to trigger success state
      setTimeout(() => {
        onPaymentSuccess(card);
      }, 1500);
    }, 1800);
  };

  return (
    <div className="space-y-lg pb-36 animate-fadeIn">
      {/* Top back navigation header */}
      <div className="flex justify-between items-center -mt-2 select-none">
        <button
          onClick={onBack}
          disabled={paymentState === 'processing'}
          className="p-1.5 rounded-full hover:bg-surface-container-high text-primary transition-colors cursor-pointer disabled:opacity-40"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="font-headline font-bold text-xs tracking-wider uppercase text-outline">
          Secure Checkout
        </span>
        <div className="w-8" />
      </div>

      {/* Order Summary Section */}
      <section className="space-y-sm">
        <h2 className="font-sans font-extrabold text-[10px] text-outline uppercase tracking-widest select-none">
          Order Summary
        </h2>
        <div className="glass-panel rounded-xl p-md flex gap-md items-center border border-outline-variant/10">
          <div className="w-20 h-28 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container-highest border border-outline-variant/30 select-none">
            <img
              src={card.image}
              alt={card.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex-grow min-w-0">
            <div className="flex justify-between items-start gap-1">
              <div className="min-w-0">
                <h3 className="font-headline font-bold text-sm text-on-surface truncate">
                  {card.title}
                </h3>
                <p className="font-sans text-xs text-outline truncate mt-0.5">
                  {card.year} • {card.language} • {card.rarity}
                </p>
              </div>
              <span className="bg-primary-container/20 text-on-primary-container border border-primary-container/30 px-2 py-0.5 rounded font-sans font-extrabold text-[9px] select-none shrink-0 font-bold whitespace-nowrap">
                {card.grade}
              </span>
            </div>
            
            <div className="mt-2.5 flex items-center gap-1 select-none">
              <ShieldCheck className="w-3.5 h-3.5 text-tertiary fill-tertiary/10" />
              <span className="text-tertiary font-sans font-bold text-[10px] uppercase tracking-wider">
                Lustre Certified
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Payment Method Choice */}
      <section className="space-y-md">
        <div className="space-y-1">
          <h2 className="font-sans font-extrabold text-[10px] text-outline uppercase tracking-widest select-none">
            Payment Method
          </h2>
          <p className="font-sans text-[11px] text-outline-variant leading-relaxed select-none">
            This marketplace only accepts Card, Wallet, or E-Money for secure transactions.
          </p>
        </div>

        {/* Digital Wallets buttons */}
        <div className="grid grid-cols-2 gap-sm select-none">
          <button
            onClick={() => {
              setCardNumber('4000 1234 5678 9010');
              setExpiry('12 / 29');
              setCvv('123');
            }}
            className="flex items-center justify-center gap-1.5 bg-black text-white hover:bg-neutral-900 border border-white/10 py-3 rounded-lg active:scale-[0.98] transition-all cursor-pointer font-sans font-bold text-xs"
          >
            <span></span>
            <span>Apple Pay</span>
          </button>
          <button
            onClick={() => {
              setCardNumber('5100 9876 5432 1011');
              setExpiry('08 / 30');
              setCvv('999');
            }}
            className="flex items-center justify-center gap-1.5 bg-white text-black hover:bg-neutral-100 border border-black/10 py-3 rounded-lg active:scale-[0.98] transition-all cursor-pointer font-sans font-bold text-xs"
          >
            <span className="font-headline font-black text-primary">G</span>
            <span>Google Pay</span>
          </button>
        </div>

        {/* Card separator */}
        <div className="relative py-1 select-none">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-outline-variant/30"></span>
          </div>
          <div className="relative flex justify-center text-[10px] uppercase">
            <span className="bg-background px-4 text-outline-variant font-headline font-bold">
              OR PAY WITH SECURE CARD
            </span>
          </div>
        </div>

        {/* Credit/Debit Card Form */}
        <div className="space-y-md">
          <div className="space-y-1">
            <label className="font-sans font-bold text-[11px] text-on-surface-variant px-1 select-none">
              Card Number {getCardType() && <span className="text-secondary">({getCardType()})</span>}
            </label>
            <div className="relative rounded-lg overflow-hidden border border-outline-variant/50 bg-surface-container-lowest focus-within:border-secondary focus-within:ring-1 focus-within:ring-secondary transition-all">
              <input
                type="text"
                placeholder="0000 0000 0000 0000"
                value={cardNumber}
                onChange={handleCardNumberChange}
                disabled={paymentState === 'processing'}
                className="w-full bg-transparent border-none focus:ring-0 px-md py-3 text-on-surface placeholder:text-outline/30 font-sans font-semibold text-sm focus:outline-none"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-1">
                <CreditCard className="w-4 h-4 text-outline" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-md">
            <div className="space-y-1">
              <label className="font-sans font-bold text-[11px] text-on-surface-variant px-1 select-none">
                Expiry Date
              </label>
              <div className="rounded-lg overflow-hidden border border-outline-variant/50 bg-surface-container-lowest focus-within:border-secondary focus-within:ring-1 focus-within:ring-secondary transition-all">
                <input
                  type="text"
                  placeholder="MM / YY"
                  value={expiry}
                  onChange={handleExpiryChange}
                  disabled={paymentState === 'processing'}
                  className="w-full bg-transparent border-none focus:ring-0 px-md py-3 text-on-surface placeholder:text-outline/30 font-sans font-semibold text-sm focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-sans font-bold text-[11px] text-on-surface-variant px-1 select-none">
                CVV
              </label>
              <div className="rounded-lg overflow-hidden border border-outline-variant/50 bg-surface-container-lowest focus-within:border-secondary focus-within:ring-1 focus-within:ring-secondary transition-all">
                <input
                  type="password"
                  placeholder="***"
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').substring(0, 3))}
                  disabled={paymentState === 'processing'}
                  className="w-full bg-transparent border-none focus:ring-0 px-md py-3 text-on-surface placeholder:text-outline/30 font-sans font-semibold text-sm focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Error messages if any */}
      {paymentState === 'error' && (
        <div className="p-3 bg-error-container/20 border border-error-container/40 text-error text-xs rounded-xl font-sans font-semibold leading-relaxed animate-scaleUp">
          {errorMessage || "Verification check failed. Please review your entries."}
        </div>
      )}

      {/* Trust & Security Badge */}
      <div className="flex items-center gap-3 p-md rounded-xl bg-tertiary-container/10 border border-tertiary-container/20 select-none">
        <Lock className="w-4 h-4 text-tertiary fill-tertiary/10 shrink-0" />
        <p className="font-sans text-xs text-tertiary-fixed leading-relaxed">
          Your transaction is encrypted, verified, and protected by <span className="font-bold">Lustre Vault™ Escrow Protection</span>.
        </p>
      </div>

      {/* Bottom Sticky Action Footer */}
      <footer className="fixed bottom-0 left-0 right-0 z-40 bg-surface-container-low/90 backdrop-blur-xl border-t border-outline-variant/30 px-margin py-md select-none">
        <div className="max-w-xl mx-auto space-y-md">
          <div className="flex justify-between items-end">
            <div>
              <p className="font-sans font-extrabold text-[9px] text-outline uppercase tracking-wider">
                Total Amount
              </p>
              <div className="flex items-baseline gap-0.5 mt-0.5">
                <span className="font-headline font-extrabold text-2xl text-on-surface">
                  ${card.price.toLocaleString('en-US')}
                </span>
                <span className="font-sans text-xs text-outline-variant">.00 USD</span>
              </div>
            </div>
            <div className="text-right">
              <p className="font-sans text-xs text-outline-variant leading-none">
                Incl. Shipping &amp; Vault Fees
              </p>
            </div>
          </div>

          <button
            onClick={handleConfirmPurchase}
            disabled={paymentState === 'processing' || paymentState === 'success' || !cardNumber || !expiry || !cvv}
            className={`w-full py-4 rounded-xl font-headline font-bold text-sm tracking-wide active:scale-95 transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer ${
              paymentState === 'success'
                ? 'bg-primary text-on-primary'
                : paymentState === 'processing'
                ? 'bg-outline-variant/30 text-outline cursor-not-allowed'
                : 'bg-tertiary text-on-tertiary hover:brightness-105 shadow-tertiary/10'
            } disabled:opacity-40 disabled:cursor-not-allowed`}
          >
            {paymentState === 'processing' ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-outline" />
                <span>Confirming Transaction...</span>
              </>
            ) : paymentState === 'success' ? (
              <>
                <CheckCircle2 className="w-4 h-4 fill-on-primary" />
                <span>Success! Redirecting...</span>
              </>
            ) : (
              <>
                <span>Confirm Purchase</span>
                <ChevronRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </footer>
    </div>
  );
}
