import React from 'react';
import type { FootworkDiagramKey } from '../../types';

interface Props {
  type: FootworkDiagramKey;
  compact?: boolean;
}

interface FootPrintProps {
  x: number;
  y: number;
  label: string;
  variant: 'start' | 'end' | 'mid';
  rotate?: number;
}

const FootPrint: React.FC<FootPrintProps> = ({
  x,
  y,
  label,
  variant,
  rotate = 0,
}) => {
  const fill =
    variant === 'end'
      ? '#4338ca'
      : variant === 'mid'
        ? '#6366f1'
        : '#cbd5e1';
  const stroke =
    variant === 'end'
      ? '#312e81'
      : variant === 'mid'
        ? '#4338ca'
        : '#64748b';
  const textFill = variant === 'start' ? '#334155' : '#ffffff';

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate})`}>
      <rect
        x="-14"
        y="-9"
        width="28"
        height="18"
        rx="8"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.5"
      />
      <text
        x="0"
        y="3"
        textAnchor="middle"
        fill={textFill}
        fontSize="8.5"
        fontWeight="700"
      >
        {label}
      </text>
    </g>
  );
};

const CAPTION_BY_TYPE: Record<FootworkDiagramKey, string> = {
  'suri-ashi': 'Plantas rozando el suelo sin levantar dedos ni dar saltos.',
  surikomi: 'Entrada larga deslizante: pie derecho entra rápido y el izquierdo acompaña.',
  'okuri-ashi': '1.º pie derecho avanza → 2.º pie izquierdo se recoge (sin cruzar).',
  'ayumi-ashi': 'Pasos alternados deslizando (izq-der-izq) como caminar en línea.',
  fumikomi: 'Impulso desde el izquierdo + pisotón plano del derecho al golpear.',
  'hiraki-ashi': 'Desplazamiento diagonal lateral (izq o der) para salir de línea.',
  'tsugi-ashi': '1.º acerca el pie izquierdo al derecho → 2.º dispara el derecho.',
};

export const FootworkDiagram: React.FC<Props> = ({ type, compact = false }) => {
  return (
    <div className="rounded-xl border border-slate-200/90 bg-slate-50/80 p-2.5">
      <div className="mb-1 flex items-center justify-between text-[10px] font-bold text-slate-500">
        <span>Esquema de pies (avance →)</span>
        <span className="inline-flex items-center gap-2">
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-slate-300 border border-slate-500" />
            Inicio
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-indigo-700" />
            Destino
          </span>
        </span>
      </div>

      <svg
        viewBox="0 0 280 112"
        className={`w-full h-auto ${compact ? 'max-h-24' : 'max-h-28'}`}
      >
        <defs>
          <marker
            id={`arrow-${type}`}
            markerWidth="6"
            markerHeight="6"
            refX="5"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L6,3 L0,6 Z" fill="#d97706" />
          </marker>
        </defs>

        {/* Center direction guideline */}
        <line
          x1="18"
          y1="56"
          x2="262"
          y2="56"
          stroke="#e2e8f0"
          strokeWidth="1"
          strokeDasharray="4 4"
        />

        {type === 'suri-ashi' && (
          <>
            <FootPrint x={48} y={72} label="Izq" variant="start" />
            <FootPrint x={92} y={40} label="Der" variant="start" />
            <path
              d="M66 72 L156 72"
              stroke="#d97706"
              strokeWidth="2.2"
              markerEnd={`url(#arrow-${type})`}
            />
            <path
              d="M110 40 L200 40"
              stroke="#d97706"
              strokeWidth="2.2"
              markerEnd={`url(#arrow-${type})`}
            />
            <FootPrint x={176} y={72} label="Izq" variant="end" />
            <FootPrint x={220} y={40} label="Der" variant="end" />
            <text x="140" y="102" textAnchor="middle" fill="#64748b" fontSize="9" fontWeight="600">
              Deslizamiento raso continuo (sin despegar)
            </text>
          </>
        )}

        {type === 'okuri-ashi' && (
          <>
            <FootPrint x={44} y={72} label="Izq" variant="start" />
            <FootPrint x={86} y={40} label="Der" variant="start" />
            <path
              d="M104 40 L196 40"
              stroke="#d97706"
              strokeWidth="2.2"
              markerEnd={`url(#arrow-${type})`}
            />
            <circle cx="150" cy="24" r="8" fill="#d97706" />
            <text x="150" y="27" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="800">
              1
            </text>
            <path
              d="M62 72 L152 72"
              stroke="#d97706"
              strokeWidth="2.2"
              strokeDasharray="3 2"
              markerEnd={`url(#arrow-${type})`}
            />
            <circle cx="108" cy="90" r="8" fill="#4338ca" />
            <text x="108" y="93" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="800">
              2
            </text>
            <FootPrint x={172} y={72} label="Izq" variant="end" />
            <FootPrint x={216} y={40} label="Der" variant="end" />
          </>
        )}

        {type === 'surikomi' && (
          <>
            <FootPrint x={38} y={72} label="Izq" variant="start" />
            <FootPrint x={78} y={40} label="Der" variant="start" />
            <path
              d="M96 40 Q158 24 218 40"
              fill="none"
              stroke="#d97706"
              strokeWidth="2.5"
              markerEnd={`url(#arrow-${type})`}
            />
            <circle cx="158" cy="20" r="8" fill="#d97706" />
            <text x="158" y="23" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="800">
              1
            </text>
            <path
              d="M56 72 L176 72"
              stroke="#4338ca"
              strokeWidth="2"
              markerEnd={`url(#arrow-${type})`}
            />
            <circle cx="116" cy="90" r="8" fill="#4338ca" />
            <text x="116" y="93" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="800">
              2
            </text>
            <FootPrint x={196} y={72} label="Izq" variant="end" />
            <FootPrint x={238} y={40} label="Der" variant="end" />
          </>
        )}

        {type === 'fumikomi' && (
          <>
            <FootPrint x={42} y={72} label="Izq" variant="start" />
            <FootPrint x={82} y={40} label="Der" variant="start" />
            <path
              d="M100 40 Q158 14 212 38"
              fill="none"
              stroke="#d97706"
              strokeWidth="2.5"
              markerEnd={`url(#arrow-${type})`}
            />
            {/* Impact rings on right foot */}
            <circle
              cx="230"
              cy="40"
              r="22"
              fill="none"
              stroke="#d97706"
              strokeWidth="1.6"
              strokeDasharray="3 2"
            />
            <circle cx="230" cy="40" r="16" fill="none" stroke="#d97706" strokeWidth="1" />
            <FootPrint x={230} y={40} label="Der!" variant="end" />
            <path
              d="M60 72 L172 72"
              stroke="#4338ca"
              strokeWidth="2"
              markerEnd={`url(#arrow-${type})`}
            />
            <FootPrint x={190} y={72} label="Izq" variant="end" />
            <text x="230" y="75" textAnchor="middle" fill="#b45309" fontSize="8.5" fontWeight="700">
              Pisotón + golpe
            </text>
          </>
        )}

        {type === 'ayumi-ashi' && (
          <>
            <FootPrint x={38} y={72} label="Izq" variant="start" />
            <FootPrint x={80} y={40} label="Der" variant="start" />
            <path
              d="M56 72 Q104 82 146 72"
              fill="none"
              stroke="#d97706"
              strokeWidth="2.2"
              markerEnd={`url(#arrow-${type})`}
            />
            <FootPrint x={164} y={72} label="Izq" variant="mid" />
            <path
              d="M98 40 Q158 26 206 40"
              fill="none"
              stroke="#4338ca"
              strokeWidth="2.2"
              markerEnd={`url(#arrow-${type})`}
            />
            <FootPrint x={226} y={40} label="Der" variant="end" />
            <circle cx="102" cy="92" r="8" fill="#d97706" />
            <text x="102" y="95" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="800">
              1
            </text>
            <circle cx="154" cy="20" r="8" fill="#4338ca" />
            <text x="154" y="23" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="800">
              2
            </text>
          </>
        )}

        {type === 'hiraki-ashi' && (
          <>
            <FootPrint x={48} y={70} label="Izq" variant="start" />
            <FootPrint x={86} y={40} label="Der" variant="start" />
            {/* Diagonal step outward */}
            <path
              d="M104 42 Q152 68 188 84"
              fill="none"
              stroke="#d97706"
              strokeWidth="2.3"
              markerEnd={`url(#arrow-${type})`}
            />
            <path
              d="M66 74 Q112 94 146 98"
              fill="none"
              stroke="#4338ca"
              strokeWidth="2"
              strokeDasharray="3 2"
              markerEnd={`url(#arrow-${type})`}
            />
            <FootPrint x={208} y={84} label="Der" variant="end" rotate={25} />
            <FootPrint x={166} y={96} label="Izq" variant="end" rotate={25} />
            <text x="195" y="26" textAnchor="middle" fill="#64748b" fontSize="8.5" fontWeight="600">
              Sale fuera de la línea central
            </text>
          </>
        )}

        {type === 'tsugi-ashi' && (
          <>
            <FootPrint x={38} y={72} label="Izq" variant="start" />
            <FootPrint x={94} y={40} label="Der" variant="start" />
            {/* 1: Left closes up */}
            <path
              d="M54 72 L78 72"
              stroke="#d97706"
              strokeWidth="2.2"
              markerEnd={`url(#arrow-${type})`}
            />
            <circle cx="66" cy="92" r="8" fill="#d97706" />
            <text x="66" y="95" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="800">
              1
            </text>
            <FootPrint x={96} y={72} label="Izq" variant="mid" />
            {/* 2: Right fires forward */}
            <path
              d="M112 40 L204 40"
              stroke="#4338ca"
              strokeWidth="2.4"
              markerEnd={`url(#arrow-${type})`}
            />
            <circle cx="158" cy="22" r="8" fill="#4338ca" />
            <text x="158" y="25" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="800">
              2
            </text>
            <FootPrint x={224} y={40} label="Der" variant="end" />
          </>
        )}
      </svg>

      <p className="mt-1 text-[11px] font-medium text-slate-600">
        {CAPTION_BY_TYPE[type]}
      </p>
    </div>
  );
};
