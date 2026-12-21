import { useId, useState } from 'react'
import { format } from 'date-fns'
import { Calendar } from '../ui/calendar'
import { Button } from '../ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Field, FieldLabel } from '../ui/field'

interface FormDatePickerProps {
  title: string
  value: Date | undefined
  onChange: (date: Date | undefined) => void
  // FormDatePicker: prop 하나 추가해서 Calendar 에 그대로 넘긴다
  disabled?: React.ComponentProps<typeof Calendar>['disabled']
}

export default function FormDatePicker({ title, value, onChange, disabled }: FormDatePickerProps) {
  const id = useId()
  const [open, setOpen] = useState(false)

  return (
    <Field>
      <FieldLabel htmlFor={id}>{title}</FieldLabel>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button variant="outline" id={id} className="justify-start font-normal">
            {value ? format(value, 'yyyy-MM-dd') : <span>Pick a date</span>}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            required
            selected={value}
            onSelect={(date) => {
              onChange(date)
              setOpen(false) // 고르면 닫기
            }}
            defaultMonth={value}
            disabled={disabled}
          />
        </PopoverContent>
      </Popover>
    </Field>
  )
}
