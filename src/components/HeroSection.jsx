import React from 'react'
import { assets } from '../assets/assets'
import { ArrowRight, Calendar1Icon, ClockIcon } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const HeroSection = () => {
    const navigate = useNavigate()
  return (
    <div className=' flex flex-col items-start justify-center gap-4 bg-[url("/backgroundImage.png")] h-screen bg-cover  bg-center px-6 md:px-16 lg:px-24 xl:px-44  '>
        <img src={assets.marvelLogo} alt="marvelLogo" className='max-h-11 lg:h-11 m' />
        <h1 className='text-5xl md:text-6xl md:leading-18 font-semibold  '>Guardians <br /> of the Galaxy </h1>
        <div className='flex items-center gap-4 text-gray-300 '>
            <span>Action | Advemture | Sci-Fi</span>
            <div className='flex items-center gap-1'>
                <Calendar1Icon className='w-4 h-4'/> 2018
            </div>
            <div className='flex items-center gap-1'>
                <ClockIcon className='w-4 h-4'/> 2h 8m
            </div>
        </div>
        <p className='text-gray-300 max-w-md'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Minus nulla tenetur iusto ut aspernatur ex praesentium adipisci molestias quos officiis?</p>
        <button onClick={()=>{navigate('./movies') ; scrollTo(0,0)}} className='flex gap-1 items-center bg-primary hover:bg-primary-dull transition rounded-full font-medium cursor-pointer px-6 py-3 text-sm'>Explore Movies <ArrowRight className='w-5 h-5'/></button>
      
    </div>
  )
}

export default HeroSection
