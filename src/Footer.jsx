import { FaArrowRight, FaCircle, FaDribbble, FaBehance, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <div className='whiteColor flexCenterColumn container-fluid bg-black pt-5 mt-5'>

      <div className='flexCenterColumn pt-5 mt-5'>
        <div className='miniLabelFooter px-3 py-2 fw-semibold rounded'>CONTACT</div>
        <div className='footerText pt-4 flexCenterCenter'>
          <h1 className='dynamicH1Size fw-semibold'>Want to get In Touch? Go on, don't be shy</h1>
        </div>
        <Link to="/contact-us" style={{textDecoration:"none"}}>
          <div className='talkBtn flexCenterCenter dynamicParaSize ps-3 pe-1 py-1 mt-4 mb-5 rounded-3 fs-5'>
            LET'S TALK
            <button className='flexCenterCenter btn px-2 py-2 ms-3'>
              <FaArrowRight/>
            </button>
          </div>
        </Link>
      </div>

      <div className='container mt-5 pt-5'>
        <div className='flexStartBetween mt-5 row'>
          <div className='col-md-6 col-sm-12'>
            <p className='fw-bold'>Speak to us</p>
            <p>+91 79001 38199</p>
            <p className='text-wrap'>contact@technomargin.com</p>
          </div>
          <div className='w-25 col-md-6 col-sm-12'>
            <p className='fw-bold'>Address</p>
            <p>228, Atlanta Shopping Mall, Opp. Tulsi Arcade,
               Mota varachha, Surat -394101, Gujarat, India</p>
          </div>
        </div>

        <div className='mt-5 flexStartBetween row'>
          <p className='col-sm-12 col-lg-4'>Home <FaCircle/> About <FaCircle/> Services <FaCircle/> Works <FaCircle/> Testimonials</p>
          <p className='col-sm-12 col-lg-4'>Technomargin @all rights reserved 2025</p>
          <p className='col-sm-12 col-lg-4'>
            <FaInstagram className="footerIcons px-2 py-2 fs-2 rounded-3 bg-dark me-3"/>
            <FaLinkedin className="footerIcons px-2 py-2 fs-2 rounded-3 bg-dark me-3"/>
            <FaDribbble className="footerIcons px-2 py-2 fs-2 rounded-3 bg-dark me-3"/>
            <FaBehance className="footerIcons px-2 py-2 fs-2 rounded-3 bg-dark me-3"/>
          </p>
        </div>
        
      </div>
    </div>
  )
}

export default Footer
