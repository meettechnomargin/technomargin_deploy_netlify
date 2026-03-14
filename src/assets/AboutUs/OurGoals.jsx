import image from "../image/aboutUs/OurGoals/OurGoals.png"

const OurGoals = () => {
  return (
    <div className="container mt-5 pt-5">
        <div className="row">
            <div className="col-12" style={{aspectRatio: "1220 / 650"}}>
                <img src={image} alt="Image" className="h-100 w-100 object-fit-cover rounded-4"/>
            </div>
        </div>

        <div className='flexCenterColumn pt-5 text-center my-5 py-5'>
            <h1 className='fw-bold display-3 w-100 text-black pt-5'>Our goal is to make digital experiences human-centered.</h1>
            <p className='mt-3'>In our pursuit of excellence, we strive to reshape 
                the digital landscape by placing human experiences at the core. By embracing user-centric design 
                principles, we aim to create digital interactions that resonate with authenticity, empathy, and intuition. 
                Join us on a journey where innovation meets empathy, as we prioritize the user's needs, emotions, and 
                behaviors to shape a future where technology seamlessly integrates with the human experience. Together, 
                let's bridge the gap between the digital and the human, ensuring every interaction leaves a lasting, 
                positive impression.
            </p>
        </div>


    </div>
  )
}

export default OurGoals
