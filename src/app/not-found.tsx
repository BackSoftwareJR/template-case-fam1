import HeroSub from '@/app/components/SharedComponent/HeroSub'
import NotFound from '@/app/components/NotFound'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Pagina non trovata | Wenando Casa Famiglia',
}

const ErrorPage = () => {
  return (
    <>
      <HeroSub title='Pagina non trovata' />
      <NotFound />
    </>
  )
}

export default ErrorPage
