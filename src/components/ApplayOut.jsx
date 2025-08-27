
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'
import Helpline from './Helpline'  // ✅ case-sensitive ঠিক করা

const ApplayOut = () => {
  return (
    <main className='relative min-h-screen w-screen overflow-x-hidden'>
      <Navbar/>
      <Outlet/>
      <Helpline/>
    </main>
  )
}

export default ApplayOut

