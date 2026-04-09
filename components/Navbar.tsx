'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Desktop Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-navy-900/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <a href="#" className="font-space text-xl font-bold gradient-text">
              ROYALSFLOW
            </a>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-300 hover:text-white transition-colors">
                Features
              </a>
              <a href="#use-cases" className="text-gray-300 hover:text-white transition-colors">
                Use Cases
              </a>
              <a href="#faq" className="text-gray-300 hover:text-white transition-colors">
                FAQ
              </a>
              <button className="btn-primary text-sm py-2 px-4">
                Start Free
              </button>
            </div>
            
            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-white"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-40 bg-navy-900 transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col items-center justify-center h-full gap-8">
          <a 
            href="#hero" 
            className="text-2xl font-space font-semibold"
            onClick={() => setIsOpen(false)}
          >
            Home
          </a>
          <a 
            href="#features" 
            className="text-2xl font-space font-semibold"
            onClick={() => setIsOpen(false)}
          >
            Features
          </a>
          <a 
            href="#use-cases" 
            className="text-2xl font-space font-semibold"
            onClick={() => setIsOpen(false)}
          >
            Use Cases
          </a>
          <a 
            href="#faq" 
            className="text-2xl font-space font-semibold"
            onClick={() => setIsOpen(false)}
          >
            FAQ
          </a>
          <button className="btn-primary text-lg px-8 py-3" onClick={() => setIsOpen(false)}>
            Start Free
          </button>
        </div>
      </div>
    </>
  )
}
