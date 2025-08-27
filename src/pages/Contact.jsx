
import Footer from '../components/Footer'
import Csection1 from '../contact/Csection1'
import Csection2 from '../contact/Csection2'
import Csection3 from '../contact/Csection3'

const Contact = () => {
  return (
    <div className='absolute top-0 h-auto'>
      <Csection1/>
      <div className='h-12'></div>
      <Csection2/>
      <hr className='my-10'/>
      <Csection3/>
      <Footer/>
    </div>
  )
}

export default Contact