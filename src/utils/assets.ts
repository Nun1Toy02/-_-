import type { DemoDocumentId } from '@/types/document';

import qrPlaceholderAsset from '../../assets/images/test-qr-placeholder.png';
import profilePortraitAsset from '../../assets/replaceable/photo_2026-07-15_16-30-38.jpg';

import promoPresident from '../../assets/images/ref-promo-president.jpg';
import promoCorruption from '../../assets/images/ref-promo-corruption.jpg';
import topActions from '../../assets/images/ref-top-actions.jpg';
import searchBar from '../../assets/images/ref-search-bar.jpg';
import fineStatus from '../../assets/images/ref-fine-status.jpg';
import documentIdTile from '../../assets/images/ref-doc-id-tile.jpg';
import documentDriverTile from '../../assets/images/ref-doc-driver-tile.jpg';
import healthCard from '../../assets/images/ref-health-card.jpg';
import lifeRegistration from '../../assets/images/ref-life-registration.jpg';
import lifeCsc from '../../assets/images/ref-life-csc.jpg';
import lifeHome from '../../assets/images/ref-life-home.jpg';
import lifeCar from '../../assets/images/ref-life-car.jpg';
import historyCredit from '../../assets/images/ref-history-credit.jpg';
import historyPsychiatric from '../../assets/images/ref-history-psy.jpg';
import servicesCategories from '../../assets/images/ref-services-categories.jpg';
import profileGroupMain from '../../assets/images/ref-profile-group-main.jpg';
import profileGroupSecurity from '../../assets/images/ref-profile-group-security.jpg';
import profileGroupSettings from '../../assets/images/ref-profile-group-settings.jpg';
import profileGroupAgreement from '../../assets/images/ref-profile-group-agreement.jpg';

import notice from '../../assets/images/ref-documents-notice.jpg';
import listCard from '../../assets/images/ref-documents-list-card.jpg';
import refreshButton from '../../assets/images/ref-documents-refresh.jpg';

import navHome from '../../assets/images/ref-nav-home.png';
import navHomeActive from '../../assets/images/ref-nav-home-active.png';
import navDocuments from '../../assets/images/ref-nav-documents.png';
import navDocumentsActive from '../../assets/images/ref-nav-documents-active.png';
import navServices from '../../assets/images/ref-nav-services.png';
import navServicesActive from '../../assets/images/ref-nav-services-active.png';
import navProfile from '../../assets/images/ref-nav-profile.png';
import navProfileActive from '../../assets/images/ref-nav-profile-active.png';

import idFront from '../../assets/images/ref-doc-id-front-template.png';
import idBack from '../../assets/images/ref-doc-id-back-template.png';
import driverFront from '../../assets/images/ref-doc-driver-front-template.png';
import driverBack from '../../assets/images/ref-doc-driver-back-template.jpg';

import docIdCard from '../../assets/images/doc-id-card.png';
import docDriverCard from '../../assets/images/doc-driver-card.png';
import docVehicleCard from '../../assets/images/doc-vehicle-card.png';
import docPensionCard from '../../assets/images/doc-pension-card.png';

export { qrPlaceholderAsset, profilePortraitAsset };

export const referenceHomeAssets = {
  promoPresident,
  promoCorruption,
  topActions,
  searchBar,
  fineStatus,
  documentIdTile,
  documentDriverTile,
  healthCard,
  lifeRegistration,
  lifeCsc,
  lifeHome,
  lifeCar,
  historyCredit,
  historyPsychiatric,
  servicesCategories,
  profileGroupMain,
  profileGroupSecurity,
  profileGroupSettings,
  profileGroupAgreement,
};

export const referenceDocumentListAssets = {
  notice,
  listCard,
  refreshButton,
};

export const referenceNavAssets = {
  home: navHome,
  homeActive: navHomeActive,
  documents: navDocuments,
  documentsActive: navDocumentsActive,
  services: navServices,
  servicesActive: navServicesActive,
  profile: navProfile,
  profileActive: navProfileActive,
};

export const referenceDocumentTemplateAssets = {
  idFront,
  idBack,
  driverFront,
  driverBack,
};

export const documentCardAssets: Record<DemoDocumentId, string> = {
  'id-card': docIdCard,
  'driver-license': docDriverCard,
  'vehicle-registration': docVehicleCard,
  'pension-card': docPensionCard,
};
