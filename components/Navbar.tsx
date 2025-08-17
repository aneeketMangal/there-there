'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  
  // Determine if we're on the homepage
  const isHomePage = pathname === '/'
  
  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/projects', label: 'Projects' },
    { href: '/contact', label: 'Contact' },
  ]

  // Adaptive styling based on page and scroll position
  const getNavbarClasses = () => {
    if (isHomePage && !scrolled) {
      return "fixed top-0 w-full glass z-50 border-b border-white/10"
    } else {
      return "fixed top-0 w-full bg-white/95 backdrop-blur-md z-50 border-b border-gray-200 shadow-sm"
    }
  }

  const getTextClasses = () => {
    if (isHomePage && !scrolled) {
      return "text-white"
    } else {
      return "text-gray-900"
    }
  }

  const getLinkClasses = () => {
    if (isHomePage && !scrolled) {
      return "text-white/80 hover:text-white"
    } else {
      return "text-gray-600 hover:text-gray-900"
    }
  }

  const getButtonClasses = () => {
    if (isHomePage && !scrolled) {
      return "glass-dark px-6 py-3 rounded-xl font-semibold text-white hover:bg-white/20 transition-all duration-300"
    } else {
      return "bg-gray-900 hover:bg-gray-800 px-6 py-3 rounded-xl font-semibold text-white transition-all duration-300"
    }
  }

  const getMobileButtonClasses = () => {
    if (isHomePage && !scrolled) {
      return "text-white/80 hover:text-white focus:outline-none focus:text-white"
    } else {
      return "text-gray-600 hover:text-gray-900 focus:outline-none focus:text-gray-900"
    }
  }

  const getBorderClasses = () => {
    if (isHomePage && !scrolled) {
      return "border-white/10"
    } else {
      return "border-gray-200"
    }
  }

  return (
    <nav className={getNavbarClasses()}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`text-2xl font-display font-black ${getTextClasses()}`}
            >
              Nirman
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`${getLinkClasses()} transition-colors duration-200 font-medium text-lg ${
                  pathname === item.href ? (isHomePage && !scrolled ? 'text-white' : 'text-gray-900 font-semibold') : ''
                }`}
              >
                {item.label}
              </Link>
            ))}
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={getButtonClasses()}
            >
              Get Started
            </motion.button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={getMobileButtonClasses()}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className={`md:hidden border-t ${getBorderClasses()}`}
            >
              <div className="px-2 pt-4 pb-6 space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block px-3 py-3 ${getLinkClasses()} transition-colors duration-200 text-lg ${
                      pathname === item.href ? (isHomePage && !scrolled ? 'text-white' : 'text-gray-900 font-semibold') : ''
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="px-3 py-2">
                  <button className={`w-full ${getButtonClasses()}`}>
                    Get Started
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}
