import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                🐧
              </div>
              <span className="ml-2 text-xl font-bold">Penguin Pros</span>
            </div>
            <p className="mt-4 text-gray-300 max-w-md">
              Professional services delivered with the precision and care of our penguin team. 
              We're committed to excellence in every service we provide.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              <li><Link to="/" className="text-gray-300 hover:text-white">Home</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-white">Services</Link></li>
              <li><Link to="/plans" className="text-gray-300 hover:text-white">Plans</Link></li>
              <li><Link to="/booking" className="text-gray-300 hover:text-white">Booking</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider">Contact</h3>
            <ul className="mt-4 space-y-2">
              <li className="text-gray-300">123 Penguin Avenue</li>
              <li className="text-gray-300">Iceberg City, IC 12345</li>
              <li className="text-gray-300">info@penguinpros.com</li>
              <li className="text-gray-300">+1 (555) 123-PROS</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-700">
          <p className="text-gray-300 text-sm text-center">
            &copy; 2024 Penguin Pros. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;