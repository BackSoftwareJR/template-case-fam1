'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useRef } from 'react'

const Hero = () => {
  const imgRef = useRef<HTMLDivElement>(null)

  // Subtle scroll parallax on illustration — read-only DOM, zero React state
  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        if (imgRef.current)
          imgRef.current.style.transform = `translateY(${window.scrollY * 0.06}px)`
        ticking = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section className='relative overflow-hidden z-1'>
      {/* Animated ambient blobs */}
      <div
        className='hero-blob pointer-events-none absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full opacity-30'
        style={{ background: 'radial-gradient(circle, #bfdbfe 0%, #e0f2fe 60%, transparent 100%)' }}
      />
      <div
        className='hero-blob pointer-events-none absolute bottom-0 -left-24 w-[340px] h-[340px] rounded-full opacity-20'
        style={{
          background: 'radial-gradient(circle, #dbeafe 0%, transparent 80%)',
          animationDelay: '-4s',
          animationDuration: '12s',
        }}
      />

      <div className='container mx-auto pt-12 sm:pt-16 max-w-7xl px-4'>
        <div className='grid grid-cols-12 justify-center items-center gap-8 lg:gap-12'>

          {/* ── Left: text ── */}
          <div className='col-span-12 xl:col-span-5 lg:col-span-6 md:col-span-12 sm:col-span-12'>

            <div className='hero-badge py-1.5 px-4 bg-blue-50 border border-blue-100 rounded-full w-fit'>
              <p className='text-blue-600 text-sm font-medium'>✨ Residenze per Senior Autosufficienti</p>
            </div>

            <h1 className='mt-4 !font-bold !leading-[1.1]' style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)' }}>
              <span className='hero-line-1 block'>La serenità di casa.</span>
              <span className='hero-line-2 block'>La sicurezza che cerchi.</span>
            </h1>

            <p className='hero-sub text-base sm:text-lg leading-relaxed font-medium text-black/55 mt-5 max-w-md'>
              Ambienti luminosi, assistenza discreta H24 e una comunità viva.
              Il luogo ideale dove vivere in totale tranquillità, senza rinunciare alla propria indipendenza.
            </p>

            <div className='hero-ctas flex flex-wrap gap-3 sm:gap-4 mt-8'>
              <Link href='#'>
                <button className='group relative bg-blue-600 text-white text-base sm:text-lg font-semibold py-4 px-8 sm:py-5 sm:px-12 rounded-full overflow-hidden transition-all duration-300 hover:scale-[1.03] hover:shadow-lg hover:shadow-blue-200 active:scale-[0.98]'>
                  <span className='relative z-10'>Prenota una Visita</span>
                  <span className='absolute inset-0 bg-blue-700 translate-y-full group-hover:translate-y-0 transition-transform duration-300' />
                </button>
              </Link>
              <Link href='#Spazi'>
                <button className='text-base sm:text-lg font-semibold text-blue-600 bg-transparent border border-blue-200 rounded-full py-4 px-8 sm:py-5 sm:px-12 transition-all duration-300 hover:bg-blue-50 hover:border-blue-400 hover:scale-[1.02] active:scale-[0.98]'>
                  Scopri i nostri Spazi
                </button>
              </Link>
            </div>

            {/* Trust bar */}
            <div className='hero-sub mt-10 flex items-center gap-6 text-sm text-black/40 font-medium'>
              <span className='flex items-center gap-1.5'>
                <svg className='w-4 h-4 text-green-500' fill='currentColor' viewBox='0 0 20 20'>
                  <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                </svg>
                Assistenza H24
              </span>
              <span className='flex items-center gap-1.5'>
                <svg className='w-4 h-4 text-green-500' fill='currentColor' viewBox='0 0 20 20'>
                  <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                </svg>
                Posti limitati
              </span>
              <span className='flex items-center gap-1.5'>
                <svg className='w-4 h-4 text-green-500' fill='currentColor' viewBox='0 0 20 20'>
                  <path fillRule='evenodd' d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z' clipRule='evenodd' />
                </svg>
                Nel verde
              </span>
            </div>
          </div>

          {/* ── Right: illustration ── */}
          <div ref={imgRef} className='hero-img-wrap xl:col-span-7 lg:col-span-6 lg:block hidden will-change-transform'>
            <div className='hero-img-float'>
              <Image
                src='/images/hero/banner-image.png'
                alt='Illustrazione accogliente Casa Famiglia Wenando'
                width={640}
                height={640}
                className='w-full drop-shadow-xl'
                priority
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero
