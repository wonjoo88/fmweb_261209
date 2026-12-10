import { useQuery } from '@tanstack/react-query'
import { api } from "@/lib/api"
import type { DashboardResponse } from "@/types/main"

const fetchDashboard = async () => {
  const res = await api.get<DashboardResponse>('/index', {
    params: { startDt: 1685947131, endDt: 1685973480 },
  })
  return res.data
}


export default function DashboardPage() {

  const { data, isPending, isError } = useQuery({
    queryKey: ['dashboard'],
    queryFn: fetchDashboard,
  })

  if (isPending) return <div>불러오는 중...</div>
  if (isError) return <div>데이터를 불러오지 못했습니다</div>


   return <div>completedObCnt: {data.summaryTodayOrder.completedObCnt}</div>
}
