import { FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className='flexCenterColumn container-fluid pt-5'>
      <div className='flexCenterColumn pt-5 mt-4'>
        <div className='miniLabelHome px-3 py-2 fw-semibold rounded dynamicParaSize'>We are your growth team</div>
        <div className='flexCenterColumn text-center pt-4'>
          <h1 className='fw-bold dynamicH1Size text-black'>We Build Smarter Digital Products for Global Clients</h1>
          <p className='mt-3 dynamicParaSize' style={{width:"60%"}}>At Technomargin, we empower businesses with innovative 
            digital solutions. With 7+ years of experience and 70+ successful projects delivered,
            our expert IT team helps startups, enterprises, and agencies build scalable web and 
            mobile applications.</p>
        </div>
        <Link to="/contact-us" style={{textDecoration:"none"}}>
          <div className='consultBtn flexCenterCenter dynamicParaSize ps-3 pe-1 py-1 mt-4 mb-5 rounded-3'>
            GET FREE CONSULTATION
            <button className='flexCenterCenter btn px-2 py-2 ms-3'>
              <FaArrowRight/>
            </button>
          </div>
        </Link>
      </div>        
    </div>
  )
}

export default Hero
