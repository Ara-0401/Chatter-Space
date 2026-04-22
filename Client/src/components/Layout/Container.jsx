import React from 'react'
import { Outlet } from 'react-router-dom'
import SideBar from './SideBar'
const Container = () => {
  return (
    <div className='flex h-screen'>
        <SideBar/>
        <div className='flex-1 bg-[#1f1f1f]   h-screen '>
            <Outlet/>
        </div>
    </div>
  )
}

export default Container