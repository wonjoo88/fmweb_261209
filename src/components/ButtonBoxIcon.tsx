import { cn } from 'cn'
import { DropdownMenuItem } from './ui/dropdown-menu'

export type BoxColor = 'green' | 'blue' | 'violet' | 'amber' | 'red' | 'gray'

const BOX_COLOR: Record<BoxColor, string> = {
  green: 'bg-green-100 [&_svg]:stroke-green-800',
  blue: 'bg-blue-100 [&_svg]:stroke-blue-800',
  violet: 'bg-violet-100 [&_svg]:stroke-violet-800',
  amber: 'bg-amber-100 [&_svg]:stroke-amber-800',
  red: 'bg-red-100 [&_svg]:stroke-red-800',
  gray: 'bg-gray-100 [&_svg]:stroke-gray-700',
}

interface ButtonBoxIconProps {
  boxIcon?: React.ReactNode
  color?: BoxColor
  title: string
  smIcon?: React.ReactNode
  description?: string
  onSelect?: () => void
}

export default function ButtonBoxIcon({
  boxIcon,
  color = 'green',
  title,
  smIcon,
  description,
  onSelect,
}: ButtonBoxIconProps) {
  return (
    <DropdownMenuItem className="flex items-center p-2" onSelect={onSelect}>
      <div
        className={cn(
          'flex h-10 w-10 items-center justify-center rounded-sm p-2',
          BOX_COLOR[color],
        )}
      >
        {boxIcon}
      </div>
      <div>
        <p className="flex items-center gap-1">
          {title}
          <span className="text-muted-foreground">{smIcon}</span>
        </p>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
    </DropdownMenuItem>
  )
}
