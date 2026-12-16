import type { PropsWithChildren } from 'react';

type MobileViewportProps = PropsWithChildren<{
  className?: string;
}>;

export const MobileViewport = ({ children, className = '' }: MobileViewportProps) => (
  <div className="flex h-dvh w-full items-center justify-center bg-[#C5E1FA] sm:bg-[#B4D4F4] sm:py-4">
    <div
      className={`relative flex h-full w-full flex-col overflow-hidden bg-[#C5E1FA] sm:max-h-[956px] sm:max-w-[440px] sm:rounded-[40px] sm:shadow-[0_24px_60px_rgba(13,39,66,0.28)] ${className}`}
    >
      {children}
    </div>
  </div>
);
