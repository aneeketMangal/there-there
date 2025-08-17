'use client'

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
      image: '/projects/project1.jpg', // Placeholder
      liveUrl: '#',
      featured: true,
    },
    {
      id: 2,
      title: 'E-commerce Platform',
      description: 'Full-featured online store with payment integration and inventory management.',
      tech: ['React', 'Node.js', 'Stripe', 'MongoDB'],
      category: 'E-commerce',
      image: '/projects/project2.jpg', // Placeholder
      liveUrl: '#',
      featured: true,
    },
    {
      id: 3,
      title: 'Restaurant Website',
      description: 'Beautiful restaurant website with online ordering and reservation system.',
      tech: ['Next.js', 'Tailwind CSS', 'Sanity CMS'],
      category: 'Restaurant',
      image: '/projects/project3.jpg', // Placeholder
      liveUrl: '#',
      featured: false,
    },
    {
      id: 4,
      title: 'Portfolio Website',
      description: 'Clean and professional portfolio for a creative agency with case studies.',
      tech: ['Next.js', 'Tailwind CSS', 'MDX'],
      category: 'Portfolio',
      image: '/projects/project4.jpg', // Placeholder
      liveUrl: '#',
      featured: true,
    },
    {
      id: 5,
      title: 'Fitness App Landing',
      description: 'High-converting landing page for a fitness mobile app with app store links.',
      tech: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
      category: 'Mobile App',
      image: '/projects/project5.jpg', // Placeholder
      liveUrl: '#',
      featured: false,
    },
    {
      id: 6,
      title: 'Corporate Website',
      description: 'Professional corporate website for a consulting firm with team profiles.',
      tech: ['Next.js', 'Tailwind CSS', 'Headless CMS'],
      category: 'Corporate',
      image: '/projects/project6.jpg', // Placeholder
      liveUrl: '#',
      featured: false,
    },
  ]

  const categories = ['All', 'SaaS', 'E-commerce', 'Restaurant', 'Portfolio', 'Mobile App', 'Corporate']
  
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-white via-gray-50 to-accent-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-gray-900 mb-6">
              Our <span className="text-accent-600">Projects</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto">
              Discover the diverse range of websites we've built for our clients. 
              From startups to enterprises, we deliver exceptional results every time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="text-4xl font-bold text-accent-600 mb-2">50+</div>
              <div className="text-gray-600">Projects Completed</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="text-4xl font-bold text-accent-600 mb-2">100%</div>
              <div className="text-gray-600">Client Satisfaction</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="text-4xl font-bold text-accent-600 mb-2">72h</div>
              <div className="text-gray-600">Average Delivery</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="text-4xl font-bold text-accent-600 mb-2">15+</div>
              <div className="text-gray-600">Industries Served</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-heading font-bold text-gray-900 mb-6">
              Featured Work
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Each project showcases our commitment to quality, performance, and user experience.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group"
              >
                {/* Project Image */}
                <div className="relative h-48 bg-gray-200 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent-500 to-accent-700 opacity-20"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-gray-500 text-lg">Project Image</span>
                  </div>
                  {project.featured && (
                    <div className="absolute top-4 left-4 bg-accent-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                      Featured
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                    <Link
                      href={project.liveUrl}
                      className="bg-white text-gray-900 px-4 py-2 rounded-lg font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0"
                    >
                      View Project
                    </Link>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-accent-600 font-medium bg-accent-50 px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-heading font-bold text-gray-900 mb-6">
              Our Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We've streamlined our development process to deliver exceptional results 
              in record time without compromising on quality.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Discovery & Planning',
                description: 'We analyze your requirements, target audience, and business goals to create a comprehensive project roadmap.',
              },
              {
                step: '02',
                title: 'AI-Powered Development',
                description: 'Our team leverages AI tools to accelerate development while maintaining code quality and best practices.',
              },
              {
                step: '03',
                title: 'Testing & Launch',
                description: 'Rigorous testing across devices and browsers ensures your website performs flawlessly before going live.',
              },
            ].map((process, index) => (
              <motion.div
                key={process.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-accent-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-6">
                  {process.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {process.title}
                </h3>
                <p className="text-gray-600">
                  {process.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join the growing list of satisfied clients who've experienced the Nirman difference.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/contact"
                className="inline-block bg-accent-600 text-white px-8 py-4 rounded-lg font-medium text-lg transition-all duration-300 hover:bg-accent-700"
              >
                Get Started Today
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
