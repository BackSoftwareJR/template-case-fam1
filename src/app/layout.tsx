import { Manrope } from 'next/font/google'
import './globals.css'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import Header from '@/app/components/Layout/Header'
import Footer from '@/app/components/Layout/Footer'
import ScrollToTop from '@/app/components/ScrollToTop'
import Aoscompo from '@/utils/aos'
import { Metadata } from 'next'

const font = Manrope({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'Wenando Casa Famiglia',
    template: '%s | Wenando Casa Famiglia',
  },
  description:
    'Casa Famiglia nel verde: assistenza H24 discreta, camere luminose, cucina casalinga e attività ricreative per anziani autosufficienti.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='it' suppressHydrationWarning>
      <body className={`${font.className}`}>
        <Aoscompo>
          <Header />
          {children}
          <Footer />
        </Aoscompo>
        <ScrollToTop />
      </body>
    </html>
  )
}
