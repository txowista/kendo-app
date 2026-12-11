import React, { useCallback, useEffect, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowLeftRight, ArrowRight, ArrowUp, BookImage, ChevronLeft, Eye, RotateCcw, Volume2, X } from 'lucide-react';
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
  const [showRefModal, setShowRefModal] = useState(false);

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
      return 'fill-indigo-50/90 stroke-indigo-500 hover:fill-indigo-200 cursor-pointer transition-colors';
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
          <div className="mb-2 flex items-center justify-between gap-2">
            <p className="text-[11px] font-medium text-slate-500">
              El compañero te mira de frente: <strong>su derecha (Migi)</strong> está a tu izquierda.
            </p>
            <button
              type="button"
              onClick={() => setShowRefModal(true)}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50 px-2 py-1 text-[10px] font-bold text-indigo-700 hover:bg-indigo-100"
            >
              <BookImage className="h-3 w-3" />
              Ver chuleta
            </button>
          </div>
          <div className="mx-auto max-w-[280px]">
            <svg viewBox="0 0 260 295" className="w-full h-auto select-none">
              {/* Perspective labels */}
              <text x="12" y="18" className="fill-slate-400 text-[9.5px] font-bold">
                SU DERECHA
              </text>
              <text x="180" y="18" className="fill-slate-400 text-[9.5px] font-bold">
                SU IZQUIERDA
              </text>

              {/* Shoulders / Kendōgi silhouette */}
              <path
                d="M52 126 Q72 106 130 106 Q188 106 208 126 L216 172 L44 172 Z"
                className="fill-indigo-950/15 stroke-slate-300"
                strokeWidth="1.5"
              />

              {/* Men-dare (shoulder flaps of Men) */}
              <path
                d="M84 62 Q78 96 62 118 L86 122 Q96 102 98 82 Z"
                className="fill-indigo-900/80 stroke-slate-700"
                strokeWidth="1.5"
              />
              <path
                d="M176 62 Q182 96 198 118 L174 122 Q164 102 162 82 Z"
                className="fill-indigo-900/80 stroke-slate-700"
                strokeWidth="1.5"
              />

              {/* Men outer dome */}
              <path
                d="M88 64 Q88 22 130 22 Q172 22 172 64 L168 96 Q130 106 92 96 Z"
                className="fill-indigo-950/90 stroke-slate-700"
                strokeWidth="1.8"
              />

              {/* Mengane (face grille) */}
              <rect
                x="104"
                y="50"
                width="52"
                height="40"
                rx="14"
                className="fill-slate-50 stroke-slate-600"
                strokeWidth="1.8"
              />
              <line x1="107" y1="60" x2="153" y2="60" className="stroke-slate-400" strokeWidth="1.4" />
              <line x1="105" y1="68" x2="155" y2="68" className="stroke-slate-400" strokeWidth="1.4" />
              <line x1="106" y1="76" x2="154" y2="76" className="stroke-slate-400" strokeWidth="1.4" />
              <line x1="110" y1="84" x2="150" y2="84" className="stroke-slate-400" strokeWidth="1.4" />
              <line x1="130" y1="51" x2="130" y2="89" className="stroke-slate-300" strokeWidth="1.4" />

              {/* Dō chest plate & Mune collar */}
              <rect
                x="72"
                y="120"
                width="116"
                height="110"
                rx="16"
                className="fill-slate-800 stroke-slate-900"
                strokeWidth="2"
              />
              <path
                d="M84 120 L176 120 L168 140 L92 140 Z"
                className="fill-indigo-950 stroke-indigo-700"
                strokeWidth="1.2"
              />

              {/* Tare belt & 3 panels */}
              <rect
                x="70"
                y="226"
                width="120"
                height="12"
                rx="4"
                className="fill-indigo-950 stroke-slate-700"
                strokeWidth="1.5"
              />
              <rect x="64" y="238" width="38" height="44" rx="5" className="fill-indigo-900/90 stroke-slate-700" strokeWidth="1.5" />
              <rect x="107" y="238" width="46" height="46" rx="5" className="fill-indigo-900/90 stroke-slate-700" strokeWidth="1.5" />
              <rect x="158" y="238" width="38" height="44" rx="5" className="fill-indigo-900/90 stroke-slate-700" strokeWidth="1.5" />

              {/* Subtle shinai center line in Chūdan */}
              <line
                x1="130"
                y1="204"
                x2="130"
                y2="134"
                className="stroke-amber-400/75"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <line
                x1="120"
                y1="190"
                x2="140"
                y2="190"
                className="stroke-amber-600/80"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* SHOMEN target (top center of Men) */}
              <g onClick={() => handleAnswer('shomen')}>
                <rect
                  x="108"
                  y="24"
                  width="44"
                  height="26"
                  rx="8"
                  strokeWidth="2.2"
                  className={targetZoneClass('shomen')}
                />
                <text
                  x="130"
                  y="40"
                  textAnchor="middle"
                  className="pointer-events-none fill-slate-900 text-[8.5px] font-extrabold"
                >
                  SHŌMEN
                </text>
              </g>

              {/* SAYU-MEN targets (left & right temples) */}
              <g onClick={() => handleAnswer('sayu-men')}>
                <path
                  d="M86 38 Q103 28 106 49 L96 63 Q82 54 86 38 Z"
                  strokeWidth="2.2"
                  className={targetZoneClass('sayu-men')}
                />
                <path
                  d="M174 38 Q157 28 154 49 L164 63 Q178 54 174 38 Z"
                  strokeWidth="2.2"
                  className={targetZoneClass('sayu-men')}
                />
                <text
                  x="76"
                  y="53"
                  textAnchor="end"
                  className="pointer-events-none fill-slate-600 text-[9px] font-bold"
                >
                  Sayū
                </text>
                <text
                  x="184"
                  y="53"
                  textAnchor="start"
                  className="pointer-events-none fill-slate-600 text-[9px] font-bold"
                >
                  Sayū
                </text>
              </g>

              {/* TSUKI target (Tsuki-dare throat flap) */}
              <g onClick={() => handleAnswer('tsuki')}>
                <path
                  d="M108 96 L152 96 L147 123 Q130 130 113 123 Z"
                  strokeWidth="2.2"
                  className={targetZoneClass('tsuki')}
                />
                <text
                  x="130"
                  y="114"
                  textAnchor="middle"
                  className="pointer-events-none fill-slate-900 text-[9px] font-extrabold"
                >
                  TSUKI
                </text>
              </g>

              {/* MIGI-DO (opponent's right = left side of SVG) */}
              <g onClick={() => handleAnswer('migi-do')}>
                <rect
                  x="75"
                  y="144"
                  width="39"
                  height="78"
                  rx="10"
                  strokeWidth="2.2"
                  className={targetZoneClass('migi-do')}
                />
                <text
                  x="94.5"
                  y="186"
                  textAnchor="middle"
                  className="pointer-events-none fill-slate-900 text-[9px] font-extrabold"
                >
                  DŌ
                </text>
              </g>

              {/* GYAKU-DO / HIDARI-DO (opponent's left = right side of SVG) */}
              <g onClick={() => handleAnswer('gyaku-do')}>
                <rect
                  x="146"
                  y="144"
                  width="39"
                  height="78"
                  rx="10"
                  strokeWidth="2.2"
                  className={targetZoneClass('gyaku-do')}
                />
                <text
                  x="165.5"
                  y="181"
                  textAnchor="middle"
                  className="pointer-events-none fill-slate-900 text-[8.5px] font-extrabold"
                >
                  GYAKU
                </text>
                <text
                  x="165.5"
                  y="192"
                  textAnchor="middle"
                  className="pointer-events-none fill-slate-900 text-[8.5px] font-extrabold"
                >
                  DŌ
                </text>
              </g>

              {/* MIGI-KOTE (opponent's right wrist = left foreground) */}
              <g onClick={() => handleAnswer('migi-kote')}>
                <rect
                  x="16"
                  y="148"
                  width="48"
                  height="46"
                  rx="14"
                  strokeWidth="2.2"
                  className={targetZoneClass('migi-kote')}
                />
                <text
                  x="40"
                  y="169"
                  textAnchor="middle"
                  className="pointer-events-none fill-slate-900 text-[9px] font-extrabold"
                >
                  MIGI
                </text>
                <text
                  x="40"
                  y="180"
                  textAnchor="middle"
                  className="pointer-events-none fill-slate-900 text-[9px] font-extrabold"
                >
                  KOTE
                </text>
              </g>

              {/* Left kote (secondary non-target wrist) */}
              <rect
                x="196"
                y="154"
                width="46"
                height="40"
                rx="13"
                className="fill-indigo-950/80 stroke-slate-600"
                strokeWidth="1.5"
              />
              <text
                x="219"
                y="177"
                textAnchor="middle"
                className="pointer-events-none fill-slate-200 text-[7.5px] font-semibold"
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

      {/* Datotsu-bui reference modal */}
      {showRefModal && (
        <div
          onClick={() => setShowRefModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/75 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl bg-white p-4 shadow-xl"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-extrabold text-slate-900">
                Chuleta Datotsu-bui (zonas válidas)
              </span>
              <button
                type="button"
                onClick={() => setShowRefModal(false)}
                className="rounded-xl bg-slate-100 p-1.5 text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src="./images/guide-datotsu-bui.webp"
              alt="Zonas válidas de golpeo Datotsu-bui"
              className="mx-auto max-h-[70vh] w-full rounded-2xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
};
