import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

const STORAGE_KEY = 'furever-pet-avatar-dataurl'

type Ctx = {
  /** Custom avatar as data URL, or null to use design default images */
  avatarDataUrl: string | null
  setAvatarDataUrl: (url: string | null) => void
}

const AvatarContext = createContext<Ctx | null>(null)

function loadStored(): string | null {
  try {
    const s = localStorage.getItem(STORAGE_KEY)
    return s && s.startsWith('data:') ? s : null
  } catch {
    return null
  }
}

export function AvatarProvider({ children }: { children: ReactNode }) {
  const [avatarDataUrl, setAvatarDataUrlState] = useState<string | null>(
    loadStored,
  )

  const setAvatarDataUrl = useCallback((url: string | null) => {
    setAvatarDataUrlState(url)
    try {
      if (url) localStorage.setItem(STORAGE_KEY, url)
      else localStorage.removeItem(STORAGE_KEY)
    } catch {
      /* quota or private mode */
    }
  }, [])

  const value = useMemo(
    () => ({ avatarDataUrl, setAvatarDataUrl }),
    [avatarDataUrl, setAvatarDataUrl],
  )

  return (
    <AvatarContext.Provider value={value}>{children}</AvatarContext.Provider>
  )
}

export function useAvatar() {
  const ctx = useContext(AvatarContext)
  if (!ctx) throw new Error('useAvatar must be used within AvatarProvider')
  return ctx
}
