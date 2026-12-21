import { useId } from 'react'
import { format } from 'date-fns'
import { Calendar } from '../ui/calendar'
import { Button } from '../ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Field, FieldLabel } from '../ui/field'

interface FormDatePickerProps {
  title: string
  value: Date | undefined
  onChange: (date: Date | undefined) => void
}

export default function FormDatePicker({ title, value, onChange }: FormDatePickerProps) {
  const id = useId()

  return (
    <Field>
      <FieldLabel htmlFor={id}>{title}</FieldLabel>
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" id={id} className="justify-start font-normal">
            {value ? format(value, 'yyyy-MM-dd') : <span>Pick a date</span>}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar mode="single" selected={value} onSelect={onChange} defaultMonth={value} />
        </PopoverContent>
      </Popover>
    </Field>
  )
}
