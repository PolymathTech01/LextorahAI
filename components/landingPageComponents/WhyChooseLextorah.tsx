'use client';

import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import Image from 'next/image';
import { BookOpen, Lightbulb, Heart, Globe, Zap } from 'lucide-react';

const WhyChooseLextorah = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const features = [
    {
      id: 1,
      icon: BookOpen,
      title: 'Education-First AI',
      description:
        'Not a generic chatbot—purpose-built for learning with pedagogical principles at its core.',
    },
    {
      id: 2,
      icon: Lightbulb,
      title: 'Curriculum Aligned',
      description:
        'Aligned with Lextorah curriculum and programs to ensure consistent, quality education.',
    },
    {
      id: 3,
      icon: Heart,
      title: 'Ethical Learning Support',
      description:
        'No shortcuts or academic misconduct—designed to support genuine understanding.',
    },
    {
      id: 4,
      icon: Globe,
      title: 'Multilingual & Inclusive',
      description:
        'Supports multiple languages and learning levels for diverse learners worldwide.',
    },
    {
      id: 5,
      icon: Zap,
      title: 'Built for Africa & Beyond',
      description:
        'Designed for African and global learners with culturally relevant content.',
    },
  ];

  return (
    <section ref={sectionRef} className='py-20 px-4 sm:px-6 lg:px-8 bg-white'>
      <div className='max-w-7xl mx-auto'>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className='text-center mb-16'
        >
          <div className='inline-block bg-cyan-100 rounded-full px-8 py-3 mb-4'>
            <h2 className='text-xl sm:text-2xl font-bold text-teal-700'>
              Why Choose Lextorah AI?
            </h2>
          </div>
          <h3 className='text-3xl sm:text-4xl font-bold text-gray-900 mb-4'>
            Built for Education. Designed for Impact.
          </h3>
          <p className='text-gray-600 text-lg max-w-2xl mx-auto'>
            Not just another chatbot—a purpose-built educational AI platform
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className='relative w-full aspect-584/448 overflow-hidden'
          >
            <Image
              src='/images/why-lextorah-ai.png'
              alt='Why Choose Lextorah'
              fill
              className='object-cover shadow-6xl'
              priority
            />
          </motion.div>

          {/* Features List */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className='space-y-6'
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={
                    isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                  }
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  whileHover={{ x: 10 }}
                  className='flex gap-4 items-start p-6 rounded-xl border border-cyan-200 shadow-lg hover:shadow-xl transition-all'
                  style={{
                    background:
                      'linear-gradient(135deg, #F0FDFA 0%, #FFFFFF 100%)',
                  }}
                >
                  <div className='w-12 h-12 rounded-lg bg-teal-600 flex items-center justify-center shrink-0'>
                    <Icon className='w-6 h-6 text-white' />
                  </div>
                  <div>
                    <h4 className='text-lg font-bold text-gray-900 mb-2'>
                      {feature.title}
                    </h4>
                    <p className='text-sm text-gray-600 leading-relaxed'>
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseLextorah;
