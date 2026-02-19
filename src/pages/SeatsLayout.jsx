import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { assets, dummyDateTimeData, dummyShowsData } from '../assets/assets'
import Loading from '../components/Loading'
import { ArrowRightIcon, ClockIcon } from 'lucide-react'
import isoTimeFormat from '../library/isoTimeFormat'
import BlurCircle from '../components/BlurCircle'
import toast from 'react-hot-toast'

const SeatsLayout = () => {

  const {id, date } = useParams()

  const [show, setShow] = useState(null)
  const [selectedSeats, setSelectedSeats] = useState([])
  const [selectedDate, setSelectedDate] = useState(null)
  const groupRows = [['A','B'], ['C','D'], ['E','F'], ['G','H'], ['I','J']]

  const navigate = useNavigate()

  const renderSeats = (row, count=9)=>(
    <div key={row} className='flex gap-2 mt-2'>
      <div className='flex flex-wrap items-center justify-center gap-2'>
        {Array.from({length: count},(_,i) =>{
            const seatId = `${row}${i+1}`
            return(
              <button key={seatId} className={`rounded border border-primary cursor-pointer  h-8 w-8 ${selectedSeats.includes(seatId) && "bg-primary text-white"}`} onClick={()=>handleSeatClick(seatId)}>
                {seatId}
              </button>
            )
        })}
      </div>
    </div>
  )

  const handleSeatClick=(seatId)=>{
    if(!selectedDate){
      return toast("Please select date and time first")
    }
    if(!selectedSeats.includes(seatId) && selectedSeats.length > 4){
      return toast("You can only select 5 seats")
    }
    setSelectedSeats(prev=> prev.includes(seatId) ? prev.filter(seat=> seat !== seatId) : [...prev , seatId])

  }

  const getShow = ()=>{
    const show = dummyShowsData.find(show=> show._id === id)

    if(show){
      setShow({
        movie : show,
        dateTime : dummyDateTimeData 
      })
    }
  }

  useEffect(()=>{
    getShow()

  },[])

    return show ? (
    <div className='flex flex-col md:flex-row px-6 md:px-16 lg:px-40 xl:px-44 py-32 gap-14 md:gap-24 lg:gap-40 '>
      {/*date layouts*/}
      <div className='w-50 bg-primary/10 border border-primary-dull rounded-md px-2 py-10 h-[40vh] '>
        <p className='text-lg font-semibold '>Available Timings</p>
        <div className='pt-3 space-y-2'>
        {show.dateTime[date].map((item,index)=>(
          <div onClick={()=>{setSelectedDate(item)}} key={index} className={`flex items-center gap-2.5 w-max cursor-pointer transition px-1 ${selectedDate?.time === item.time ? " bg-primary text-white" : " hover:bg-primary/20" } `}>
            <ClockIcon className='w-4 h-4'/>
            <p className='text-sm'>{isoTimeFormat(item.time)}</p></div>
        ))}
      </div>

      </div>
          {/*seatsLayouts*/}
      <div className='relative flex flex-1 flex-col items-center  max-md:pt-10 '>
        <BlurCircle top='-100px' left='-100px'/>
        <BlurCircle bottom='0px' right='0px'/>
        <h1 className='text-2xl font-semibold mb-4'>Selete your seat</h1>
        <img src={assets.screenImage} alt="image"  className=''/>
        <p className='text-gray-300 text-sm mb-6'>SCREEN SIDE</p>
        
        <div className='flex flex-col items-center mt-10 text-xs text-gray-300'>
          <div className='grid grid-cols-2 md:grid-cols-1 gap-6 md:gap-2 mb-6'>
            {groupRows[0].map((row)=>(
              renderSeats(row)
            ))}
          </div>
 <div className='grid grid-cols-2 gap-10'>
            {groupRows.slice(1).map((group,index)=>(
              <div key={index}>
                {group.map((row,index)=>(
                  renderSeats(row)
                ))}
              </div>
            ))}
          </div>
        </div>
        <button onClick={()=> navigate('/my-booking')} className='flex gap-1.5 items-center  bg-primary hover:bg-primary-dull px-6 py-2 rounded-full text-sm font-medium mt-20 active:scale-95 cursor-pointer'>
          Proceed to checkout
          <ArrowRightIcon className='w-5 h-5'/>
        </button>
      
         
       
        

      </div>



      
     
    </div>
  ) :
  (
    <Loading/>
  )
}

export default SeatsLayout
