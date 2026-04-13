import { Link, useParams } from 'react-router-dom'
import { PhoneShell } from '../components/PhoneShell'
import { StatusBar } from '../components/StatusBar'
import {
  imgChevronLeft,
  imgMore,
  imgShare,
  imgShareUnion,
  postcardDetailBg,
  postcardDetailOverlay,
  postcards,
} from '../assets/figma'

export function PostcardDetailPage() {
  const { id } = useParams()
  const pc = postcards.find((p) => p.id === id) ?? postcards[0]
  const mainPhoto = pc.image

  return (
    <PhoneShell className="bg-white">
      <div className="absolute inset-0 overflow-hidden rounded-[40px]">
        <div className="absolute inset-0 bg-[#80bfeb]">
          <div className="absolute left-[-140px] top-[23px] h-[926px] w-[617px]">
            <img
              alt=""
              src={postcardDetailBg}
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
        <div className="pointer-events-none absolute bottom-0 left-0 h-[260px] w-full bg-gradient-to-t from-[rgba(19,17,17,0.88)] from-[15.278%] to-transparent backdrop-blur-[10px]" />
        <div className="pointer-events-none absolute bottom-0 left-0 h-[844px] w-full bg-black/16 backdrop-blur-[20px]" />
      </div>

      <div className="relative flex h-full flex-col">
        <div className="flex flex-col gap-2">
          <StatusBar />
          <div className="relative h-[60px] w-full">
            <Link
              to="/profile"
              className="absolute top-2.5 left-3 flex size-10 items-center justify-center"
              aria-label="Back"
            >
              <img alt="" src={imgChevronLeft} className="size-7" />
            </Link>
            <div className="absolute top-2.5 right-3 flex gap-1">
              <button
                type="button"
                className="flex size-10 items-center justify-center"
                aria-label="Share"
              >
                <img alt="" src={imgShare} className="size-7" />
              </button>
              <button
                type="button"
                className="flex size-10 items-center justify-center"
                aria-label="More"
              >
                <img alt="" src={imgMore} className="size-7" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-1 flex-col items-center px-3 pt-2">
          <div className="relative mt-4 flex max-w-[324px] flex-col gap-4 rounded-[20px] bg-[#faf9f4] px-3 py-3 pb-5 shadow-[0px_6px_21px_rgba(0,0,0,0.25)]">
            <div className="relative size-[300px] overflow-hidden rounded-[13px]">
              <img
                alt=""
                src={mainPhoto}
                className="pointer-events-none absolute inset-0 size-full max-w-none rounded-[13px] object-cover"
              />
              <div className="pointer-events-none absolute top-[-40px] left-0 h-[380px] w-full opacity-90">
                <img
                  alt=""
                  src={postcardDetailOverlay}
                  className="absolute inset-0 size-full max-w-none object-cover"
                />
              </div>
            </div>
            <div className="flex flex-col gap-1 text-center">
              <p className="text-[16px] leading-[1.2] tracking-[-0.408px] text-[#292929]">
                I like this reading
              </p>
              <p className="text-[13px] leading-[1.3] tracking-[0.17px] text-[rgba(41,41,41,0.4)]">
                2025-9-18 13:00
              </p>
            </div>
          </div>
        </div>

        <div className="relative shrink-0 pb-6">
          <div className="flex flex-col items-center gap-3 pt-2">
            <button
              type="button"
              className="flex h-12 w-[180px] items-center justify-center gap-1.5 rounded-[40px] bg-[#b1ff53] px-7"
            >
              <div className="relative size-6 overflow-hidden">
                <img
                  alt=""
                  src={imgShareUnion}
                  className="absolute inset-[15.58%_10.71%_16.62%_15.77%] size-full max-w-none"
                />
              </div>
              <span className="text-[18px] font-bold leading-[1.4] tracking-[-0.408px] text-[#292929]">
                Share
              </span>
            </button>
            <p className="text-[15px] leading-[1.3] tracking-[-0.408px] text-white/80">
              It’s not her
            </p>
          </div>
          <div className="mt-2 flex h-[34px] w-full items-end justify-center pb-2">
            <div className="h-[5px] w-[140px] rounded-full bg-white" />
          </div>
        </div>
      </div>
    </PhoneShell>
  )
}
