import { FaArrowRight } from 'react-icons/fa';

const ContactUs = () => {
  return (
    <div className="container my-5 pt-5">
      <div className="row">
        <div className="col-lg-6 col-sm-12 flexStartCenterColumn px-5">
            <h1 className="display-2 fw-bold">Hey!👋 Tell us all the things</h1>
            <hr className="w-100 mt-4 pb-3"/>
            <p className="text-secondary">Location</p>
            <p className="fw-semibold">228, Atlanta shopping mall, Opp. Tulsi Arcade, Mota varachha, Surat</p>
        </div>
        <div className="col-lg-6 col-sm-12 px-5 pt-5">
            <h1 className="display-5 fw-bold">I'm interested in...</h1>
            <form className="pt-4"
            // onSubmit={(e)=> {e.preventDefault()}}
            >
                <div className="d-flex flex-wrap">
                    <div className="px-2 py-1 mx-2 my-2 rounded-2 formMiniLabels" style={{display:"inline"}}>Web Development</div>
                    <div className="px-2 py-1 mx-2 my-2 rounded-2 formMiniLabels" style={{display:"inline"}}>App Development</div>
                    <div className="px-2 py-1 mx-2 my-2 rounded-2 formMiniLabels" style={{display:"inline"}}>UI Ux Design</div>
                    <div className="px-2 py-1 mx-2 my-2 rounded-2 formMiniLabels" style={{display:"inline"}}>Site from Scratch </div>
                    <div className="px-2 py-1 mx-2 my-2 rounded-2 formMiniLabels" style={{display:"inline"}}>Maintenance</div>
                </div>
                <div className="my-5">
                    <label htmlFor="name" hidden>Name</label>
                    <input type="text" name="name" required className="border-0 border-bottom rounded-0 px-0 py-3 fs-5 bg-transparent form-control" placeholder="Your Name" />
                </div>
                <div className="my-5">
                    <label htmlFor="email" hidden>Email</label>
                    <input type="text" name="email" required className="border-0 border-bottom rounded-0 px-0 py-3 fs-5 bg-transparent form-control" placeholder="Your Email" />
                </div>
                <div className="my-5 d-flex flex-wrap">
                    <div className="px-2 py-1 mx-2 my-2 rounded-2 formMiniLabels" style={{display:"inline"}}>{"< $5K>"}</div>
                    <div className="px-2 py-1 mx-2 my-2 rounded-2 formMiniLabels" style={{display:"inline"}}>{"$5K to $10K"}</div>
                    <div className="px-2 py-1 mx-2 my-2 rounded-2 formMiniLabels" style={{display:"inline"}}>{"$10K to $20K"}</div>
                    <div className="px-2 py-1 mx-2 my-2 rounded-2 formMiniLabels" style={{display:"inline"}}>{"> $20K"}</div>
                </div>
                <div className="my-5">
                    <label htmlFor="aboutProject" hidden>About Project</label>
                    {/* <input type="text" className="border-0 border-bottom rounded-0 px-0 py-3 fs-5 bg-transparent form-control" placeholder="Your Email" /> */}
                    <textarea name="aboutProject" required className="border-0 border-bottom rounded-0 px-0 py-3 fs-5 bg-transparent form-control" placeholder="Tell us about your Project"></textarea>
                </div>
                <div className="my-5">
                    <label htmlFor="file" hidden>File</label>
                    <input type="text" name="file" className="border-0 border-bottom rounded-0 px-0 py-3 fs-5 bg-transparent form-control" placeholder="Your file URL (Optional)" />
                </div>
                
                <button className='bg-transparent border-0 p-0 mt-4 mb-5'>
                    <div className='consultBtn flexCenterCenter dynamicParaSize ps-3 pe-1 py-1 rounded-3' style={{width:"fit-content"}}>
                        SEND REQUEST
                        <div className='flexCenterCenter btn px-2 py-2 ms-3'>
                        <FaArrowRight/>
                        </div>
                    </div>
                </button>
            </form>
        </div>
      </div>
    </div>
  )
}

export default ContactUs
