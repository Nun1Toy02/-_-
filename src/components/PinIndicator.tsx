import { layout, PIN_LENGTH } from '@/constants';

type PinIndicatorProps = {
  length: number;
  error?: boolean;
};

export const PinIndicator = ({ length, error = false }: PinIndicatorProps) => (
  <div className="flex flex-row justify-center gap-3">
    {Array.from({ length: PIN_LENGTH }).map((_, index) => {
      const filled = index < length;
      const backgroundColor = error
        ? '#D71920'
        : filled
          ? '#176BC6'
          : '#D1E7FD';
      const borderColor = error
        ? '#D71920'
        : filled
          ? '#176BC6'
          : '#0A4E97';

      return (
        <div
          key={index}
          className="rounded-full border transition-colors duration-150"
          style={{
            backgroundColor,
            borderColor,
            height: layout.pinDotSize,
            width: layout.pinDotSize,
          }}
        />
      );
    })}
  </div>
);
