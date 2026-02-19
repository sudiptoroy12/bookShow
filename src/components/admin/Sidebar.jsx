import React from 'react'
import { assets } from '../../assets/assets'
import { LayoutDashboard, ListCollapseIcon, ListIcon, PlusSquareIcon } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {

    const user = {
        firstName: 'Shuvo',
        lastName: 'Roy',
        imageURL: assets.profile,
    }

    const adminLinks = [
        { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
        { name: 'Add Shows', path: '/admin/add-shows', icon: PlusSquareIcon},
        { name: 'List shows', path: '/admin/list-shows' , icon: ListIcon},
        { name: 'List Bookings', path: '/admin/list-bookings' , icon: ListCollapseIcon},

    ]
  return (
    <div className='flex flex-col items-center pt-8 border-r border-gray-700 md:max-w-60 max-w-13  w-full text-sm h-[calc(100vh-64px)]'>
        <img src={user.imageURL} alt="userImage" className='rounded-full h-9 md:h-14  w-9 md:w-14 ' />
        <p className='mt-2 text-base max-md:hidden'>{user.firstName} {user.lastName}</p>
        <div className='w-full pt-1.5'>
            {adminLinks.map((link,index)=>(
                <NavLink key={index} to={link.path} end className={({isActive})=> `relative flex items-center max-md:justify-center gap-2 w-full py-2.5 md:pl-10 text-gray-300 ${ isActive && 'bg-primary/15 text-primary group'}`}>
                        {({isActive})=>(
                    <>
                    <link.icon className='w-5 h-5'/>
                    <p className='max-md:hidden'>{link.name}</p>
                    <span className={`absolute w-1.5 right-0 h-10 rounded-l ${isActive && 'bg-primary'}`}></span>

                    </>

                    )}
                    

                </NavLink>
            ))}
        </div>
      
    </div>
  )
}

export default Sidebar
