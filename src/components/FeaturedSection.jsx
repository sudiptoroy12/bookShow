import { ArrowRight } from 'lucide-react'
import React from 'react'
import BlurCircle from './BlurCircle'
import { useNavigate } from 'react-router-dom'
import { dummyShowsData } from '../assets/assets'
import MovieCard from './MovieCard'

const FeaturedSection = () => {
    const navigate = useNavigate()
  return (
    <div className='flex flex-col  px-6 md:px-16 lg:px-24 xl:px-44 overflow-hidden ' >
      <div className='flex relative items-center justify-between pt-20 pb-10'>
        <BlurCircle top='0' right='-80px'/>
        <p className='text-gray-300 font-medium text-lg'>Now Showing</p>
        <button onClick={()=>{navigate("./movies") ; scrollTo(0,0)}} className='flex group items-center gap-1 text-sm text-gray-300 cursor-pointer'>View All <ArrowRight className='w-5 h-5 group-hover:translate-x-0.5 transition '/></button>

      </div>
      
      <div className='flex flex-wrap gap-8 max-md:justify-center '>
{dummyShowsData.slice(0,6).map((show)=>(<MovieCard key={show._id} movie={show}/>))}
      </div>
      <div className='flex justify-center mt-20' >
        <button onClick={()=>{navigate("./movies") ; scrollTo(0,0)}} className='px-10 py-3 text-sm bg-primary hover:bg-primary-dull transition rounded-md font-medium cursor-pointer'>Show more</button>

      </div>
    </div>
  )
}

export default FeaturedSection
