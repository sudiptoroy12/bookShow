import { StarIcon } from 'lucide-react'
import React from 'react'
import { useNavigate } from 'react-router-dom'
import timeformat from '../library/timeformat'

const MovieCard = ({movie}) => {
    const navigate = useNavigate()
  return (
    <div className='flex flex-col justify-between p-3 bg-gray-800 rounded-2xl hover:translate-y-1 transition duration-200 w-66'>
      <img onClick={()=>{navigate(`/movies/${movie._id}`) ; scrollTo(0,0)} } src={movie.backdrop_path} alt="" className='w-full object-cover rounded-lg cursor-pointer h-52' />
      <p className='text -lg font-bold mt-3'>
        {movie.title}
      </p>
      <p className='mt-1 text-sm text-gray-300'>{new Date(movie.release_date).getFullYear()} - {movie.genres.slice(0,2).map(genre => genre.name).join(" | ")} - {timeformat(movie.runtime)}</p>

      <div className='flex justify-between items-center mt-4 pb-3 '>
        <button onClick={()=>{navigate(`/movies/${movie._id}`) ; scrollTo(0,0)} }className='px-4 py-2 text-sm bg-primary hover:bg-primary-dull transition rounded-full font-medium cursor-pointer'>Buy Tickets</button>
    <p className='flex items-center gap-1 text-sm text-gray-300 '> <StarIcon className='w-4 h-4 fill-primary text-primary'/>{movie.vote_average.toFixed(1)}</p>
      </div>
    </div>
  )
}

export default MovieCard
