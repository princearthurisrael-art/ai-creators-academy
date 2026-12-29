import { useEffect, useState } from 'react';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  ArrowLeft,
  Award,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  Coffee,
  Copy,
  Landmark,
  Lock,
  Map as MapIcon,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  Trophy,
  Upload,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import abaCityBannerImg from '../assets/images/aba_city_hero_banner_1798560891987.jpg';
import { PAYMENT_INFO } from '../data/academyData';
import {
  ABA_JOBS,
  AbaDistrict,
  AbaGameSave,
  CITY_UPGRADES,
  GOV_ACTIONS,
  INITIAL_GAME_SAVE,
  formatNaira,
  getEventForDay,
  getJobById,
  getUpgradePayBonus,
  playGameTone,
} from '../data/abaGameData';
import { useAuth } from '../context/AuthContext';
import { BLUEPRINT_LIMITS, db, isQuotaError } from '../firebase';
import { AbaCityMapCanvas } from './AbaCityMapCanvas';
import { FootballMiniGame } from './FootballMiniGame';
import { SafeImage } from './SafeImage';

const STORAGE_GAME_KEY = 'aca_aba_city_save_v1';

interface LeaderboardRow {
  uid: string;
  playerName: string;
  careerTitle: string;
  cash: number;
  reputation: number;
  goalsScored: number;
  day: number;
}

interface AbaCityGameProps {
  hasAccess: boolean;
  hasPendingPayment: boolean;
  onBackToAcademy: () => void;
  onOpenSignIn: () => void;
  onOpenPayment: () => void;
}

function loadSavedGame(): AbaGameSave {
  try {
    const raw = localStorage.getItem(STORAGE_GAME_KEY);
    if (!raw) return INITIAL_GAME_SAVE;
    const parsed = JSON.parse(raw) as Partial<AbaGameSave>;
    return {
      ...INITIAL_GAME_SAVE,
      ...parsed,
      ownedUpgrades: Array.isArray(parsed.ownedUpgrades) ? parsed.ownedUpgrades : [],
      completedGovIds: Array.isArray(parsed.completedGovIds) ? parsed.completedGovIds : [],
      lastGovClaimDay:
        parsed.lastGovClaimDay && typeof parsed.lastGovClaimDay === 'object'
          ? parsed.lastGovClaimDay
          : {},
      recentLog: Array.isArray(parsed.recentLog) ? parsed.recentLog.slice(0, 6) : INITIAL_GAME_SAVE.recentLog,
    };
  } catch {
    return INITIAL_GAME_SAVE;
  }
}

export function AbaCityGame({
  hasAccess,
  hasPendingPayment,
  onBackToAcademy,
  onOpenSignIn,
  onOpenPayment,
}: AbaCityGameProps) {
  const { user, profile } = useAuth();
  const [save, setSave] = useState<AbaGameSave>(loadSavedGame);
  const [screen, setScreen] = useState<'title' | 'play'>('title');
  const [district, setDistrict] = useState<AbaDistrict | 'map'>('map');
  const [soundMuted, setSoundMuted] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [nameInput, setNameInput] = useState(save.playerName);
  const [copiedAcct, setCopiedAcct] = useState(false);

  // Leaderboard state
  const [boardRows, setBoardRows] = useState<LeaderboardRow[]>([]);
  const [boardLoading, setBoardLoading] = useState(false);
  const [boardError, setBoardError] = useState<string | null>(null);
  const [syncingScore, setSyncingScore] = useState(false);
  const [syncStatus, setSyncStatus] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_GAME_KEY, JSON.stringify(save));
    } catch {
      // Ignore storage errors
    }
  }, [save]);

  useEffect(() => {
    if (user && save.playerName === INITIAL_GAME_SAVE.playerName) {
      const preferred = (profile?.displayName || user.displayName || '').trim().slice(0, BLUEPRINT_LIMITS.PLAYER_NAME_MAX);
      if (preferred.length >= BLUEPRINT_LIMITS.PLAYER_NAME_MIN) {
        setNameInput(preferred);
        setSave((prev) => ({ ...prev, playerName: preferred }));
      }
    }
  }, [user, profile?.displayName, save.playerName]);

  const showNotice = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const addLog = (entry: string, prevLog: string[]) => [entry, ...prevLog].slice(0, 6);

  const currentJob = getJobById(save.jobId);
  const todayEvent = getEventForDay(save.day);
  const upgradePayBonus = getUpgradePayBonus(save.ownedUpgrades);
  const proWorkMultiplier = hasAccess ? 1.25 : 1.0;
  const proGoalBonus = hasAccess ? 5000 : 0;
  const effectiveShiftPay = Math.round(
    (currentJob.payPerShift + upgradePayBonus) * todayEvent.workMultiplier * proWorkMultiplier
  );

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText(PAYMENT_INFO.accountNumber);
    } catch {
      // Ignore clipboard failures
    }
    setCopiedAcct(true);
    setTimeout(() => setCopiedAcct(false), 1800);
  };

  const fetchLeaderboard = async () => {
    setBoardLoading(true);
    setBoardError(null);
    try {
      const q = query(
        collection(db, 'abaLeaderboard'),
        where('isPublic', '==', true),
        limit(50)
      );
      const snap = await getDocs(q);
      const rows: LeaderboardRow[] = snap.docs
        .map((d) => {
          const data = d.data();
          return {
            uid: String(data.uid || d.id),
            playerName: String(data.playerName || 'Player'),
            careerTitle: String(data.careerTitle || 'Apprentice'),
            cash: Number(data.cash || 0),
            reputation: Number(data.reputation || 0),
            goalsScored: Number(data.goalsScored || 0),
            day: Number(data.day || 1),
          };
        })
        .sort((a, b) => b.cash - a.cash)
        .slice(0, 25);
      setBoardRows(rows);
    } catch (error) {
      if (isQuotaError(error)) {
        setBoardError('Daily leaderboard limit reached. Your score stays safely saved on this device.');
      } else {
        setBoardError('Could not load live rankings right now. Check your connection and retry.');
      }
    } finally {
      setBoardLoading(false);
    }
  };

  useEffect(() => {
    if (screen === 'play' && district === 'leaderboard') {
      void fetchLeaderboard();
    }
  }, [screen, district]);

  const handleSaveName = () => {
    const clean = nameInput
      .trim()
      .slice(0, BLUEPRINT_LIMITS.PLAYER_NAME_MAX);
    if (clean.length < BLUEPRINT_LIMITS.PLAYER_NAME_MIN) {
      showNotice('Enter a nickname with at least 2 letters.');
      return;
    }
    setSave((prev) => ({ ...prev, playerName: clean }));
    showNotice(`Player name updated to ${clean}`);
  };

  const handleWorkShift = () => {
    if (save.energy < currentJob.energyCost) {
      showNotice(`Need ${currentJob.energyCost} energy — visit Rest & City Life to recharge.`);
      setDistrict('rest');
      return;
    }
    setSave((prev) => {
      const nextCash = Math.min(BLUEPRINT_LIMITS.GAME_CASH_MAX, prev.cash + effectiveShiftPay);
      const nextRep = Math.min(BLUEPRINT_LIMITS.GAME_REP_MAX, prev.reputation + currentJob.repGain);
      const logLine = `Worked at ${currentJob.district}: +${formatNaira(effectiveShiftPay)} & +${currentJob.repGain} Rep.`;
      return {
        ...prev,
        cash: nextCash,
        energy: Math.max(0, prev.energy - currentJob.energyCost),
        reputation: nextRep,
        recentLog: addLog(logLine, prev.recentLog),
      };
    });
    playGameTone('cash', soundMuted);
    showNotice(`Shift complete! +${formatNaira(effectiveShiftPay)}`);
  };

  const handleApplyJob = (jobId: string) => {
    const target = getJobById(jobId);
    if (save.jobId === jobId) return;
    if (target.requiresPermit && !save.hasPermit) {
      showNotice('Register your Business Permit at the Government Office first.');
      setDistrict('government');
      return;
    }
    if (save.reputation < target.minRep || save.cash < target.minCash) {
      showNotice(`Requires ${target.minRep} Rep and ${formatNaira(target.minCash)} cash.`);
      return;
    }
    setSave((prev) => ({
      ...prev,
      jobId: target.id,
      reputation: Math.min(BLUEPRINT_LIMITS.GAME_REP_MAX, prev.reputation + 5),
      recentLog: addLog(`Hired as ${target.title}!`, prev.recentLog),
    }));
    playGameTone('promote', soundMuted);
    showNotice(`Promoted to ${target.title}!`);
  };

  const handleBuyUpgrade = (upgradeId: string) => {
    const up = CITY_UPGRADES.find((u) => u.id === upgradeId);
    if (!up || save.ownedUpgrades.includes(upgradeId)) return;
    if (save.cash < up.cost) {
      showNotice(`Need ${formatNaira(up.cost)} to buy ${up.name}.`);
      return;
    }
    setSave((prev) => ({
      ...prev,
      cash: prev.cash - up.cost,
      reputation: Math.min(BLUEPRINT_LIMITS.GAME_REP_MAX, prev.reputation + up.repBonus),
      ownedUpgrades: [...prev.ownedUpgrades, up.id],
      recentLog: addLog(`Purchased ${up.name} (${up.summary})`, prev.recentLog),
    }));
    playGameTone('promote', soundMuted);
    showNotice(`Bought ${up.name}!`);
  };

  const handleGovAction = (actionId: string) => {
    const action = GOV_ACTIONS.find((a) => a.id === actionId);
    if (!action) return;
    if (action.oneTime && save.completedGovIds.includes(actionId)) return;
    const lastDay = save.lastGovClaimDay[actionId];
    if (action.cooldownDays && lastDay !== undefined && save.day - lastDay < action.cooldownDays) {
      const wait = action.cooldownDays - (save.day - lastDay);
      showNotice(`Available again in ${wait} city day${wait === 1 ? '' : 's'}.`);
      return;
    }
    if (action.requiresPermit && !save.hasPermit) {
      showNotice('Register your Aba Business Permit first.');
      return;
    }
    if (save.reputation < action.minRep) {
      showNotice(`Requires ${action.minRep} Reputation.`);
      return;
    }
    if (save.cash < action.cost) {
      showNotice(`Need ${formatNaira(action.cost)} for ${action.title}.`);
      return;
    }
    if (save.energy < action.energyCost) {
      showNotice(`Need ${action.energyCost} energy to visit the Government Office.`);
      setDistrict('rest');
      return;
    }

    setSave((prev) => {
      const nextCash = Math.min(
        BLUEPRINT_LIMITS.GAME_CASH_MAX,
        Math.max(0, prev.cash - action.cost + action.rewardCash)
      );
      const nextRep = Math.min(BLUEPRINT_LIMITS.GAME_REP_MAX, prev.reputation + action.repGain);
      const msg =
        action.rewardCash > 0
          ? `${action.title}: +${formatNaira(action.rewardCash)}, +${action.repGain} Rep`
          : action.grantsPermit
            ? `Business Permit Approved! +${action.repGain} Rep`
            : `${action.title}: +${action.repGain} Rep`;
      return {
        ...prev,
        cash: nextCash,
        energy: Math.max(0, prev.energy - action.energyCost),
        reputation: nextRep,
        hasPermit: prev.hasPermit || Boolean(action.grantsPermit),
        completedGovIds: action.oneTime
          ? [...prev.completedGovIds, action.id]
          : prev.completedGovIds,
        lastGovClaimDay: { ...prev.lastGovClaimDay, [action.id]: prev.day },
        recentLog: addLog(msg, prev.recentLog),
      };
    });
    playGameTone('promote', soundMuted);
    showNotice(action.grantsPermit ? 'Aba Business Permit registered!' : `${action.title} complete!`);
  };

  const handleCompleteFootball = (
    goals: number,
    rewardCash: number,
    repGain: number,
    won: boolean
  ) => {
    setSave((prev) => ({
      ...prev,
      cash: Math.min(BLUEPRINT_LIMITS.GAME_CASH_MAX, prev.cash + rewardCash),
      energy: Math.max(0, prev.energy - 20),
      reputation: Math.min(BLUEPRINT_LIMITS.GAME_REP_MAX, prev.reputation + repGain),
      goalsScored: Math.min(BLUEPRINT_LIMITS.GAME_GOALS_MAX, prev.goalsScored + goals),
      matchesWon: prev.matchesWon + (won ? 1 : 0),
      bestMatchGoals: Math.max(prev.bestMatchGoals, goals),
      recentLog: addLog(
        `Enyimba Stadium: ${goals}/5 goals · +${formatNaira(rewardCash)}`,
        prev.recentLog
      ),
    }));
  };

  const handleMealBoost = () => {
    const cost = 2500;
    if (save.cash < cost) {
      showNotice(`Need ${formatNaira(cost)} for an Oha soup meal.`);
      return;
    }
    setSave((prev) => ({
      ...prev,
      cash: prev.cash - cost,
      energy: Math.min(100, prev.energy + 45),
      recentLog: addLog('Hospital Rd meal: +45% Energy.', prev.recentLog),
    }));
    playGameTone('rest', soundMuted);
    showNotice('Recharged +45% Energy!');
  };

  const handleRestNextDay = () => {
    setSave((prev) => {
      const nextDay = Math.min(BLUEPRINT_LIMITS.GAME_DAY_MAX, prev.day + 1);
      const nextEvent = getEventForDay(nextDay);
      return {
        ...prev,
        day: nextDay,
        energy: 100,
        recentLog: addLog(`Day ${nextDay} · ${nextEvent.title}`, prev.recentLog),
      };
    });
    playGameTone('rest', soundMuted);
    showNotice(`Good morning! Day ${save.day + 1} started — Energy 100%.`);
  };

  const handleSyncToLeaderboard = async () => {
    if (!user) {
      onOpenSignIn();
      return;
    }
    if (!hasAccess) {
      setSyncStatus(
        `Unlock the ${PAYMENT_INFO.formattedAmount} City Pass (OPay ${PAYMENT_INFO.accountNumber}) to post scores on the live leaderboard.`
      );
      return;
    }
    if (!user.emailVerified) {
      setSyncStatus('Please verify your email address first before posting to the live leaderboard.');
      return;
    }

    const cleanName = (nameInput.trim() || save.playerName || 'Enyimba Player')
      .slice(0, BLUEPRINT_LIMITS.PLAYER_NAME_MAX);
    if (cleanName.length < BLUEPRINT_LIMITS.PLAYER_NAME_MIN) {
      setSyncStatus('Player nickname must be at least 2 characters.');
      return;
    }

    const safeCareer = currentJob.title.slice(0, BLUEPRINT_LIMITS.CAREER_TITLE_MAX);
    const safeCash = Math.min(BLUEPRINT_LIMITS.GAME_CASH_MAX, Math.max(0, Math.round(save.cash)));
    const safeRep = Math.min(BLUEPRINT_LIMITS.GAME_REP_MAX, Math.max(0, Math.round(save.reputation)));
    const safeGoals = Math.min(BLUEPRINT_LIMITS.GAME_GOALS_MAX, Math.max(0, Math.round(save.goalsScored)));
    const safeDay = Math.min(BLUEPRINT_LIMITS.GAME_DAY_MAX, Math.max(1, Math.round(save.day)));

    setSyncingScore(true);
    setSyncStatus(null);
    try {
      const ref = doc(db, 'abaLeaderboard', user.uid);
      const existingSnap = await getDoc(ref);
      if (existingSnap.exists()) {
        await updateDoc(ref, {
          playerName: cleanName,
          careerTitle: safeCareer,
          cash: safeCash,
          reputation: safeRep,
          goalsScored: safeGoals,
          day: safeDay,
          isPublic: true,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(ref, {
          uid: user.uid,
          playerName: cleanName,
          careerTitle: safeCareer,
          cash: safeCash,
          reputation: safeRep,
          goalsScored: safeGoals,
          day: safeDay,
          isPublic: true,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      setSave((prev) => ({ ...prev, playerName: cleanName }));
      setSyncStatus('Score saved to the live Aba leaderboard!');
      playGameTone('promote', soundMuted);
      await fetchLeaderboard();
    } catch (error) {
      if (isQuotaError(error)) {
        setSyncStatus('Leaderboard daily write limit reached. Try again tomorrow.');
      } else {
        setSyncStatus('Could not save score right now. Check your connection and email verification.');
      }
    } finally {
      setSyncingScore(false);
    }
  };

  const handleResetGame = () => {
    setSave(INITIAL_GAME_SAVE);
    setNameInput(INITIAL_GAME_SAVE.playerName);
    showNotice('Started a fresh Aba City run.');
  };

  const districtTabs: { id: AbaDistrict | 'map'; label: string; icon: typeof Briefcase }[] = [
    { id: 'map', label: 'City Map', icon: MapIcon },
    { id: 'work', label: 'Work', icon: Briefcase },
    { id: 'stadium', label: 'Stadium', icon: Trophy },
    { id: 'government', label: "Gov't Office", icon: Landmark },
    { id: 'rest', label: 'Rest & Day', icon: Coffee },
    { id: 'leaderboard', label: 'Rankings', icon: Award },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 dark:bg-[#0F1722] transition-colors">
      {/* Slim Game Top Bar */}
      <div className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-[#141D2B]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={onBackToAcademy}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-fuchsia-600 dark:text-slate-200 dark:hover:text-fuchsia-400 transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Academy
          </button>
          <span className="hidden text-xs text-slate-500 sm:inline dark:text-slate-400">
            Free Aba city game · In-game ₦ points only (not real cash)
          </span>
          <button
            type="button"
            onClick={() => setSoundMuted((m) => !m)}
            aria-label={soundMuted ? 'Unmute game sounds' : 'Mute game sounds'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {soundMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        {screen === 'title' ? (
          <div className="space-y-6">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-xl dark:border-slate-700/70">
              <div className="relative aspect-[16/10] sm:aspect-[21/9] w-full">
                <SafeImage
                  src={abaCityBannerImg}
                  alt="Vibrant golden-hour boulevard inspired by Aba, Abia State"
                  dark
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-950/50 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10">
                  <p className="text-xs font-semibold tracking-wide text-amber-300 sm:text-sm">
                    Enyimba City Competition Game
                  </p>
                  <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                    Aba Hustle
                  </h1>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
                    Work at Ariaria Market &amp; Osisioma Industrial Area, play football penalty
                    shootouts at Enyimba Stadium, meet the Government Office for permits &amp;
                    grants, and climb the live Aba leaderboard.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setScreen('play');
                        setDistrict('map');
                      }}
                      className="h-12 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 px-7 text-sm font-bold text-slate-950 shadow-lg hover:from-amber-400 hover:to-orange-400 transition-all whitespace-nowrap"
                    >
                      {save.day > 1 || save.cash !== INITIAL_GAME_SAVE.cash
                        ? 'Continue Playing'
                        : 'Play Aba City'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setScreen('play');
                        setDistrict('leaderboard');
                      }}
                      className="h-12 rounded-lg border border-white/35 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20 transition-colors whitespace-nowrap"
                    >
                      View Live Rankings
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700/70 dark:bg-[#17202F]">
                <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                  1. Ariaria &amp; Osisioma Jobs
                </p>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                  Start as an apprentice, buy tools &amp; delivery kekes, and climb up to Plant
                  Director.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700/70 dark:bg-[#17202F]">
                <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                  2. Enyimba Stadium Football
                </p>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                  Play 5-kick penalty shootouts against the keeper to earn big match bonuses and
                  reputation.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700/70 dark:bg-[#17202F]">
                <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                  3. Government &amp; Rankings
                </p>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                  Register your business permit, meet the Mayor, claim SME grants, and compete on
                  the real leaderboard.
                </p>
              </div>
            </div>

            {/* Bank Account / ₦2,000 Upgrade Card on Title Screen */}
            {!hasAccess && (
              <div className="rounded-2xl border border-amber-500/35 bg-white p-5 shadow-sm dark:border-amber-500/30 dark:bg-[#17202F] sm:p-6">
                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                      One-Time {PAYMENT_INFO.formattedAmount} Game Upgrade &amp; All-Access Pass
                    </p>
                    <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      Upgrade Aba Hustle — Unlock PRO Perks &amp; Live Rankings
                    </h2>
                    <p className="max-w-xl text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      Get <strong className="text-slate-900 dark:text-white">+25% work shift pay</strong>,{' '}
                      <strong className="text-slate-900 dark:text-white">+₦5,000 bonus per goal</strong>,{' '}
                      live leaderboard posting, plus full access to all 10 AI Creator Academy courses.
                    </p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-xs font-mono text-slate-800 dark:text-slate-200">
                      <span>Bank: <strong>{PAYMENT_INFO.bankName}</strong></span>
                      <span className="inline-flex items-center gap-1.5">
                        Account: <strong>{PAYMENT_INFO.accountNumber}</strong>
                        <button
                          type="button"
                          onClick={handleCopyAccount}
                          aria-label="Copy OPay account number"
                          className="inline-flex items-center gap-1 rounded border border-slate-300 bg-slate-100 px-2 py-0.5 font-sans text-[11px] font-semibold text-slate-700 hover:bg-slate-200 dark:border-slate-600 dark:bg-[#0F1722] dark:text-slate-200"
                        >
                          {copiedAcct ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-500" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              Copy
                            </>
                          )}
                        </button>
                      </span>
                      <span>Name: <strong>{PAYMENT_INFO.accountName}</strong></span>
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-col gap-2 sm:flex-row md:flex-col">
                    <button
                      type="button"
                      onClick={onOpenPayment}
                      className="h-11 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 px-5 text-xs font-bold text-white hover:from-violet-500 hover:to-fuchsia-400 whitespace-nowrap"
                    >
                      {hasPendingPayment ? 'Check Payment Status' : `I Have Paid ${PAYMENT_INFO.formattedAmount}`}
                    </button>
                    <a
                      href={`https://wa.me/${PAYMENT_INFO.whatsappNumber}?text=${encodeURIComponent(
                        `Hello, I transferred ${PAYMENT_INFO.formattedAmount} to OPay (${PAYMENT_INFO.accountNumber}) for the Aba Hustle Game Upgrade.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-4 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-600 dark:bg-[#0F1722] dark:text-slate-200 whitespace-nowrap"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      Send Proof on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            )}

            <p className="text-center text-xs text-slate-500 dark:text-slate-400">
              All currency inside Aba Hustle is in-game competition points (₦) for entertainment and
              leaderboard ranking — not real cash payouts.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Compact HUD */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700/70 dark:bg-[#17202F] sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3 dark:border-slate-700/60">
                <div>
                  <p className="text-xs font-medium text-amber-600 dark:text-amber-400">
                    Day {save.day} · {todayEvent.title}
                  </p>
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                    {save.playerName} · <span className="font-normal text-slate-600 dark:text-slate-300">{currentJob.title}</span>
                  </h2>
                </div>
                {save.hasPermit && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Licensed Business
                  </span>
                )}
              </div>

              <div className="mt-3.5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-lg bg-slate-50 px-3.5 py-2.5 dark:bg-[#0F1722]">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">In-Game Cash</p>
                  <p className="font-mono text-base font-bold text-emerald-700 dark:text-emerald-400 tabular-nums sm:text-lg">
                    {formatNaira(save.cash)}
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 px-3.5 py-2.5 dark:bg-[#0F1722]">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <Zap className="h-3 w-3 text-amber-500" aria-hidden="true" />
                      Energy
                    </span>
                    <span className="font-mono tabular-nums">{save.energy}%</span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                    <div
                      className={`h-full transition-all ${
                        save.energy >= 40 ? 'bg-amber-500' : 'bg-rose-500'
                      }`}
                      style={{ width: `${save.energy}%` }}
                    />
                  </div>
                </div>
                <div className="rounded-lg bg-slate-50 px-3.5 py-2.5 dark:bg-[#0F1722]">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Reputation</p>
                  <p className="font-mono text-base font-bold text-slate-900 dark:text-white tabular-nums sm:text-lg">
                    {save.reputation} pts
                  </p>
                </div>
                <div className="rounded-lg bg-slate-50 px-3.5 py-2.5 dark:bg-[#0F1722]">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Goals Scored</p>
                  <p className="font-mono text-base font-bold text-slate-900 dark:text-white tabular-nums sm:text-lg">
                    {save.goalsScored}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">{todayEvent.note}</p>
            </div>

            {toast && (
              <div
                role="status"
                className="rounded-xl border border-emerald-500/35 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-200"
              >
                {toast}
              </div>
            )}

            {/* District Navigation Tabs */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Aba City Districts">
              {districtTabs.map((tab) => {
                const Icon = tab.icon;
                const active = district === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setDistrict(tab.id)}
                    className={`inline-flex h-10 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:px-4 sm:text-sm ${
                      active
                        ? 'bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white shadow-sm'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#17202F] dark:text-slate-300 dark:hover:bg-[#1F2B3F]'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Live Playable 2D Aba City Map */}
            {district === 'map' && (
              <AbaCityMapCanvas
                playerName={save.playerName}
                onEnterBuilding={(target) => {
                  setDistrict(target);
                  playGameTone('cash', soundMuted);
                }}
              />
            )}

            {/* Quick Return to City Map bar when inside any building */}
            {district !== 'map' && district !== 'leaderboard' && (
              <button
                type="button"
                onClick={() => setDistrict('map')}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-[#17202F] dark:text-slate-200 dark:hover:bg-[#1E2B3F] transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Back to Aba City Map
              </button>
            )}

            {/* District 1: Work & Jobs */}
            {district === 'work' && (
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <div className="space-y-4 lg:col-span-7">
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700/70 dark:bg-[#17202F]">
                    <p className="text-xs font-semibold text-fuchsia-600 dark:text-fuchsia-400">
                      {currentJob.district}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
                      {currentJob.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                      {currentJob.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-slate-600 dark:text-slate-300 tabular-nums">
                      <span>Pay: {formatNaira(effectiveShiftPay)}/shift</span>
                      <span>Energy: -{currentJob.energyCost}%</span>
                      <span>Rep: +{currentJob.repGain}</span>
                    </div>
                    <button
                      type="button"
                      onClick={handleWorkShift}
                      className="mt-5 h-12 w-full rounded-lg bg-emerald-600 px-6 text-sm font-bold text-white hover:bg-emerald-500 sm:w-auto transition-colors"
                    >
                      Go to Work (+{formatNaira(effectiveShiftPay)})
                    </button>
                  </div>

                  {/* Career Ladder — Apply for Better Jobs */}
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700/70 dark:bg-[#17202F]">
                    <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      Apply for Better Jobs in Aba
                    </h4>
                    <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-700/60">
                      {ABA_JOBS.map((job) => {
                        const isCurrent = save.jobId === job.id;
                        const unlocked =
                          save.reputation >= job.minRep &&
                          save.cash >= job.minCash &&
                          (!job.requiresPermit || save.hasPermit);
                        return (
                          <div
                            key={job.id}
                            className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                          >
                            <div>
                              <p className="text-sm font-bold text-slate-900 dark:text-white">
                                {job.title}
                              </p>
                              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                                {job.district} · {formatNaira(job.payPerShift)}/shift · Requires{' '}
                                {job.minRep} Rep, {formatNaira(job.minCash)}
                                {job.requiresPermit ? ', Business Permit' : ''}
                              </p>
                            </div>
                            <button
                              type="button"
                              disabled={isCurrent}
                              onClick={() => handleApplyJob(job.id)}
                              className={`h-9 shrink-0 rounded-lg px-4 text-xs font-semibold whitespace-nowrap transition-colors ${
                                isCurrent
                                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300'
                                  : unlocked
                                    ? 'bg-slate-900 text-white hover:bg-slate-700 dark:bg-fuchsia-600 dark:hover:bg-fuchsia-500'
                                    : 'border border-slate-200 text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400'
                              }`}
                            >
                              {isCurrent ? 'Current Job' : unlocked ? 'Apply Now' : 'Locked'}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Upgrades & Gear */}
                <div className="space-y-4 lg:col-span-5">
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700/70 dark:bg-[#17202F]">
                    <div className="flex items-center gap-2">
                      <Building2 className="h-5 w-5 text-amber-500" aria-hidden="true" />
                      <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                        In-Game Gear &amp; Shop Upgrades
                      </h4>
                    </div>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      Bought with <strong>in-game cash only (not real money)</strong> · Bonus: +{formatNaira(upgradePayBonus)}/shift
                    </p>
                    <div className="mt-4 space-y-3">
                      {CITY_UPGRADES.map((up) => {
                        const owned = save.ownedUpgrades.includes(up.id);
                        return (
                          <div
                            key={up.id}
                            className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700/70 dark:bg-[#0F1722]"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="text-sm font-bold text-slate-900 dark:text-white">
                                  {up.name}
                                </p>
                                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                                  {up.summary}
                                </p>
                              </div>
                              <span className="text-right font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums whitespace-nowrap">
                                {owned ? 'Owned' : `${formatNaira(up.cost)} (game)`}
                              </span>
                            </div>
                            {!owned && (
                              <button
                                type="button"
                                onClick={() => handleBuyUpgrade(up.id)}
                                className="mt-3 h-9 w-full rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-900 hover:bg-slate-100 dark:border-slate-600 dark:bg-[#17202F] dark:text-white dark:hover:bg-[#1E2A3D] transition-colors"
                              >
                                Buy with In-Game Cash
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* District 2: Enyimba Stadium Football Mini-Game */}
            {district === 'stadium' && (
              <FootballMiniGame
                energy={save.energy}
                footballBonus={todayEvent.footballBonus + proGoalBonus}
                soundMuted={soundMuted}
                onCompleteMatch={handleCompleteFootball}
                onNeedEnergy={() => {
                  showNotice('Low energy — eat or rest first before playing a match.');
                  setDistrict('rest');
                }}
              />
            )}

            {/* District 3: Aba Government Office */}
            {district === 'government' && (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700/70 dark:bg-[#17202F]">
                <p className="text-xs font-semibold text-fuchsia-600 dark:text-fuchsia-400">
                  Aba South &amp; Abia Liaison Complex
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
                  Meet the Government
                </h3>
                <p className="mt-1.5 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
                  Register your business permit, attend the Mayor&rsquo;s town hall briefing,
                  support community infrastructure, and unlock SME expansion grants.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {GOV_ACTIONS.map((action) => {
                    const completedOnce = action.oneTime && save.completedGovIds.includes(action.id);
                    const lastDay = save.lastGovClaimDay[action.id];
                    const waitDays =
                      action.cooldownDays && lastDay !== undefined
                        ? Math.max(0, action.cooldownDays - (save.day - lastDay))
                        : 0;
                    const disabled = completedOnce || waitDays > 0;
                    return (
                      <div
                        key={action.id}
                        className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700/70 dark:bg-[#0F1722]"
                      >
                        <div>
                          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                            {action.official}
                          </p>
                          <h4 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                            {action.title}
                          </h4>
                          <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                            {action.description}
                          </p>
                          <p className="mt-3 font-mono text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                            {action.cost > 0 ? `Fee: ${formatNaira(action.cost)}` : 'Free'}
                            {action.rewardCash > 0
                              ? ` · Reward: +${formatNaira(action.rewardCash)}`
                              : ''}
                            {` · +${action.repGain} Rep · Min ${action.minRep} Rep`}
                            {action.requiresPermit ? ' · Permit' : ''}
                          </p>
                        </div>
                        <button
                          type="button"
                          disabled={disabled}
                          onClick={() => handleGovAction(action.id)}
                          className="mt-4 h-10 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 px-4 text-xs font-semibold text-white hover:from-violet-500 hover:to-fuchsia-400 disabled:cursor-not-allowed disabled:bg-slate-400 disabled:from-slate-500 disabled:to-slate-500 transition-colors"
                        >
                          {completedOnce
                            ? 'Already Registered'
                            : waitDays > 0
                              ? `Available in ${waitDays} Day${waitDays === 1 ? '' : 's'}`
                              : action.rewardCash > 0
                                ? 'Attend / Apply'
                                : 'Complete Action'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* District 4: Rest, Food & City Log */}
            {district === 'rest' && (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700/70 dark:bg-[#17202F] space-y-4">
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    Hospital Road &amp; Rest Hub
                  </h3>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700/70 dark:bg-[#0F1722]">
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      Hot Oha Soup &amp; Garri Meal
                    </p>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                      Stay on Day {save.day} and restore +45% Energy immediately.
                    </p>
                    <button
                      type="button"
                      onClick={handleMealBoost}
                      className="mt-3 h-10 w-full rounded-lg bg-amber-500 text-xs font-bold text-slate-950 hover:bg-amber-400 transition-colors"
                    >
                      Eat Meal (-{formatNaira(2500)})
                    </button>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700/70 dark:bg-[#0F1722]">
                    <p className="text-sm font-bold text-slate-900 dark:text-white">
                      Sleep &amp; Start Day {save.day + 1}
                    </p>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                      Restore Energy to 100% and reveal tomorrow&rsquo;s Aba City event.
                    </p>
                    <button
                      type="button"
                      onClick={handleRestNextDay}
                      className="mt-3 h-10 w-full rounded-lg bg-slate-900 text-xs font-bold text-white hover:bg-slate-700 dark:bg-fuchsia-600 dark:hover:bg-fuchsia-500 transition-colors"
                    >
                      Advance to Day {save.day + 1}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleResetGame}
                    className="text-xs font-medium text-slate-500 underline underline-offset-2 hover:text-rose-500 dark:text-slate-400"
                  >
                    Restart Aba City Run
                  </button>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700/70 dark:bg-[#17202F]">
                  <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    Recent Aba Activity
                  </h4>
                  <ul className="mt-4 space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
                    {save.recentLog.map((line, i) => (
                      <li
                        key={`${line}-${i}`}
                        className="rounded-lg border border-slate-100 bg-slate-50 px-3.5 py-2.5 dark:border-slate-700/60 dark:bg-[#0F1722]"
                      >
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* District 5: Live Firebase Leaderboard */}
            {district === 'leaderboard' && (
              <div className="space-y-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700/70 dark:bg-[#17202F]">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                        Live Aba City Competition Rankings
                      </h3>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                        Only your public nickname and in-game scores are shown — never your email.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void fetchLeaderboard()}
                      disabled={boardLoading}
                      className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-slate-300 px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
                    >
                      <RefreshCw className={`h-3.5 w-3.5 ${boardLoading ? 'animate-spin' : ''}`} />
                      Refresh
                    </button>
                  </div>

                  {/* Player Nickname + Sync Controls */}
                  <div className="mt-5 flex flex-col gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center dark:border-slate-700/70 dark:bg-[#0F1722]">
                    <input
                      type="text"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      maxLength={BLUEPRINT_LIMITS.PLAYER_NAME_MAX}
                      placeholder="Your player nickname"
                      aria-label="Player nickname"
                      className="h-10 flex-1 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 dark:border-slate-600 dark:bg-[#17202F] dark:text-white"
                    />
                    <button
                      type="button"
                      onClick={handleSaveName}
                      className="h-10 rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-600 dark:bg-[#17202F] dark:text-slate-200 whitespace-nowrap"
                    >
                      Set Name
                    </button>
                    <button
                      type="button"
                      disabled={syncingScore}
                      onClick={() => void handleSyncToLeaderboard()}
                      className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 px-5 text-xs font-bold text-white hover:from-violet-500 hover:to-fuchsia-400 disabled:opacity-60 whitespace-nowrap"
                    >
                      {!user ? (
                        <>
                          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                          Sign In to Compete
                        </>
                      ) : !hasAccess ? (
                        <>
                          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                          Unlock ({PAYMENT_INFO.formattedAmount})
                        </>
                      ) : (
                        <>
                          <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                          {syncingScore ? 'Saving...' : 'Post My Score'}
                        </>
                      )}
                    </button>
                  </div>

                  {syncStatus && (
                    <p className="mt-3 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                      {syncStatus}
                    </p>
                  )}

                  {boardError && (
                    <p className="mt-4 text-xs font-medium text-amber-600 dark:text-amber-400">
                      {boardError}
                    </p>
                  )}

                  {boardRows.length === 0 && !boardLoading && !boardError ? (
                    <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
                      No scores posted yet — be the first Aba Hustler on the leaderboard!
                    </p>
                  ) : (
                    <div className="mt-5 overflow-x-auto">
                      <table className="w-full min-w-[520px] text-left text-xs">
                        <thead>
                          <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-700 dark:text-slate-400">
                            <th className="py-2.5 pr-3 font-semibold">Rank</th>
                            <th className="py-2.5 pr-3 font-semibold">Player</th>
                            <th className="py-2.5 pr-3 font-semibold">Career</th>
                            <th className="py-2.5 pr-3 font-semibold text-right">Goals</th>
                            <th className="py-2.5 pr-3 font-semibold text-right">Rep</th>
                            <th className="py-2.5 font-semibold text-right">In-Game ₦</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-700/60">
                          {boardRows.map((row, idx) => {
                            const isMe = user?.uid === row.uid;
                            return (
                              <tr
                                key={row.uid}
                                className={
                                  isMe
                                    ? 'bg-purple-50/70 font-semibold dark:bg-fuchsia-500/10'
                                    : ''
                                }
                              >
                                <td className="py-3 pr-3 font-mono tabular-nums text-slate-600 dark:text-slate-300">
                                  #{idx + 1}
                                </td>
                                <td className="py-3 pr-3 text-slate-900 dark:text-white">
                                  {row.playerName} {isMe ? '(You)' : ''}
                                </td>
                                <td className="py-3 pr-3 text-slate-600 dark:text-slate-300">
                                  {row.careerTitle}
                                </td>
                                <td className="py-3 pr-3 text-right font-mono tabular-nums text-slate-700 dark:text-slate-200">
                                  {row.goalsScored}
                                </td>
                                <td className="py-3 pr-3 text-right font-mono tabular-nums text-slate-700 dark:text-slate-200">
                                  {row.reputation}
                                </td>
                                <td className="py-3 text-right font-mono font-bold tabular-nums text-emerald-700 dark:text-emerald-400">
                                  {formatNaira(row.cash)}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Owner OPay Bank Account Upgrade Box / Active VIP Status */}
            {hasAccess ? (
              <div className="flex flex-col items-center justify-between gap-3 rounded-xl border border-emerald-500/35 bg-emerald-50 p-5 text-center sm:flex-row sm:text-left dark:bg-emerald-500/10">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-6 w-6 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <div>
                    <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                      VIP City Pass Active — PRO Perks Unlocked
                    </p>
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                      +25% work shift pay, +₦5,000 bonus per penalty goal, live leaderboard posting,
                      and full access to all 10 Academy courses.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onBackToAcademy}
                  className="h-10 shrink-0 rounded-lg bg-emerald-600 px-5 text-xs font-semibold text-white hover:bg-emerald-500 whitespace-nowrap"
                >
                  Open Courses
                </button>
              </div>
            ) : (
              <div className="rounded-xl border border-purple-200 bg-purple-50/80 p-5 dark:border-fuchsia-500/30 dark:bg-[#1D1836]">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                      Upgrade Game / Unlock All Updates — {PAYMENT_INFO.formattedAmount} One-Time
                    </p>
                    <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                      Pay once via bank transfer to unlock <strong className="text-slate-900 dark:text-white">+25% shift pay</strong>,{' '}
                      <strong className="text-slate-900 dark:text-white">+₦5,000/goal bonus</strong>, live rankings, and all 10 AI Creator Academy courses.
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono text-slate-800 dark:text-slate-200">
                      <span>Bank: <strong>{PAYMENT_INFO.bankName}</strong></span>
                      <span className="inline-flex items-center gap-1.5">
                        Account: <strong>{PAYMENT_INFO.accountNumber}</strong>
                        <button
                          type="button"
                          onClick={handleCopyAccount}
                          aria-label="Copy OPay account number"
                          className="inline-flex items-center gap-1 rounded border border-purple-300 bg-white px-2 py-0.5 font-sans text-[11px] font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-[#0F1722] dark:text-slate-200"
                        >
                          {copiedAcct ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-500" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              Copy
                            </>
                          )}
                        </button>
                      </span>
                      <span>Name: <strong>{PAYMENT_INFO.accountName}</strong></span>
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={onOpenPayment}
                      className="h-10 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 px-5 text-xs font-bold text-white hover:from-violet-500 hover:to-fuchsia-400 whitespace-nowrap"
                    >
                      {hasPendingPayment ? 'Payment Status' : `I Have Paid ${PAYMENT_INFO.formattedAmount}`}
                    </button>
                    <a
                      href={`https://wa.me/${PAYMENT_INFO.whatsappNumber}?text=${encodeURIComponent(
                        `Hello, I transferred ${PAYMENT_INFO.formattedAmount} to OPay (${PAYMENT_INFO.accountNumber}) for the Aba Hustle Game Upgrade.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-600 dark:bg-[#0F1722] dark:text-slate-200 whitespace-nowrap"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                      WhatsApp Receipt
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
