'use client'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { structureImages } from '@/app/data/structure-images'

const Beliefs = () => {
  return (
    <section className='bg-cover bg-center overflow-hidden'>
      <div className='container mx-auto max-w-7xl px-4'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-5'>
          <div className='relative overflow-hidden bg-purple pt-12 px-10 sm:px-24 pb-52 md:pb-70 rounded-3xl'>
            <p className='relative z-10 text-lg font-normal text-white tracking-widest mb-5 text-center sm:text-start uppercase'>
              I nostri valori
            </p>
            <h3 className='relative z-10 text-white mb-5 text-center sm:text-start'>
              Dignità{' '}
              <span className='text-white/60'>
                e rispetto per ogni ospite, ogni giorno.
              </span>
            </h3>
            <p className='relative z-10 text-lg text-white/75 pt-2 mb-16 text-center sm:text-start'>
              Crediamo che ogni persona meriti di vivere con autonomia, calore umano e attenzioni personalizzate, in un ambiente che profuma di casa.
            </p>
            <div className='relative z-10 text-center sm:text-start'>
              <Link
                href='#Contatti'
                className='text-xl py-5 px-14 mt-5 font-semibold text-white rounded-full duration-300 bg-primary border border-primary hover:bg-darkmode hover:border-darkmode'>
                Contattaci
              </Link>
            </div>
            <Image
              src={structureImages.beliefs.values}
              alt='Sala comune accogliente della Casa Famiglia'
              width={320}
              height={240}
              className='absolute bottom-0 right-0 w-48 sm:w-64 md:w-72 h-auto object-cover rounded-tl-2xl opacity-90'
            />
          </div>

          <div className='relative overflow-hidden bg-[#D6FFEB] pt-12 px-10 sm:px-24 pb-52 md:pb-70 rounded-3xl'>
            <p className='relative z-10 text-lg font-normal text-primary tracking-widest mb-5 text-center sm:text-start uppercase'>
              Nel verde
            </p>
            <h3 className='relative z-10 text-black mb-5 text-center sm:text-start'>
              <span className='text-primary'>Una casa</span> circondata da giardini e natura.
            </h3>
            <p className='relative z-10 pt-2 mb-16 text-center sm:text-start text-black/75 text-lg'>
              Camere luminose, spazi comuni accoglienti e un giardino privato dove passeggiare, socializzare al proprio ritmo e sentirsi davvero a casa.
            </p>
            <div className='relative z-10 text-center sm:text-start'>
              <Link
                href='#Spazi'
                className='text-xl py-5 px-14 mt-5 font-semibold text-white rounded-full bg-primary border border-primary hover:bg-darkmode hover:border-darkmode'>
                Scopri i nostri spazi
              </Link>
            </div>
            <Image
              src={structureImages.beliefs.nature}
              alt='Giardino e ambienti esterni della Casa Famiglia'
              width={320}
              height={240}
              className='absolute bottom-0 right-0 w-48 sm:w-64 md:w-72 h-auto object-cover rounded-tl-2xl'
            />
          </div>
        </div>
      </div>
    </section>
  )
}
export default Beliefs
