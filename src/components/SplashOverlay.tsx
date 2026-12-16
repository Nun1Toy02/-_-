import { useEffect, useState } from 'react';
import emblemAsset from '../../assets/icon.png';

const WORDMARK = ['Т', 'Ү', 'Н', 'Д', 'Ү', 'К'] as const;

type SplashOverlayProps = {
  onComplete: () => void;
};

export const SplashOverlay = ({ onComplete }: SplashOverlayProps) => {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => {
      setExiting(true);
    }, 1050);

    const doneTimer = setTimeout(() => {
      onComplete();
    }, 1370);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      aria-hidden={exiting}
      className={`absolute inset-0 z-50 flex flex-col items-center justify-center bg-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        exiting ? 'pointer-events-none -translate-x-10 opacity-0' : 'translate-x-0 opacity-100'
      }`}
    >
      <div className="flex flex-col items-center">
        <img
          alt="Түндүк"
          src={emblemAsset}
          className="h-[128px] w-[128px] object-contain"
        />
        <div className="flex flex-row items-center justify-center gap-[5px]" aria-label="ТҮНДҮК">
          {WORDMARK.map((char, index) => (
            <span
              key={`${char}-${index}`}
              className="animate-wordmark-letter text-[24px] leading-[28px] font-black tracking-[0.06em] text-[#0B192C]"
              style={{ animationDelay: `${120 + index * 85}ms` }}
            >
              {char}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
