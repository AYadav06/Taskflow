import React from 'react'

import { Board } from '../components/Board'
import Sidebar from '../components/Sidebar'

export const Dashboard = () => {
  return <>
   <div className='flex h-screen overflow-hidden'>
     <aside className="w-72 border-r bg-slate-950 text-white">
    <Sidebar />
  </aside>
   <main className="flex-1 overflow-x-auto bg-slate-100 p-6">
    <Board />
  </main>
   </div>
  
  </>
}
