import { NextResponse } from 'next/server'

import { HeaderItem } from '@/app/types/menu'
import { Aboutdata } from '@/app/data/about'
import { WorkData } from '@/app/data/work'
import { FeaturedData } from '@/app/data/featured'
import { TestimonialsData } from '@/app/data/testimonials'
import { ArticlesData } from '@/app/data/articles'
import { footerlinks } from '@/app/types/footerlinks'

// header nav-links data
const headerData: HeaderItem[] = [
  { label: 'Home', href: '/' },
  { label: 'La Nostra Casa', href: '#About' },
  { label: 'Servizi', href: '#services-section' },
  { label: 'Spazi', href: '#Spazi' },
  { label: 'Chi Siamo', href: '#Team' },
  { label: 'Contatti', href: '#Contatti' },
]

import { PlansData } from '@/app/data/plans'
const FooterLinksData: footerlinks[] = [
  {
    section: 'Menu',
    links: [
      { label: 'Home', href: '/' },
      { label: 'La Nostra Casa', href: '#About' },
      { label: 'Servizi', href: '#services-section' },
      { label: 'Spazi', href: '#Spazi' },
      { label: 'Chi Siamo', href: '#Team' },
      { label: 'Contatti', href: '#Contatti' },
    ],
  },
  {
    section: 'Servizi',
    links: [
      { label: 'Assistenza H24', href: '#About' },
      { label: 'Cucina personalizzata', href: '#About' },
      { label: 'Supporto medico', href: '#About' },
    ],
  },
  {
    section: 'Contatti',
    links: [
      { label: 'Tel: +39 0121 000 000', href: 'tel:+390121000000' },
      { label: 'info@wenando.it', href: 'mailto:info@wenando.it' },
      { label: 'Via del Verde 12, Pinerolo (TO)', href: '#Contatti' },
    ],
  },
  {
    section: 'Informazioni',
    links: [
      { label: 'Domande frequenti', href: '#FAQ' },
      { label: 'Area Famiglie', href: '/signin' },
      { label: 'Privacy Policy', href: '/' },
    ],
  },
]

export const GET = () => {
  return NextResponse.json({
    headerData,
    Aboutdata,
    WorkData,
    FeaturedData,
    PlansData,
    TestimonialsData,
    ArticlesData,
    FooterLinksData,
  })
}
