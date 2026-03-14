import { FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className='flexCenterColumn container-fluid pt-5'>
        <div className='flexCenterColumn text-center'>
            <h1 className='fw-bold dynamicH1Size text-black py-5'>Specializing in creative design, 
                our studio is a hub for inventive and original concepts.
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
