'use client'
import { useState } from 'react'
import { Switch } from '@headlessui/react'
import Link from 'next/link'
import { Icon } from '@iconify/react/dist/iconify.js'
import {
  PlansData,
  PlanPeriod,
  journeySteps,
} from '@/app/data/plans'

type Phase = 'journey' | 'contact' | 'pricing'

const Manage = () => {
  const [phase, setPhase] = useState<Phase>('journey')
  const [step, setStep] = useState(0)
  const [phone, setPhone] = useState('')
  const [phoneError, setPhoneError] = useState('')
  const [enabled, setEnabled] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<PlanPeriod>('monthly')

  const toggleEnabled = () => {
    setEnabled((prev) => !prev)
    setSelectedCategory((prev) => (prev === 'monthly' ? 'daily' : 'monthly'))
  }

  const current = journeySteps[step]
  const isLastJourneyStep = step === journeySteps.length - 1

  const goNext = () => {
    if (isLastJourneyStep) {
      setPhase('contact')
      return
    }
    setStep((s) => s + 1)
  }

  const goBack = () => {
    if (phase === 'contact') {
      setPhase('journey')
      return
    }
    if (phase === 'pricing') {
      setPhase('contact')
      return
    }
    setStep((s) => Math.max(0, s - 1))
  }

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const cleaned = phone.replace(/\s/g, '')
    if (cleaned.length < 8) {
      setPhoneError('Inserisci un numero di telefono valido')
      return
    }
    setPhoneError('')
    setPhase('pricing')
  }

  return (
    <section id='services-section' className='bg-grey/40 py-16 sm:py-20'>
      <div className='container mx-auto max-w-7xl px-4'>
        {phase === 'journey' && (
          <div className='mx-auto max-w-3xl'>
            <div className='mb-8 flex justify-center gap-2'>
              {journeySteps.map((_, i) => (
                <span
                  key={i}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === step ? 'w-8 bg-blue-600' : i < step ? 'w-2 bg-blue-400' : 'w-2 bg-black/15'
                  }`}
                />
              ))}
            </div>

            <div className='rounded-3xl bg-white p-8 sm:p-12 shadow-lg'>
              <p className='text-sm font-medium uppercase tracking-widest text-blue-600'>
                {current.kicker}
              </p>
              <h2 className='mt-4 text-3xl font-bold leading-tight sm:text-4xl'>
                {current.title}
              </h2>
              <p className='mt-5 text-lg leading-relaxed text-black/60'>
                {current.body}
              </p>
              <ul className='mt-8 space-y-4'>
                {current.bullets.map((bullet) => (
                  <li key={bullet} className='flex items-start gap-3'>
                    <Icon
                      icon='mdi:check-circle'
                      className='mt-0.5 shrink-0 text-blue-600'
                      width={22}
                      height={22}
                    />
                    <span className='text-base text-black/75'>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className='mt-10 flex flex-wrap gap-4'>
                {step > 0 && (
                  <button
                    type='button'
                    onClick={goBack}
                    className='rounded-full border border-blue-600/30 px-8 py-3 text-base font-semibold text-blue-600 hover:bg-blue-50'>
                    Indietro
                  </button>
                )}
                <button
                  type='button'
                  onClick={goNext}
                  className='rounded-full bg-blue-600 px-8 py-3 text-base font-semibold text-white hover:bg-blue-700'>
                  {isLastJourneyStep ? 'Scopri le tariffe' : 'Continua'}
                </button>
              </div>
            </div>
          </div>
        )}

        {phase === 'contact' && (
          <div className='mx-auto max-w-2xl'>
            <div className='rounded-3xl bg-white p-8 sm:p-12 shadow-lg text-center'>
              <p className='text-sm font-medium uppercase tracking-widest text-blue-600'>
                Le nostre tariffe
              </p>
              <h2 className='mt-4 text-3xl font-bold leading-tight'>
                Parliamone insieme, senza impegno
              </h2>
              <p className='mt-5 text-lg leading-relaxed text-black/60'>
                Ogni situazione è diversa. Lasciaci il tuo numero e ti
                ricontattiamo per illustrarti le soluzioni e i prezzi più adatti.
                Oppure chiamaci quando preferisci — siamo sempre disponibili.
              </p>

              <form onSubmit={handlePhoneSubmit} className='mt-8'>
                <label htmlFor='phone-quote' className='sr-only'>
                  Numero di telefono
                </label>
                <input
                  id='phone-quote'
                  type='tel'
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder='Il tuo numero di telefono'
                  className='w-full rounded-full border border-black/10 bg-grey/50 px-6 py-4 text-lg text-black focus:border-blue-600 focus:outline-none'
                  autoComplete='tel'
                />
                {phoneError && (
                  <p className='mt-2 text-sm text-red-600'>{phoneError}</p>
                )}
                <button
                  type='submit'
                  className='mt-5 w-full rounded-full bg-blue-600 py-4 text-lg font-semibold text-white hover:bg-blue-700'>
                  Mostrami le tariffe
                </button>
              </form>

              <div className='mt-8 space-y-2 text-sm text-black/50'>
                <p>✓ Prima visita gratuita</p>
                <p>✓ Nessun costo nascosto</p>
                <p>✓ Ti richiamiamo entro 24 ore lavorative</p>
              </div>

              <p className='mt-6 text-base text-black/60'>
                Preferisci chiamare?{' '}
                <a href='tel:+390121000000' className='font-semibold text-blue-600 hover:underline'>
                  +39 0121 000 000
                </a>
              </p>

              <button
                type='button'
                onClick={goBack}
                className='mt-6 text-sm font-medium text-black/45 hover:text-black/70'>
                ← Torna al percorso
              </button>
            </div>
          </div>
        )}

        {phase === 'pricing' && (
          <div>
            <div className='mx-auto max-w-2xl text-center mb-12'>
              <p className='inline-block rounded-full bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-600'>
                Grazie! Ecco le nostre modalità di soggiorno
              </p>
              <h2 className='mt-4 text-3xl font-bold'>
                Tariffe chiare e trasparenti
              </h2>
              <p className='mt-3 text-lg text-black/55'>
                Ti contatteremo presto al <strong>{phone}</strong>. Nel frattempo,
                ecco una panoramica delle nostre soluzioni.
              </p>
            </div>

            <div className='flex flex-wrap items-center justify-center gap-4 mb-12'>
              <p className='text-sm font-medium'>Tariffa mensile</p>
              <Switch
                checked={enabled}
                onChange={toggleEnabled}
                className='relative inline-flex h-6 w-11 items-center rounded-full bg-black'>
                <span className='sr-only'>Cambia periodo di fatturazione</span>
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                    enabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </Switch>
              <p className='text-sm font-medium'>Tariffa giornaliera</p>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
              {PlansData.map((plan) => (
                <div
                  key={plan.heading}
                  className='rounded-3xl border border-border bg-white p-8 text-center shadow-md'>
                  <h5 className='mb-3 font-bold text-xl'>{plan.heading}</h5>
                  <p className='text-5xl font-extrabold text-blue-600 mb-1'>
                    €{plan.price[selectedCategory]}
                  </p>
                  <p className='text-sm font-medium text-black/50 mb-6'>
                    {plan.user}
                  </p>
                  <Link href='#Contatti'>
                    <button
                      type='button'
                      className='mb-6 w-full rounded-full border-2 border-blue-600 py-3 text-sm font-bold text-blue-600 hover:bg-blue-600 hover:text-white transition-colors'>
                      Richiedi un preventivo personalizzato
                    </button>
                  </Link>
                  <ul className='space-y-2 text-left'>
                    {Object.values(plan.features).map((feature) => (
                      <li
                        key={feature}
                        className='flex items-start gap-2 text-sm text-black/65'>
                        <Icon
                          icon='mdi:check'
                          className='mt-0.5 shrink-0 text-blue-600'
                          width={16}
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <p className='mt-10 text-center text-sm text-black/45'>
              I prezzi indicati sono orientativi. La tariffa definitiva viene
              concordata insieme a voi in base alle esigenze specifiche.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

export default Manage
