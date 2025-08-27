import React from 'react'
import ICsection1 from '../climsPart/ICsection1'
import ICsection2 from '../climsPart/ICsection2'
import ICsection3 from '../climsPart/ICsection3'
import Footer from '../components/Footer'

const Claims = () => {
  return (
    <div className='absolute top-0 h-auto'>
        <ICsection1/>
        <ICsection2/>
        <div className="h-4"></div>
        <ICsection3/>
        <Footer/>
    </div>
  )
}

export default Claims