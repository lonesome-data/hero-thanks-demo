import { useNavigate } from 'react-router-dom';
import { Heart, ArrowRight, Users, Shuffle, ShieldCheck } from 'lucide-react';
import { heroes } from '../data/mockData';

export default function CitizenHome() {
  const navigate = useNavigate();

  return (
    <div className="animate-fade-up max-w-lg mx-auto px-4 py-12 text-center">
      <div className="w-16 h-16 rounded-2xl bg-apple-blue/10 flex items-center justify-center mx-auto mb-6">
        <Heart size={32} className="text-apple-blue" />
      </div>

      <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
        Thank a Hero
      </h1>
      <p className="text-white/40 max-w-md mx-auto mb-10 leading-relaxed">
        Choose an amount and a partner store. We'll match you with a verified
        service member — ensuring every hero gets thanked fairly.
      </p>

      <button
        onClick={() => navigate('/gift')}
        className="bg-apple-blue text-white px-10 py-4 rounded-2xl font-semibold text-lg hover:brightness-110 transition-all active:scale-[0.98] btn-glow inline-flex items-center gap-2"
      >
        Send Thanks
        <ArrowRight size={18} />
      </button>

      {/* How matching works */}
      <div className="mt-16 space-y-4">
        <h2 className="text-sm font-semibold text-white/25 uppercase tracking-widest">
          How matching works
        </h2>
        <div className="grid gap-3">
          {[
            {
              icon: Shuffle,
              title: 'Fair & random',
              desc: 'Heroes are matched automatically — no selection bias.',
            },
            {
              icon: Users,
              title: 'Everyone gets thanked',
              desc: 'Heroes with fewer gifts are prioritized in matching.',
            },
            {
              icon: ShieldCheck,
              title: 'ID.me verified',
              desc: 'Every hero is verified through ID.me before joining.',
            },
          ].map((item, i) => (
            <div key={i} className="glass rounded-2xl p-4 flex items-start gap-4 text-left">
              <div className="glass rounded-xl p-2.5 shrink-0">
                <item.icon size={18} className="text-apple-blue" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">{item.title}</h3>
                <p className="text-sm text-white/35 mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live stats */}
      <div className="mt-12 glass rounded-2xl p-6">
        <div className="grid grid-cols-3 divide-x divide-white/[0.06]">
          <div>
            <div className="text-2xl font-bold">{heroes.length}</div>
            <div className="text-xs text-white/30 mt-1">Active Heroes</div>
          </div>
          <div>
            <div className="text-2xl font-bold">142</div>
            <div className="text-xs text-white/30 mt-1">Gifts Sent</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-gradient">$7.1k</div>
            <div className="text-xs text-white/30 mt-1">Distributed</div>
          </div>
        </div>
      </div>
    </div>
  );
}
