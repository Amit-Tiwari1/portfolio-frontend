import Blog from '../components/Blog';
import { BlogProvider } from '../providers/BlogProvider';

 function BlogPage() {
  return (
    <BlogProvider>
    <Blog />
    </BlogProvider>
  )
}


export default BlogPage;
