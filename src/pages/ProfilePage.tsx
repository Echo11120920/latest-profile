import { Link, useNavigate } from 'react-router-dom'
import { PAWSONALITY_OPTIONS } from '../components/PawsonalitySheet'
import { PhoneShell } from '../components/PhoneShell'
import { StatusBar } from '../components/StatusBar'
import { TopTabBar } from '../components/TopTabBar'
import { useAvatar } from '../context/AvatarContext'
import { usePawsonality } from '../context/PawsonalityContext'
import {
  bgMushroomProfile,
  imgAvatarStroke,
  imgCoin,
  imgGear,
  imgGift,
  imgGiftSticker,
  imgMemoriesSticker,
  imgPawLeft,
  imgPawRight,
  imgPen,
  postcards,
} from '../assets/figma'

const polaroidBg =
  'linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%), linear-gradient(231deg, rgba(109, 255, 115, 0.104) 2.1%, rgba(133, 255, 255, 0) 100%), linear-gradient(90deg, rgba(151, 255, 205, 0.4) 0%, rgba(151, 255, 205, 0.4) 100%)'

export function ProfilePage() {
  const navigate = useNavigate()
  const { selectedIds } = usePawsonality()
  const { avatarDataUrl } = useAvatar()

  return (
    <PhoneShell className="bg-[#8ec6ea]">
      <div className="absolute inset-0 overflow-hidden rounded-[40px]">
        <div className="absolute left-1/2 top-[30px] h-[961px] w-[641px] -translate-x-1/2">
          <img
            alt=""
            src={bgMushroomProfile}
            className="pointer-events-none absolute top-[-1.84%] left-[-42.9%] h-[92.44%] w-[185.81%] max-w-none"
          />
        </div>
        <div className="pointer-events-none absolute top-0 left-1/2 flex h-[840px] w-[390px] -translate-x-1/2 items-center justify-center">
          <div className="rotate-180">
            <div className="h-[840px] w-[390px] bg-gradient-to-b from-transparent to-black/20 backdrop-blur-[12px]" />
          </div>
        </div>
      </div>

      <div className="relative flex h-full flex-col">
        <div className="flex w-full flex-col gap-2">
          <StatusBar />
          <TopTabBar
            active="profile"
            profileStyle
            end={
              <div className="flex items-center">
                <Link
                  to="/profile/edit"
                  className="flex size-10 items-center justify-center"
                  aria-label="Edit profile"
                >
                  <img alt="" src={imgPen} className="size-6" />
                </Link>
                <button
                  type="button"
                  className="flex size-10 items-center justify-center"
                  aria-label="Settings"
                >
                  <img alt="" src={imgGear} className="size-6" />
                </button>
                <div className="flex h-10 w-[50px] items-center justify-center gap-1">
                  <img alt="" src={imgCoin} className="size-6" />
                  <span className="text-[16px] font-bold tracking-[-0.275px] text-white">
                    2
                  </span>
                </div>
              </div>
            }
          />
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-5 pb-8 pt-2">
          <div className="mx-auto flex max-w-[353px] flex-col items-center gap-12">
            <div
              role="button"
              tabIndex={0}
              className="relative w-full shrink-0 cursor-pointer overflow-hidden rounded-[20px] shadow-[0px_3px_10px_-3px_rgba(53,53,53,0.2)]"
              onClick={() => navigate('/profile/edit')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  navigate('/profile/edit')
                }
              }}
            >
              <div
                className="pointer-events-none absolute inset-0 rounded-[20px] backdrop-blur-[30px] bg-white/80"
                aria-hidden
              />
              <div className="relative px-4 pt-12 pb-6">
                <div className="absolute top-0 right-0 left-0 flex h-12 items-center justify-center border-b border-black/[0.08] px-4">
                  <div className="flex w-full items-center justify-between">
                    <div className="relative size-8">
                      <img alt="" src={imgPawLeft} className="absolute inset-0 size-full max-w-none object-contain" />
                    </div>
                    <p
                      className="text-[16px] font-black uppercase tracking-[1px] text-[#292929]"
                      style={{ fontVariationSettings: "'wdth' 60" }}
                    >
                      FUREVER IDENTIFICATION CARD
                    </p>
                    <div className="relative size-8">
                      <img alt="" src={imgPawRight} className="absolute inset-0 size-full max-w-none scale-y-[-1] rotate-180 object-contain" />
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex gap-5">
                  <div className="flex flex-col items-center pb-4">
                    <Link
                      to="/profile/edit/avatar"
                      onClick={(e) => e.stopPropagation()}
                      className="relative mb-[-16px] flex size-[84px] items-center justify-center overflow-hidden rounded-lg outline-none ring-offset-2 focus-visible:ring-2 focus-visible:ring-[#b1ff53]"
                    >
                      <div className="relative h-[66px] w-[78px] shadow-[0px_1.6px_1.6px_rgba(0,0,0,0.2)]">
                        <img
                          alt="Alex"
                          src={avatarDataUrl ?? imgAvatarStroke}
                          className="pointer-events-none absolute inset-0 size-full max-w-none object-cover"
                        />
                      </div>
                    </Link>
                    <p className="text-[28px] font-black leading-[1.3] text-[#292929] text-shadow-[0px_1px_1px_rgba(0,0,0,0.4)]">
                      Alex
                    </p>
                  </div>
                  <div className="grid flex-1 grid-cols-2 gap-x-5 gap-y-2 text-left">
                    <div>
                      <p className="text-[13px] tracking-[0.17px] text-[rgba(41,41,41,0.4)]">
                        ID NO.
                      </p>
                      <p className="text-[15px] font-extrabold tracking-[-0.408px] text-[#292929]">
                        001-998-192
                      </p>
                    </div>
                    <div />
                    <div>
                      <p className="text-[13px] tracking-[0.17px] text-[rgba(41,41,41,0.4)]">
                        Breed
                      </p>
                      <p className="text-[15px] font-extrabold tracking-[-0.408px] text-[#292929]">
                        Orange Tabby
                      </p>
                    </div>
                    <div>
                      <p className="text-[13px] tracking-[0.17px] text-[rgba(41,41,41,0.4)]">
                        Eye color
                      </p>
                      <p className="text-[15px] font-extrabold tracking-[-0.408px] text-[#292929]">
                        Black
                      </p>
                    </div>
                    <div>
                      <p className="text-[13px] tracking-[0.17px] text-[rgba(41,41,41,0.4)]">
                        DOB
                      </p>
                      <p className="text-[15px] font-extrabold tracking-[-0.408px] text-[#292929]">
                        02/14/2019
                      </p>
                    </div>
                    <div>
                      <p className="text-[13px] tracking-[0.17px] text-[rgba(41,41,41,0.4)]">
                        Days on Furever
                      </p>
                      <p className="text-[15px] font-extrabold tracking-[-0.408px] text-[#292929]">
                        12
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_1px_1px_0_0_rgba(255,255,255,0.8),inset_-1px_-1px_0_0_rgba(255,255,255,0.6),inset_0_2px_20px_2px_rgba(53,53,53,0.05)]"
                aria-hidden
              />
            </div>

            <div className="w-full shrink-0 px-0.5">
              <p className="mb-2 text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-white/75">
                Pawsonality
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {PAWSONALITY_OPTIONS.map((opt) => {
                  const on = selectedIds.includes(opt.id)
                  return (
                    <span
                      key={opt.id}
                      className={`inline-flex max-w-full items-center rounded-full border px-2.5 py-1.5 text-[12px] font-bold leading-tight tracking-[-0.2px] ${
                        on
                          ? 'border-white/55 bg-white/95 text-[#292929] shadow-[0_2px_12px_rgba(0,0,0,0.12)]'
                          : 'border-white/20 bg-white/20 text-white/80 backdrop-blur-sm'
                      }`}
                      style={
                        on
                          ? {
                              textShadow:
                                '0 0 8px rgba(177,255,83,0.85), 0 0 2px rgba(177,255,83,0.75)',
                            }
                          : undefined
                      }
                    >
                      <span className="mr-1 shrink-0 text-[13px] leading-none">
                        {opt.emoji}
                      </span>
                      {opt.label}
                    </span>
                  )
                })}
              </div>
            </div>

            <div className="flex items-center gap-[72px]">
              <div className="relative flex w-[90px] flex-col items-center pb-2.5">
                <div className="relative mb-[-10px] size-16">
                  <div className="absolute top-1/2 left-1/2 size-[61px] -translate-x-1/2 -translate-y-1/2 shadow-[0px_2px_2px_rgba(0,0,0,0.25)]">
                    <img alt="" src={imgGiftSticker} className="absolute inset-0 size-full object-cover" />
                  </div>
                </div>
                <p className="text-[18px] font-black leading-[1.3] text-[#292929] text-shadow-[0px_1px_1px_rgba(0,0,0,0.4)]">
                  Gift bag
                </p>
                <div className="absolute -top-2 -right-1 rotate-[-4deg]">
                  <span
                    className="text-[16px] font-black italic text-[#292929] text-shadow-[-1px_1px_1px_rgba(0,0,0,0.4)]"
                    style={{ fontVariationSettings: "'YAXS' 400" }}
                  >
                    300
                  </span>
                </div>
              </div>
              <div className="relative flex w-[100px] flex-col items-center pb-2.5">
                <div className="relative mb-[-10px] size-16">
                  <div className="absolute top-1/2 left-1/2 h-[57px] w-[57px] -translate-x-1/2 -translate-y-1/2 shadow-[0px_2px_2px_rgba(0,0,0,0.25)]">
                    <img alt="" src={imgMemoriesSticker} className="absolute inset-0 size-full object-cover" />
                  </div>
                </div>
                <p className="text-[18px] font-black leading-[1.3] text-[#292929] text-shadow-[0px_1px_1px_rgba(0,0,0,0.4)]">
                  Memories
                </p>
                <div className="absolute -top-2 -right-1 rotate-[-4deg]">
                  <span
                    className="text-[16px] font-black italic text-[#292929] text-shadow-[-1px_1px_1px_rgba(0,0,0,0.4)]"
                    style={{ fontVariationSettings: "'YAXS' 400" }}
                  >
                    212
                  </span>
                </div>
              </div>
            </div>

            <div className="columns-2 gap-x-3 [column-fill:_balance]">
              {postcards.map((pc) => (
                <Link
                  key={pc.id}
                  to={`/profile/postcard/${pc.id}`}
                  className="mb-3 block break-inside-avoid"
                >
                  <div className={`flex justify-center ${pc.rotation}`}>
                    <div
                      className="relative flex max-w-[164px] flex-col gap-2 rounded-xl p-1.5 shadow-[5.6px_7.5px_11px_rgba(0,0,0,0.05)]"
                      style={{ backgroundImage: polaroidBg }}
                    >
                      <div
                        className="pointer-events-none absolute inset-0 rounded-xl backdrop-blur-[5.6px]"
                        aria-hidden
                      />
                      <div className="relative aspect-square w-[146px] shrink-0 overflow-hidden rounded-lg">
                        <img
                          alt=""
                          src={pc.image}
                          className="size-full object-cover"
                        />
                        {pc.gift ? (
                          <img
                            alt=""
                            src={imgGift}
                            className="absolute right-1 bottom-1 size-9 object-contain"
                          />
                        ) : null}
                      </div>
                      <div className="relative px-1 text-center">
                        <p className="text-[8px] leading-[1.2] tracking-[-0.2px] text-[#292929]">
                          {pc.location}
                        </p>
                        <p className="text-[6.5px] leading-[1.3] tracking-[0.08px] text-[rgba(41,41,41,0.4)]">
                          {pc.date}
                        </p>
                      </div>
                      <div
                        className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_-0.94px_0.94px_0.94px_0px_rgba(255,255,255,0.25)]"
                        aria-hidden
                      />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PhoneShell>
  )
}
