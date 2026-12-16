import { Delete } from 'lucide-react';
import { AnimatedPressable } from '@/components/AnimatedPressable';
import { colors, layout } from '@/constants';

type PinKeyboardProps = {
  onDigit: (digit: string) => void;
  onBackspace: () => void;
  disabled?: boolean;
};

const rows = [
  ['1', '2', '3'],
  ['4', '5', '6'],
  ['7', '8', '9'],
  ['spacer', '0', 'delete'],
] as const;

export const PinKeyboard = ({ onDigit, onBackspace, disabled = false }: PinKeyboardProps) => (
  <div className="flex flex-col" style={{ gap: layout.pinKeyboardGap }}>
    {rows.map((row) => (
      <div
        key={row.join('-')}
        className="flex flex-row justify-center"
        style={{ gap: layout.pinKeyboardGap }}
      >
        {row.map((key) => {
          if (key === 'spacer') {
            return (
              <div
                key={key}
                className="rounded-full bg-white"
                style={{ height: layout.pinButtonSize, width: layout.pinButtonSize }}
              />
            );
          }

          const isDelete = key === 'delete';
          return (
            <AnimatedPressable
              key={key}
              aria-label={isDelete ? 'Удалить цифру' : `Цифра ${key}`}
              disabled={disabled}
              onClick={() => (isDelete ? onBackspace() : onDigit(key))}
              className="flex items-center justify-center rounded-full bg-white shadow-[0_2px_8px_rgba(20,72,117,0.06)] hover:bg-[#F7FAFF]"
              style={{ height: layout.pinButtonSize, width: layout.pinButtonSize }}
            >
              {isDelete ? (
                <Delete color={colors.primaryDark} size={25} strokeWidth={2.5} />
              ) : (
                <span className="pb-0.5 text-[25px] leading-[25px] font-black text-[#0A4E97]">
                  {key}
                </span>
              )}
            </AnimatedPressable>
          );
        })}
      </div>
    ))}
  </div>
);
