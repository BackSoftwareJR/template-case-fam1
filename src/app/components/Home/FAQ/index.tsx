'use client'
import React from 'react'
import { Icon } from '@iconify/react'
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from '@headlessui/react'

const faqItems = [
  {
    question: 'Come posso prenotare una visita?',
    answer:
      'Può contattarci telefonicamente, via email o compilando il modulo in fondo alla pagina. Organizzeremo una visita gratuita e senza impegno, in un orario comodo per lei e per la sua famiglia.',
  },
  {
    question: 'Chi può soggiornare nella Casa Famiglia?',
    answer:
      'Accogliamo persone autosufficienti o parzialmente autosufficienti che desiderano vivere in un ambiente familiare con assistenza discreta H24. Valutiamo ogni caso insieme alla famiglia e al medico curante.',
  },
  {
    question: 'Cosa è incluso nel costo del soggiorno?',
    answer:
      'Il costo comprende alloggio in camera privata o condivisa, pasti casalinghi personalizzati, assistenza H24, attività ricreative, monitoraggio sanitario di base e pulizia degli ambienti. Forniamo sempre un preventivo dettagliato e trasparente.',
  },
  {
    question: 'Come funzionano i pagamenti?',
    answer:
      'Il pagamento avviene mensilmente, con possibilità di rateizzazione concordata. Per soggiorni brevi è prevista una tariffa giornaliera. Non ci sono costi nascosti: tutto viene comunicato chiaramente prima del check-in.',
  },
  {
    question: 'Come avviene il check-in?',
    answer:
      'Il check-in è un momento tranquillo e graduale. Aiutiamo l\'ospite a sistemare i suoi effetti personali nella camera, presentiamo il team e definiamo insieme le abitudini quotidiane, le preferenze alimentari e le esigenze di cura.',
  },
  {
    question: 'Posso visitare il mio caro liberamente?',
    answer:
      'Assolutamente sì. Le visite sono sempre benvenute, senza orari rigidi. Crediamo che il legame con la famiglia sia fondamentale per il benessere dei nostri ospiti.',
  },
  {
    question: 'Come viene gestita l\'assistenza medica?',
    answer:
      'Il nostro personale qualificato monitora costantemente i parametri vitali e collabora con il medico curante e con i servizi territoriali. In caso di variazioni dello stato di salute, informiamo tempestivamente la famiglia.',
  },
  {
    question: 'Cosa succede se le condizioni di salute cambiano?',
    answer:
      'Valutiamo insieme alla famiglia e ai professionisti sanitari le opzioni più adatte. Se necessario, attiviamo percorsi di riabilitazione o supporto aggiuntivo, sempre con trasparenza e rispetto per la persona.',
  },
]

const FAQ = () => {
  return (
    <section
      id='FAQ'
      className='relative py-1 bg-cover bg-center overflow-hidde dark:bg-darkmode'>
      <div className='container mx-auto max-w-7xl px-4'>
        <div className='relative rounded-2xl py-24 bg-faq-bg bg-no-repeat bg-cover bg-primary'>
          <p className='text-lg font-normal text-white text-center mb-6'>FAQ</p>
          <h2 className='text-white text-center max-w-3xl mx-auto'>
            Domande frequenti.
          </h2>
          <div className='w-full px-4 pt-16'>
            {faqItems.map((item, index) => (
              <div
                key={index}
                className={`mx-auto w-full max-w-5xl rounded-2xl p-8 bg-white ${
                  index < faqItems.length - 1 ? 'mb-5' : ''
                }`}>
                <Disclosure>
                  {({ open }) => (
                    <div>
                      <DisclosureButton className='flex w-full justify-between items-center text-left text-2xl font-medium focus:outline-hidden hover:cursor-pointer'>
                        <span className='text-black'>{item.question}</span>
                        <div
                          className={`h-5 w-5 transform transition-transform duration-300 ${
                            open ? 'rotate-180' : ''
                          }`}>
                          <Icon
                            icon='lucide:chevron-up'
                            width='20'
                            height='20'
                          />
                        </div>
                      </DisclosureButton>
                      <DisclosurePanel className='text-base text-black/50 font-normal text-left pt-4 mt-6 border-t border-border'>
                        <div className='lg:max-w-70%'>{item.answer}</div>
                      </DisclosurePanel>
                    </div>
                  )}
                </Disclosure>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQ
