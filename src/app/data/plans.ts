export type PlanPeriod = 'monthly' | 'daily'

export type Plan = {
  heading: string
  price: Record<PlanPeriod, number>
  user: string
  features: Record<string, string>
}

export const PlansData: Plan[] = [
  {
    heading: 'Camera Singola',
    price: { monthly: 2800, daily: 95 },
    user: 'al mese, tutto incluso',
    features: {
      profiles: 'Camera privata luminosa',
      posts: 'Assistenza H24 discreta',
      templates: 'Pasti casalinghi personalizzati',
      view: 'Attività ricreative quotidiane',
      support: 'Visite familiari senza vincoli',
    },
  },
  {
    heading: 'Camera Doppia',
    price: { monthly: 2400, daily: 82 },
    user: 'al mese, per persona',
    features: {
      profiles: 'Stanza condivisa accogliente',
      posts: 'Assistenza H24 discreta',
      templates: 'Pasti casalinghi personalizzati',
      view: 'Attività ricreative quotidiane',
      support: 'Monitoraggio sanitario costante',
    },
  },
  {
    heading: 'Soggiorno Breve',
    price: { monthly: 110, daily: 110 },
    user: 'al giorno, minimo 7 giorni',
    features: {
      profiles: 'Soluzione flessibile temporanea',
      posts: 'Assistenza H24 discreta',
      templates: 'Pasti e cure incluse',
      view: 'Ideale per convalescenza',
      support: 'Possibilità di prolungamento',
    },
  },
]

const journeySteps = [
  {
    kicker: 'Il primo passo',
    title: 'Ogni famiglia merita la soluzione giusta',
    body: 'Scegliere una Casa Famiglia non è solo una questione di prezzo. È capire insieme bisogni, ritmi e aspettative per trovare l\'ambiente davvero ideale per il vostro caro.',
    bullets: [
      'Valutiamo insieme il livello di autonomia',
      'Confrontiamo le diverse modalità di soggiorno',
      'Vi accompagniamo senza fretta e senza pressioni',
    ],
  },
  {
    kicker: 'Cos\'è',
    title: 'Una Casa Famiglia per senior autosufficienti',
    body: 'Non è una clinica né un hotel: è una vera casa condivisa, dove ogni ospite mantiene la propria indipendenza con l\'assistenza discreta sempre a disposizione.',
    bullets: [
      'Camere private luminose e personalizzabili',
      'Assistenza H24 presente ma mai invadente',
      'Pasti casalinghi e vita di comunità',
    ],
  },
  {
    kicker: 'Come funziona',
    title: 'Un percorso semplice e umano',
    body: 'Dalla prima telefonata all\'inserimento, ogni fase è pensata per dare serenità a chi entra e a chi resta a casa.',
    bullets: [
      'Prima visita gratuita e senza impegno',
      'Periodo di ambientamento dedicato',
      'Visite familiari sempre benvenute',
    ],
  },
  {
    kicker: 'Cosa valutare',
    title: 'Non esiste una scelta giusta per tutti',
    body: 'Camera singola o condivisa, soggiorno breve o lungo periodo: la soluzione migliore nasce dal dialogo con voi, non da un listino generico.',
    bullets: [
      'Preferenze abitative e sociali',
      'Esigenze alimentari e di salute',
      'Tempistiche e aspettative della famiglia',
    ],
  },
] as const

export { journeySteps }
