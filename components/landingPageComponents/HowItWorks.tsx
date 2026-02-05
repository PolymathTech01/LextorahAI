'use client';

import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import Image from 'next/image';
import { HelpCircle, Lightbulb, TrendingUp, PenLine } from 'lucide-react';

const HowItWorks = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const steps = [
    {
      id: 1,
      icon: HelpCircle,
      iconColor: '#0D9488',
      title: 'Ask',
      description:
        'Students ask questions or request help anytime, from anywhere.',
      image: '/images/ask.png',
    },
    {
      id: 2,
      icon: Lightbulb,
      iconColor: '#0D9488',
      title: 'Learn',
      description:
        'Ms. Lexi explains concepts, provides examples, and guides practice.',
      image: '/images/learn.png',
    },
    {
      id: 3,
      icon: PenLine,
      iconColor: '#0D9488',
      title: 'Practice',
      description: 'Learners receive exercises, quizzes, and revision prompts.',
      image: '/images/practice.png',
    },
    {
      id: 4,
      icon: TrendingUp,
      iconColor: '#0D9488',
      title: 'Progress',
      description:
        'Learning stays aligned with Lextorah programs, study plans, tutors, and progression goals.',
      image: '/images/progress.png',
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
          className='text-center mb-12'
        >
          <div className='inline-block bg-cyan-100 rounded-full px-8 py-3 mb-4'>
            <h2 className='text-xl sm:text-2xl font-bold text-teal-700'>
              Simple & Effective
            </h2>
          </div>
          <h3 className='text-3xl sm:text-4xl font-bold text-gray-900 mb-2'>
            How it works
          </h3>
          <p className='text-gray-600 text-lg'>
            Four simple steps to smarter learning
          </p>
        </motion.div>

        {/* Cards Grid Container */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'
        >
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
                }
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                whileHover={{
                  y: -8,
                  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
                }}
                className='bg-white md:h-120 h-110 rounded-2xl overflow-visible border border-primary-light shadow-lg hover:shadow-2xl transition-all cursor-pointer relative'
              >
                {/* Circular Number in Top-Left Corner - Relative to Card */}
                <div className='absolute top-4 left-4 z-30 flex items-center justify-center'>
                  <div className='w-10 h-10 rounded-full bg-teal-600 flex items-center justify-center shadow-md'>
                    <span className='text-white font-bold text-sm'>
                      {step.id}
                    </span>
                  </div>
                </div>

                {/* Image Container with Padding and Rounded Corners */}
                <div className='p-6'>
                  <div className='relative h-48 w-full overflow-hidden rounded-lg'>
                    <Image
                      src={step.image}
                      alt={step.title}
                      fill
                      className='object-cover'
                    />
                  </div>
                </div>

                {/* Content */}
                <div className='px-6 py-3'>
                  {/* Icon */}
                  <div className='w-14 h-14 rounded-3xl bg-primary-light flex items-center justify-center mb-4'>
                    <Icon
                      className='w-6 h-8'
                      style={{ color: step.iconColor }}
                    />
                  </div>

                  {/* Title */}
                  <h4 className='text-lg font-bold text-gray-900 mb-3'>
                    {step.title}
                  </h4>

                  {/* Description */}
                  <p className='text-[14px] text-gray-600 leading-relaxed'>
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
