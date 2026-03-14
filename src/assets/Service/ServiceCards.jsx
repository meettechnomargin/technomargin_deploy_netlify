import MobileAppDevelopment from "../image/service/MobileAppDevelopment.png";
import FullStack from "../image/service/FullStack.png";
import SEO from "../image/service/SEO.png";
import UIUX from "../image/service/UIUX.png";


const ServiceCards = () => {
  return (
    <div className="container py-5">
      
      <div className="row px-4 py-4 rounded-4 lightGreyBg mt-5">
        <div className="col-lg-4 col-sm-12 p-0 flexCenterCenter">
            <img src={MobileAppDevelopment} alt="Image" className="img-fluid"/>
        </div>
        <div className="col-lg-8 col-sm-12 p-0">
            <div className="h-100 px-lg-5 px-sm-0 mx-lg-3 mx-sm-0 mt-lg-0 mt-sm-4 flexUnsetCenterColumn">
                <h1 className="fs-2 fw-bold">Mobile App Development: Flutter, React Native, Android</h1>
                <p className="dynamicParaSize fs-5 py-3">In today’s mobile-first world, your business needs powerful 
                    apps that run flawlessly across devices. At Technomargin, 
                    we develop feature-rich mobile applications using Flutter, 
                    React Native, and native Android technologies. From startups 
                    to enterprises, our apps deliver performance, speed, and 
                    user delight.
                </p>
            </div>
        </div>
      </div>

      <div className="row px-4 py-4 rounded-4 lightGreyBg mt-5">
        <div className="col-lg-8 col-sm-12 p-0">
            <div className="h-100 px-lg-5 px-sm-0 mx-lg-3 mx-sm-0 mt-lg-0 mt-sm-4 flexUnsetCenterColumn">
                <h1 className="fs-2 fw-bold">Full-Stack Solutions: MERN & MEAN Stack</h1>
                <p className="dynamicParaSize fs-5 py-3">Why hire multiple teams when you can get it all in one? Our full-stack developers are experts in both frontend and backend technologies, delivering end-to-end web solutions using the MERN (MongoDB, Express.js, React.js, Node.js) and MEAN (MongoDB, Express.js, Angular, Node.js) stacks.
                </p>
            </div>
        </div>
        <div className="col-lg-4 col-sm-12 p-0 flexCenterCenter">
            <img src={FullStack} alt="Image" className="img-fluid"/>
        </div>
      </div>

      <div className="row px-4 py-4 rounded-4 lightGreyBg mt-5">
        <div className="col-lg-4 col-sm-12 p-0 flexCenterCenter">
            <img src={UIUX} alt="Image" className="img-fluid"/>
        </div>
        <div className="col-lg-8 col-sm-12 p-0">
            <div className="h-100 px-lg-5 px-sm-0 mx-lg-3 mx-sm-0 mt-lg-0 mt-sm-4 flexUnsetCenterColumn">
                <h1 className="fs-2 fw-bold">UI/UX Design & Digital Branding</h1>
                <p className="dynamicParaSize fs-5 py-3">A great product isn’t complete without an intuitive design. Our UI/UX specialists craft engaging digital experiences and strong brand identities that connect with your audience. We focus on usability, accessibility, and aesthetics to create products users love.
                </p>
            </div>
        </div>
      </div>

      <div className="row px-4 py-4 rounded-4 lightGreyBg mt-5">
        <div className="col-lg-8 col-sm-12 p-0">
            <div className="h-100 px-lg-5 px-sm-0 mx-lg-3 mx-sm-0 mt-lg-0 mt-sm-4 flexUnsetCenterColumn">
                <h1 className="fs-2 fw-bold">SEO</h1>
                <p className="dynamicParaSize fs-5 py-3">In the dynamic landscape of the digital world, Search Engine Optimization (SEO) emerges as the beacon guiding businesses and individuals towards heightened online visibility. This comprehensive guide delves into the intricate realm of SEO, shedding light on its principles, strategies, and the pivotal role it plays in securing a prominent place in the vast online arena.Search Engine Optimization is not merely a buzzword; it's the driving force behind the visibility and discoverability of your digital assets. At its core, SEO involves a series of techniques and practices that optimize your online content to align with search engine algorithms, ensuring that your website or content ranks higher in search results.
                </p>
            </div>
        </div>
        <div className="col-lg-4 col-sm-12 p-0 flexCenterCenter">
            <img src={SEO} alt="Image" className="img-fluid"/>
        </div>
      </div>
    </div>
  )
}

export default ServiceCards
