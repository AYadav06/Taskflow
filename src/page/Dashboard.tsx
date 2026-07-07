import React from 'react'

import { Board } from '../components/Board/Board'
import Sidebar from '../components/Sidebar/Sidebar'

export const Dashboard = () => {
  return <>
   <div className='flex h-screen overflow-hidden'>
     <aside className="w-72 border-r bg-slate-950 text-white">
    <Sidebar />
  </aside>
   <main className="w-screen p-6">
    <Board />
  </main>
   </div>
  
  </>
}
