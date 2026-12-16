import { AnimatedPressable } from '@/components/AnimatedPressable';
import { layout } from '@/constants';
import { referenceNavAssets } from '@/utils/assets';

export type BottomTabKey = 'home' | 'documents' | 'services' | 'profile';

type BottomNavigationProps = {
  activeTab: BottomTabKey;
  onTabPress: (tab: BottomTabKey) => void;
};

const tabs: {
  key: BottomTabKey;
  label: string;
  asset: string;
  activeAsset: string;
}[] = [
  {
    key: 'home',
    label: 'Главная',
    asset: referenceNavAssets.home,
    activeAsset: referenceNavAssets.homeActive,
  },
  {
    key: 'documents',
    label: 'Документы',
    asset: referenceNavAssets.documents,
    activeAsset: referenceNavAssets.documentsActive,
  },
  {
    key: 'services',
    label: 'Услуги',
    asset: referenceNavAssets.services,
    activeAsset: referenceNavAssets.servicesActive,
  },
  {
    key: 'profile',
    label: 'Профиль',
    asset: referenceNavAssets.profile,
    activeAsset: referenceNavAssets.profileActive,
  },
];

export const BottomNavigation = ({ activeTab, onTabPress }: BottomNavigationProps) => (
  <nav
    aria-label="Основная навигация"
    className="absolute z-20 flex flex-row items-center justify-around rounded-[28px] bg-white px-2 shadow-[0_8px_22px_rgba(13,39,66,0.22)]"
    style={{
      bottom: 'max(20px, calc(env(safe-area-inset-bottom) + 8px))',
      height: layout.bottomNavHeight,
      left: layout.bottomNavHorizontal,
      right: layout.bottomNavHorizontal,
    }}
  >
    {tabs.map(({ key, label, asset, activeAsset }) => {
      const active = activeTab === key;
      const iconAsset = active ? activeAsset : asset;

      return (
        <AnimatedPressable
          key={key}
          aria-label={label}
          aria-current={active ? 'page' : undefined}
          onClick={() => onTabPress(key)}
          className="flex min-w-0 flex-1 flex-col items-center justify-center gap-1"
        >
          <div
            className="flex h-8 items-center justify-center transition-transform duration-200 ease-out"
            style={{ transform: active ? 'scale(1.08)' : 'scale(1)' }}
          >
            <img
              alt=""
              src={iconAsset}
              className="object-contain"
              style={{
                height: layout.bottomNavIconHeight,
                width: layout.bottomNavIconWidth,
              }}
            />
          </div>
          <span
            className={`min-w-0 text-center text-[12px] leading-[16px] font-extrabold transition-colors duration-150 ${
              active ? 'text-[#176BC6]' : 'text-[#6C7280]'
            }`}
          >
            {label}
          </span>
        </AnimatedPressable>
      );
    })}
  </nav>
);
