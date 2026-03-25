import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 1. Main Footer Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-8">
          
          {/* Section A: About & Logo */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-blue-400">DYNAMICS-360</h2>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Connecting you with the best local events, workshops, and festivals in your city. Discover your next experience with us.
            </p>
          </div>

          {/* Section B: Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Home</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Events</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          {/* Section C: Contact Info (Based on Dynamics 360 Email) */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-white">Contact Info</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="flex items-start">
                <span className="text-blue-400 mr-2">📍</span>
                <span>404, 5th Floor, Golden Heights, Business Square, Block C, Gulberg Greens, Islamabad.</span>
              </li>
              <li className="flex items-center">
                <span className="text-blue-400 mr-2">📧</span>
                <a href="mailto:hr@dynamics360.net" className="hover:text-blue-400 transition-colors">hr@dynamics360.net</a>
              </li>
              <li className="flex items-center">
                <span className="text-blue-400 mr-2">📞</span>
                <span>+92 339 411 1994</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 2. Bottom Copyright Section */}
        <div className="border-t border-gray-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs text-center">
          <p>© {currentYear} Dynamics360 Case Study. All rights reserved.</p>
          <p className="mt-2 md:mt-0 italic">Designed & Developed by Salman Khan</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;