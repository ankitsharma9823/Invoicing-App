import Sidebar from '../Component/Sidebar'
import React from 'react'
import { Outlet } from 'react-router-dom'

const Homelayout = () => {
  return (
    <div className='flex w-full h-screen bg-zinc-50 overflow-hidden'>
        
        <aside className='h-full shrink-0'>
          <Sidebar />
        </aside>
        <main className='grow h-full overflow-y-auto py-2'>
          <div className="md:ml-65">
            <Outlet />
          </div>
        </main>
    </div>
  )
}

export default Homelayout