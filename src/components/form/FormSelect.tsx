import type { Option } from '@/types/common'
import { Field, FieldLabel } from '../ui/field'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { useId, useState } from 'react'

interface FormSelectProps {
  title: string
  options?: Option[]
}

export default function FormSelect({ title, options }: FormSelectProps) {
  const id = useId()
  const [open, setOpen] = useState(false)

  return (
    <Field>
      <FieldLabel
        htmlFor={id}
        onClick={(e) => {
          e.preventDefault()
          setOpen(true)
        }}
      >
        {title}
      </FieldLabel>
      <Select defaultValue="" open={open} onOpenChange={setOpen}>
        <SelectTrigger id={id}>
          <SelectValue placeholder={title} />
        </SelectTrigger>
        <SelectContent>
          {options?.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  )
}
