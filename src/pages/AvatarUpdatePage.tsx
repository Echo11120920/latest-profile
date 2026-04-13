import { useCallback, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAvatar } from '../context/AvatarContext'
import { PhoneShell } from '../components/PhoneShell'
import { StatusBar } from '../components/StatusBar'
import {
  editAvatar,
  editBgNight,
  imgCameraFillEdit,
  imgChevronLeftDark,
} from '../assets/figma'

type Step = 'intro' | 'preview' | 'processing'

/** Demo: simulate server rejection ~35% of the time so both paths are visible */
function simulateUploadSuccess(): boolean {
  return Math.random() > 0.35
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader()
    r.onload = () => {
      if (typeof r.result === 'string') resolve(r.result)
      else reject(new Error('read'))
    }
    r.onerror = () => reject(r.error)
    r.readAsDataURL(file)
  })
}

export function AvatarUpdatePage() {
  const navigate = useNavigate()
  const { avatarDataUrl: savedAvatar, setAvatarDataUrl } = useAvatar()
  const fileRef = useRef<HTMLInputElement>(null)

  const [step, setStep] = useState<Step>('intro')
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [pendingFile, setPendingFile] = useState<File | null>(null)
  const [error, setError] = useState<string | null>(null)

  const displayIntro = savedAvatar ?? editAvatar

  const revokePreview = useCallback(() => {
    if (previewUrl?.startsWith('blob:')) {
      URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  function handlePickClick() {
    setError(null)
    fileRef.current?.click()
  }

  async function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file || !file.type.startsWith('image/')) return

    revokePreview()
    const url = URL.createObjectURL(file)
    setPreviewUrl(url)
    setPendingFile(file)
    setStep('preview')
    setError(null)
  }

  async function handleConfirm() {
    if (!pendingFile) return
    setError(null)
    setStep('processing')

    await new Promise((r) => setTimeout(r, 2000))

    const ok = simulateUploadSuccess()
    if (ok) {
      try {
        const dataUrl = await readFileAsDataUrl(pendingFile)
        setAvatarDataUrl(dataUrl)
        revokePreview()
        setPreviewUrl(null)
        setPendingFile(null)
        setStep('intro')
        navigate('/', {
          replace: true,
          state: { toastZh: '图片上传成功' },
        })
      } catch {
        setStep('preview')
        setError('Please upload a clear photo.')
      }
    } else {
      setStep('preview')
      setError('Please upload a clear photo.')
    }
  }

  function handleCancel() {
    revokePreview()
    setPreviewUrl(null)
    setPendingFile(null)
    setStep('intro')
    setError(null)
    navigate('/profile/edit')
  }

  function handleBackFromPreview() {
    revokePreview()
    setPreviewUrl(null)
    setPendingFile(null)
    setStep('intro')
    setError(null)
  }

  const squareSrc =
    previewUrl && (step === 'preview' || step === 'processing')
      ? previewUrl
      : displayIntro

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
            to="/profile/edit"
            className="absolute top-2.5 left-3 flex size-10 items-center justify-center"
            aria-label="Back"
          >
            <img alt="" src={imgChevronLeftDark} className="size-7" />
          </Link>
        </div>

        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={onFileChange}
        />

        <div className="flex min-h-0 flex-1 flex-col items-center px-6 pt-2 pb-10">
          <h1 className="text-center text-[22px] font-bold leading-[1.3] tracking-[-0.41px] text-[#292929]">
            Update Photo
          </h1>
          <p className="mt-3 max-w-[320px] text-center text-[15px] leading-[1.4] tracking-[-0.2px] text-[rgba(41,41,41,0.55)]">
            Your new photo will guide how Alex appears in future images.
          </p>

          <div className="relative mt-8 w-full max-w-[280px]">
            <div className="relative aspect-square w-full overflow-hidden rounded-[20px] bg-white shadow-[0_8px_32px_rgba(0,0,0,0.08)] ring-2 ring-black/[0.06]">
              <img
                alt="Avatar preview"
                src={squareSrc}
                className="size-full object-cover"
              />
              {step === 'preview' && previewUrl ? (
                <button
                  type="button"
                  onClick={handlePickClick}
                  className="absolute inset-0 rounded-[inherit] outline-none active:bg-black/5 focus-visible:ring-2 focus-visible:ring-[#b1ff53] focus-visible:ring-inset"
                  aria-label="Choose a different photo"
                >
                  <span
                    className="pointer-events-none absolute top-2.5 right-2.5 flex size-10 items-center justify-center rounded-full bg-black/50 shadow-md ring-1 ring-white/25 backdrop-blur-sm"
                    aria-hidden
                  >
                    <img alt="" src={imgCameraFillEdit} className="size-4" />
                  </span>
                </button>
              ) : null}
              {step === 'processing' ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/45 backdrop-blur-[2px]">
                  <div className="mb-3 size-10 animate-spin rounded-full border-[3px] border-white/30 border-t-white" />
                  <p className="text-[16px] font-semibold tracking-[-0.2px] text-white">
                    Identifying...
                  </p>
                </div>
              ) : null}
            </div>
            {step === 'preview' && previewUrl ? (
              <p className="mt-2 text-center text-[12px] leading-[1.35] tracking-[-0.1px] text-[rgba(41,41,41,0.42)]">
                Tap the photo to pick another one
              </p>
            ) : null}
          </div>

          {error ? (
            <p
              className="mt-4 max-w-[300px] text-center text-[14px] font-semibold leading-[1.4] text-red-500"
              role="alert"
            >
              {error}
            </p>
          ) : null}

          <div className="mt-auto flex w-full max-w-[300px] flex-col gap-3 pt-8">
            {step === 'intro' ? (
              <>
                <button
                  type="button"
                  onClick={handlePickClick}
                  className="h-[52px] w-full rounded-[32px] bg-[#b1ff53] text-[17px] font-bold text-[#292929] shadow-sm"
                >
                  Choose photo
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="h-12 w-full rounded-[32px] text-[16px] font-semibold text-[rgba(41,41,41,0.45)]"
                >
                  Cancel
                </button>
              </>
            ) : null}

            {step === 'preview' ? (
              <>
                <button
                  type="button"
                  onClick={handleConfirm}
                  className="h-[52px] w-full rounded-[32px] bg-[#b1ff53] text-[17px] font-bold text-[#292929] shadow-sm"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={handleBackFromPreview}
                  className="h-11 w-full rounded-[32px] text-[16px] font-semibold text-[rgba(41,41,41,0.45)]"
                >
                  Cancel
                </button>
              </>
            ) : null}

            {step === 'processing' ? (
              <p className="text-center text-[13px] text-[rgba(41,41,41,0.35)]">
                Please wait…
              </p>
            ) : null}
          </div>
        </div>

        <div className="flex h-[34px] shrink-0 items-end justify-center pb-2">
          <div className="h-[5px] w-[140px] rounded-full bg-white" />
        </div>
      </div>
    </PhoneShell>
  )
}
