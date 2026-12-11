import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookmarkCheck,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  Eye,
  EyeOff,
  HelpCircle,
  Sparkles,
  X,
  ZoomIn,
} from 'lucide-react';
import { KATA_COMMON_PROTOCOL, KENDO_KATAS } from '../data/katas';
import { useKendoStore } from '../store/useKendoStore';
import { SpeakButton } from '../components/SpeakButton';
import type { KendoKata } from '../types';

type RoleFocus = 'both' | 'shidachi' | 'uchidachi';

export const KatasView: React.FC = () => {
  const { state, toggleActiveKata } = useKendoStore();
  const [filterMode, setFilterMode] = useState<'mine' | 'all'>('mine');
  const [showProtocol, setShowProtocol] = useState(false);
  const [selectedKataId, setSelectedKataId] = useState<string | null>(null);

  // Detail state
  const [roleFocus, setRoleFocus] = useState<RoleFocus>('both');
  const [blindMode, setBlindMode] = useState(false);
  const [revealedCount, setRevealedCount] = useState(1);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [showSequence, setShowSequence] = useState(true);
  const [zoomSeqSrc, setZoomSeqSrc] = useState<string | null>(null);

  const visibleKatas = useMemo(() => {
    if (filterMode === 'all') return KENDO_KATAS;
    const active = KENDO_KATAS.filter((k) => state.activeKataIds.includes(k.id));
    return active.length > 0 ? active : KENDO_KATAS.slice(0, 2);
  }, [filterMode, state.activeKataIds]);

  const selectedKata: KendoKata | undefined = useMemo(
    () => KENDO_KATAS.find((k) => k.id === selectedKataId),
    [selectedKataId]
  );

  const openKata = (kata: KendoKata) => {
    setSelectedKataId(kata.id);
    setBlindMode(false);
    setRevealedCount(1);
    setShowQuiz(false);
    setQuizAnswers({});
  };

  if (selectedKata) {
    const isActive = state.activeKataIds.includes(selectedKata.id);

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setSelectedKataId(null)}
            className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-sm font-semibold text-slate-600 hover:bg-slate-200/60"
          >
            <ChevronLeft className="h-4 w-4" />
            Katas
          </button>

          <button
            type="button"
            onClick={() => toggleActiveKata(selectedKata.id)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
              isActive
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-white text-slate-600'
            }`}
          >
            <BookmarkCheck className="h-3.5 w-3.5" />
            {isActive ? 'En mis katas' : 'Añadir a mis katas'}
          </button>
        </div>

        {/* Kata Header */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700">
              {selectedKata.group === 'tachi' ? 'Tachi (Sable largo)' : 'Kodachi (Sable corto)'} · #{selectedKata.number}
            </span>
          </div>
          <h1 className="mt-2 text-lg font-extrabold text-slate-900">
            {selectedKata.japaneseName}
          </h1>
          <div className="text-xs font-semibold text-indigo-700">
            {selectedKata.titleEs}
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            {selectedKata.summary}
          </p>

          {selectedKata.image && (
            <div className="mt-3 overflow-hidden rounded-xl border border-slate-100 bg-white">
              <img
                src={selectedKata.image}
                alt={selectedKata.japaneseName}
                className="mx-auto h-44 w-full object-contain sm:h-52"
              />
            </div>
          )}

          {/* Initial Kamae */}
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-2.5 text-xs">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Uchidachi (inicia ataque)
              </div>
              <div className="mt-0.5 font-bold text-slate-800">
                {selectedKata.uchidachiKamae}
              </div>
            </div>
            <div className="rounded-xl bg-indigo-50/70 p-2.5 text-xs">
              <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-500">
                Shidachi (tú / responde)
              </div>
              <div className="mt-0.5 font-bold text-indigo-950">
                {selectedKata.shidachiKamae}
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-start gap-2 rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-950">
            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
            <span>{selectedKata.keyLesson}</span>
          </div>
        </div>

        {/* Controls: Role focus + Blind Recall Mode + Quiz toggle */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 text-xs font-semibold">
            {(
              [
                ['both', 'Ambos'],
                ['shidachi', 'Solo Shidachi'],
                ['uchidachi', 'Solo Uchidachi'],
              ] as [RoleFocus, string][]
            ).map(([r, label]) => (
              <button
                key={r}
                type="button"
                onClick={() => setRoleFocus(r)}
                className={`rounded-lg px-2.5 py-1 ${
                  roleFocus === r ? 'bg-slate-900 text-white' : 'text-slate-600'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setBlindMode((b) => !b);
                setRevealedCount(1);
                setShowQuiz(false);
              }}
              className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                blindMode
                  ? 'bg-indigo-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-700'
              }`}
            >
              {blindMode ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              Repaso ciego
            </button>

            <button
              type="button"
              onClick={() => setShowQuiz((q) => !q)}
              className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                showQuiz
                  ? 'bg-emerald-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-700'
              }`}
            >
              <HelpCircle className="h-3.5 w-3.5" />
              Mini-quiz ({selectedKata.quiz.length})
            </button>
          </div>
        </div>

        {/* Mini-Quiz */}
        {showQuiz ? (
          <div className="space-y-3">
            {selectedKata.quiz.map((q, qIdx) => {
              const picked = quizAnswers[q.id];
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div className="text-xs font-extrabold text-slate-900">
                    {qIdx + 1}. {q.question}
                  </div>
                  <div className="mt-2.5 space-y-1.5">
                    {q.options.map((opt, oIdx) => {
                      const isCorrect = oIdx === q.correctIndex;
                      const isPicked = picked === oIdx;
                      let cls =
                        'border-slate-200 bg-slate-50 text-slate-800 hover:border-indigo-400';
                      if (picked !== undefined) {
                        if (isCorrect) {
                          cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-bold';
                        } else if (isPicked) {
                          cls = 'border-rose-500 bg-rose-50 text-rose-900';
                        } else {
                          cls = 'border-slate-100 bg-slate-50 text-slate-400';
                        }
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={picked !== undefined}
                          onClick={() =>
                            setQuizAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                          }
                          className={`w-full rounded-xl border px-3 py-2 text-left text-xs transition ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {picked !== undefined && (
                    <p className="mt-2 text-[11px] leading-relaxed text-slate-600">
                      {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          /* Step-by-step sequence */
          <div className="space-y-2.5">
            {!blindMode && selectedKata.sequenceImage && (
              <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                <button
                  type="button"
                  onClick={() => setShowSequence((v) => !v)}
                  className="flex w-full items-center justify-between px-4 py-3 text-left"
                >
                  <div>
                    <div className="text-xs font-extrabold text-slate-900">
                      Secuencia completa paso a paso
                    </div>
                    <div className="text-[11px] text-slate-500">
                      Hakama negra = Uchidachi · Hakama blanca = Shidachi (tú)
                    </div>
                  </div>
                  {showSequence ? (
                    <ChevronUp className="h-4 w-4 text-slate-400" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-slate-400" />
                  )}
                </button>

                {showSequence && (
                  <div className="border-t border-slate-100 p-3">
                    <button
                      type="button"
                      onClick={() => setZoomSeqSrc(selectedKata.sequenceImage!)}
                      className="block w-full rounded-xl border border-slate-100 bg-white p-2 text-center hover:border-indigo-300"
                    >
                      <img
                        src={selectedKata.sequenceImage}
                        alt={`Secuencia ${selectedKata.japaneseName}`}
                        loading="lazy"
                        className="mx-auto max-h-[440px] w-full object-contain"
                      />
                      <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-indigo-600">
                        <ZoomIn className="h-3 w-3" />
                        Toca para ampliar
                      </span>
                    </button>
                  </div>
                )}
              </div>
            )}
            {selectedKata.steps.map((step, idx) => {
              const hidden = blindMode && idx >= revealedCount;
              if (hidden) {
                return (
                  <div
                    key={step.stepNumber}
                    className="rounded-2xl border border-dashed border-slate-300 bg-slate-100/70 p-4 text-center"
                  >
                    <div className="text-xs font-bold text-slate-500">
                      Paso {step.stepNumber} oculto · Intenta recordarlo mentalmente
                    </div>
                    {idx === revealedCount && (
                      <button
                        type="button"
                        onClick={() => setRevealedCount((c) => c + 1)}
                        className="mt-2 rounded-xl bg-indigo-600 px-4 py-1.5 text-xs font-bold text-white"
                      >
                        Revelar paso {step.stepNumber}
                      </button>
                    )}
                  </div>
                );
              }

              return (
                <div
                  key={step.stepNumber}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-indigo-700">
                      Paso {step.stepNumber} · {step.phase}
                    </span>
                    {step.kiai && (
                      <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-bold text-rose-700">
                        {step.kiai}
                      </span>
                    )}
                  </div>

                  <div className="mt-2.5 space-y-2 text-xs leading-relaxed">
                    {roleFocus !== 'shidachi' && (
                      <div className="rounded-xl bg-slate-50 p-2.5">
                        <span className="font-extrabold text-slate-700">Uchidachi: </span>
                        <span className="text-slate-700">{step.uchidachi}</span>
                      </div>
                    )}
                    {roleFocus !== 'uchidachi' && (
                      <div className="rounded-xl bg-indigo-50/60 p-2.5">
                        <span className="font-extrabold text-indigo-900">Shidachi: </span>
                        <span className="text-indigo-950">{step.shidachi}</span>
                      </div>
                    )}
                  </div>

                  {step.keyPoint && (
                    <div className="mt-2 text-[11px] font-semibold text-amber-800">
                      💡 {step.keyPoint}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Common mistakes */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-900">
            <AlertTriangle className="h-4 w-4 text-amber-500" />
            Errores frecuentes a vigilar
          </div>
          <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-600">
            {selectedKata.commonMistakes.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>

        {zoomSeqSrc && (
          <div
            onClick={() => setZoomSeqSrc(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/75 p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl bg-white p-4 shadow-xl"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-extrabold text-slate-900">
                  {selectedKata.japaneseName} · Secuencia
                </span>
                <button
                  type="button"
                  onClick={() => setZoomSeqSrc(null)}
                  className="rounded-xl bg-slate-100 p-1.5 text-slate-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <img
                src={zoomSeqSrc}
                alt={selectedKata.japaneseName}
                className="mx-auto max-h-[84vh] w-full rounded-2xl object-contain"
              />
            </div>
          </div>
        )}
      </div>
    );
  }

  // Kata list view
  const tachiList = visibleKatas.filter((k) => k.group === 'tachi');
  const kodachiList = visibleKatas.filter((k) => k.group === 'kodachi');

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
            Nippon Kendo Kata
          </h1>
          <p className="text-xs text-slate-500">
            Pasos verificados por rol (Uchidachi / Shidachi), repaso ciego y mini-quiz.
          </p>
        </div>
      </div>

      {/* Filter toggle */}
      <div className="grid grid-cols-2 gap-2 rounded-2xl bg-slate-200/70 p-1">
        <button
          type="button"
          onClick={() => setFilterMode('mine')}
          className={`rounded-xl py-2 text-xs font-bold transition ${
            filterMode === 'mine'
              ? 'bg-white text-indigo-700 shadow-sm'
              : 'text-slate-600'
          }`}
        >
          Mis katas ({state.activeKataIds.length})
        </button>
        <button
          type="button"
          onClick={() => setFilterMode('all')}
          className={`rounded-xl py-2 text-xs font-bold transition ${
            filterMode === 'all'
              ? 'bg-white text-indigo-700 shadow-sm'
              : 'text-slate-600'
          }`}
        >
          Todas las katas (10)
        </button>
      </div>

      {/* Common Tachiai Protocol */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
        <button
          type="button"
          onClick={() => setShowProtocol((v) => !v)}
          className="flex w-full items-center justify-between px-4 py-3 text-left"
        >
          <div>
            <div className="text-xs font-extrabold text-slate-900">
              Protocolo común (Tachiai, Sonkyo y Kamae-o-toku)
            </div>
            <div className="text-[11px] text-slate-500">
              Cómo entrar, saludar, desenvainar y cerrar entre katas
            </div>
          </div>
          {showProtocol ? (
            <ChevronUp className="h-4 w-4 text-slate-400" />
          ) : (
            <ChevronDown className="h-4 w-4 text-slate-400" />
          )}
        </button>

        {showProtocol && (
          <div className="space-y-3 border-t border-slate-100 p-4 text-xs">
            <div className="overflow-hidden rounded-xl border border-slate-100 bg-white">
              <img
                src="./images/reiho-sonkyo.webp"
                alt="Saludo y Sonkyo en Kata"
                loading="lazy"
                className="mx-auto h-36 w-full object-contain"
              />
            </div>
            {KATA_COMMON_PROTOCOL.opening.map((step) => (
              <div key={step.title} className="rounded-xl bg-slate-50 p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-900">{step.title}</span>
                  {step.kana && <SpeakButton kana={step.kana} />}
                </div>
                <p className="mt-1 leading-relaxed text-slate-600">{step.detail}</p>
              </div>
            ))}
            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-950">
              <strong>Entre kata y kata:</strong> {KATA_COMMON_PROTOCOL.betweenKatas}
            </div>
            {KATA_COMMON_PROTOCOL.closing.map((step) => (
              <div key={step.title} className="rounded-xl bg-slate-50 p-3">
                <div className="font-bold text-slate-900">{step.title}</div>
                <p className="mt-1 leading-relaxed text-slate-600">{step.detail}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Tachi Section */}
      {tachiList.length > 0 && (
        <div className="space-y-2">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
            Tachi no Kata (Sable largo · 1–7)
          </h2>
          {tachiList.map((kata) => {
            const active = state.activeKataIds.includes(kata.id);
            return (
              <button
                key={kata.id}
                type="button"
                onClick={() => openKata(kata)}
                className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 text-left shadow-sm transition hover:border-indigo-400 active:scale-[0.99]"
              >
                {kata.image && (
                  <img
                    src={kata.image}
                    alt={kata.japaneseName}
                    loading="lazy"
                    className="h-16 w-20 shrink-0 rounded-xl border border-slate-100 bg-white object-contain"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-indigo-700">
                      {kata.japaneseName}
                    </span>
                    {active && (
                      <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-700">
                        Activa
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 text-sm font-bold text-slate-900">
                    {kata.titleEs}
                  </div>
                  <p className="mt-1 text-xs text-slate-500 line-clamp-2">
                    {kata.summary}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Kodachi Section */}
      {kodachiList.length > 0 && (
        <div className="space-y-2">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
            Kodachi no Kata (Sable corto · 8–10)
          </h2>
          {kodachiList.map((kata) => {
            const active = state.activeKataIds.includes(kata.id);
            return (
              <button
                key={kata.id}
                type="button"
                onClick={() => openKata(kata)}
                className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 text-left shadow-sm transition hover:border-indigo-400 active:scale-[0.99]"
              >
                {kata.image && (
                  <img
                    src={kata.image}
                    alt={kata.japaneseName}
                    loading="lazy"
                    className="h-16 w-20 shrink-0 rounded-xl border border-slate-100 bg-white object-contain"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-indigo-700">
                      {kata.japaneseName}
                    </span>
                    {active && (
                      <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-700">
                        Activa
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 text-sm font-bold text-slate-900">
                    {kata.titleEs}
                  </div>
                  <p className="mt-1 text-xs text-slate-500 line-clamp-2">
                    {kata.summary}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
