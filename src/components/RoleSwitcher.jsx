import { useNavigate, useLocation } from 'react-router-dom';
import { User, Shield, Building2 } from 'lucide-react';

const roles = [
  { key: 'citizen', label: 'Citizen', path: '/citizen', icon: User },
  { key: 'hero', label: 'Hero', path: '/hero', icon: Shield },
  { key: 'partner', label: 'Partner', path: '/partner', icon: Building2 },
];

export default function RoleSwitcher() {
  const navigate = useNavigate();
  const location = useLocation();

  function currentRole() {
    if (location.pathname.startsWith('/hero')) return 'hero';
    if (location.pathname.startsWith('/partner')) return 'partner';
    return 'citizen';
  }

  const active = currentRole();

  return (
    <header className="glass sticky top-0 z-50 px-6 py-3 flex items-center justify-between">
      <button
        onClick={() => navigate('/')}
        className="text-xl font-bold tracking-tight hover:opacity-80 transition"
      >
        <span className="text-gradient">HERO</span>{' '}
        <span className="text-white/90">THANKS</span>
      </button>
      <nav className="flex gap-1 p-1 rounded-2xl bg-white/[0.04]">
        {roles.map(({ key, label, path, icon: Icon }) => (
          <button
            key={key}
            onClick={() => navigate(path)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              active === key
                ? 'bg-white/10 text-white shadow-sm'
                : 'text-white/40 hover:text-white/70'
            }`}
          >
            <Icon size={15} />
            {label}
          </button>
        ))}
      </nav>
    </header>
  );
}
