import Image from 'next/image'
import Link from 'next/link'
import { structureImages } from '@/app/data/structure-images'

const galleryAlts = [
  'Camera luminosa della Casa Famiglia',
  'Sala da pranzo accogliente',
  'Giardino e spazi esterni',
  'Area relax per gli ospiti',
]

const Insta = () => {
  return (
    <section className='container mx-auto max-w-2xl pb-16 px-4 sm:px-6 lg:max-w-7xl lg:px-8 xl:-mb-44 lg:-mb-34 '>
      <div className='grid grid-cols-1 gap-y-10 gap-x-16 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8'>
        {structureImages.gallery.map((src, index) => (
          <div
            key={src}
            className='relative group mx-auto overflow-hidden rounded-3xl'>
            <Image
              src={src}
              width={306}
              height={306}
              alt={galleryAlts[index]}
              className='w-full h-full object-cover aspect-square'
            />
            <Link href='https://instagram.com' target='_blank'>
              <div className='absolute inset-0 bg-black/60 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out rounded-3xl flex items-center justify-center'>
                <Image
                  src='/images/insta/instagram.svg'
                  alt='instagram'
                  width={36}
                  height={36}
                  className='cursor-pointer'
                />
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Insta
