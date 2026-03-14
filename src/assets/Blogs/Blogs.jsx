import Hero from "./Hero"
import AboutUs from "./AboutUs"
import BlogContent from "./BlogContent"

const Blogs = ({blogs}) => {
  return (
    <>
        <Hero/>
        <AboutUs/>
        <BlogContent blogs={blogs}/>
    </>
  )
}

export default Blogs
