import image from "../image/blogs/AboutUs.png";

const AboutUs = () => {
  return (
    <div className="container">
        <div className="row my-5" >
        <div className="col-lg-4 col-sm-12 mt-4" style={{ minHeight:"350px", maxHeight: "520px"}}>
            <img src={image} alt="Image" className="object-fit-cover w-100 h-100 rounded-4" />
        </div>
        <div className="col-lg-8 col-sm-12 fs-3 fw-semibold text-light" style={{padding:"0", minHeight:"350px", maxHeight: "520px"}}>
            <div className="mx-2 h-100 yellowGreenGradient mt-4 rounded-4">
                <p className="px-5 mx-5 h-100 flexCenterCenter dynamicParaSizeBig">Technomargin is a client-focused IT company specializing in custom applications,
                SaaS platforms, and enterprise solutions. With 70+ successful projects, our remote
                team combines creativity, innovation, and expertise to deliver impactful digital 
                products for businesses worldwide.</p>
            </div>
        </div>
        </div>
    </div>
  )
}

export default AboutUs
