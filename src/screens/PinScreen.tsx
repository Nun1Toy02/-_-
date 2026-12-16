import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PinIndicator } from '@/components/PinIndicator';
import { PinKeyboard } from '@/components/PinKeyboard';
import { animations, DEMO_PIN, PIN_LENGTH } from '@/constants';

export const PinScreen = () => {
  const navigate = useNavigate();
  const [pin, setPin] = useState('');
  const [hasError, setHasError] = useState(false);
  const [locked, setLocked] = useState(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const schedule = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
  };

  const triggerError = useCallback(() => {
    setHasError(true);
    schedule(() => {
      setPin('');
      setHasError(false);
      setLocked(false);
    }, animations.pinErrorMs);
  }, []);

  const verifyPin = useCallback(
    (nextPin: string) => {
      setLocked(true);
      schedule(() => {
        if (nextPin === DEMO_PIN) {
          navigate('/home', { replace: true });
          return;
        }
        triggerError();
      }, animations.pressOutMs);
    },
    [navigate, triggerError],
  );

  const handleDigit = useCallback(
    (digit: string) => {
      if (locked || pin.length >= PIN_LENGTH) {
        return;
      }

      const nextPin = `${pin}${digit}`;
      setPin(nextPin);

      if (nextPin.length === PIN_LENGTH) {
        verifyPin(nextPin);
      }
    },
    [locked, pin, verifyPin],
  );

  const handleBackspace = useCallback(() => {
    if (locked) {
      return;
    }
    setPin((current) => current.slice(0, -1));
  }, [locked]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (/^[0-9]$/.test(event.key)) {
        handleDigit(event.key);
      } else if (event.key === 'Backspace') {
        handleBackspace();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleDigit, handleBackspace]);

  return (
    <div
      className="flex flex-1 flex-col items-center justify-center px-8"
      style={{
        paddingTop: 'max(16px, env(safe-area-inset-top))',
        paddingBottom: 'max(16px, env(safe-area-inset-bottom))',
      }}
    >
      <div className="flex flex-col items-center gap-8">
        <div className={`flex flex-col items-center gap-4 ${hasError ? 'animate-pin-shake' : ''}`}>
          <h1 className="text-[14px] leading-[20px] font-black text-[#0A4E97]">
            Введите ПИН-код
          </h1>
          <PinIndicator error={hasError} length={pin.length} />
        </div>

        <PinKeyboard disabled={locked} onBackspace={handleBackspace} onDigit={handleDigit} />

        <div className="flex flex-col items-center gap-1 text-center">
          <span className="text-[11px] leading-[15px] font-extrabold text-[#5E6A7A]">
            Забыли ПИН-код?
          </span>
          <span className="text-[11px] leading-[15px] font-black text-[#0A4E97]">
            Восстановить доступ
          </span>
        </div>
      </div>
    </div>
  );
};
