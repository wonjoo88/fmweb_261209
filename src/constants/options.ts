import type { Option } from '@/types/common'

// 입고: 검색 기준 날짜
export const SEARCH_DT_OPTIONS: Option[] = [
  { label: '입고접수일', value: 'REQ_DT' },
  { label: '창고도착일', value: 'WRHS_DT' },
  { label: '입고완료일', value: 'CMPL_DT' },
]

export const ORDER_STATUS_OPTIONS: Option[] = [
  { label: '예정', value: 'PLAN' },
  { label: '대기', value: 'STANDBY' },
  { label: '작업중', value: 'WORK' },
  { label: '작업완료', value: 'COMPLETED' },
  { label: '취소', value: 'CANCELED' },
]
