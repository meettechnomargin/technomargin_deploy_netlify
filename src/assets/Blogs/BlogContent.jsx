import blogImage from "../image/blogs/BlogImage.png"
import { Link } from "react-router-dom"

const BlogContent = ({blogs}) => {
  return (
    <div className="container my-5">
        <div className="row mt-5">
      
            {blogs.map(blog => (
                <div key={blog.id} className="col-md-6 col-sm-12">
                    <Link to={`/blogs-detail/${blog.id}`} style={{textDecoration:"none", color:"black"}}>
                        <div className="mx-2 my-3">
                            <img src={blogImage} alt="Image" className="object-fit-cover w-100 rounded-4"/>
                            <div className="fs-5 ms-3">
                            <p className="fw-semibold">{blog.title}</p>
                            <p style={{textDecoration: "Underline"}}>Read more...</p>
                            </div>
                        </div>
                    </Link>
                </div>
            ))}

            {/* <div className="col-md-6 col-sm-12">
                <div className="mx-2 my-3">
                    <img src={blogImage} alt="" className="object-fit-cover w-100 rounded-4"/>
                    <div className="fs-5 ms-3">
                    <p className="fw-semibold">Effective Strategies for Starting an Online Store...</p>
                    <p style={{textDecoration: "Underline"}}>Read more...</p>
                    </div>
                </div>
            </div>
            <div className="col-md-6 col-sm-12">
                <div className="mx-2 my-3">
                    <img src={blogImage} alt="" className="object-fit-cover w-100 rounded-4"/>
                    <div className="fs-5 ms-3">
                    <p className="fw-semibold">Successful Home Decoration Shopify Website</p>
                    <p style={{textDecoration: "Underline"}}>Read more...</p>
                    </div>
                </div>
            </div>
            <div className="col-md-6 col-sm-12">
                <div className="mx-2 my-3">
                    <img src={blogImage} alt="" className="object-fit-cover w-100 rounded-4"/>
                    <div className="fs-5 ms-3">
                    <p className="fw-semibold">What Are E-Commerce Stores That Use Drop...</p>
                    <p style={{textDecoration: "Underline"}}>Read more...</p>
                    </div>
                </div>
            </div>
            <div className="col-md-6 col-sm-12">
                <div className="mx-2 my-3">
                    <img src={blogImage} alt="" className="object-fit-cover w-100 rounded-4"/>
                    <div className="fs-5 ms-3">
                    <p className="fw-semibold">Ultimate Guide to Launching and Growing Your...</p>
                    <p style={{textDecoration: "Underline"}}>Read more...</p>
                    </div>
                </div>
            </div>
            <div className="col-md-6 col-sm-12">
                <div className="mx-2 my-3">
                    <img src={blogImage} alt="" className="object-fit-cover w-100 rounded-4"/>
                    <div className="fs-5 ms-3">
                    <p className="fw-semibold">The Rise of Shopify Food & Beverage...</p>
                    <p style={{textDecoration: "Underline"}}>Read more...</p>
                    </div>
                </div>
            </div>
            <div className="col-md-6 col-sm-12">
                <div className="mx-2 my-3">
                    <img src={blogImage} alt="" className="object-fit-cover w-100 rounded-4"/>
                    <div className="fs-5 ms-3">
                    <p className="fw-semibold">Building a Thriving Clothing Store on Shopify:...</p>
                    <p style={{textDecoration: "Underline"}}>Read more...</p>
                    </div>
                </div>
            </div>
            <div className="col-md-6 col-sm-12">
                <div className="mx-2 my-3">
                    <img src={blogImage} alt="" className="object-fit-cover w-100 rounded-4"/>
                    <div className="fs-5 ms-3">
                    <p className="fw-semibold">Gadget Gear Hub: Your Ultimate Destination for...</p>
                    <p style={{textDecoration: "Underline"}}>Read more...</p>
                    </div>
                </div>
            </div>
            <div className="col-md-6 col-sm-12">
                <div className="mx-2 my-3">
                    <img src={blogImage} alt="" className="object-fit-cover w-100 rounded-4"/>
                    <div className="fs-5 ms-3">
                    <p className="fw-semibold">Step Into Success: How to Run a...</p>
                    <p style={{textDecoration: "Underline"}}>Read more...</p>
                    </div>
                </div>
            </div> */}
    
        </div>
    </div>
  )
}

export default BlogContent
