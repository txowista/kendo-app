import React, { useEffect, useState } from 'react';
import { CheckCircle2, Circle, ChevronDown, ChevronUp } from 'lucide-react';
import { ETIQUETTE_GUIDES } from '../data/etiquette';
import { SpeakButton } from '../components/SpeakButton';
import { BoguDiagram, ShinaiDiagram } from '../components/diagrams/ShinaiBoguDiagram';
import { GearTyingGuide } from '../components/diagrams/GearTyingGuide';

interface EtiquetteViewProps {
  initialGuideId?: string;
  guideKey?: number;
}

export const EtiquetteView: React.FC<EtiquetteViewProps> = ({
  initialGuideId,
  guideKey = 0,
}) => {
  const [openId, setOpenId] = useState<string>(
    initialGuideId ?? ETIQUETTE_GUIDES[0].id
  );
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (initialGuideId) {
      setOpenId(initialGuideId);
    }
  }, [initialGuideId, guideKey]);

  const toggleCheck = (key: string) => {
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
          Etiqueta (Reihō) y Equipo
        </h1>
        <p className="text-xs text-slate-500">
          Guías paso a paso para saludar, llevar el shinai y ponerte el bōgu sin dudar.
        </p>
      </div>

      <div className="space-y-3">
        {ETIQUETTE_GUIDES.map((guide) => {
          const isOpen = openId === guide.id;
          return (
            <div
              key={guide.id}
              className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? '' : guide.id)}
                className="flex w-full items-center justify-between gap-2 p-4 text-left"
              >
                <div>
                  <div className="text-[11px] font-bold text-indigo-600">
                    {guide.japaneseTitle} · {guide.when}
                  </div>
                  <h2 className="mt-0.5 text-sm font-extrabold text-slate-900">
                    {guide.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">{guide.subtitle}</p>
                </div>
                {isOpen ? (
                  <ChevronUp className="h-4 w-4 shrink-0 text-slate-400" />
                ) : (
                  <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
                )}
              </button>

              {isOpen && (
                <div className="border-t border-slate-100 p-4 space-y-2.5">
                  {guide.image && (
                    <div className="overflow-hidden rounded-xl border border-slate-100 bg-white">
                      <img
                        src={guide.image}
                        alt={guide.title}
                        loading="lazy"
                        className="mx-auto h-44 w-full object-contain"
                      />
                    </div>
                  )}
                  {guide.diagram === 'shinai' && <ShinaiDiagram />}
                  {guide.diagram === 'bogu' && <BoguDiagram />}
                  {guide.diagram === 'gear-tying' && <GearTyingGuide />}
                  {guide.steps.map((step, idx) => {
                    const key = `${guide.id}-${idx}`;
                    const done = Boolean(checked[key]);
                    return (
                      <div
                        key={key}
                        onClick={() => toggleCheck(key)}
                        className={`cursor-pointer rounded-xl border p-3 transition ${
                          done
                            ? 'border-emerald-200 bg-emerald-50/50'
                            : 'border-slate-100 bg-slate-50'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-start gap-2">
                            {done ? (
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                            ) : (
                              <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" />
                            )}
                            <div>
                              <div className="text-xs font-extrabold text-slate-900">
                                {step.title}
                              </div>
                              {step.command && (
                                <div className="mt-0.5 text-[11px] font-bold text-indigo-700">
                                  Orden: {step.command}
                                </div>
                              )}
                            </div>
                          </div>
                          {step.kana && <SpeakButton kana={step.kana} />}
                        </div>
                        <p className="mt-1.5 pl-6 text-xs leading-relaxed text-slate-600">
                          {step.detail}
                        </p>
                      </div>
                    );
                  })}

                  {guide.tips && guide.tips.length > 0 && (
                    <div className="rounded-xl bg-amber-50 p-3 space-y-1 text-xs text-amber-950">
                      {guide.tips.map((tip) => (
                        <div key={tip}>💡 {tip}</div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
