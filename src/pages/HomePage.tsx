import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { PhoneShell } from '../components/PhoneShell'
import { StatusBar } from '../components/StatusBar'
import { TopTabBar } from '../components/TopTabBar'
import {
  bgMushroom,
  imgCameraFill,
  imgChevronDownFill,
  imgEllipse3,
  imgEllipse4,
  imgGiftFill,
  imgMascotDeco1,
  imgMascotDeco2,
  imgMascotDeco3,
  imgMascotDeco4,
  imgMascotTab1,
  imgMascotTab2,
  imgUnionSpeech,
  imgUnionTail,
  imgUnionWeather,
} from '../assets/figma'

function PuppyBubble() {
  return (
    <div className="relative flex h-[66px] w-[302px] items-end gap-[18px] px-1.5 py-1">
      <div className="relative size-9 shrink-0 overflow-hidden">
        <span className="absolute -top-1.5 left-0 text-[36px] leading-[1.3] text-white">
          🐶
        </span>
      </div>
      <div className="relative max-w-[280px] shrink-0 rounded-br-[20px] rounded-tl-[20px] rounded-tr-[20px] bg-black/16 px-4 py-2.5 backdrop-blur-sm">
        <p className="w-[171px] text-[16px] leading-[1.2] tracking-[-0.408px] text-white">
          Rain! Rain! Tiny silver drops everywhere.
        </p>
      </div>
      <div className="absolute bottom-[7px] left-[42px] flex w-[22.851px] flex-col items-start">
        <img alt="" src={imgUnionTail} className="h-[16.7px] w-[22.9px]" />
      </div>
    </div>
  )
}

export function HomePage() {
  const location = useLocation()
  const navigate = useNavigate()
  const [toastZh, setToastZh] = useState<string | null>(null)

  useEffect(() => {
    const zh = (location.state as { toastZh?: string } | null | undefined)
      ?.toastZh
    if (zh) {
      setToastZh(zh)
      navigate('/', { replace: true, state: {} })
    }
  }, [location.state, navigate])

  useEffect(() => {
    if (!toastZh) return
    const id = window.setTimeout(() => setToastZh(null), 3200)
    return () => window.clearTimeout(id)
  }, [toastZh])

  return (
    <PhoneShell className="bg-[#8ec6ea]">
      <div className="absolute inset-0 overflow-hidden rounded-t-[40px]">
        <div className="absolute inset-0 bg-[#80bfeb]">
          <div className="absolute left-[-140px] top-[23px] h-[926px] w-[617px]">
            <img
              alt=""
              src={bgMushroom}
              className="pointer-events-none absolute top-[-1.84%] left-[-42.9%] h-[92.44%] w-[185.81%] max-w-none"
            />
          </div>
          <div className="absolute top-[733px] left-0 h-[110px] w-full bg-gradient-to-b from-transparent to-black/[0.06] backdrop-blur-[4px]" />
          <div className="absolute inset-x-0 bottom-0 top-[81.43%] bg-gradient-to-t from-black/60 from-[37.272%] to-transparent to-[83.165%]" />
        </div>
        <div className="pointer-events-none absolute top-0 left-0 flex h-[496px] w-full items-center justify-center">
          <div className="rotate-180">
            <div className="h-[496px] w-[390px] bg-gradient-to-b from-transparent to-black/20 backdrop-blur-[31px]" />
          </div>
        </div>
      </div>

      <div className="relative flex h-full flex-col items-center">
        {toastZh ? (
          <div
            className="absolute top-[52px] left-1/2 z-50 max-w-[min(340px,calc(100%-32px))] -translate-x-1/2 rounded-2xl bg-[#292929]/92 px-4 py-2.5 text-center text-[14px] font-semibold text-white shadow-lg backdrop-blur-sm"
            role="status"
          >
            {toastZh}
          </div>
        ) : null}
        <div className="flex w-full flex-col gap-2">
          <StatusBar />
          <TopTabBar active="home" />
        </div>

        <div className="flex w-full items-center justify-between pl-8 pr-5 pt-3">
          <div className="flex w-[101px] flex-col items-start pb-1 tracking-[-0.408px] text-white">
            <p className="text-[28px] font-black leading-[1.3]">TODAY</p>
            <p className="text-[20px] font-normal leading-[1.2]">Sep. 20th</p>
          </div>
          <div className="flex items-center gap-0.5">
            <div className="relative size-[60px] shrink-0 shadow-[0_3.3px_20px_rgba(62,79,96,0.25)]">
              <div className="absolute top-[9.13px] left-[29.35px] size-[27.4px]">
                <div className="absolute inset-[-47.62%_-57.14%_-66.67%_-57.14%]">
                  <img alt="" src={imgEllipse3} className="block size-full max-w-none" />
                </div>
              </div>
              <div className="absolute top-[10.21px] left-[2.55px] h-[36.5px] w-[51.5px]">
                <img alt="" src={imgUnionWeather} className="absolute inset-0 size-full max-w-none" />
              </div>
            </div>
            <p className="text-[44px] font-light leading-[1.2] tracking-[-0.408px] text-white">
              28º
            </p>
          </div>
        </div>

        <div className="flex min-h-0 w-full flex-1 flex-col items-center gap-2.5 px-5 pt-2 pb-2.5">
          <div className="relative flex w-[350px] flex-col items-center isolate pb-[11px]">
            <div className="relative z-[3] mb-[-11px] flex w-[350px] flex-col gap-4 overflow-hidden rounded-[30px] p-6 shadow-[0px_8px_72px_-5px_rgba(0,0,0,0.1)]">
              <div className="pointer-events-none absolute inset-0 rounded-[30px] backdrop-blur-[5px] bg-white/5" />
              <div className="pointer-events-none absolute inset-[-2.3%] backdrop-blur-[10px] bg-black/20" />

              <div className="relative shrink-0">
                <div className="rounded-[40px] bg-[rgba(214,255,163,0.2)] py-1 pr-3 pl-2.5">
                  <div className="flex items-center gap-1.5">
                    <img alt="" src={imgEllipse4} className="size-2" />
                    <span className="text-[16px] font-semibold leading-[1.2] tracking-[-0.408px] text-[#d6ffa3]">
                      13:42
                    </span>
                  </div>
                </div>
              </div>

              <div className="relative flex w-[302px] flex-col gap-1">
                <div className="flex justify-center px-2">
                  <p className="flex-1 text-[22px] font-semibold leading-[1.3] tracking-[-0.408px] text-white">
                    Alex wake up
                  </p>
                </div>
                <div className="flex flex-col">
                  <div className="flex justify-center px-2 py-1">
                    <p className="flex-1 text-[16px] font-semibold leading-[1.2] tracking-[-0.408px] text-white">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit
                    </p>
                  </div>
                  <div className="h-2 w-full" />
                  <PuppyBubble />
                </div>
              </div>

              <div className="flex w-full justify-center">
                <button
                  type="button"
                  className="flex h-12 w-[180px] items-center justify-center gap-1.5 rounded-[40px] bg-[#b1ff53] px-7"
                >
                  <img alt="" src={imgCameraFill} className="size-6" />
                  <span className="text-[18px] font-bold leading-[1.4] tracking-[-0.408px] text-[#292929]">
                    Snap it!
                  </span>
                </button>
              </div>

              <div
                className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_1px_0.5px_0_0_rgba(255,255,255,0.6),inset_-1px_-1px_0_0_rgba(255,255,255,0.4),inset_0_0_5px_0_rgba(255,255,255,0.15),inset_0_2px_20px_2px_rgba(53,53,53,0.05)]"
                aria-hidden
              />
            </div>

            <div className="relative z-[2] mb-[-11px] h-[19px] w-[318px] shadow-[0px_-4px_13.4px_rgba(0,0,0,0.12)]" />
            <div className="relative z-[1] mb-[-11px] h-[19px] w-[282px] shadow-[0px_-4px_13.4px_rgba(0,0,0,0.12)]" />
          </div>

          <div className="flex w-full justify-center px-5 pb-2">
            <div className="relative flex h-[35px] w-[68px] items-center justify-center overflow-hidden rounded-[41px] px-[5px] py-3 shadow-[0px_2px_30px_rgba(0,0,0,0.05),0px_8px_72px_-5px_rgba(0,0,0,0.1)]">
              <div className="pointer-events-none absolute inset-0 rounded-[41px] backdrop-blur-[5px] bg-white/5" />
              <div className="pointer-events-none absolute left-[calc(50%-0.5px)] top-[calc(50%-5.5px)] h-[290px] w-[467px] -translate-x-1/2 -translate-y-1/2 backdrop-blur-[10px] bg-[rgba(136,136,136,0.15)]" />
              <div className="rotate-180">
                <img alt="" src={imgChevronDownFill} className="size-[22px]" />
              </div>
              <div
                className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_1px_0.5px_0_0_rgba(255,255,255,0.6),inset_-1px_-1px_0_0_rgba(255,255,255,0.4),inset_0_0_5px_0_rgba(255,255,255,0.15),inset_0_2px_20px_2px_rgba(53,53,53,0.05)]"
                aria-hidden
              />
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute top-[631px] left-[29px] flex h-[99.8px] w-[179px] items-center justify-center">
        <div className="rotate-180">
          <img alt="" src={imgUnionSpeech} className="h-[99.8px] w-[179px] max-w-none" />
        </div>
      </div>
      <p className="pointer-events-none absolute top-[647px] left-[47px] w-[147px] text-[14px] leading-[1.3] font-medium tracking-[-0.408px] text-white text-shadow-[0px_4px_55px_rgba(0,0,0,0.6)]">
        Alex is waking up now. <br />
        Do you want to see what Alex is doing right now?
      </p>

      <div className="pointer-events-none absolute top-[718px] left-0 flex h-[125px] w-full items-center justify-end gap-2.5 pr-[30px]">
        <div className="absolute top-3 left-6 size-[90px] overflow-hidden">
          <div className="absolute top-[21px] left-[19px]">
            <img alt="" src={imgMascotTab1} className="absolute top-[7.8px] left-[3.9px] size-[48px]" />
            <div className="absolute top-[21px] left-[19px] size-[55.9px] rounded-[52px] border border-white bg-white/12 backdrop-blur-[6px]" />
            <img alt="" src={imgMascotTab2} className="absolute top-[29px] left-[26.9px] size-10" />
          </div>
          <img alt="" src={imgMascotDeco1} className="absolute top-2 left-16 h-5 w-3 rotate-[38deg]" />
          <img alt="" src={imgMascotDeco2} className="absolute top-[26.5px] left-[72px] h-4 w-2.5 rotate-90" />
          <img alt="" src={imgMascotDeco3} className="absolute top-4 left-1 h-[18.6px] w-3 -rotate-[42deg] scale-y-[-1]" />
          <img alt="" src={imgMascotDeco4} className="absolute top-8 left-0.5 h-3 w-4 rotate-[83deg] scale-y-[-1]" />
        </div>
        <div className="flex size-16 items-center justify-center overflow-hidden rounded-[40px] bg-white backdrop-blur-xl">
          <img alt="" src={imgGiftFill} className="size-[29px]" />
        </div>
      </div>
    </PhoneShell>
  )
}
