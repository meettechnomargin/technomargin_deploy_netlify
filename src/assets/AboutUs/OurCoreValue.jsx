import {FaHandshake} from "react-icons/fa";

const OurCoreValue = () => {
  return (
    <div className="container-fluid bg-black text-light">
      <div className="container py-5">
        <div className="text-center pt-5">
          <h1 className="display-5 fw-bold">Our Core Value</h1>
        </div>
        <div className="row">
          <div className="col-lg-4 col-sm-12 my-lg-5 my-sm-3">
            <div className="mx-2 py-2 px-4 valueCardBg h-100 rounded-4">
              <FaHandshake className="border border-3 rounded-5 px-1 pt-1 display-3 my-3"/>
              <h2>Trust</h2>
              <p className="pt-2">In an era defined by connectivity, cultivating digital trust is paramount. Explore 
                with us as we delve into the intricacies of fostering confidence in online interactions. 
                From robust cybersecurity measures to transparent data practices, we are dedicated 
                to creating a digital environment where trust is not just earned but actively nurtured. 
                Join our mission to redefine the standards of reliability, security, and transparency, 
                as we strive to build a foundation of trust that empowers individuals and organizations 
                alike in the ever-evolving landscape of the digital realm.
              </p>
            </div>
          </div>
          <div className="col-lg-4 col-sm-12 my-lg-5 my-sm-3">
            <div className="mx-2 py-2 px-4 valueCardBg h-100 rounded-4">
              <FaHandshake className="border border-3 rounded-5 px-1 pt-1 display-3 my-3"/>
              <h2>Quality Work</h2>
              <p className="pt-2">Embark on a journey of unparalleled craftsmanship as we delve into the heart of 
                quality work. In our pursuit of excellence, every project becomes a canvas for 
                precision, dedication, and innovation. Discover how our commitment to meticulous 
                attention to detail, rigorous standards, and a passion for continuous improvement 
                sets us apart. Join us in elevating the benchmarks of quality, where every endeavor 
                reflects not just a task completed, but a masterpiece crafted with care and expertise. 
                Together, let's redefine what it means to deliver quality work that stands the 
                test of time.
              </p>
            </div>
          </div>
          <div className="col-lg-4 col-sm-12 my-lg-5 my-sm-3">
            <div className="mx-2 py-2 px-4 valueCardBg h-100 rounded-4">
              <FaHandshake className="border border-3 rounded-5 px-1 pt-1 display-3 my-3"/>
              <h2>Clear Communication</h2>
              <p className="pt-2">Step into a world where communication transcends words. We specialize in the alchemy 
                of clarity, turning every exchange into a seamless connection. Explore the transformative 
                impact of concise messaging, active listening, and transparent expression. Join us in a 
                journey where the power of clear communication becomes the linchpin for understanding, 
                collaboration, and meaningful interactions. Experience communication that resonates, 
                leaving a lasting imprint in a world cluttered with noise.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OurCoreValue
