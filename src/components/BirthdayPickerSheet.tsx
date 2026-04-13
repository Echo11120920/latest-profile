import { useEffect, useMemo, useState } from 'react'

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

function daysInMonth(year: number, monthIndex: number) {
  return new Date(year, monthIndex + 1, 0).getDate()
}

function parseUsDate(s: string): { m: number; d: number; y: number } | null {
  const m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(s.trim())
  if (!m) return null
  const month = Number(m[1])
  const day = Number(m[2])
  const year = Number(m[3])
  if (month < 1 || month > 12) return null
  return { m: month, d: day, y: year }
}

function formatUsDate(m: number, d: number, y: number) {
  return `${String(m).padStart(2, '0')}/${String(d).padStart(2, '0')}/${y}`
}

type Props = {
  open: boolean
  initialDate: string
  onClose: () => void
  onSave: (formatted: string) => void
}

export function BirthdayPickerSheet({
  open,
  initialDate,
  onClose,
  onSave,
}: Props) {
  const parsed = useMemo(
    () => parseUsDate(initialDate) ?? { m: 12, d: 12, y: 2003 },
    [initialDate],
  )

  const [monthIndex, setMonthIndex] = useState(parsed.m - 1)
  const [day, setDay] = useState(parsed.d)
  const [year, setYear] = useState(parsed.y)

  useEffect(() => {
    if (open) {
      const p = parseUsDate(initialDate) ?? { m: 12, d: 12, y: 2003 }
      setMonthIndex(p.m - 1)
      setDay(p.d)
      setYear(p.y)
    }
  }, [open, initialDate])

  const years = useMemo(() => {
    const out: number[] = []
    for (let y = 1990; y <= 2026; y++) out.push(y)
    return out
  }, [])

  const maxDay = daysInMonth(year, monthIndex)

  useEffect(() => {
    setDay((d) => Math.min(d, daysInMonth(year, monthIndex)))
  }, [year, monthIndex])

  const displayDay = Math.min(day, maxDay)

  if (!open) return null

  function handleSave() {
    onSave(formatUsDate(monthIndex + 1, displayDay, year))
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
      <div className="absolute right-0 bottom-0 left-0 z-50 flex h-[347px] w-full flex-col rounded-tl-[24px] rounded-tr-[24px] bg-white shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
        <div className="mx-auto mt-4 h-1 w-10 rounded-full bg-[#d1d5dc]" />

        <div className="mt-5 flex h-10 items-center justify-between px-5">
          <button
            type="button"
            onClick={onClose}
            className="text-[16px] font-semibold leading-[1.2] tracking-[-0.408px] text-[rgba(41,41,41,0.4)]"
          >
            Cancel
          </button>
          <p className="text-[18px] font-bold leading-[1.3] tracking-[-0.41px] text-[#292929]">
            Select birthday
          </p>
          <button
            type="button"
            onClick={handleSave}
            className="rounded-[40px] bg-[#b1ff53] px-4 py-1.5 text-[16px] font-semibold leading-[1.2] tracking-[-0.408px] text-[#292929]"
          >
            Save
          </button>
        </div>

        <div className="relative mt-2 flex flex-1 justify-center gap-1 overflow-hidden px-2">
          <div className="pointer-events-none absolute inset-x-0 top-[calc(50%-22px)] z-10 h-[44px] border-y border-black/[0.06] bg-transparent" />
          <WheelColumn
            items={MONTHS}
            onSelect={setMonthIndex}
            format={(label, i) => ({ label, active: i === monthIndex })}
          />
          <WheelColumn
            items={Array.from({ length: maxDay }, (_, i) => String(i + 1))}
            onSelect={(i) => setDay(i + 1)}
            format={(label, i) => ({ label, active: i === displayDay - 1 })}
          />
          <WheelColumn
            items={years.map(String)}
            onSelect={(i) => {
              const ny = years[i]
              if (ny !== undefined) setYear(ny)
            }}
            format={(label, i) => ({
              label,
              active: years[i] === year,
            })}
          />
        </div>

        <div className="flex h-[34px] shrink-0 items-end justify-center pb-2">
          <div className="h-[5px] w-[140px] rounded-full bg-[#e5e5e5]" />
        </div>
      </div>
    </>
  )
}

type WheelColumnProps = {
  items: string[]
  onSelect: (index: number) => void
  format: (
    label: string,
    index: number,
  ) => { label: string; active: boolean }
}

function WheelColumn({ items, onSelect, format }: WheelColumnProps) {
  const padTop = 87
  return (
    <div className="relative h-[218px] flex-1 overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <div style={{ paddingTop: padTop, paddingBottom: padTop }}>
        {items.map((item, i) => {
          const { label, active } = format(item, i)
          return (
            <button
              key={`${item}-${i}`}
              type="button"
              onClick={() => onSelect(i)}
              className={`flex h-11 w-full shrink-0 items-center justify-center text-center transition-colors ${
                active
                  ? 'text-[22px] font-semibold text-[#292929]'
                  : 'text-[18px] font-normal text-[rgba(41,41,41,0.4)]'
              }`}
            >
              {label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
