import React, { useState } from 'react';
import { SpeakButton } from '../SpeakButton';

interface KamaeItem {
  id: string;
  shortName: string;
  romaji: string;
  kana: string;
  kanji: string;
  element: string;
  image: string;
  frontFoot: string;
  kensenTarget: string;
  usage: string;
  keyCue: string;
}

const KAMAE_ITEMS: KamaeItem[] = [
  {
    id: 'chudan',
    shortName: 'Chūdan',
    romaji: 'Chūdan-no-kamae',
    kana: 'ちゅうだんのかまえ',
    kanji: '中段の構え',
    element: 'Agua (base)',
    image: './images/kamae-chudan.webp',
    frontFoot: 'Pie derecho delante (talón izq. ligeramente levantado)',
    kensenTarget: 'Apunta directo a la garganta del oponente',
    usage: '95 % del entrenamiento, Ji-geiko y Katas 2, 5, 6 y 7',
    keyCue:
      'Manos centradas a un puño del ombligo, hombros relajados y codos suaves.',
  },
  {
    id: 'jodan',
    shortName: 'Jōdan',
    romaji: 'Jōdan-no-kamae',
    kana: 'じょうだんのかまえ',
    kanji: '上段の構え',
    element: 'Fuego (ataque)',
    image: './images/kamae-jodan.webp',
    frontFoot: 'Hidari-jōdan: pie izq. delante · Migi-jōdan: pie der. delante',
    kensenTarget: 'Sobre la frente, hoja ~45° atrás (nunca caída delante)',
    usage: 'Katas 1 y 5, y guardia ofensiva en combate avanzado',
    keyCue:
      'Debes ver al rival cómodamente por debajo de tus brazos y antebrazos.',
  },
  {
    id: 'gedan',
    shortName: 'Gedan',
    romaji: 'Gedan-no-kamae',
    kana: 'げだんのかまえ',
    kanji: '下段の構え',
    element: 'Tierra (defensa)',
    image: './images/kamae-gedan.webp',
    frontFoot: 'Pie derecho delante (como Chūdan)',
    kensenTarget: 'Punta baja apuntando a las rodillas o espinillas',
    usage: 'Katas 3 y 6, y transición defensiva en combate',
    keyCue:
      'Cambia bajando la punta desde Chūdan sin encoger la espalda ni abrir los codos.',
  },
  {
    id: 'hasso',
    shortName: 'Hassō',
    romaji: 'Hassō-no-kamae',
    kana: 'はっそうのかまえ',
    kanji: '八相の構え',
    element: 'Madera (potencia)',
    image: './images/kamae-hasso.webp',
    frontFoot: 'Pie izquierdo delante (pie derecho ligeramente abierto)',
    kensenTarget: 'Sable vertical junto al hombro/boca derechos',
    usage: 'Kata 4 (Uchidachi frente a Waki-gamae)',
    keyCue:
      'Puño izquierdo frente al pecho y la tsuba a un puño a la derecha de la boca.',
  },
  {
    id: 'waki',
    shortName: 'Waki',
    romaji: 'Waki-gamae',
    kana: 'わきがまえ',
    kanji: '脇構え',
    element: 'Metal (ocultar)',
    image: './images/kamae-waki.webp',
    frontFoot: 'Pie izquierdo delante, cuerpo de perfil (Hanmi)',
    kensenTarget: 'Oculta atrás y abajo tras la cadera derecha',
    usage: 'Katas 4 (inicio) y 7 (Zanshin tras el Dō)',
    keyCue:
      'La hoja no debe verse desde el frente: oculta la longitud del arma tras tu cuerpo.',
  },
];

export const KamaeGallery: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('chudan');
  const active =
    KAMAE_ITEMS.find((k) => k.id === selectedId) ?? KAMAE_ITEMS[0];

  return (
    <div className="space-y-4">
      {/* Selector pills */}
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {KAMAE_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedId(item.id)}
            className={`shrink-0 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
              selectedId === item.id
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'border border-slate-200 bg-white text-slate-600'
            }`}
          >
            {item.shortName}
          </button>
        ))}
      </div>

      {/* Focused Visual Card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[10px] font-bold text-indigo-700">
              {active.element}
            </span>
            <h2 className="mt-1.5 text-lg font-extrabold text-slate-900">
              {active.romaji}
            </h2>
            <div className="text-xs text-slate-400">
              {active.kanji} · {active.kana}
            </div>
          </div>
          <SpeakButton kana={active.kana} size="md" label="Oír" />
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white">
          <img
            src={active.image}
            alt={active.romaji}
            className="mx-auto h-56 w-full object-contain sm:h-64"
          />
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs">
          <div className="rounded-xl bg-slate-50 p-2.5">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Pies
            </div>
            <div className="mt-0.5 font-semibold text-slate-800">
              {active.frontFoot}
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 p-2.5">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Punta (Kensen)
            </div>
            <div className="mt-0.5 font-semibold text-slate-800">
              {active.kensenTarget}
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-indigo-50/70 p-2.5 text-xs text-indigo-950">
          <strong>Dónde la usas:</strong> {active.usage}
        </div>
        <div className="rounded-xl bg-amber-50 p-2.5 text-xs text-amber-950">
          💡 {active.keyCue}
        </div>
      </div>

      {/* 5-Stance Visual Grid Overview */}
      <div>
        <div className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Vista comparativa de las 5 guardias (toca cualquiera)
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
          {KAMAE_ITEMS.map((item) => {
            const isSel = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`rounded-2xl border p-2 text-center transition active:scale-95 ${
                  isSel
                    ? 'border-indigo-600 bg-indigo-50/50 ring-1 ring-indigo-600'
                    : 'border-slate-200 bg-white hover:border-indigo-300'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.shortName}
                  loading="lazy"
                  className="mx-auto h-20 w-full rounded-xl bg-white object-contain"
                />
                <div className="mt-1.5 text-xs font-extrabold text-slate-900">
                  {item.shortName}
                </div>
                <div className="text-[10px] text-slate-400">{item.kanji}</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
