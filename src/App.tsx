import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";
import Dashboard from "./pages/Dashboard";
import DashboardHome from "./pages/dashboard/DashboardHome";
import Blog from "./pages/dashboard/Blog";
import Projects from "./pages/dashboard/Projects";
import { ProtectedRoute } from "./components/ProtectedRoute";
import Skills from "./pages/dashboard/Skills";
import Education from "./pages/dashboard/Education";
import Experience from "./pages/dashboard/Experience";
import CV from "./pages/dashboard/CV";
import Setting from "./pages/dashboard/Setting";
import Certificate from "./pages/dashboard/Certificate";
import RenderBlog from "./components/RenderBlog";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/blog/:id" element={<RenderBlog />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardHome />} />
        <Route path="blog" element={<Blog />} />
        <Route path="projects" element={<Projects />} />
        <Route path="skills" element={<Skills />} />
        <Route path="education" element={<Education />} />
        <Route path="certificate" element={<Certificate />} />
        <Route path="experience" element={<Experience />} />
        <Route path="cv" element={<CV />} />
        <Route path="settings" element={<Setting />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
