// 요청 (쿼리 파라미터)
export interface DashboardRequest {
  startDt: number
  endDt: number
}

// 주문 현황 차트의 하루치
export interface OrderChartItem {
  date: string // '2024-03-08'
  orderedCnt: number
  canceledCnt: number
  returnedCnt: number
}

// 주문 현황
export interface OrderStatus {
  totalOrderedCnt: number
  totalCanceledCnt: number
  totalReturnedCnt: number
  chartList: OrderChartItem[]
}

// 오늘 주문 요약
export interface SummaryTodayOrder {
  waitedObCnt: number
  completedObCnt: number
  returnedCnt: number
}

// 이번 달 주문 요약
export interface SummaryMonthOrder {
  orderedCnt: number
  completedObCnt: number
  canceledCnt: number
  returnedCnt: number
  completedObPer: number
  canceledPer: number
  returnedPer: number
}

// 재고 현황
export interface InventoryStatus {
  inCnt: number
  baseCnt: number
  availableOutboundQty: number
  day1Per: number
}

// 응답 전체
export interface DashboardResponse {
  orderStatus: OrderStatus
  summaryTodayOrder: SummaryTodayOrder
  summaryMonthOrder: SummaryMonthOrder
  inventoryStatus: InventoryStatus
}
