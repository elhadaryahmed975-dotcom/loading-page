import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {

  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className='bg-white shadow-xl rounded-tl-2xl border py-6'>
        <div className='w-[85%] mx-auto'>

          {/* Top bar */}
          <div className='flex items-center justify-between'>

            {/* Logo */}
            <div className='flex items-center gap-3'>
              <i className="fa-solid fa-burger text-xl md:text-3xl"></i>
              <Link to="/" className='text-xl md:text-3xl text-yellow-600'>
                Savory Bites
              </Link>
            </div>

            {/* Desktop menu */}
            <ul className='hidden md:flex items-center gap-6'>
              <li>
                {/* <NavLink  to="/about"  className="text-xl md:text-2xl">
                 
                </NavLink> */}
                <a href="#about"className="text-xl md:text-2xl">About</a>
              </li>
              <li>
                {/* <NavLink href="#menue" to="/menu" className="text-xl md:text-2xl">
                 
                </NavLink> */}

                <a href="#menue" className="text-xl md:text-2xl">Menu</a>
              </li>
              <li>
                {/* <NavLink href="#Contact" to="/contact" className="text-xl md:text-2xl">
                  
                </NavLink> */}
                <a href="#Contact" className="text-xl md:text-2xl">Contact</a>
              </li>
            </ul>

            {/* Mobile button */}
            <button
              className='md:hidden text-2xl'
              onClick={() => setOpen(!open)}
            >
              ☰
            </button>
          </div>

          {/* Mobile menu */}
          {open && (
            <ul className='md:hidden mt-6 flex flex-col w-full  items-center gap-4 border-t pt-4'>
              <li>
                {/* <NavLink  href="#about" to="/about"  onClick={() => setOpen(false)}>
                  About
                </NavLink> */}
                 <a href="#about"className="text-xl md:text-2xl">About</a>
              </li>
              <li>
                {/* <NavLink href="#menue" to="/menu"  onClick={() => setOpen(false)}>
                  Menu
                </NavLink> */}
                <a href="#menue" className="text-xl md:text-2xl">Menu</a>
              </li>
              <li>
                {/* <NavLink  href="#Contact"  to="/contact"  onClick={() => setOpen(false)}>
                  Contact
                </NavLink> */}
               <a href="#Contact" className="text-xl md:text-2xl">Contact</a>

              </li>
            </ul>
          )}

        </div>
      </nav>
    </>
  )
}
