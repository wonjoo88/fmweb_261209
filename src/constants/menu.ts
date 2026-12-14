
import { URLS } from './urls'

export interface MenuItem {
  label: string
  path?: string
  children?: MenuItem[]
}

export const MENU: MenuItem[] = [
  { label: '입고현황', path: URLS.INBOUND },
  { label: '출고현황', path: URLS.OUTBOUND },
  { label: '반품현황', path: URLS.RETURNS },
  {
    label: '재고현황',
    children: [
      { label: '실시간', path: URLS.STOCK_REALTIME },
      { label: '일자별', path: URLS.STOCK_DAILY },
      { label: '기간별 IN/OUT내역', path: URLS.STOCK_PERIOD },
      { label: '유통기한별', path: URLS.STOCK_EXPIRY },
    ],
  },
  { label: 'SKU', path: URLS.SKU },
  {
    label: 'NEW',
    children: [
      { label: 'WHS Inbound Notice', path: URLS.NEW_INBOUND_NOTICE },
      {
        label: 'SKU',
        children: [
          { label: 'SKU 등록 요청', path: URLS.NEW_SKU_REQUEST },
          { label: '등록된 SKU 확인', path: URLS.NEW_SKU_LIST },
        ],
      },
      {
        label: 'Virtual Bundling',
        children: [
          { label: 'Virtual Bundling 요청', path: URLS.NEW_BUNDLE_REQUEST },
          { label: 'Virtual Bundling 등록 확인', path: URLS.NEW_BUNDLE_LIST },
        ],
      },
      {
        label: 'GWP',
        children: [{ label: 'GWP 등록 요청', path: URLS.NEW_GWP_REQUEST }],
      },
      {
        label: 'Offline Order 요청',
        children: [
          { label: 'Order', path: URLS.NEW_OFFLINE_ORDER },
          { label: '송장번호 확인', path: URLS.NEW_OFFLINE_TRACKING },
        ],
      },
      {
        label: 'Sub Label',
        children: [
          { label: '신규라벨생성', path: URLS.NEW_LABEL_CREATE },
          { label: '라벨출력', path: URLS.NEW_LABEL_PRINT },
        ],
      },
    ],
  },
]

export const flattenMenu = (items:MenuItem[]):MenuItem[] =>
  items.flatMap((item) => {

    const self = item.path ? [item] : []
    const below = flattenMenu(item.children ?? [])

    return [...self, ...below]
  })


export const MENU_PAGES = flattenMenu(MENU)
  