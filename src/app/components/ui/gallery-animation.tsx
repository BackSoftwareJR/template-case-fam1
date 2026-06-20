'use client'
import { useState, useEffect, useCallback, useRef } from 'react'
import Image from 'next/image'

export interface GalleryImage {
  src: string
  alt: string
  video?: string
}

interface ExpandableGalleryProps {
  images: GalleryImage[]
  className?: string
}

const FADE_OUT_MS = 420

export const ExpandableGallery = ({
  images,
  className = '',
}: ExpandableGalleryProps) => {
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])
  const timers = useRef<(ReturnType<typeof setTimeout> | null)[]>([])

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [modalVisible, setModalVisible] = useState(false)

  // Hover handlers — direct DOM, zero React re-renders
  const handleEnter = (index: number) => {
    const video = videoRefs.current[index]
    if (!video) return
    if (timers.current[index]) clearTimeout(timers.current[index]!)
    video.style.opacity = '1'
    video.play().catch(() => {})
  }

  const handleLeave = (index: number) => {
    const video = videoRefs.current[index]
    if (!video) return
    video.style.opacity = '0'
    timers.current[index] = setTimeout(() => {
      video.pause()
      video.currentTime = 0
    }, FADE_OUT_MS)
  }

  // Modal logic
  const openImage = (index: number) => {
    setSelectedIndex(index)
    setModalVisible(true)
  }

  const closeImage = useCallback(() => {
    setModalVisible(false)
    setTimeout(() => setSelectedIndex(null), 280)
  }, [])

  const goToNext = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (selectedIndex !== null)
      setSelectedIndex((selectedIndex + 1) % images.length)
  }

  const goToPrev = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (selectedIndex !== null)
      setSelectedIndex((selectedIndex - 1 + images.length) % images.length)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (selectedIndex === null) return
      if (e.key === 'Escape') closeImage()
      if (e.key === 'ArrowRight')
        setSelectedIndex((selectedIndex + 1) % images.length)
      if (e.key === 'ArrowLeft')
        setSelectedIndex((selectedIndex - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selectedIndex, images.length, closeImage])

  // Force-load all videos on mount so first hover is instant
  useEffect(() => {
    videoRefs.current.forEach(v => v?.load())
  }, [])

  // Cleanup timers on unmount
  useEffect(() => {
    const t = timers.current
    return () => { t.forEach(id => id && clearTimeout(id)) }
  }, [])

  return (
    <div className={className}>
      <div className='gallery-strip h-80 sm:h-[480px] w-full'>
        {images.map((image, index) => (
          <div
            key={index}
            className='gallery-item relative cursor-pointer overflow-hidden rounded-2xl'
            onMouseEnter={() => handleEnter(index)}
            onMouseLeave={() => handleLeave(index)}
            onClick={() => openImage(index)}>

            {/* Still image — always visible as base layer */}
            <div className='gallery-img relative w-full h-full'>
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes='(max-width: 768px) 50vw, 30vw'
                className='object-cover object-center'
              />
            </div>

            {/* Video — preloaded silently, fades in on hover */}
            {image.video && (
              <video
                ref={el => { videoRefs.current[index] = el }}
                src={image.video}
                className='gallery-video'
                muted
                loop
                playsInline
                preload='auto'
              />
            )}

            <div className='gallery-overlay absolute inset-0 bg-black pointer-events-none' />

            <div className='gallery-caption absolute bottom-0 left-0 right-0 p-4 sm:p-5 text-white pointer-events-none'>
              <p className='text-xs sm:text-sm font-medium leading-tight drop-shadow-md'>
                {image.alt}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Fullscreen modal */}
      {selectedIndex !== null && (
        <div
          className='fixed inset-0 z-50 flex items-center justify-center bg-black/95'
          style={{
            opacity: modalVisible ? 1 : 0,
            transition: 'opacity 0.26s ease',
          }}
          onClick={closeImage}>
          <button
            className='absolute top-5 right-5 z-10 text-white/60 hover:text-white transition-colors'
            onClick={closeImage}
            aria-label='Chiudi'>
            <svg className='w-7 h-7' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M6 18L18 6M6 6l12 12' />
            </svg>
          </button>

          {images.length > 1 && (
            <button
              className='absolute left-4 sm:left-6 z-10 text-white/60 hover:text-white transition-colors'
              onClick={goToPrev}
              aria-label='Precedente'>
              <svg className='w-9 h-9' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M15 19l-7-7 7-7' />
              </svg>
            </button>
          )}

          <div
            className='relative max-w-5xl max-h-[88vh] w-full mx-14 sm:mx-20'
            onClick={(e) => e.stopPropagation()}
            style={{
              transform: modalVisible ? 'scale(1)' : 'scale(0.94)',
              transition: 'transform 0.26s cubic-bezier(0.4, 0, 0.2, 1)',
            }}>
            <Image
              key={selectedIndex}
              src={images[selectedIndex].src}
              alt={images[selectedIndex].alt}
              fill
              sizes='90vw'
              className='object-contain rounded-lg'
            />
          </div>

          {images.length > 1 && (
            <button
              className='absolute right-4 sm:right-6 z-10 text-white/60 hover:text-white transition-colors'
              onClick={goToNext}
              aria-label='Successivo'>
              <svg className='w-9 h-9' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={1.5} d='M9 5l7 7-7 7' />
              </svg>
            </button>
          )}

          <p className='absolute bottom-5 left-1/2 -translate-x-1/2 text-white/50 text-sm tabular-nums'>
            {selectedIndex + 1} / {images.length}
          </p>
        </div>
      )}
    </div>
  )
}
