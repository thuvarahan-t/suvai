import { Easing } from 'react-native-reanimated';

export const recipeColors = {
  focusRing: 'rgba(220, 84, 38, 0.18)',
  glassHeart: 'rgba(255, 255, 255, 0.82)',
  glassBack: 'rgba(255, 255, 255, 0.80)',
  glassBottom: 'rgba(255, 255, 255, 0.88)',
  ingredientTile: '#F7F7F9',
  ingredientSeparator: '#F0F0F3',
  segmentShadow: '0 1px 4px rgba(0,0,0,0.08)',
} as const;

export const recipeLayout = {
  minimumTop: 56,
  avatar: 44,
  searchRadius: 13,
  searchRing: 3,
  iconSmall: 18,
  icon: 20,
  iconBack: 26,
  cardRatio: 4 / 3,
  bareIcon: 28,
  heroHeight: 390,
  heroBackTop: 54,
  sheetBottom: 150,
  sheetMinimumHeight: 420,
  segmentPadding: 3,
  segmentRadius: 11,
  segmentHeight: 42,
  ingredientTile: 46,
  ingredientImage: 34,
  ingredientRadius: 13,
  stickyBottom: 34,
  listErrorPadding: 80,
  listEmptyPadding: 70,
  listHeadingSkeletonWidth: 140,
  listMetaSkeletonWidth: 90,
  listTitleSkeletonWidth: 200,
  detailMetaSkeletonWidth: 110,
  detailTitleSkeletonWidth: 260,
} as const;

export const recipeType = {
  discoverLineHeight: 35,
  cardMetadataTracking: 0.13,
  detailTitle: { fontSize: 29, letterSpacing: -0.725, lineHeight: 34 },
  detailMetadataSize: 14,
  ingredientNameSize: 16,
  stepText: { fontSize: 16, lineHeight: 25 },
} as const;

export const recipeMotion = {
  ease: Easing.bezier(0.2, 0.8, 0.2, 1),
  entranceOffset: 16,
  itemDelay: 60,
  entranceDuration: 500,
  contentDuration: 600,
  heroDuration: 1200,
  heroScale: 1.12,
} as const;
