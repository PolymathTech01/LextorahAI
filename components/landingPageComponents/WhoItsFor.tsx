'use client';

import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const WhoItsFor = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const categories = [
    {
      id: 1,
      title: 'Students & Learners',
      description:
        'Anyone who wants guided, flexible, and supportive learning.',
      image: '/images/students-2.png',
      link: '/students',
    },
    {
      id: 2,
      title: 'Educators',
      description: 'Teachers who want students supported beyond live lessons.',
      image: '/images/educators.png',
      link: '/teachers',
    },
    {
      id: 3,
      title: 'Schools & Universities',
      description:
        'Institutions looking to scale learning support responsibly.',
      image: '/images/schools-universities.png',
      link: '/lextorah-institution',
    },
  ];

  return (
    <section ref={sectionRef} className='py-20 px-4 sm:px-6 lg:px-8 bg-gray-50'>
      <div className='max-w-7xl mx-auto'>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className='text-center mb-16'
        >
          <h2 className='text-3xl sm:text-4xl font-bold text-gray-900'>
            Who It&apos;s For
          </h2>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className='grid grid-cols-1 md:grid-cols-3 gap-8'
        >
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              whileHover={{
                y: -12,
                boxShadow: '0 25px 50px rgba(0, 0, 0, 0.2)',
              }}
              className='group relative h-80 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer'
            >
              {/* Background Image */}
              <Image
                src={category.image}
                alt={category.title}
                fill
                className='object-cover group-hover:scale-110 transition-transform duration-300'
              />

              {/* Dark Overlay */}
              <div className='absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300' />

              {/* Content */}
              <div className='absolute inset-0 flex flex-col justify-end p-6'>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className='flex flex-col gap-3'
                >
                  <h3 className='text-2xl font-bold text-white'>
                    {category.title}
                  </h3>
                  <p className='text-sm text-gray-100 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300'>
                    {category.description}
                  </p>
                  <Link href={category.link}>
                    <motion.div
                      whileHover={{ x: 5 }}
                      className='flex items-center gap-2 text-teal-300 font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-fit'
                    >
                      Learn More
                      <ArrowRight className='w-4 h-4' />
                    </motion.div>
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhoItsFor;
