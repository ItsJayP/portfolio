import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { styles } from '../styles'
import { navLinks } from '../constants'
import {  logo, menu, close } from '../assets'

const Navbar = () => {
  const [active, setActive] = useState('')
  const [toggle, setToggle] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`${styles.paddingX} w-full flex items-center py-5 fixed top-0 z-20 transition-all duration-300 ${
        scrolled ? 'bg-primary/90 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.3)]' : 'bg-primary'
      }`}
    >
      <div className='w-full flex justify-between items-center max-w-7xl mx-auto'>
        <Link
          to='/'
          className='flex items-center gap-2'
          onClick={() => {
            setActive("")
            window.scrollTo(0, 0)
          }}
        >
          <img
            src={logo}
            alt='logo'
            className='w-9 h-9 object-contain'
          />
          <p className='text-white text-[18px] font-bold cursor-pointer flex'>Jay &nbsp;<span className='sm:block hidden'>Patel</span></p>
        </Link>
        <ul className='list-none hidden sm:flex flex-row gap-10'>
          {
            navLinks.map((link) => (
              <li
                key={link.id}
                className={`relative ${
                  active === link.id
                  ? 'text-white'
                  : 'text-secondary'
                } hover:text-white text-[18px] font-medium cursor-pointer transition-colors duration-200 after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:bg-[#915eff] after:transition-all after:duration-300 ${
                  active === link.id ? 'after:w-full' : 'after:w-0'
                }`}
                onClick={() => setActive(link.title)}
              >
                <a href={`#${link.id}`}>{link.title}</a>
              </li>
          ))}
        </ul>
        <div className='sm:hidden flex flex-1 justify-end items-center'>
          <img
            src={toggle ? close : menu}
            alt="menu"
            className='w-[28px] h-[28px] object-contain cursor-pointer'
            onClick={() => setToggle(!toggle)}
          />
            <div className={`${!toggle ? 'hidden' : 'flex'} p-6 black-gradient absolute top-20 right-0 mx-4 my-2 min-w-[140px] z-10 rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.5)]`}>
              <ul className='list-none flex justify-end items-start flex-col gap-4'>
              {
                navLinks.map((link) => (
                  <li
                    key={link.id}
                    className={`${
                      active === link.id 
                      ? 'text-white' 
                      : 'text-secondary'
                    } font-poppins font-medium cursor-pointer text-[16px]`}
                    onClick={() => {
                      setToggle(!toggle)
                      setActive(link.title)
                    }}
                  >
                    <a href={`#${link.id}`}>{link.title}</a>
                  </li>
              ))}
              </ul>
            </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar