import { toast } from 'sonner'
import { Oval } from 'react-loader-spinner'
import { startOfDay, subDays } from 'date-fns'
import FormDatePicker from '@/components/form/FormDatePicker'
import FormSelect from '@/components/form/FormSelect'
import FormWmsLinkSelect from '@/components/form/FormWmsLinkSelect'
import PageHeader from '@/components/layout/PageHeader'
import PageDropDown from '@/components/PageDropDown'
import SearchPanel from '@/components/SearchPanel'
import StatusBadge from '@/components/StatusBadge'
import { ORDER_STATUS_OPTIONS, SEARCH_DT_OPTIONS } from '@/constants/options'
import { useState } from 'react'
import { api } from '@/lib/api'
import type {
  DtinItem,
  DtinListRequest,
  DtinListResponse,
  DtinSearchDt,
  DtinStatus,
} from '@/types/dtin'
import DataTable from '@/components/DataTable'
import { dtinColumns } from './columns'
import DtinDetail from './DtinDetail'
import { saveBlob } from '@/lib/download'
import TablePagination from '@/components/TablePagination'

interface DtinFilters {
  wmslk: string
  startDt: Date | undefined
  endDt: Date | undefined
  searchDt: string
  status: string
  keyword: string
}

// 처음 값. 초기화할 때도 이걸 다시 부른다
const createInitialFilters = (): DtinFilters => ({
  wmslk: '-100',
  startDt: subDays(new Date(), 7),
  endDt: new Date(),
  searchDt: 'REQ_DT',
  status: '',
  keyword: '',
})

type DtinCondition = Omit<DtinListRequest, 'pageNo' | 'pageSize'>

export default function DtinPage() {
  const [filters, setFilters] = useState(createInitialFilters)
  const [rows, setRows] = useState<DtinItem[]>([])
  const [loading, setLoading] = useState(false)

  const [total, setTotal] = useState(0) // 조건에 맞는 전체 건수
  const [pageNo, setPageNo] = useState(0) // 0이 첫 페이지
  const [pageSize, setPageSize] = useState(500)
  const [condition, setCondition] = useState<DtinCondition | null>(null) // 마지막으로 조회한 조건

  // 값 하나만 바꾸는 함수
  const setFilter = <K extends keyof DtinFilters>(key: K, value: DtinFilters[K]) =>
    setFilters((prev) => ({ ...prev, [key]: value }))

  const handleChangeStartDt = (date: Date | undefined) => {
    if (date && filters.endDt && startOfDay(date) > startOfDay(filters.endDt)) {
      toast.error('시작일은 종료일보다 늦을 수 없습니다.')
      return
    }
    setFilter('startDt', date)
  }

  const handleChangeEndDt = (date: Date | undefined) => {
    if (date && filters.startDt && startOfDay(date) < startOfDay(filters.startDt)) {
      toast.error('종료일은 시작일보다 빠를 수 없습니다.')
      return
    }
    setFilter('endDt', date)
  }

  // const handleSearch = async () => {
  //   if (loading) return

  //   if (!filters.startDt || !filters.endDt) {
  //     toast.error('조회 기간을 선택해주세요.')
  //     return
  //   }

  //   const params: DtinListRequest = {
  //     wmsLinkId: Number(filters.wmslk),
  //     startDt:
  //       Date.UTC(
  //         filters.startDt.getFullYear(),
  //         filters.startDt.getMonth(),
  //         filters.startDt.getDate(),
  //       ) / 1000,
  //     endDt:
  //       Date.UTC(
  //         filters.endDt.getFullYear(),
  //         filters.endDt.getMonth(),
  //         filters.endDt.getDate(),
  //         23,
  //         59,
  //         59,
  //       ) / 1000,
  //     searchDt: filters.searchDt as DtinSearchDt,
  //     search: filters.keyword.trim() || undefined,
  //     status: filters.status ? (filters.status as DtinStatus) : undefined,
  //     pageNo: 0,
  //     pageSize: 100,
  //   }

  //   setLoading(true)
  //   try {
  //     const res = await api.get<DtinListResponse>('/dtin', { params })
  //     setRows(res.data)
  //   } catch {
  //     toast.error('목록을 불러오지 못했습니다.')
  //   } finally {
  //     setLoading(false)
  //   }
  // }

  // 목록 한 페이지를 불러온다. 첫 페이지를 부를 때만 전체 건수도 같이 묻는다.
  const loadPage = async (cond: DtinCondition, nextPageNo: number, nextPageSize: number) => {
    if (loading) return

    const params: DtinListRequest = { ...cond, pageNo: nextPageNo, pageSize: nextPageSize }

    setLoading(true)
    try {
      const [listRes, cntRes] = await Promise.all([
        api.get<DtinListResponse>('/dtin', { params }),
        nextPageNo === 0 ? api.get<number>('/dtin/cnt', { params: cond }) : null,
      ])

      setRows(listRes.data)
      if (cntRes) setTotal(cntRes.data)
      setCondition(cond)
      setPageNo(nextPageNo)
      setPageSize(nextPageSize)
    } catch {
      toast.error('목록을 불러오지 못했습니다.')
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = () => {
    if (!filters.startDt || !filters.endDt) {
      toast.error('조회 기간을 선택해주세요.')
      return
    }

    const cond: DtinCondition = {
      wmsLinkId: Number(filters.wmslk),
      startDt:
        Date.UTC(
          filters.startDt.getFullYear(),
          filters.startDt.getMonth(),
          filters.startDt.getDate(),
        ) / 1000,
      endDt:
        Date.UTC(
          filters.endDt.getFullYear(),
          filters.endDt.getMonth(),
          filters.endDt.getDate(),
          23,
          59,
          59,
        ) / 1000,
      searchDt: filters.searchDt as DtinSearchDt,
      search: filters.keyword.trim() || undefined,
      status: filters.status ? (filters.status as DtinStatus) : undefined,
    }

    loadPage(cond, 0, pageSize)
  }

  const handlePageChange = (nextPageNo: number) => {
    if (!condition) return

    loadPage(condition, nextPageNo, pageSize)
  }

  // 페이지 크기를 바꾸면 첫 페이지부터 다시 부른다. 아직 조회 전이면 크기만 바꿔 둔다
  const handlePageSizeChange = (nextPageSize: number) => {
    if (!condition) {
      setPageSize(nextPageSize)
      return
    }

    loadPage(condition, 0, nextPageSize)
  }

  const handleExcelDown = async (item: DtinItem) => {
    try {
      const res = await api.get<Blob>(`/dtin/dn/${item.idx}`, { responseType: 'blob' })

      saveBlob(res.data, `inbound_${item.dataId ?? item.idx}.xlsx`)
    } catch {
      toast.error('엑셀 파일을 내려받지 못했습니다.')
    }
  }

  return (
    <div className="flex h-full flex-col">
      {loading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20">
          <Oval
            height="80"
            width="80"
            color="#8f51ff"
            secondaryColor="#ddd5ff"
            visible={loading}
            ariaLabel="oval-loading"
          />
        </div>
      )}
      <PageHeader
        badgeList={
          <>
            <StatusBadge status="COMPLETED" dot>
              입고완료 100
            </StatusBadge>
            <StatusBadge status="WORK" dot>
              작업중 1
            </StatusBadge>
            <StatusBadge status="STANDBY" dot>
              대기 1
            </StatusBadge>
          </>
        }
        dropDownBtns={<PageDropDown onSheet={() => {}} onExcelDown={() => {}} />}
      />
      <SearchPanel
        keywordPlaceholder="검색어를 입력해주세요."
        keyword={filters.keyword}
        onKeywordChange={(v) => setFilter('keyword', v)}
        detailSearch={
          <>
            <FormSelect
              title={'ORDER STATUS'}
              options={ORDER_STATUS_OPTIONS}
              emptyLabel={'선택안함'}
              value={filters.status}
              onChange={(v) => setFilter('status', v)}
            />
          </>
        }
        detailSearchTitle="Detailed Search"
        onSearch={handleSearch}
        onReset={() => {
          setFilters(createInitialFilters())
        }}
      >
        <FormWmsLinkSelect value={filters.wmslk} onChange={(v) => setFilter('wmslk', v)} />
        <FormDatePicker
          title="시작일"
          value={filters.startDt}
          onChange={handleChangeStartDt}
          disabled={filters.endDt && { after: filters.endDt }} // 종료일 뒤는 못 고름
        />
        <FormDatePicker
          title="종료일"
          value={filters.endDt}
          onChange={handleChangeEndDt}
          disabled={filters.startDt && { before: filters.startDt }} // 시작일 앞은 못 고름
        />
        <FormSelect
          title={'기준일자'}
          options={SEARCH_DT_OPTIONS}
          value={filters.searchDt}
          onChange={(v) => setFilter('searchDt', v)}
        />
      </SearchPanel>

      <div className="flex min-h-0 flex-1 flex-col">
        <DataTable
          columns={dtinColumns}
          data={rows}
          totalNum={total}
          persistKey="dtin"
          getRowId={(row) => String(row.idx)}
          renderDetail={(item) => <DtinDetail item={item} />}
          rowExcelDown={handleExcelDown}
        />
        <TablePagination
          pageNo={pageNo}
          pageSize={pageSize}
          total={total}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
        />
      </div>
    </div>
  )
}
