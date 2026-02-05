'use client';

import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const testimonials = [
    {
      id: 1,
      rating: 5,
      quote:
        'This app is lifesaver! I was struggling with calculus, and Ms. Lexi explained everything step-by-step. My grades have improved so much.',
      author: 'Sarah J.',
      role: 'High School Student',
      avatar: 'S',
      avatarColor: 'bg-[#DCFCE7]',
    },
    {
      id: 2,
      rating: 5,
      quote:
        "As a parent, I love that my son has a safe and reliable tutor for homework help. He's more confident in his schoolwork and less stressed.",
      author: 'David L.',
      role: 'Parent',
      avatar: 'D',
      avatarColor: 'bg-[#DCFCE7]',
    },
    {
      id: 3,
      rating: 5,
      quote:
        "The 24/7 availability is perfect for my unpredictable sleep schedule. I can ask questions anytime. It's incredibly convenient.",
      author: 'Emily R.',
      role: 'University Student',
      avatar: 'E',
      avatarColor: 'bg-[#DCFCE7]',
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
          <h2 className='text-3xl sm:text-4xl font-bold text-gray-900 mb-3'>
            Loved by Students & Tutors
          </h2>
          <p className='text-gray-600 text-lg'>
            Don&apos;t just take our word for it. Here&apos;s what our users are
            saying.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className='grid grid-cols-1 md:grid-cols-3 gap-8'
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              whileHover={{
                y: -8,
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
              }}
              className='bg-white rounded-2xl p-8 border border-[#F1F5F9] shadow-md hover:shadow-2xl transition-all'
            >
              {/* Stars */}
              <div className='flex gap-1 mb-4'>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className='w-5 h-5 fill-secondary text-secondary'
                  />
                ))}
              </div>

              {/* Quote */}
              <p className='text-[#45556C] mb-6 leading-relaxed text-sm'>
                &quot;{testimonial.quote}&quot;
              </p>

              {/* Author */}
              <div className='flex items-center gap-3'>
                <div
                  className={`w-12 h-12 rounded-full ${testimonial.avatarColor} flex items-center justify-center shrink-0`}
                >
                  <span className='text-[#00A63E] font-bold text-lg'>
                    {testimonial.avatar}
                  </span>
                </div>
                <div>
                  <h4 className='text-sm font-bold text-gray-900'>
                    {testimonial.author}
                  </h4>
                  <p className='text-xs text-gray-600'>{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
