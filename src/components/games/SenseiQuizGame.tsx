import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, Trophy, Volume2 } from 'lucide-react';
import { KENDO_TERMS } from '../../data/terms';
import { useKendoStore } from '../../store/useKendoStore';
import { playBeatTone, speakJapanese } from '../../utils/speech';
import { SpeakButton } from '../SpeakButton';
import type { KendoTerm } from '../../types';

interface Props {
  onBack: () => void;
}

type DeckFilter = 'level1' | 'level2' | 'all';
type QuizMode = 'ja-to-es' | 'es-to-ja' | 'audio';

interface QuizQuestion {
  target: KendoTerm;
  options: KendoTerm[];
}

function buildRound(deck: DeckFilter, count = 10): QuizQuestion[] {
  const pool =
    deck === 'level1'
      ? KENDO_TERMS.filter((t) => t.level === 1)
      : deck === 'level2'
        ? KENDO_TERMS.filter((t) => t.level === 2)
        : KENDO_TERMS;

  const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(count, pool.length));

  return shuffled.map((target) => {
    const sameGroup = pool.filter(
      (t) =>
        t.id !== target.id &&
        (t.quizDistractorGroup === target.quizDistractorGroup ||
          t.category === target.category)
    );
    const otherPool = pool.filter((t) => t.id !== target.id);
    const candidates = sameGroup.length >= 3 ? sameGroup : otherPool;
    const distractors = [...candidates]
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const options = [target, ...distractors].sort(() => Math.random() - 0.5);
    return { target, options };
  });
}

export const SenseiQuizGame: React.FC<Props> = ({ onBack }) => {
  const { state, recordAnswer } = useKendoStore();
  const [deck, setDeck] = useState<DeckFilter>('level1');
  const [mode, setMode] = useState<QuizMode>('ja-to-es');
  const [questions, setQuestions] = useState<QuizQuestion[]>(() => buildRound('level1'));
  const [index, setIndex] = useState(0);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const finished = index >= questions.length;
  const current = questions[index];

  useEffect(() => {
    if (
      !finished &&
      current &&
      state.preferences.audioEnabled &&
      (mode === 'ja-to-es' || mode === 'audio')
    ) {
      speakJapanese(current.target.kana, state.preferences.speechRate);
    }
  }, [
    finished,
    current,
    mode,
    state.preferences.audioEnabled,
    state.preferences.speechRate,
  ]);

  const startNewRound = (nextDeck: DeckFilter = deck) => {
    setQuestions(buildRound(nextDeck));
    setIndex(0);
    setPickedId(null);
    setScore(0);
  };

  const handleAnswer = (optId: string) => {
    if (pickedId !== null || !current) return;
    setPickedId(optId);
    const ok = optId === current.target.id;
    if (ok) {
      setScore((s) => s + 1);
      recordAnswer(current.target.id, 'good');
      playBeatTone(true);
    } else {
      recordAnswer(current.target.id, 'again');
      playBeatTone(false);
    }
  };

  const deckLabel = useMemo(() => {
    if (deck === 'level1') return 'Nivel 1 · Imprescindibles';
    if (deck === 'level2') return 'Nivel 2 · Waza y Combos';
    return 'Todo mezclado';
  }, [deck]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-sm font-semibold text-slate-600 hover:bg-slate-200/60"
        >
          <ChevronLeft className="h-4 w-4" />
          Volver
        </button>

        <span className="text-xs font-bold text-slate-500 tabular-nums">
          {finished ? 'Completado' : `Pregunta ${index + 1} / ${questions.length}`}
        </span>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl bg-white border border-slate-200 p-1 text-xs font-semibold">
          {(
            [
              ['level1', 'Nivel 1'],
              ['level2', 'Waza / Combos'],
              ['all', 'Todo'],
            ] as [DeckFilter, string][]
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                setDeck(k);
                startNewRound(k);
              }}
              className={`rounded-lg px-2.5 py-1 ${
                deck === k ? 'bg-indigo-600 text-white' : 'text-slate-600'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="inline-flex rounded-xl bg-white border border-slate-200 p-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setMode('ja-to-es')}
            className={`rounded-lg px-2 py-1 ${
              mode === 'ja-to-es' ? 'bg-slate-900 text-white' : 'text-slate-600'
            }`}
          >
            Japonés → Acción
          </button>
          <button
            type="button"
            onClick={() => setMode('es-to-ja')}
            className={`rounded-lg px-2 py-1 ${
              mode === 'es-to-ja' ? 'bg-slate-900 text-white' : 'text-slate-600'
            }`}
          >
            Acción → Japonés
          </button>
          <button
            type="button"
            onClick={() => setMode('audio')}
            className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 ${
              mode === 'audio' ? 'bg-amber-600 text-white' : 'text-slate-600'
            }`}
          >
            <Volume2 className="h-3 w-3" />
            Solo audio
          </button>
        </div>
      </div>

      {finished ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <Trophy className="h-6 w-6" />
          </div>
          <h3 className="mt-3 text-xl font-extrabold text-slate-900">
            Ronda terminada · {score}/{questions.length}
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Mazo: {deckLabel}. Las palabras falladas volverán antes en Tarjetas inteligentes.
          </p>
          <button
            type="button"
            onClick={() => startNewRound()}
            className="mt-5 rounded-2xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm active:scale-95"
          >
            Jugar otra ronda
          </button>
        </div>
      ) : (
        current && (
          <>
            {/* Question card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {mode === 'es-to-ja' ? '¿Qué grita el sensei?' : 'El sensei dice:'}
              </div>

              {mode === 'audio' && pickedId === null ? (
                <div className="mt-4 flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() =>
                      speakJapanese(current.target.kana, state.preferences.speechRate)
                    }
                    className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-bold text-white active:scale-95"
                  >
                    <Volume2 className="h-5 w-5" />
                    Escuchar orden
                  </button>
                  <p className="mt-2 text-xs text-slate-400">
                    Elige qué tienes que hacer al oírlo
                  </p>
                </div>
              ) : mode === 'es-to-ja' ? (
                <div className="mt-2">
                  <div className="text-base font-bold text-slate-900">
                    {current.target.shortMeaning}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    {current.target.dojoAction}
                  </p>
                </div>
              ) : (
                <div className="mt-2 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-2xl font-extrabold text-slate-900">
                      {current.target.romaji}
                    </div>
                    <div className="text-xs text-slate-400">
                      {current.target.kanji ?? ''} · {current.target.kana}
                    </div>
                  </div>
                  <SpeakButton kana={current.target.kana} size="md" label="Oír" />
                </div>
              )}
            </div>

            {/* Options */}
            <div className="space-y-2.5">
              {current.options.map((opt) => {
                const isTarget = opt.id === current.target.id;
                const isPicked = pickedId === opt.id;
                let style =
                  'border-slate-200 bg-white hover:border-indigo-400 text-slate-900';
                if (pickedId !== null) {
                  if (isTarget) {
                    style = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                  } else if (isPicked) {
                    style = 'border-rose-500 bg-rose-50 text-rose-950';
                  } else {
                    style = 'border-slate-100 bg-slate-50 text-slate-400';
                  }
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={pickedId !== null}
                    onClick={() => handleAnswer(opt.id)}
                    className={`w-full rounded-2xl border-2 p-3.5 text-left transition active:scale-[0.99] ${style}`}
                  >
                    {mode === 'es-to-ja' ? (
                      <div className="flex items-center justify-between">
                        <span className="text-base font-extrabold">{opt.romaji}</span>
                        <span className="text-xs opacity-70">{opt.kana}</span>
                      </div>
                    ) : (
                      <div>
                        <div className="text-sm font-bold">{opt.shortMeaning}</div>
                        <div className="mt-0.5 text-xs opacity-80 line-clamp-2">
                          {opt.dojoAction}
                        </div>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {pickedId !== null && (
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1 text-xs">
                    <div className="font-extrabold text-slate-900">
                      {current.target.romaji} — {current.target.shortMeaning}
                    </div>
                    {current.target.breakdown && (
                      <div className="inline-block rounded-lg bg-indigo-50 px-2 py-0.5 font-semibold text-indigo-700">
                        {current.target.breakdown}
                      </div>
                    )}
                    <p className="text-slate-600 leading-relaxed">
                      {current.target.dojoAction}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setPickedId(null);
                      setIndex((i) => i + 1);
                    }}
                    className="shrink-0 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white"
                  >
                    {index + 1 >= questions.length ? 'Ver resultado' : 'Siguiente'}
                  </button>
                </div>
              </div>
            )}
          </>
        )
      )}
    </div>
  );
};
