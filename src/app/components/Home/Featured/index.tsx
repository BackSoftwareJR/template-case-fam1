'use client'
import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Icon } from '@iconify/react/dist/iconify.js'
import { FeaturedData } from '@/app/data/featured'

const Featured = () => {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const scrollToIndex = (index: number) => {
    const container = scrollRef.current
    if (!container) return
    const card = container.children[index] as HTMLElement | undefined
    card?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' })
  }

  useEffect(() => {
    const container = scrollRef.current
    if (!container) return

    const handleScroll = () => {
      const cards = Array.from(container.children) as HTMLElement[]
      if (cards.length === 0) return

      const scrollLeft = container.scrollLeft
      let closest = 0
      let minDistance = Infinity

      cards.forEach((card, index) => {
        const distance = Math.abs(card.offsetLeft - scrollLeft)
        if (distance < minDistance) {
          minDistance = distance
          closest = index
        }
      })

      setActiveIndex(closest)
    }

    container.addEventListener('scroll', handleScroll, { passive: true })
    return () => container.removeEventListener('scroll', handleScroll)
  }, [])

  const canScrollPrev = activeIndex > 0
  const canScrollNext = activeIndex < FeaturedData.length - 1

  return (
    <section
      id='Spazi'
      className="relative bg-deepSlate dark:bg-darkmode after:absolute after:w-1/4 after:h-1/4 after:bg-[url('/images/wework/vector.svg')] after:top-72 after:right-0 after:bg-no-repeat">
      <div className='container mx-auto max-w-7xl px-4 relative'>
        <div className='text-center'>
          <p className='text-primary text-lg tracking-widest uppercase mt-10'>
            I Nostri Spazi
          </p>
          <h3 className='my-5'>Ambienti sicuri, luminosi e accoglienti</h3>
          <h5 className='font-medium text-center text-black/50 max-w-3xl mx-auto'>
            Scopri le nostre camere private e le aree comuni dove gli ospiti
            trascorrono le loro giornate.
          </h5>
        </div>

        <div className='relative mt-10'>
          {canScrollPrev && (
            <button
              type='button'
              onClick={() => scrollToIndex(activeIndex - 1)}
              className='absolute left-0 top-[38%] z-10 hidden -translate-y-1/2 rounded-full bg-white/95 p-3 shadow-lg transition hover:bg-white lg:flex'
              aria-label='Spazio precedente'>
              <Icon icon='tabler:chevron-left' width={24} height={24} />
            </button>
          )}
          {canScrollNext && (
            <button
              type='button'
              onClick={() => scrollToIndex(activeIndex + 1)}
              className='absolute right-0 top-[38%] z-10 hidden -translate-y-1/2 rounded-full bg-white/95 p-3 shadow-lg transition hover:bg-white lg:flex'
              aria-label='Spazio successivo'>
              <Icon icon='tabler:chevron-right' width={24} height={24} />
            </button>
          )}

          <div
            ref={scrollRef}
            className='flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 -mx-4 px-4 sm:px-6 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden'>
            {FeaturedData.map((item, i) => (
              <article
                key={item.heading}
                className='w-[88%] shrink-0 snap-start sm:w-[calc(50%-10px)] lg:w-[calc(42%-10px)]'>
                <div className='overflow-hidden rounded-2xl bg-white shadow-md'>
                  <Image
                    src={item.imgSrc}
                    alt={item.heading}
                    width={636}
                    height={480}
                    className='aspect-[4/3] w-full object-cover'
                  />
                  <h4 className='px-5 py-4 text-lg font-bold text-black'>
                    {item.heading}
                  </h4>
                </div>
              </article>
            ))}
          </div>

          <div className='mt-6 flex items-center justify-center gap-2'>
            {FeaturedData.map((item, i) => (
              <button
                key={item.heading}
                type='button'
                onClick={() => scrollToIndex(i)}
                aria-label={`Vai a ${item.heading}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === activeIndex ? 'w-7 bg-blue-600' : 'w-2 bg-black/20 hover:bg-black/35'
                }`}
              />
            ))}
          </div>

          <p className='mt-3 text-center text-sm text-black/45'>
            Scorri o usa le frecce per esplorare tutti gli spazi
          </p>
        </div>
      </div>
    </section>
  )
}

export default Featured
