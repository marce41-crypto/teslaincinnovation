import { Vehicle, Product, InvestmentPlan } from './types';

export const VEHICLES: Vehicle[] = [
  {
    id: 'model-s-plaid',
    name: 'Model S Plaid',
    image: 'https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Model-S-Main-Hero-Desktop-v2.jpg',
    specs: { range: '396 mi', speed: '1.99s 0-60', topSpeed: '200 mph' }
  },
  {
    id: 'roadster',
    name: 'Roadster',
    image: 'https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Roadster-Hero-Desktop.jpg',
    specs: { range: '620+ mi', speed: '1.99s 0-60', topSpeed: '250+ mph' }
  },
  {
    id: 'model-s',
    name: 'Model S',
    image: 'https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Model-S-Main-Hero-Desktop-v2.jpg',
    specs: { range: '405 mi', speed: '3.1s 0-60', topSpeed: '200 mph' }
  },
  {
    id: 'model-3',
    name: 'Model 3',
    image: 'https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Model-3-Desktop-US.png',
    specs: { range: '272-341 mi', speed: '2.9s 0-60', topSpeed: '163 mph' }
  },
  {
    id: 'model-x',
    name: 'Model X',
    image: 'https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Model-X-Main-Hero-Desktop-v2.jpg',
    specs: { range: '335 mi', speed: '2.5s 0-60', topSpeed: '149 mph' }
  },
  {
    id: 'model-y',
    name: 'Model Y',
    image: 'https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Model-Y-Desktop-US.png',
    specs: { range: '320 mi', speed: '3.5s 0-60', topSpeed: '155 mph' }
  },
  {
    id: 'cybertruck',
    name: 'Cybertruck',
    image: 'https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Homepage-Cybertruck-Desktop.jpg',
    specs: { range: '340 mi', speed: '2.6s 0-60', topSpeed: '112 mph' }
  },
  {
    id: 'next-gen',
    name: 'Next-Gen CyberVan',
    image: 'https://images.unsplash.com/photo-1691438908851-bc010839e55a?auto=format&fit=crop&q=80&w=1200',
    specs: { range: '500+ mi', speed: '4.2s 0-60', topSpeed: '130 mph' }
  }
];

export const PRODUCTS: Product[] = [
  { id: '1', name: 'Wall Connector', price: 475, category: 'Charging', image: 'https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Wall-Connector-Mobile-US.png' },
  { id: '2', name: 'Cybervessel', price: 150, category: 'Lifestyle', image: 'https://images.unsplash.com/photo-1614292108151-2e630f40d897?auto=format&fit=crop&q=80&w=800' },
  { id: '3', name: 'Tesla Tequila', price: 250, category: 'Lifestyle', image: 'https://images.unsplash.com/photo-1516997121675-4c2d1684aa3e?auto=format&fit=crop&q=80&w=800' },
  { id: '4', name: 'Cyberwhistle', price: 50, category: 'Lifestyle', image: 'https://images.unsplash.com/photo-1621570074981-ee6a9a444515?auto=format&fit=crop&q=80&w=800' },
  { id: '5', name: 'Mobile Connector', price: 230, category: 'Charging', image: 'https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Single-Tesla-Universal-Wall-Connector-Desktop.jpg' },
  { id: '6', name: 'Megapack Module', price: 1200000, category: 'Energy', image: 'https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Tesla-Megapack-Hero-Desktop.jpg' },
  { id: '7', name: 'CyberSecurity Node v2', price: 2500, category: 'Software', image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800' },
  { id: '8', name: 'FSD Lifetime License', price: 12000, category: 'Software', image: 'https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?auto=format&fit=crop&q=80&w=800' },
  { id: '9', name: 'SpaceX Starlink Pro', price: 599, category: 'Software', image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=800' },
  { id: '10', name: 'Powerwall 3-Pack', price: 32000, category: 'Energy', image: 'https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Tesla-Powerwall-Hero-Desktop.jpg' },
  { id: '11', name: 'Solar Roof V2', price: 45000, category: 'Energy', image: 'https://digitalassets.tesla.com/tesla-contents/image/upload/f_auto,q_auto/Tesla-Roof-Hero-Desktop.jpg' },
  { id: '12', name: 'Cyber-Case', price: 120, category: 'Lifestyle', image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=800' },
  { id: '13', name: 'Sentry-Hub Pro', price: 350, category: 'Software', image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc48?auto=format&fit=crop&q=80&w=800' },
];

export const INVESTMENT_PLANS: InvestmentPlan[] = [
  { id: 'p1', name: 'Neural Link Beta', minimum: 1000, maximum: 5000, durationDays: 30, dailyRoi: 1.5, category: 'Technology' },
  { id: 'p2', name: 'Mars Colony Bond', minimum: 5000, maximum: 20000, durationDays: 90, dailyRoi: 2.2, category: 'Aerospace' },
  { id: 'p3', name: 'CyberTruck Fleet', minimum: 20000, maximum: 100000, durationDays: 180, dailyRoi: 3.5, category: 'Automotive' },
  { id: 'p4', name: 'Giga Factory Yield', minimum: 500, maximum: 2500, durationDays: 15, dailyRoi: 1.2, category: 'Infrastructure' },
  { id: 'p5', name: 'Starlink Global', minimum: 10000, maximum: 50000, durationDays: 120, dailyRoi: 2.8, category: 'Satellite' },
  { id: 'p6', name: 'Optimus Robot AI', minimum: 3000, maximum: 15000, durationDays: 60, dailyRoi: 1.8, category: 'Robotics' },
  { id: 'p7', name: 'VPP Energy Arbitrage', minimum: 2500, maximum: 10000, durationDays: 45, dailyRoi: 2.0, category: 'Energy' },
  { id: 'p8', name: 'Solar Roof Residential', minimum: 1500, maximum: 7500, durationDays: 30, dailyRoi: 1.6, category: 'Energy' },
  { id: 'p9', name: 'AI Supercomputer Dojo', minimum: 50000, maximum: 250000, durationDays: 365, dailyRoi: 4.5, category: 'Computing' },
  { id: 'p10', name: 'Hyperloop Transit', minimum: 12000, maximum: 60000, durationDays: 90, dailyRoi: 2.5, category: 'Transportation' },
  { id: 'p11', name: 'Battery Recycling', minimum: 2000, maximum: 10000, durationDays: 60, dailyRoi: 1.9, category: 'Sustainability' },
  { id: 'p12', name: 'Cyber Security Node', minimum: 1000, maximum: 4000, durationDays: 30, dailyRoi: 1.4, category: 'Software' },
  { id: 'p13', name: 'Autonomous Taxi Pool', minimum: 15000, maximum: 75000, durationDays: 150, dailyRoi: 3.2, category: 'Fleet' },
  { id: 'p14', name: 'Boring Tunnelling Bond', minimum: 8000, maximum: 40000, durationDays: 180, dailyRoi: 2.4, category: 'Infrastructure' },
  { id: 'p15', name: 'X-AI LLM Training', minimum: 25000, maximum: 150000, durationDays: 200, dailyRoi: 3.8, category: 'Artificial Intelligence' },
  { id: 'i1', name: 'Starship Logistic', minimum: 250000, maximum: 1000000, durationDays: 365, dailyRoi: 5.2, category: 'Tesla Institutional' },
  { id: 'i2', name: 'Mars Colony Fund', minimum: 500000, maximum: 5000000, durationDays: 730, dailyRoi: 5.8, category: 'Tesla Institutional' },
  { id: 'i3', name: 'Neuralink Neuro', minimum: 1000000, maximum: 10000000, durationDays: 1095, dailyRoi: 6.5, category: 'Tesla Institutional' },
  { id: 'f1', name: 'Optimus Labor', minimum: 300, maximum: 3000, durationDays: 15, dailyRoi: 1.2, category: 'Starter' },
  { id: 'f2', name: 'AI Supercomputer', minimum: 750000, maximum: 15000000, durationDays: 1095, dailyRoi: 7.2, category: 'Tesla Institutional' },
  { id: 'f3', name: 'Tesla Master Plan', minimum: 5000000, maximum: 100000000, durationDays: 1825, dailyRoi: 8.5, category: 'Tesla Institutional' },
];

export const ETH_WALLET_ADDRESS = '0xb3044aee5184B429A88E75C466184E7B3540De24';
export const GIVEAWAY_SERIAL_NUMBER = '210443';
export const CONTACT_EMAIL = 'elon@teslaincinnovation.space';
export const ADMIN_MAIL = 'admin@teslaincinnovation.space';
export const NOWPAY_API_KEY = 'JCGF9P6-83A46GS-J8Q03H7-EADPSWD';
export const NOWPAY_IID = '6301994422';

export const RECOMMENDED_WALLETS = [
  'GEM WALLET',
  'BSC wallet (iPhone)',
  'crypto.com Onchain',
  'Exodus wallet',
  'Blockchain wallet',
  'Trust wallet',
  'imToken',
  'SafePal'
];

export const BRANDED_PRIMARY_COLOR = "#E22126"; // Tesla Red
export const BRANDED_SECONDARY_COLOR = "#000000"; // Tesla Black
export const NOWPAY_BLUE = "#000000"; // Pay Strategic Black

export const WHATSAPP_NUMBER = "2138294111";
export const TELEGRAM_CHANNEL = "@Teslainc_management";
export const CFO_TELEGRAM = "@cfoteslainc";
export const SUPPORT_PHONE = "2138294111";

// Financial Constants
export const DEPOSIT_PLANS = [
  { id: 'starter', name: 'Starter Innovation', amount: 500, bonus: 50 },
  { id: 'pro', name: 'Pro Strategist', amount: 2500, bonus: 300 },
  { id: 'enterprise', name: 'Tesla Whale', amount: 10000, bonus: 1500 },
];

// Analytics & Tracking
export const GOOGLE_ANALYTICS_ID = "";
