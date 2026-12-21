import type { Option } from '@/types/common'
import { useEffect, useState } from 'react'
import FormSelect from './FormSelect'
import { api } from '@/lib/api'

interface WmsLinkItem {
  idx: number
  name: string
}

export default function FormWmsLinkSelect() {
  const [options, setOptions] = useState<Option[]>([])

  useEffect(() => {
    const loadWmsLink = async () => {
      const res = await api.get<WmsLinkItem[]>('/wmslk/al')
      setOptions(res.data.map((v) => ({ value: String(v.idx), label: v.name })))
    }
    loadWmsLink()
  }, [])
  return <FormSelect title="WMS LINK" options={options} />
}
