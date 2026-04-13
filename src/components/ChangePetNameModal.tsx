import { useEffect, useState } from 'react'
import { imgInputClear, imgModalIconTint } from '../assets/figma'

type Props = {
  open: boolean
  initialName: string
  onClose: () => void
  onSave: (name: string) => void
}

const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
]

export function ChangePetNameModal({
  open,
  initialName,
  onClose,
  onSave,
}: Props) {
  const [draft, setDraft] = useState(initialName)

  useEffect(() => {
    if (open) setDraft(initialName)
  }, [open, initialName])

  if (!open) return null

  function handleDone() {
    onSave(draft.trim() || initialName)
    onClose()
  }

  function appendKey(ch: string) {
    setDraft((s) => s + ch.toLowerCase())
  }

  return (
    <>
      <button
        type="button"
        className="absolute inset-0 z-40 bg-black/40 backdrop-blur-[16px]"
        aria-label="Dismiss overlay"
        onClick={onClose}
      />
      <div className="absolute top-[30%] left-1/2 z-[60] flex w-[360px] max-w-[calc(100%-32px)] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-4 rounded-[24px] bg-white px-2 pt-2 pb-0 shadow-[0_20px_60px_rgba(0,0,0,0.2)]">
        <div className="flex h-14 w-full items-center justify-between px-1">
          <div className="w-11 opacity-0" aria-hidden />
          <h2 className="text-center text-[18px] font-bold leading-[1.3] tracking-[-0.41px] text-[#292929]">
            Change pet name
          </h2>
          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-lg p-2"
            onClick={onClose}
            aria-label="Close"
          >
            <img alt="" src={imgModalIconTint} className="size-6" />
          </button>
        </div>

        <div className="relative w-[312px] max-w-full px-0">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            className="box-border h-14 w-full rounded-xl border-2 border-black/[0.08] bg-white pl-4 pr-12 text-[18px] font-bold leading-[27px] text-[#292929] outline-none focus:border-[#b1ff53]/80"
            autoFocus
            autoComplete="off"
          />
          {draft ? (
            <button
              type="button"
              className="absolute top-1/2 right-3 size-5 -translate-y-1/2"
              onClick={() => setDraft('')}
              aria-label="Clear"
            >
              <img alt="" src={imgInputClear} className="size-5" />
            </button>
          ) : null}
        </div>

        <div className="flex w-full flex-col items-center pb-6 pt-2">
          <button
            type="button"
            onClick={handleDone}
            className="h-[52px] w-[312px] max-w-full rounded-[32px] bg-[#b1ff53] text-[18px] font-bold leading-[27px] text-[#292929]"
          >
            Done
          </button>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 z-50 w-full">
        <div className="bg-[#d1d4d9] px-1 pt-2 pb-8">
          <div className="mx-auto flex max-w-[382px] flex-col gap-2">
            {KEYBOARD_ROWS.map((row, ri) => (
              <div
                key={ri}
                className="flex justify-center gap-[6px] px-0.5"
              >
                {row.map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => appendKey(k)}
                    className="flex h-11 min-w-[30px] flex-1 items-center justify-center rounded-[5px] bg-white text-[23px] leading-none text-black shadow-[0_1px_0_0_rgba(0,0,0,0.3)]"
                  >
                    {k}
                  </button>
                ))}
              </div>
            ))}
            <div className="flex justify-center gap-2 px-1">
              <button
                type="button"
                onClick={() => setDraft((s) => `${s} `)}
                className="h-11 flex-[2] rounded-[5px] bg-[#b4b8c1] text-[16px] font-medium text-black shadow-[0_1px_0_0_rgba(0,0,0,0.3)]"
              >
                space
              </button>
              <button
                type="button"
                onClick={handleDone}
                className="h-11 w-24 rounded-[5px] bg-[#007aff] text-[16px] font-medium text-white shadow-[0_1px_0_0_rgba(0,0,0,0.3)]"
              >
                return
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
