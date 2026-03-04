import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, Eye, EyeOff, Lock } from 'lucide-react';
import { heroes } from '../data/mockData';

function Toggle({ label, enabled, onChange }) {
  return (
    <label className="flex items-center justify-between py-3.5 cursor-pointer">
      <span className="text-sm font-medium text-white/70">{label}</span>
      <div
        onClick={() => onChange(!enabled)}
        className={`relative w-11 h-6 rounded-full transition-colors ${
          enabled ? 'bg-apple-green' : 'bg-white/10'
        }`}
      >
        <div
          className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
            enabled ? 'translate-x-5' : ''
          }`}
        />
      </div>
    </label>
  );
}

export default function HeroProfile() {
  const navigate = useNavigate();
  const hero = heroes[0];

  const [showName, setShowName] = useState(hero.showName);
  const [showRank, setShowRank] = useState(hero.showRank);
  const [showUnit, setShowUnit] = useState(hero.showUnit);
  const [showBranch, setShowBranch] = useState(hero.showBranch);
  const [deployed, setDeployed] = useState(false);

  return (
    <div className="animate-fade-up max-w-lg mx-auto px-4 py-8">
      <button
        onClick={() => navigate('/hero')}
        className="flex items-center gap-1 text-white/40 hover:text-white mb-8 text-sm transition"
      >
        <ArrowLeft size={16} />
        Back to Dashboard
      </button>

      {/* Profile header */}
      <div className="text-center mb-8">
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4"
          style={{ backgroundColor: hero.avatarColor }}
        >
          {hero.avatarInitials}
        </div>
        <h1 className="text-2xl font-bold tracking-tight">@{hero.username}</h1>
        <div className="inline-flex items-center gap-1.5 bg-apple-green/10 text-apple-green px-3 py-1 rounded-full text-sm font-medium mt-3">
          <ShieldCheck size={14} />
          ID.me Verified
        </div>
      </div>

      {/* Preview card */}
      <div className="glass rounded-2xl p-5 mb-5">
        <p className="text-xs text-white/25 uppercase tracking-widest font-medium mb-3">
          Citizens will see
        </p>
        <div className="flex items-center gap-3">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold text-sm"
            style={{ backgroundColor: hero.avatarColor }}
          >
            {hero.avatarInitials}
          </div>
          <div>
            <div className="font-semibold">
              {showName ? hero.displayName : `@${hero.username}`}
            </div>
            <div className="text-sm text-white/40 flex flex-wrap gap-x-2">
              {showRank && <span>{hero.rank}</span>}
              {showBranch && <span>{hero.branch}</span>}
              {showUnit && <span>{hero.unit}</span>}
            </div>
          </div>
        </div>
      </div>

      {/* Deployed toggle */}
      <div className="glass rounded-2xl p-5 mb-3">
        <div className="flex items-center gap-2 mb-1">
          <Lock size={15} className="text-apple-red" />
          <span className="font-semibold text-sm">Deployment Status</span>
        </div>
        <Toggle label="Currently Deployed" enabled={deployed} onChange={setDeployed} />
        {deployed && (
          <p className="text-xs text-apple-red/80 mt-1">
            Location data is hidden for operational security.
          </p>
        )}
      </div>

      {/* Security clearance toggles */}
      <div className="glass rounded-2xl p-5">
        <div className="flex items-center gap-2 mb-1">
          {showName || showRank || showUnit || showBranch ? (
            <Eye size={15} className="text-apple-blue" />
          ) : (
            <EyeOff size={15} className="text-white/30" />
          )}
          <span className="font-semibold text-sm">Security Clearance</span>
        </div>
        <p className="text-xs text-white/25 mb-2">
          Control what citizens can see on your profile
        </p>
        <div className="divide-y divide-white/[0.04]">
          <Toggle label="Show name" enabled={showName} onChange={setShowName} />
          <Toggle label="Show rank" enabled={showRank} onChange={setShowRank} />
          <Toggle label="Show unit information" enabled={showUnit} onChange={setShowUnit} />
          <Toggle label="Show service branch" enabled={showBranch} onChange={setShowBranch} />
        </div>
      </div>
    </div>
  );
}
