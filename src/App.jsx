import ContactUsOverlay from './assets/ContactUsOverlay/ContactUsOverlay'
import Header from './Header'
import Home from './assets/Home/Home'
import About from './assets/AboutUs/About'
import Service from './assets/Service/Service'
import Work from './assets/Work/Work'
import Blogs from './assets/Blogs/Blogs'
import FAQs from './assets/FAQs/FAQmain'
import Footer from './Footer'
import ContactUs from './assets/ContactUs/ContactUs'
import BlogsDetail from './assets/Blogs/BlogsDetail'
import "./assets/css/App.scss"
import {Route, Routes, useNavigate} from "react-router-dom"
import { useState, useEffect } from 'react'
import ScrollToTop from './scrollToTop'

function App() {
  const [blogs, setBlogs] = useState([]);
  const API_URL = "http://localhost:2006/blogs";

  useEffect(() => {
    const fetchBlogs = async () => {
      try{
        const response = await fetch(API_URL);
        if(!response.ok) throw Error("Did not Receive Expected Data");
        const data = await response.json();
        setBlogs(data);
      }catch(err){
        console.log(err)
      }
    }

    fetchBlogs();
  }, [])

  return (
    <div>
    <ScrollToTop/>
      <ContactUsOverlay/>
      <Header/>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/about-us" element={<About/>} />
          <Route path="/service" element={<Service/>} />
          <Route path="/work" element={<Work/>} />
          <Route path="/blogs" element={<Blogs blogs={blogs}/>} />
          <Route path="/faqs" element={<FAQs/>} />
          <Route path="/contact-us" element={<ContactUs/>} />
          <Route path="/blogs-detail/:id" element={<BlogsDetail blogs={blogs}/>} />
        </Routes>
      <Footer/>
    </div>
  )
}

export default App
