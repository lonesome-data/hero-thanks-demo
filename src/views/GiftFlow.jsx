import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Store, DollarSign, Send, Shuffle } from 'lucide-react';
import { heroes, partners, giftAmounts } from '../data/mockData';

function pickHero() {
  // Weighted random: heroes with lower balances get higher priority
  const maxBalance = Math.max(...heroes.map((h) => h.giftBalance)) + 1;
  const weights = heroes.map((h) => maxBalance - h.giftBalance);
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * totalWeight;
  for (let i = 0; i < heroes.length; i++) {
    r -= weights[i];
    if (r <= 0) return heroes[i];
  }
  return heroes[0];
}

export default function GiftFlow() {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState(null);
  const [partnerId, setPartnerId] = useState(null);
  const [matchedHero, setMatchedHero] = useState(null);

  const selectedPartner = partners.find((p) => p.id === partnerId);
  const partnerShare = amount ? (amount * 0.9).toFixed(2) : 0;
  const nonprofitShare = amount ? (amount * 0.1).toFixed(2) : 0;

  function handleConfirmStep() {
    const hero = pickHero();
    setMatchedHero(hero);
    setStep(3);
  }

  return (
    <div className="animate-fade-up max-w-lg mx-auto px-4 py-8">
      <button
        onClick={() => {
          if (step > 1) {
            setStep(step - 1);
            if (step === 3) setMatchedHero(null);
          } else {
            navigate('/citizen');
          }
        }}
        className="flex items-center gap-1 text-white/40 hover:text-white mb-6 text-sm transition"
      >
        <ArrowLeft size={16} />
        {step > 1 ? 'Back' : 'Home'}
      </button>

      {/* Progress */}
      <div className="flex gap-2 mb-8">
        {[1, 2, 3].map((s) => (
          <div
            key={s}
            className={`h-1 flex-1 rounded-full transition-all duration-500 ${
              s <= step ? 'bg-apple-blue' : 'bg-white/[0.06]'
            }`}
          />
        ))}
      </div>

      {/* Step 1: Choose Amount */}
      {step === 1 && (
        <div className="animate-fade-up">
          <h2 className="text-lg font-semibold text-center mb-2 flex items-center justify-center gap-2">
            <DollarSign size={18} className="text-apple-blue" />
            Choose Amount
          </h2>
          <p className="text-sm text-white/30 text-center mb-6">
            How much would you like to give?
          </p>
          <div className="grid grid-cols-2 gap-3">
            {giftAmounts.map((a) => (
              <button
                key={a}
                onClick={() => setAmount(a)}
                className={`py-8 rounded-2xl text-2xl font-bold transition-all ${
                  amount === a
                    ? 'glass-strong text-gradient ring-1 ring-ht-gold/30 scale-[1.03]'
                    : 'glass text-white/70 hover:bg-white/[0.08]'
                }`}
              >
                ${a}
              </button>
            ))}
          </div>
          <button
            disabled={!amount}
            onClick={() => setStep(2)}
            className="mt-8 w-full btn-primary rounded-2xl flex items-center justify-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            Next <ArrowRight size={16} />
          </button>
        </div>
      )}

      {/* Step 2: Choose Partner */}
      {step === 2 && (
        <div className="animate-fade-up">
          <h2 className="text-lg font-semibold text-center mb-2 flex items-center justify-center gap-2">
            <Store size={18} className="text-apple-blue" />
            Choose Partner
          </h2>
          <p className="text-sm text-white/30 text-center mb-6">
            Where should your hero be able to redeem?
          </p>
          <div className="grid grid-cols-2 gap-3">
            {partners.map((p) => (
              <button
                key={p.id}
                disabled={!p.available}
                onClick={() => setPartnerId(p.id)}
                className={`p-5 rounded-2xl flex flex-col items-center gap-3 transition-all ${
                  !p.available
                    ? 'opacity-30 cursor-not-allowed glass'
                    : partnerId === p.id
                    ? 'glass-strong ring-1 ring-apple-blue/30 scale-[1.03]'
                    : 'glass hover:bg-white/[0.08]'
                }`}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-sm"
                  style={{ backgroundColor: p.color }}
                >
                  {p.initials}
                </div>
                <span className="text-sm font-semibold">{p.name}</span>
                {!p.available && (
                  <span className="text-xs text-white/30">Coming Soon</span>
                )}
              </button>
            ))}
          </div>
          <p className="text-xs text-white/25 text-center mt-4">
            Military discounts cannot be combined with Hero Thanks gift cards.
          </p>
          <button
            disabled={!partnerId}
            onClick={handleConfirmStep}
            className="mt-8 w-full btn-primary rounded-2xl flex items-center justify-center gap-2 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <Shuffle size={16} />
            Match Me with a Hero
          </button>
        </div>
      )}

      {/* Step 3: Confirm */}
      {step === 3 && selectedPartner && matchedHero && (
        <div className="animate-fade-up">
          <h2 className="text-lg font-semibold text-center mb-5">Confirm Your Gift</h2>

          {/* Matched hero reveal */}
          <div className="glass-strong rounded-2xl p-5 mb-4 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-apple-blue/5 to-apple-indigo/5 pointer-events-none" />
            <div className="relative">
              <p className="text-xs text-white/30 uppercase tracking-widest font-medium mb-3">
                You've been matched with
              </p>
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-bold text-lg mx-auto mb-2"
                style={{ backgroundColor: matchedHero.avatarColor }}
              >
                {matchedHero.avatarInitials}
              </div>
              <div className="font-bold text-lg">
                {matchedHero.showName ? matchedHero.displayName : `@${matchedHero.username}`}
              </div>
              <div className="text-sm text-white/40 flex flex-wrap justify-center gap-x-2 mt-1">
                {matchedHero.showRank && <span>{matchedHero.rank}</span>}
                {matchedHero.showBranch && <span>{matchedHero.branch}</span>}
              </div>
            </div>
          </div>

          <div className="glass rounded-2xl p-6 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-white/40 text-sm">Amount</span>
              <span className="text-2xl font-bold text-gradient">${amount}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/40 text-sm">Partner</span>
              <span className="font-semibold">{selectedPartner.name}</span>
            </div>
            <div className="border-t border-white/[0.06] pt-4 space-y-2 text-sm">
              <div className="flex justify-between text-white/50">
                <span>Partner receives (90%)</span>
                <span className="font-semibold text-white/70">${partnerShare}</span>
              </div>
              <div className="flex justify-between text-white/50">
                <span>Hero Thanks nonprofit (10%)</span>
                <span className="font-semibold text-white/70">${nonprofitShare}</span>
              </div>
            </div>
          </div>
          <button
            onClick={() => navigate(`/gift-confirmation/${matchedHero.username}`)}
            className="mt-8 w-full bg-apple-blue text-white py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:brightness-110 transition-all active:scale-[0.98] btn-glow"
          >
            <Send size={18} />
            Send Thanks
          </button>
        </div>
      )}
    </div>
  );
}
