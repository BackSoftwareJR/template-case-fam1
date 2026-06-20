'use client'
import Link from 'next/link'
import Image from 'next/image'
import { Icon } from '@iconify/react'
import { useEffect, useRef } from 'react'
import { Aboutdata } from '@/app/data/about'

const iconClasses = ['about-card-icon', 'about-card-icon about-card-icon-b', 'about-card-icon about-card-icon-c']

const Aboutus = () => {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const targets = section.querySelectorAll<HTMLElement>('.about-title, .about-card')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )

    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  // 3-D tilt on hover
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>, el: HTMLDivElement | null) => {
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    el.style.transform = `perspective(800px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) translateY(var(--float-y, 0px))`
  }

  const handleMouseLeave = (el: HTMLDivElement | null) => {
    if (!el) return
    el.style.transform = ''
  }

  return (
    <section ref={sectionRef} id='About' className='bg-cover bg-center overflow-hidden'>
      <div className='container mx-auto max-w-7xl px-4 relative z-1'>
        <div className='p-10 sm:p-12 bg-grey rounded-3xl relative overflow-hidden'>

          {/* Decorative dots */}
          <Image
            src='/images/aboutus/dots.svg'
            width={100}
            height={100}
            alt=''
            aria-hidden='true'
            className='absolute bottom-1 -left-20 opacity-40'
          />

          {/* Title */}
          <div className='about-title text-center'>
            <p className='text-primary text-lg tracking-widest uppercase mt-10'>
              La Nostra Filosofia
            </p>
            <h2 className='pb-12'>Non una struttura, ma una vera e propria famiglia.</h2>
          </div>

          {/* Cards */}
          <div className='grid grid-cols-1 md:grid-cols-3 gap-10 mt-4'>
            {Aboutdata.map((item, i) => {
              const cardRef = { current: null as HTMLDivElement | null }
              return (
                <div
                  key={i}
                  ref={(el) => { cardRef.current = el }}
                  className={`about-card about-card-${i} hover:bg-darkmode bg-white rounded-3xl p-8 shadow-xl group cursor-default transition-colors duration-300`}
                  style={{ willChange: 'transform', transition: 'transform 0.18s ease, background-color 0.3s ease' }}
                  onMouseMove={(e) => handleMouseMove(e, cardRef.current)}
                  onMouseLeave={() => handleMouseLeave(cardRef.current)}
                >
                  <h5 className='group-hover:text-white mb-5 transition-colors duration-300'>
                    {item.heading}
                  </h5>
                  <div className={iconClasses[i]}>
                    <Image
                      src={item.imgSrc}
                      alt={item.heading}
                      width={100}
                      height={100}
                      className='mb-5'
                    />
                  </div>
                  <p className='text-lg font-normal text-black group-hover:text-white mb-5 transition-colors duration-300'>
                    {item.paragraph}
                  </p>
                  <Link
                    href='#'
                    className='text-18 font-semibold text-primary hover-underline flex items-center group-hover:text-white transition-colors duration-300'>
                    {item.link}
                    <Icon icon='tabler:chevron-right' width='20' height='20' />
                  </Link>
                </div>
              )
            })}
          </div>

        </div>
      </div>
    </section>
  )
}

export default Aboutus
