import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../../assets/assets'

const Navbar = () => {
  return (
    <div className='flex justify-between px-6 md:px-10 lg;px-16 h-16 border-b border-gray-300/30 items-center '>
      <div>
        <Link to='/'>
        <img src={assets.logo} alt="logo" />
        </Link>
      </div>
    </div>
  )
}

export default Navbar
