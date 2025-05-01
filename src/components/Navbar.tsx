
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-purple-700 text-white shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 font-bold text-xl text-white">
              CSI Learning & Innovation
            </Link>
          </div>
          
          {/* Desktop menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-4">
              <Link to="/" className="hover:text-purple-200 px-3 py-2 rounded-md text-sm font-medium">
                Home
              </Link>
              <Link to="/events" className="hover:text-purple-200 px-3 py-2 rounded-md text-sm font-medium">
                Events
              </Link>
              <Link to="/login">
                <Button variant="outline" className="bg-white text-purple-700 hover:bg-purple-100">
                  Login
                </Button>
              </Link>
            </div>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-purple-200 focus:outline-none"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" className="hover:bg-purple-800 block px-3 py-2 rounded-md text-base font-medium" 
              onClick={() => setIsOpen(false)}>
              Home
            </Link>
            <Link to="/events" className="hover:bg-purple-800 block px-3 py-2 rounded-md text-base font-medium"
              onClick={() => setIsOpen(false)}>
              Events
            </Link>
            <Link to="/login" className="block px-3 py-2 rounded-md text-base font-medium"
              onClick={() => setIsOpen(false)}>
              <Button className="w-full bg-white text-purple-700 hover:bg-purple-100">
                Login
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
