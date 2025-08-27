import React from 'react'
import Ssec1 from '../services/Ssec1'
import Ssec2 from '../services/Ssec2'
import Section7 from '../utils/Section7'
import BigCard from '../cardspart/BigCard'
import ReviewSectionCard from '../cardspart/ReviewSectionCard'
import ImgCard from '../services/ImgCard'
import Footer from '../components/Footer'

const Services = () => {
  return (
  <div className='absolute top-0 h-auto'>
    <Ssec1/>
    <div className="h-10"></div>
    <Ssec2/>
    <Section7/>
    <BigCard/>
   <div className="hidden lg:block">
  <ImgCard />
</div>

     <div className="h-6"></div>
    <ReviewSectionCard/>
    <Footer/>
    </div>
  )
}

export default Services