import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {  faTwitter, faInstagram, faLinkedin, faGithub } from '@fortawesome/free-brands-svg-icons';

const Footer = () => {
  return (
    <footer className="bg-dark-900 text-white py-8">
      {/* <NewsletterSignup /> */}

      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <h3 className="text-2xl font-bold">Zyronix Innovations</h3>
            <p className="mt-2 text-gray-300">
              Innovative Tech Solutions for Tomorrow's Challenges.
            </p>
            <div className="flex justify-center md:justify-start space-x-4 mt-4">
            
              <a href="https://www.linkedin.com/company/zyronix/" target="_blank" rel="noopener noreferrer" className="hover:text-[#5046e6] transition-colors">
                <FontAwesomeIcon icon={faTwitter} className="text-xl" />
              </a>
              <a href="https://www.linkedin.com/company/zyronix/" target="_blank" rel="noopener noreferrer" className="hover:text-[#5046e6] transition-colors">
                <FontAwesomeIcon icon={faInstagram} className="text-xl" />
              </a>
              <a href="https://www.linkedin.com/company/zyronix/" target="_blank" rel="noopener noreferrer" className="hover:text-[#5046e6] transition-colors">
                <FontAwesomeIcon icon={faLinkedin} className="text-xl" />
              </a>
              <a href="https://www.linkedin.com/company/zyronix/" target="_blank" rel="noopener noreferrer" className="hover:text-[#5046e6] transition-colors">
                <FontAwesomeIcon icon={faGithub} className="text-xl" />
              </a>
            </div>
          </div>
          <div className="text-center md:text-right">
            <h4 className="text-xl font-semibold">Quick Links</h4>
            <ul className="mt-2 space-y-2">
              <li><a href="#" className="hover:text-[#5046e6] transition-colors">Home</a></li>
              <li><a href="#" className="hover:text-[#5046e6] transition-colors">Services</a></li>
              <li><a href="#" className="hover:text-[#5046e6] transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-[#5046e6] transition-colors">Contact</a></li>
            </ul>
          </div>
          <div className="text-center md:text-right">
            <h4 className="text-xl font-semibold">Contact Us</h4>
            <p className="mt-2 text-gray-300">zyronixinnovations@gmail.com</p>
            <p className="mt-1 text-gray-300">_____</p>
          </div>
        </div>
        <div className="text-center text-gray-500">
          <p>&copy; 2024 Zyronix Innovations. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
