import React from 'react'
import Rsec from '../resourse/Rsec'
import Rsec2 from '../resourse/Rsec2'

import Section7 from '../utils/Section7'
import BigCard from '../cardspart/BigCard'
import ReviewSectionCard from '../cardspart/ReviewSectionCard'
import Footer from '../components/Footer'

const Resources = () => {
  return (
     <div className='absolute top-0 h-auto'>
        <Rsec/>
        <div className="h-10"></div>
        <Rsec2/>
        <Section7/>
        <BigCard/>
        <ReviewSectionCard/>
        <Footer/>
      </div>
  )
}

export default Resources