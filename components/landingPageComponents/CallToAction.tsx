'use client';

import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import Link from 'next/link';

const CallToAction = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  return (
    <section ref={sectionRef} className='py-20 px-4 sm:px-6 lg:px-8 bg-gray-50'>
      <div className='max-w-5xl mx-auto'>
        <div
          className='rounded-3xl p-12 sm:p-16 text-center'
          style={{
            background:
              'linear-gradient(180deg, rgba(19, 78, 74, 0.9) 0%, rgba(17, 94, 89, 0.85) 50%, rgba(19, 78, 74, 0.9) 100%)',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
            className='mb-8'
          >
            <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4'>
              Start Learning Smarter with Ms. Lexi®
            </h2>
            <p className='text-lg text-teal-100 max-w-2xl mx-auto'>
              Join thousands of learners, educators, and institutions
              transforming education with AI-powered support
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className='flex flex-col sm:flex-row gap-4 justify-center items-center'
          >
            <Link href='/request-access'>
              <motion.button
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
                  backgroundColor: '#f8fafc',
                }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className='bg-white text-teal-600 font-semibold py-3 px-8 rounded-lg w-full sm:w-auto'
              >
                Sign Up Now
              </motion.button>
            </Link>

            <Link href='/lextorah-institution'>
              <motion.button
                whileHover={{
                  scale: 1.05,
                  backgroundColor: 'rgba(255, 255, 255, 1)',
                  color: '#0d9488',
                  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)',
                }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className='border border-white/30 text-white font-semibold py-3 px-8 rounded-lg w-full sm:w-auto'
              >
                Request Institutional Info
              </motion.button>
            </Link>

            <Link href='/about'>
              <motion.button
                whileHover={{
                  scale: 1.05,
                  backgroundColor: 'rgba(255, 255, 255, 1)',
                  color: '#0d9488',
                  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.15)',
                }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className='border border-white/50 text-white font-semibold py-3 px-8 rounded-lg w-full sm:w-auto'
              >
                Explore Lextorah Programs
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
