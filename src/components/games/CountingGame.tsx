import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, Eye, Pause, Play, RotateCcw, Volume2 } from 'lucide-react';
import { JAPANESE_NUMBERS } from '../../data/numbers';
import { useKendoStore } from '../../store/useKendoStore';
import { playBeatTone, speakJapanese, stopJapaneseSpeech } from '../../utils/speech';
import { SpeakButton } from '../SpeakButton';
import type { JapaneseNumber } from '../../types';

interface Props {
  onBack: () => void;
}

type CountSubMode = 'quiz' | 'metronome';
type QuizRange = 10 | 20;
type QuizStyle = 'ja-to-num' | 'num-to-ja' | 'audio';
type MetronomePattern = '1-10' | '1-20' | 'san-kyodo' | 'ni-kyodo';
type SpeedKey = 'slow' | 'normal' | 'fast';

const SPEED_MS: Record<SpeedKey, { label: string; ms: number }> = {
  slow: { label: 'Lento', ms: 1300 },
  normal: { label: 'Normal', ms: 900 },
  fast: { label: 'Rápido', ms: 620 },
};

function buildQuestion(range: QuizRange, previousVal?: number) {
  const pool = JAPANESE_NUMBERS.filter((n) => n.value <= range);
  const candidates = previousVal
    ? pool.filter((n) => n.value !== previousVal)
    : pool;
  const target = candidates[Math.floor(Math.random() * candidates.length)];

  const distractors: JapaneseNumber[] = [];
  const rest = pool.filter((n) => n.value !== target.value);
  while (distractors.length < 3 && rest.length > 0) {
    const idx = Math.floor(Math.random() * rest.length);
    distractors.push(rest.splice(idx, 1)[0]);
  }

  const options = [target, ...distractors].sort(() => Math.random() - 0.5);
  return { target, options };
}

export const CountingGame: React.FC<Props> = ({ onBack }) => {
  const { state, recordPracticeRound, updateBestStreak } = useKendoStore();
  const [subMode, setSubMode] = useState<CountSubMode>('quiz');

  // Quiz state
  const [range, setRange] = useState<QuizRange>(10);
  const [quizStyle, setQuizStyle] = useState<QuizStyle>('ja-to-num');
  const [question, setQuestion] = useState(() => buildQuestion(10));
  const [pickedVal, setPickedVal] = useState<number | null>(null);
  const [streak, setStreak] = useState(0);

  // Metronome state
  const [pattern, setPattern] = useState<MetronomePattern>('1-10');
  const [speed, setSpeed] = useState<SpeedKey>('normal');
  const [useVoice, setUseVoice] = useState(true);
  const [running, setRunning] = useState(false);
  const [beatIndex, setBeatIndex] = useState(0);
  const timerRef = useRef<number | null>(null);

  const metronomeSequence = useMemo(() => {
    const maxN =
      pattern === '1-10'
        ? 10
        : pattern === '1-20'
          ? 20
          : pattern === 'san-kyodo'
            ? 3
            : 2;
    return JAPANESE_NUMBERS.filter((n) => n.value >= 1 && n.value <= maxN);
  }, [pattern]);

  useEffect(() => {
    if (
      subMode === 'quiz' &&
      state.preferences.audioEnabled &&
      (quizStyle === 'ja-to-num' || quizStyle === 'audio')
    ) {
      speakJapanese(question.target.kana, state.preferences.speechRate);
    }
  }, [
    subMode,
    question.target.kana,
    quizStyle,
    state.preferences.audioEnabled,
    state.preferences.speechRate,
  ]);

  const stopMetronome = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setRunning(false);
    stopJapaneseSpeech();
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      stopJapaneseSpeech();
    };
  }, []);

  const triggerBeat = useCallback(
    (idx: number) => {
      const item = metronomeSequence[idx % metronomeSequence.length];
      if (!item) return;
      playBeatTone(item.value === 1 || item.value === metronomeSequence.length);
      if (useVoice) {
        speakJapanese(item.kana, speed === 'fast' ? 1.18 : 1.0);
      }
    },
    [metronomeSequence, speed, useVoice]
  );

  useEffect(() => {
    if (!running) return;
    triggerBeat(beatIndex);
    const id = window.setInterval(() => {
      setBeatIndex((prev) => {
        const next = (prev + 1) % metronomeSequence.length;
        triggerBeat(next);
        return next;
      });
    }, SPEED_MS[speed].ms);
    timerRef.current = id;
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, speed, pattern, useVoice]);

  const nextQuizQuestion = useCallback(
    (newRange: QuizRange = range) => {
      setPickedVal(null);
      setQuestion((prev) => buildQuestion(newRange, prev.target.value));
    },
    [range]
  );

  const handleRangeChange = (r: QuizRange) => {
    setRange(r);
    setPickedVal(null);
    setQuestion(buildQuestion(r));
  };

  const handlePick = (val: number) => {
    if (pickedVal !== null) return;
    setPickedVal(val);
    const ok = val === question.target.value;
    recordPracticeRound(ok);
    if (ok) {
      const nextS = streak + 1;
      setStreak(nextS);
      updateBestStreak('number', nextS);
      playBeatTone(true);
    } else {
      setStreak(0);
      playBeatTone(false);
    }
  };

  const currentBeatItem =
    metronomeSequence[beatIndex % metronomeSequence.length] ?? JAPANESE_NUMBERS[0];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            stopMetronome();
            onBack();
          }}
          className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-sm font-semibold text-slate-600 hover:bg-slate-200/60"
        >
          <ChevronLeft className="h-4 w-4" />
          Volver
        </button>

        <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 tabular-nums">
          Racha: {streak} (Récord {state.stats.bestNumberStreak})
        </span>
      </div>

      {/* Mode tabs */}
      <div className="grid grid-cols-2 gap-2 rounded-2xl bg-slate-200/70 p-1">
        <button
          type="button"
          onClick={() => {
            stopMetronome();
            setSubMode('quiz');
          }}
          className={`rounded-xl py-2 text-xs font-bold transition ${
            subMode === 'quiz' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600'
          }`}
        >
          Quiz de números
        </button>
        <button
          type="button"
          onClick={() => setSubMode('metronome')}
          className={`rounded-xl py-2 text-xs font-bold transition ${
            subMode === 'metronome'
              ? 'bg-white text-indigo-700 shadow-sm'
              : 'text-slate-600'
          }`}
        >
          Ritmo de Suburi
        </button>
      </div>

      {subMode === 'quiz' ? (
        <>
          {/* Quiz controls */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex rounded-xl bg-white border border-slate-200 p-1 text-xs font-semibold">
              {([10, 20] as QuizRange[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => handleRangeChange(r)}
                  className={`rounded-lg px-2.5 py-1 ${
                    range === r ? 'bg-indigo-600 text-white' : 'text-slate-600'
                  }`}
                >
                  1–{r}
                </button>
              ))}
            </div>

            <div className="inline-flex rounded-xl bg-white border border-slate-200 p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setQuizStyle('ja-to-num')}
                className={`rounded-lg px-2 py-1 ${
                  quizStyle === 'ja-to-num' ? 'bg-slate-900 text-white' : 'text-slate-600'
                }`}
              >
                Japonés → Nº
              </button>
              <button
                type="button"
                onClick={() => setQuizStyle('num-to-ja')}
                className={`rounded-lg px-2 py-1 ${
                  quizStyle === 'num-to-ja' ? 'bg-slate-900 text-white' : 'text-slate-600'
                }`}
              >
                Nº → Japonés
              </button>
              <button
                type="button"
                onClick={() => setQuizStyle('audio')}
                className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 ${
                  quizStyle === 'audio' ? 'bg-amber-600 text-white' : 'text-slate-600'
                }`}
              >
                <Volume2 className="h-3 w-3" />
                Audio
              </button>
            </div>
          </div>

          {/* Prompt */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
            {quizStyle === 'audio' && pickedVal === null ? (
              <div className="flex flex-col items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    speakJapanese(question.target.kana, state.preferences.speechRate)
                  }
                  className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white shadow-sm active:scale-95"
                >
                  <Volume2 className="h-5 w-5" />
                  Escuchar número
                </button>
                <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                  <Eye className="h-3 w-3" /> Modo oído (sin texto)
                </span>
              </div>
            ) : quizStyle === 'num-to-ja' ? (
              <div>
                <div className="text-5xl font-black text-indigo-700 tabular-nums">
                  {question.target.value}
                </div>
                <div className="mt-1 text-xs text-slate-400">
                  ¿Cómo se dice este número en el conteo del dojo?
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-extrabold text-slate-900">
                    {question.target.romaji}
                  </span>
                  <SpeakButton kana={question.target.kana} />
                </div>
                <div className="mt-1 text-xs text-slate-400">
                  {question.target.kanji} · {question.target.kana}
                </div>
              </div>
            )}
          </div>

          {/* Options */}
          <div className="grid grid-cols-2 gap-3">
            {question.options.map((opt) => {
              const isTarget = opt.value === question.target.value;
              const isPicked = pickedVal === opt.value;
              let style =
                'border-slate-200 bg-white hover:border-indigo-400 text-slate-900';
              if (pickedVal !== null) {
                if (isTarget) {
                  style = 'border-emerald-500 bg-emerald-50 text-emerald-900';
                } else if (isPicked) {
                  style = 'border-rose-500 bg-rose-50 text-rose-900';
                } else {
                  style = 'border-slate-100 bg-slate-50 text-slate-400';
                }
              }

              return (
                <button
                  key={opt.value}
                  type="button"
                  disabled={pickedVal !== null}
                  onClick={() => handlePick(opt.value)}
                  className={`rounded-2xl border-2 p-4 text-center font-bold transition active:scale-95 ${style}`}
                >
                  {quizStyle === 'num-to-ja' ? (
                    <div>
                      <div className="text-lg">{opt.romaji}</div>
                      <div className="text-xs font-normal opacity-70">{opt.kana}</div>
                    </div>
                  ) : (
                    <div className="text-2xl tabular-nums">{opt.value}</div>
                  )}
                </button>
              );
            })}
          </div>

          {pickedVal !== null && (
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="text-xs text-slate-600">
                <strong className="text-slate-900">
                  {question.target.value} = {question.target.romaji}
                </strong>
                {question.target.altRomaji ? ` (o ${question.target.altRomaji})` : ''}
                {question.target.note ? ` · ${question.target.note}` : ''}
              </div>
              <button
                type="button"
                onClick={() => nextQuizQuestion()}
                className="shrink-0 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white"
              >
                Siguiente
              </button>
            </div>
          )}
        </>
      ) : (
        /* METRONOME / SUBURI COUNTER */
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-3">
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  ['1-10', 'Serie 1–10'],
                  ['1-20', 'Serie 1–20'],
                  ['san-kyodo', 'San-kyodō (1-2-3)'],
                  ['ni-kyodo', 'Ni-kyodō (1-2)'],
                ] as [MetronomePattern, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    stopMetronome();
                    setPattern(key);
                    setBeatIndex(0);
                  }}
                  className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                    pattern === key
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                      : 'border-slate-200 text-slate-600'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <div className="inline-flex rounded-xl bg-slate-100 p-1 text-xs font-semibold">
                {(Object.keys(SPEED_MS) as SpeedKey[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setSpeed(k)}
                    className={`rounded-lg px-2.5 py-1 ${
                      speed === k ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600'
                    }`}
                  >
                    {SPEED_MS[k].label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setUseVoice((v) => !v)}
                className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold ${
                  useVoice
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                <Volume2 className="h-3.5 w-3.5" />
                {useVoice ? 'Voz + tick' : 'Solo tick'}
              </button>
            </div>
          </div>

          {/* Big Animated Counter */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm">
            <div key={currentBeatItem.value} className="animate-beat">
              <div className="text-6xl font-black text-indigo-700 tabular-nums">
                {currentBeatItem.value}
              </div>
              <div className="mt-2 text-2xl font-extrabold uppercase tracking-wide text-slate-900">
                {currentBeatItem.romaji}
              </div>
              <div className="mt-1 text-sm text-slate-400">
                {currentBeatItem.kanji} · {currentBeatItem.kana}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  if (running) {
                    stopMetronome();
                  } else {
                    setRunning(true);
                  }
                }}
                className={`inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold text-white shadow-sm active:scale-95 ${
                  running ? 'bg-rose-600' : 'bg-indigo-600'
                }`}
              >
                {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {running ? 'Pausar' : 'Empezar conteo'}
              </button>

              <button
                type="button"
                onClick={() => {
                  stopMetronome();
                  setBeatIndex(0);
                }}
                className="rounded-2xl border border-slate-200 p-3 text-slate-600 hover:bg-slate-50"
                title="Volver a 1"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Quick 1-10 Reference Strip */}
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
              Chuleta rápida 1–10 (toca para escuchar)
            </div>
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
              {JAPANESE_NUMBERS.slice(0, 10).map((n) => (
                <button
                  key={n.value}
                  type="button"
                  onClick={() => speakJapanese(n.kana, state.preferences.speechRate)}
                  className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-2.5 py-2 text-left hover:border-indigo-300 active:scale-95"
                >
                  <span className="text-sm font-black text-indigo-700 tabular-nums">
                    {n.value}
                  </span>
                  <span className="text-xs font-bold text-slate-800">{n.romaji}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
