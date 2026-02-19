import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { MenuIcon, SearchIcon, TicketPlus, XIcon } from 'lucide-react'
import { useClerk, UserButton,  useUser } from '@clerk/clerk-react'

const Navbar = () => {

    const [isOpen ,setIsOpen] = useState(false)
    const {user} = useUser()
    const {openSignIn} = useClerk()

    const navigate = useNavigate()
  return (
    <div  className='flex fixed top-0  items-center justify-between w-full px-6 md:px-16 lg:px-24 xl:px-44 py-5 z-50'>
      <Link to='/' >
      <img src={assets.logo} alt="logo" />
      </Link>

      <div className={`max-md:absolute max-md:top-0 max-md:left-0 max-md:font-medium max-md:text-lg z-50 flex flex-col md:flex-row items-center md:px-4 md:py-2 max-md:justify-center max-md:h-screen gap-8 md:rounded-full backdrop-blur bg-black/70 md:bg-white/15 md:border border-gray-300 overflow-hidden transition-[Width] duration-300 ${isOpen ? "max-md:w-full" : "max-md:w-0"} `}>
      <XIcon onClick={()=>{setIsOpen(!isOpen)}} className='absolute md:hidden top-6 right-6 cursor-pointer w-8 h-8 '/>
        <Link onClick={()=>{scrollTo(0,0); setIsOpen(false)}} to='/'>Home</Link>
        <Link onClick={()=>{scrollTo(0,0); setIsOpen(false)}} to='/movies'>Movies</Link>
        <Link onClick={()=>{scrollTo(0,0); setIsOpen(false)}} to='/favorite'>Favorites</Link>
        <Link onClick={()=>{scrollTo(0,0); setIsOpen(false)}} to='/'>Releases</Link>
       

      </div>
      
      <div className='flex items-center gap-8'>
        <SearchIcon className='max-md:hidden w-6 h-6 cursor-pointer'/>
        {!user ? (<button onClick={openSignIn} className='px-4 py-1 sm:px-7 sm:py-2 bg-primary hover:bg-primary-dull transition rounded-full font-medium cursor-pointer'>
            Login
      </button>) : ( 
        <UserButton>
        <UserButton.MenuItems>
            <UserButton.Action label="My Booking" labelIcon={<TicketPlus width={15} /> }onClick={()=>navigate("/my-bookings")}/>
        </UserButton.MenuItems>
        </UserButton>) }
        
       <MenuIcon onClick={()=>{setIsOpen(!isOpen)}} className='w-8 h-8 cursor-pointer md:hidden max-md:ml-4 '/> 

      </div>

      
    </div>
  )
}

export default Navbar
