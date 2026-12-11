import React, { useState } from 'react';
import { ChevronDown, ChevronUp, X, ZoomIn } from 'lucide-react';
import { SpeakButton } from '../SpeakButton';

interface PartInfo {
  id: string;
  name: string;
  kana: string;
  summary: string;
  detail: string;
}

const SHINAI_PARTS: PartInfo[] = [
  {
    id: 'sakigawa',
    name: 'Sakigawa (Punta)',
    kana: 'さきがわ',
    summary: 'Funda de cuero blanca en la punta',
    detail:
      'La punta del shinai (Kensen). Úsala para amenazar la garganta/ojos del oponente y revisa que no esté rajada antes de entrenar.',
  },
  {
    id: 'monouchi',
    name: 'Monouchi (Zona válida de corte)',
    kana: 'ものうち',
    summary: 'Tercio superior entre Sakigawa y Nakayui',
    detail:
      'Solo los golpes con el Monouchi cuentan como Ippon válido. Si golpeas por debajo del Nakayui estás demasiado cerca.',
  },
  {
    id: 'nakayui',
    name: 'Nakayui (Cinta central)',
    kana: 'なかゆい',
    summary: 'Cinta de cuero atada a 1/3 de la punta',
    detail:
      'Marca el límite inferior del Monouchi y mantiene unidos los 4 listones de bambú.',
  },
  {
    id: 'tsuru',
    name: 'Tsuru (Cuerda / Lomo)',
    kana: 'つる',
    summary: 'Cuerda tensada arriba en Chūdan',
    detail:
      'Representa el LOMO no cortante de la katana. El filo real (Ha) es el lado opuesto a la cuerda.',
  },
  {
    id: 'tsuba',
    name: 'Tsuba (Guarda)',
    kana: 'つば',
    summary: 'Disco protector frente a la empuñadura',
    detail:
      'Protege los dedos y sirve de referencia para el pulgar izquierdo en Tai-tō y el cuerpo a cuerpo (Tsuba-zeriai).',
  },
  {
    id: 'tsuka',
    name: 'Tsuka (Empuñadura)',
    kana: 'つか',
    summary: 'Mango de cuero para ambas manos',
    detail:
      'Mano izquierda al final de la Tsuka (motor del corte) y mano derecha cerca de la Tsuba (guía relajada).',
  },
];

export const ShinaiDiagram: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('monouchi');
  const [zoomImg, setZoomImg] = useState<{ src: string; title: string } | null>(
    null
  );
  const [showDatotsu, setShowDatotsu] = useState(false);
  const active =
    SHINAI_PARTS.find((p) => p.id === selectedId) ?? SHINAI_PARTS[1];

  return (
    <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/40 p-3.5 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-extrabold text-slate-900">
          Componentes del Shinai
        </span>
        <SpeakButton kana={active.kana} label="Oír" />
      </div>

      <button
        type="button"
        onClick={() =>
          setZoomImg({
            src: './images/guide-shinai-parts.webp',
            title: 'Componentes del Shinai',
          })
        }
        className="block w-full overflow-hidden rounded-xl border border-slate-100 bg-white p-2 text-center hover:border-indigo-300"
      >
        <img
          src="./images/guide-shinai-parts.webp"
          alt="Componentes del Shinai"
          className="mx-auto w-full object-contain"
        />
        <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-indigo-600">
          <ZoomIn className="h-3 w-3" />
          Toca para ampliar
        </span>
      </button>

      {zoomImg && (
        <div
          onClick={() => setZoomImg(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/75 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-3xl bg-white p-4 shadow-xl"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-extrabold text-slate-900">
                {zoomImg.title}
              </span>
              <button
                type="button"
                onClick={() => setZoomImg(null)}
                className="rounded-xl bg-slate-100 p-1.5 text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src={zoomImg.src}
              alt={zoomImg.title}
              className="mx-auto max-h-[75vh] w-full rounded-2xl object-contain"
            />
          </div>
        </div>
      )}

      {/* Part pills */}
      <div className="flex flex-wrap gap-1">
        {SHINAI_PARTS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setSelectedId(p.id)}
            className={`rounded-lg px-2 py-1 text-[11px] font-bold transition ${
              selectedId === p.id
                ? 'bg-indigo-700 text-white'
                : 'bg-white text-slate-600 border border-slate-200'
            }`}
          >
            {p.name.split(' ')[0]}
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-white p-3 text-xs border border-indigo-100">
        <div className="font-extrabold text-indigo-800">{active.name}</div>
        <div className="mt-0.5 font-semibold text-slate-700">{active.summary}</div>
        <p className="mt-1 text-slate-600 leading-relaxed">{active.detail}</p>
      </div>

      {/* Collapsible Datotsu-bui target zones card */}
      <div className="rounded-xl border border-indigo-100 bg-white overflow-hidden">
        <button
          type="button"
          onClick={() => setShowDatotsu((v) => !v)}
          className="flex w-full items-center justify-between px-3 py-2 text-left text-xs font-extrabold text-slate-800"
        >
          <span>Zonas válidas de golpeo (Datotsu-bui)</span>
          {showDatotsu ? (
            <ChevronUp className="h-4 w-4 text-slate-400" />
          ) : (
            <ChevronDown className="h-4 w-4 text-slate-400" />
          )}
        </button>
        {showDatotsu && (
          <div className="border-t border-slate-100 p-2">
            <button
              type="button"
              onClick={() =>
                setZoomImg({
                  src: './images/guide-datotsu-bui.webp',
                  title: 'Zonas válidas de golpeo (Datotsu-bui)',
                })
              }
              className="block w-full text-center"
            >
              <img
                src="./images/guide-datotsu-bui.webp"
                alt="Zonas válidas de golpeo Datotsu-bui"
                loading="lazy"
                className="mx-auto max-h-64 w-full object-contain"
              />
              <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-indigo-600">
                <ZoomIn className="h-3 w-3" />
                Toca para ampliar
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const BOGU_PARTS: PartInfo[] = [
  {
    id: 'tare',
    name: '1.º Tare (Caderas)',
    kana: 'たれ',
    summary: 'Protector de cintura y muslos',
    detail:
      'Se ata primero alrededor de la cintura con un lazo firme y ordenado.',
  },
  {
    id: 'do',
    name: '2.º Dō (Peto)',
    kana: 'どう',
    summary: 'Coraza rígida del torso',
    detail:
      'Se coloca sobre el Tare cruzando los cordones superiores detrás del cuello y atando los laterales atrás.',
  },
  {
    id: 'tenugui',
    name: '3.º Tenugui (Pañuelo)',
    kana: 'てぬぐい',
    summary: 'Pañuelo en la cabeza bajo el Men',
    detail:
      'Recoge el sudor y el pelo sin dejar puntas sueltas antes de ponerte la careta.',
  },
  {
    id: 'men',
    name: '4.º Men (Careta)',
    kana: 'めん',
    summary: 'Casco con rejilla y protección de garganta',
    detail:
      'En Seiza: apoya desde la barbilla, estira la tela atrás y ata los cordones (himo) limpios detrás.',
  },
  {
    id: 'kote',
    name: '5.º Kote (Guantes)',
    kana: 'こて',
    summary: 'Guantes acolchados de antebrazo y muñeca',
    detail:
      'Ponerse: IZQUIERDO primero, DERECHO después. Quitarse: DERECHO primero, IZQUIERDO después.',
  },
];

export const BoguDiagram: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('men');
  const active =
    BOGU_PARTS.find((p) => p.id === selectedId) ?? BOGU_PARTS[3];

  const partFill = (id: string) =>
    selectedId === id ? '#4338ca' : '#312e81';

  return (
    <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/40 p-3.5 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-extrabold text-slate-900">
          Orden del Bōgu (toca una pieza)
        </span>
        <SpeakButton kana={active.kana} label="Oír" />
      </div>

      <div className="text-[11px] font-bold text-indigo-800 bg-white/80 rounded-lg px-2.5 py-1.5 border border-indigo-100">
        Orden al poner: 1. Tare → 2. Dō → 3. Tenugui → 4. Men → 5. Kote (Izq → Der)
      </div>

      <svg
        viewBox="0 0 240 225"
        className="mx-auto max-h-52 w-full h-auto select-none"
      >
        {/* Tenugui headband hint */}
        <path
          d="M94 24 Q120 12 146 24 L144 34 Q120 28 96 34 Z"
          fill={selectedId === 'tenugui' ? '#d97706' : '#cbd5e1'}
          stroke="#334155"
          strokeWidth="1.5"
          onClick={() => setSelectedId('tenugui')}
          className="cursor-pointer"
        />

        {/* Men */}
        <g onClick={() => setSelectedId('men')} className="cursor-pointer">
          <path
            d="M84 48 Q84 18 120 18 Q156 18 156 48 L166 86 L146 86 L142 74 L98 74 L94 86 L74 86 Z"
            fill={partFill('men')}
            stroke="#1e293b"
            strokeWidth="2"
          />
          <rect
            x="98"
            y="36"
            width="44"
            height="30"
            rx="10"
            fill="#f8fafc"
            stroke="#334155"
            strokeWidth="1.8"
          />
          <line x1="100" y1="45" x2="140" y2="45" stroke="#475569" strokeWidth="1.5" />
          <line x1="99" y1="51" x2="141" y2="51" stroke="#475569" strokeWidth="1.5" />
          <line x1="100" y1="57" x2="140" y2="57" stroke="#475569" strokeWidth="1.5" />
          <path d="M104 72 L136 72 L132 94 Q120 99 108 94 Z" fill="#1e1b4b" />
        </g>

        {/* Dō */}
        <g onClick={() => setSelectedId('do')} className="cursor-pointer">
          <rect
            x="76"
            y="95"
            width="88"
            height="68"
            rx="12"
            fill={selectedId === 'do' ? '#4338ca' : '#1e293b'}
            stroke="#0f172a"
            strokeWidth="2"
          />
          <path
            d="M84 95 L156 95 L150 116 L90 116 Z"
            fill="#312e81"
            stroke="#6366f1"
            strokeWidth="1"
          />
        </g>

        {/* Tare */}
        <g onClick={() => setSelectedId('tare')} className="cursor-pointer">
          <rect
            x="74"
            y="162"
            width="92"
            height="12"
            rx="4"
            fill={partFill('tare')}
            stroke="#0f172a"
            strokeWidth="1.6"
          />
          <rect x="70" y="174" width="28" height="36" rx="4" fill={partFill('tare')} stroke="#0f172a" strokeWidth="1.5" />
          <rect x="104" y="174" width="32" height="38" rx="4" fill={partFill('tare')} stroke="#0f172a" strokeWidth="1.5" />
          <rect x="142" y="174" width="28" height="36" rx="4" fill={partFill('tare')} stroke="#0f172a" strokeWidth="1.5" />
        </g>

        {/* Kote left & right */}
        <g onClick={() => setSelectedId('kote')} className="cursor-pointer">
          <rect
            x="32"
            y="122"
            width="36"
            height="34"
            rx="11"
            fill={partFill('kote')}
            stroke="#0f172a"
            strokeWidth="2"
          />
          <rect
            x="172"
            y="122"
            width="36"
            height="34"
            rx="11"
            fill={partFill('kote')}
            stroke="#0f172a"
            strokeWidth="2"
          />
        </g>

        {/* Labels */}
        <text x="190" y="54" fontSize="9" fontWeight="700" fill="#334155">Men</text>
        <text x="190" y="25" fontSize="8.5" fontWeight="700" fill="#b45309">Tenugui</text>
        <text x="190" y="114" fontSize="9" fontWeight="700" fill="#334155">Dō</text>
        <text x="190" y="192" fontSize="9" fontWeight="700" fill="#334155">Tare</text>
        <text x="20" y="115" fontSize="9" fontWeight="700" fill="#334155">Kote</text>
      </svg>

      <div className="flex flex-wrap gap-1">
        {BOGU_PARTS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setSelectedId(p.id)}
            className={`rounded-lg px-2 py-1 text-[11px] font-bold transition ${
              selectedId === p.id
                ? 'bg-indigo-700 text-white'
                : 'bg-white text-slate-600 border border-slate-200'
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-white p-3 text-xs border border-indigo-100">
        <div className="font-extrabold text-indigo-800">{active.name}</div>
        <div className="mt-0.5 font-semibold text-slate-700">{active.summary}</div>
        <p className="mt-1 text-slate-600 leading-relaxed">{active.detail}</p>
      </div>
    </div>
  );
};
