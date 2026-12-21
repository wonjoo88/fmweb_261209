import type { Option } from '@/types/common'
import { useEffect, useState } from 'react'
import FormSelect from './FormSelect'
import { api } from '@/lib/api'

const ALL_OPTION: Option = { value: '-100', label: '전체' }

interface WmsLinkItem {
  idx: number
  name: string
}

interface FormWmsLinkSelectProps {
  value: string
  onChange: (value: string) => void
}

export default function FormWmsLinkSelect({ value, onChange }: FormWmsLinkSelectProps) {
  const [options, setOptions] = useState<Option[]>([ALL_OPTION])

  useEffect(() => {
    const loadWmsLink = async () => {
      const res = await api.get<WmsLinkItem[]>('/wmslk/al')
      setOptions([ALL_OPTION, ...res.data.map((v) => ({ value: String(v.idx), label: v.name }))])
    }
    loadWmsLink()
  }, [])
  return <FormSelect title="WMS LINK" options={options} value={value} onChange={onChange} />
}
