import { Routes, Route, useLocation } from 'react-router-dom';
import RoleSwitcher from './components/RoleSwitcher';
import LandingPage from './views/LandingPage';
import CitizenHome from './views/CitizenHome';
import GiftFlow from './views/GiftFlow';
import GiftConfirmation from './views/GiftConfirmation';
import HeroHome from './views/HeroHome';
import HeroProfile from './views/HeroProfile';
import RedeemGift from './views/RedeemGift';
import PartnerDashboard from './views/PartnerDashboard';

export default function App() {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  return (
    <div className="min-h-screen bg-mesh text-white/90">
      {!isLanding && <RoleSwitcher />}
      <main>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/citizen" element={<CitizenHome />} />
          <Route path="/gift" element={<GiftFlow />} />
          <Route path="/gift-confirmation/:username" element={<GiftConfirmation />} />
          <Route path="/hero" element={<HeroHome />} />
          <Route path="/hero/profile" element={<HeroProfile />} />
          <Route path="/hero/redeem" element={<RedeemGift />} />
          <Route path="/partner" element={<PartnerDashboard />} />
        </Routes>
      </main>
    </div>
  );
}
