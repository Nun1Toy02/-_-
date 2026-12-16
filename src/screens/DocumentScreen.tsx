import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent as ReactPointerEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { AnimatedPressable } from '@/components/AnimatedPressable';
import { AppHeader } from '@/components/AppHeader';
import { colors, layout } from '@/constants';
import type { DemoDocument, DocumentPage } from '@/types/document';
import { qrPlaceholderAsset, referenceDocumentTemplateAssets } from '@/utils/assets';

type DocumentScreenProps = {
  document: DemoDocument;
};

type DeckTransition = {
  fromIndex: number;
  toIndex: number;
  dir: 1 | -1; // 1 = swipe left (card exits left, next enters from right), -1 = swipe right
  progress: number; // 0..1
};

const DRAG_DISTANCE_PX = 240;
const SWIPE_THRESHOLD_PX = 44;
const ANIM_DURATION_MS = 380;

const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);

export const DocumentScreen = ({ document }: DocumentScreenProps) => {
  const navigate = useNavigate();
  const [pageIndex, setPageIndex] = useState(0);
  const [qrOpen, setQrOpen] = useState(false);
  const [qrLoading, setQrLoading] = useState(false);
  const [deck, setDeck] = useState<DeckTransition | null>(null);

  const deckRef = useRef<DeckTransition | null>(null);
  const animRafRef = useRef<number | null>(null);
  const qrTimerRef = useRef<number | null>(null);
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    startTime: number;
    pointerId: number | null;
  }>({
    active: false,
    startX: 0,
    startTime: 0,
    pointerId: null,
  });
  const sheetDragStartYRef = useRef<number | null>(null);

  const pageCount = document.pages.length;

  useEffect(() => {
    deckRef.current = deck;
  }, [deck]);

  useEffect(() => {
    return () => {
      if (animRafRef.current !== null) {
        window.cancelAnimationFrame(animRafRef.current);
      }
      if (qrTimerRef.current !== null) {
        window.clearTimeout(qrTimerRef.current);
      }
    };
  }, []);

  const triggerQrAttempt = useCallback(() => {
    if (qrTimerRef.current !== null) {
      window.clearTimeout(qrTimerRef.current);
    }
    setQrLoading(true);
    qrTimerRef.current = window.setTimeout(() => {
      setQrLoading(false);
      qrTimerRef.current = null;
    }, 550);
  }, []);

  useEffect(() => {
    if (qrOpen) {
      triggerQrAttempt();
    }
  }, [qrOpen, triggerQrAttempt]);

  const stopAnim = useCallback(() => {
    if (animRafRef.current !== null) {
      window.cancelAnimationFrame(animRafRef.current);
      animRafRef.current = null;
    }
  }, []);

  const animateDeckTo = useCallback(
    (transition: DeckTransition, targetProgress: 0 | 1) => {
      stopAnim();
      const startProgress = transition.progress;
      const delta = targetProgress - startProgress;
      const duration = Math.max(180, Math.round(ANIM_DURATION_MS * Math.abs(delta)));
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const rawT = Math.min(1, elapsed / duration);
        const eased = easeOutCubic(rawT);
        const nextProgress = startProgress + delta * eased;

        if (rawT >= 1) {
          animRafRef.current = null;
          if (targetProgress === 1) {
            setPageIndex(transition.toIndex);
          }
          setDeck(null);
          return;
        }

        const nextDeck: DeckTransition = { ...transition, progress: nextProgress };
        deckRef.current = nextDeck;
        setDeck(nextDeck);
        animRafRef.current = window.requestAnimationFrame(step);
      };

      animRafRef.current = window.requestAnimationFrame(step);
    },
    [stopAnim],
  );

  const goToPage = useCallback(
    (targetIndex: number, explicitDir?: 1 | -1) => {
      if (pageCount <= 1 || targetIndex === pageIndex) return;
      const dir: 1 | -1 = explicitDir ?? (targetIndex > pageIndex ? 1 : -1);
      const transition: DeckTransition = {
        fromIndex: pageIndex,
        toIndex: targetIndex,
        dir,
        progress: 0,
      };
      deckRef.current = transition;
      setDeck(transition);
      animateDeckTo(transition, 1);
    },
    [animateDeckTo, pageCount, pageIndex],
  );

  const onDeckPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (pageCount <= 1) return;
    stopAnim();
    if (deckRef.current) {
      if (deckRef.current.progress >= 0.5) {
        setPageIndex(deckRef.current.toIndex);
      }
      deckRef.current = null;
      setDeck(null);
    }
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startTime: performance.now(),
      pointerId: e.pointerId,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onDeckPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || pageCount <= 1) return;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) < 2) return;

    const dir: 1 | -1 = dx < 0 ? 1 : -1;
    const toIndex =
      dir === 1 ? (pageIndex + 1) % pageCount : (pageIndex - 1 + pageCount) % pageCount;
    const progress = Math.min(1, Math.abs(dx) / DRAG_DISTANCE_PX);

    const nextDeck: DeckTransition = {
      fromIndex: pageIndex,
      toIndex,
      dir,
      progress,
    };
    deckRef.current = nextDeck;
    setDeck(nextDeck);
  };

  const onDeckPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const currentDeck = deckRef.current;
    if (!currentDeck) return;

    const dx = e.clientX - dragRef.current.startX;
    const dt = Math.max(1, performance.now() - dragRef.current.startTime);
    const velocity = Math.abs(dx) / dt; // px/ms

    const shouldCommit = Math.abs(dx) > SWIPE_THRESHOLD_PX || velocity > 0.35;
    animateDeckTo(currentDeck, shouldCommit ? 1 : 0);
  };

  const onSheetPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    sheetDragStartYRef.current = e.clientY;
  };

  const onSheetPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (sheetDragStartYRef.current === null) return;
    const dy = e.clientY - sheetDragStartYRef.current;
    sheetDragStartYRef.current = null;
    if (dy < -24 && !qrOpen) {
      setQrOpen(true);
    } else if (dy > 24 && qrOpen) {
      setQrOpen(false);
    }
  };

  const activeIndicatorIndex = deck && deck.progress >= 0.5 ? deck.toIndex : pageIndex;

  return (
    <div className="relative flex flex-1 flex-col overflow-hidden bg-[#C5E1FA]">
      <AppHeader onBack={() => navigate(-1)} title={document.title} />

      <div
        className="flex flex-1 flex-col items-center"
        style={{ paddingTop: layout.documentCardTopGap }}
      >
        <div
          onPointerDown={onDeckPointerDown}
          onPointerMove={onDeckPointerMove}
          onPointerUp={onDeckPointerUp}
          onPointerCancel={onDeckPointerUp}
          className={`relative flex w-full touch-pan-y items-center justify-center px-5 ${
            pageCount > 1 ? 'cursor-grab active:cursor-grabbing' : ''
          }`}
        >
          {/* Invisible sizing placeholder so container height matches card naturally */}
          <div className="pointer-events-none invisible w-full max-w-[374px]">
            <DocumentVisualCard
              accent={colors[document.accent]}
              documentId={document.id}
              page={document.pages[0]}
            />
          </div>

          {document.pages.map((page, index) => {
            const style = getDeckCardStyle(index, pageIndex, deck);
            return (
              <div
                key={page.pageNumber}
                className="absolute inset-x-5 top-0 flex justify-center will-change-transform"
                style={style}
              >
                <DocumentVisualCard
                  accent={colors[document.accent]}
                  documentId={document.id}
                  page={page}
                />
              </div>
            );
          })}
        </div>

        <div className="flex flex-row justify-center gap-2 pt-8">
          {document.pages.map((page, index) => (
            <button
              key={page.pageNumber}
              type="button"
              aria-label={`Страница ${page.pageNumber}`}
              onClick={() => goToPage(index)}
              className="h-3 cursor-pointer rounded-full border-0 bg-[#12BEB0] opacity-95 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ width: index === activeIndicatorIndex ? 32 : 12 }}
            />
          ))}
        </div>
      </div>

      {/* Backdrop blur when QR sheet is expanded */}
      <div
        onClick={() => setQrOpen(false)}
        aria-hidden={!qrOpen}
        className={`absolute inset-0 z-10 bg-[#D1E7FD]/35 backdrop-blur-[8px] transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          qrOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      <div
        onPointerDown={onSheetPointerDown}
        onPointerUp={onSheetPointerUp}
        className="absolute right-0 bottom-0 left-0 z-20 flex flex-col items-center rounded-t-[30px] bg-white shadow-[0_-6px_22px_rgba(20,72,117,0.22)] transition-[height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          height: qrOpen
            ? 'min(430px, 64dvh)'
            : 'calc(102px + env(safe-area-inset-bottom))',
        }}
      >
        <div
          className={`mt-2.5 h-1 w-10 rounded-full bg-[#D1D5DB] transition-opacity duration-200 ${
            qrOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <AnimatedPressable
          aria-expanded={qrOpen}
          aria-label="Потяните для просмотра QR кода"
          onClick={() => setQrOpen((current) => !current)}
          className={`absolute right-0 left-0 z-10 flex flex-col items-center transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            qrOpen ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}
          style={{
            top: -layout.documentQrButton / 2,
            transform: qrOpen ? 'translateY(16px) scale(0.84)' : 'translateY(0) scale(1)',
          }}
        >
          <div
            className="flex items-center justify-center rounded-full bg-[#F7F8FA] shadow-[0_-2px_10px_rgba(20,72,117,0.1)]"
            style={{
              height: layout.documentQrButton,
              width: layout.documentQrButton,
            }}
          >
            <img
              alt="QR"
              src={qrPlaceholderAsset}
              className="rounded-full object-contain"
              style={{
                height: layout.documentQrButton - 20,
                width: layout.documentQrButton - 20,
              }}
            />
          </div>
          <span className="mt-3 max-w-[86%] text-center text-[18px] leading-[24px] font-black text-[#0D2742]">
            Потяните для просмотра QR кода
          </span>
        </AnimatedPressable>

        <div
          onClick={() => setQrOpen(false)}
          className={`flex flex-1 cursor-pointer flex-col items-center justify-center px-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            qrOpen
              ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
              : 'pointer-events-none translate-y-4 scale-95 opacity-0'
          }`}
          style={{ paddingBottom: 'max(24px, env(safe-area-inset-bottom))' }}
        >
          {qrLoading ? (
            <div className="flex flex-col items-center gap-3.5 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF5FF]">
                <RefreshCw className="animate-spin text-[#176BC6]" size={28} strokeWidth={2.3} />
              </div>
              <span className="text-[16px] leading-[22px] font-black text-[#0D2742]">
                Загрузка QR-кода...
              </span>
              <span className="max-w-[240px] text-[13px] leading-[18px] font-semibold text-[#5E6A7A]">
                Формируем одноразовый код для предъявления документа
              </span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FFE7E9]">
                <AlertCircle className="text-[#D71920]" size={32} strokeWidth={2.2} />
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <span className="text-[18px] leading-[23px] font-black text-[#0D2742]">
                  Не удалось загрузить QR-код
                </span>
                <span className="max-w-[260px] text-[13px] leading-[18px] font-semibold text-[#5E6A7A]">
                  Отсутствует соединение с сервером. Проверьте подключение к сети и попробуйте снова.
                </span>
              </div>
              <AnimatedPressable
                onClick={(e: MouseEvent<HTMLButtonElement>) => {
                  e.stopPropagation();
                  triggerQrAttempt();
                }}
                className="mt-2 flex flex-row items-center gap-2 rounded-[16px] bg-[#176BC6] px-6 py-3 shadow-[0_4px_12px_rgba(23,107,198,0.28)]"
              >
                <RefreshCw color="#FFFFFF" size={17} strokeWidth={2.4} />
                <span className="text-[15px] leading-[20px] font-extrabold text-white">
                  Повторить
                </span>
              </AnimatedPressable>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

function getDeckCardStyle(
  index: number,
  pageIndex: number,
  deck: DeckTransition | null,
): React.CSSProperties {
  if (!deck) {
    const isCurrent = index === pageIndex;
    return {
      transform: isCurrent ? 'translateX(0%) scale(1)' : 'translateX(0%) scale(0.86)',
      opacity: isCurrent ? 1 : 0,
      zIndex: isCurrent ? 2 : 1,
      pointerEvents: isCurrent ? 'auto' : 'none',
    };
  }

  const { fromIndex, toIndex, dir, progress: t } = deck;

  if (index === fromIndex) {
    // Outgoing card: swings out in swipe direction (-dir * 56% * sin(pi*t)), shrinks 1 -> 0.86,
    // drops behind at t=0.46, and tucks back behind the new front card at t=1
    const xPct = -dir * 56 * Math.sin(t * Math.PI);
    const scale = 1 - 0.14 * Math.sin(Math.min(1, t * 1.4) * (Math.PI / 2));
    return {
      transform: `translateX(${xPct.toFixed(2)}%) scale(${scale.toFixed(4)})`,
      opacity: 1,
      zIndex: t < 0.46 ? 2 : 1,
      pointerEvents: 'none',
    };
  }

  if (index === toIndex) {
    // Incoming card: swings out behind on opposite side (+dir * 38% * sin(pi * t^0.82)),
    // crosses in front at t=0.46, and glides cleanly to center at scale 1.0
    const xPct = dir * 38 * Math.sin(Math.pow(t, 0.82) * Math.PI);
    const scale = 0.86 + 0.14 * Math.pow(t, 1.25);
    return {
      transform: `translateX(${xPct.toFixed(2)}%) scale(${scale.toFixed(4)})`,
      opacity: 1,
      zIndex: t < 0.46 ? 1 : 2,
      pointerEvents: 'none',
    };
  }

  return {
    transform: 'translateX(0%) scale(0.86)',
    opacity: 0,
    zIndex: 0,
    pointerEvents: 'none',
  };
}

const DocumentVisualCard = ({
  page,
  documentId,
  accent,
}: {
  page: DocumentPage;
  documentId: DemoDocument['id'];
  accent: string;
}) => {
  if (documentId === 'id-card') {
    const template =
      page.pageNumber === 1
        ? referenceDocumentTemplateAssets.idFront
        : referenceDocumentTemplateAssets.idBack;
    const aspect = page.pageNumber === 1 ? '1883 / 1920' : '977 / 989';

    return <TemplateDocumentCard aspect={aspect} pageNumber={page.pageNumber} template={template} />;
  }

  if (documentId === 'driver-license') {
    const template =
      page.pageNumber === 1
        ? referenceDocumentTemplateAssets.driverFront
        : referenceDocumentTemplateAssets.driverBack;
    const aspect = page.pageNumber === 1 ? '1010 / 1006' : '992 / 995';

    return <TemplateDocumentCard aspect={aspect} pageNumber={page.pageNumber} template={template} />;
  }

  return <GenericDocumentCard accent={accent} page={page} />;
};

const TemplateDocumentCard = ({
  template,
  aspect,
  pageNumber,
}: {
  template: string;
  aspect: string;
  pageNumber: number;
}) => (
  <div className="relative w-full max-w-[374px] overflow-hidden rounded-[22px] bg-white shadow-[0_5px_14px_rgba(20,72,117,0.22)]">
    <img
      alt={`Страница документа ${pageNumber}`}
      src={template}
      draggable={false}
      className="block w-full select-none object-cover"
      style={{ aspectRatio: aspect }}
    />
    <span className="absolute right-5 bottom-4 z-10 text-[17px] leading-[20px] font-black text-[#0D2742]">
      {pageNumber}
    </span>
  </div>
);

const GenericDocumentCard = ({
  page,
  accent,
}: {
  page: DocumentPage;
  accent: string;
}) => (
  <div
    className="relative flex w-full max-w-[374px] flex-col overflow-hidden rounded-[22px] bg-white p-4 shadow-[0_5px_14px_rgba(20,72,117,0.22)]"
    style={{ aspectRatio: `${layout.documentCardWidth} / ${layout.documentCardHeight}` }}
  >
    <div className="pointer-events-none absolute inset-0 opacity-90">
      <div
        className="absolute rounded-full bg-[#DDEBF6]"
        style={{ height: 90, left: 58, top: 120, width: 255, transform: 'rotate(-22deg)' }}
      />
      <div
        className="absolute rounded-full bg-[#E1F3E8]"
        style={{ height: 116, right: -24, top: 126, width: 235, transform: 'rotate(-20deg)' }}
      />
      <div
        className="absolute rounded-full bg-[#DDEBF6]"
        style={{ height: 82, left: 4, top: 242, width: 294, transform: 'rotate(18deg)' }}
      />
      <span className="absolute bottom-5 left-24 text-[112px] leading-[120px] font-black text-[#D9E7F4]">
        TD
      </span>
    </div>

    <div
      className="pointer-events-none absolute rounded-full opacity-[0.08]"
      style={{
        backgroundColor: accent,
        height: 160,
        right: -54,
        top: 120,
        width: 360,
        transform: 'rotate(-16deg)',
      }}
    />

    <div className="relative z-10 flex flex-row items-center gap-2">
      <div
        className="flex h-[34px] w-[34px] items-center justify-center rounded-full border-2"
        style={{ borderColor: accent }}
      >
        <span className="text-[7.4px] leading-[8.8px] font-black" style={{ color: accent }}>
          TD
        </span>
      </div>
      <div className="flex-1">
        <div className="text-[7.4px] leading-[8.8px] font-black text-[#0A4E97] uppercase">
          Tunduk
        </div>
        <div className="text-[6.2px] leading-[7.2px] font-extrabold text-[#798494]">
          ЛОКАЛЬНЫЙ ТЕСТОВЫЙ МАКЕТ
        </div>
      </div>
      <span className="text-[17px] leading-[20px] font-black text-[#0D2742]">
        {page.pageNumber}
      </span>
    </div>

    <div className="relative z-10 flex flex-1 flex-row gap-3 pt-4">
      {page.pageNumber === 1 ? (
        <div className="flex w-[92px] flex-col items-center gap-2">
          <span className="text-[7.4px] leading-[8.8px] font-black text-[#0D2742]">FAKE SIGN</span>
        </div>
      ) : null}
      <div className="flex flex-1 flex-col gap-1">
        <div className="mb-1 text-[9.2px] leading-[10.8px] font-black text-[#0A4E97]">
          {page.title}
        </div>
        {page.fields.map((field) => (
          <div key={`${field.label}-${field.value}`} className="flex flex-col gap-0.5">
            <span className="text-[6.2px] leading-[7.2px] font-extrabold text-[#798494]">
              {field.label}
            </span>
            <span className="text-[7.4px] leading-[8.8px] font-black text-[#0D2742]">
              {field.value}
            </span>
          </div>
        ))}
      </div>
    </div>

    <span className="relative z-10 self-start rounded-full bg-[#FFE7E9] px-2 py-1 text-[6.2px] leading-[7.2px] font-black text-[#D71920]">
      ТЕСТОВЫЙ ДОКУМЕНТ
    </span>
  </div>
);
