import React, { useState } from 'react';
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
  const active =
    SHINAI_PARTS.find((p) => p.id === selectedId) ?? SHINAI_PARTS[1];

  const zoneStroke = (id: string) =>
    selectedId === id ? '#4338ca' : '#334155';

  return (
    <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/40 p-3.5 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-extrabold text-slate-900">
          Anatomía del Shinai (toca cada parte)
        </span>
        <SpeakButton kana={active.kana} label="Oír" />
      </div>

      <svg viewBox="0 0 320 92" className="w-full h-auto select-none">
        {/* Tsuru string line along top */}
        <line
          x1="28"
          y1="41"
          x2="246"
          y2="41"
          stroke={selectedId === 'tsuru' ? '#d97706' : '#94a3b8'}
          strokeWidth={selectedId === 'tsuru' ? '3' : '1.8'}
          onClick={() => setSelectedId('tsuru')}
          className="cursor-pointer"
        />

        {/* Sakigawa (tip cap) */}
        <rect
          x="16"
          y="42"
          width="18"
          height="10"
          rx="4"
          fill={selectedId === 'sakigawa' ? '#4338ca' : '#f8fafc'}
          stroke={zoneStroke('sakigawa')}
          strokeWidth="2"
          onClick={() => setSelectedId('sakigawa')}
          className="cursor-pointer"
        />

        {/* Monouchi (cutting zone) */}
        <rect
          x="34"
          y="42"
          width="74"
          height="11"
          fill={selectedId === 'monouchi' ? '#c7d2fe' : '#fef3c7'}
          stroke={selectedId === 'monouchi' ? '#4338ca' : '#d97706'}
          strokeWidth="2"
          onClick={() => setSelectedId('monouchi')}
          className="cursor-pointer"
        />

        {/* Nakayui leather tie */}
        <rect
          x="108"
          y="40"
          width="10"
          height="15"
          rx="2"
          fill={selectedId === 'nakayui' ? '#4338ca' : '#1e293b'}
          onClick={() => setSelectedId('nakayui')}
          className="cursor-pointer"
        />

        {/* Bamboo body */}
        <rect
          x="118"
          y="41"
          width="124"
          height="13"
          fill="#f1f5f9"
          stroke="#475569"
          strokeWidth="1.6"
        />

        {/* Tsuba */}
        <rect
          x="242"
          y="28"
          width="7"
          height="39"
          rx="3"
          fill={selectedId === 'tsuba' ? '#4338ca' : '#334155'}
          onClick={() => setSelectedId('tsuba')}
          className="cursor-pointer"
        />

        {/* Tsuka handle */}
        <rect
          x="249"
          y="41"
          width="55"
          height="13"
          rx="3"
          fill={selectedId === 'tsuka' ? '#4338ca' : '#e2e8f0'}
          stroke={zoneStroke('tsuka')}
          strokeWidth="1.8"
          onClick={() => setSelectedId('tsuka')}
          className="cursor-pointer"
        />

        {/* Labels */}
        <text
          x="25"
          y="22"
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="700"
          fill={selectedId === 'sakigawa' ? '#4338ca' : '#475569'}
          onClick={() => setSelectedId('sakigawa')}
          className="cursor-pointer"
        >
          Sakigawa
        </text>
        <text
          x="71"
          y="74"
          textAnchor="middle"
          fontSize="9"
          fontWeight="800"
          fill={selectedId === 'monouchi' ? '#4338ca' : '#b45309'}
          onClick={() => setSelectedId('monouchi')}
          className="cursor-pointer"
        >
          Monouchi
        </text>
        <text
          x="113"
          y="22"
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="700"
          fill={selectedId === 'nakayui' ? '#4338ca' : '#475569'}
          onClick={() => setSelectedId('nakayui')}
          className="cursor-pointer"
        >
          Nakayui
        </text>
        <text
          x="175"
          y="22"
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="700"
          fill={selectedId === 'tsuru' ? '#d97706' : '#475569'}
          onClick={() => setSelectedId('tsuru')}
          className="cursor-pointer"
        >
          Tsuru (cuerda)
        </text>
        <text
          x="245"
          y="80"
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="700"
          fill={selectedId === 'tsuba' ? '#4338ca' : '#475569'}
          onClick={() => setSelectedId('tsuba')}
          className="cursor-pointer"
        >
          Tsuba
        </text>
        <text
          x="282"
          y="22"
          textAnchor="middle"
          fontSize="8.5"
          fontWeight="700"
          fill={selectedId === 'tsuka' ? '#4338ca' : '#475569'}
          onClick={() => setSelectedId('tsuka')}
          className="cursor-pointer"
        >
          Tsuka
        </text>
      </svg>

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
