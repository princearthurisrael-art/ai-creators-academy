import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, DoorOpen } from 'lucide-react';
import { AbaDistrict } from '../data/abaGameData';

interface BuildingZone {
  id: Exclude<AbaDistrict, 'leaderboard'>;
  label: string;
  subtitle: string;
  x: number; // Logical world coords (0..800)
  y: number; // Logical world coords (0..500)
  w: number;
  h: number;
  doorX: number;
  doorY: number;
  color: string;
  accent: string;
}

const WORLD_W = 800;
const WORLD_H = 500;

export const ABA_BUILDINGS: BuildingZone[] = [
  {
    id: 'work',
    label: 'Ariaria Market',
    subtitle: 'Work & Jobs',
    x: 42,
    y: 42,
    w: 196,
    h: 128,
    doorX: 140,
    doorY: 184,
    color: '#b45309',
    accent: '#fbbf24',
  },
  {
    id: 'stadium',
    label: 'Enyimba Stadium',
    subtitle: 'Play Football',
    x: 520,
    y: 36,
    w: 238,
    h: 138,
    doorX: 639,
    doorY: 188,
    color: '#166534',
    accent: '#38bdf8',
  },
  {
    id: 'government',
    label: "Gov't Office",
    subtitle: 'Mayor & Permits',
    x: 48,
    y: 306,
    w: 200,
    h: 134,
    doorX: 148,
    doorY: 292,
    color: '#475569',
    accent: '#e2e8f0',
  },
  {
    id: 'rest',
    label: 'Hospital Rd Hub',
    subtitle: 'Food & Rest',
    x: 540,
    y: 306,
    w: 212,
    h: 134,
    doorX: 646,
    doorY: 292,
    color: '#7c2d12',
    accent: '#fb923c',
  },
];

interface TrafficVehicle {
  x: number;
  y: number;
  speed: number;
  dir: 1 | -1;
  color: string;
  kind: 'keke' | 'bus';
}

interface AbaCityMapCanvasProps {
  playerName: string;
  onEnterBuilding: (district: Exclude<AbaDistrict, 'leaderboard'>) => void;
}

export function AbaCityMapCanvas({ playerName, onEnterBuilding }: AbaCityMapCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const playerRef = useRef({ x: 395, y: 242, facing: 1 as 1 | -1, walkPhase: 0 });
  const targetRef = useRef<{ x: number; y: number; autoEnter?: Exclude<AbaDistrict, 'leaderboard'> } | null>(null);
  const keysRef = useRef<Record<string, boolean>>({});
  const dpadRef = useRef({ dx: 0, dy: 0 });
  const trafficRef = useRef<TrafficVehicle[]>([
    { x: 100, y: 222, speed: 68, dir: 1, color: '#facc15', kind: 'keke' },
    { x: 520, y: 222, speed: 58, dir: 1, color: '#38bdf8', kind: 'bus' },
    { x: 680, y: 262, speed: 64, dir: -1, color: '#facc15', kind: 'keke' },
    { x: 260, y: 262, speed: 54, dir: -1, color: '#f59e0b', kind: 'keke' },
  ]);
  const [nearby, setNearby] = useState<BuildingZone | null>(null);
  const nearbyIdRef = useRef<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(k)) {
        if (document.activeElement?.tagName === 'INPUT') return;
        e.preventDefault();
        keysRef.current[k] = true;
        targetRef.current = null;
      }
      if ((k === 'enter' || k === ' ') && nearbyIdRef.current && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault();
        onEnterBuilding(nearbyIdRef.current as Exclude<AbaDistrict, 'leaderboard'>);
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [onEnterBuilding]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTime = performance.now();

    const drawPalmTree = (x: number, y: number, t: number) => {
      const sway = Math.sin(t * 1.4 + x * 0.05) * 2.5;
      ctx.save();
      // Shadow
      ctx.fillStyle = 'rgba(0,0,0,0.18)';
      ctx.beginPath();
      ctx.ellipse(x + 4, y + 8, 12, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      // Trunk
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x, y + 6);
      ctx.quadraticCurveTo(x + sway * 0.4, y - 8, x + sway, y - 16);
      ctx.stroke();
      // Fronds
      const angles = [0, 1.05, 2.1, 3.15, 4.2, 5.25];
      angles.forEach((ang, i) => {
        ctx.strokeStyle = i % 2 === 0 ? '#15803d' : '#22c55e';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x + sway, y - 16);
        ctx.quadraticCurveTo(
          x + sway + Math.cos(ang) * 10,
          y - 18 + Math.sin(ang) * 6,
          x + sway + Math.cos(ang) * 16,
          y - 12 + Math.sin(ang) * 11
        );
        ctx.stroke();
      });
      ctx.restore();
    };

    const drawBuilding = (b: BuildingZone, t: number, isNear: boolean) => {
      ctx.save();
      // Ground shadow
      ctx.fillStyle = 'rgba(15, 23, 42, 0.25)';
      ctx.beginPath();
      ctx.roundRect(b.x + 6, b.y + 8, b.w, b.h, 12);
      ctx.fill();

      // Main roof / body
      ctx.fillStyle = b.color;
      ctx.beginPath();
      ctx.roundRect(b.x, b.y, b.w, b.h, 10);
      ctx.fill();

      // Highlight border when player is near
      ctx.lineWidth = isNear ? 3.5 : 2;
      ctx.strokeStyle = isNear ? '#fef08a' : 'rgba(255,255,255,0.28)';
      ctx.stroke();

      // Landmark-specific rooftop artwork
      if (b.id === 'work') {
        // Ariaria Market striped corrugated awnings
        const stripes = ['#dc2626', '#facc15', '#ea580c', '#fef3c7'];
        for (let i = 0; i < 6; i++) {
          ctx.fillStyle = stripes[i % stripes.length];
          ctx.fillRect(b.x + 12 + i * 29, b.y + 18, 25, 36);
          ctx.fillStyle = 'rgba(0,0,0,0.18)';
          ctx.fillRect(b.x + 12 + i * 29, b.y + 46, 25, 8);
        }
        for (let i = 0; i < 6; i++) {
          ctx.fillStyle = stripes[(i + 1) % stripes.length];
          ctx.fillRect(b.x + 12 + i * 29, b.y + 66, 25, 34);
        }
      } else if (b.id === 'stadium') {
        // Enyimba Stadium emerald pitch + blue stands
        ctx.fillStyle = '#0369a1';
        ctx.beginPath();
        ctx.roundRect(b.x + 10, b.y + 10, b.w - 20, b.h - 20, 14);
        ctx.fill();
        ctx.fillStyle = '#16a34a';
        ctx.beginPath();
        ctx.roundRect(b.x + 28, b.y + 26, b.w - 56, b.h - 52, 6);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.85)';
        ctx.lineWidth = 2;
        ctx.strokeRect(b.x + 34, b.y + 32, b.w - 68, b.h - 64);
        // Center line & circle
        ctx.beginPath();
        ctx.moveTo(b.x + b.w / 2, b.y + 32);
        ctx.lineTo(b.x + b.w / 2, b.y + b.h - 32);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(b.x + b.w / 2, b.y + b.h / 2, 14, 0, Math.PI * 2);
        ctx.stroke();
      } else if (b.id === 'government') {
        // Aba Government Office civic columns & dome
        ctx.fillStyle = '#cbd5e1';
        ctx.beginPath();
        ctx.roundRect(b.x + 14, b.y + 16, b.w - 28, b.h - 32, 8);
        ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(b.x + b.w / 2, b.y + b.h / 2, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#16a34a';
        ctx.beginPath();
        ctx.arc(b.x + b.w / 2, b.y + b.h / 2, 19, 0, Math.PI * 2);
        ctx.fill();
        // Flag pole
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(b.x + 26, b.y + 28, 4, 34);
        ctx.fillStyle = '#16a34a';
        ctx.fillRect(b.x + 30, b.y + 28, 24, 14);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(b.x + 38, b.y + 28, 8, 14);
      } else if (b.id === 'rest') {
        // Hospital Rd Hub cozy terracotta roof & patio
        ctx.fillStyle = '#ea580c';
        ctx.fillRect(b.x + 12, b.y + 14, b.w - 24, 48);
        ctx.fillStyle = '#fed7aa';
        ctx.fillRect(b.x + 12, b.y + 70, b.w - 24, 48);
        // Little cafe umbrellas
        [b.x + 48, b.x + 106, b.x + 164].forEach((ux, i) => {
          ctx.fillStyle = i === 1 ? '#0284c7' : '#dc2626';
          ctx.beginPath();
          ctx.arc(ux, b.y + 94, 14, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(ux, b.y + 94, 3.5, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // Glowing doorway pad
      const pulse = 0.65 + 0.35 * Math.sin(t * 4);
      ctx.fillStyle = isNear ? `rgba(254, 240, 138, ${pulse})` : 'rgba(255,255,255,0.45)';
      ctx.beginPath();
      ctx.arc(b.doorX, b.doorY, isNear ? 15 : 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = b.accent;
      ctx.beginPath();
      ctx.arc(b.doorX, b.doorY, 5.5, 0, Math.PI * 2);
      ctx.fill();

      // Clean floating label banner
      const labelW = 148;
      const lx = b.x + b.w / 2 - labelW / 2;
      const ly = b.y + b.h / 2 - 20;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.86)';
      ctx.beginPath();
      ctx.roundRect(lx, ly, labelW, 38, 8);
      ctx.fill();
      ctx.strokeStyle = isNear ? '#facc15' : 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 13px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(b.label, b.x + b.w / 2, ly + 17);
      ctx.fillStyle = '#fcd34d';
      ctx.font = '600 10.5px "DM Sans", system-ui, sans-serif';
      ctx.fillText(b.subtitle, b.x + b.w / 2, ly + 31);
      ctx.restore();
    };

    const drawVehicle = (v: TrafficVehicle) => {
      ctx.save();
      ctx.translate(v.x, v.y);
      if (v.dir === -1) ctx.scale(-1, 1);
      // Shadow
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.beginPath();
      ctx.roundRect(-18, -9, v.kind === 'bus' ? 46 : 30, 20, 5);
      ctx.fill();
      // Body
      ctx.fillStyle = v.color;
      ctx.beginPath();
      ctx.roundRect(-16, -11, v.kind === 'bus' ? 44 : 28, 19, v.kind === 'keke' ? 6 : 4);
      ctx.fill();
      // Roof canopy
      ctx.fillStyle = v.kind === 'keke' ? '#1e293b' : '#e0f2fe';
      ctx.beginPath();
      ctx.roundRect(-11, -8, v.kind === 'bus' ? 32 : 16, 13, 3);
      ctx.fill();
      // Headlight
      ctx.fillStyle = '#fef9c3';
      ctx.fillRect(v.kind === 'bus' ? 25 : 9, -6, 3, 4);
      ctx.fillRect(v.kind === 'bus' ? 25 : 9, 1, 3, 4);
      ctx.restore();
    };

    const drawPlayer = (t: number) => {
      const p = playerRef.current;
      const bob = Math.sin(p.walkPhase * 10) * 2.2;
      ctx.save();
      ctx.translate(p.x, p.y);
      // Shadow
      ctx.fillStyle = 'rgba(0,0,0,0.32)';
      ctx.beginPath();
      ctx.ellipse(0, 12, 11, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      // Legs
      const stride = Math.sin(p.walkPhase * 10) * 4;
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(-5, 3 + stride * 0.4, 4, 9);
      ctx.fillRect(1, 3 - stride * 0.4, 4, 9);
      // Torso (vibrant purple/amber academy shirt)
      ctx.fillStyle = '#7c3aed';
      ctx.beginPath();
      ctx.roundRect(-8, -9 + bob * 0.4, 16, 14, 4);
      ctx.fill();
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-2, -9 + bob * 0.4, 4, 14);
      // Head
      ctx.fillStyle = '#7c4324';
      ctx.beginPath();
      ctx.arc(0, -16 + bob * 0.5, 7.5, 0, Math.PI * 2);
      ctx.fill();
      // Hair cap
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(0, -18 + bob * 0.5, 7.2, Math.PI, Math.PI * 2);
      ctx.fill();
      // Eyes
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(p.facing === 1 ? 1.5 : -4.5, -16.5 + bob * 0.5, 2.5, 2);

      // Player Name Tag
      const tagText = playerName.slice(0, 14) || 'You';
      ctx.font = 'bold 11px "Plus Jakarta Sans", system-ui, sans-serif';
      const tw = ctx.measureText(tagText).width + 14;
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.beginPath();
      ctx.roundRect(-tw / 2, -41 + bob * 0.2, tw, 17, 5);
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.textAlign = 'center';
      ctx.fillText(tagText, 0, -29 + bob * 0.2);

      // Subtle bounce ring at feet
      ctx.strokeStyle = `rgba(250, 204, 21, ${0.45 + 0.25 * Math.sin(t * 5)})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(0, 12, 14, 6.5, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const t = now / 1000;

      // Movement logic
      const p = playerRef.current;
      let vx = dpadRef.current.dx;
      let vy = dpadRef.current.dy;
      if (keysRef.current.arrowleft || keysRef.current.a) vx -= 1;
      if (keysRef.current.arrowright || keysRef.current.d) vx += 1;
      if (keysRef.current.arrowup || keysRef.current.w) vy -= 1;
      if (keysRef.current.arrowdown || keysRef.current.s) vy += 1;

      const speed = 155;
      if (vx !== 0 || vy !== 0) {
        const len = Math.hypot(vx, vy) || 1;
        p.x += (vx / len) * speed * dt;
        p.y += (vy / len) * speed * dt;
        if (vx !== 0) p.facing = vx > 0 ? 1 : -1;
        p.walkPhase += dt * 1.4;
      } else if (targetRef.current) {
        const dx = targetRef.current.x - p.x;
        const dy = targetRef.current.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 6) {
          p.x += (dx / dist) * speed * dt;
          p.y += (dy / dist) * speed * dt;
          if (Math.abs(dx) > 1) p.facing = dx > 0 ? 1 : -1;
          p.walkPhase += dt * 1.4;
        } else {
          const auto = targetRef.current.autoEnter;
          targetRef.current = null;
          if (auto) {
            onEnterBuilding(auto);
          }
        }
      } else {
        p.walkPhase = 0;
      }

      // Clamp inside world bounds
      p.x = Math.max(24, Math.min(WORLD_W - 24, p.x));
      p.y = Math.max(24, Math.min(WORLD_H - 22, p.y));

      // Keep player out of solid building cores (still allow doorway)
      for (const b of ABA_BUILDINGS) {
        if (p.x > b.x + 8 && p.x < b.x + b.w - 8 && p.y > b.y + 8 && p.y < b.y + b.h - 4) {
          const distTop = p.y - b.y;
          const distBottom = b.y + b.h - p.y;
          if (distTop < distBottom) p.y = b.y;
          else p.y = b.y + b.h;
        }
      }

      // Update cruising Aba yellow kekes & buses
      for (const v of trafficRef.current) {
        v.x += v.dir * v.speed * dt;
        if (v.dir === 1 && v.x > WORLD_W + 45) v.x = -45;
        if (v.dir === -1 && v.x < -45) v.x = WORLD_W + 45;
      }

      // Check proximity to building doorway
      let found: BuildingZone | null = null;
      for (const b of ABA_BUILDINGS) {
        if (Math.hypot(p.x - b.doorX, p.y - b.doorY) < 48) {
          found = b;
          break;
        }
      }
      if ((found?.id || null) !== nearbyIdRef.current) {
        nearbyIdRef.current = found?.id || null;
        setNearby(found);
      }

      // Resize canvas cleanly for crisp Retina rendering
      const dpr = window.devicePixelRatio || 1;
      const targetW = WORLD_W * dpr;
      const targetH = WORLD_H * dpr;
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // 1. Lush warm Aba grass ground
      ctx.fillStyle = '#3f6212';
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);
      ctx.fillStyle = '#4d7c0f';
      for (let i = 0; i < 6; i++) {
        ctx.fillRect(i * 145, 0, 72, WORLD_H);
      }

      // 2. Central roundabout plaza & walkways
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(0, 194, WORLD_W, 96);
      ctx.fillRect(344, 0, 108, WORLD_H);

      // Asphalt main Faulks / Aba-Owerri Road
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 206, WORLD_W, 72);
      ctx.fillRect(360, 0, 76, WORLD_H);

      // Center yellow dashed lane lines
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 3;
      ctx.setLineDash([18, 14]);
      ctx.beginPath();
      ctx.moveTo(0, 242);
      ctx.lineTo(WORLD_W, 242);
      ctx.stroke();
      ctx.setLineDash([]);

      // White zebra crosswalks
      ctx.fillStyle = '#e2e8f0';
      for (let i = 0; i < 5; i++) {
        ctx.fillRect(334, 212 + i * 14, 18, 7);
        ctx.fillRect(444, 212 + i * 14, 18, 7);
      }

      // Street name label on the expressway
      ctx.fillStyle = 'rgba(255,255,255,0.4)';
      ctx.font = 'bold 11px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('ABA — OWERRI ROAD', 225, 236);
      ctx.fillText('FAULKS ROAD', 575, 236);

      // 3. Draw landmarks
      for (const b of ABA_BUILDINGS) {
        drawBuilding(b, t, nearbyIdRef.current === b.id);
      }

      // 4. Palm trees lining the boulevard
      drawPalmTree(288, 174, t);
      drawPalmTree(484, 174, t);
      drawPalmTree(292, 314, t);
      drawPalmTree(486, 314, t);
      drawPalmTree(292, 424, t);
      drawPalmTree(490, 424, t);

      // 5. Traffic & Player
      for (const v of trafficRef.current) {
        drawVehicle(v);
      }

      // Walk-target ring when user taps the map
      if (targetRef.current) {
        ctx.strokeStyle = 'rgba(254, 240, 138, 0.85)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(targetRef.current.x, targetRef.current.y, 8 + Math.sin(t * 8) * 3, 0, Math.PI * 2);
        ctx.stroke();
      }

      drawPlayer(t);

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playerName, onEnterBuilding]);

  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const wx = ((e.clientX - rect.left) / rect.width) * WORLD_W;
    const wy = ((e.clientY - rect.top) / rect.height) * WORLD_H;

    // Check if the player tapped directly on a building — walk right to its doorway & enter!
    for (const b of ABA_BUILDINGS) {
      if (wx >= b.x - 10 && wx <= b.x + b.w + 10 && wy >= b.y - 10 && wy <= b.y + b.h + 18) {
        targetRef.current = { x: b.doorX, y: b.doorY, autoEnter: b.id };
        return;
      }
    }
    targetRef.current = { x: wx, y: wy };
  };

  const setDpad = (dx: number, dy: number) => {
    dpadRef.current = { dx, dy };
    if (dx !== 0 || dy !== 0) targetRef.current = null;
  };

  return (
    <div className="space-y-3">
      {/* Live Playable 2D World Canvas */}
      <div className="relative overflow-hidden rounded-2xl border-2 border-slate-300 bg-slate-900 shadow-lg dark:border-slate-700">
        <canvas
          ref={canvasRef}
          onPointerDown={handleCanvasPointerDown}
          className="block aspect-[16/10] w-full cursor-pointer touch-none select-none"
          aria-label="Playable 2D Aba City Map"
        />

        {/* Quick Instruction Bar */}
        <div className="pointer-events-none absolute top-2.5 left-2.5 rounded-lg bg-slate-950/75 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-sm">
          Tap any building to walk inside (or use arrows / D-pad)
        </div>

        {/* Floating Enter Building Action Button when near a doorway */}
        {nearby && (
          <div className="absolute bottom-3 inset-x-0 flex justify-center px-3">
            <button
              type="button"
              onClick={() => onEnterBuilding(nearby.id)}
              className="inline-flex h-11 items-center gap-2 rounded-xl border-2 border-amber-300 bg-slate-950/92 px-5 text-sm font-bold text-amber-300 shadow-2xl hover:bg-amber-400 hover:text-slate-950 transition-colors"
            >
              <DoorOpen className="h-4 w-4" aria-hidden="true" />
              Enter {nearby.label}
            </button>
          </div>
        )}
      </div>

      {/* Mobile Touch D-Pad + Quick Landmark Teleport Buttons */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-slate-700/70 dark:bg-[#17202F]">
        <div className="flex flex-wrap items-center gap-2">
          {ABA_BUILDINGS.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => {
                targetRef.current = { x: b.doorX, y: b.doorY, autoEnter: b.id };
              }}
              className="h-9 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-800 hover:bg-amber-100 dark:border-slate-700 dark:bg-[#0F1722] dark:text-slate-200 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
            >
              Go to {b.label}
            </button>
          ))}
        </div>

        {/* Big Mobile Arrow D-Pad */}
        <div className="flex items-center justify-center gap-1.5" aria-label="Walk Controls">
          <button
            type="button"
            aria-label="Walk Left"
            onPointerDown={() => setDpad(-1, 0)}
            onPointerUp={() => setDpad(0, 0)}
            onPointerLeave={() => setDpad(0, 0)}
            onPointerCancel={() => setDpad(0, 0)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-slate-100 text-slate-800 active:bg-amber-400 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Walk Up"
            onPointerDown={() => setDpad(0, -1)}
            onPointerUp={() => setDpad(0, 0)}
            onPointerLeave={() => setDpad(0, 0)}
            onPointerCancel={() => setDpad(0, 0)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-slate-100 text-slate-800 active:bg-amber-400 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Walk Down"
            onPointerDown={() => setDpad(0, 1)}
            onPointerUp={() => setDpad(0, 0)}
            onPointerLeave={() => setDpad(0, 0)}
            onPointerCancel={() => setDpad(0, 0)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-slate-100 text-slate-800 active:bg-amber-400 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
          >
            <ArrowDown className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Walk Right"
            onPointerDown={() => setDpad(1, 0)}
            onPointerUp={() => setDpad(0, 0)}
            onPointerLeave={() => setDpad(0, 0)}
            onPointerCancel={() => setDpad(0, 0)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-slate-100 text-slate-800 active:bg-amber-400 dark:border-slate-600 dark:bg-slate-800 dark:text-white"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
