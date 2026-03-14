import logo from "./assets/image/logo_name.jpeg"
import { FaBars } from 'react-icons/fa';
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div className="container-fluid position-fixed py-3 bg-white shadow z-3" style={{top:"0px"}}>
        <div className="container">
            <nav className="navbar navbar-expand-lg">
                <div className="container-fluid">
                    <Link to="/" className="navbar-brand" style={{textDecoration:"none"}}>
                        <img src={logo} className='logoSize'  alt="LOGO"/>
                    </Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
                        data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                        aria-expanded="false" aria-label="Toggle navigation">
                        <i className="fa-solid fa-bars fs-2"><FaBars/></i>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <div className="w-100 flexStyle" >
                            <div className="w-100 flexStyle" >
                                <div>
                                    <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-4">
                                        <li className="nav-item">
                                            <Link to="/" className="nav-link blackColor">Home</Link>
                                        </li>
                                        <li className="nav-item">
                                            <Link to="/about-us" className="nav-link blackColor">About</Link>
                                        </li>
                                        <li className="nav-item">
                                            <Link to="/service" className="nav-link blackColor">Service</Link>
                                        </li>
                                        <li className="nav-item">
                                            <Link to="/work" className="nav-link blackColor">Work</Link>
                                        </li>
                                        <li className="nav-item">
                                            <Link to="/blogs" className="nav-link blackColor">Blogs</Link>
                                        </li>
                                        <li className="nav-item">
                                            <Link to="/faqs" className="nav-link blackColor">FAQs</Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div>
                                <Link to="/contact-us" ><button className='text-nowrap bg-black border rounded text-light px-3 py-2'>Contact Us</button></Link>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </div>
    </div>
  )
}

export default Header
