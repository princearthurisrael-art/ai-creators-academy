export type AbaDistrict = 'work' | 'stadium' | 'government' | 'rest' | 'leaderboard';

export interface AbaJob {
  id: string;
  title: string;
  district: 'Ariaria Market' | 'Osisioma Industrial';
  payPerShift: number;
  energyCost: number;
  repGain: number;
  minRep: number;
  minCash: number;
  requiresPermit: boolean;
  summary: string;
}

export interface CityUpgrade {
  id: string;
  name: string;
  cost: number;
  payBonus: number;
  repBonus: number;
  summary: string;
}

export interface GovAction {
  id: string;
  title: string;
  official: string;
  cost: number;
  rewardCash: number;
  repGain: number;
  energyCost: number;
  minRep: number;
  requiresPermit: boolean;
  grantsPermit?: boolean;
  oneTime?: boolean;
  cooldownDays?: number;
  description: string;
}

export interface CityEvent {
  title: string;
  note: string;
  workMultiplier: number;
  footballBonus: number;
}

export interface AbaGameSave {
  playerName: string;
  cash: number;
  energy: number;
  reputation: number;
  day: number;
  jobId: string;
  goalsScored: number;
  matchesWon: number;
  hasPermit: boolean;
  ownedUpgrades: string[];
  completedGovIds: string[];
  lastGovClaimDay: Record<string, number>;
  recentLog: string[];
  bestMatchGoals: number;
}

export const INITIAL_GAME_SAVE: AbaGameSave = {
  playerName: 'Enyimba Player',
  cash: 15000,
  energy: 100,
  reputation: 5,
  day: 1,
  jobId: 'ariaria-apprentice',
  goalsScored: 0,
  matchesWon: 0,
  hasPermit: false,
  ownedUpgrades: [],
  completedGovIds: [],
  lastGovClaimDay: {},
  recentLog: ['Welcome to Aba! Work at Ariaria, score at Enyimba Stadium, or visit Government Office.'],
  bestMatchGoals: 0,
};

export const ABA_JOBS: AbaJob[] = [
  {
    id: 'ariaria-apprentice',
    title: 'Ariaria Market Apprentice',
    district: 'Ariaria Market',
    payPerShift: 6500,
    energyCost: 22,
    repGain: 2,
    minRep: 0,
    minCash: 0,
    requiresPermit: false,
    summary: 'Help stall traders arrange leather goods, textiles, and wholesale orders.',
  },
  {
    id: 'shoe-craftsman',
    title: 'Made-in-Aba Shoe Craftsman',
    district: 'Ariaria Market',
    payPerShift: 12000,
    energyCost: 26,
    repGain: 4,
    minRep: 12,
    minCash: 25000,
    requiresPermit: false,
    summary: 'Craft durable leather shoes and belts sought by buyers across Nigeria.',
  },
  {
    id: 'osisioma-tech',
    title: 'Osisioma Factory Technician',
    district: 'Osisioma Industrial',
    payPerShift: 19000,
    energyCost: 28,
    repGain: 5,
    minRep: 28,
    minCash: 60000,
    requiresPermit: false,
    summary: 'Operate modern packaging and textile machines inside the Osisioma zone.',
  },
  {
    id: 'export-manager',
    title: 'Leather Export Supervisor',
    district: 'Ariaria Market',
    payPerShift: 32000,
    energyCost: 30,
    repGain: 8,
    minRep: 50,
    minCash: 150000,
    requiresPermit: true,
    summary: 'Manage wholesale shipping orders to Lagos, Abuja, and West Africa.',
  },
  {
    id: 'plant-director',
    title: 'Osisioma Plant Director',
    district: 'Osisioma Industrial',
    payPerShift: 52000,
    energyCost: 32,
    repGain: 12,
    minRep: 95,
    minCash: 400000,
    requiresPermit: true,
    summary: 'Lead manufacturing, supply partnerships, and local youth apprenticeships.',
  },
];

export const CITY_UPGRADES: CityUpgrade[] = [
  {
    id: 'toolkit',
    name: 'Craftsman Leather Toolkit',
    cost: 22000,
    payBonus: 3500,
    repBonus: 4,
    summary: '+₦3,500 per work shift & +4 Reputation.',
  },
  {
    id: 'keke',
    name: 'Commercial Keke Delivery',
    cost: 75000,
    payBonus: 8500,
    repBonus: 8,
    summary: '+₦8,500 per work shift & +8 Reputation.',
  },
  {
    id: 'stall',
    name: 'Corner Stall at Ariaria',
    cost: 180000,
    payBonus: 18000,
    repBonus: 15,
    summary: '+₦18,000 per work shift & +15 Reputation.',
  },
  {
    id: 'solar-shop',
    name: 'Solar-Powered Workshop',
    cost: 360000,
    payBonus: 30000,
    repBonus: 25,
    summary: '+₦30,000 per work shift & +25 Reputation.',
  },
];

export const GOV_ACTIONS: GovAction[] = [
  {
    id: 'business-permit',
    title: 'Register Aba Business Permit',
    official: 'Trade & Commerce Desk',
    cost: 35000,
    rewardCash: 0,
    repGain: 20,
    energyCost: 12,
    minRep: 10,
    requiresPermit: false,
    grantsPermit: true,
    oneTime: true,
    description:
      'Officially license your trade with the Aba South office. Unlocks Export Supervisor, Plant Director, and Government SME Grants.',
  },
  {
    id: 'civic-meeting',
    title: 'Meet the Mayor — Town Hall Briefing',
    official: 'Mayor’s Liaison Office',
    cost: 0,
    rewardCash: 8000,
    repGain: 10,
    energyCost: 15,
    minRep: 0,
    requiresPermit: false,
    cooldownDays: 2,
    description:
      'Share ideas for cleaner drainage, market roads, and youth jobs. Receive a civic stipend and reputation boost.',
  },
  {
    id: 'street-solar',
    title: 'Sponsor Market Solar Streetlight',
    official: 'Public Works Commissioner',
    cost: 55000,
    rewardCash: 0,
    repGain: 32,
    energyCost: 10,
    minRep: 20,
    requiresPermit: false,
    cooldownDays: 3,
    description:
      'Fund a bright evening light along Ariaria lanes. Earns major city trust and fast-tracks promotions.',
  },
  {
    id: 'sme-grant',
    title: 'Apply for Enyimba Youth SME Grant',
    official: 'Abia Enterprise Board',
    cost: 0,
    rewardCash: 95000,
    repGain: 18,
    energyCost: 20,
    minRep: 45,
    requiresPermit: true,
    cooldownDays: 4,
    description:
      'Licensed businesses with strong civic reputation can win a city expansion grant every 4 days.',
  },
];

export const CITY_EVENTS: CityEvent[] = [
  {
    title: 'Ariaria Market Boom Day',
    note: 'Out-of-state buyers filled the lanes — work shifts pay 25% extra today!',
    workMultiplier: 1.25,
    footballBonus: 0,
  },
  {
    title: 'Enyimba Derby Fever',
    note: 'Packed floodlights at the stadium — penalty goals pay +₦4,000 bonus today!',
    workMultiplier: 1.0,
    footballBonus: 4000,
  },
  {
    title: 'Steady Aba Morning',
    note: 'Clear roads along Faulks & Hospital Road — smooth hustle all day.',
    workMultiplier: 1.0,
    footballBonus: 0,
  },
  {
    title: 'SME Buyer Fair',
    note: 'Trade delegates arrived from Port Harcourt — shifts pay 15% extra today!',
    workMultiplier: 1.15,
    footballBonus: 2000,
  },
];

export function formatNaira(amount: number): string {
  return `₦${Math.round(amount).toLocaleString('en-NG')}`;
}

export function getEventForDay(day: number): CityEvent {
  return CITY_EVENTS[(day - 1) % CITY_EVENTS.length];
}

export function getJobById(jobId: string): AbaJob {
  return ABA_JOBS.find((j) => j.id === jobId) || ABA_JOBS[0];
}

export function getUpgradePayBonus(ownedIds: string[]): number {
  return CITY_UPGRADES.filter((u) => ownedIds.includes(u.id)).reduce(
    (sum, u) => sum + u.payBonus,
    0
  );
}

// Gentle synthesized Web Audio tones (no external MP3 files required)
export function playGameTone(
  type: 'cash' | 'goal' | 'save' | 'promote' | 'rest',
  muted: boolean
): void {
  if (muted || typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const beep = (freq: number, start: number, dur: number, gainVal = 0.06, wave: OscillatorType = 'sine') => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, now + start);
      gain.gain.setValueAtTime(gainVal, now + start);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + start);
      osc.stop(now + start + dur + 0.02);
    };

    if (type === 'cash') {
      beep(587.33, 0, 0.11);
      beep(880, 0.08, 0.18);
    } else if (type === 'goal') {
      beep(523.25, 0, 0.12, 0.08, 'triangle');
      beep(659.25, 0.09, 0.12, 0.08, 'triangle');
      beep(783.99, 0.18, 0.25, 0.09, 'triangle');
    } else if (type === 'save') {
      beep(240, 0, 0.14, 0.06, 'sawtooth');
      beep(170, 0.1, 0.2, 0.05, 'triangle');
    } else if (type === 'promote') {
      beep(440, 0, 0.1, 0.07);
      beep(554.37, 0.09, 0.1, 0.07);
      beep(659.25, 0.18, 0.1, 0.07);
      beep(880, 0.27, 0.3, 0.09);
    } else if (type === 'rest') {
      beep(392, 0, 0.18, 0.05);
      beep(329.63, 0.14, 0.26, 0.04);
    }

    setTimeout(() => {
      void ctx.close();
    }, 800);
  } catch {
    // Ignore audio context errors on restricted devices
  }
}
