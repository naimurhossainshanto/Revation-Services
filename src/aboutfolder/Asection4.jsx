import React from 'react'
import MainCard from '../cardspart/MainCard'

const Asection4 = () => {
  return (
    <div className='container mx-auto'>
       <div className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 md:gap-2'>
            <MainCard
        imgUrl="https://images.pexels.com/photos/2663254/pexels-photo-2663254.jpeg"
        title="How to Extend the Life of Your Commercial Roof"
        />
         <MainCard
        imgUrl="https://images.pexels.com/photos/1472673/pexels-photo-1472673.jpeg"
        title="East Dhaka Roofing and Fall Decor"
        />
         <MainCard
        imgUrl="https://images.pexels.com/photos/13265262/pexels-photo-13265262.jpeg"
        title="7 Common Roof Problems Homeowners Face"
        />
       </div>
    </div>
  )
}

export default Asection4