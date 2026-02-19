import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { dummyDateTimeData, dummyShowsData } from '../assets/assets'
import BlurCircle from '../components/BlurCircle'
import { Heart, PlayCircleIcon, StarIcon } from 'lucide-react'
import timeformat from '../library/timeformat'
import DateSelect from '../components/DateSelect'
import MovieCard from '../components/MovieCard'
import Loading from '../components/Loading'

const Details = () => {
  const {id} = useParams()
  const [show, setShow] = useState(null)
  const navigate = useNavigate()

  const getShow =async()=>{
    const show = dummyShowsData.find(movie=>movie._id===id)
    if(show){
       setShow({movie:show,
      dateTime: dummyDateTimeData
    })
    }
   
  }

  useEffect(()=>{
    getShow()

  },[id])
  return show ? (
    <div className='px-6 md:px-16 lg:px-40 pt-30 md:pt-50 mb-40'>
      <div className='flex flex-col md:flex-row gap-8 max-w-6xl mx-auto'>
        <img src={show.movie.poster_path} alt="image" className='rounded-xl h-104 max-w-70 object-cover' />
        <div className='
        relative flex flex-col gap-3'>
          <BlurCircle top='-100px' left='-100px'/>
          <p className='text-primary'>ENGLISH</p>
          <h1 className='text-4xl font-semibold '>{show.movie.title}</h1>
          <div className='flex items-center gap-2 text-gray-300'>
            <StarIcon className='fill-primary text-primary w-5 h-5'/> User Rating
          </div>

          <p className='text-gray-300 mt-2 text-sm leading-tight max-w-xl'>{show.movie.overview}</p>

          <p className='text-sm '>
            {timeformat(show.movie.runtime)} | {show.movie.genres.map(genre=>genre.name).join(', ')} | {show.movie.release_date.split('-')[0]}
          </p>

          <div className='flex items-center flex-wrap gap-4 mt-4'>
          
            <button className='flex items-center gap-2 px-7 py-2 text-sm bg-gray-800 hover:bg-gray-900 transition rounded-md font-medium cursor-pointer active:scale-95 duration-300'>  <PlayCircleIcon className='w-5 h-5'/>Watch Trailer</button>
            <a href="#dateSelect" className='px-7 py-2 rounded-md font-medium cursor-pointer active:scale-95 bg-primary hover:bg-primary-dull transition duration-300'>Buy Ticket</a>
            <button className='bg-gray-800 p-2.5 rounded-full transition cursor-pointer active:scale-95'>
              <Heart className='w-5 h-5'/>
            </button>

          </div>
        </div>
      </div>

      <div className='py-20'>
        <p className='text-lg font-medium '> Your Favourite Cast</p>
        <div className='pt-6 overflow-x-auto no-scrollbar pb-4 '>
          <div className='flex gap-8 items-center w-max'>
            {show.movie.casts.slice(0,10).map((cast,index)=>(
              <div key={index} className='flex flex-col items-center text-center'>
                <img src={cast.profile_path} alt="image" className='rounded-full object-cover h-20 aspect-square  '/>
                <p className='text-xs font-medium mt-2'>{cast.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <DateSelect dateTime={show.dateTime} id={id}/>

      <p className='text-lg font-medium mt-22 mb-10'>You May Also Like</p>
      <div className='flex flex-wrap gap-8 max-sm:justify-center'>
        {dummyShowsData.slice(0,4).map((show,index)=>(<MovieCard key={index} movie={show}/>))}
      </div>
      <div className='flex justify-center mt-12'>
        <button onClick={()=>{navigate('/movies') ; scrollTo(0,0)}} className='px-4 py-2 bg-primary hover:bg-primary-dull transition duration-300 cursor-pointer rounded-2xl'>Show More</button>
      </div>
    </div>
  
  ) : (
   <Loading/>
  )
}

export default Details
