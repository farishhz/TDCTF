'use client'

import { motion } from 'framer-motion'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/ui/table'
import { cn } from '@/shared/lib/utils'

export type BaseScoreboardColumn<TEntry> = {
  key: string
  header: React.ReactNode
  render: (entry: TEntry, index: number) => React.ReactNode
  headerClassName?: string
  cellClassName?: string | ((entry: TEntry, index: number) => string | undefined)
}

type BaseScoreboardTableProps<TEntry> = {
  entries: TEntry[]
  columns: BaseScoreboardColumn<TEntry>[]
  getRowKey: (entry: TEntry, index: number) => React.Key
  getRowId?: (entry: TEntry, index: number) => string | undefined
  getRowClassName?: (entry: TEntry, index: number) => string | undefined
}

const headerTextClass =
  'text-[11px] font-black uppercase tracking-widest text-amber-400/80'

const rowClass =
  'border-b border-[#d8a856]/15 transition-colors duration-200 ease-in-out last:border-b-0 hover:bg-amber-500/[0.06]'

export default function BaseScoreboardTable<TEntry>({
  entries,
  columns,
  getRowKey,
  getRowId,
  getRowClassName,
}: BaseScoreboardTableProps<TEntry>) {
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="border-b border-gray-200/30 hover:bg-transparent dark:border-gray-800/30">
            {columns.map((column) => (
              <TableHead key={column.key} className={cn(headerTextClass, column.headerClassName)}>
                {column.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {entries.map((entry, index) => {
            const rowKey = getRowKey(entry, index)
            return (
              <motion.tr
                key={rowKey}
                layout="position"
                initial={false}
                transition={{
                  type: 'spring',
                  stiffness: 320,
                  damping: 28,
                  mass: 0.6,
                }}
                id={getRowId?.(entry, index)}
                className={cn('scroll-mt-24', rowClass, getRowClassName?.(entry, index))}
              >
                {columns.map((column) => (
                  <TableCell
                    key={column.key}
                    className={cn(
                      'py-3 text-sm text-gray-700 dark:text-gray-200',
                      typeof column.cellClassName === 'function'
                        ? column.cellClassName(entry, index)
                        : column.cellClassName
                    )}
                  >
                    {column.render(entry, index)}
                  </TableCell>
                ))}
              </motion.tr>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
