import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  Coffee,
  Landmark,
  Map as MapIcon,
  Trophy,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import abaCityBannerImg from '../assets/images/aba_city_hero_banner_1798560891987.jpg';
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
import { BLUEPRINT_LIMITS } from '../firebase';
import { AbaCityMapCanvas } from './AbaCityMapCanvas';
import { FootballMiniGame } from './FootballMiniGame';
import { SafeImage } from './SafeImage';

const STORAGE_GAME_KEY = 'aca_aba_city_save_v1';

interface AbaCityGameProps {
  onBackToAcademy: () => void;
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

export function AbaCityGame({ onBackToAcademy }: AbaCityGameProps) {
  const [save, setSave] = useState<AbaGameSave>(loadSavedGame);
  const [screen, setScreen] = useState<'title' | 'play'>('title');
  const [district, setDistrict] = useState<AbaDistrict | 'map'>('map');
  const [soundMuted, setSoundMuted] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_GAME_KEY, JSON.stringify(save));
    } catch {
      // Ignore storage errors
    }
  }, [save]);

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
  const effectiveShiftPay = Math.round(
    (currentJob.payPerShift + upgradePayBonus) * todayEvent.workMultiplier
  );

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

  const handleResetGame = () => {
    setSave(INITIAL_GAME_SAVE);
    showNotice('Started a fresh Aba City run.');
  };

  const districtTabs: { id: AbaDistrict | 'map'; label: string; icon: typeof Briefcase }[] = [
    { id: 'map', label: 'City Map', icon: MapIcon },
    { id: 'work', label: 'Work', icon: Briefcase },
    { id: 'stadium', label: 'Stadium', icon: Trophy },
    { id: 'government', label: "Gov't Office", icon: Landmark },
    { id: 'rest', label: 'Rest & Day', icon: Coffee },
    { id: 'leaderboard', label: 'My Records', icon: Award },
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
            Local practice mode · Free game · Non-cash points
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
                    Free-Entry City Game
                  </p>
                  <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                    Aba Hustle
                  </h1>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
                    Build your career in Aba, upgrade your workshop, and take penalty shots at
                    Enyimba Stadium. Your progress is saved on this device.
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
                      View My Records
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
                  3. City Life &amp; Your Progress
                </p>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                  Explore the city and track your best matches and career milestones on this device.
                </p>
              </div>
            </div>

            <p className="rounded-xl border border-amber-500/30 bg-amber-50 p-4 text-center text-xs text-amber-900 dark:bg-amber-500/10 dark:text-amber-200">
              Free to play · All money-like values are fictional game points, not currency or
              prizes. This practice version has no online rankings or cash prizes.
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
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Game Points</p>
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
                      Bought with fictional game points only · Bonus: +{formatNaira(upgradePayBonus)} points/shift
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
                                {owned ? 'Owned' : `${formatNaira(up.cost)} game points`}
                              </span>
                            </div>
                            {!owned && (
                              <button
                                type="button"
                                onClick={() => handleBuyUpgrade(up.id)}
                                className="mt-3 h-9 w-full rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-900 hover:bg-slate-100 dark:border-slate-600 dark:bg-[#17202F] dark:text-white dark:hover:bg-[#1E2A3D] transition-colors"
                              >
                                Buy with Game Points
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
                footballBonus={todayEvent.footballBonus}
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

            {/* Personal Records */}
            {district === 'leaderboard' && (
              <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700/70 dark:bg-[#17202F]">
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  Personal Records
                </h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                  Saved only on this device. Online rankings are disabled until scores can be
                  verified fairly.
                </p>
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { label: 'Best Shootout', value: `${save.bestMatchGoals}/5` },
                    { label: 'Matches Won', value: save.matchesWon },
                    { label: 'Total Goals', value: save.goalsScored },
                    { label: 'City Day Reached', value: save.day },
                  ].map((record) => (
                    <div
                      key={record.label}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700/70 dark:bg-[#0F1722]"
                    >
                      <p className="text-xs text-slate-500 dark:text-slate-400">{record.label}</p>
                      <p className="mt-1 font-mono text-2xl font-bold text-slate-900 dark:text-white">
                        {record.value}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <p className="text-center text-xs text-slate-500 dark:text-slate-400">
              Free practice game · progress is stored in this browser · Academy purchases do not
              affect game progress.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
