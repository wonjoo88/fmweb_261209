import { toast } from 'sonner'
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

export default function DtinPage() {
  const [startDt, setStartDt] = useState<Date | undefined>(() => subDays(new Date(), 7))
  const [endDt, setEndDt] = useState<Date | undefined>(() => new Date())

  const handleChangeStartDt = (date: Date | undefined) => {
    if (date && endDt && startOfDay(date) > startOfDay(endDt)) {
      toast.error('시작일은 종료일보다 늦을 수 없습니다.')
      return
    }
    setStartDt(date)
  }

  const handleChangeEndDt = (date: Date | undefined) => {
    if (date && startDt && startOfDay(date) < startOfDay(startDt)) {
      toast.error('종료일은 시작일보다 빠를 수 없습니다.')
      return
    }
    setEndDt(date)
  }

  return (
    <div>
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
        detailSearch={
          <>
            <FormSelect title={'ORDER STATUS'} options={ORDER_STATUS_OPTIONS} />
          </>
        }
        detailSearchTitle="Detailed Search"
        onSearch={() => {}}
        onReset={() => {
          setStartDt(subDays(new Date(), 7))
          setEndDt(new Date())
        }}
      >
        <FormWmsLinkSelect />
        <FormDatePicker title="시작일" value={startDt} onChange={handleChangeStartDt} />
        <FormDatePicker title="종료일" value={endDt} onChange={handleChangeEndDt} />
        <FormSelect title={'기준일자'} options={SEARCH_DT_OPTIONS} />
      </SearchPanel>
    </div>
  )
}
