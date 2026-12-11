import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { SpeakButton } from '../SpeakButton';

type GearTab = 'hakama' | 'men' | 'bogu';

interface TyingStep {
  title: string;
  kana: string;
  detail: string;
  tip: string;
  svgId: string;
  image?: string;
}

const STEPS_BY_TAB: Record<GearTab, TyingStep[]> = {
  hakama: [
    {
      title: 'Paso 1 · Kendōgi (solapa IZQUIERDA encima)',
      kana: 'けんどうぎ',
      detail:
        'Ata primero el cordón interior y cruza SIEMPRE el lado izquierdo encima del derecho (de tu pecho hacia tu derecha). Ata los cordones exteriores con un lazo limpio.',
      tip: 'Regla universal en artes marciales: izquierda sobre derecha (derecha encima solo se usa en funerales).',
      svgId: 'kendogi',
    },
    {
      title: 'Paso 2 · Hakama (cintas delanteras · Mae-himo)',
      kana: 'はかま',
      detail:
        'Sujeta la parte delantera a la altura de la cintura/ombligo, lleva las cintas largas adelante → atrás cruzándolas planas en la lumbar, vuelve delante y haz un nudo plano bajo el vientre.',
      tip: 'Alisa bien las cintas sin retorcerlas para que no se claven bajo el Tare.',
      svgId: 'hakama-front',
      image: './images/guide-hakama.webp',
    },
    {
      title: 'Paso 3 · Espalda y Koshi-ita (lengüeta Hera)',
      kana: 'こしいた',
      detail:
        'Sube la placa trasera rígida (Koshi-ita) apoyándola firme sobre tu cintura baja e introduce la lengüeta de plástico/bambú (Hera) entre las cintas cruzadas para que no baile.',
      tip: 'Si el Koshi-ita queda suelto, toda la parte trasera de la Hakama se cae al moverte.',
      svgId: 'hakama-back',
      image: './images/guide-hakama.webp',
    },
    {
      title: 'Paso 4 · Cintas traseras (Ushiro-himo) y remate',
      kana: 'うしろひも',
      detail:
        'Trae las cintas traseras hacia delante pasando por debajo del nudo delantero, haz un lazo plano (chō-musubi) centrado y mete las puntas sobrantes limpias hacia los lados.',
      tip: 'Revisa que el bajo de la Hakama quede justo a la altura de los tobillos (ni pisándolo ni demasiado corto).',
      svgId: 'hakama-tie',
      image: './images/guide-hakama.webp',
    },
  ],
  men: [
    {
      title: 'Paso 1 · Colocar el Tenugui (pañuelo)',
      kana: 'てぬぐい',
      detail:
        'Extiende el Tenugui sobre la frente cubriendo la línea del pelo, envuelve hacia atrás, cruza/ata en la nuca y esconde todas las puntas dentro.',
      tip: 'Si queda tela suelta atrás o en los ojos, te molestará cuando ya tengas puestos los Kote.',
      svgId: 'tenugui',
    },
    {
      title: 'Paso 2 · Encajar el Men (en Seiza)',
      kana: 'めん',
      detail:
        'Siéntate en Seiza, mete primero la barbilla dentro del hueco inferior (Ago), empuja el casco hacia atrás acomodando la cabeza y estira la solapa trasera sin arrugas.',
      tip: 'Comprueba que miras cómodo por el hueco ancho entre las barras del Mengane.',
      svgId: 'men-fit',
    },
    {
      title: 'Paso 3 · Pasar y cruzar los Men-himo',
      kana: 'めんひも',
      detail:
        'Pasa los cordones por los lados a la altura MEDIA de la rejilla (nunca bajando al cuello), crúzalos firmes en la nuca y haz el lazo detrás.',
      tip: 'Nunca aprietes por debajo de la nuca hacia la garganta: tira en línea recta hacia atrás.',
      svgId: 'men-cords',
    },
    {
      title: 'Paso 4 · Remate limpio de los cordones',
      kana: 'めんつけ',
      detail:
        'Iguala el largo de las lazadas y puntas (no deben colgar más de ~40 cm) y deja caer las solapas laterales (Men-dare) sobre los hombros.',
      tip: 'Un lazo flojo hace que el Men gire cuando te golpean en Sayū-men.',
      svgId: 'men-done',
    },
  ],
  bogu: [
    {
      title: 'Paso 1 · Tare (primero alrededor de la cintura)',
      kana: 'たれ',
      detail:
        'Centra el Tare con la solapa grande delante, rodea la cintura con los cordones (Waki-himo) pasando atrás y haz el lazo delante escondiéndolo bajo la solapa central.',
      tip: 'El Tare siempre va DEBAJO del Dō (se pone antes que el Dō).',
      svgId: 'tare',
    },
    {
      title: 'Paso 2 · Dō (cordones superiores en X)',
      kana: 'どう',
      detail:
        'Coloca el Dō sobre el pecho, pasa los dos cordones superiores cruzados en X por detrás del cuello/hombros y átalos a las anillas de cuero del pecho (Mune-chichigawa).',
      tip: 'El borde superior del Dō debe cubrir hasta la base del esternón sin chocar con la barbilla del Men.',
      svgId: 'do-top',
    },
    {
      title: 'Paso 3 · Dō (cordones laterales de cintura)',
      kana: 'どうひも',
      detail:
        'Ata los cordones inferiores de la cintura detrás de tu espalda con un lazo firme (Hanamusubi) para que el Dō quede pegado al torso.',
      tip: 'Si se quedan flojos, el peto gira al hacer Tai-atari o al recibir golpes en Dō.',
      svgId: 'do-waist',
    },
    {
      title: 'Paso 4 · Kote (regla de entrada y salida)',
      kana: 'こて',
      detail:
        'Ponerse: mete el Kote IZQUIERDO primero y el DERECHO después (metiendo la manga del kendōgi dentro). Quitarse: quita el DERECHO primero y el IZQUIERDO después.',
      tip: 'Así nunca te quedas torpe intentando atarte o ajustarte el Men con los dos guantes puestos.',
      svgId: 'kote',
    },
  ],
};

const TyingSvg: React.FC<{ svgId: string }> = ({ svgId }) => {
  return (
    <svg
      viewBox="0 0 280 155"
      className="mx-auto max-h-44 w-full h-auto rounded-xl border border-slate-100 bg-white"
    >
      <defs>
        <marker
          id={`arr-${svgId}`}
          markerWidth="6"
          markerHeight="6"
          refX="5"
          refY="3"
          orient="auto"
        >
          <path d="M0,0 L6,3 L0,6 Z" fill="#d97706" />
        </marker>
      </defs>

      {svgId === 'kendogi' && (
        <>
          <path
            d="M84 22 L112 16 L140 50 L168 16 L196 22 L212 88 L184 96 L180 60 L180 138 L100 138 L100 60 L96 96 L68 88 Z"
            fill="#312e81"
            stroke="#1e1b4b"
            strokeWidth="2"
          />
          {/* Right lapel underneath */}
          <line x1="165" y1="20" x2="112" y2="85" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 3" />
          {/* Left lapel ON TOP */}
          <line x1="115" y1="20" x2="168" y2="86" stroke="#f8fafc" strokeWidth="3" />
          <path d="M126 32 L160 74" stroke="#d97706" strokeWidth="2.5" markerEnd={`url(#arr-${svgId})`} />
          {/* Tie bow on right side of chest */}
          <circle cx="170" cy="88" r="5" fill="#d97706" />
          <text x="208" y="80" fontSize="9" fontWeight="800" fill="#b45309">
            Izq. encima
          </text>
          <text x="140" y="149" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#475569">
            Vista frontal (tu lado izquierdo pasa por encima)
          </text>
        </>
      )}

      {svgId === 'hakama-front' && (
        <>
          <path d="M88 26 L192 26 L204 140 L76 140 Z" fill="#312e81" stroke="#1e1b4b" strokeWidth="2" />
          {/* Pleats */}
          <line x1="114" y1="36" x2="108" y2="138" stroke="#4338ca" strokeWidth="1.5" />
          <line x1="140" y1="36" x2="140" y2="138" stroke="#4338ca" strokeWidth="1.5" />
          <line x1="166" y1="36" x2="172" y2="138" stroke="#4338ca" strokeWidth="1.5" />
          {/* Waistband & Mae-himo wrapping */}
          <rect x="86" y="26" width="108" height="14" rx="3" fill="#4338ca" stroke="#f8fafc" strokeWidth="1.5" />
          <path d="M86 33 Q62 38 72 52" fill="none" stroke="#d97706" strokeWidth="2.4" markerEnd={`url(#arr-${svgId})`} />
          <path d="M194 33 Q218 38 208 52" fill="none" stroke="#d97706" strokeWidth="2.4" markerEnd={`url(#arr-${svgId})`} />
          <circle cx="140" cy="40" r="6" fill="#d97706" />
          <text x="140" y="15" textAnchor="middle" fontSize="9" fontWeight="800" fill="#1e293b">
            Nudo delantero bajo el ombligo
          </text>
        </>
      )}

      {svgId === 'hakama-back' && (
        <>
          <path d="M90 44 L190 44 L202 140 L78 140 Z" fill="#312e81" stroke="#1e1b4b" strokeWidth="2" />
          {/* Crossed front straps behind back */}
          <line x1="92" y1="44" x2="188" y2="68" stroke="#d97706" strokeWidth="5" />
          <line x1="188" y1="44" x2="92" y2="68" stroke="#f59e0b" strokeWidth="5" />
          {/* Koshi-ita back plate */}
          <path d="M108 18 L172 18 L166 48 L114 48 Z" fill="#1e1b4b" stroke="#f8fafc" strokeWidth="2" />
          {/* Hera tab sliding down */}
          <rect x="135" y="46" width="10" height="26" rx="3" fill="#f8fafc" stroke="#d97706" strokeWidth="2" />
          <path d="M140 28 L140 66" stroke="#d97706" strokeWidth="2" markerEnd={`url(#arr-${svgId})`} />
          <text x="215" y="34" fontSize="9" fontWeight="800" fill="#1e293b">Koshi-ita</text>
          <text x="215" y="64" fontSize="8.5" fontWeight="700" fill="#b45309">Hera dentro</text>
        </>
      )}

      {svgId === 'hakama-tie' && (
        <>
          <path d="M88 26 L192 26 L204 140 L76 140 Z" fill="#312e81" stroke="#1e1b4b" strokeWidth="2" />
          <rect x="86" y="26" width="108" height="16" rx="3" fill="#4338ca" />
          {/* Bow */}
          <ellipse cx="127" cy="40" rx="11" ry="6" fill="none" stroke="#d97706" strokeWidth="3" />
          <ellipse cx="153" cy="40" rx="11" ry="6" fill="none" stroke="#d97706" strokeWidth="3" />
          <circle cx="140" cy="40" r="4.5" fill="#d97706" />
          <path d="M135 44 L120 62" stroke="#d97706" strokeWidth="2.5" />
          <path d="M145 44 L160 62" stroke="#d97706" strokeWidth="2.5" />
          <text x="140" y="15" textAnchor="middle" fontSize="9" fontWeight="800" fill="#b45309">
            Lazo plano centrado (esconde puntas a los lados)
          </text>
        </>
      )}

      {svgId === 'tenugui' && (
        <>
          {/* Head */}
          <circle cx="130" cy="78" r="44" fill="#f8fafc" stroke="#334155" strokeWidth="2.2" />
          {/* Tenugui wrap */}
          <path d="M86 64 Q130 34 174 64 L172 80 Q130 58 88 80 Z" fill="#312e81" stroke="#1e1b4b" strokeWidth="2" />
          <path d="M174 68 L206 78" stroke="#d97706" strokeWidth="2.5" markerEnd={`url(#arr-${svgId})`} />
          <text x="130" y="22" textAnchor="middle" fontSize="9" fontWeight="800" fill="#1e293b">
            Cubre frente y pelo · Ata y esconde puntas atrás
          </text>
          <circle cx="115" cy="86" r="2.5" fill="#334155" />
          <circle cx="145" cy="86" r="2.5" fill="#334155" />
        </>
      )}

      {svgId === 'men-fit' && (
        <>
          <path d="M98 44 Q98 16 140 16 Q182 16 182 44 L192 104 L168 104 L164 88 L116 88 L112 104 L88 104 Z" fill="#312e81" stroke="#1e1b4b" strokeWidth="2" />
          <rect x="116" y="34" width="48" height="36" rx="12" fill="#f8fafc" stroke="#334155" strokeWidth="2" />
          <line x1="118" y1="45" x2="162" y2="45" stroke="#64748b" strokeWidth="1.6" />
          <line x1="117" y1="53" x2="163" y2="53" stroke="#64748b" strokeWidth="1.6" />
          <line x1="118" y1="61" x2="162" y2="61" stroke="#64748b" strokeWidth="1.6" />
          {/* Chin arrow */}
          <path d="M140 124 L140 94" stroke="#d97706" strokeWidth="2.6" markerEnd={`url(#arr-${svgId})`} />
          <text x="140" y="138" textAnchor="middle" fontSize="9" fontWeight="800" fill="#b45309">
            1.º Encaja la barbilla aquí (Ago) y empuja atrás
          </text>
        </>
      )}

      {svgId === 'men-cords' && (
        <>
          {/* Side view of Men */}
          <path d="M92 40 Q116 14 164 26 L186 112 L152 114 L142 88 L98 86 Z" fill="#312e81" stroke="#1e1b4b" strokeWidth="2" />
          <rect x="90" y="42" width="24" height="36" rx="8" fill="#f8fafc" stroke="#334155" strokeWidth="2" />
          {/* Correct straight back cord */}
          <path d="M108 58 L206 62" stroke="#d97706" strokeWidth="3.5" markerEnd={`url(#arr-${svgId})`} />
          <circle cx="216" cy="62" r="6" fill="#d97706" />
          <text x="216" y="48" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#b45309">
            Lazo atrás
          </text>
          {/* Wrong downward cord */}
          <path d="M108 66 L156 122" stroke="#ef4444" strokeWidth="2" strokeDasharray="3 3" />
          <text x="164" y="136" fontSize="8" fontWeight="700" fill="#dc2626">
            ✕ No bajes al cuello
          </text>
        </>
      )}

      {svgId === 'men-done' && (
        <>
          {/* Back view of Men */}
          <path d="M96 36 Q140 14 184 36 L194 114 L156 116 L140 90 L124 116 L86 114 Z" fill="#312e81" stroke="#1e1b4b" strokeWidth="2" />
          {/* Bow at back */}
          <ellipse cx="127" cy="64" rx="12" ry="6" fill="none" stroke="#d97706" strokeWidth="3" />
          <ellipse cx="153" cy="64" rx="12" ry="6" fill="none" stroke="#d97706" strokeWidth="3" />
          <path d="M134 68 L124 106" stroke="#d97706" strokeWidth="2.8" />
          <path d="M146 68 L156 106" stroke="#d97706" strokeWidth="2.8" />
          <text x="140" y="138" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#475569">
            Vista trasera: puntas limpias máx. ~40 cm
          </text>
        </>
      )}

      {svgId === 'tare' && (
        <>
          <rect x="76" y="42" width="128" height="16" rx="4" fill="#312e81" stroke="#1e1b4b" strokeWidth="2" />
          <rect x="72" y="58" width="40" height="58" rx="5" fill="#312e81" stroke="#1e1b4b" strokeWidth="1.8" />
          <rect x="118" y="58" width="44" height="64" rx="5" fill="#4338ca" stroke="#1e1b4b" strokeWidth="1.8" />
          <rect x="168" y="58" width="40" height="58" rx="5" fill="#312e81" stroke="#1e1b4b" strokeWidth="1.8" />
          <ellipse cx="131" cy="50" rx="9" ry="5" fill="none" stroke="#d97706" strokeWidth="2.5" />
          <ellipse cx="149" cy="50" rx="9" ry="5" fill="none" stroke="#d97706" strokeWidth="2.5" />
          <text x="140" y="25" textAnchor="middle" fontSize="9" fontWeight="800" fill="#b45309">
            Ata delante y esconde bajo la solapa central
          </text>
        </>
      )}

      {svgId === 'do-top' && (
        <>
          {/* Back view of upper Dō X-straps */}
          <rect x="92" y="48" width="96" height="82" rx="14" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
          <path d="M106 48 Q140 16 174 48" fill="none" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="3 3" />
          <line x1="106" y1="54" x2="170" y2="26" stroke="#d97706" strokeWidth="3.5" />
          <line x1="174" y1="54" x2="110" y2="26" stroke="#f59e0b" strokeWidth="3.5" />
          <circle cx="140" cy="40" r="6" fill="#d97706" />
          <text x="140" y="146" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#475569">
            Cruza los cordones superiores en X por detrás
          </text>
        </>
      )}

      {svgId === 'do-waist' && (
        <>
          {/* Back view of waist cord */}
          <rect x="92" y="28" width="96" height="86" rx="14" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
          <line x1="76" y1="88" x2="204" y2="88" stroke="#d97706" strokeWidth="4" />
          <ellipse cx="130" cy="88" rx="9" ry="5" fill="none" stroke="#fef3c7" strokeWidth="2.5" />
          <ellipse cx="150" cy="88" rx="9" ry="5" fill="none" stroke="#fef3c7" strokeWidth="2.5" />
          <text x="140" y="136" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#475569">
            Ata los cordones laterales atrás con lazo firme
          </text>
        </>
      )}

      {svgId === 'kote' && (
        <>
          {/* Left Kote (1st) and Right Kote (2nd) */}
          <rect x="58" y="42" width="54" height="68" rx="16" fill="#312e81" stroke="#1e1b4b" strokeWidth="2" />
          <rect x="168" y="42" width="54" height="68" rx="16" fill="#312e81" stroke="#1e1b4b" strokeWidth="2" />
          <circle cx="85" cy="30" r="11" fill="#d97706" />
          <text x="85" y="34" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="800">1</text>
          <circle cx="195" cy="30" r="11" fill="#4338ca" />
          <text x="195" y="34" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="800">2</text>
          <text x="85" y="128" textAnchor="middle" fontSize="9" fontWeight="800" fill="#1e293b">IZQUIERDO</text>
          <text x="195" y="128" textAnchor="middle" fontSize="9" fontWeight="800" fill="#1e293b">DERECHO</text>
          <text x="140" y="146" textAnchor="middle" fontSize="8" fontWeight="700" fill="#b45309">
            Ponerse: 1→2 · Quitarse: 2→1
          </text>
        </>
      )}
    </svg>
  );
};

export const GearTyingGuide: React.FC = () => {
  const [tab, setTab] = useState<GearTab>('hakama');
  const [stepIdx, setStepIdx] = useState(0);
  const [zoomedSrc, setZoomedSrc] = useState<string | null>(null);

  const steps = STEPS_BY_TAB[tab];
  const current = steps[stepIdx] ?? steps[0];

  const handleTab = (next: GearTab) => {
    setTab(next);
    setStepIdx(0);
  };

  return (
    <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/40 p-3.5 space-y-3">
      <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-white p-1 border border-slate-200">
        {(
          [
            ['hakama', 'Kendōgi / Hakama'],
            ['men', 'Tenugui / Men'],
            ['bogu', 'Tare / Dō / Kote'],
          ] as [GearTab, string][]
        ).map(([k, label]) => (
          <button
            key={k}
            type="button"
            onClick={() => handleTab(k)}
            className={`rounded-lg py-1.5 text-[11px] font-bold transition ${
              tab === k
                ? 'bg-indigo-700 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Step Indicator */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {steps.map((s, i) => (
            <button
              key={s.svgId}
              type="button"
              onClick={() => setStepIdx(i)}
              className={`h-6 w-6 rounded-full text-[11px] font-extrabold transition ${
                i === stepIdx
                  ? 'bg-indigo-700 text-white'
                  : 'bg-white text-slate-500 border border-slate-200'
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
        <SpeakButton kana={current.kana} label="Oír" />
      </div>

      {current.image ? (
        <button
          type="button"
          onClick={() => setZoomedSrc(current.image!)}
          className="group relative block w-full overflow-hidden rounded-xl border border-slate-100 bg-white p-2 text-center hover:border-indigo-300"
        >
          <img
            src={current.image}
            alt={current.title}
            className="mx-auto max-h-72 w-full object-contain"
          />
          <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-indigo-600">
            <ZoomIn className="h-3 w-3" />
            Toca para ampliar
          </span>
        </button>
      ) : (
        <TyingSvg svgId={current.svgId} />
      )}

      {zoomedSrc && (
        <div
          onClick={() => setZoomedSrc(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/75 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-3xl bg-white p-4 shadow-xl"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-extrabold text-slate-900">
                Cómo atar la Hakama
              </span>
              <button
                type="button"
                onClick={() => setZoomedSrc(null)}
                className="rounded-xl bg-slate-100 p-1.5 text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src={zoomedSrc}
              alt="Cómo atar la Hakama"
              className="w-full rounded-2xl object-contain"
            />
          </div>
        </div>
      )}

      <div className="rounded-xl bg-white p-3 text-xs border border-indigo-100 space-y-1.5">
        <div className="font-extrabold text-slate-900">{current.title}</div>
        <p className="leading-relaxed text-slate-700">{current.detail}</p>
        <div className="rounded-lg bg-amber-50 px-2.5 py-1.5 text-[11px] text-amber-950">
          💡 {current.tip}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button
          type="button"
          disabled={stepIdx === 0}
          onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 disabled:opacity-40"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Anterior
        </button>
        <button
          type="button"
          disabled={stepIdx === steps.length - 1}
          onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))}
          className="inline-flex items-center gap-1 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-bold text-white disabled:opacity-40"
        >
          Siguiente
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
