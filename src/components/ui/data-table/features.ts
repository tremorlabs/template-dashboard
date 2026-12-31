import {
  columnFilteringFeature,
  columnOrderingFeature,
  columnVisibilityFeature,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_includesString,
  metaHelper,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_text,
  tableFeatures,
} from "@tanstack/react-table"

type ColumnMeta = {
  className?: string
  displayName: string
}

// The built-in `arrIncludesSome` of TanStack Table v9 only matches cells that
// hold an array. This keeps the v8 behavior, which also matches string cells.
const arrIncludesSome = Object.assign(
  (
    row: { getValue: (columnId: string) => unknown },
    columnId: string,
    filterValue: unknown[],
  ) => {
    const value = row.getValue(columnId) as string | unknown[] | null
    return filterValue.some((item) => value?.includes(item as never))
  },
  {
    autoRemove: (value?: unknown[] | string | null) => !value?.length,
  },
)

// TanStack Table v9 only exposes the APIs of features registered here.
export const features = tableFeatures({
  columnFilteringFeature,
  columnOrderingFeature,
  columnVisibilityFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  filteredRowModel: createFilteredRowModel(),
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  filterFns: { arrIncludesSome, includesString: filterFn_includesString },
  sortFns: { alphanumeric: sortFn_alphanumeric, text: sortFn_text },
  columnMeta: metaHelper<ColumnMeta>(),
})

export type Features = typeof features
