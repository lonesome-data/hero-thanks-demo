# Hero Thanks

Gift cards for those who serve.

Hero Thanks connects grateful citizens with verified service members through gift cards at partner businesses. This is a clickable demo covering all three user flows — no backend required.

## Demo Flows

**Citizen** — Choose a gift amount and partner store. The system fairly matches you with a verified service member.

**Hero** — Receive gift notifications, manage privacy settings, and redeem gift cards via QR code at partner locations.

**Partner** — View gift card inventory, transaction history, and the transparent 90/10 revenue split.

## How Matching Works

Citizens don't pick individual heroes. Instead, the system uses weighted random matching — heroes with fewer gifts are prioritized — ensuring equitable distribution with zero selection bias.

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | React + Vite |
| Styling | Tailwind CSS (glassmorphism, dark theme) |
| Icons | Lucide React |
| QR Codes | qrcode.react |
| Routing | react-router-dom |
| Fonts | Inter (Google Fonts) |
| State | React useState (mocked, no backend) |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Share Externally

```bash
# ngrok (recommended — requires free account)
ngrok http 5173

# or Cloudflare Tunnel (no account needed)
cloudflared tunnel --url http://localhost:5173
```

## Screens

| Screen | Route | Description |
|--------|-------|-------------|
| Landing | `/` | Marketing page with glassmorphism design |
| Citizen Home | `/citizen` | Matching explainer, trust signals, stats |
| Gift Flow | `/gift` | 3-step wizard: amount, partner, match + confirm |
| Confirmation | `/gift-confirmation/:username` | Animated success state |
| Hero Home | `/hero` | Balance card, notification feed |
| Hero Profile | `/hero/profile` | Privacy toggles with live preview |
| Redeem Gift | `/hero/redeem` | QR code for redemption |
| Partner Dashboard | `/partner` | Revenue stats, donut chart, transactions |

## Revenue Split

Every gift card dollar is transparently split:
- **90%** — Partner business
- **10%** — Hero Thanks nonprofit

## Design

Dark glassmorphism theme inspired by Apple's design language. Frosted glass panels, mesh gradient backgrounds, and the Apple system color palette (blue, green, indigo, gold accents).

## Next Steps

- ID.me OAuth integration (replace mock verification)
- Stripe Checkout (replace simulated payments)
- Backend API + database (persistent state)
- Firebase Cloud Messaging (real push notifications)
- QR redemption backend (gift status updates)
- 501(c)(3) nonprofit entity filing
