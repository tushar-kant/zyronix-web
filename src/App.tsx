import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/footer/Footer';
import Chatbot from './components/Chatbot';
import HeroSection from './components/HeroSection';
import Movingtext from './components/Movingtext';
import ServicesSection from './components/ServicesSection';
import TabsSection from './components/TabsSection';
import AboutUs from './components/pages/AboutUs';  // Import AboutUs component
import ContactUs from './components/pages/ContactUs';  // Import ContactUs component
import NewsletterSignup from './components/footer/NewsletterSignup';
import Projects from './components/projects/Projects';
import Showcasehub from './components/projects/Showcasehub';
import NodejsSnippet from './components/projects/NodejsSnippet';
// import LinkTree from './components/pages/LinkTree';

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Home Route */}
        <Route 
          path="/" 
          element={
            <>
              <HeroSection />
              <Movingtext />
              <ServicesSection />
              <TabsSection />
              <Chatbot />
              {/* <LinkTree /> */}
              <NewsletterSignup />
            </>
          } 
        />

        {/* Alias Home Route */}
        <Route path="/home" element={<Navigate to="/" />} />

        {/* About Us Route */}
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/showcasehub" element={<Showcasehub />} /> {/* Add route for project details */}
        <Route path="/projects/nodejs-snippet" element={<NodejsSnippet />} />



        {/* Catch-all Route - Redirects invalid URLs to Home */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      <Footer />
    </Router>
  );
}
