'use client'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const Digital = () => {
  return (
    <section className='relative bg-cover bg-center overflow-hidden'>
      <div className='container mx-auto max-w-7xl px-4'>
        <div className="rounded-3xl bg-primary bg-[url('/images/digital/bg.svg')] bg-no-repeat bg-right-top overflow-hidden">
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center'>
            <div className='py-12 px-6 sm:px-10 lg:py-16 lg:pl-12 xl:pl-20'>
              <p className='text-lg font-normal text-white mb-5 tracking-widest text-center lg:text-start uppercase'>
                Chi siamo
              </p>
              <h2 className='text-white mb-8 leading-tight text-center lg:text-start'>
                Nel verde, con la serenità di casa.
              </h2>
              <div className='text-center lg:text-start'>
                <Link
                  href='#About'
                  className='text-xl font-semibold text-white bg-deep-slate/80 hover:bg-deep-slate py-4 px-12 rounded-full'>
                  Scopri di più
                </Link>
              </div>
            </div>
            <div className='px-6 pb-8 lg:px-8 lg:pb-0 lg:pr-10 xl:pr-14 lg:pt-8'>
              <Image
                src='/images/digital/girl.png'
                alt='Momento di convivialità tra ospiti e staff'
                width={640}
                height={480}
                className='w-full max-w-lg mx-auto lg:ml-auto lg:mr-0'
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
export default Digital
