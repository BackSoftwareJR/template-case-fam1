import { ExpandableGallery, type GalleryImage } from '@/app/components/ui/gallery-animation'
import { allPhotos } from '@/app/data/structure-images'

const galleryImages: GalleryImage[] = [
  { src: allPhotos[9], alt: 'Momenti di vita in giardino',     video: '/video-to-image/video1.mp4' },
  { src: allPhotos[5], alt: 'Camera singola privata',          video: '/video-to-image/video2.mp4' },
  { src: allPhotos[3], alt: 'Ambienti luminosi e accoglienti', video: '/video-to-image/video3.mp4' },
  { src: allPhotos[2], alt: 'La vita quotidiana in struttura', video: '/video-to-image/video4.mp4' },
]

const TeamGallery = () => {
  return (
    <section className='pt-10 pb-16 sm:pt-14 sm:pb-24 bg-white overflow-hidden'>
      <div className='max-w-7xl mx-auto px-4 sm:px-8'>

        <div className='mb-10 sm:mb-14'>
          <p className='text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 mb-4'>
            Il Nostro Team
          </p>
          <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight max-w-2xl'>
            Persone che si prendono cura di persone.
          </h2>
          <p className='mt-5 text-black/50 text-base sm:text-lg max-w-2xl'>
            Sfoglia la nostra galleria: ambienti, momenti di vita quotidiana e
            gli spazi che rendono Wenando un posto dove sentirsi davvero a casa.
          </p>
        </div>

        <ExpandableGallery images={galleryImages} />

        <p className='mt-5 text-center text-sm text-black/30'>
          Clicca su una foto per ingrandirla · passa il cursore per esplorare
        </p>

      </div>
    </section>
  )
}

export default TeamGallery
