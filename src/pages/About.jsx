import React from 'react'
import Asection1 from '../aboutfolder/Asection1'
import Asection2 from '../aboutfolder/Asection2'
import Section4 from '../utils/Section4'
import BigCard from '../cardspart/BigCard'
import Asection3 from '../aboutfolder/Asection3'
import Asection4 from '../aboutfolder/Asection4'
import Footer from '../components/Footer'

const About = () => {
  return (
    <div className='absolute top-0 h-auto'>
      <Asection1/>
      <Asection2/>
      <Section4/>
      <BigCard/>
      <div className='h-6'></div>
      <Asection3/>
      <div className="h-6"></div>
      <Asection4/>
        <Footer/>
    </div>
  )
}

export default About