import React from 'react';
import { Volume2 } from 'lucide-react';
import { isSpeechSupported, speakJapanese } from '../utils/speech';
import { useKendoStore } from '../store/useKendoStore';

interface SpeakButtonProps {
  kana: string;
  label?: string;
  size?: 'sm' | 'md';
  className?: string;
}

export const SpeakButton: React.FC<SpeakButtonProps> = ({
  kana,
  label,
  size = 'sm',
  className = '',
}) => {
  const { state, showToast } = useKendoStore();

  const handleSpeak = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isSpeechSupported()) {
      showToast('Audio no disponible en este navegador');
      return;
    }
    const ok = speakJapanese(kana, state.preferences.speechRate);
    if (!ok) {
      showToast('No se pudo reproducir la pronunciación');
    }
  };

  const sizeClasses =
    size === 'md'
      ? 'px-3 py-2 text-xs gap-1.5 rounded-xl'
      : 'px-2.5 py-1.5 text-xs gap-1 rounded-lg';

  return (
    <button
      type="button"
      onClick={handleSpeak}
      title={`Escuchar pronunciación (${kana})`}
      className={`inline-flex items-center justify-center font-semibold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 active:scale-95 transition cursor-pointer ${sizeClasses} ${className}`}
    >
      <Volume2 className={size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5'} />
      {label ? <span>{label}</span> : null}
    </button>
  );
};
