// 검색 기준 날짜: 입고접수일 | 창고도착일 | 입고완료일
export type DtinSearchDt = 'REQ_DT' | 'WRHS_DT' | 'CMPL_DT'

// 입고 상태: 예정 | 대기 | 작업 | 완료 | 취소 | 알 수 없음
export type DtinStatus = 'PLAN' | 'STANDBY' | 'WORK' | 'COMPLETED' | 'CANCELED' | 'UNKNOW'

// 요청 (쿼리 파라미터)
export interface DtinListRequest {
  wmsLinkId: number
  startDt: number
  endDt: number
  searchDt: DtinSearchDt
  search?: string
  status?: DtinStatus
  pageNo: number // 0이 첫 페이지
  pageSize: number
}

// 입고 제품 한 줄
export interface DtinProduct {
  sku: string
  productName?: string
  expQty?: number // 입고 예정 수량
  qty: number // 입고 수량
  excQty?: number // 오류 수량
  unit: string
}

// 입고 한 건
export interface DtinItem {
  idx: number
  wmsId: number
  wmsLinkId: number
  wmsLinkName: string
  statusOriginalCode?: string | null // 입고상태 원본 코드
  status: DtinStatus
  ganNo?: string // 접수번호
  clntName: string
  cntyCd: string
  reqDt: number // 접수일
  sipDt: number // 배송일
  etaDt: number // 도착예정일
  arvDt: number // 도착일
  prodList: DtinProduct[]
  prodQty: number // 제품 전체 수량
  contactName?: string
  contactTel?: string
  dataId?: string // WMS 쪽 입고 아이디
  dataRegDt?: number // 입고 등록일
  dataUpdDt?: number // 입고 변경일
  regDt: number // 시스템 등록일
  updDt: number // 시스템 변경일
}

// 응답 전체: 입고 목록
export type DtinListResponse = DtinItem[]
