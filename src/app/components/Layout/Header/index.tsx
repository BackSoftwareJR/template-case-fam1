'use client'
import { Key, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { HeaderItem } from '@/app/types/menu'
import Logo from './Logo'
import HeaderLink from './Navigation/HeaderLink'
import MobileHeaderLink from './Navigation/MobileHeaderLink'
import Signin from '@/app/components/Auth/SignIn'
import SignUp from '@/app/components/Auth/SignUp'
import { Icon } from '@iconify/react/dist/iconify.js'

const Header: React.FC = () => {
  const [navbarOpen,   setNavbarOpen]   = useState(false)
  const [sticky,       setSticky]       = useState(false)
  const [menuOpen,     setMenuOpen]     = useState(false)   // pill compact dropdown
  const [isSignInOpen, setIsSignInOpen] = useState(false)
  const [isSignUpOpen, setIsSignUpOpen] = useState(false)

  const signInRef    = useRef<HTMLDivElement>(null)
  const signUpRef    = useRef<HTMLDivElement>(null)
  const mobileMenuRef = useRef<HTMLDivElement>(null)
  const menuTriggerRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY >= 72)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (signInRef.current && !signInRef.current.contains(e.target as Node)) setIsSignInOpen(false)
      if (signUpRef.current && !signUpRef.current.contains(e.target as Node)) setIsSignUpOpen(false)
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target as Node) && navbarOpen) setNavbarOpen(false)
      if (menuTriggerRef.current && !menuTriggerRef.current.contains(e.target as Node)) setMenuOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [navbarOpen, isSignInOpen, isSignUpOpen])

  useEffect(() => {
    document.body.style.overflow = isSignInOpen || isSignUpOpen || navbarOpen ? 'hidden' : ''
  }, [isSignInOpen, isSignUpOpen, navbarOpen])

  const [headerData, setHeaderData] = useState<HeaderItem[]>([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/data')
        if (!res.ok) throw new Error('Failed to fetch')
        const data = await res.json()
        setHeaderData(data.headerData)
      } catch (error) {
        console.error('Error fetching header:', error)
      }
    }
    fetchData()
  }, [])

  return (
    <>
      <header className='fixed top-0 left-0 right-0 z-40 pointer-events-none flex justify-center'>

        {/* ── Pill / full-bar container ── */}
        <div
          className='pointer-events-auto w-full transition-[margin,max-width,border-radius,background-color,box-shadow,padding,border-color,border] duration-[380ms] ease-[cubic-bezier(0.34,1.4,0.64,1)]'
          style={sticky ? {
            marginTop: '12px',
            maxWidth: '780px',
            borderRadius: '9999px',
            /* fully opaque so no hero image bleeds through */
            backgroundColor: 'rgba(255,255,255,0.97)',
            backdropFilter: 'blur(20px) saturate(160%)',
            WebkitBackdropFilter: 'blur(20px) saturate(160%)',
            boxShadow: '0 2px 20px rgba(0,0,0,0.10), 0 1px 0 rgba(255,255,255,1) inset',
            border: '1px solid rgba(200,200,200,0.5)',
            padding: '5px 5px',
            marginLeft: '16px',
            marginRight: '16px',
          } : {
            marginTop: '0px',
            maxWidth: '100%',
            borderRadius: '0px',
            backgroundColor: 'rgba(255,255,255,0.0)',
            backdropFilter: 'none',
            WebkitBackdropFilter: 'none',
            boxShadow: 'none',
            border: 'none',
            borderBottom: '1px solid rgba(0,0,0,0.08)',
            padding: '0px 16px',
          }}>

          <div className={`flex items-center justify-between gap-4 mx-auto transition-all duration-500 ${sticky ? 'max-w-none px-2' : 'max-w-7xl px-0'}`}>

            {/* Logo */}
            <div className={`shrink-0 transition-all duration-500 ${sticky ? 'py-1.5 pr-3' : 'py-3 lg:py-4 pr-6 lg:pr-10 lg:border-r border-black/10'}`}>
              <Logo />
            </div>

            {/* ── FULL NAV (not sticky) ── */}
            {!sticky && (
              <nav className='hidden lg:flex grow items-center gap-4 xl:gap-6 justify-center min-w-0'>
                {headerData.map((item, index) => (
                  <HeaderLink key={index} item={item} />
                ))}
              </nav>
            )}

            {/* ── COMPACT NAV (sticky pill) ── */}
            {sticky && (
              <div
                ref={menuTriggerRef}
                className='hidden lg:flex relative grow justify-center'
                onMouseEnter={() => setMenuOpen(true)}
                onMouseLeave={() => setMenuOpen(false)}>

                {/* Trigger pill */}
                <button
                  className='flex items-center gap-1.5 text-sm font-medium text-black/70 hover:text-black transition-colors px-3 py-1.5 rounded-full hover:bg-black/5'
                  onClick={() => setMenuOpen(v => !v)}>
                  <span>Naviga</span>
                  <svg
                    className={`w-4 h-4 transition-transform duration-300 ${menuOpen ? 'rotate-180' : ''}`}
                    fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2}>
                    <path strokeLinecap='round' strokeLinejoin='round' d='m19 9-7 7-7-7' />
                  </svg>
                </button>

                {/* Dropdown panel */}
                <div
                  className='absolute top-[calc(100%+12px)] left-1/2 -translate-x-1/2 w-56 transition-all duration-300 origin-top'
                  style={{
                    opacity: menuOpen ? 1 : 0,
                    transform: menuOpen ? 'translateX(-50%) scaleY(1)' : 'translateX(-50%) scaleY(0.92)',
                    pointerEvents: menuOpen ? 'auto' : 'none',
                  }}>
                  <div
                    className='rounded-2xl overflow-hidden py-2'
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.85)',
                      backdropFilter: 'blur(24px) saturate(180%)',
                      WebkitBackdropFilter: 'blur(24px) saturate(180%)',
                      boxShadow: '0 8px 32px rgba(0,0,0,0.12), 0 1px 0 rgba(255,255,255,0.9) inset',
                      border: '1px solid rgba(255,255,255,0.6)',
                    }}>
                    {headerData.map((item, i) => (
                      <Link
                        key={i}
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className={`flex items-center justify-between px-4 py-2.5 text-sm transition-colors hover:bg-blue-50 hover:text-blue-600 ${
                          pathname === item.href ? 'text-blue-600 font-medium' : 'text-black/75'
                        }`}>
                        {item.label}
                        {pathname === item.href && (
                          <span className='w-1.5 h-1.5 rounded-full bg-blue-600' />
                        )}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* CTA buttons */}
            <div className={`flex shrink-0 items-center gap-2 transition-all duration-500 ${sticky ? 'py-1.5 pl-3' : 'py-3 lg:py-4 pl-6 lg:pl-10 lg:border-l border-black/10'}`}>
              <button
                className='hidden lg:block whitespace-nowrap border border-blue-600/30 text-blue-600 hover:bg-blue-50 text-sm font-medium px-4 py-2 rounded-full transition-colors'
                onClick={() => setIsSignInOpen(true)}>
                Area Famiglie
              </button>
              <Link
                href='#Contatti'
                className='hidden lg:block whitespace-nowrap bg-blue-600 text-white hover:bg-blue-700 text-sm font-medium px-4 py-2 rounded-full transition-colors'>
                Contattaci
              </Link>

              {/* Mobile hamburger */}
              <button
                onClick={() => setNavbarOpen(!navbarOpen)}
                className='block lg:hidden p-2 rounded-lg'
                aria-label='Toggle mobile menu'>
                <span className='block w-6 h-0.5 bg-blue-600'></span>
                <span className='block w-6 h-0.5 bg-blue-600 mt-1.5'></span>
                <span className='block w-6 h-0.5 bg-blue-600 mt-1.5'></span>
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* ── Modals ── */}
      {isSignInOpen && (
        <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50'>
          <div ref={signInRef} className='relative mx-auto w-full max-w-md bg-white overflow-hidden rounded-2xl px-8 pt-14 pb-8 text-center backdrop-blur-md'>
            <button onClick={() => setIsSignInOpen(false)} className='absolute top-0 right-0 mr-8 mt-8' aria-label='Chiudi'>
              <Icon icon='tabler:currency-xrp' className='text-black hover:text-primary text-24 inline-block me-2 cursor-pointer' />
            </button>
            <Signin />
          </div>
        </div>
      )}

      {isSignUpOpen && (
        <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50'>
          <div ref={signUpRef} className='relative mx-auto w-full max-w-md bg-white overflow-hidden rounded-2xl px-8 pt-14 pb-8 text-center backdrop-blur-md'>
            <button onClick={() => setIsSignUpOpen(false)} className='absolute top-0 right-0 mr-8 mt-8' aria-label='Chiudi'>
              <Icon icon='tabler:currency-xrp' className='text-black hover:text-primary text-24 inline-block me-2 cursor-pointer' />
            </button>
            <SignUp />
          </div>
        </div>
      )}

      {/* ── Mobile menu ── */}
      {navbarOpen && <div className='fixed inset-0 bg-black/50 z-40' />}
      <div
        ref={mobileMenuRef}
        className={`lg:hidden fixed top-0 right-0 h-full w-full bg-darkmode shadow-lg transform transition-transform duration-300 max-w-xs z-50 ${navbarOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className='flex items-center justify-between p-4'>
          <h2 className='text-lg font-bold text-white'><Logo /></h2>
          <button
            onClick={() => setNavbarOpen(false)}
            className="bg-[url('/images/closed.svg')] bg-no-repeat bg-contain w-5 h-5 absolute top-0 right-0 mr-8 mt-8 dark:invert"
            aria-label='Chiudi menu' />
        </div>
        <nav className='flex flex-col items-start p-4'>
          {headerData.map((item: HeaderItem, index: Key | null | undefined) => (
            <MobileHeaderLink key={index} item={item} />
          ))}
          <div className='mt-4 flex flex-col space-y-4 w-full'>
            <Link href='/signin' className='text-center border border-blue-600/30 text-blue-600 hover:bg-blue-50 px-4 py-2 text-sm font-medium rounded-full transition-colors' onClick={() => setNavbarOpen(false)}>
              Area Famiglie
            </Link>
            <Link href='#Contatti' className='text-center bg-blue-600 text-white hover:bg-blue-700 px-4 py-2 text-sm font-medium rounded-full transition-colors' onClick={() => setNavbarOpen(false)}>
              Contattaci
            </Link>
          </div>
        </nav>
      </div>
    </>
  )
}

export default Header
