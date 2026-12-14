export const URLS = {
  HOME: '/',
  LOGIN: '/login',

  INBOUND: '/dtin',
  OUTBOUND: '/dtob',
  RETURNS: '/dtrt',

  STOCK_REALTIME: '/stock/dtivr',
  STOCK_DAILY: '/stock/dtiv',
  STOCK_PERIOD: '/stock/dtivh',
  STOCK_EXPIRY: '/stock/dtive',

  SKU: '/sku',

  NEW_INBOUND_NOTICE: '/new/pdavnt',
  NEW_SKU_REQUEST: '/new/sku/pdsku',
  NEW_SKU_LIST: '/new/sku/pdiv',
  NEW_BUNDLE_REQUEST: '/new/bundle/pdvb',
  NEW_BUNDLE_LIST: '/new/bundle/pdvbrs',
  NEW_GWP_REQUEST: '/new/gwp/pdgwp',
  NEW_OFFLINE_ORDER: '/new/offline-order/pdofrq',
  NEW_OFFLINE_TRACKING: '/new/offline-order/pdofrqi',
  NEW_LABEL_CREATE: '/new/sub-label/pdctlb',
  NEW_LABEL_PRINT: '/new/sub-label/pdptlb',
} as const
