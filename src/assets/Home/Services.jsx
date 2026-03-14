import { FaArrowRight } from 'react-icons/fa';

import MarqueeComponent from 'react-fast-marquee';
const Marquee = MarqueeComponent.default || MarqueeComponent;

import AIML from "../image/home/Services/AIML.png";
import mobileAppDesign from "../image/home/Services/mobileAppDesign.png";
import productDesign from "../image/home/Services/productDesign.png";
import webDevelopment from "../image/home/Services/webDevelopment.png";
import { Link } from 'react-router-dom';


const Services = () => {
  return (
    <div className="container-fluid bg-black my-5" style={{padding:"200px 0px"}}>
        <div className='flexCenterColumn'>
            <div className='miniLabelFooter px-3 py-2 fw-semibold rounded text-light dynamicParaSize'>SERVICES</div>
            <div className='pt-4 flexCenterCenter'>
                <h1 className='display-5 fw-bold text-center text-white dynamicH1Size'>Solving Complex IT Challenges with Technology</h1>
            </div>
        </div>

        <Marquee speed={100} pauseOnHover={true} loop={0} gradient={false}>
            <div className="container-fluid py-5 flexCenterStart" style={{overflow:"hidden"}}>

                <div className='flexCenterCenter p-3 h-100'>
                    <div className="">
                        <div style={{width: "400px"}}>
                            <img src={mobileAppDesign} alt="Image" className="w-100 h-100 rounded-4 "/>
                        </div>
                    </div>
                    <div className="fs-3 fw-semibold text-light px-5" style={{width: "450px"}}>
                        <h3 className="fw-bold fs-5">Mobile app design</h3>
                        <p className="text-secondary fs-6">
                            Elevate your brand with cutting-edge mobile apps. We create seamless, user-friendly applications that enhance your digital presence, ensuring an exceptional mobile experience and propelling your success with innovative solutions.
                        </p>
                    </div>
                </div>

                <div className='flexCenterCenter p-3 h-100'>
                    <div className="">
                        <div style={{width: "400px"}}>
                            <img src={productDesign} alt="Image" className="w-100 h-100 rounded-4 "/>
                        </div>
                    </div>
                    <div className="fs-3 fw-semibold text-light px-5" style={{width: "450px"}}>
                        <h3 className="fw-bold fs-5">Product Design</h3>
                        <p className="text-secondary fs-6">
                            Revolutionizing product design, we blend form and function to deliver innovative, aesthetically pleasing solutions. Our designs prioritize both beauty and usability, ensuring optimal practicality and exceptional aesthetic appeal.
                        </p>
                    </div>
                </div>

                <div className='flexCenterCenter p-3 h-100'>
                    <div className="">
                        <div style={{width: "400px"}}>
                            <img src={AIML} alt="Image" className="w-100 h-100 rounded-4 "/>
                        </div>
                    </div>
                    <div className="fs-3 fw-semibold text-light px-5" style={{width: "450px"}}>
                        <h3 className="fw-bold fs-5">AI ML</h3>
                        <p className="text-secondary fs-6">
                            Enhance efficiency and customer satisfaction with AI chatbots, predictive analytics, and AI-driven decision-making tools. Integrate these technologies for personalized support, streamlined processes, and a strategic advantage in the evolving digital landscape.
                        </p>
                    </div>
                </div>

                <div className='flexCenterCenter p-3 h-100'>
                    <div className="">
                        <div style={{width: "400px"}}>
                            <img src={webDevelopment} alt="Image" className="w-100 h-100 rounded-4 "/>
                        </div>
                    </div>
                    <div className="fs-3 fw-semibold text-light px-5" style={{width: "450px"}}>
                        <h3 className="fw-bold fs-5">Web development</h3>
                        <p className="text-secondary fs-6">
                            We craft robust, scalable websites tailored to diverse business needs, ensuring seamless online experiences through meticulous development that aligns perfectly with each client's unique requirements.
                        </p>
                    </div>
                </div>
                    
            </div>
        </Marquee>

        <div className="container bg-primary flexCenterColumn rounded-5">
            <div className='pt-5 flexCenterCenter'>
                <h1 className='display-5 fw-semibold text-center text-white dynamicH1Size'>Turn Your Idea into Reality with a Free 30-Minute Strategy Call</h1>
            </div>
            <div className="flexCenterCenter">
                <p className="mt-3 w-50 fw-semibold text-light text-center dynamicParaSize">
                    Not sure where to start? Let’s brainstorm. At Technomargin, we offer a complimentary strategy session to discuss your idea, analyze opportunities, and outline a roadmap for success.
                </p>
            </div>
            <Link to="/contact-us" style={{textDecoration:"none"}}>
                <div className='consultBtn flexCenterCenter text-light dynamicParaSize ps-3 pe-1 py-1 mt-4 mb-5 rounded-3'>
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

export default Services
