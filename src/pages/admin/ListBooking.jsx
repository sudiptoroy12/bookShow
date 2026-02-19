import React, { useEffect, useState } from 'react'
import Loading from '../../components/Loading'
import { dummyBookingData } from '../../assets/assets'
import Title from '../../components/admin/Title'


const ListBooking = () => {
    const [loading, setLoading] = useState(true)
    const [booking, setBooking] = useState([])
    const currency = import.meta.env.VITE_CURRENCY

    const getBookingList =()=>{
      setBooking(dummyBookingData)
      setLoading(false)
    }

    useEffect(()=>{
      getBookingList()
    },[])
   return !loading ? (
    <>
    <Title first='Bookings' second='List'/>
       <div className='max-w-4xl mt-6 overflow-auto'>
      <table className='w-full border-collapse rounded-md overflow-hidden text-nowrap'>
        <thead>
          <tr className='bg-primary/20 text-left text-white'>
            <th className='p-2 font-medium pl-5'>User Name</th>
            <th className='p-2 font-medium '>Movie Name</th>
            <th className='p-2 font-medium '>Show Time</th>
            <th className='p-2 font-medium '>Seats</th>
            <th className='p-2 font-medium '>Amount</th>
          </tr>
        </thead>
        <tbody className='text-sm font-light '>
          {booking.map((show, index)=>(
              <tr key={index} className='border border-primary/10 bg-primary/5 even:bg-primary/10'>
                <td className='p-2 min-w-45 pl-5'>{show.user.name}</td>
                <td className='p-2'>{show.show.movie.title}</td>
                <td className='p-2 '>{show.show.showDateTime}</td>
                <td className='p-2 '>{Object.keys(show.bookedSeats).map(seat=> show.bookedSeats[seat]).join(', ')}</td>
                <td className='p-2 '>{currency} {show.amount}</td>
                
              </tr>
          ))}
        </tbody>
      </table>
    </div>
      
    </> 
  ) : <Loading/>
}

export default ListBooking
