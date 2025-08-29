import { useState } from 'react';
import { Link } from 'react-router-dom'; // Import Link from react-router-dom

const Navbar = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-dark text-white shadow-lg fixed top-0 left-0 w-full z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-semibold">
          <Link to="/" className="text-[#5046e6] hover:text-[#3d3b9f] transition-colors">
            Zyronix
          </Link>
        </div>

        {/* Menu Icon for Mobile */}
        <button
          className="md:hidden text-white text-3xl focus:outline-none"
          onClick={toggleMenu}
        >
          {isOpen ? '✖' : '☰'}
        </button>

        {/* Navigation Links for Desktop */}
        <div className="hidden md:flex md:items-center md:space-x-6">
          <Link to="/home" className="px-4 py-2 text-lg hover:text-[#5046e6] transition-colors">Home</Link>
          <Link to="/about" className="px-4 py-2 text-lg hover:text-[#5046e6] transition-colors">About</Link>
          <Link to="/projects" className="px-4 py-2 text-lg hover:text-[#5046e6] transition-colors">projects</Link>
          <Link to="/contact" className="px-4 py-2 text-lg hover:text-[#5046e6] transition-colors">Contact</Link>
          <Link
            to="mailto:showcasehub.tech@gmail.com"
            className="px-6 py-3 bg-[#5046e6] text-white font-semibold rounded-lg shadow-lg hover:bg-[#3d3b9f] transition-colors"
          >
            Request Consultation
          </Link>
        </div>

        {/* Background Overlay */}
        <div
          className={`fixed inset-0 bg-black bg-opacity-50 z-30 transition-opacity duration-300 ease-in-out ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'} md:hidden`}
          onClick={toggleMenu}
        ></div>

        {/* Sidebar Menu for Mobile */}
        <div className={`fixed top-0 right-0 h-full w-64 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300 ease-in-out z-40 md:hidden`} style={{ background: 'linear-gradient(135deg, #5046e6, #3d3b9f)' }}>
          <div className="flex flex-col p-6 space-y-4 relative">
            {/* Close Button */}
            <button
              className="absolute top-4 right-4 text-white text-2xl focus:outline-none"
              onClick={toggleMenu}
            >
              ✖
            </button>

            <Link to="/home" className="block px-4 py-2 text-lg text-white hover:text-[#ddd] transition-colors">Home</Link>
            <Link to="/about" className="block px-4 py-2 text-lg text-white hover:text-[#ddd] transition-colors">About</Link>
            <Link to="/projects" className="block px-4 py-2 text-lg text-white hover:text-[#ddd] transition-colors">Projects</Link>
            <Link to="/contact" className="block px-4 py-2 text-lg text-white hover:text-[#ddd] transition-colors">Contact</Link>
            <Link
              to="mailto:showcasehub.tech@gmail.com"
              className="block mt-4 px-6 py-3 bg-white text-[#5046e6] font-semibold rounded-lg shadow-lg hover:bg-[#f0f0f0] transition-colors"
            >
              Request Consultation
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
