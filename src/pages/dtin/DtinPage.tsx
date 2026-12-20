import PageHeader from '@/components/layout/PageHeader'
import PageDropDown from '@/components/PageDropDown'
import StatusBadge from '@/components/StatusBadge'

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
    </div>
  )
}
