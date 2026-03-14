import work1 from "../image/home/OurWorks/Amel.png";
import work2 from "../image/home/OurWorks/Crowdfrica.png";
import work3 from "../image/home/OurWorks/E-Commers.png";
import work4 from "../image/home/OurWorks/Traveling.png";
import { FaCircle } from 'react-icons/fa';

const OurWorks = () => {
  return (
    <div className="container my-5 py-5">
      <div className='flexCenterColumn'>
          <div className='miniLabelHome px-3 py-2 fw-normal rounded '>OUR WORKS</div>
          <div className='pt-4 flexCenterCenter'>
              <h1 className='display-5 fw-semibold text-center dynamicH1Size w-100'>Transforming Ideas into Powerful Digital Products</h1>
          </div>
      </div>

      <div className="row mt-5 pt-4">

        <div className="col-md-6 col-sm-12">
          <div className="mx-2 my-3">
            <img src={work1} alt="" className="object-fit-cover w-100 rounded-4"/>
            <div className="flexCenterStart gap-3 fs-5 ms-3">
              <p><FaCircle style={{fontSize:"10px"}} className="yellowColor"/> Amel</p>
              <p><FaCircle style={{fontSize:"10px"}} className="yellowColor"/> App</p>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-sm-12">
          <div className="mx-2 my-3">
            <img src={work2} alt="" className="object-fit-cover w-100 rounded-4"/>
            <div className="flexCenterStart gap-3 fs-5 ms-3">
              <p><FaCircle style={{fontSize:"10px"}} className="yellowColor"/> Amel</p>
              <p><FaCircle style={{fontSize:"10px"}} className="yellowColor"/> App</p>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-sm-12">
          <div className="mx-2 my-3">
            <img src={work3} alt="" className="object-fit-cover w-100 rounded-4"/>
            <div className="flexCenterStart gap-3 fs-5 ms-3">
              <p><FaCircle style={{fontSize:"10px"}} className="yellowColor"/> Amel</p>
              <p><FaCircle style={{fontSize:"10px"}} className="yellowColor"/> App</p>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-sm-12">
          <div className="mx-2 my-3">
            <img src={work4} alt="" className="object-fit-cover w-100 rounded-4"/>
            <div className="flexCenterStart gap-3 fs-5 ms-3">
              <p><FaCircle style={{fontSize:"10px"}} className="yellowColor"/> Amel</p>
              <p><FaCircle style={{fontSize:"10px"}} className="yellowColor"/> App</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default OurWorks
