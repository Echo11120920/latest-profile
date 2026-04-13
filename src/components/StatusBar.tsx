import { imgBattery, imgConnection, imgSignal } from '../assets/figma'

type Props = {
  variant?: 'light' | 'dark'
}

export function StatusBar({ variant = 'light' }: Props) {
  const text = variant === 'light' ? 'text-white' : 'text-[#333]'
  return (
    <div className={`relative h-[47px] w-full shrink-0 overflow-hidden ${text}`}>
      <p className="absolute left-[64px] top-[calc(50%-7.5px)] w-[58px] -translate-x-1/2 text-center text-[17px] font-semibold leading-[22px] tracking-[-0.408px]">
        8:00
      </p>
      <img
        alt=""
        src={imgSignal}
        className="absolute right-[84.7px] top-[calc(50%+2.1px)] h-[12.8px] w-[21.3px] -translate-y-1/2"
      />
      <img
        alt=""
        src={imgConnection}
        className="absolute right-[60.32px] top-[calc(50%+2px)] h-[13px] w-[17.68px] -translate-y-1/2"
      />
      <img
        alt=""
        src={imgBattery}
        className="absolute right-[25.57px] top-[calc(50%+2.5px)] h-[14px] w-[29.43px] -translate-y-1/2"
      />
    </div>
  )
}
