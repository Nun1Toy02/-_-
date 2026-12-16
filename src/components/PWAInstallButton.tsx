import { useState } from 'react';
import { Download, PlusSquare, Share, X } from 'lucide-react';
import { AnimatedPressable } from '@/components/AnimatedPressable';
import { usePWAInstall } from '@/hooks/usePWAInstall';

export const PWAInstallButton = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled || (!isInstallable && !isIOS)) {
    return null;
  }

  return (
    <>
      <AnimatedPressable
        onClick={isInstallable ? install : () => setShowIOSGuide(true)}
        className="flex w-full items-center justify-between rounded-[22px] bg-white px-4 py-3.5 text-left shadow-[0_2px_10px_rgba(20,72,117,0.06)]"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[14px] bg-[#EAF4FF] text-[#176BC6]">
            <Download size={20} strokeWidth={2.2} />
          </div>
          <div className="flex flex-col">
            <span className="text-[15px] leading-[20px] font-black text-[#0D2742]">
              Добавить на экран «Домой»
            </span>
            <span className="text-[12px] leading-[16px] font-semibold text-[#5E6A7A]">
              Запуск на весь экран как приложение
            </span>
          </div>
        </div>
      </AnimatedPressable>

      {showIOSGuide ? (
        <div
          onClick={() => setShowIOSGuide(false)}
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#0D2742]/45 p-4 backdrop-blur-[4px] sm:items-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[390px] rounded-[26px] bg-white p-5 shadow-[0_16px_40px_rgba(13,39,66,0.28)]"
            style={{ marginBottom: 'max(8px, env(safe-area-inset-bottom))' }}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[18px] leading-[23px] font-black text-[#0D2742]">
                Добавить на экран iPhone
              </h3>
              <button
                type="button"
                aria-label="Закрыть"
                onClick={() => setShowIOSGuide(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F1F5F9] text-[#5E6A7A]"
              >
                <X size={18} strokeWidth={2.3} />
              </button>
            </div>

            <div className="mt-4 flex flex-col gap-3 text-[14px] leading-[20px] font-semibold text-[#0D2742]">
              <div className="flex items-center gap-3 rounded-[16px] bg-[#F5F9FE] p-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] bg-[#176BC6] text-white">
                  <Share size={18} strokeWidth={2.2} />
                </div>
                <span>1. Нажмите кнопку «Поделиться» в нижней панели Safari.</span>
              </div>
              <div className="flex items-center gap-3 rounded-[16px] bg-[#F5F9FE] p-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] bg-[#176BC6] text-white">
                  <PlusSquare size={18} strokeWidth={2.2} />
                </div>
                <span>2. Выберите пункт «На экран „Домой“» и нажмите «Добавить».</span>
              </div>
            </div>

            <AnimatedPressable
              onClick={() => setShowIOSGuide(false)}
              className="mt-4 flex w-full items-center justify-center rounded-[16px] bg-[#176BC6] py-3 text-[15px] leading-[20px] font-extrabold text-white"
            >
              Понятно
            </AnimatedPressable>
          </div>
        </div>
      ) : null}
    </>
  );
};
