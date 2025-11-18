import React, { useState } from 'react';
import { Search, Globe, Menu, User } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <div className="text-2xl font-bold text-airbnb-red">airbnb</div>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex border border-gray-300 rounded-full shadow-sm hover:shadow-md transition-shadow duration-200">
            <button className="px-4 text-sm font-medium"> anywhere </button>
            <div className="border-l border-gray-300 h-6 self-center"></div>
            <button className="px-4 text-sm text-gray-500"> Any week </button>
            <div className="border-l border-gray-300 h-6 self-center"></div>
            <button className="px-4 text-sm text-gray-500 flex items-center">
              Add guests
              <div className="bg-airbnb-red text-white rounded-full p-2 ml-2">
                <Search className="h-4 w-4" />
              </div>
            </button>
          </div>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            <button className="hidden md:block text-sm font-medium"> Become a Host </button>
            <button className="p-2 rounded-full hover:bg-gray-100">
              <Globe className="h-5 w-5" />
            </button>
            <div className="relative">
              <button 
                className="flex items-center space-x-2 border border-gray-300 rounded-full p-2 hover:shadow-md transition-shadow"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <Menu className="h-5 w-5" />
                <User className="h-5 w-5" />
              </button>
              
              {isMenuOpen && (
                <div className="absolute right-0 mt-2 w-60 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                  <div className="px-4 py-2 hover:bg-gray-100 cursor-pointer"> Sign up </div>
                  <div className="px-4 py-2 hover:bg-gray-100 cursor-pointer"> Log in </div>
                  <hr className="my-2" />
                  <div className="px-4 py-2 hover:bg-gray-100 cursor-pointer"> Host your home </div>
                  <div className="px-4 py-2 hover:bg-gray-100 cursor-pointer"> Host an experience </div>
                  <div className="px-4 py-2 hover:bg-gray-100 cursor-pointer"> Help </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;