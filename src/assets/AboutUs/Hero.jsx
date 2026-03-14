import { FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className='flexCenterColumn container-fluid pt-5'>
        <div className='flexCenterColumn pt-5 mt-4 text-center'>
            <div className='miniLabelHome px-3 py-2 fw-semibold rounded dynamicParaSize'>We are your growth team</div>
            <h1 className='fw-bold dynamicH1Size text-black py-5'>Our mission is to make it easier for developers to build and 
                publish wonderful things
            </h1>
            <Link to="/contact-us" style={{textDecoration:"none"}}>
                <div className='consultBtn flexCenterCenter dynamicParaSize ps-3 pe-1 py-1 mt-4 mb-5 rounded-3'>
                    EVERYTHING STARTS HERE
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
