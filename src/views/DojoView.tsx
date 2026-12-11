import React, { useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search, Sparkles, X, ZoomIn } from 'lucide-react';
import { KENDO_TERMS, TERM_CATEGORY_LABELS } from '../data/terms';
import { useKendoStore } from '../store/useKendoStore';
import { SpeakButton } from '../components/SpeakButton';
import { FootworkDiagram } from '../components/diagrams/FootworkDiagram';
import { KamaeGallery } from '../components/visuals/KamaeGallery';
import { KirikaeshiGuide } from '../components/diagrams/KirikaeshiGuide';
import type { TermCategory, TermLevel } from '../types';

const TALL_GUIDE_PATTERNS = [
  'guide-hiki-',
  'guide-kote-nuki-',
  'guide-men-nuki-',
  'guide-kirikaeshi-flow',
  'guide-datotsu-bui',
  'guide-hakama',
];

function isTallDiagram(src: string): boolean {
  return TALL_GUIDE_PATTERNS.some((p) => src.includes(p));
}

export type DojoSection = 'dictionary' | 'kamae' | 'kirikaeshi';

interface DojoViewProps {
  initialSection?: DojoSection;
  sectionKey?: number;
}

export const DojoView: React.FC<DojoViewProps> = ({
  initialSection = 'dictionary',
  sectionKey = 0,
}) => {
  const { state } = useKendoStore();
  const [section, setSection] = useState<DojoSection>(initialSection);
  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<'all' | TermLevel>('all');
  const [catFilter, setCatFilter] = useState<'all' | TermCategory>('all');
  const [showFormula, setShowFormula] = useState(false);
  const [zoomImage, setZoomImage] = useState<{ src: string; alt: string } | null>(
    null
  );

  useEffect(() => {
    setSection(initialSection);
  }, [initialSection, sectionKey]);

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KENDO_TERMS.filter((term) => {
      if (levelFilter !== 'all' && term.level !== levelFilter) return false;
      if (catFilter !== 'all' && term.category !== catFilter) return false;
      if (!q) return true;
      return (
        term.romaji.toLowerCase().includes(q) ||
        term.shortMeaning.toLowerCase().includes(q) ||
        term.dojoAction.toLowerCase().includes(q) ||
        (term.breakdown?.toLowerCase().includes(q) ?? false) ||
        term.kana.includes(q)
      );
    });
  }, [query, levelFilter, catFilter]);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
          Dojo · Diccionario y Guías
        </h1>
        <p className="text-xs text-slate-500">
          Palabra ↔ Qué haces en clase, galería de las 5 guardias y Kirikaeshi visual.
        </p>
      </div>

      {/* Section tabs */}
      <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-slate-200/70 p-1">
        {(
          [
            ['dictionary', 'Diccionario'],
            ['kamae', '5 Guardias'],
            ['kirikaeshi', 'Kirikaeshi'],
          ] as [DojoSection, string][]
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => setSection(k)}
            className={`rounded-xl py-2 text-xs font-bold transition ${
              section === k
                ? 'bg-white text-indigo-700 shadow-sm'
                : 'text-slate-600'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {section === 'kamae' ? (
        <KamaeGallery />
      ) : section === 'kirikaeshi' ? (
        <KirikaeshiGuide />
      ) : (
        <>

      {/* Collapsible Formula Cheat Sheet */}
      <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/70">
        <button
          type="button"
          onClick={() => setShowFormula((v) => !v)}
          className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left"
        >
          <span className="inline-flex items-center gap-2 text-xs font-extrabold text-indigo-900">
            <Sparkles className="h-4 w-4 text-indigo-600" />
            Cómo descifrar cualquier orden al vuelo
          </span>
          {showFormula ? (
            <ChevronUp className="h-4 w-4 text-indigo-600" />
          ) : (
            <ChevronDown className="h-4 w-4 text-indigo-600" />
          )}
        </button>

        {showFormula && (
          <div className="space-y-2 border-t border-indigo-200/60 px-4 py-3 text-xs text-indigo-950">
            <p className="leading-relaxed">
              Las órdenes de clase se montan combinando piezas sueltas:
            </p>
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              <div className="rounded-xl bg-white/80 p-2.5">
                <span className="font-bold text-indigo-700">1. Ritmo / Tiempos:</span>{' '}
                <strong>Ikkyodō</strong> (1), <strong>Ni-kyodō</strong> (2),{' '}
                <strong>San-kyodō</strong> (3), <strong>Haya-</strong> (rápido),{' '}
                <strong>Jōge-</strong> (amplio).
              </div>
              <div className="rounded-xl bg-white/80 p-2.5">
                <span className="font-bold text-indigo-700">2. Dirección:</span>{' '}
                <strong>Migi</strong> (der.), <strong>Hidari</strong> (izq.),{' '}
                <strong>Sayū</strong> (ambos lados), <strong>Mae</strong> /{' '}
                <strong>Ushiro</strong>.
              </div>
              <div className="rounded-xl bg-white/80 p-2.5">
                <span className="font-bold text-indigo-700">3. Blanco + Tipo:</span>{' '}
                <strong>Shōmen-uchi</strong> (golpe al frente),{' '}
                <strong>-suburi</strong> (al aire), <strong>-nuki-</strong> (esquiva),{' '}
                <strong>-suriage-</strong> (barrer arriba).
              </div>
              <div className="rounded-xl bg-white/80 p-2.5">
                <span className="font-bold text-indigo-700">Ejemplos reales:</span>{' '}
                <em>San-kyodō shōmen-uchi</em> = Shōmen en 3 tiempos.{' '}
                <em>Men-nuki-men</em> = esquivar su Men y dar Men.
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar término, p. ej. surikomi, kote, nuki, 3 tiempos..."
          className="w-full rounded-2xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
        />
      </div>

      {/* Level pills */}
      <div className="flex flex-wrap items-center gap-1.5">
        {(
          [
            ['all', 'Todos'],
            [1, 'Nivel 1 · Ahora'],
            [2, 'Nivel 2 · Waza y Combos'],
            [3, 'Nivel 3'],
          ] as ['all' | TermLevel, string][]
        ).map(([lvl, label]) => (
          <button
            key={String(lvl)}
            type="button"
            onClick={() => setLevelFilter(lvl)}
            className={`rounded-full px-3 py-1 text-xs font-bold transition ${
              levelFilter === lvl
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-white text-slate-600'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Category chips */}
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setCatFilter('all')}
          className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
            catFilter === 'all'
              ? 'bg-slate-900 text-white'
              : 'border border-slate-200 bg-white text-slate-600'
          }`}
        >
          Todas ({KENDO_TERMS.length})
        </button>
        {(Object.keys(TERM_CATEGORY_LABELS) as TermCategory[]).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCatFilter(cat)}
            className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
              catFilter === cat
                ? 'bg-slate-900 text-white'
                : 'border border-slate-200 bg-white text-slate-600'
            }`}
          >
            {TERM_CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>

      {/* Results count */}
      <div className="text-[11px] font-semibold text-slate-400">
        Mostrando {filteredTerms.length} términos
      </div>

      {/* Term Cards */}
      <div className="space-y-2.5">
        {filteredTerms.map((term) => {
          const box = state.mastery[term.id]?.box ?? 0;
          const dotColor =
            box >= 3
              ? 'bg-emerald-500'
              : box >= 1
                ? 'bg-amber-400'
                : 'bg-slate-300';

          return (
            <article
              key={term.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`h-2 w-2 rounded-full ${dotColor}`}
                      title={`Dominio: ${box}/4`}
                    />
                    <h3 className="text-base font-extrabold text-slate-900">
                      {term.romaji}
                    </h3>
                    <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-500">
                      N{term.level}
                    </span>
                  </div>
                  <div className="mt-0.5 text-xs text-slate-400">
                    {term.kanji ? `${term.kanji} · ` : ''}
                    {term.kana} · {TERM_CATEGORY_LABELS[term.category]}
                  </div>
                </div>
                <SpeakButton kana={term.kana} />
              </div>

              <div className="mt-2.5 text-xs font-bold text-indigo-700">
                {term.shortMeaning}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-700">
                <strong className="text-slate-900">En el dojo:</strong>{' '}
                {term.dojoAction}
              </p>

              {term.breakdown && (
                <div className="mt-2 inline-block rounded-lg bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-800">
                  {term.breakdown}
                </div>
              )}

              {term.tip && (
                <div className="mt-2 rounded-xl bg-amber-50/90 px-3 py-1.5 text-[11px] leading-relaxed text-amber-900">
                  💡 {term.tip}
                </div>
              )}

              {term.footworkDiagram && (
                <div className="mt-3">
                  <FootworkDiagram type={term.footworkDiagram} />
                </div>
              )}

              {term.image && (
                <button
                  type="button"
                  onClick={() =>
                    setZoomImage({ src: term.image!, alt: term.romaji })
                  }
                  className="mt-3 block w-full overflow-hidden rounded-xl border border-slate-100 bg-white p-2 text-center transition hover:border-indigo-300"
                >
                  <img
                    src={term.image}
                    alt={term.romaji}
                    loading="lazy"
                    className={`mx-auto w-full object-contain ${
                      isTallDiagram(term.image) ? 'max-h-[440px]' : 'h-44'
                    }`}
                  />
                  <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-indigo-600">
                    <ZoomIn className="h-3 w-3" />
                    Toca para ampliar
                  </span>
                </button>
              )}
            </article>
          );
        })}

        {filteredTerms.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-xs text-slate-500">
            No hay términos que coincidan con "{query}". Prueba otra palabra o quita los filtros.
          </div>
        )}
      </div>
        </>
      )}

      {/* Tap-to-zoom modal */}
      {zoomImage && (
        <div
          onClick={() => setZoomImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/75 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-3xl bg-white p-4 shadow-xl"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-extrabold text-slate-900">
                {zoomImage.alt}
              </span>
              <button
                type="button"
                onClick={() => setZoomImage(null)}
                className="rounded-xl bg-slate-100 p-1.5 text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src={zoomImage.src}
              alt={zoomImage.alt}
              className="mx-auto max-h-[78vh] w-full rounded-2xl object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
};
