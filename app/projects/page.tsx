'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'TechStartup Landing',
      description: 'Modern SaaS landing page with conversion optimization and AI chatbot integration.',
      tech: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'TypeScript'],
      category: 'SaaS',
      image: '/projects/project1.jpg',
      liveUrl: '#',
      featured: true,
    },
    {
      id: 2,
      title: 'E-commerce Platform',
      description: 'Full-featured online store with payment integration and inventory management.',
      tech: ['React', 'Node.js', 'Stripe', 'MongoDB'],
      category: 'E-commerce',
      image: '/projects/project2.jpg',
      liveUrl: '#',
      featured: true,
    },
    {
      id: 3,
      title: 'Restaurant Website',
      description: 'Beautiful restaurant website with online ordering and reservation system.',
      tech: ['Next.js', 'Tailwind CSS', 'Sanity CMS'],
      category: 'Restaurant',
      image: '/projects/project3.jpg',
      liveUrl: '#',
      featured: false,
    },
    {
      id: 4,
      title: 'Portfolio Website',
      description: 'Clean and professional portfolio for a creative agency with case studies.',
      tech: ['Next.js', 'Tailwind CSS', 'MDX'],
      category: 'Portfolio',
      image: '/projects/project4.jpg',
      liveUrl: '#',
      featured: true,
    },
    {
      id: 5,
      title: 'Healthcare Dashboard',
      description: 'Complex data visualization dashboard for healthcare providers.',
      tech: ['React', 'D3.js', 'Node.js', 'PostgreSQL'],
      category: 'Dashboard',
      image: '/projects/project5.jpg',
      liveUrl: '#',
      featured: false,
    },
    {
      id: 6,
      title: 'Educational Platform',
      description: 'Interactive learning platform with video streaming and progress tracking.',
      tech: ['Next.js', 'Prisma', 'NextAuth.js', 'Stripe'],
      category: 'Education',
      image: '/projects/project6.jpg',
      liveUrl: '#',
      featured: true,
    },
  ]

  const categories = ['All', 'SaaS', 'E-commerce', 'Restaurant', 'Portfolio', 'Dashboard', 'Education']
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory)

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 gradient-bg opacity-10"></div>
        
        {/* Floating elements */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div 
            className="absolute top-20 right-20 w-24 h-24 bg-purple-500/10 rounded-full blur-xl"
            animate={{ 
              y: [0, -25, 0], 
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              duration: 7, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
          />
          <motion.div 
            className="absolute bottom-20 left-10 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl"
            animate={{ 
              y: [0, 20, 0], 
              x: [0, -10, 0]
            }}
            transition={{ 
              duration: 8, 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: 2
            }}
          />
          <motion.div 
            className="absolute top-1/2 left-1/4 w-16 h-16 bg-pink-500/10 rounded-full blur-lg"
            animate={{ 
              y: [0, -15, 0], 
              x: [0, 15, 0],
              scale: [1, 0.8, 1]
            }}
            transition={{ 
              duration: 9, 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: 4
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.h1 
              className="text-7xl md:text-9xl font-display font-bold text-gray-900 mb-10"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Our{' '}
              <span className="gradient-text bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                Projects
              </span>
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Discover our portfolio of successful projects, from cutting-edge SaaS platforms 
              to beautiful e-commerce sites. Each project showcases our commitment to excellence.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-16 bg-white relative">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50/30 to-white"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Filter by Category</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category, index) => (
                <motion.button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                      : 'glass hover:glass-dark text-gray-700 hover:text-white'
                  }`}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 300
                  }}
                >
                  {category}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 gradient-bg opacity-5"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            layout
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 30, scale: 0.9 }}
                whileHover={{ 
                  y: -10,
                  transition: { duration: 0.3 }
                }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                className={`card-modern group cursor-pointer relative overflow-hidden ${
                  project.featured ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                {project.featured && (
                  <motion.div 
                    className="absolute top-4 right-4 z-10"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.8 }}
                  >
                    <span className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-3 py-1 rounded-full text-xs font-bold">
                      Featured
                    </span>
                  </motion.div>
                )}
                
                <div className="relative h-64 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg mb-6 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-gray-500 text-lg">Project Image</span>
                  </div>
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                
                <div className="space-y-4">
                  <motion.div
                    className="flex items-center justify-between"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                  >
                    <span className="text-sm font-medium text-purple-600 bg-purple-100 px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                    <motion.a
                      href={project.liveUrl}
                      className="text-gray-400 hover:text-purple-600 transition-colors"
                      whileHover={{ scale: 1.2, rotate: 15 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </motion.a>
                  </motion.div>
                  
                  <motion.h3 
                    className="text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.4 }}
                  >
                    {project.title}
                  </motion.h3>
                  
                  <motion.p 
                    className="text-gray-600 leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.5 }}
                  >
                    {project.description}
                  </motion.p>
                  
                  <motion.div 
                    className="flex flex-wrap gap-2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.6 }}
                  >
                    {project.tech.map((tech, techIndex) => (
                      <motion.span
                        key={tech}
                        className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
                        whileHover={{ scale: 1.05, y: -2 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        style={{ 
                          transitionDelay: `${(index * 0.1 + 0.7 + techIndex * 0.05)}s` 
                        }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 gradient-bg"></div>
        
        {/* Floating elements */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div 
            className="absolute top-20 left-20 w-28 h-28 bg-white/10 rounded-full blur-xl"
            animate={{ 
              y: [0, -30, 0], 
              scale: [1, 1.3, 1]
            }}
            transition={{ 
              duration: 8, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
          />
          <motion.div 
            className="absolute bottom-20 right-20 w-36 h-36 bg-white/5 rounded-full blur-2xl"
            animate={{ 
              y: [0, 30, 0], 
              x: [0, -20, 0]
            }}
            transition={{ 
              duration: 10, 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: 4
            }}
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-6xl md:text-7xl font-display font-bold text-white mb-10">
              Ready to Start Your{' '}
              <span className="gradient-text bg-gradient-to-r from-yellow-200 via-pink-200 to-cyan-200 bg-clip-text text-transparent">
                Project?
              </span>
            </h2>
            <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
              Join the ranks of successful businesses who chose Nirman for their digital presence. 
              Let's create something extraordinary together.
            </p>
            <motion.div
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              <a
                href="/contact"
                className="btn-primary shadow-glow text-lg px-12 py-5"
              >
                Get Started Today
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
