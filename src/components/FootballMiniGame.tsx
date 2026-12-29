import { useState } from 'react';
import { RotateCcw, Trophy } from 'lucide-react';
import stadiumPitchImg from '../assets/images/enyimba_stadium_pitch_1798560891681.jpg';
import { formatNaira, playGameTone } from '../data/abaGameData';
import { SafeImage } from './SafeImage';

type ShotZone = 'left' | 'center' | 'right';
type KickPhase = 'aim' | 'result' | 'finished';

interface FootballMiniGameProps {
  energy: number;
  footballBonus: number;
  soundMuted: boolean;
  onCompleteMatch: (goals: number, rewardCash: number, repGain: number, won: boolean) => void;
  onNeedEnergy: () => void;
}

const TOTAL_KICKS = 5;
const MATCH_ENERGY_COST = 20;
const BASE_GOAL_PAY = 10000;
const WIN_BONUS = 25000;

export function FootballMiniGame({
  energy,
  footballBonus,
  soundMuted,
  onCompleteMatch,
  onNeedEnergy,
}: FootballMiniGameProps) {
  const [phase, setPhase] = useState<KickPhase>('aim');
  const [started, setStarted] = useState(false);
  const [kickNumber, setKickNumber] = useState(1);
  const [results, setResults] = useState<('goal' | 'saved')[]>([]);
  const [ballZone, setBallZone] = useState<ShotZone | null>(null);
  const [keeperZone, setKeeperZone] = useState<ShotZone>('center');
  const [lastOutcome, setLastOutcome] = useState<'goal' | 'saved' | null>(null);
  const [busy, setBusy] = useState(false);

  const goalsSoFar = results.filter((r) => r === 'goal').length;
  const rewardPerGoal = BASE_GOAL_PAY + footballBonus;

  const startNewMatch = () => {
    if (energy < MATCH_ENERGY_COST) {
      onNeedEnergy();
      return;
    }
    setStarted(true);
    setPhase('aim');
    setKickNumber(1);
    setResults([]);
    setBallZone(null);
    setKeeperZone('center');
    setLastOutcome(null);
    setBusy(false);
  };

  const shootAt = (zone: ShotZone) => {
    if (busy || phase !== 'aim') return;
    setBusy(true);
    setBallZone(zone);

    const zones: ShotZone[] = ['left', 'center', 'right'];
    // Keeper guesses honestly with slight randomness (roughly ~33% save chance)
    const dive = zones[Math.floor(Math.random() * zones.length)];
    setKeeperZone(dive);

    const isGoal = dive !== zone;
    const outcome: 'goal' | 'saved' = isGoal ? 'goal' : 'saved';
    const nextResults = [...results, outcome];
    setResults(nextResults);
    setLastOutcome(outcome);
    setPhase('result');
    playGameTone(isGoal ? 'goal' : 'save', soundMuted);

    setTimeout(() => {
      setBusy(false);
      if (nextResults.length >= TOTAL_KICKS) {
        const finalGoals = nextResults.filter((r) => r === 'goal').length;
        const won = finalGoals >= 3;
        const totalReward = finalGoals * rewardPerGoal + (won ? WIN_BONUS : 0);
        const repGain = finalGoals * 2 + (won ? 8 : 2);
        setPhase('finished');
        onCompleteMatch(finalGoals, totalReward, repGain, won);
      } else {
        setKickNumber((prev) => prev + 1);
        setBallZone(null);
        setKeeperZone('center');
        setLastOutcome(null);
        setPhase('aim');
      }
    }, 950);
  };

  const ballPositionClass =
    ballZone === 'left'
      ? '-translate-x-[110px] -translate-y-[115px] scale-75 sm:-translate-x-[155px]'
      : ballZone === 'right'
        ? 'translate-x-[110px] -translate-y-[115px] scale-75 sm:translate-x-[155px]'
        : ballZone === 'center'
          ? '-translate-y-[112px] scale-75'
          : 'translate-x-0 translate-y-0 scale-100';

  const keeperPositionClass =
    keeperZone === 'left'
      ? '-translate-x-[100px] -rotate-12 sm:-translate-x-[145px]'
      : keeperZone === 'right'
        ? 'translate-x-[100px] rotate-12 sm:translate-x-[145px]'
        : 'translate-x-0';

  return (
    <div className="space-y-4">
      {/* Stadium Pitch Visual Stage */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-700/70 bg-slate-900">
        <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full">
          <SafeImage
            src={stadiumPitchImg}
            alt="Enyimba Stadium penalty shootout pitch under floodlights"
            dark
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/60" />

          {/* Top Compact HUD */}
          <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2 text-xs text-white">
            <span className="rounded-lg bg-slate-950/75 px-3 py-1.5 font-semibold backdrop-blur-sm">
              Enyimba Stadium
            </span>
            <div className="flex items-center gap-2 rounded-lg bg-slate-950/75 px-3 py-1.5 font-mono tabular-nums backdrop-blur-sm">
              <span>Goals: {goalsSoFar}</span>
              <span aria-hidden="true">·</span>
              <span>
                Kick {Math.min(kickNumber, TOTAL_KICKS)}/{TOTAL_KICKS}
              </span>
            </div>
          </div>

          {!started ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/55 p-6 text-center backdrop-blur-[2px]">
              <p className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                Penalty Shootout Cup
              </p>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-200 sm:text-sm">
                Take {TOTAL_KICKS} penalty kicks! Earn{' '}
                <strong className="text-emerald-300">{formatNaira(rewardPerGoal)} game points</strong>{' '}
                per goal plus a <strong className="text-amber-300">{formatNaira(WIN_BONUS)}</strong>{' '}
                game-point win bonus if you score 3 or more.
              </p>
              <button
                type="button"
                onClick={startNewMatch}
                className="mt-5 h-12 rounded-lg bg-emerald-600 px-7 text-sm font-bold text-white shadow-lg hover:bg-emerald-500 transition-colors whitespace-nowrap"
              >
                Kick Off (-{MATCH_ENERGY_COST} Energy)
              </button>
              {energy < MATCH_ENERGY_COST && (
                <p className="mt-2 text-xs font-medium text-amber-300">
                  Low energy — visit Rest &amp; City Life to recharge first.
                </p>
              )}
            </div>
          ) : (
            <>
              {/* Animated Goalkeeper */}
              <div
                aria-hidden="true"
                className={`absolute left-1/2 top-[43%] -ml-5 flex h-14 w-10 flex-col items-center transition-transform duration-300 ease-out sm:top-[42%] ${keeperPositionClass}`}
              >
                <span className="h-4 w-4 rounded-full bg-amber-300 border border-slate-900" />
                <span className="mt-0.5 h-7 w-7 rounded-md bg-sky-500 border-2 border-white shadow-md" />
                <span className="mt-0.5 flex gap-1">
                  <span className="h-3 w-1.5 rounded-sm bg-slate-900" />
                  <span className="h-3 w-1.5 rounded-sm bg-slate-900" />
                </span>
              </div>

              {/* Animated Football */}
              <div
                aria-hidden="true"
                className={`absolute left-1/2 bottom-[14%] -ml-4 flex h-8 w-8 items-center justify-center rounded-full border-2 border-slate-900 bg-white text-sm shadow-lg transition-transform duration-300 ease-out ${ballPositionClass}`}
              >
                <span className="h-3 w-3 rounded-full bg-slate-900" />
              </div>

              {/* Goal / Saved Feedback Overlay */}
              {phase === 'result' && lastOutcome && (
                <div className="pointer-events-none absolute inset-x-0 top-1/3 flex justify-center">
                  <p
                    className={`rounded-xl px-5 py-2 font-display text-xl font-extrabold tracking-wide text-white shadow-xl sm:text-2xl ${
                      lastOutcome === 'goal' ? 'bg-emerald-600/95' : 'bg-rose-600/95'
                    }`}
                  >
                    {lastOutcome === 'goal'
                      ? `GOAL! +${formatNaira(rewardPerGoal)} points`
                      : 'SAVED BY KEEPER!'}
                  </p>
                </div>
              )}

              {/* Finished Summary Overlay */}
              {phase === 'finished' && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/75 p-6 text-center backdrop-blur-[2px]">
                  <Trophy
                    className={`h-10 w-10 ${
                      goalsSoFar >= 3 ? 'text-amber-400' : 'text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                  <p className="mt-2 font-display text-2xl font-extrabold text-white">
                    {goalsSoFar >= 3 ? 'Victory at Enyimba!' : 'Full Time'}
                  </p>
                  <p className="mt-1 font-mono text-sm text-emerald-300 tabular-nums">
                    Scored {goalsSoFar}/{TOTAL_KICKS} penalties · Earned{' '}
                    {formatNaira(goalsSoFar * rewardPerGoal + (goalsSoFar >= 3 ? WIN_BONUS : 0))}{' '}
                    game points
                  </p>
                  <button
                    type="button"
                    onClick={startNewMatch}
                    className="mt-5 inline-flex h-11 items-center gap-2 rounded-lg bg-emerald-600 px-6 text-sm font-bold text-white hover:bg-emerald-500 transition-colors whitespace-nowrap"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Play Again (-{MATCH_ENERGY_COST} Energy)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Round Kick Tracker + Mobile-Friendly Corner Buttons */}
      <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700/70 dark:bg-[#17202F]">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
          <span>Tap a corner to shoot</span>
          <div className="flex items-center gap-1.5" aria-label="Penalty kick results">
            {Array.from({ length: TOTAL_KICKS }).map((_, idx) => {
              const r = results[idx];
              return (
                <span
                  key={idx}
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold ${
                    r === 'goal'
                      ? 'bg-emerald-600 text-white'
                      : r === 'saved'
                        ? 'bg-rose-600 text-white'
                        : 'border border-slate-300 bg-slate-100 text-slate-400 dark:border-slate-600 dark:bg-slate-800'
                  }`}
                >
                  {r === 'goal' ? 'G' : r === 'saved' ? 'X' : idx + 1}
                </span>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {(['left', 'center', 'right'] as ShotZone[]).map((zone) => (
            <button
              key={zone}
              type="button"
              disabled={!started || phase !== 'aim' || busy}
              onClick={() => shootAt(zone)}
              className="h-12 rounded-lg border border-emerald-600/30 bg-emerald-50 text-sm font-bold capitalize text-emerald-800 hover:bg-emerald-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-45 dark:border-emerald-500/35 dark:bg-emerald-950/50 dark:text-emerald-200 dark:hover:bg-emerald-600 dark:hover:text-white transition-colors"
            >
              Shoot {zone}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
