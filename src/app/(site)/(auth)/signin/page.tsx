import Signin from '@/app/components/Auth/SignIn'
import Breadcrumb from '@/app/components/Common/Breadcrumb'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Area Famiglie | Wenando Casa Famiglia',
}

const SigninPage = () => {
  return (
    <>
      <Breadcrumb pageName='Area Famiglie' pageDescription='Accedi all&apos;area riservata per famiglie e referenti.' />

      <Signin />
    </>
  )
}

export default SigninPage
