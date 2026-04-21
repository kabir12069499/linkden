import { Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-blue-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-2">LinkedIn Talent Solution</h3>
            <p className="text-blue-200">Executive Search. Delivered.</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <Link to="/" className="text-blue-200 hover:text-white transition-colors">Home</Link>
              <a href="#services" className="text-blue-200 hover:text-white transition-colors">Services</a>
              <a href="#process" className="text-blue-200 hover:text-white transition-colors">Process</a>
              <a href="#industries" className="text-blue-200 hover:text-white transition-colors">Industries</a>
              <Link to="/contact" className="text-blue-200 hover:text-white transition-colors">Contact</Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="flex flex-col gap-2">
              <p className="text-blue-200">contact@linkedintalentsolution.com</p>
              <p className="text-blue-200">+91 98765 43210</p>
              <p className="text-blue-200">Mumbai | Delhi | Bangalore</p>
              <a href="#" className="inline-flex items-center gap-2 text-blue-200 hover:text-white transition-colors w-fit">
                <Linkedin size={20} />
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-blue-800 pt-8 text-center text-blue-200">
          <p>© 2025 LinkedIn Talent Solution. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
