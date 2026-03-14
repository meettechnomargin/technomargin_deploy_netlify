import { useState, useEffect } from "react"
import { FaArrowRight } from 'react-icons/fa';

const ContactUsOverlay = () => {
    const [overlay, setOverlay] = useState(false);

    useEffect(() => {

        setTimeout(() => {
            setOverlay(true);
        }, 10000);
    },[]);

    if(!overlay){
        return null;
    }
    return (
        <>
            <div className="contactUsOverlay">
                <div className="px-4 py-4 bg-white contactUsOverlayBox">
                    <form className="flexCenterBetween" onSubmit={(e)=> {e.preventDefault(), setOverlay(false)}}>
                        <h1 className="fs-2 fw-bolder flexCenterCenter w-100">Contact Us</h1>
                        <button className="btn flexCenterCenter">X</button>
                    </form>
                    <div className="mt-3 contactUsOverflowForm">
                        <h1 className="fs-3 fw-normal">I'm interested in...</h1>
                        <form className="pt-4">
                            <div className="d-flex flex-wrap">
                                <div className="px-2 py-1 mx-2 my-2 rounded-2 formMiniLabels" style={{display:"inline"}}>Web Development</div>
                                <div className="px-2 py-1 mx-2 my-2 rounded-2 formMiniLabels" style={{display:"inline"}}>App Development</div>
                                <div className="px-2 py-1 mx-2 my-2 rounded-2 formMiniLabels" style={{display:"inline"}}>UI Ux Design</div>
                                <div className="px-2 py-1 mx-2 my-2 rounded-2 formMiniLabels" style={{display:"inline"}}>Site from Scratch </div>
                                <div className="px-2 py-1 mx-2 my-2 rounded-2 formMiniLabels" style={{display:"inline"}}>Maintenance</div>
                            </div>
                            <div className="my-3">
                                <label htmlFor="name" hidden >Name</label>
                                <input type="text" name="name" required className="border-0 border-bottom rounded-0 px-0 py-2 fs-5 bg-transparent form-control" placeholder="Your Name" />
                            </div>
                            <div className="my-3">
                                <label htmlFor="email" hidden >Email</label>
                                <input type="text" name="email" required className="border-0 border-bottom rounded-0 px-0 py-2 fs-5 bg-transparent form-control" placeholder="Your Email" />
                            </div>
                            <p className="mt-5 fs-5 fw-semibold">Your Budget</p>
                            <div className="my-3 d-flex flex-wrap">
                                <div className="px-2 py-1 mx-2 my-2 rounded-2 formMiniLabels" style={{display:"inline"}}>{"< $5K>"}</div>
                                <div className="px-2 py-1 mx-2 my-2 rounded-2 formMiniLabels" style={{display:"inline"}}>{"$5K to $10K"}</div>
                                <div className="px-2 py-1 mx-2 my-2 rounded-2 formMiniLabels" style={{display:"inline"}}>{"$10K to $20K"}</div>
                                <div className="px-2 py-1 mx-2 my-2 rounded-2 formMiniLabels" style={{display:"inline"}}>{"> $20K"}</div>
                            </div>
                            <div className="my-3">
                                <label htmlFor="aboutProject" hidden >About Project</label>
                                {/* <input type="text" className="border-0 border-bottom rounded-0 px-0 py-3 fs-5 bg-transparent form-control" placeholder="Your Email" /> */}
                                <textarea name="aboutProject" required className="border-0 border-bottom rounded-0 px-0 py-3 fs-5 bg-transparent form-control" placeholder="Tell us about your Project"></textarea>
                            </div>
                            <div className="my-3">
                                <label htmlFor="file" hidden>File</label>
                                <input type="text" name="file" className="border-0 border-bottom rounded-0 px-0 py-3 fs-5 bg-transparent form-control" placeholder="Your file URL (Optional)" />
                            </div>
                            
                            <button className='bg-transparent border-0 p-0 mt-4 mb-5'>
                                <div className='text-nowrap bg-black border rounded text-light px-3 py-2' style={{width:"fit-content"}}>
                                    Send Request
                                </div>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )

}

export default ContactUsOverlay
