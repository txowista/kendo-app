import React, { useCallback, useEffect, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowLeftRight, ArrowRight, ArrowUp, ChevronLeft, Eye, RotateCcw, Volume2 } from 'lucide-react';
import { useKendoStore } from '../../store/useKendoStore';
import { playBeatTone, speakJapanese } from '../../utils/speech';
import { SpeakButton } from '../SpeakButton';

interface Props {
  onBack: () => void;
}

type SubMode = 'directions' | 'targets';

interface DirectionPrompt {
  id: string;
  romaji: string;
  kana: string;
  kanji: string;
  meaningEs: string;
  termId: string;
}

const DIRECTION_PROMPTS: DirectionPrompt[] = [
  { id: 'migi', romaji: 'Migi', kana: 'みぎ', kanji: '右', meaningEs: 'Derecha', termId: 'dir-migi' },
  { id: 'hidari', romaji: 'Hidari', kana: 'ひだり', kanji: '左', meaningEs: 'Izquierda', termId: 'dir-hidari' },
  { id: 'mae', romaji: 'Mae', kana: 'まえ', kanji: '前', meaningEs: 'Delante / Avanzar', termId: 'dir-mae' },
  { id: 'ushiro', romaji: 'Ushiro', kana: 'うしろ', kanji: '後ろ', meaningEs: 'Atrás / Retroceder', termId: 'dir-ushiro' },
  { id: 'sayu', romaji: 'Sayū', kana: 'さゆう', kanji: '左右', meaningEs: 'Izquierda y derecha alternando', termId: 'dir-sayu' },
];

interface TargetZonePrompt {
  id: 'shomen' | 'sayu-men' | 'migi-kote' | 'migi-do' | 'gyaku-do' | 'tsuki';
  romaji: string;
  kana: string;
  kanji: string;
  meaningEs: string;
  note: string;
  termId: string;
}

const TARGET_PROMPTS: TargetZonePrompt[] = [
  {
    id: 'shomen',
    romaji: 'Shōmen',
    kana: 'しょうめん',
    kanji: '正面',
    meaningEs: 'Centro superior de la cabeza (Men)',
    note: 'Corte recto vertical al centro del Men.',
    termId: 'kam-shomen',
  },
  {
    id: 'sayu-men',
    romaji: 'Sayū-men',
    kana: 'さゆうめん',
    kanji: '左右面',
    meaningEs: 'Sienes izquierda y derecha (~45°)',
    note: 'Las sienes laterales del Men (base del Kirikaeshi).',
    termId: 'kam-sayu-men',
  },
  {
    id: 'migi-kote',
    romaji: 'Migi-kote',
    kana: 'みぎこて',
    kanji: '右小手',
    meaningEs: 'Muñeca DERECHA del oponente',
    note: '¡Espejo! La muñeca derecha del oponente queda a TU izquierda al mirarlo de frente.',
    termId: 'kam-migi-kote',
  },
  {
    id: 'migi-do',
    romaji: 'Migi-dō',
    kana: 'みぎどう',
    kanji: '右胴',
    meaningEs: 'Costado DERECHO del Dō del oponente',
    note: 'Su costado derecho queda a TU izquierda al mirarlo de frente.',
    termId: 'kam-migi-do',
  },
  {
    id: 'gyaku-do',
    romaji: 'Gyaku-dō (Hidari-dō)',
    kana: 'ぎゃくどう',
    kanji: '逆胴',
    meaningEs: 'Costado IZQUIERDO del Dō del oponente',
    note: 'Dō inverso: su lado izquierdo queda a TU derecha al mirarlo de frente.',
    termId: 'kam-gyaku-do',
  },
  {
    id: 'tsuki',
    romaji: 'Tsuki',
    kana: 'つき',
    kanji: '突き',
    meaningEs: 'Garganta (Tsuki-dare)',
    note: 'Estocada recta al protector de la garganta.',
    termId: 'kam-tsuki',
  },
];

function pickRandom<T>(arr: T[], excludeId?: string): T {
  const pool = excludeId ? arr.filter((x) => (x as { id: string }).id !== excludeId) : arr;
  return pool[Math.floor(Math.random() * pool.length)];
}

export const TargetReflexGame: React.FC<Props> = ({ onBack }) => {
  const { state, recordAnswer, updateBestStreak } = useKendoStore();
  const [subMode, setSubMode] = useState<SubMode>('directions');
  const [audioOnly, setAudioOnly] = useState(false);

  const [dirPrompt, setDirPrompt] = useState<DirectionPrompt>(() =>
    pickRandom(DIRECTION_PROMPTS)
  );
  const [targetPrompt, setTargetPrompt] = useState<TargetZonePrompt>(() =>
    pickRandom(TARGET_PROMPTS)
  );

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [streak, setStreak] = useState(0);
  const [roundCount, setRoundCount] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);

  const activeKana = subMode === 'directions' ? dirPrompt.kana : targetPrompt.kana;

  useEffect(() => {
    if (state.preferences.audioEnabled) {
      speakJapanese(activeKana, state.preferences.speechRate);
    }
  }, [activeKana, state.preferences.audioEnabled, state.preferences.speechRate]);

  const nextPrompt = useCallback(
    (mode: SubMode) => {
      setSelectedId(null);
      setIsCorrect(null);
      if (mode === 'directions') {
        setDirPrompt((prev) => pickRandom(DIRECTION_PROMPTS, prev.id));
      } else {
        setTargetPrompt((prev) => pickRandom(TARGET_PROMPTS, prev.id));
      }
    },
    []
  );

  const handleModeSwitch = (mode: SubMode) => {
    setSubMode(mode);
    setSelectedId(null);
    setIsCorrect(null);
  };

  const handleAnswer = (chosenId: string) => {
    if (selectedId !== null) return;

    const current = subMode === 'directions' ? dirPrompt : targetPrompt;
    const ok = chosenId === current.id;

    setSelectedId(chosenId);
    setIsCorrect(ok);
    setRoundCount((r) => r + 1);

    if (ok) {
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setCorrectCount((c) => c + 1);
      updateBestStreak('reflex', nextStreak);
      recordAnswer(current.termId, 'good');
      playBeatTone(true);
    } else {
      setStreak(0);
      recordAnswer(current.termId, 'again');
      playBeatTone(false);
    }
  };

  const resetSession = () => {
    setStreak(0);
    setRoundCount(0);
    setCorrectCount(0);
    nextPrompt(subMode);
  };

  const targetZoneClass = (zoneId: TargetZonePrompt['id']) => {
    if (selectedId === null) {
      return 'fill-indigo-100/80 stroke-indigo-500 hover:fill-indigo-200 cursor-pointer';
    }
    if (zoneId === targetPrompt.id) {
      return 'fill-emerald-400/90 stroke-emerald-700';
    }
    if (zoneId === selectedId && !isCorrect) {
      return 'fill-rose-400/90 stroke-rose-700';
    }
    return 'fill-slate-100 stroke-slate-300';
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-sm font-semibold text-slate-600 hover:bg-slate-200/60"
        >
          <ChevronLeft className="h-4 w-4" />
          Volver
        </button>

        <div className="flex items-center gap-2 text-xs font-semibold">
          <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-indigo-700 tabular-nums">
            Racha: {streak} (Récord {state.stats.bestReflexStreak})
          </span>
          <button
            type="button"
            onClick={resetSession}
            title="Reiniciar serie"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200/70"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Submode selector */}
      <div className="grid grid-cols-2 gap-2 rounded-2xl bg-slate-200/70 p-1">
        <button
          type="button"
          onClick={() => handleModeSwitch('directions')}
          className={`rounded-xl py-2 text-xs font-bold transition ${
            subMode === 'directions'
              ? 'bg-white text-indigo-700 shadow-sm'
              : 'text-slate-600'
          }`}
        >
          Direcciones (Migi / Hidari)
        </button>
        <button
          type="button"
          onClick={() => handleModeSwitch('targets')}
          className={`rounded-xl py-2 text-xs font-bold transition ${
            subMode === 'targets'
              ? 'bg-white text-indigo-700 shadow-sm'
              : 'text-slate-600'
          }`}
        >
          Zonas en Bōgu (Espejo)
        </button>
      </div>

      {/* Prompt Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {roundCount > 0 ? `Aciertos: ${correctCount}/${roundCount}` : 'Toca el objetivo correcto'}
          </span>
          <button
            type="button"
            onClick={() => setAudioOnly((v) => !v)}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
              audioOnly
                ? 'bg-amber-100 text-amber-800'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            {audioOnly ? <Volume2 className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {audioOnly ? 'Solo audio' : 'Texto + audio'}
          </button>
        </div>

        <div className="mt-3 flex flex-col items-center text-center">
          {audioOnly && selectedId === null ? (
            <button
              type="button"
              onClick={() => speakJapanese(activeKana, state.preferences.speechRate)}
              className="flex items-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-sm active:scale-95"
            >
              <Volume2 className="h-5 w-5" />
              Escuchar orden del sensei
            </button>
          ) : (
            <div className="flex items-center gap-2.5">
              <div className="text-2xl font-extrabold tracking-tight text-slate-900">
                {subMode === 'directions' ? dirPrompt.romaji : targetPrompt.romaji}
              </div>
              <SpeakButton kana={activeKana} />
            </div>
          )}
          <div className="mt-1 text-xs text-slate-500">
            {audioOnly && selectedId === null
              ? 'Escucha sin mirar el texto y reacciona'
              : `${subMode === 'directions' ? dirPrompt.kanji : targetPrompt.kanji} · ${activeKana}`}
          </div>
        </div>
      </div>

      {/* Interactive Input Area */}
      {subMode === 'directions' ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="grid grid-cols-3 gap-2.5 max-w-xs mx-auto">
            <div />
            <button
              type="button"
              onClick={() => handleAnswer('mae')}
              disabled={selectedId !== null}
              className={`flex flex-col items-center justify-center rounded-2xl border-2 p-3.5 font-bold transition active:scale-95 ${
                selectedId === null
                  ? 'border-slate-200 bg-slate-50 hover:border-indigo-400'
                  : dirPrompt.id === 'mae'
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                    : selectedId === 'mae'
                      ? 'border-rose-500 bg-rose-50 text-rose-800'
                      : 'border-slate-100 bg-slate-50 opacity-50'
              }`}
            >
              <ArrowUp className="h-6 w-6" />
              <span className="mt-1 text-xs">Delante</span>
            </button>
            <div />

            <button
              type="button"
              onClick={() => handleAnswer('hidari')}
              disabled={selectedId !== null}
              className={`flex flex-col items-center justify-center rounded-2xl border-2 p-3.5 font-bold transition active:scale-95 ${
                selectedId === null
                  ? 'border-slate-200 bg-slate-50 hover:border-indigo-400'
                  : dirPrompt.id === 'hidari'
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                    : selectedId === 'hidari'
                      ? 'border-rose-500 bg-rose-50 text-rose-800'
                      : 'border-slate-100 bg-slate-50 opacity-50'
              }`}
            >
              <ArrowLeft className="h-6 w-6" />
              <span className="mt-1 text-xs">Izquierda</span>
            </button>

            <button
              type="button"
              onClick={() => handleAnswer('sayu')}
              disabled={selectedId !== null}
              className={`flex flex-col items-center justify-center rounded-2xl border-2 p-3.5 font-bold transition active:scale-95 ${
                selectedId === null
                  ? 'border-slate-200 bg-slate-50 hover:border-indigo-400'
                  : dirPrompt.id === 'sayu'
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                    : selectedId === 'sayu'
                      ? 'border-rose-500 bg-rose-50 text-rose-800'
                      : 'border-slate-100 bg-slate-50 opacity-50'
              }`}
            >
              <ArrowLeftRight className="h-6 w-6" />
              <span className="mt-1 text-xs">Izq ↔ Der</span>
            </button>

            <button
              type="button"
              onClick={() => handleAnswer('migi')}
              disabled={selectedId !== null}
              className={`flex flex-col items-center justify-center rounded-2xl border-2 p-3.5 font-bold transition active:scale-95 ${
                selectedId === null
                  ? 'border-slate-200 bg-slate-50 hover:border-indigo-400'
                  : dirPrompt.id === 'migi'
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                    : selectedId === 'migi'
                      ? 'border-rose-500 bg-rose-50 text-rose-800'
                      : 'border-slate-100 bg-slate-50 opacity-50'
              }`}
            >
              <ArrowRight className="h-6 w-6" />
              <span className="mt-1 text-xs">Derecha</span>
            </button>

            <div />
            <button
              type="button"
              onClick={() => handleAnswer('ushiro')}
              disabled={selectedId !== null}
              className={`flex flex-col items-center justify-center rounded-2xl border-2 p-3.5 font-bold transition active:scale-95 ${
                selectedId === null
                  ? 'border-slate-200 bg-slate-50 hover:border-indigo-400'
                  : dirPrompt.id === 'ushiro'
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                    : selectedId === 'ushiro'
                      ? 'border-rose-500 bg-rose-50 text-rose-800'
                      : 'border-slate-100 bg-slate-50 opacity-50'
              }`}
            >
              <ArrowDown className="h-6 w-6" />
              <span className="mt-1 text-xs">Atrás</span>
            </button>
            <div />
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="mb-2 text-center text-[11px] font-medium text-slate-500">
            El compañero te mira de frente: <strong>su derecha (Migi)</strong> está a tu izquierda.
          </p>
          <div className="mx-auto max-w-[270px]">
            <svg viewBox="0 0 260 285" className="w-full h-auto select-none">
              {/* Perspective labels */}
              <text x="14" y="20" className="fill-slate-400 text-[10px] font-semibold">
                SU DERECHA
              </text>
              <text x="176" y="20" className="fill-slate-400 text-[10px] font-semibold">
                SU IZQUIERDA
              </text>

              {/* Torso / Dō outline */}
              <rect
                x="72"
                y="112"
                width="116"
                height="118"
                rx="18"
                className="fill-slate-100 stroke-slate-300"
                strokeWidth="2"
              />
              {/* Tare skirt */}
              <path
                d="M72 225 L188 225 L196 272 L64 272 Z"
                className="fill-slate-200/70 stroke-slate-300"
                strokeWidth="2"
              />

              {/* Men base */}
              <ellipse
                cx="130"
                cy="64"
                rx="38"
                ry="42"
                className="fill-slate-100 stroke-slate-300"
                strokeWidth="2"
              />
              {/* Men grille lines */}
              <line x1="104" y1="62" x2="156" y2="62" className="stroke-slate-300" strokeWidth="1.5" />
              <line x1="102" y1="70" x2="158" y2="70" className="stroke-slate-300" strokeWidth="1.5" />
              <line x1="104" y1="78" x2="156" y2="78" className="stroke-slate-300" strokeWidth="1.5" />

              {/* SHOMEN target (top center of Men) */}
              <g onClick={() => handleAnswer('shomen')}>
                <rect
                  x="110"
                  y="24"
                  width="40"
                  height="28"
                  rx="8"
                  strokeWidth="2"
                  className={targetZoneClass('shomen')}
                />
                <text
                  x="130"
                  y="42"
                  textAnchor="middle"
                  className="pointer-events-none fill-slate-800 text-[9px] font-bold"
                >
                  SHŌMEN
                </text>
              </g>

              {/* SAYU-MEN targets (left & right temples) */}
              <g onClick={() => handleAnswer('sayu-men')}>
                <path
                  d="M90 36 Q104 28 107 48 L98 62 Q86 52 90 36 Z"
                  strokeWidth="2"
                  className={targetZoneClass('sayu-men')}
                />
                <path
                  d="M170 36 Q156 28 153 48 L162 62 Q174 52 170 36 Z"
                  strokeWidth="2"
                  className={targetZoneClass('sayu-men')}
                />
                <text
                  x="72"
                  y="53"
                  textAnchor="end"
                  className="pointer-events-none fill-slate-500 text-[9px] font-semibold"
                >
                  Sayū
                </text>
                <text
                  x="188"
                  y="53"
                  textAnchor="start"
                  className="pointer-events-none fill-slate-500 text-[9px] font-semibold"
                >
                  Sayū
                </text>
              </g>

              {/* TSUKI target (throat) */}
              <g onClick={() => handleAnswer('tsuki')}>
                <path
                  d="M110 98 L150 98 L145 124 Q130 130 115 124 Z"
                  strokeWidth="2"
                  className={targetZoneClass('tsuki')}
                />
                <text
                  x="130"
                  y="116"
                  textAnchor="middle"
                  className="pointer-events-none fill-slate-800 text-[9px] font-bold"
                >
                  TSUKI
                </text>
              </g>

              {/* MIGI-DO (opponent's right = left side of SVG) */}
              <g onClick={() => handleAnswer('migi-do')}>
                <rect
                  x="76"
                  y="138"
                  width="36"
                  height="74"
                  rx="10"
                  strokeWidth="2"
                  className={targetZoneClass('migi-do')}
                />
                <text
                  x="94"
                  y="178"
                  textAnchor="middle"
                  className="pointer-events-none fill-slate-800 text-[9px] font-bold"
                >
                  DŌ
                </text>
              </g>

              {/* GYAKU-DO / HIDARI-DO (opponent's left = right side of SVG) */}
              <g onClick={() => handleAnswer('gyaku-do')}>
                <rect
                  x="148"
                  y="138"
                  width="36"
                  height="74"
                  rx="10"
                  strokeWidth="2"
                  className={targetZoneClass('gyaku-do')}
                />
                <text
                  x="166"
                  y="174"
                  textAnchor="middle"
                  className="pointer-events-none fill-slate-800 text-[8.5px] font-bold"
                >
                  GYAKU
                </text>
                <text
                  x="166"
                  y="185"
                  textAnchor="middle"
                  className="pointer-events-none fill-slate-800 text-[8.5px] font-bold"
                >
                  DŌ
                </text>
              </g>

              {/* MIGI-KOTE (opponent's right wrist = left foreground) */}
              <g onClick={() => handleAnswer('migi-kote')}>
                <rect
                  x="18"
                  y="148"
                  width="46"
                  height="42"
                  rx="12"
                  strokeWidth="2"
                  className={targetZoneClass('migi-kote')}
                />
                <text
                  x="41"
                  y="167"
                  textAnchor="middle"
                  className="pointer-events-none fill-slate-800 text-[9px] font-bold"
                >
                  MIGI
                </text>
                <text
                  x="41"
                  y="178"
                  textAnchor="middle"
                  className="pointer-events-none fill-slate-800 text-[9px] font-bold"
                >
                  KOTE
                </text>
              </g>

              {/* Left kote (decorative non-target / secondary wrist) */}
              <rect
                x="196"
                y="156"
                width="44"
                height="36"
                rx="12"
                className="fill-slate-100 stroke-slate-300"
                strokeWidth="1.5"
              />
              <text
                x="218"
                y="177"
                textAnchor="middle"
                className="pointer-events-none fill-slate-400 text-[8px] font-semibold"
              >
                Hidari Kote
              </text>
            </svg>
          </div>
        </div>
      )}

      {/* Feedback Banner */}
      {selectedId !== null && (
        <div
          className={`rounded-2xl border p-4 ${
            isCorrect
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-rose-200 bg-rose-50 text-rose-900'
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="text-sm font-extrabold">
                {isCorrect ? '¡Bien reaccionado!' : 'Casi — revisa la referencia'}
              </div>
              <p className="mt-1 text-xs leading-relaxed">
                <strong>
                  {subMode === 'directions' ? dirPrompt.romaji : targetPrompt.romaji}
                </strong>{' '}
                ={' '}
                {subMode === 'directions'
                  ? dirPrompt.meaningEs
                  : `${targetPrompt.meaningEs}. ${targetPrompt.note}`}
              </p>
            </div>
            <button
              type="button"
              onClick={() => nextPrompt(subMode)}
              className="shrink-0 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white active:scale-95"
            >
              Siguiente
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
