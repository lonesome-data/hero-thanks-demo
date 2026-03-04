import { useNavigate } from 'react-router-dom';
import { ArrowLeft, AlertTriangle } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { heroes, partners } from '../data/mockData';

export default function RedeemGift() {
  const navigate = useNavigate();
  const hero = heroes[0];
  const partner = partners[0];

  return (
    <div className="animate-fade-up max-w-lg mx-auto px-4 py-8">
      <button
        onClick={() => navigate('/hero')}
        className="flex items-center gap-1 text-white/40 hover:text-white mb-8 text-sm transition"
      >
        <ArrowLeft size={16} />
        Back to Dashboard
      </button>

      <div className="glass-strong rounded-3xl p-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-apple-blue/5 to-apple-indigo/5 pointer-events-none" />
        <div className="relative">
          {/* Partner */}
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold text-lg mx-auto mb-3"
            style={{ backgroundColor: partner.color }}
          >
            {partner.initials}
          </div>
          <h2 className="text-xl font-bold mb-1">{partner.name}</h2>

          {/* Amount */}
          <div className="text-6xl font-bold text-gradient my-6 tracking-tight">
            ${hero.giftBalance.toFixed(0)}
          </div>

          {/* QR Code */}
          <div className="inline-block bg-white p-5 rounded-3xl relative">
            <QRCodeSVG
              value={`herothanks://redeem/t1`}
              size={200}
              bgColor="#ffffff"
              fgColor="#000000"
              level="H"
            />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="bg-black text-white font-bold text-xs px-2.5 py-1 rounded-lg">
                2025
              </div>
            </div>
          </div>

          <p className="text-sm text-white/35 mt-5">
            Show this QR code to the cashier to redeem your gift card.
          </p>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="glass rounded-2xl p-4 mt-4 flex items-start gap-3 border-apple-red/10">
        <AlertTriangle size={16} className="text-apple-orange shrink-0 mt-0.5" />
        <p className="text-sm text-apple-orange/80 font-medium">
          Additional military discounts are not applicable when using this card.
        </p>
      </div>
    </div>
  );
}
