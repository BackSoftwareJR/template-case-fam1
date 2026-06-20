'use client'
import React from 'react'
import Link from 'next/link'

const Join = () => {
  return (
    <section className='overflow-hidden bg-joinus' id='Contatti'>
      <div className='container mx-auto max-w-7xl px-4'>
        <div className='text-center'>
          <p className='text-primary text-lg font-normal tracking-widest uppercase'>
            Contattaci
          </p>
          <h2 className='my-6'>Vieni a conoscerci di persona</h2>
          <p className='text-black/50 text-base font-normal max-w-3xl mx-auto'>
            Siamo a disposizione per farti visitare la struttura e rispondere a tutte le tue domande senza alcun impegno.
          </p>
        </div>

        <div className='mx-auto max-w-4xl pt-5'>
          <div className='sm:flex items-center mx-5 p-5 sm:p-0 rounded-xl justify-between bg-grey sm:rounded-full'>
            <div>
              <input
                type='name'
                className='my-4 py-4 sm:pl-6 lg:text-xl text-black sm:rounded-full bg-transparent pl-1 focus:outline-hidden bg-emailbg focus:text-black'
                placeholder='Il tuo nome'
                autoComplete='off'
              />
            </div>
            <div>
              <input
                type='email'
                className='my-4 py-4 sm:pl-6 lg:text-xl text-black sm:border-l border-linegrey bg-transparent focus:outline-hidden bg-emailbg focus:text-black'
                placeholder='La tua email'
                autoComplete='off'
              />
            </div>
            <div className='sm:mr-3'>
              <Link
                href='#'
                className='w-full sm:w-0 text-xl text-white font-semibold text-center rounded-xl sm:rounded-full bg-primary py-5 px-12 hover:bg-darkmode duration-300'>
                Richiedi Informazioni
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
export default Join
