import React from 'react'

const Title = ({first,second}) => {
  return (
    <div className='flex '>
      <h1 className='text-2xl font-medium'>{first}<span className='underline text-primary'>{second}</span></h1>
    </div>
  )
}

export default Title
