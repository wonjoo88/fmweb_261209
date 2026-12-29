import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import type { DtinItem } from '@/types/dtin'

interface DtinDetailProps {
  item: DtinItem
}

// 수량을 글자로 바꾼다. 값이 없으면 0, 세 자리마다 쉼표
const toCount = (value?: number) => (value ?? 0).toLocaleString()

export default function DtinDetail({ item }: DtinDetailProps) {
  const { prodList } = item

  // 합계. 값이 없는 수량은 0으로 더한다
  const totalExpQty = prodList.reduce((sum, prod) => sum + (prod.expQty ?? 0), 0)
  const totalQty = prodList.reduce((sum, prod) => sum + prod.qty, 0)
  const totalExcQty = prodList.reduce((sum, prod) => sum + (prod.excQty ?? 0), 0)

  return (
    <div className="flex flex-col gap-3 text-xs">
      <div className="flex gap-8">
        <div className="flex gap-2">
          <span className="text-muted-foreground">고객명</span>
          <span className="font-medium">{item.contactName || '—'}</span>
        </div>
        <div className="flex gap-2">
          <span className="text-muted-foreground">연락처</span>
          <span className="font-medium">{item.contactTel || '—'}</span>
        </div>
      </div>

      <div className="text-muted-foreground">
        제품 목록 ({prodList.length}종) · 전체 {toCount(item.prodQty)}개
      </div>

      <Table className="text-xs">
        <TableHeader className="border-b [&_th]:text-muted-foreground">
          <TableRow>
            <TableHead>SKU</TableHead>
            <TableHead className="text-right">입고 전체 수량</TableHead>
            <TableHead className="text-right">사용가능수량</TableHead>
            <TableHead className="text-right">오류수량</TableHead>
            <TableHead>단위</TableHead>
            <TableHead>상품명</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {prodList.map((prod, index) => (
            <TableRow key={`${prod.sku}-${index}`}>
              <TableCell className="font-mono">{prod.sku}</TableCell>
              <TableCell className="text-right font-mono">{toCount(prod.expQty)}</TableCell>
              <TableCell className="text-right font-mono">{toCount(prod.qty)}</TableCell>
              <TableCell className="text-right font-mono">{toCount(prod.excQty)}</TableCell>
              <TableCell>{prod.unit}</TableCell>
              <TableCell>{prod.productName}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter className="bg-transparent">
          <TableRow>
            <TableCell>합계</TableCell>
            <TableCell className="text-right font-mono">{toCount(totalExpQty)}</TableCell>
            <TableCell className="text-right font-mono">{toCount(totalQty)}</TableCell>
            <TableCell className="text-right font-mono">{toCount(totalExcQty)}</TableCell>
            <TableCell colSpan={2} />
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  )
}
