import { useNavigate } from 'react-router-dom';
import { Heart, Shield, Building2, ChevronRight, Star, QrCode, DollarSign, ArrowRight } from 'lucide-react';

const flows = [
  {
    role: 'Citizen',
    path: '/citizen',
    icon: Heart,
    gradient: 'from-apple-red/20 to-apple-pink/20',
    iconColor: 'text-apple-red',
    headline: 'Thank a Hero',
    description: 'Browse verified service members and send them gift cards to their favorite stores and restaurants.',
  },
  {
    role: 'Hero',
    path: '/hero',
    icon: Shield,
    gradient: 'from-apple-blue/20 to-apple-indigo/20',
    iconColor: 'text-apple-blue',
    headline: 'Receive & Redeem',
    description: 'Get notified instantly. Redeem gift cards with a QR code at any partner location.',
  },
  {
    role: 'Partner',
    path: '/partner',
    icon: Building2,
    gradient: 'from-apple-green/20 to-apple-teal/20',
    iconColor: 'text-apple-green',
    headline: 'Grow Your Business',
    description: 'Accept Hero Thanks gift cards and receive 90% of every dollar. Good for business, good for heroes.',
  },
];

const steps = [
  { icon: DollarSign, label: 'Choose a Gift', detail: 'Pick an amount and partner store' },
  { icon: Star, label: 'Get Matched', detail: 'We fairly match you with a verified hero' },
  { icon: QrCode, label: 'Hero Redeems', detail: 'QR code scanned at checkout' },
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="animate-fade-in">
      {/* Nav */}
      <header className="glass sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="text-xl font-bold tracking-tight">
          <span className="text-gradient">HERO</span>{' '}
          <span className="text-white/90">THANKS</span>
        </div>
        <button
          onClick={() => navigate('/citizen')}
          className="btn-primary text-sm px-5 py-2.5 rounded-xl btn-glow"
        >
          Get Started
        </button>
      </header>

      {/* Hero section */}
      <section className="bg-mesh-hero text-center px-6 pt-24 pb-28 relative overflow-hidden">
        <div className="relative z-10">
          <p className="text-apple-blue font-semibold text-sm tracking-wide uppercase mb-4">
            A new way to say thank you
          </p>
          <h1 className="text-5xl md:text-7xl font-bold leading-[1.05] max-w-3xl mx-auto tracking-tight">
            Gift cards for those{' '}
            <br className="hidden md:block" />
            who <span className="text-gradient">serve</span>
          </h1>
          <p className="mt-6 text-white/50 text-lg md:text-xl max-w-xl mx-auto leading-relaxed font-light">
            Connecting grateful citizens with verified service members
            through gift cards at partner businesses.
          </p>
          <div className="mt-10 flex gap-4 justify-center flex-wrap">
            <button
              onClick={() => navigate('/citizen')}
              className="bg-apple-blue text-white px-8 py-3.5 rounded-2xl font-semibold text-lg hover:brightness-110 transition-all active:scale-[0.98] btn-glow flex items-center gap-2"
            >
              Thank a Hero
              <ArrowRight size={18} />
            </button>
            <button
              onClick={() => navigate('/hero')}
              className="glass-light text-white px-8 py-3.5 rounded-2xl font-semibold text-lg hover:bg-white/15 transition-all active:scale-[0.98]"
            >
              I'm a Service Member
            </button>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-3xl mx-auto px-6 py-24">
        <p className="text-apple-blue font-semibold text-sm tracking-wide uppercase text-center mb-3">
          Simple by design
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-14 tracking-tight">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <div key={i} className="text-center">
              <div className="w-16 h-16 rounded-2xl glass-light flex items-center justify-center mx-auto mb-4">
                <s.icon size={28} className="text-apple-blue" />
              </div>
              <div className="text-xs font-bold text-white/30 uppercase tracking-widest mb-2">
                Step {i + 1}
              </div>
              <h3 className="text-xl font-bold mb-2">{s.label}</h3>
              <p className="text-sm text-white/40 leading-relaxed">{s.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Three flows */}
      <section className="px-6 py-24">
        <p className="text-apple-blue font-semibold text-sm tracking-wide uppercase text-center mb-3">
          For everyone
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-14 tracking-tight">
          Three Ways to Participate
        </h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-5">
          {flows.map((f) => (
            <button
              key={f.role}
              onClick={() => navigate(f.path)}
              className="text-left glass rounded-3xl p-6 hover:bg-white/[0.08] transition-all group"
            >
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${f.gradient} flex items-center justify-center mb-5`}>
                <f.icon size={22} className={f.iconColor} />
              </div>
              <h3 className="text-xl font-bold mb-2">{f.headline}</h3>
              <p className="text-sm text-white/40 leading-relaxed mb-4">{f.description}</p>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-apple-blue group-hover:gap-2 transition-all">
                Enter as {f.role}
                <ChevronRight size={14} />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Revenue split */}
      <section className="max-w-3xl mx-auto px-6 py-24 text-center">
        <p className="text-apple-blue font-semibold text-sm tracking-wide uppercase mb-3">
          Full transparency
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Every Dollar, Accounted For</h2>
        <p className="text-white/40 mb-12 max-w-lg mx-auto leading-relaxed">
          A simple, transparent split between partner businesses and the Hero Thanks nonprofit.
        </p>
        <div className="flex justify-center gap-6 flex-wrap">
          <div className="glass rounded-3xl p-8 w-52">
            <div className="text-5xl font-bold text-gradient-blue">90%</div>
            <div className="text-sm text-white/40 mt-2">Partner Business</div>
          </div>
          <div className="glass rounded-3xl p-8 w-52">
            <div className="text-5xl font-bold text-gradient">10%</div>
            <div className="text-sm text-white/40 mt-2">Hero Thanks Nonprofit</div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 text-center">
        <div className="glass-strong rounded-3xl max-w-2xl mx-auto p-12">
          <h2 className="text-3xl font-bold mb-4 tracking-tight">Ready to make a difference?</h2>
          <p className="text-white/40 mb-8">
            It takes less than a minute to thank someone who served.
          </p>
          <button
            onClick={() => navigate('/citizen')}
            className="bg-apple-blue text-white px-10 py-4 rounded-2xl font-semibold text-lg hover:brightness-110 transition-all active:scale-[0.98] btn-glow"
          >
            Thank a Hero Today
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] text-center text-sm px-6 py-8 text-white/30">
        <span className="font-bold">
          <span className="text-gradient">HERO</span>{' '}
          <span className="text-white/60">THANKS</span>
        </span>
        <span className="mx-3">|</span>
        Supporting those who serve
      </footer>
    </div>
  );
}
