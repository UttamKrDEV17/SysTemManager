import React from 'react'
import { Outlet } from 'react-router-dom'
import SideBar from './SideBar'
import Header from './Header'

const MainLayout = () => {
  return (
    <div className='bg-background-light dark:bg-background-dark text-slate-900 dark:text-white h-screen overflow-hidden flex selection:bg-primary selection:text-white'>
      <SideBar />
      <main className='flex-1 flex flex-col h-full relative overflow-hidden bg-background-light dark:bg-background-dark'>
        <Header />
        <Outlet />
      </main>      
    </div>
  )
}

export default MainLayout