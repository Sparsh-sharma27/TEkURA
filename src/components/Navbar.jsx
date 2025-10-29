import React, { useState, useRef } from 'react' // <--- Import useRef
import { Link, NavLink } from 'react-router-dom'
import Logo from './Logo.jsx'
import EcommerceSolutions from '../pages/EcommerceSolutions.jsx'
import DigitalSolutions from '../pages/DigitalSolutions.jsx'

const NavItem = ({ to, children }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `px-3 py-2 rounded-xl text-sm font-bold transition ${
        isActive ? 'text-primary-700 bg-primary-50' : 'text-slate-700 hover:text-primary-700'
      }`
    }
  >
    {children}
  </NavLink>
)

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState(null) // null, 'ecommerce', 'digital'
  const [openMobileMenu, setOpenMobileMenu] = useState(false)
  
  // 1. Use a ref to store the timeout ID
  const closeTimeoutRef = useRef(null) 

  // 2. Function to handle opening (and clearing any pending close)
  const handleMouseEnter = (dropdownName) => {
    // Clear any pending timeout when hovering back over
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current)
      closeTimeoutRef.current = null
    }
    setOpenDropdown(dropdownName)
  }

  // 3. Function to handle delayed closing
  const handleMouseLeave = () => {
    // Set a delay (e.g., 200ms) before closing the dropdown
    closeTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null)
    }, 200) // Adjust the 200ms delay if needed
  }

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-slate-200">
      <div className="container flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-3">
          <Logo />
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-1 font-bold">
          <NavItem to="/">Home</NavItem>
          <NavItem to="/about">About</NavItem>

          {/* Ecommerce Solutions Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter('ecommerce')} // <--- Use new function
            onMouseLeave={handleMouseLeave} // <--- Use new function
          >
            <span className="px-3 py-2 text-sm font-bold text-slate-700 hover:text-primary-700 cursor-pointer">
              Ecommerce Solutions
            </span>
            {openDropdown === 'ecommerce' && (
              <div className="absolute top-full left-0 mt-1 w-60 bg-white shadow-lg rounded-lg z-50">
                <EcommerceSolutions />
              </div>
            )}
          </div>

       {/* Digital Services Dropdown */}
           {/* <div
            className="relative"
            onMouseEnter={() => handleMouseEnter('digital')} // <--- Use new function
            onMouseLeave={handleMouseLeave} // <--- Use new function
          >
            <span className="px-3 py-2 text-sm font-bold text-slate-700 hover:text-primary-700 cursor-pointer">
              Digital Services
            </span>
            {openDropdown === 'digital' && (
              <div className="absolute top-full left-0 mt-1 w-60 bg-white shadow-lg rounded-lg z-50">
                <DigitalSolutions />
              </div>
            )}
          </div> */}

{/*           <NavItem to="/services">Web Solution</NavItem> */}
{/*           <NavItem to="/products">Products</NavItem> */}
          <NavItem to="/contact">Contact</NavItem>
        </nav>

        {/* Desktop Button */}
        <div className="hidden md:flex items-center gap-3">
          <Link to="/contact" className="btn btn-primary">Get a Quote</Link>
        </div>
 {/* Mobile Menu Toggle */}
        <button
          className="md:hidden inline-flex items-center justify-center p-2 rounded-xl border border-slate-300"
          onClick={() => setOpenMobileMenu(v => !v)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {openMobileMenu && (
        <div className="md:hidden border-t border-slate-200">
          <div className="container py-3 flex flex-col gap-2">
            <NavItem to="/">Home</NavItem>
            <NavItem to="/about">About</NavItem>
            <NavItem to="/WebSolutions">Web Solutions</NavItem>
            <NavItem to="/products">Products</NavItem>
            <NavItem to="/contact">Contact</NavItem>
            <Link to="/contact" className="btn btn-primary w-full">Get a Quote</Link>
          </div>
        </div>
      )}
    </header>
  )
}