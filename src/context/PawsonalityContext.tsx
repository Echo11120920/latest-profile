import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

const STORAGE_KEY = 'furever-pawsonality-ids'

const defaultIds = ['butterfly', 'zoomie']

function loadIds(): string[] {
  try {
    const s = localStorage.getItem(STORAGE_KEY)
    if (s) {
      const parsed = JSON.parse(s) as unknown
      if (Array.isArray(parsed) && parsed.every((x) => typeof x === 'string')) {
        return parsed
      }
    }
  } catch {
    /* ignore */
  }
  return [...defaultIds]
}

type Ctx = {
  selectedIds: string[]
  setSelectedIds: (ids: string[] | ((prev: string[]) => string[])) => void
}

const PawsonalityContext = createContext<Ctx | null>(null)

export function PawsonalityProvider({ children }: { children: ReactNode }) {
  const [selectedIds, setSelectedIdsState] = useState<string[]>(loadIds)

  const setSelectedIds = useCallback(
    (ids: string[] | ((prev: string[]) => string[])) => {
      setSelectedIdsState((prev) => {
        const next = typeof ids === 'function' ? ids(prev) : ids
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
        } catch {
          /* ignore */
        }
        return next
      })
    },
    [],
  )

  const value = useMemo(
    () => ({ selectedIds, setSelectedIds }),
    [selectedIds, setSelectedIds],
  )

  return (
    <PawsonalityContext.Provider value={value}>
      {children}
    </PawsonalityContext.Provider>
  )
}

export function usePawsonality() {
  const ctx = useContext(PawsonalityContext)
  if (!ctx) {
    throw new Error('usePawsonality must be used within PawsonalityProvider')
  }
  return ctx
}
