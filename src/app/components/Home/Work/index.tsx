'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import {
  getCategoryLabel,
  showcaseItems,
  ShowcaseCategory,
  ShowcaseItem,
} from '@/app/data/showcase'

const CYCLE_MS = 5200
const TYPEWRITER_MS = 28

function useTypewriter(text: string, speed = TYPEWRITER_MS) {
  const [displayed, setDisplayed] = useState('')

  useEffect(() => {
    setDisplayed('')
    let index = 0
    const timer = setInterval(() => {
      index += 1
      setDisplayed(text.slice(0, index))
      if (index >= text.length) clearInterval(timer)
    }, speed)
    return () => clearInterval(timer)
  }, [text, speed])

  return displayed
}

const categoryBadgeStyles: Record<ShowcaseCategory, string> = {
  team: 'bg-blue-100 text-blue-700',
  attivita: 'bg-emerald-100 text-emerald-700',
  spazi: 'bg-amber-100 text-amber-800',
}

function ShowcaseCard({
  item,
  isActive,
}: {
  item: ShowcaseItem
  isActive: boolean
}) {
  return (
    <article
      className={`w-[260px] sm:w-[280px] shrink-0 mx-3 py-10 text-center shadow-xl rounded-3xl bg-white dark:bg-darkHeroBg transition-all duration-500 ${
        isActive
          ? 'ring-2 ring-blue-500/40 scale-[1.02] shadow-2xl'
          : 'opacity-90 scale-100'
      }`}>
      <span
        className={`inline-block rounded-full px-3 py-0.5 text-xs font-medium mb-4 ${categoryBadgeStyles[item.category]}`}>
        {getCategoryLabel(item.category)}
      </span>
      <div className='relative inline-block'>
        <Image
          src={item.imgSrc}
          alt={`${item.title} - ${item.subtitle}`}
          width={182}
          height={182}
          className={`inline-block m-auto object-cover w-[160px] h-[160px] sm:w-[182px] sm:h-[182px] ${
            item.category === 'team' ? 'rounded-full' : 'rounded-2xl'
          }`}
        />
      </div>
      <h6 className='text-lg sm:text-xl text-black dark:text-white font-bold pt-6 px-4'>
        {item.title}
      </h6>
      <p className='text-sm sm:text-base dark:text-white font-normal pt-2 pb-2 text-black/60'>
        {item.subtitle}
      </p>
    </article>
  )
}

const Work = () => {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeItem = showcaseItems[activeIndex]
  const typedText = useTypewriter(activeItem.narrative)
  const loopItems = [...showcaseItems, ...showcaseItems]

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % showcaseItems.length)
    }, CYCLE_MS)
    return () => clearInterval(timer)
  }, [])

  return (
    <section
      id='Team'
      className="relative dark:bg-darkmode py-10 sm:py-12 bg-cover bg-center overflow-hidden before:absolute before:w-full before:h-full before:bg-[url('/images/wework/elipse.svg')] before:bg-no-repeat before:bg-center after:absolute after:w-1/3 after:h-1/3 after:bg-[url('/images/wework/vector.svg')] after:bg-no-repeat after:top-28 after:-right-12 after:-z-10">
      <div className='container mx-auto max-w-7xl px-4 relative z-10'>
        <div className='text-center max-w-3xl mx-auto mb-8'>
          <span
            className={`inline-block rounded-full px-4 py-1 text-sm font-medium mb-4 transition-colors duration-500 ${categoryBadgeStyles[activeItem.category]}`}>
            {getCategoryLabel(activeItem.category)}
          </span>
          <h3 className='text-black dark:text-white text-xl sm:text-2xl lg:text-3xl font-bold min-h-[4.5rem] sm:min-h-[5rem] leading-snug transition-opacity duration-300'>
            {typedText}
            <span className='inline-block w-0.5 h-6 sm:h-7 bg-blue-600 ml-0.5 animate-pulse align-middle' />
          </h3>
        </div>
      </div>

      <div className='relative z-10'>
        <div
          className='pointer-events-none absolute left-0 top-0 bottom-0 z-20 w-12 sm:w-24 bg-gradient-to-r from-white to-transparent dark:from-darkmode'
          aria-hidden='true'
        />
        <div
          className='pointer-events-none absolute right-0 top-0 bottom-0 z-20 w-12 sm:w-24 bg-gradient-to-l from-white to-transparent dark:from-darkmode'
          aria-hidden='true'
        />

        <div className='overflow-hidden py-4'>
          <div
            className='showcase-track flex w-max items-stretch'>
            {loopItems.map((item, index) => {
              const sourceIndex = index % showcaseItems.length
              return (
                <ShowcaseCard
                  key={`${item.category}-${item.title}-${index}`}
                  item={item}
                  isActive={sourceIndex === activeIndex}
                />
              )
            })}
          </div>
        </div>

        <p className='text-center text-xs sm:text-sm text-black/40 mt-2'>
          Scorre automaticamente
        </p>
      </div>
    </section>
  )
}

export default Work
