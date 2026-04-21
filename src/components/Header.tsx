import { useState } from 'react';
import { Menu, X, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img 
            src="2026-04-20 (26).png"
            alt="LinkedIn Logo"
            className="h-12 w-auto object-contain"
          />
         <span className="text-lg font-medium text-gray-800 hidden sm:block">
  LinkedIn <span className="text-[#0A66C2]">Talent Solutions</span>
</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-gray-700 hover:text-[#0A66C2] transition">Home</Link>
          <a href="#services" className="text-gray-700 hover:text-[#0A66C2] transition">Services</a>
          <a href="#process" className="text-gray-700 hover:text-[#0A66C2] transition">Process</a>
          <a href="#industries" className="text-gray-700 hover:text-[#0A66C2] transition">Industries</a>
          <Link to="/contact" className="text-gray-700 hover:text-[#0A66C2] transition">Contact</Link>

          {/* Button */}
          <Link 
            to="/company-request" 
            className="bg-[#0A66C2] text-white px-4 py-2 rounded-full hover:bg-[#004182] transition"
          >
            Submit Hiring Mandate
          </Link>

          {/* LinkedIn Icon */}
          {/* <a
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0A66C2] hover:text-[#004182] transition"
          >
            <Linkedin size={22} />
          </a> */}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 hover:bg-blue-100 rounded-lg transition"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="px-4 py-4 flex flex-col gap-4">
            <Link to="/" className="text-gray-700 hover:text-[#0A66C2]" onClick={() => setIsOpen(false)}>Home</Link>
            <a href="#services" className="text-gray-700 hover:text-[#0A66C2]" onClick={() => setIsOpen(false)}>Services</a>
            <a href="#process" className="text-gray-700 hover:text-[#0A66C2]" onClick={() => setIsOpen(false)}>Process</a>
            <a href="#industries" className="text-gray-700 hover:text-[#0A66C2]" onClick={() => setIsOpen(false)}>Industries</a>
            <Link to="/contact" className="text-gray-700 hover:text-[#0A66C2]" onClick={() => setIsOpen(false)}>Contact</Link>

            <Link
              to="/company-request"
              className="bg-[#0A66C2] text-white text-center px-4 py-2 rounded-full hover:bg-[#004182]"
              onClick={() => setIsOpen(false)}
            >
              Submit Hiring Mandate
            </Link>

            {/* LinkedIn Icon Mobile */}
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[#0A66C2] hover:text-[#004182]"
            >
              <Linkedin size={20} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}