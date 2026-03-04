import { useNavigate } from 'react-router-dom';
import { Wallet, Gift, Bell, UserCircle, QrCode } from 'lucide-react';
import { heroes } from '../data/mockData';

const notifications = [
  { id: 1, text: 'A citizen has sent you a $50 gift card to Boston Market.', time: '2h ago', icon: Gift, accent: 'text-apple-green' },
  { id: 2, text: 'Your HERO has sent you a medal. \u{1F947}', time: '1d ago', icon: Bell, accent: 'text-apple-orange' },
  { id: 3, text: 'Thank You! Your gift has been received.', time: '3d ago', icon: Bell, accent: 'text-apple-blue' },
  { id: 4, text: 'Would you like to set up a recurring monthly gift?', time: '5d ago', icon: Bell, accent: 'text-apple-purple' },
];

export default function HeroHome() {
  const navigate = useNavigate();
  const hero = heroes[0];

  return (
    <div className="animate-fade-up max-w-lg mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <div
          className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold text-xl mx-auto mb-3"
          style={{ backgroundColor: hero.avatarColor }}
        >
          {hero.avatarInitials}
        </div>
        <h1 className="text-2xl font-bold tracking-tight">
          Welcome back, @{hero.username}
        </h1>
      </div>

      {/* Balance card */}
      <div className="glass-strong rounded-3xl p-7 mb-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-apple-blue/10 to-apple-indigo/10 pointer-events-none" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-2 text-white/40 text-sm">
            <Wallet size={16} />
            Available Balance
          </div>
          <div className="text-5xl font-bold text-gradient tracking-tight">
            ${hero.giftBalance.toFixed(2)}
          </div>
          <div className="flex gap-3 mt-6">
            <button
              onClick={() => navigate('/hero/redeem')}
              className="flex-1 bg-apple-blue text-white py-3 rounded-2xl font-semibold flex items-center justify-center gap-2 hover:brightness-110 transition-all active:scale-[0.98] btn-glow"
            >
              <QrCode size={16} />
              Redeem Gift
            </button>
            <button
              onClick={() => navigate('/hero/profile')}
              className="flex-1 glass text-white py-3 rounded-2xl font-semibold flex items-center justify-center gap-2 hover:bg-white/10 transition-all"
            >
              <UserCircle size={16} />
              My Profile
            </button>
          </div>
        </div>
      </div>

      {/* Notifications */}
      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <Bell size={18} className="text-apple-blue" />
        Notifications
      </h2>
      <div className="space-y-2">
        {notifications.map((n) => (
          <div
            key={n.id}
            className="glass rounded-2xl p-4 flex items-start gap-3 hover:bg-white/[0.08] transition"
          >
            <div className="glass rounded-xl p-2 shrink-0">
              <n.icon size={16} className={n.accent} />
            </div>
            <div className="flex-1">
              <p className="text-sm text-white/70 leading-relaxed">{n.text}</p>
              <span className="text-xs text-white/25 mt-1 block">{n.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
