import React, { useEffect, useState } from 'react'
import { dummyShowsData } from '../../assets/assets'
import Loading from '../../components/Loading'
import Title from '../../components/admin/Title'
import { CheckIcon, DeleteIcon, StarIcon } from 'lucide-react'
import { kconverter } from '../../library/kconverter'


const AddShows = () => {
  const [nowplaying, setNowplaying] = useState([])
  const [selectedMovie, setSelectedMovie] = useState(null)
  const [showPrice, setShowPrice] = useState('')
  const [ dateTimeSelection, setDateTimeSelection] = useState({})
  const [dateTimeInput, setDateTimeInput] = useState("")
  const currency = import.meta.env.VITE_CURRENCY

  const fetcheNowPlayingmovies =()=>{
    setNowplaying((dummyShowsData))
  }

  const handleDateTimeAdd=()=>{
    if(!dateTimeInput) return
    const [date, time] = dateTimeInput.split("T")
    if(!date || !time) return

    setDateTimeSelection((prev)=>{
      const times = prev[date] || []
      if(!times.includes(time)){
        return {...prev, [date]: [...times, time]}
      }
      return prev
    })
    console.log('click');
    
  }

  const handleRemoveTime =(date, time)=>{
    setDateTimeSelection((prev)=>{
      const filterData = prev[date].filter((t)=> t!== time)

      if(!filterData.length === 0) {
        const {[date]: _, ...rest} = prev 
        return rest
      }
      return { ...prev,[date]: filterData}
  })
  }

  useEffect(()=>{
    fetcheNowPlayingmovies()
  },[])
  return nowplaying.length > 0 ? (
   <>
   <Title first="Add" second="Shows"/>
   <p className='mt-8 text-lg font-medium'>Now Playing Movies</p>
   <div className='flex flex-wrap gap-4 mt-4 w-max group'>
    {nowplaying.map((show,index)=>(
      <div onClick={()=>setSelectedMovie(show.id)} key={index} className={`relative max-w-40 cursor-pointer group-hover:not-hover:opacity-60 hover:-translate-y-1 transition duration-300`}>
        <div className='rounded-lg relative overflow-hidden'>
          <img src={show.poster_path} alt="poster" className='object-cover w-full ' />
          <div className='absolute justify-between text-sm bottom-0 left-0 p-2  flex items-center  w-full '>
            <p className='flex items-center gap-1 text-gray-300'>
              <StarIcon className='w-4 h-4 text-primary fill-primary'/>
              {show.vote_average.toFixed(1)}
            </p>
            <p>
              {kconverter(show.vote_count)} Votes
            </p>
          </div>
        </div>
        {selectedMovie === show.id && <p className='absolute top-1 right-1 rounded  bg-green-600'>
          <CheckIcon className='w-5 h-5 text-white'/>
        </p> }
        <p className='font-medium truncate'>{show.title}</p>
        <p className='text-gray-300 text-sm'>{show.release_date}</p>
       

      </div>
    ))}

    {/*Show price input*/}
   

   </div> 
   <div className='mt-10'>
      <label className='font-medium text-sm mb-3 block'>Show Price</label>
      <div className=' border inline-flex  items-center gap-2 border-gray-700 px-2 py-2 rounded-md '>
        <p className='text-gray-300 text-sm'>{currency}</p>
        <input type="number" value={showPrice} onChange={(e)=>setShowPrice(e.target.value)} placeholder='enter show price' className='outline-none'/>
      </div>
    </div>
   <div className='mt-6'>
      <label className='font-medium text-sm mb-3 block'>Select Date and Time</label>
      <div className=' border inline-flex  items-center gap-2 border-gray-700 px-2 py-2 rounded-md '>
        <input type="datetime-local" value={dateTimeInput} onChange={(e)=>setDateTimeInput(e.target.value)}  className='outline-none rounded-2xl'/>
        <button onClick={handleDateTimeAdd} className='px-3 py-2 text-sm rounded-lg bg-primary/80 text-white hover:bg-primary-dull cursor-pointer'>Add Time</button>
      </div>
    </div>

    {/* display selected date and time */}
    {
      Object.keys(dateTimeSelection).length > 0  && (
        <div className='mt-6'>
          <h2 className='mb-3'>Selected date-time</h2>
          <ul className='space-y-3'>
            {Object.entries(dateTimeSelection).map(([date, times])=>(
              <li key={date}>
                <div className='font-medium'>{date}</div>
                <div className='flex flex-wrap gap-2.5 mt-1 text-sm '>
                  {times.map((time)=>(
                    <div key={time} className='border border-primary px-2 py-2 flex items-center rounded'>
                      <span>{time}</span>
                      <DeleteIcon onClick={()=>handleRemoveTime(date,time)} className='text-red-700 hover:text-red-300 cursor-pointer'/>
                       
                    </div>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )
    }
    <button className='px-3 py-2 text-sm rounded-lg bg-primary/80 text-white hover:bg-primary-dull cursor-pointer mt-6'>ADD SHOW</button>
   </>
  ) : <Loading/>
}

export default AddShows
