import React from 'react'
import MainCard from '../cardspart/MainCard'

const Section6 = () => {
  return (
    <div className='container mx-auto h-auto'>
      <div className='grid md:grid-cols-3 grid-cols-1 gap-10 mx-4'>
          <MainCard 
      imgUrl="/images/maincard-1.jpg"
      title="Residential Roofing"
      />

       <MainCard 
      imgUrl="/images/maincard-2).jpg"
      title="Commercial Roofing"
      />

       <MainCard 
      imgUrl="/images/maincard-3.jpg"
      title="Construction"
      />


       <MainCard 
      imgUrl="/images/maincard-4.jpg"
      title="Roof Repair"
      />



       <MainCard 
      imgUrl="/images/maincard-5.jpg"
      title="Roof Maintenance"
      />



       <MainCard 
      imgUrl="/images/maincard-6.jpg"
      title="Gutter Repair"
      />
      </div>
    </div>
  )
}

export default Section6