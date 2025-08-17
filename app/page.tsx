'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'

export default function Home() {
  const features = [
    {
      title: 'AI-Powered Development',
      description: 'Leverage cutting-edge AI to build websites faster than traditional agencies',
      icon: '🤖',
    },
    {
      title: 'IIT & Microsoft DNA',
      description: 'Founded by IIT graduates and Microsoft employees with proven expertise',
      icon: '🎓',
    },
    {
      title: 'Unbeatable Pricing',
      description: 'Best prices in the market without compromising on quality',
      icon: '💰',
    },
    {
      title: 'Lightning Fast Delivery',
      description: 'Get your website live in record time with our streamlined process',
      icon: '⚡',
    },
  ]

  const stats = [
    { number: '50+', label: 'Websites Delivered' },
    { number: '72h', label: 'Average Delivery' },
    { number: '100%', label: 'Client Satisfaction' },
    { number: '50%', label: 'Cost Savings' },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
        {/* Animated gradient background */}
        <div className="absolute inset-0 gradient-bg"></div>
        
        {/* Enhanced floating elements with better animations */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div 
            className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl"
            animate={{ 
              y: [0, -20, 0], 
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.2, 0.1]
            }}
            transition={{ 
              duration: 6, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
          />
          <motion.div 
            className="absolute top-40 right-20 w-32 h-32 bg-white/5 rounded-full blur-2xl"
            animate={{ 
              y: [0, 20, 0], 
              x: [0, -10, 0],
              scale: [1, 0.9, 1]
            }}
            transition={{ 
              duration: 8, 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: 2
            }}
          />
          <motion.div 
            className="absolute bottom-20 left-1/4 w-16 h-16 bg-white/15 rounded-full blur-lg"
            animate={{ 
              y: [0, -15, 0], 
              x: [0, 15, 0],
              opacity: [0.15, 0.25, 0.15]
            }}
            transition={{ 
              duration: 7, 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: 4
            }}
          />
          <motion.div 
            className="absolute bottom-40 right-1/3 w-24 h-24 bg-white/8 rounded-full blur-xl"
            animate={{ 
              y: [0, 25, 0], 
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              duration: 9, 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: 1
            }}
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-left"
          >
            {/* Small intro text with enhanced animation */}
            <motion.p 
              className="text-lg md:text-xl text-white/70 mb-8 font-medium"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.8, 
                delay: 0.2,
                type: "spring",
                stiffness: 100
              }}
            >
              It's time to build websites
            </motion.p>

            {/* Large stacked text with improved animations */}
            <div className="space-y-2 md:space-y-4 mb-12">
              <motion.div 
                className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-black leading-none overflow-hidden"
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                whileInView={{ opacity: 1, x: 0 }}
                whileHover={{ 
                  scale: 1.02,
                  transition: { duration: 0.3 }
                }}
                transition={{ 
                  duration: 0.8, 
                  delay: 0.3,
                  type: "spring",
                  stiffness: 80
                }}
              >
                <span className="text-white/20 hover:text-white/40 transition-colors duration-500">E-commerce.</span>
              </motion.div>
              
              <motion.div 
                className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-black leading-none overflow-hidden"
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                whileInView={{ opacity: 1, x: 0 }}
                whileHover={{ 
                  scale: 1.02,
                  transition: { duration: 0.3 }
                }}
                transition={{ 
                  duration: 0.8, 
                  delay: 0.5,
                  type: "spring",
                  stiffness: 80
                }}
              >
                <span className="text-white font-bold hover:text-white/90 transition-colors duration-500">SaaS platforms.</span>
              </motion.div>
              
              <motion.div 
                className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-black leading-none overflow-hidden"
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                whileInView={{ opacity: 1, x: 0 }}
                whileHover={{ 
                  scale: 1.02,
                  transition: { duration: 0.3 }
                }}
                transition={{ 
                  duration: 0.8, 
                  delay: 0.7,
                  type: "spring",
                  stiffness: 80
                }}
              >
                <span className="text-white/20 hover:text-white/40 transition-colors duration-500">Portfolios.</span>
              </motion.div>
              
              <motion.div 
                className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-black leading-none overflow-hidden"
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                whileInView={{ opacity: 1, x: 0 }}
                whileHover={{ 
                  scale: 1.02,
                  transition: { duration: 0.3 }
                }}
                transition={{ 
                  duration: 0.8, 
                  delay: 0.9,
                  type: "spring",
                  stiffness: 80
                }}
              >
                <span className="text-white/20 hover:text-white/40 transition-colors duration-500">Landing pages.</span>
              </motion.div>
              
              <motion.div 
                className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-black leading-none overflow-hidden"
                initial={{ opacity: 0, x: -100 }}
                animate={{ opacity: 1, x: 0 }}
                whileInView={{ opacity: 1, x: 0 }}
                whileHover={{ 
                  scale: 1.05,
                  transition: { duration: 0.3 }
                }}
                transition={{ 
                  duration: 0.8, 
                  delay: 1.1,
                  type: "spring",
                  stiffness: 80
                }}
              >
                <span className="gradient-text bg-gradient-to-r from-yellow-200 via-pink-200 to-cyan-200 bg-clip-text text-transparent hover:from-yellow-300 hover:via-pink-300 hover:to-cyan-300 transition-all duration-500">
                  Really everything.
                </span>
              </motion.div>
            </div>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-6 mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.8, 
                delay: 1.3,
                type: "spring",
                stiffness: 100
              }}
            >
              <motion.div 
                whileHover={{ 
                  scale: 1.05,
                  y: -5
                }} 
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <Link href="/projects" className="btn-primary shadow-glow">
                  View Our Work
                </Link>
              </motion.div>
              <motion.div 
                whileHover={{ 
                  scale: 1.05,
                  y: -5
                }} 
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <Link href="/contact" className="glass px-8 py-4 rounded-xl font-semibold text-white hover:bg-white/20 transition-all duration-300 inline-flex items-center">
                  Start Your Project
                </Link>
              </motion.div>
            </motion.div>

            {/* Stats with enhanced scroll animations */}
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ 
                duration: 0.8, 
                delay: 0.2,
                staggerChildren: 0.1
              }}
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  whileHover={{ 
                    scale: 1.05, 
                    y: -5,
                    transition: { duration: 0.3 }
                  }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 100
                  }}
                  className="glass-dark rounded-2xl p-6 text-center transition-all duration-300 cursor-pointer"
                >
                  <motion.div 
                    className="text-3xl md:text-4xl font-black text-white mb-2"
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {stat.number}
                  </motion.div>
                  <div className="text-sm md:text-base text-white/70 font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>


      {/* Features Section */}
      <section className="py-32 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-display font-black text-gray-900 mb-6">
              Why Choose{' '}
              <span className="gradient-text bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Nirman?
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We combine the power of AI with human creativity to deliver exceptional websites
              faster and more affordably than traditional agencies.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card-modern text-center group hover:shadow-glow"
              >
                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        {/* Dark gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-display font-black text-white mb-8">
              Ready to Transform Your{' '}
              <span className="gradient-text bg-gradient-to-r from-yellow-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
                Web Presence?
              </span>
            </h2>
            <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
              Join the businesses that trust Nirman for fast, affordable, and high-quality web development.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/contact"
                className="btn-primary shadow-glow text-lg px-12 py-5"
              >
                Start Your Project Today
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
