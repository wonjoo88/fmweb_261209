import FormSelect from '@/components/form/FormSelect'
import FormWmsLinkSelect from '@/components/form/FormWmsLinkSelect'
import PageHeader from '@/components/layout/PageHeader'
import PageDropDown from '@/components/PageDropDown'
import SearchPanel from '@/components/SearchPanel'
import StatusBadge from '@/components/StatusBadge'
import { ORDER_STATUS_OPTIONS, SEARCH_DT_OPTIONS } from '@/constants/options'

export default function DtinPage() {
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
        onReset={() => {}}
      >
        <FormWmsLinkSelect />
        <FormSelect title={'기준일자'} options={SEARCH_DT_OPTIONS} />
      </SearchPanel>
    </div>
  )
}
