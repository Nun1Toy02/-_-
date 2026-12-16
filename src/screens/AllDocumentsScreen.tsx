import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { AnimatedPressable } from '@/components/AnimatedPressable';
import { ReferenceIcon } from '@/components/ReferenceIcon';
import { colors, layout } from '@/constants';
import { referenceDocumentListAssets } from '@/utils/assets';

const documentRows = [
  { title: 'Идентификационная карта', route: 'id-card', height: '14.5%' },
  { title: 'Водительское удостоверение', route: 'driver-license', height: '14.5%' },
  { title: 'Свидетельство о регистрации ТС', route: 'vehicle-registration', height: '14.5%' },
  { title: 'Пенсионное удостоверение', route: 'pension-card', height: '14.5%' },
  { title: 'Полис страхования автогражданской ответственности', route: 'vehicle-registration', height: '18.5%' },
] as const;

export const AllDocumentsScreen = () => {
  const navigate = useNavigate();
  const [refreshKey, setRefreshKey] = useState(0);

  const triggerRefresh = () => {
    setRefreshKey((k) => k + 1);
  };

  return (
    <div className="flex flex-1 flex-col overflow-hidden bg-[#C5E1FA]">
      <header
        className="flex w-full shrink-0 flex-row items-center px-5"
        style={{
          minHeight: layout.headerHeight + 12,
          paddingTop: 'max(8px, env(safe-area-inset-top))',
        }}
      >
        <AnimatedPressable
          aria-label="Назад"
          onClick={() => navigate(-1)}
          className="flex items-center justify-center"
          style={{ height: layout.headerHeight, width: layout.headerHeight }}
        >
          <ChevronLeft color={colors.text} size={32} strokeWidth={2.1} />
        </AnimatedPressable>
        <h1 className="min-w-0 flex-1 text-center text-[22px] leading-[28px] font-black text-[#0D2742]">
          Ваши документы
        </h1>
        <AnimatedPressable
          aria-label="Обновить"
          onClick={triggerRefresh}
          className="flex items-center justify-center"
          style={{ height: layout.headerHeight, width: layout.headerHeight }}
        >
          <div key={refreshKey} className={refreshKey > 0 ? 'animate-spin-once' : ''}>
            <ReferenceIcon color={colors.primary} name="refresh" size={34} />
          </div>
        </AnimatedPressable>
      </header>

      <div
        className="no-scrollbar flex flex-1 flex-col overflow-y-auto px-5"
        style={{ paddingBottom: 'max(24px, calc(env(safe-area-inset-bottom) + 12px))' }}
      >
        <div className="w-full shrink-0 overflow-hidden rounded-[22px]">
          <img
            alt="Уведомление"
            src={referenceDocumentListAssets.notice}
            className="block w-full aspect-[527/149] object-cover"
          />
        </div>

        <div className="relative mt-4 w-full shrink-0 overflow-hidden rounded-[22px]">
          <img
            alt="Список документов"
            src={referenceDocumentListAssets.listCard}
            className="block w-full aspect-[527/820] object-cover"
          />
          <div className="absolute inset-0 pt-[2%]">
            {documentRows.map((row) => (
              <AnimatedPressable
                key={row.title}
                aria-label={row.title}
                onClick={() => navigate(`/documents/${row.route}`)}
                className="block w-full"
                style={{ height: row.height }}
              />
            ))}
          </div>
        </div>

        <div className="mt-auto pt-4">
          <AnimatedPressable
            aria-label="Обновить список документов"
            onClick={triggerRefresh}
            className="w-full overflow-hidden rounded-[18px]"
          >
            <img
              alt="Обновить"
              src={referenceDocumentListAssets.refreshButton}
              className="block w-full aspect-[527/81] object-cover"
            />
          </AnimatedPressable>
        </div>
      </div>
    </div>
  );
};
