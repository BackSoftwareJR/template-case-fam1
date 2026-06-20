'use client'
import { useRef, useEffect } from 'react'
import Image from 'next/image'
import { structureImages } from '@/app/data/structure-images'

/* ─── Math helpers ─────────────────────────────────────── */
const lerp    = (a: number, b: number, t: number) => a + (b - a) * t
const clamp01 = (v: number) => Math.min(1, Math.max(0, v))
const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4)

/*
 * Phases (raw lerped scroll progress):
 *   0.00 → 0.72  ENTER  small card → fullscreen  (clip-path)
 *   0.65 → 0.85  VIDEO  photo crossfades to video
 *   0.72 → 1.00  STABLE fullscreen, caption visible
 *
 * NO exit animation — sticky exits naturally, zero white overlay.
 * Section h-[200vh] → scrollable = 100vh, snappy and tight.
 * Magnet: if scrolling down past 42% → snap to fullscreen end.
 */
const ENTER_END   = 0.72
const VIDEO_START = 0.65
const VIDEO_FULL  = 0.85
const CAPTION_IN  = 0.72

const Team = () => {
  const sectionRef = useRef<HTMLDivElement>(null)
  const textRef    = useRef<HTMLDivElement>(null)
  const frameRef   = useRef<HTMLDivElement>(null)
  const imageRef   = useRef<HTMLDivElement>(null)
  const overlayRef = useRef<HTMLDivElement>(null)
  const captionRef = useRef<HTMLDivElement>(null)
  const videoRef   = useRef<HTMLVideoElement>(null)

  const raw          = useRef(0)
  const target       = useRef(0)
  const videoPlaying = useRef(false)
  const snapping     = useRef(false)
  const prevScrollY  = useRef(0)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    videoRef.current?.load()

    const getProgress = () => {
      const scrollable = section.offsetHeight - window.innerHeight
      if (scrollable <= 0) return 0
      return clamp01(-section.getBoundingClientRect().top / scrollable)
    }

    /* ── Magnet: snap to the very end of the section (fullscreen stays) ── */
    const snapToEnd = () => {
      const scrollable = section.offsetHeight - window.innerHeight
      const snapTarget = section.offsetTop + scrollable          // r = 1.0
      snapping.current = true
      window.scrollTo({ top: snapTarget, behavior: 'smooth' })
      setTimeout(() => { snapping.current = false }, 1000)
    }

    const onScroll = () => {
      if (snapping.current) return
      const scrollY = window.scrollY
      const scrollingDown = scrollY > prevScrollY.current
      prevScrollY.current = scrollY
      const p = getProgress()
      if (scrollingDown && p > 0.42 && p < 0.96) snapToEnd()
    }

    window.addEventListener('scroll', onScroll, { passive: true })

    let raf = 0
    let running = true

    const tick = () => {
      if (!running) return

      target.current = getProgress()
      raw.current += (target.current - raw.current) * 0.13

      const r = raw.current

      /* ── 1. Text out ── */
      if (textRef.current) {
        const tT = clamp01(r / 0.26)
        textRef.current.style.opacity   = String(lerp(1, 0, tT))
        textRef.current.style.transform = `translateY(${lerp(0, -52, tT)}px)`
      }

      /* ── 2. Frame: pure clip-path expansion, stays fullscreen, NO exit fade ── */
      if (frameRef.current) {
        const eT     = easeOutQuart(clamp01(r / ENTER_END))
        const top    = lerp(58, 0, eT)
        const side   = lerp(16, 0, eT)
        const radius = lerp(32, 0, eT)
        frameRef.current.style.clipPath = `inset(${top}% ${side}% 0% ${side}% round ${radius}px)`
        /* always fully opaque — no overlay artifact */
        frameRef.current.style.opacity = '1'
      }

      /* ── 3. Image: zoom in + crossfade OUT when video arrives ── */
      if (imageRef.current) {
        const scaleT = easeOutQuart(clamp01(r / ENTER_END))
        imageRef.current.style.transform = `scale(${lerp(1.16, 1, scaleT)})`
        /* crossfade: image fades as video fades in */
        const vFrac = clamp01((r - VIDEO_START) / (VIDEO_FULL - VIDEO_START))
        imageRef.current.style.opacity = String(lerp(1, 0, vFrac))
      }

      /* ── 4. Overlay gradient ── */
      if (overlayRef.current) {
        const oT = clamp01((r - 0.35) / 0.40)
        overlayRef.current.style.opacity = String(lerp(0, 1, oT))
      }

      /* ── 5. Caption fade in (stays visible until sticky exits) ── */
      if (captionRef.current) {
        const cT = clamp01((r - CAPTION_IN) / 0.20)
        captionRef.current.style.opacity   = String(lerp(0, 1, cT))
        captionRef.current.style.transform = `translateY(${lerp(26, 0, cT)}px)`
      }

      /* ── 6. Video crossfade IN ── */
      const video = videoRef.current
      if (video) {
        if (r >= VIDEO_START) {
          const vT = clamp01((r - VIDEO_START) / (VIDEO_FULL - VIDEO_START))
          video.style.opacity = String(vT)
          if (!videoPlaying.current && vT > 0.04) {
            video.play().catch(() => {})
            videoPlaying.current = true
          }
        } else {
          video.style.opacity = '0'
          if (videoPlaying.current) {
            video.pause()
            video.currentTime = 0
            videoPlaying.current = false
          }
        }
      }

      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => {
      running = false
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    /* h-[200vh] → 100vh scrollable: tight, no wasted white space */
    <div ref={sectionRef} className='relative h-[200vh]'>
      <div className='sticky top-0 h-screen w-full overflow-hidden bg-white'>

        {/* Title text */}
        <div
          ref={textRef}
          className='absolute inset-x-0 top-[14vh] z-20 px-4 max-w-5xl mx-auto text-center pointer-events-none will-change-transform'>
          <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight'>
            Un team dedicato che crede che i vostri cari meritino solo il meglio.
          </h2>
          <p className='font-medium pt-6 sm:pt-8 text-black/50 text-lg max-w-3xl mx-auto'>
            Professionisti qualificati e umanamente attenti, pronti ad accogliere
            ogni ospite con rispetto, pazienza e cura autentica.
          </p>
        </div>

        {/* Animated frame — stays fullscreen once expanded, slides off naturally */}
        <div
          ref={frameRef}
          className='absolute inset-0 will-change-[clip-path]'
          style={{ clipPath: 'inset(58% 16% 0% 16% round 32px)', opacity: 1 }}>

          {/* Still photo */}
          <div
            ref={imageRef}
            className='relative w-full h-full'
            style={{ transform: 'scale(1.16)', opacity: 1 }}>
            <Image
              src={structureImages.team}
              alt='La Casa Famiglia Wenando'
              fill
              sizes='100vw'
              className='object-cover object-center'
              priority
            />
          </div>

          {/* Video layer — crossfades over photo */}
          <video
            ref={videoRef}
            src='/video-to-image/video1.mp4'
            muted
            loop
            playsInline
            preload='auto'
            className='absolute inset-0 w-full h-full object-cover object-center'
            style={{ opacity: 0 }}
          />

          {/* Bottom gradient */}
          <div
            ref={overlayRef}
            className='absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none'
            style={{ opacity: 0 }}
          />

          {/* Caption */}
          <div
            ref={captionRef}
            className='absolute bottom-0 left-0 right-0 p-6 sm:p-14 text-white pointer-events-none will-change-transform'
            style={{ opacity: 0, transform: 'translateY(26px)' }}>
            <p className='text-xs sm:text-sm uppercase tracking-[0.25em] text-white/70 mb-3'>
              Wenando Casa Famiglia
            </p>
            <p className='text-2xl sm:text-3xl lg:text-4xl font-semibold max-w-2xl leading-snug'>
              Un luogo nel verde, pensato per vivere con serenità ogni giorno.
            </p>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Team
