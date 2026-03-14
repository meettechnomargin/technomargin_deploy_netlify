import BlogDetailImage from '../image/blogs/blogDetailImage.png'
import { useParams } from 'react-router-dom'

const BlogsDetail = ({blogs}) => {
    const {id} = useParams();
    const blog = blogs.find(blog => ((blog.id).toString() === id));

    const formattedContent = blog.content
        .replaceAll('{BlogDetailImage}', BlogDetailImage)
        .replaceAll('className=', 'class=');

  return (
    <div className='container my-5 pt-5' dangerouslySetInnerHTML={{__html: formattedContent}}>
      
    </div>
  )
}

export default BlogsDetail
