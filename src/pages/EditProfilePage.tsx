import type { CSSProperties } from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BirthdayPickerSheet } from '../components/BirthdayPickerSheet'
import { ChangePetNameModal } from '../components/ChangePetNameModal'
import {
  PawsonalitySheet,
  PAWSONALITY_OPTIONS,
} from '../components/PawsonalitySheet'
import { useAvatar } from '../context/AvatarContext'
import { usePawsonality } from '../context/PawsonalityContext'
import { PhoneShell } from '../components/PhoneShell'
import { StatusBar } from '../components/StatusBar'
import {
  editAvatar,
  editBgNight,
  imgCameraFillEdit,
  imgChevronLeftDark,
  imgTint,
} from '../assets/figma'

type RowProps = {
  label: string
  value: string
}

function FieldRow({ label, value }: RowProps) {
  return (
    <>
      <div className="flex h-8 items-center text-[15px] leading-[1.3] tracking-[-0.408px] text-[rgba(41,41,41,0.8)]">
        {label}
      </div>
      <div className="flex h-8 items-center justify-between rounded-lg py-1.5">
        <span className="text-[16px] font-semibold leading-[1.2] tracking-[-0.408px] text-[#292929]">
          {value}
        </span>
        <img alt="" src={imgTint} className="size-5" />
      </div>
    </>
  )
}

const tagGlow: CSSProperties = {
  textShadow: '0 0 8px rgba(177,255,83,0.85), 0 0 2px rgba(177,255,83,0.75)',
}

export function EditProfilePage() {
  const [petName, setPetName] = useState('Alex')
  const [birthday, setBirthday] = useState('12/12/2003')
  const [nameModalOpen, setNameModalOpen] = useState(false)
  const [birthdayOpen, setBirthdayOpen] = useState(false)
  const [pawsonalityOpen, setPawsonalityOpen] = useState(false)
  const { selectedIds: pawsonalityIds, setSelectedIds: setPawsonalityIds } =
    usePawsonality()
  const { avatarDataUrl } = useAvatar()

  return (
    <PhoneShell className="bg-white">
      <div className="absolute inset-0 overflow-hidden rounded-[40px]">
        <div className="absolute top-[-3px] left-0 h-[851px] w-[390px]">
          <div className="absolute inset-0 overflow-hidden bg-[#485fc9]">
            <div className="absolute top-[23px] left-[-140px] h-[926px] w-[617px]">
              <img
                alt=""
                src={editBgNight}
                className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 rounded-[40px] backdrop-blur-[24px] bg-[#f2f4f1]" />

      <div className="relative flex h-full flex-col">
        <StatusBar variant="dark" />

        <div className="relative h-[60px] shrink-0">
          <Link
            to="/profile"
            className="absolute top-2.5 left-3 flex size-10 items-center justify-center"
            aria-label="Back"
          >
            <img alt="" src={imgChevronLeftDark} className="size-7" />
          </Link>
          <h1 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-[18px] font-bold leading-[1.4] tracking-[-0.408px] text-[#292929]">
            Profile details
          </h1>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-[13px] pt-3 pb-10">
          <div className="mx-auto flex max-w-[362px] flex-col items-center gap-6">
            <div className="relative flex w-full flex-col items-center pb-2">
              <Link
                to="/profile/edit/avatar"
                className="relative mb-[-16px] flex size-[84px] items-center justify-center overflow-hidden rounded-lg outline-none ring-offset-2 focus-visible:ring-2 focus-visible:ring-[#b1ff53]"
              >
                <div className="relative h-[66px] w-[78px] shadow-[0px_1.6px_1.6px_rgba(0,0,0,0.2)]">
                  <img
                    alt={petName}
                    src={avatarDataUrl ?? editAvatar}
                    className="absolute inset-0 size-full object-cover"
                  />
                </div>
              </Link>
              <p className="text-[28px] font-black leading-[1.3] text-[#292929] text-shadow-[0px_1px_1px_rgba(0,0,0,0.4)]">
                {petName}
              </p>
              <Link
                to="/profile/edit/avatar"
                className="absolute top-[49px] -right-1 flex size-6 items-center justify-center overflow-hidden rounded-[20px] bg-white/90 shadow-[-0.5px_1px_1px_rgba(0,0,0,0.2)] backdrop-blur-md"
                aria-label="Change photo"
              >
                <img alt="" src={imgCameraFillEdit} className="size-3.5" />
              </Link>

              {/* Pawsonality: identity-adjacent, directly under the name */}
              <div className="relative z-10 mt-4 w-full px-1">
                <p className="mb-2 text-center text-[12px] font-semibold uppercase tracking-[0.12em] text-[rgba(41,41,41,0.38)]">
                  Pawsonality
                </p>
                <button
                  type="button"
                  onClick={() => setPawsonalityOpen(true)}
                  className="w-full rounded-[20px] bg-white/60 px-3 py-3 shadow-[0px_4px_20px_rgba(0,0,0,0.06)] ring-1 ring-black/[0.04] backdrop-blur-sm"
                >
                  <div className="flex flex-wrap justify-center gap-2">
                    {PAWSONALITY_OPTIONS.map((opt) => {
                      const on = pawsonalityIds.includes(opt.id)
                      return (
                        <span
                          key={opt.id}
                          className={`inline-flex items-center rounded-full border px-2.5 py-1.5 text-[13px] font-bold tracking-[-0.3px] ${
                            on
                              ? 'border-black/[0.08] bg-white/95 text-[#292929] shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                              : 'border-black/[0.06] bg-[rgba(0,0,0,0.04)] text-[rgba(41,41,41,0.38)]'
                          }`}
                          style={on ? tagGlow : undefined}
                        >
                          <span className="mr-1 text-[14px] leading-none opacity-90">
                            {opt.emoji}
                          </span>
                          {opt.label}
                        </span>
                      )
                    })}
                  </div>
                  <p className="mt-2 text-center text-[11px] font-medium tracking-[-0.1px] text-[rgba(41,41,41,0.32)]">
                    Tap to edit
                  </p>
                </button>
              </div>
            </div>

            <section className="w-full rounded-[20px] bg-white px-5 py-4 shadow-[0px_8px_30px_rgba(0,0,0,0.04)]">
              <div className="grid w-full grid-cols-[82px_1fr] gap-x-6 gap-y-2">
                <button
                  type="button"
                  className="col-span-2 grid grid-cols-[82px_1fr] gap-x-6 text-left"
                  onClick={() => setNameModalOpen(true)}
                >
                  <div className="flex h-8 items-center text-[15px] leading-[1.3] tracking-[-0.408px] text-[rgba(41,41,41,0.8)]">
                    Name
                  </div>
                  <div className="flex h-8 items-center justify-between rounded-lg py-1.5">
                    <span className="text-[16px] font-semibold leading-[1.2] tracking-[-0.408px] text-[#292929]">
                      {petName}
                    </span>
                    <img alt="" src={imgTint} className="size-5" />
                  </div>
                </button>
                <FieldRow label="Gender" value="Girl" />
                <button
                  type="button"
                  className="col-span-2 grid grid-cols-[82px_1fr] gap-x-6 text-left"
                  onClick={() => setBirthdayOpen(true)}
                >
                  <div className="flex h-8 items-center text-[15px] leading-[1.3] tracking-[-0.408px] text-[rgba(41,41,41,0.8)]">
                    Birthday
                  </div>
                  <div className="flex h-8 items-center justify-between rounded-lg py-1.5">
                    <span className="text-[16px] font-semibold leading-[1.2] tracking-[-0.408px] text-[#292929]">
                      {birthday}
                    </span>
                    <img alt="" src={imgTint} className="size-5" />
                  </div>
                </button>
                <FieldRow label="Crossed over" value="12/12/2003" />
              </div>
            </section>

            <section className="w-full rounded-[20px] bg-white px-5 py-4 shadow-[0px_8px_30px_rgba(0,0,0,0.04)]">
              <div className="grid w-full grid-cols-[82px_1fr] gap-x-6 gap-y-2">
                <FieldRow label="Breed" value="Golden Retriever" />
                <FieldRow label="Body type" value="Medium-Large" />
                <FieldRow label="Eye color" value="Blue" />
                <FieldRow label="Tail type" value="Long Plumed Tail" />
              </div>
            </section>
          </div>
        </div>

        <div className="flex h-[34px] shrink-0 items-end justify-center pb-2">
          <div className="h-[5px] w-[140px] rounded-full bg-white" />
        </div>

        <ChangePetNameModal
          open={nameModalOpen}
          initialName={petName}
          onClose={() => setNameModalOpen(false)}
          onSave={(name) => setPetName(name)}
        />

        <BirthdayPickerSheet
          open={birthdayOpen}
          initialDate={birthday}
          onClose={() => setBirthdayOpen(false)}
          onSave={(d) => setBirthday(d)}
        />

        <PawsonalitySheet
          open={pawsonalityOpen}
          selectedIds={pawsonalityIds}
          onClose={() => setPawsonalityOpen(false)}
          onSave={setPawsonalityIds}
        />
      </div>
    </PhoneShell>
  )
}
