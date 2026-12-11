import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  RefreshCw,
  ShieldCheck,
  Swords,
  Zap,
} from 'lucide-react';
import { KendoProvider, useKendoStore } from './store/useKendoStore';
import { TrainView, type VisualGuideTarget } from './views/TrainView';
import { DojoView, type DojoSection } from './views/DojoView';
import { KatasView } from './views/KatasView';
import { EtiquetteView } from './views/EtiquetteView';
import { applyPwaUpdate, subscribePwaUpdate } from './utils/pwaUpdate';

type MainTab = 'train' | 'dojo' | 'katas' | 'etiquette';

const NAV_ITEMS: [
  MainTab,
  string,
  string,
  React.ComponentType<{ className?: string }>,
][] = [
  ['train', 'Entrenar', 'Entrenar reflejos', Zap],
  ['dojo', 'Dojo', 'Diccionario del Dojo', BookOpen],
  ['katas', 'Katas', 'Nippon Kendo Kata', Swords],
  ['etiquette', 'Etiqueta', 'Etiqueta y Equipo', ShieldCheck],
];

const AppShell: React.FC = () => {
  const { toast } = useKendoStore();
  const [tab, setTab] = useState<MainTab>('train');
  const [needRefresh, setNeedRefresh] = useState(false);
  const [dojoSection, setDojoSection] = useState<DojoSection>('dictionary');
  const [dojoKey, setDojoKey] = useState(0);
  const [etiquetteGuideId, setEtiquetteGuideId] = useState<string | undefined>(
    undefined
  );
  const [etiquetteKey, setEtiquetteKey] = useState(0);

  useEffect(() => subscribePwaUpdate(setNeedRefresh), []);

  const handleOpenVisualGuide = (target: VisualGuideTarget) => {
    if (target === 'kamae') {
      setDojoSection('kamae');
      setDojoKey((k) => k + 1);
      setTab('dojo');
    } else if (target === 'kirikaeshi') {
      setDojoSection('kirikaeshi');
      setDojoKey((k) => k + 1);
      setTab('dojo');
    } else if (target === 'gear-tying') {
      setEtiquetteGuideId('gear-tying');
      setEtiquetteKey((k) => k + 1);
      setTab('etiquette');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Desktop Sidebar */}
      <aside className="hidden md:fixed md:inset-y-0 md:left-0 md:flex md:w-64 md:flex-col md:border-r md:border-slate-200 md:bg-white">
        <div className="flex items-center gap-2.5 border-b border-slate-100 px-5 py-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-700 text-white shadow-sm">
            <Swords className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-extrabold tracking-tight text-slate-900">
              Kendo Dojo
            </div>
            <div className="text-[11px] font-medium text-slate-400">
              Reflejos · Vocabulario · Katas
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {NAV_ITEMS.map(([key, _short, fullLabel, Icon]) => {
            const active = tab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                  active
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{fullLabel}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-100 p-4 text-[11px] text-slate-400">
          Modo offline activo · Progreso guardado en este dispositivo
        </div>
      </aside>

      {/* Main Content */}
      <div className="md:pl-64">
        {/* PWA Update Banner */}
        {needRefresh && (
          <div className="sticky top-0 z-40 border-b border-indigo-200 bg-indigo-600 px-4 py-2 text-white">
            <div className="mx-auto flex max-w-2xl items-center justify-between gap-2 text-xs font-semibold">
              <span>Hay una versión nueva disponible</span>
              <button
                type="button"
                onClick={applyPwaUpdate}
                className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-indigo-700 font-bold"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Actualizar
              </button>
            </div>
          </div>
        )}

        <main className="mx-auto max-w-2xl px-4 pb-24 pt-5 md:pb-10">
          {tab === 'train' && (
            <TrainView onOpenVisualGuide={handleOpenVisualGuide} />
          )}
          {tab === 'dojo' && (
            <DojoView initialSection={dojoSection} sectionKey={dojoKey} />
          )}
          {tab === 'katas' && <KatasView />}
          {tab === 'etiquette' && (
            <EtiquetteView
              initialGuideId={etiquetteGuideId}
              guideKey={etiquetteKey}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur pb-safe md:hidden">
        <div className="mx-auto grid max-w-2xl grid-cols-4">
          {NAV_ITEMS.map(([key, shortLabel, _full, Icon]) => {
            const active = tab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`flex flex-col items-center justify-center gap-0.5 py-2.5 text-[11px] font-semibold transition ${
                  active ? 'text-indigo-700' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Icon className={`h-5 w-5 ${active ? 'stroke-[2.25]' : ''}`} />
                <span>{shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Toast */}
      {toast && (
        <div className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4 md:left-64">
          <div className="rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-lg">
            {toast}
          </div>
        </div>
      )}
    </div>
  );
};

export function App() {
  return (
    <KendoProvider>
      <AppShell />
    </KendoProvider>
  );
}

export default App;
