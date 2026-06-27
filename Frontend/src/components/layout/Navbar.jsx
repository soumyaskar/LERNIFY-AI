import { useState } from "react";
import { Link,useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Navbar(){
    const[menuOpen,setMenuOpen] = useState(false);
    const navigate= useNavigate();

    const navLinks= [
        {label: 'courses', path: '/courses'},
        {label:'subjects', path:'/subjects'},
        {label:'Benifits', path:'/Benifit'},
        {label:'Testimonials', path:'/Testimonials'},
    ]
    return (
         <nav className="w-full bg-white border-b border-gray-100 px-6 py-3 flex items-center justify-between sticky top-0 z-50">

      {/* Logo */}
      <Link to="/" className="flex items-center gap-2">
        <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-sm">L</span>
        </div>
        <span className="text-gray-900 font-semibold text-lg">Learnify AI</span>
      </Link>

      {/* Desktop Nav Links */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <Link
            key={link.label}
            to={link.path}
            className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </div>

      {/* Desktop Right Buttons */}
      <div className="hidden md:flex items-center gap-4">
        <button
          onClick={() => navigate('/login')}
          className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors"
        >
          Log in
        </button>
        <button
          onClick={() => navigate('/signup')}
          className="bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium px-5 py-2 rounded-lg transition-colors"
        >
          Get Started Free
        </button>
      </div>

      {/* Mobile Hamburger */}
      <button
        className="md:hidden text-gray-600"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4 md:hidden shadow-sm">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className="text-gray-600 hover:text-gray-900 text-sm font-medium"
            >
              {link.label}
            </Link>
          ))}
          <hr className="border-gray-100" />
          <button
            onClick={() => { navigate('/login'); setMenuOpen(false) }}
            className="text-gray-600 text-sm font-medium text-left"
          >
            Log in
          </button>
          <button
            onClick={() => { navigate('/signup'); setMenuOpen(false) }}
            className="bg-purple-600 text-white text-sm font-medium px-5 py-2 rounded-lg w-full"
          >
            Get Started Free
          </button>
        </div>
      )}
    </nav>
    )
}
