import { Gift, DollarSign, TrendingUp, CheckCircle, Clock } from 'lucide-react';
import { transactions, partners } from '../data/mockData';

const stats = {
  totalRedeemed: 142,
  totalDistributed: 7100,
  partnerRevenue: 6390,
};

export default function PartnerDashboard() {
  const partner = partners[0];

  const partnerPct = 90;
  const nonprofitPct = 10;

  return (
    <div className="animate-fade-up max-w-3xl mx-auto px-4 py-8">
      {/* Partner header */}
      <div className="flex items-center gap-4 mb-8">
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-bold text-lg"
          style={{ backgroundColor: partner.color }}
        >
          {partner.initials}
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{partner.name}</h1>
          <span className="inline-flex items-center gap-1 bg-apple-green/10 text-apple-green px-2.5 py-0.5 rounded-full text-xs font-medium mt-1">
            <CheckCircle size={12} />
            Active Partner
          </span>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[
          { icon: Gift, value: stats.totalRedeemed, label: 'Gifts Redeemed', color: 'text-apple-blue' },
          { icon: DollarSign, value: `$${stats.totalDistributed.toLocaleString()}`, label: 'Total Distributed', color: 'text-apple-green' },
          { icon: TrendingUp, value: `$${stats.partnerRevenue.toLocaleString()}`, label: 'Partner Revenue', color: 'text-apple-purple' },
        ].map((s, i) => (
          <div key={i} className="glass rounded-2xl p-5 text-center">
            <s.icon size={20} className={`${s.color} mx-auto mb-2`} />
            <div className="text-2xl font-bold tracking-tight">{s.value}</div>
            <div className="text-xs text-white/30 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Donut chart */}
      <div className="glass rounded-2xl p-6 mb-6">
        <h2 className="text-lg font-semibold mb-5">Revenue Split</h2>
        <div className="flex items-center gap-10 justify-center">
          <div className="relative w-32 h-32">
            <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
              <circle
                cx="18" cy="18" r="15.9"
                fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="3"
              />
              <circle
                cx="18" cy="18" r="15.9"
                fill="none" stroke="#007AFF" strokeWidth="3"
                strokeDasharray={`${partnerPct} ${100 - partnerPct}`}
                strokeDashoffset="0"
                strokeLinecap="round"
              />
              <circle
                cx="18" cy="18" r="15.9"
                fill="none" stroke="#F5A623" strokeWidth="3"
                strokeDasharray={`${nonprofitPct} ${100 - nonprofitPct}`}
                strokeDashoffset={`-${partnerPct}`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xl font-bold tracking-tight">90/10</span>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-apple-blue" />
              <span className="text-sm text-white/50">Partner (90%)</span>
              <span className="text-sm font-bold ml-auto">${stats.partnerRevenue.toLocaleString()}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-ht-gold" />
              <span className="text-sm text-white/50">Nonprofit (10%)</span>
              <span className="text-sm font-bold ml-auto">
                ${(stats.totalDistributed - stats.partnerRevenue).toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Transaction table */}
      <div className="glass rounded-2xl overflow-hidden">
        <h2 className="text-lg font-semibold p-6 pb-4">Recent Transactions</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-t border-white/[0.04] text-white/30 text-xs uppercase tracking-wider">
                <th className="text-left px-6 py-3 font-medium">Date</th>
                <th className="text-left px-6 py-3 font-medium">Hero</th>
                <th className="text-right px-6 py-3 font-medium">Amount</th>
                <th className="text-right px-6 py-3 font-medium">Partner</th>
                <th className="text-right px-6 py-3 font-medium">Nonprofit</th>
                <th className="text-center px-6 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t) => (
                <tr key={t.id} className="border-t border-white/[0.04] hover:bg-white/[0.03] transition">
                  <td className="px-6 py-4 text-white/50">
                    {new Date(t.sentAt).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </td>
                  <td className="px-6 py-4 font-medium">
                    @{t.heroUsername.slice(0, 4)}****
                  </td>
                  <td className="px-6 py-4 text-right font-semibold">${t.amount}</td>
                  <td className="px-6 py-4 text-right text-white/50">${t.partnerShare.toFixed(2)}</td>
                  <td className="px-6 py-4 text-right text-white/50">${t.nonprofitShare.toFixed(2)}</td>
                  <td className="px-6 py-4 text-center">
                    {t.status === 'redeemed' ? (
                      <span className="inline-flex items-center gap-1 bg-apple-green/10 text-apple-green px-2.5 py-0.5 rounded-full text-xs font-medium">
                        <CheckCircle size={10} />
                        Redeemed
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 bg-apple-orange/10 text-apple-orange px-2.5 py-0.5 rounded-full text-xs font-medium">
                        <Clock size={10} />
                        Pending
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
