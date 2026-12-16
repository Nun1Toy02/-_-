import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { AnimatedPressable } from '@/components/AnimatedPressable';
import { BottomNavigation, type BottomTabKey } from '@/components/BottomNavigation';
import { PWAInstallButton } from '@/components/PWAInstallButton';
import { colors, layout } from '@/constants';
import { profilePortraitAsset, referenceHomeAssets } from '@/utils/assets';

const lifeSituations = [
  { title: 'Смена прописки', asset: referenceHomeAssets.lifeRegistration, aspect: '325 / 246' },
  { title: 'Услуги ЦОН', asset: referenceHomeAssets.lifeCsc, aspect: '325 / 246' },
  { title: 'Покупка жилья', asset: referenceHomeAssets.lifeHome, aspect: '325 / 244' },
  { title: 'Покупка авто', asset: referenceHomeAssets.lifeCar, aspect: '325 / 244' },
] as const;

const referenceDocumentTiles = [
  { id: 'id-card', label: 'ID-карта', asset: referenceHomeAssets.documentIdTile },
  { id: 'driver-license', label: 'Водительское удостоверение', asset: referenceHomeAssets.documentDriverTile },
] as const;

const serviceCategoryCells = Array.from({ length: 9 }, (_, index) => ({
  index,
  row: Math.floor(index / 3),
  col: index % 3,
}));

export const HomeScreen = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<BottomTabKey>('home');

  const openDocument = (id: string) => {
    navigate(`/documents/${id}`);
  };

  const openAllDocuments = () => {
    navigate('/documents-list');
  };

  const handleLogout = () => {
    navigate('/', { replace: true });
  };

  return (
    <div className="relative flex flex-1 flex-col overflow-hidden bg-[#C5E1FA]">
      <div
        className="no-scrollbar flex-1 overflow-y-auto px-5"
        style={{
          paddingTop: 'max(20px, calc(env(safe-area-inset-top) + 4px))',
          paddingBottom: `calc(env(safe-area-inset-bottom) + ${layout.bottomNavHeight + layout.bottomNavBottom + 36}px)`,
        }}
      >
        {activeTab === 'home' ? (
          <HomeTab onAllDocuments={openAllDocuments} onOpenDocument={openDocument} />
        ) : null}
        {activeTab === 'documents' ? (
          <DocumentsFeedTab onAllDocuments={openAllDocuments} onOpenDocument={openDocument} />
        ) : null}
        {activeTab === 'services' ? <ServicesTab /> : null}
        {activeTab === 'profile' ? <ProfileTab onLogout={handleLogout} /> : null}
      </div>
      <BottomNavigation activeTab={activeTab} onTabPress={setActiveTab} />
    </div>
  );
};

const HomeTab = ({
  onAllDocuments,
  onOpenDocument,
}: {
  onAllDocuments: () => void;
  onOpenDocument: (id: string) => void;
}) => (
  <div className="flex flex-col gap-3">
    <div className="animate-stagger-up" style={{ animationDelay: '0ms' }}>
      <HomeTop />
    </div>
    <div className="animate-stagger-up" style={{ animationDelay: '45ms' }}>
      <PromoRail />
    </div>
    <div className="animate-stagger-up" style={{ animationDelay: '90ms' }}>
      <SearchBar />
    </div>
    <div className="animate-stagger-up" style={{ animationDelay: '135ms' }}>
      <FineStatus />
    </div>
    <div className="animate-stagger-up flex flex-col gap-3" style={{ animationDelay: '180ms' }}>
      <h2 className="text-[22px] leading-[28px] font-black text-[#0D2742]">Мои документы</h2>
      <DocumentTileRow onOpenDocument={onOpenDocument} />
      <AllDocumentsLink onPress={onAllDocuments} />
    </div>
    <div className="animate-stagger-up" style={{ animationDelay: '230ms' }}>
      <LifeSituations />
    </div>
    <div className="animate-stagger-up" style={{ animationDelay: '280ms' }}>
      <HistoryPreview />
    </div>
  </div>
);

const DocumentsFeedTab = ({
  onAllDocuments,
  onOpenDocument,
}: {
  onAllDocuments: () => void;
  onOpenDocument: (id: string) => void;
}) => (
  <div className="animate-tab-fade-in flex flex-col gap-4">
    <h2 className="text-[22px] leading-[28px] font-black text-[#0D2742]">Мои документы</h2>
    <DocumentTileRow onOpenDocument={onOpenDocument} />
    <AllDocumentsLink onPress={onAllDocuments} />
    <h2 className="text-[22px] leading-[28px] font-black text-[#0D2742]">Здоровье</h2>
    <AnimatedPressable className="w-[191px] max-w-full overflow-hidden rounded-[18px]">
      <img
        alt="Здоровье"
        src={referenceHomeAssets.healthCard}
        className="block w-full aspect-[381/168] object-cover"
      />
    </AnimatedPressable>
    <div className="flex flex-row items-center justify-between">
      <h2 className="text-[22px] leading-[28px] font-black text-[#0D2742]">История услуг</h2>
      <div className="flex flex-row items-center">
        <span className="text-[18px] leading-[24px] font-black text-[#176BC6]">Все</span>
        <ChevronRight color={colors.primary} size={24} strokeWidth={2.2} />
      </div>
    </div>
    <div className="w-[240px] max-w-full self-center overflow-hidden rounded-[18px]">
      <img
        alt="Самозапрет на кредит"
        src={referenceHomeAssets.historyCredit}
        className="block w-full aspect-[480/188] object-cover"
      />
    </div>
    <div className="w-full overflow-hidden rounded-[18px]">
      <img
        alt="История услуг"
        src={referenceHomeAssets.historyPsychiatric}
        className="block w-full aspect-[670/372] object-cover"
      />
    </div>
    <div className="flex flex-row items-center justify-between">
      <h2 className="text-[22px] leading-[28px] font-black text-[#0D2742]">История оплат</h2>
      <div className="flex flex-row items-center">
        <span className="text-[18px] leading-[24px] font-black text-[#176BC6]">Все</span>
        <ChevronRight color={colors.primary} size={24} strokeWidth={2.2} />
      </div>
    </div>
  </div>
);

const ServicesTab = () => (
  <div className="animate-tab-fade-in flex flex-col gap-4 pt-3">
    <SearchBar />
    <SectionHeader title="Категории" />
    <div className="grid w-full grid-cols-3 gap-0 overflow-hidden rounded-[22px] aspect-[670/645]">
      {serviceCategoryCells.map(({ index, row, col }) => (
        <div
          key={index}
          className="animate-tile-pop h-full w-full bg-no-repeat"
          style={{
            animationDelay: `${index * 32}ms`,
            backgroundImage: `url(${referenceHomeAssets.servicesCategories})`,
            backgroundSize: '300% 300%',
            backgroundPosition: `${col * 50}% ${row * 50}%`,
          }}
        />
      ))}
    </div>
    <CategoryPager />
    <div className="animate-stagger-up" style={{ animationDelay: '180ms' }}>
      <LifeSituations action="all" />
    </div>
  </div>
);

const ProfileTab = ({ onLogout }: { onLogout: () => void }) => (
  <div className="animate-tab-fade-in flex flex-col items-center gap-5 pt-6">
    <img
      alt="Фото профиля"
      src={profilePortraitAsset}
      className="rounded-full object-cover object-top"
      style={{ height: layout.profileAvatarSize, width: layout.profileAvatarSize }}
    />
    <h2 className="w-full text-center text-[19px] leading-[23px] font-black text-[#0D2742]">
      ПРОКОПЕЦ НИКИТА ПАВЛОВИЧ
    </h2>
    <ProfileGroup asset={referenceHomeAssets.profileGroupMain} aspect="670 / 383" />
    <ProfileGroup asset={referenceHomeAssets.profileGroupSecurity} aspect="670 / 400" />
    <ProfileGroup asset={referenceHomeAssets.profileGroupSettings} aspect="670 / 384" />
    <ProfileGroup asset={referenceHomeAssets.profileGroupAgreement} aspect="670 / 177" />
    <PWAInstallButton />
    <AnimatedPressable onClick={onLogout} className="py-4 text-center">
      <span className="text-[18px] leading-[24px] font-black text-[#E9534D]">
        Выйти из аккаунта
      </span>
    </AnimatedPressable>
  </div>
);

const HomeTop = () => (
  <div className="flex flex-row items-center justify-between pt-1">
    <AnimatedPressable className="flex flex-row items-center gap-1">
      <span className="text-[18px] leading-[24px] font-black text-[#0D2742]">Прокопец Н.</span>
      <ChevronRight color={colors.primaryDark} size={22} strokeWidth={2.3} />
    </AnimatedPressable>
    <img
      alt="Быстрые действия"
      src={referenceHomeAssets.topActions}
      className="w-[80px] aspect-[160/65] object-contain"
    />
  </div>
);

const PromoRail = () => (
  <div className="no-scrollbar -mx-5 flex flex-row gap-3 overflow-x-auto px-5">
    <PromoCard
      asset={referenceHomeAssets.promoPresident}
      aspect="304 / 166"
      colorsList={['#243B60', '#3E86B7']}
      label="ОБРАЩЕНИЕ К ПРЕЗИДЕНТУ"
    />
    <PromoCard
      asset={referenceHomeAssets.promoCorruption}
      aspect="303 / 166"
      colorsList={['#173A60', '#0A66B5']}
      label="СООБЩИТЬ О КОРРУПЦИИ"
    />
    <PromoCard
      aspect="304 / 166"
      colorsList={['#024F8F', '#0679C8']}
      label="ОСТЕРЕГАЙТЕСЬ МОШЕННИКОВ"
    />
  </div>
);

const PromoCard = ({
  asset,
  aspect,
  colorsList,
  label,
}: {
  asset?: string;
  aspect: string;
  colorsList: [string, string];
  label: string;
}) => (
  <AnimatedPressable
    className="w-[152px] shrink-0 overflow-hidden rounded-[18px] border-2 border-white"
    style={{ aspectRatio: aspect }}
  >
    {asset ? (
      <img alt={label} src={asset} className="block h-full w-full object-cover" />
    ) : (
      <div
        className="flex h-full w-full flex-col justify-center gap-1 p-2"
        style={{ background: `linear-gradient(135deg, ${colorsList[0]}, ${colorsList[1]})` }}
      >
        <span className="self-start rounded-full bg-[#36B7E5] px-2 text-[11px] leading-[15px] font-black text-white">
          {label.split(' ')[0]}
        </span>
        <span className="text-[11px] leading-[15px] font-black text-white uppercase">
          {label.replace(label.split(' ')[0], '').trim()}
        </span>
      </div>
    )}
  </AnimatedPressable>
);

const SearchBar = () => (
  <div className="w-full overflow-hidden rounded-[22px]">
    <img
      alt="Поиск"
      src={referenceHomeAssets.searchBar}
      className="block w-full aspect-[670/115] object-cover"
    />
  </div>
);

const FineStatus = () => (
  <div className="w-full overflow-hidden rounded-[18px]">
    <img
      alt="Статус штрафов"
      src={referenceHomeAssets.fineStatus}
      className="block w-full aspect-[670/112] object-cover"
    />
  </div>
);

const DocumentTileRow = ({ onOpenDocument }: { onOpenDocument: (id: string) => void }) => (
  <div className="grid grid-cols-2 gap-2.5">
    {referenceDocumentTiles.map((document) => (
      <AnimatedPressable
        key={document.id}
        aria-label={document.label}
        onClick={() => onOpenDocument(document.id)}
        className="w-full overflow-hidden rounded-[18px]"
      >
        <img
          alt={document.label}
          src={document.asset}
          className="block w-full aspect-[325/155] object-cover"
        />
      </AnimatedPressable>
    ))}
  </div>
);

const AllDocumentsLink = ({ onPress }: { onPress: () => void }) => (
  <AnimatedPressable
    onClick={onPress}
    className="flex flex-row items-center gap-1 self-center pt-1 pb-2"
  >
    <span className="text-[22px] leading-[28px] font-black text-[#176BC6]">Все документы</span>
    <ChevronRight color={colors.primary} size={30} strokeWidth={2.2} />
  </AnimatedPressable>
);

type SectionAction = 'all' | 'help';

const SectionHeader = ({ title, action }: { title: string; action?: SectionAction }) => (
  <div className="flex flex-row items-center justify-between">
    <h2 className="text-[22px] leading-[28px] font-black text-[#0D2742]">{title}</h2>
    {action === 'all' ? (
      <div className="flex flex-row items-center">
        <span className="text-[18px] leading-[24px] font-black text-[#176BC6]">Все</span>
        <ChevronRight color={colors.primary} size={24} strokeWidth={2.1} />
      </div>
    ) : null}
    {action === 'help' ? (
      <div
        className="flex items-center justify-center rounded-full bg-[#176BC6]"
        style={{ height: layout.refHelpBadgeSize, width: layout.refHelpBadgeSize }}
      >
        <span className="text-[15px] leading-[18px] font-black text-white">?</span>
      </div>
    ) : null}
  </div>
);

const LifeSituations = ({ action = 'help' }: { action?: SectionAction }) => (
  <div className="flex flex-col gap-3">
    <SectionHeader action={action} title="Жизненные ситуации" />
    <div className="grid grid-cols-2 gap-3">
      {lifeSituations.map((situation) => (
        <div key={situation.title} className="w-full overflow-hidden rounded-[14px]">
          <img
            alt={situation.title}
            src={situation.asset}
            className="block w-full object-cover"
            style={{ aspectRatio: situation.aspect }}
          />
        </div>
      ))}
    </div>
  </div>
);

const CategoryPager = () => (
  <div className="-mt-1 flex flex-row items-center justify-center gap-2">
    <div
      className="rounded-full bg-[#12BEB0]"
      style={{ height: layout.refPagerDotSize, width: layout.refPagerPillWidth }}
    />
    <div
      className="rounded-full bg-[#8AD9BC]"
      style={{ height: layout.refPagerDotSize, width: layout.refPagerDotSize }}
    />
  </div>
);

const HistoryPreview = () => (
  <div className="flex flex-col gap-3">
    <SectionHeader action="all" title="История услуг" />
    <div className="flex flex-col gap-1 rounded-[18px] bg-white p-4">
      <div className="text-[18px] leading-[24px] font-black text-[#0D2742]">
        Самозапрет на кредит
      </div>
      <div className="text-[14px] leading-[20px] font-extrabold text-[#798494]">
        23.06.2026 15:04
      </div>
      <div className="text-[14px] leading-[20px] font-extrabold text-[#798494]">
        Орган: Кредитные Бюро
      </div>
    </div>
  </div>
);

const ProfileGroup = ({ asset, aspect }: { asset: string; aspect: string }) => (
  <div className="w-full overflow-hidden rounded-[22px]">
    <img
      alt=""
      src={asset}
      className="block w-full object-cover"
      style={{ aspectRatio: aspect }}
    />
  </div>
);
