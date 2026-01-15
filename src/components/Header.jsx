import React from 'react'
import NavPart2 from './NavPart2'

const Header = () => {
  return (
    <nav className='bg-emerald-950 flex py-5 px-10 items-center justify-between'>
    <h2 className='text-2xl'>Roy</h2>
    <NavPart2/>
   </nav>
  )
}

export default Header