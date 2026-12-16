import type { ReactNode } from 'react';
import { ChevronLeft } from 'lucide-react';
import { AnimatedPressable } from '@/components/AnimatedPressable';
import { colors, layout } from '@/constants';

type AppHeaderProps = {
  title: string;
  onBack?: () => void;
  right?: ReactNode;
};

export const AppHeader = ({ title, onBack, right }: AppHeaderProps) => (
  <header
    className="flex shrink-0 items-center px-4"
    style={{
      minHeight: layout.headerHeight,
      paddingTop: 'max(10px, env(safe-area-inset-top))',
    }}
  >
    <div className="flex items-center justify-start" style={{ width: Math.round(layout.headerHeight * 0.74) }}>
      {onBack ? (
        <AnimatedPressable
          aria-label="Назад"
          onClick={onBack}
          className="flex items-center justify-center"
          style={{ height: layout.headerHeight, width: layout.headerHeight }}
        >
          <ChevronLeft color={colors.text} size={30} strokeWidth={2.1} />
        </AnimatedPressable>
      ) : null}
    </div>
    <h1 className="min-w-0 flex-1 text-center text-[18px] leading-[22px] font-black text-[#0D2742]">
      {title}
    </h1>
    <div className="flex items-center justify-end" style={{ width: Math.round(layout.headerHeight * 0.74) }}>
      {right}
    </div>
  </header>
);
