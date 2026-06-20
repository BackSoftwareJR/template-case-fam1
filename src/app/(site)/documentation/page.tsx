import { Documentation } from '@/app/components/Documentation/Documentation'
import { Metadata } from 'next'
export const metadata: Metadata = {
  title: 'Documentazione | Wenando Casa Famiglia',
}

export default function Page() {
  return (
    <>
      <Documentation />
    </>
  )
}
