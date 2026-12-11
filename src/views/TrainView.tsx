import React, { useMemo, useState } from 'react';
import {
  Compass,
  Flame,
  Hash,
  Layers,
  Megaphone,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { KENDO_TERMS } from '../data/terms';
import { useKendoStore } from '../store/useKendoStore';
import { TargetReflexGame } from '../components/games/TargetReflexGame';
import { CountingGame } from '../components/games/CountingGame';
import { SenseiQuizGame } from '../components/games/SenseiQuizGame';
import { FlashcardsGame } from '../components/games/FlashcardsGame';

type ActiveGame = 'reflex' | 'counting' | 'sensei' | 'flashcards' | null;

export type VisualGuideTarget = 'kamae' | 'kirikaeshi' | 'gear-tying';

interface TrainViewProps {
  onOpenVisualGuide?: (target: VisualGuideTarget) => void;
}

export const TrainView: React.FC<TrainViewProps> = ({ onOpenVisualGuide }) => {
  const { state, setPreferences, resetProgress } = useKendoStore();
  const [activeGame, setActiveGame] = useState<ActiveGame>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const summary = useMemo(() => {
    const now = Date.now();
    let mastered = 0;
    let due = 0;
    for (const term of KENDO_TERMS) {
      const m = state.mastery[term.id];
      if (m && m.box >= 3) mastered += 1;
      if (!m || m.nextReviewAt <= now) due += 1;
    }
    return { mastered, due, total: KENDO_TERMS.length };
  }, [state.mastery]);

  if (activeGame === 'reflex') {
    return <TargetReflexGame onBack={() => setActiveGame(null)} />;
  }
  if (activeGame === 'counting') {
    return <CountingGame onBack={() => setActiveGame(null)} />;
  }
  if (activeGame === 'sensei') {
    return <SenseiQuizGame onBack={() => setActiveGame(null)} />;
  }
  if (activeGame === 'flashcards') {
    return <FlashcardsGame onBack={() => setActiveGame(null)} />;
  }

  return (
    <div className="space-y-4">
      {/* Visual Hero Card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
              Entrenar reflejos
            </h1>
            <p className="mt-0.5 text-xs text-slate-500">
              Sesiones de 1–2 min para reaccionar en clase sin mirar al de al lado.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              setPreferences({ audioEnabled: !state.preferences.audioEnabled })
            }
            title="Activar/desactivar voz automática en juegos"
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
              state.preferences.audioEnabled
                ? 'border-indigo-200 bg-indigo-50 text-indigo-700'
                : 'border-slate-200 bg-white text-slate-500'
            }`}
          >
            {state.preferences.audioEnabled ? (
              <Volume2 className="h-3.5 w-3.5" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            {state.preferences.audioEnabled ? 'Voz auto' : 'Silencio'}
          </button>
        </div>

        <div className="mt-3 overflow-hidden rounded-2xl border border-slate-100 bg-white">
          <img
            src="./images/waza-kirikaeshi.webp"
            alt="Práctica de kendo con bōgu"
            className="h-36 w-full object-contain sm:h-40"
          />
        </div>

        {onOpenVisualGuide && (
          <div className="mt-3 grid grid-cols-3 gap-1.5">
            <button
              type="button"
              onClick={() => onOpenVisualGuide('kamae')}
              className="rounded-xl border border-slate-200 bg-slate-50 px-2 py-2 text-[11px] font-bold text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/60"
            >
              🥋 5 Guardias
            </button>
            <button
              type="button"
              onClick={() => onOpenVisualGuide('gear-tying')}
              className="rounded-xl border border-slate-200 bg-slate-50 px-2 py-2 text-[11px] font-bold text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/60"
            >
              🪢 Atar equipo
            </button>
            <button
              type="button"
              onClick={() => onOpenVisualGuide('kirikaeshi')}
              className="rounded-xl border border-slate-200 bg-slate-50 px-2 py-2 text-[11px] font-bold text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/60"
            >
              ⚔️ Kirikaeshi
            </button>
          </div>
        )}
      </div>

      {/* Compact stats bar */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
          <div className="flex items-center gap-1 text-[11px] font-semibold text-slate-500">
            <Flame className="h-3.5 w-3.5 text-amber-500" />
            Racha
          </div>
          <div className="mt-0.5 text-lg font-black text-slate-900 tabular-nums">
            {state.stats.dailyStreak} d
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
          <div className="text-[11px] font-semibold text-slate-500">Dominadas</div>
          <div className="mt-0.5 text-lg font-black text-indigo-700 tabular-nums">
            {summary.mastered}/{summary.total}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
          <div className="text-[11px] font-semibold text-slate-500">Por repasar</div>
          <div className="mt-0.5 text-lg font-black text-slate-900 tabular-nums">
            {summary.due}
          </div>
        </div>
      </div>

      {/* 4 Game Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => setActiveGame('reflex')}
          className="group rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-indigo-400 active:scale-[0.99]"
        >
          <div className="flex items-center justify-between">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
              <Compass className="h-5 w-5" />
            </span>
            <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700">
              Récord {state.stats.bestReflexStreak}
            </span>
          </div>
          <h2 className="mt-3 text-base font-extrabold text-slate-900">
            Reflejo Migi / Hidari y Zonas
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Entrena izquierda/derecha y toca rápido el blanco en el bōgu (Migi-kote, Dō, Shōmen, Gyaku-dō…).
          </p>
        </button>

        <button
          type="button"
          onClick={() => setActiveGame('counting')}
          className="group rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-indigo-400 active:scale-[0.99]"
        >
          <div className="flex items-center justify-between">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
              <Hash className="h-5 w-5" />
            </span>
            <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
              Récord {state.stats.bestNumberStreak}
            </span>
          </div>
          <h2 className="mt-3 text-base font-extrabold text-slate-900">
            Contar (1–20) y Ritmo Suburi
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Quiz Ichi, Ni, San… Jū + metrónomo hablado para hacer suburi o San-kyodō en casa.
          </p>
        </button>

        <button
          type="button"
          onClick={() => setActiveGame('sensei')}
          className="group rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-indigo-400 active:scale-[0.99]"
        >
          <div className="flex items-center justify-between">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <Megaphone className="h-5 w-5" />
            </span>
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
              Quiz 10 preg.
            </span>
          </div>
          <h2 className="mt-3 text-base font-extrabold text-slate-900">
            ¡Lo grita el sensei!
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Surikomi, San-kyodō shōmen-uchi, Men-nuki-men… Asocia la orden con la acción (con modo solo audio).
          </p>
        </button>

        <button
          type="button"
          onClick={() => setActiveGame('flashcards')}
          className="group rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-indigo-400 active:scale-[0.99]"
        >
          <div className="flex items-center justify-between">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
              <Layers className="h-5 w-5" />
            </span>
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
              {summary.due} pendientes
            </span>
          </div>
          <h2 className="mt-3 text-base font-extrabold text-slate-900">
            Tarjetas inteligentes
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Repaso rápido por nivel o tema; repite antes las palabras que todavía te hacen dudar.
          </p>
        </button>
      </div>

      {/* Speech speed & reset row */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-slate-600">Velocidad voz:</span>
          {[
            { label: 'Lenta', rate: 0.8 },
            { label: 'Normal', rate: 0.95 },
            { label: 'Ágil', rate: 1.1 },
          ].map((opt) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => setPreferences({ speechRate: opt.rate })}
              className={`rounded-lg px-2 py-1 font-bold ${
                Math.abs(state.preferences.speechRate - opt.rate) < 0.05
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1 text-slate-400 hover:text-rose-600"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reiniciar progreso
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                resetProgress();
                setConfirmReset(false);
              }}
              className="rounded-lg bg-rose-600 px-2.5 py-1 font-bold text-white"
            >
              Confirmar
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="text-slate-500 font-semibold"
            >
              Cancelar
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
