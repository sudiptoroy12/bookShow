import React, { useEffect, useState } from 'react'
import { dummyBookingData } from '../assets/assets'
import Loading from '../components/Loading'
import BlurCircle from '../components/BlurCircle'
import { datefotmat } from '../library/dateformat'

const Mybookings = () => {

  const [booking, setBooking] = useState([])
  const [loading, setLoading] = useState(true)

  const [ispaid, setIspaid] = useState(false)

  const currency = import.meta.env.VITE_CURRENCY

  const getBookingData=()=>{
    setBooking(dummyBookingData)
    setLoading(false)
  }

  useEffect(()=>{
    getBookingData()
  },[])
    return !loading ? (
    <div className='relative px-6 md:px-16 lg-px-40 xl:px-44  py-30'>
      <div className='flex flex-col '>
        <BlurCircle top='100px' left='100px'/>
        <div>
           <BlurCircle bottom='0px' left='600px'/>
           <h1 className='text-lg font-medium text-gray-300 '>My Bookings</h1>
        </div>

        <div className='flex flex-col gap-8 max-w-2xl'>
          {dummyBookingData.map((show,index)=>(
            <div className=' flex border border-primary-dull rounded-lg justify-between items-center  bg-primary/10 ' key={index}>
              <div className='flex flex-col md:flex-row  items-center '>
                 <img src={show.show.movie.poster_path} alt="image" className='object-cover h-32 max-w-40 p-1 rounded-md aspect-video object-bottom' />
                 <div className='flex flex-col p-4'>
                  <p className='text-xl font-bold'>{show.show.movie.title}</p>
                  <p className='text-sm text-gray-300'>{show.show.movie.runtime}</p>
                  <p className='pt-4 text-sm text-gray-300'>{datefotmat(show.show.showDateTime)}</p>
                 </div>
              </div>
              <div className='flex flex-col  md:items-end  md:text-right justify-between p-4'>
                <div className='flex gap-2 items-center mb-3'>
                  <p className='text-lg font-semibold'>{currency}{show.amount}</p>
                  {!ispaid && <button className='bg-primary px-2 py-2  text-sm rounded-full font-medium cursor-pointer '>Pay Now
                    </button>}

                </div>
                <div>
                  <p className='text-sm  '><span className='text-sm font-semibold text-gray-300'>Total Tickets:</span>{show.bookedSeats.length}</p>
                  <p className='text-sm '><span className='font-semibold  text-gray-300'>Seat Number:</span>{show.bookedSeats.join(', ')}</p>
                </div>
              </div>
             
            </div>
          ))}
        </div>

      </div>
      
    </div>
  ) : <Loading/>
} 

export default Mybookings
