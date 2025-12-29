import Contact from '../components/Contact';
import Footer from '../components/Footer';
import Wapper from '../components/Wapper';
import { BlogProvider } from '../providers/BlogProvider';
import { SkillProvider } from '../providers/SkillProvider';
import BlogPage from './BlogPage';
import ProjectPage from './ProjectPage';
import SkillPage from './SkillPage';

 function LandingPage() {
  return (
    <>
    <SkillProvider>
      <BlogProvider>
    <Wapper />
    <BlogPage />
    <SkillPage />
    <ProjectPage />
    <Contact />
    </BlogProvider>
    <Footer />
    </SkillProvider>
    </>
  )
}
export default LandingPage;