import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, X, ZoomIn } from 'lucide-react';
import { playBeatTone } from '../../utils/speech';
import { SpeakButton } from '../SpeakButton';

type RoleType = 'kakarite' | 'motodachi';

interface KirikaeshiStep {
  number: number;
  title: string;
  kakarite: string;
  motodachi: string;
  tip: string;
  svgMode: 'shomen-taiatari' | 'sayu-forward' | 'sayu-backward' | 'repeat' | 'finish-zanshin';
}

const KIRIKAESHI_STEPS: KirikaeshiStep[] = [
  {
    number: 1,
    title: 'Paso 1 · Shōmen grande + Tai-atari',
    kakarite:
      'Desde Issoku-ittō-no-maai, entra decidido con un Shōmen grande y fuerte ("¡MEEEN!"), choca firme con las caderas bajas y manos recogidas frente al pecho (Tai-atari), y da un paso atrás para abrir distancia.',
    motodachi:
      'Recibe el Shōmen manteniendo el centro firme, absorbe el Tai-atari sin retroceder de más y abre la distancia listo para recibir arriba.',
    tip: 'El choque es con el cuerpo/cadera, nunca empujando con los brazos estirados.',
    svgMode: 'shomen-taiatari',
  },
  {
    number: 2,
    title: 'Paso 2 · 4 Sayū-men avanzando (en 1 aliento)',
    kakarite:
      'Toma aire rápido, sube el puño izquierdo sobre tu frente viendo al rival y avanza en Okuri-ashi encadenando 4 golpes amplios a 45°: 1 Izq · 2 Der · 3 Izq · 4 Der.',
    motodachi:
      'Gira suavemente tu shinai a derecha e izquierda (~45°) para recibir cada golpe con la parte media, retrocediendo al ritmo de tu compañero.',
    tip: 'Sube siempre las manos hasta la altura de la frente entre golpe y golpe (corte amplio, no de muñecas pequeñas).',
    svgMode: 'sayu-forward',
  },
  {
    number: 3,
    title: 'Paso 3 · 5 Sayū-men retrocediendo (mismo aliento)',
    kakarite:
      'Sin soltar el aliento ni el kiai, retrocede en Okuri-ashi encadenando 5 golpes más a 45°: 5 Izq · 6 Der · 7 Izq · 8 Der · 9 Izq. Empiezas y terminas en el mismo lado.',
    motodachi:
      'Avanza acompañando sus 5 golpes sin empujarle; ofrece buen blanco a 45° a ambos lados de tu Men.',
    tip: 'Regla fácil: 4 avanzando (par) + 5 retrocediendo (impar) = 9 golpes.',
    svgMode: 'sayu-backward',
  },
  {
    number: 4,
    title: 'Paso 4 · 2.ª vuelta completa',
    kakarite:
      'Al terminar el 9.º golpe, recupera la distancia (Chūdan), lanza otro Shōmen + Tai-atari y repite la serie de 4 adelante + 5 atrás.',
    motodachi:
      'Mantén el ritmo vivo y anima con la postura; recuerda que en dojos con principiantes a veces se hace 1 vuelta y normalmente son 2.',
    tip: 'Respira hondo solo entre la 1.ª y la 2.ª vuelta (durante los 9 golpes mantén un solo aliento continuo).',
    svgMode: 'repeat',
  },
  {
    number: 5,
    title: 'Paso 5 · Shōmen final y Zanshin',
    kakarite:
      'Tras el último Sayū-men, entra con un Shōmen decisivo, pasa de largo por su lado derecho (Nukeru), gira rápido y vuelve a Chūdan mostrando alerta total (Zanshin).',
    motodachi:
      'Deja pasar a tu compañero por tu derecha, gira con calma y vuelve a Chūdan esperando el cierre o el cambio ("Kōtai!").',
    tip: '¡No frenes ni bajes la guardia justo después del último golpe!',
    svgMode: 'finish-zanshin',
  },
];

const RHYTHM_BEATS: { num: number; side: 'izq' | 'der'; phase: 'Avanza' | 'Retrocede' }[] = [
  { num: 1, side: 'izq', phase: 'Avanza' },
  { num: 2, side: 'der', phase: 'Avanza' },
  { num: 3, side: 'izq', phase: 'Avanza' },
  { num: 4, side: 'der', phase: 'Avanza' },
  { num: 5, side: 'izq', phase: 'Retrocede' },
  { num: 6, side: 'der', phase: 'Retrocede' },
  { num: 7, side: 'izq', phase: 'Retrocede' },
  { num: 8, side: 'der', phase: 'Retrocede' },
  { num: 9, side: 'izq', phase: 'Retrocede' },
];

const KirikaeshiStepSvg: React.FC<{ mode: KirikaeshiStep['svgMode'] }> = ({
  mode,
}) => {
  return (
    <svg
      viewBox="0 0 300 135"
      className="mx-auto max-h-40 w-full h-auto rounded-xl border border-slate-100 bg-white"
    >
      <defs>
        <marker id="k-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#d97706" />
        </marker>
        <marker id="k-arr-ind" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill="#4338ca" />
        </marker>
      </defs>

      {mode === 'shomen-taiatari' && (
        <>
          <circle cx="72" cy="52" r="18" fill="#312e81" />
          <text x="72" y="56" textAnchor="middle" fill="#fff" fontSize="8.5" fontWeight="800">TÚ</text>
          <circle cx="226" cy="52" r="18" fill="#475569" />
          <text x="226" y="56" textAnchor="middle" fill="#fff" fontSize="8.5" fontWeight="800">MOTO</text>
          {/* Straight Shōmen arc */}
          <path d="M96 34 Q150 10 202 36" fill="none" stroke="#d97706" strokeWidth="2.8" markerEnd="url(#k-arr)" />
          <text x="150" y="18" textAnchor="middle" fill="#b45309" fontSize="9" fontWeight="800">
            1. Shōmen recto
          </text>
          {/* Tai-atari */}
          <path d="M98 76 L196 76" stroke="#4338ca" strokeWidth="2.5" markerEnd="url(#k-arr-ind)" />
          <text x="148" y="94" textAnchor="middle" fill="#312e81" fontSize="8.5" fontWeight="800">
            2. Tai-atari (cadera baja) → 3. Paso atrás
          </text>
          <path d="M180 112 L116 112" stroke="#64748b" strokeWidth="2" strokeDasharray="3 2" markerEnd="url(#k-arr-ind)" />
        </>
      )}

      {(mode === 'sayu-forward' || mode === 'sayu-backward') && (
        <>
          {/* Opponent Men target */}
          <ellipse cx="150" cy="60" rx="34" ry="38" fill="#eef2ff" stroke="#312e81" strokeWidth="2" />
          <rect x="130" y="54" width="40" height="24" rx="8" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" />
          {/* 45 deg left & right cut lines */}
          <line x1="94" y1="20" x2="132" y2="54" stroke="#d97706" strokeWidth="3.2" strokeLinecap="round" markerEnd="url(#k-arr)" />
          <line x1="206" y1="20" x2="168" y2="54" stroke="#4338ca" strokeWidth="3.2" strokeLinecap="round" markerEnd="url(#k-arr-ind)" />
          <text x="80" y="24" textAnchor="end" fill="#b45309" fontSize="9" fontWeight="800">45° Izq</text>
          <text x="220" y="24" textAnchor="start" fill="#4338ca" fontSize="9" fontWeight="800">45° Der</text>
          <text x="150" y="118" textAnchor="middle" fill="#1e293b" fontSize="9.5" fontWeight="800">
            {mode === 'sayu-forward'
              ? 'AVANZANDO (4 golpes): 1 Izq · 2 Der · 3 Izq · 4 Der →'
              : '← RETROCEDIENDO (5 golpes): 5 Izq · 6 Der · 7 Izq · 8 Der · 9 Izq'}
          </text>
        </>
      )}

      {mode === 'repeat' && (
        <>
          <rect x="24" y="28" width="110" height="58" rx="12" fill="#eef2ff" stroke="#4338ca" strokeWidth="1.8" />
          <text x="79" y="52" textAnchor="middle" fill="#312e81" fontSize="10" fontWeight="800">1.ª VUELTA</text>
          <text x="79" y="68" textAnchor="middle" fill="#4338ca" fontSize="8.5" fontWeight="700">Men + 4 + 5</text>

          <path d="M138 57 L162 57" stroke="#d97706" strokeWidth="2.5" markerEnd="url(#k-arr)" />

          <rect x="166" y="28" width="110" height="58" rx="12" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
          <text x="221" y="52" textAnchor="middle" fill="#92400e" fontSize="10" fontWeight="800">2.ª VUELTA</text>
          <text x="221" y="68" textAnchor="middle" fill="#b45309" fontSize="8.5" fontWeight="700">Men + 4 + 5</text>

          <text x="150" y="114" textAnchor="middle" fill="#475569" fontSize="8.5" fontWeight="700">
            Respira profundo solo entre vueltas · No cortes el aire en medio
          </text>
        </>
      )}

      {mode === 'finish-zanshin' && (
        <>
          <circle cx="72" cy="64" r="16" fill="#312e81" />
          <text x="72" y="68" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="800">TÚ</text>
          <circle cx="165" cy="64" r="16" fill="#475569" />
          <text x="165" y="68" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="800">MOTO</text>
          {/* Pass through on right side */}
          <path d="M92 56 Q165 22 232 54" fill="none" stroke="#d97706" strokeWidth="2.8" markerEnd="url(#k-arr)" />
          <circle cx="246" cy="64" r="16" fill="#4338ca" />
          <text x="246" y="68" textAnchor="middle" fill="#fff" fontSize="7.5" fontWeight="800">GIRO</text>
          <text x="150" y="108" textAnchor="middle" fill="#1e293b" fontSize="8.5" fontWeight="800">
            Shōmen final → Pasa por su derecha (Nukeru) → Gira en Zanshin
          </text>
        </>
      )}
    </svg>
  );
};

export const KirikaeshiGuide: React.FC = () => {
  const [role, setRole] = useState<RoleType>('kakarite');
  const [stepIdx, setStepIdx] = useState(0);
  const [playingRhythm, setPlayingRhythm] = useState(false);
  const [activeBeat, setActiveBeat] = useState<number | null>(null);
  const [zoomFlow, setZoomFlow] = useState(false);
  const timerRef = useRef<number | null>(null);

  const stopRhythm = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setPlayingRhythm(false);
    setActiveBeat(null);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, []);

  const toggleRhythm = () => {
    if (playingRhythm) {
      stopRhythm();
      return;
    }
    setPlayingRhythm(true);
    let i = 0;
    setActiveBeat(0);
    playBeatTone(true);

    timerRef.current = window.setInterval(() => {
      i += 1;
      if (i >= RHYTHM_BEATS.length) {
        stopRhythm();
        return;
      }
      setActiveBeat(i);
      playBeatTone(i === 4 || i === 8);
    }, 520);
  };

  const current = KIRIKAESHI_STEPS[stepIdx] ?? KIRIKAESHI_STEPS[0];

  return (
    <div className="space-y-4">
      {/* Header card with full bogu illustration */}
      <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Kirikaeshi (切り返し)
            </h2>
            <p className="text-xs text-slate-500">
              El ejercicio completo de inicio/fin de clase: Shōmen + Tai-atari + 4 adelante + 5 atrás.
            </p>
          </div>
          <SpeakButton kana="きりかえし" label="Oír" />
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
          <img
            src="./images/waza-kirikaeshi.webp"
            alt="Kirikaeshi con bōgu"
            className="mx-auto h-40 w-full object-contain sm:h-44"
          />
        </div>

        {/* Role switch */}
        <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setRole('kakarite')}
            className={`rounded-lg py-1.5 text-xs font-bold transition ${
              role === 'kakarite'
                ? 'bg-white text-indigo-700 shadow-sm'
                : 'text-slate-600'
            }`}
          >
            Kakarite (tú atacas)
          </button>
          <button
            type="button"
            onClick={() => setRole('motodachi')}
            className={`rounded-lg py-1.5 text-xs font-bold transition ${
              role === 'motodachi'
                ? 'bg-white text-indigo-700 shadow-sm'
                : 'text-slate-600'
            }`}
          >
            Motodachi (tú recibes)
          </button>
        </div>
      </div>

      {/* Interactive 5-Step Walkthrough */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {KIRIKAESHI_STEPS.map((s, i) => (
              <button
                key={s.number}
                type="button"
                onClick={() => setStepIdx(i)}
                className={`h-7 w-7 rounded-full text-xs font-extrabold transition ${
                  i === stepIdx
                    ? 'bg-indigo-700 text-white'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                {s.number}
              </button>
            ))}
          </div>
          <span className="text-[11px] font-bold text-slate-400">
            Paso {stepIdx + 1} / {KIRIKAESHI_STEPS.length}
          </span>
        </div>

        <KirikaeshiStepSvg mode={current.svgMode} />

        <div>
          <h3 className="text-sm font-extrabold text-slate-900">
            {current.title}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-700">
            {role === 'kakarite' ? current.kakarite : current.motodachi}
          </p>
          <div className="mt-2 rounded-xl bg-amber-50 px-3 py-2 text-[11px] text-amber-950">
            💡 {current.tip}
          </div>
        </div>

        <div className="flex items-center justify-between pt-1">
          <button
            type="button"
            disabled={stepIdx === 0}
            onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700 disabled:opacity-40"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            Anterior
          </button>
          <button
            type="button"
            disabled={stepIdx === KIRIKAESHI_STEPS.length - 1}
            onClick={() =>
              setStepIdx((i) => Math.min(KIRIKAESHI_STEPS.length - 1, i + 1))
            }
            className="inline-flex items-center gap-1 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-bold text-white disabled:opacity-40"
          >
            Siguiente
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive 4 + 5 Sayū-men Rhythm Simulator */}
      <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/40 p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-xs font-extrabold text-slate-900">
              Simulador de ritmo Sayū-men (4 + 5)
            </div>
            <div className="text-[11px] text-slate-500">
              Pulsa play o toca cada golpe para sentir el compás izquierda/derecha
            </div>
          </div>
          <button
            type="button"
            onClick={toggleRhythm}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold text-white transition active:scale-95 ${
              playingRhythm ? 'bg-rose-600' : 'bg-indigo-700'
            }`}
          >
            {playingRhythm ? (
              <Pause className="h-3.5 w-3.5" />
            ) : (
              <Play className="h-3.5 w-3.5" />
            )}
            {playingRhythm ? 'Parar' : 'Escuchar ritmo'}
          </button>
        </div>

        <div className="space-y-2">
          <div>
            <div className="mb-1 text-[10px] font-bold uppercase tracking-wider text-indigo-700">
              Avanzando (4 golpes)
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {RHYTHM_BEATS.slice(0, 4).map((b, idx) => {
                const active = activeBeat === idx;
                return (
                  <button
                    key={b.num}
                    type="button"
                    onClick={() => {
                      setActiveBeat(idx);
                      playBeatTone(idx === 0);
                    }}
                    className={`rounded-xl border py-2 text-center text-xs font-bold transition ${
                      active
                        ? 'border-amber-500 bg-amber-100 text-amber-950 scale-105 shadow-sm'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    <div className="text-sm font-black">{b.num}</div>
                    <div className="text-[10px]">
                      {b.side === 'izq' ? '↙ Izq' : '↘ Der'}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="mb-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Retrocediendo (5 golpes)
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {RHYTHM_BEATS.slice(4).map((b, relIdx) => {
                const idx = relIdx + 4;
                const active = activeBeat === idx;
                return (
                  <button
                    key={b.num}
                    type="button"
                    onClick={() => {
                      setActiveBeat(idx);
                      playBeatTone(idx === 4 || idx === 8);
                    }}
                    className={`rounded-xl border py-2 text-center text-xs font-bold transition ${
                      active
                        ? 'border-indigo-600 bg-indigo-600 text-white scale-105 shadow-sm'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    <div className="text-sm font-black">{b.num}</div>
                    <div className="text-[10px]">
                      {b.side === 'izq' ? '↙ Izq' : '↘ Der'}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      {/* Full Kirikaeshi Flow Diagram from manual */}
      <button
        type="button"
        onClick={() => setZoomFlow(true)}
        className="block w-full rounded-2xl border border-slate-200 bg-white p-3 text-center shadow-sm transition hover:border-indigo-300"
      >
        <div className="mb-1.5 flex items-center justify-between text-xs font-extrabold text-slate-800">
          <span>Esquema completo de Kirikaeshi</span>
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-indigo-600">
            <ZoomIn className="h-3 w-3" />
            Ampliar
          </span>
        </div>
        <img
          src="./images/guide-kirikaeshi-flow.webp"
          alt="Esquema completo de Kirikaeshi"
          loading="lazy"
          className="mx-auto max-h-64 w-full object-contain"
        />
      </button>

      {zoomFlow && (
        <div
          onClick={() => setZoomFlow(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/75 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-3xl bg-white p-4 shadow-xl"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-extrabold text-slate-900">
                Secuencia completa · Kirikaeshi
              </span>
              <button
                type="button"
                onClick={() => setZoomFlow(false)}
                className="rounded-xl bg-slate-100 p-1.5 text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src="./images/guide-kirikaeshi-flow.webp"
              alt="Secuencia completa Kirikaeshi"
              className="mx-auto max-h-[82vh] w-full rounded-2xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
};
