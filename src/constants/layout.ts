const refPx = (value: number) => Math.round(value / 2);

export const layout = {
  frameWidth: 375,
  maxContentWidth: 430,
  horizontalPadding: refPx(40), // 20px
  contentWidth: refPx(670), // 335px
  refTopActionsWidth: refPx(160), // 80px
  refTopActionsHeight: refPx(65), // 33px
  refPromoWidth: refPx(304), // 152px
  refPromoHeight: refPx(166), // 83px
  refSearchHeight: refPx(115), // 58px
  refFineHeight: refPx(112), // 56px
  refDocTileWidth: refPx(325), // 163px
  refDocTileHeight: refPx(155), // 78px
  refHealthWidth: refPx(381), // 191px
  refHealthHeight: refPx(168), // 84px
  refLifeCardWidth: refPx(325), // 163px
  refLifeCardHeight: refPx(246), // 123px
  refLifeCardShortHeight: refPx(244), // 122px
  refCategoriesHeight: refPx(645), // 323px
  refHistorySmallWidth: refPx(480), // 240px
  refHistorySmallHeight: refPx(188), // 94px
  refHistoryLargeHeight: refPx(372), // 186px
  refProfileGroupMainHeight: refPx(383), // 192px
  refProfileGroupSecurityHeight: refPx(400), // 200px
  refProfileGroupSettingsHeight: refPx(384), // 192px
  refProfileGroupAgreementHeight: refPx(177), // 89px
  refDocumentsNoticeHeight: refPx(149), // 75px
  refDocumentsListHeight: refPx(820), // 410px
  refDocumentsRefreshHeight: refPx(81), // 41px
  refHelpBadgeSize: refPx(42), // 21px
  refPagerDotSize: refPx(16), // 8px
  refPagerPillWidth: refPx(48), // 24px
  bottomNavHeight: 74,
  bottomNavHorizontal: 18,
  bottomNavBottom: 24,
  bottomNavIconWidth: 31,
  bottomNavIconHeight: 28,
  headerHeight: 56,
  documentCardWidth: 326,
  documentCardHeight: 344,
  documentCardTopGap: 56,
  documentQrButton: 96,
  qrSheetCollapsedHeight: 112,
  qrSheetOpenHeight: 400,
  qrImageSize: 178,
  profileAvatarSize: 90,
  pinButtonSize: 80,
  pinDotSize: 26,
  pinKeyboardGap: 12,
} as const;
