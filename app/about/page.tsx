'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export default function About() {
  const team = [
    {
      name: 'Arjun Sharma',
      role: 'Co-Founder & CTO',
      background: 'IIT Delhi, Ex-Microsoft',
      description: 'Full-stack developer with 8+ years at Microsoft, specializing in scalable web architectures.',
      image: '/team/arjun.jpg', // Placeholder
    },
    {
      name: 'Priya Patel',
      role: 'Co-Founder & CEO',
      background: 'IIT Bombay, Ex-Microsoft',
      description: 'Product manager turned entrepreneur, passionate about AI-driven development workflows.',
      image: '/team/priya.jpg', // Placeholder
    },
  ]

  const values = [
    {
      title: 'Speed',
      description: 'We deliver websites faster than traditional agencies without compromising quality.',
      icon: '⚡',
    },
    {
      title: 'Quality',
      description: 'Every website is built with modern standards, SEO optimization, and perfect responsiveness.',
      icon: '✨',
    },
    {
      title: 'Innovation',
      description: 'We leverage the latest AI tools and technologies to streamline the development process.',
      icon: '🚀',
    },
    {
      title: 'Affordability',
      description: 'Our AI-powered workflow allows us to offer the best prices in the market.',
      icon: '💰',
    },
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 gradient-bg opacity-10"></div>
        
        {/* Floating elements */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div 
            className="absolute top-20 right-20 w-20 h-20 bg-purple-500/10 rounded-full blur-xl"
            animate={{ 
              y: [0, -20, 0], 
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: 6, 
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
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.h1 
              className="text-6xl md:text-8xl font-display font-black text-gray-900 mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              About{' '}
              <span className="gradient-text bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                Nirman
              </span>
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              We're revolutionizing web development by combining cutting-edge AI technology 
              with proven expertise from IIT graduates and Microsoft veterans.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-32 bg-white relative">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50/50 to-white"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-6xl font-display font-black text-gray-900 mb-8">
                Our Mission
              </h2>
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                At Nirman, we believe that every business deserves a stunning, high-performance website 
                without breaking the bank or waiting months for delivery. That's why we've built a 
                revolutionary development process that harnesses the power of AI while maintaining 
                the human touch that makes great websites truly exceptional.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                Our founders, both IIT graduates with extensive experience at Microsoft, saw an 
                opportunity to democratize high-quality web development. By combining their deep 
                technical expertise with AI-powered tools, they've created a workflow that delivers 
                enterprise-grade websites at startup-friendly prices.
              </p>
              <div className="flex items-center space-x-4">
                <div className="bg-accent-100 text-accent-600 px-4 py-2 rounded-full text-sm font-medium">
                  IIT Alumni
                </div>
                <div className="bg-accent-100 text-accent-600 px-4 py-2 rounded-full text-sm font-medium">
                  Microsoft Veterans
                </div>
                <div className="bg-accent-100 text-accent-600 px-4 py-2 rounded-full text-sm font-medium">
                  AI-Powered
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-gray-200 rounded-2xl h-96 flex items-center justify-center">
                <span className="text-gray-500 text-lg">Mission Image Placeholder</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-6">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These core principles guide everything we do at Nirman, from initial client 
              consultation to final website delivery.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 mb-6">
              Meet the Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our founders bring together decades of experience from top-tier institutions 
              and leading technology companies.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="mb-6">
                  <div className="w-48 h-48 mx-auto bg-gray-200 rounded-full flex items-center justify-center">
                    <span className="text-gray-500">Photo Placeholder</span>
                  </div>
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  {member.name}
                </h3>
                <p className="text-accent-600 font-medium mb-2">
                  {member.role}
                </p>
                <p className="text-sm text-gray-500 mb-4">
                  {member.background}
                </p>
                <p className="text-gray-600">
                  {member.description}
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
              Ready to Work with Us?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Experience the Nirman difference - where AI meets expertise to deliver 
              exceptional websites at unbeatable speed and prices.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-accent-600 text-white px-8 py-4 rounded-lg font-medium text-lg transition-all duration-300 hover:bg-accent-700"
            >
              Start Your Project
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
