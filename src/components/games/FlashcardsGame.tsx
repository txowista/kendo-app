import React, { useMemo, useState } from 'react';
import { ChevronLeft, RotateCw } from 'lucide-react';
import { KENDO_TERMS, TERM_CATEGORY_LABELS } from '../../data/terms';
import { useKendoStore, type AnswerQuality } from '../../store/useKendoStore';
import { SpeakButton } from '../SpeakButton';
import { FootworkDiagram } from '../diagrams/FootworkDiagram';
import type { TermCategory } from '../../types';

interface Props {
  onBack: () => void;
}

type DeckType = 'due' | 'level1' | 'level2' | 'category';

function isTallDiagram(src: string): boolean {
  return (
    src.includes('guide-hiki-') ||
    src.includes('guide-kote-nuki-') ||
    src.includes('guide-men-nuki-') ||
    src.includes('guide-kirikaeshi-flow') ||
    src.includes('guide-datotsu-bui') ||
    src.includes('guide-hakama')
  );
}

export const FlashcardsGame: React.FC<Props> = ({ onBack }) => {
  const { state, recordAnswer } = useKendoStore();
  const [deckType, setDeckType] = useState<DeckType>('due');
  const [selectedCat, setSelectedCat] = useState<TermCategory>('waza');
  const [flipped, setFlipped] = useState(false);
  const [cursor, setCursor] = useState(0);

  const deck = useMemo(() => {
    const now = Date.now();
    if (deckType === 'level1') {
      return KENDO_TERMS.filter((t) => t.level === 1);
    }
    if (deckType === 'level2') {
      return KENDO_TERMS.filter((t) => t.level === 2);
    }
    if (deckType === 'category') {
      return KENDO_TERMS.filter((t) => t.category === selectedCat);
    }
    // 'due': prioritize unseen or due items, fallback to Level 1
    const due = KENDO_TERMS.filter((t) => {
      const m = state.mastery[t.id];
      return !m || m.nextReviewAt <= now;
    }).sort((a, b) => {
      const ma = state.mastery[a.id]?.box ?? -1;
      const mb = state.mastery[b.id]?.box ?? -1;
      return a.level - b.level || ma - mb;
    });
    return due.length > 0 ? due : KENDO_TERMS.filter((t) => t.level === 1);
  }, [deckType, selectedCat, state.mastery]);

  const safeIndex = deck.length > 0 ? cursor % deck.length : 0;
  const term = deck[safeIndex];

  const handleRate = (quality: AnswerQuality) => {
    if (!term) return;
    recordAnswer(term.id, quality);
    setFlipped(false);
    setCursor((c) => c + 1);
  };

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
          {deck.length > 0 ? `${safeIndex + 1} / ${deck.length}` : '0 / 0'}
        </span>
      </div>

      {/* Deck picker */}
      <div className="flex flex-wrap gap-1.5">
        {(
          [
            ['due', 'Pendientes'],
            ['level1', 'Nivel 1'],
            ['level2', 'Waza / Combos'],
            ['category', 'Por tema'],
          ] as [DeckType, string][]
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => {
              setDeckType(k);
              setCursor(0);
              setFlipped(false);
            }}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
              deckType === k
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-white text-slate-600'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {deckType === 'category' && (
        <select
          value={selectedCat}
          onChange={(e) => {
            setSelectedCat(e.target.value as TermCategory);
            setCursor(0);
            setFlipped(false);
          }}
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700"
        >
          {(Object.keys(TERM_CATEGORY_LABELS) as TermCategory[]).map((cat) => (
            <option key={cat} value={cat}>
              {TERM_CATEGORY_LABELS[cat]}
            </option>
          ))}
        </select>
      )}

      {term && (
        <>
          <div
            onClick={() => setFlipped((f) => !f)}
            className="min-h-[250px] cursor-pointer rounded-3xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between transition active:scale-[0.99]"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-600">
                {TERM_CATEGORY_LABELS[term.category]}
              </span>
              <SpeakButton kana={term.kana} />
            </div>

            {!flipped ? (
              <div className="my-6 text-center">
                <div className="text-3xl font-black text-slate-900">
                  {term.romaji}
                </div>
                <div className="mt-2 text-sm text-slate-400">
                  {term.kanji ? `${term.kanji} · ` : ''}
                  {term.kana}
                </div>
                <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600">
                  <RotateCw className="h-3.5 w-3.5" />
                  Toca la tarjeta para ver qué hacer en el dojo
                </div>
              </div>
            ) : (
              <div className="my-4 space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  {term.romaji} · {term.shortMeaning}
                </div>
                <p className="text-sm font-semibold leading-relaxed text-slate-900">
                  {term.dojoAction}
                </p>
                {term.breakdown && (
                  <div className="rounded-xl bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-800">
                    Desglose: {term.breakdown}
                  </div>
                )}
                {term.tip && (
                  <div className="rounded-xl bg-amber-50 px-3 py-1.5 text-xs text-amber-900">
                    💡 {term.tip}
                  </div>
                )}
                {term.footworkDiagram && (
                  <div className="pt-1">
                    <FootworkDiagram type={term.footworkDiagram} compact />
                  </div>
                )}
                {term.image && (
                  <div className="overflow-hidden rounded-xl border border-slate-100 bg-white p-1.5">
                    <img
                      src={term.image}
                      alt={term.romaji}
                      className={`mx-auto w-full object-contain ${
                        isTallDiagram(term.image) ? 'max-h-64' : 'max-h-40'
                      }`}
                    />
                  </div>
                )}
              </div>
            )}

            <div className="text-center text-[11px] text-slate-400">
              Nivel dominio: {state.mastery[term.id]?.box ?? 0}/4
            </div>
          </div>

          {flipped ? (
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleRate('again')}
                className="rounded-2xl border border-rose-200 bg-rose-50 py-3 text-xs font-extrabold text-rose-700 active:scale-95"
              >
                No la sabía
              </button>
              <button
                type="button"
                onClick={() => handleRate('hard')}
                className="rounded-2xl border border-amber-200 bg-amber-50 py-3 text-xs font-extrabold text-amber-800 active:scale-95"
              >
                Dudé
              </button>
              <button
                type="button"
                onClick={() => handleRate('good')}
                className="rounded-2xl border border-emerald-200 bg-emerald-50 py-3 text-xs font-extrabold text-emerald-800 active:scale-95"
              >
                ¡La clavé!
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setFlipped(true)}
              className="w-full rounded-2xl bg-slate-900 py-3 text-sm font-bold text-white active:scale-[0.99]"
            >
              Ver respuesta
            </button>
          )}
        </>
      )}
    </div>
  );
};
