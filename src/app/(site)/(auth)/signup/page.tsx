import SignUp from '@/app/components/Auth/SignUp'
import Breadcrumb from '@/app/components/Common/Breadcrumb'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Registrazione | Wenando Casa Famiglia',
}

const SignupPage = () => {
  return (
    <>
      <Breadcrumb pageName='Registrazione' pageDescription='Crea un account per accedere all&apos;area famiglie Wenando.' />

      <SignUp />
    </>
  )
}

export default SignupPage
