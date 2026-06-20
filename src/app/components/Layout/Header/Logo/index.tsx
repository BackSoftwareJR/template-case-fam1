import Link from 'next/link'

const Logo: React.FC = () => {
  return (
    <Link href='/' className='block text-lg lg:text-xl font-bold text-darkmode leading-tight truncate max-w-[11rem] lg:max-w-none'>
      Wenando Casa Famiglia
    </Link>
  )
}

export default Logo
