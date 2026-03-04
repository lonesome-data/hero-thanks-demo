import { useParams, useNavigate } from 'react-router-dom';
import { CheckCircle, Bell, ArrowRight } from 'lucide-react';

export default function GiftConfirmation() {
  const { username } = useParams();
  const navigate = useNavigate();

  return (
    <div className="animate-fade-up max-w-lg mx-auto px-4 py-16 text-center">
      <div className="animate-checkmark mb-8">
        <div className="w-20 h-20 rounded-full bg-apple-green/10 flex items-center justify-center mx-auto">
          <CheckCircle size={48} className="text-apple-green" strokeWidth={1.5} />
        </div>
      </div>

      <h1 className="text-3xl font-bold mb-3 tracking-tight">Thanks Sent!</h1>
      <p className="text-white/40 mb-10">
        Your thanks has been sent to{' '}
        <span className="font-semibold text-white/80">@{username}</span>
      </p>

      {/* Push notification preview */}
      <div className="glass rounded-2xl p-4 text-left max-w-sm mx-auto mb-10">
        <div className="flex items-start gap-3">
          <div className="bg-apple-blue/20 rounded-xl p-2.5 shrink-0">
            <Bell size={16} className="text-apple-blue" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="font-bold text-sm">HERO THANKS</span>
              <span className="text-xs text-white/25">2m ago</span>
            </div>
            <p className="text-sm text-white/50 leading-relaxed">
              Would you like to set up a recurring monthly gift for your HERO?
            </p>
          </div>
        </div>
      </div>

      <button
        onClick={() => navigate('/citizen')}
        className="btn-primary inline-flex items-center gap-2"
      >
        Send Another
        <ArrowRight size={16} />
      </button>
    </div>
  );
}
