import { allPhotos, structureImages } from './structure-images'

export type ShowcaseCategory = 'team' | 'attivita' | 'spazi'

export type ShowcaseItem = {
  category: ShowcaseCategory
  title: string
  subtitle: string
  imgSrc: string
  narrative: string
}

const categoryLabels: Record<ShowcaseCategory, string> = {
  team: 'Il nostro team',
  attivita: 'Le attività',
  spazi: 'Gli spazi della casa',
}

export const getCategoryLabel = (category: ShowcaseCategory) =>
  categoryLabels[category]

export const showcaseItems: ShowcaseItem[] = [
  {
    category: 'team',
    title: 'Elena Bianchi',
    subtitle: 'Coordinatrice',
    imgSrc: '/images/wework/avatar.svg',
    narrative:
      'Il nostro team al vostro fianco, ogni giorno — con cura, ascolto e professionalità.',
  },
  {
    category: 'team',
    title: 'Laura Martini',
    subtitle: 'Infermiera',
    imgSrc: '/images/wework/avatar3.svg',
    narrative:
      'Assistenza discreta H24: sempre presenti, mai invadenti, per ogni necessità.',
  },
  {
    category: 'team',
    title: 'Giulia Romano',
    subtitle: 'OSS',
    imgSrc: '/images/wework/avatar4.svg',
    narrative:
      'Persone qualificate che accompagnano gli ospiti con rispetto e calore umano.',
  },
  {
    category: 'team',
    title: 'Marco Ferretti',
    subtitle: 'Fisioterapista',
    imgSrc: '/images/wework/avatar.svg',
    narrative:
      'Percorsi di riabilitazione dolce per mantenere autonomia e benessere fisico.',
  },
  {
    category: 'attivita',
    title: 'Laboratori manuali',
    subtitle: 'Stimolazione cognitiva',
    imgSrc: allPhotos[3],
    narrative:
      'Attività ricreative quotidiane: laboratori, giochi e momenti di socializzazione.',
  },
  {
    category: 'attivita',
    title: 'Ginnastica dolce',
    subtitle: 'Benessere motorio',
    imgSrc: allPhotos[4],
    narrative:
      'Movimento leggero e ginnastica in gruppo, al proprio ritmo e con piacere.',
  },
  {
    category: 'attivita',
    title: 'Convivialità',
    subtitle: 'Vita di comunità',
    imgSrc: allPhotos[6],
    narrative:
      'Pranzi insieme, chiacchiere e risate: una comunità viva, come in famiglia.',
  },
  {
    category: 'spazi',
    title: 'Camera Singola',
    subtitle: 'Privacy e comfort',
    imgSrc: structureImages.spaces[0].imgSrc,
    narrative:
      'Camere luminose e personalizzabili, dove portare i propri ricordi e sentirsi a casa.',
  },
  {
    category: 'spazi',
    title: 'Sala da Pranzo',
    subtitle: 'Spazi comuni',
    imgSrc: structureImages.spaces[1].imgSrc,
    narrative:
      'Aree accoglienti dove condividere i pasti e trascorrere momenti insieme.',
  },
  {
    category: 'spazi',
    title: 'Giardino Privato',
    subtitle: 'Nel verde',
    imgSrc: structureImages.spaces[2].imgSrc,
    narrative:
      'Giardini e spazi verdi per passeggiare, respirare aria buona e rilassarsi.',
  },
  {
    category: 'spazi',
    title: 'Area Relax',
    subtitle: 'Serenità',
    imgSrc: structureImages.spaces[3].imgSrc,
    narrative:
      'Angoli tranquilli pensati per il riposo, la lettura e la quiete quotidiana.',
  },
]
