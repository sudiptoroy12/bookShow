import React from 'react'
import { dummyShowsData } from '../assets/assets'
import MovieCard from '../components/MovieCard'
import BlurCircle from '../components/BlurCircle'

const FavMovies = () => {
  return dummyShowsData.length > 0 ? (
    <div className='px-6 md:px-16 lg:px-40 xl:px-44 py-20 overflow-hidden mb-20'>

      <BlurCircle top='150px' left='0px'/>
      <BlurCircle bottom='50px' right='50px'/>
      <h1 className='text-gray-300 text-lg font-medium py-5'>Now Showing</h1>
      <div className='flex flex-wrap gap-8 max-md:justify-center '>
        {dummyShowsData.map((show)=>(
          <MovieCard movie={show} key={show._id}/>
        ))}
      </div>
    </div>)
   : 
  (<div className='flex text-center h-screen justify-center items-center'> <h1 className='text-2xl font-semibold '>There are no movies to see</h1>
  </div> )

   
}

export default FavMovies
