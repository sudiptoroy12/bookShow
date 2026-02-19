import React, { useState } from 'react'
import BlurCircle from './BlurCircle'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

const DateSelect = ({dateTime, id}) => {

    const [selected, setSelected] = useState(null)
    const navigate = useNavigate()

    const onBookHandler = ()=>{
        if(!selected){
            return toast("Please select a date")
        }
        navigate(`/movies/${id}/${selected}`)
        scrollTo(0,0)
    }
  return (
    <div id='dateSelect' className='pt-30'>
      <div className='flex flex-col md:flex-row items-center justify-between gap-10 relative bg-primary/10 border border-primary/20 rounded-lg  p-8'>
        <BlurCircle top='-100px' left='-100px'/> 
        <BlurCircle top='100px' right='0px'/> 

        <div>
            <p className='text-lg font-semibold'>Choose Date </p>
           <div className='flex items-center gap-6 text-sm mt-6'>
            <ChevronLeftIcon width={28}/>
            <span className='grid grid-cols-3 md:flex flex-wrap md:max-w-lg gap-4'>
                {Object.keys(dateTime).map((date)=>(
                    <button onClick={()=>setSelected(date)} className={`flex flex-col items-center justify-center aspect-square rounded h-12 w-12  cursor-pointer ${selected === date ? "bg-primary text-white" : "border border-primary-dull/70"}`}>
                        <span>{new Date(date).getDate()}</span>
                        <span className='text-xs font-light'>{new Date(date).toLocaleString('en-Us', {month:'short'})}</span>
                    </button>
                ))}
            </span>
            <ChevronRightIcon width={28}/>
           </div>

        </div>
        <button onClick={onBookHandler} className='px-4 py-2 bg-primary hover:bg-primary-dull transition duration-300 cursor-pointer rounded-2xl'>Book Now</button>
      </div>
    </div>
  )
}

export default DateSelect
