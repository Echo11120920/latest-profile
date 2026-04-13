import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import {
  imgHouseFill,
  imgProfileTabInactive,
  imgProfileTabInactiveProfile,
  imgTiktokDisc,
} from '../assets/figma'

type Tab = 'home' | 'profile'

type Props = {
  active: Tab
  /** When true, tab strip uses styles for profile screen (lighter glass) */
  profileStyle?: boolean
  /** Replace default treats/credits on the right (e.g. profile actions) */
  end?: ReactNode
}

export function TopTabBar({ active, profileStyle, end }: Props) {
  const homeActive = active === 'home'
  const profileActive = active === 'profile'

  const homeIconWrap = homeActive
    ? 'bg-white/90 backdrop-blur-md'
    : 'bg-transparent'
  const profileIconWrap = profileActive
    ? 'bg-white/90 backdrop-blur-md'
    : 'bg-transparent'

  const inactiveProfileIcon = profileStyle
    ? imgProfileTabInactiveProfile
    : imgProfileTabInactive

  const defaultEnd = (
    <div className="flex h-10 items-center justify-end">
      <div className="flex h-10 items-center justify-center">
        <div className="flex items-center gap-1 rounded-[80px] px-3 py-2 backdrop-blur-[6px]">
          <img alt="" src={imgTiktokDisc} className="size-6" />
          <span className="text-[16px] font-bold tracking-[-0.275px] text-white">
            2
          </span>
        </div>
      </div>
    </div>
  )

  return (
    <div className="flex w-full shrink-0 items-center justify-between px-5">
      <div className="relative flex h-14 items-center gap-1 overflow-hidden rounded-[41px] px-[5px] py-3 shadow-[0px_2px_30px_rgba(0,0,0,0.05),0px_8px_72px_-5px_rgba(0,0,0,0.1)]">
        <div
          className={`pointer-events-none absolute inset-0 rounded-[41px] backdrop-blur-[5px] ${profileStyle ? 'bg-white/40' : 'bg-white/5'}`}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute left-1/2 top-[calc(50%-6px)] h-[290px] w-[467px] -translate-x-1/2 -translate-y-1/2 backdrop-blur-[10px] bg-[rgba(136,136,136,0.15)]"
          aria-hidden
        />

        <Link
          to="/"
          className={`relative z-10 flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-[40px] backdrop-blur-xl ${homeIconWrap}`}
          aria-current={homeActive ? 'page' : undefined}
        >
          <div className="relative size-8 overflow-hidden">
            <img
              alt=""
              src={imgHouseFill}
              className="pointer-events-none absolute inset-[5.28%_9.37%_9.38%_9.37%] size-full max-w-none"
            />
          </div>
        </Link>

        <Link
          to="/profile"
          className={`relative z-10 flex size-[52px] shrink-0 items-center justify-center rounded-[40px] ${profileIconWrap}`}
          aria-current={profileActive ? 'page' : undefined}
        >
          {profileActive ? (
            <img
              alt=""
              src={imgProfileTabInactiveProfile}
              className="size-full max-w-none"
            />
          ) : (
            <img alt="" src={inactiveProfileIcon} className="size-full max-w-none" />
          )}
        </Link>

        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_1px_0.5px_0_0_rgba(255,255,255,0.6),inset_-1px_-1px_0_0_rgba(255,255,255,0.4),inset_0_0_5px_0_rgba(255,255,255,0.15),inset_0_2px_20px_2px_rgba(53,53,53,0.05)]"
          aria-hidden
        />
      </div>

      {end ?? defaultEnd}
    </div>
  )
}
