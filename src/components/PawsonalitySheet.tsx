import { useEffect, useState } from 'react'

export type PawsonalityOption = {
  id: string
  emoji: string
  label: string
}

export const PAWSONALITY_OPTIONS: PawsonalityOption[] = [
  { id: 'butterfly', emoji: '🦋', label: 'Social Butterfly' },
  { id: 'zoomie', emoji: '⚡', label: 'Zoomie King' },
  { id: 'random', emoji: '⏰', label: 'Random Behavior' },
  { id: 'fearless', emoji: '👋', label: 'Fearless' },
]

type Props = {
  open: boolean
  selectedIds: string[]
  onClose: () => void
  onSave: (ids: string[]) => void
}

export function PawsonalitySheet({
  open,
  selectedIds,
  onClose,
  onSave,
}: Props) {
  const [draft, setDraft] = useState<Set<string>>(new Set(selectedIds))

  useEffect(() => {
    if (open) {
      setDraft(new Set(selectedIds))
    }
  }, [open, selectedIds])

  if (!open) return null

  function toggle(id: string) {
    setDraft((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  function handleSave() {
    onSave([...draft])
    onClose()
  }

  return (
    <>
      <button
        type="button"
        className="absolute inset-0 z-40 bg-black/40"
        aria-label="Dismiss overlay"
        onClick={onClose}
      />
      <div className="absolute right-0 bottom-0 left-0 z-50 flex max-h-[min(520px,85%)] w-full flex-col rounded-tl-[24px] rounded-tr-[24px] bg-white shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
        <div className="mx-auto mt-4 h-1 w-10 shrink-0 rounded-full bg-[#d1d5dc]" />

        <div className="mt-5 flex h-10 shrink-0 items-center justify-between px-5">
          <button
            type="button"
            onClick={onClose}
            className="text-[16px] font-semibold leading-[1.2] tracking-[-0.408px] text-[rgba(41,41,41,0.4)]"
          >
            Cancel
          </button>
          <p className="text-[18px] font-bold leading-[1.3] tracking-[-0.41px] text-[#292929]">
            Pawsonality
          </p>
          <button
            type="button"
            onClick={handleSave}
            className="rounded-[40px] bg-[#b1ff53] px-4 py-1.5 text-[16px] font-semibold leading-[1.2] tracking-[-0.408px] text-[#292929]"
          >
            Save
          </button>
        </div>

        <p className="px-5 pb-3 pt-1 text-center text-[14px] leading-[1.35] text-[rgba(41,41,41,0.5)]">
          Tap to add or remove tags. You can pick more than one.
        </p>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-6">
          <div className="flex flex-col gap-2">
            {PAWSONALITY_OPTIONS.map((opt) => {
              const on = draft.has(opt.id)
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => toggle(opt.id)}
                  className={`flex w-full items-center justify-between rounded-[16px] border-2 px-4 py-3.5 text-left transition-colors ${
                    on
                      ? 'border-[#b1ff53] bg-[rgba(177,255,83,0.12)]'
                      : 'border-black/[0.06] bg-white'
                  }`}
                >
                  <span className="text-[17px] font-semibold tracking-[-0.3px] text-[#292929]">
                    <span className="mr-2">{opt.emoji}</span>
                    {opt.label}
                  </span>
                  <span
                    className={`flex size-6 items-center justify-center rounded-full border-2 text-[12px] font-bold ${
                      on
                        ? 'border-[#292929] bg-[#292929] text-white'
                        : 'border-[rgba(41,41,41,0.2)] text-transparent'
                    }`}
                  >
                    ✓
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex h-[34px] shrink-0 items-end justify-center pb-2">
          <div className="h-[5px] w-[140px] rounded-full bg-[#e5e5e5]" />
        </div>
      </div>
    </>
  )
}
