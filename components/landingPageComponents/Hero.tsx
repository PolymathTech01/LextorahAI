'use client';

import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import CustomButton from '../CustomButton';
import Link from 'next/link';
import Image from 'next/image';
import { CircleCheck, Clock, BookOpen, ShieldCheck } from 'lucide-react';

const Hero = () => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const msLexiRef = useRef(null);
  const isInView = useInView(msLexiRef, { once: true, amount: 0.3 });

  const heroTexts = [
    {
      line1: 'Master any subject with',
      highlight: 'Lextorah AI Tutor',
    },
    {
      line1: 'Master any subject with',
      line2: 'AI-powered learning,',
      line3: 'guided by',
      highlight: 'Expert Tutors',
    },
  ];

  const features = [
    {
      icon: CircleCheck,
      title: 'Personalized',
      description: 'Adapts to your learning style',
    },
    {
      icon: Clock,
      title: 'Always Available',
      description: '24/7 learning support',
    },
    {
      icon: BookOpen,
      title: 'Multi-Subject',
      description: 'All subjects covered',
    },
    {
      icon: ShieldCheck,
      title: 'Safe & Ethical',
      description: 'Supports real learning',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTextIndex((prev) => (prev + 1) % heroTexts.length);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const currentText = heroTexts[currentTextIndex];

  return (
    <>
      <section className='relative w-full min-h-[calc(100vh-4rem)] flex items-center'>
        {/* Background Image */}
        <div className='absolute inset-0 z-0'>
          <Image
            src='/images/lextorah-hero.png'
            alt='Hero Background'
            className='w-full h-full object-cover'
            fill
          />
          {/* <div className='absolute inset-0 bg-black/40' /> */}
        </div>

        {/* Content */}
        <div className='relative z-10 max-w-7xl mr-auto px-4 sm:px-6 lg:px-8 py-20'>
          <div className='max-w-3xl'>
            {/* Animated Hero Text */}
            <div className='mb-6 min-h-45 sm:min-h-50'>
              <AnimatePresence mode='wait'>
                <motion.div
                  key={currentTextIndex}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, ease: 'easeInOut' }}
                >
                  <h1 className='text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight text-center'>
                    {currentText.line1}
                    {currentText.line2 && (
                      <>
                        <br />
                        {currentText.line2}
                      </>
                    )}
                    {currentText.line3 && (
                      <>
                        <br />
                        {currentText.line3}
                      </>
                    )}
                    <br />
                    <span className='text-secondary'>
                      {currentText.highlight}
                    </span>
                  </h1>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className='text-lg text-center sm:text-xl text-white/90 mb-8 max-w-2xl'
            >
              Experience personalized learning with voice interaction,
              step-by-step guidance, and instant feedback.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className='flex flex-col items-center justify-center sm:flex-row gap-4'
            >
              <Link href='/request-access'>
                <CustomButton className='bg-secondary hover:bg-secondary-light text-white px-8 py-8 rounded-full text-base font-bold shadow-lg'>
                  Get Started for Free
                </CustomButton>
              </Link>
              <Link href='/login'>
                <CustomButton className='bg-white text-black px-8 py-8 rounded-full text-base font-bold hover:bg-white/90 shadow-lg'>
                  Log In
                </CustomButton>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Ms. Lexi Section */}
      <section ref={msLexiRef} className='py-20 px-4 sm:px-6 lg:px-8 bg-white'>
        <div className='max-w-7xl mx-auto'>
          <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'>
            {/* Left side - Ms. Lexi Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className='relative'
            >
              <div className='relative bg-white rounded-[24px] shadow-2xl h-fit max-w-md mx-auto'>
                <Image
                  src='/images/ms-lexi.jpg'
                  alt='Ms. Lexi - AI Tutor'
                  width={400}
                  height={600}
                  className='w-full h-auto rounded-[24px]'
                />
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={
                    isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                  }
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className='absolute -bottom-7 -right-7 bg-white rounded-3xl shadow-lg px-4 py-2 flex items-center gap-2 md:h-22 md:w-64 h-20 w-60'
                >
                  <div className='w-2.5 h-2.5 bg-secondary rounded-full animate-pulse shrink-0' />
                  <div className='flex flex-col'>
                    <p className='text-xs font-bold text-gray-800 whitespace-nowrap'>
                      Available 24/7
                    </p>
                    <p className='text-[10px] text-gray-600 md:whitespace-nowrap wrap-normal'>
                      Ready to help you learn anytime, anywhere
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Right side - Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <div className='bg-primary-light rounded-full px-6 py-4 inline-block mb-6'>
                <h2 className='text-2xl sm:text-[27px] font-bold text-[#0F766E]'>
                  Meet Ms. Lexi® — Your AI Tutor & Learning Guide
                </h2>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                transition={{ duration: 0.6, delay: 0.2 }}
                className='text-gray-700 text-lg mb-8 leading-relaxed'
              >
                Ms. Lexi is Lextorah&apos;s AI-powered tutor and learning
                assistant, designed to support learners, teachers, and
                institutions with personalized, on- demand academic guidance.
                She helps learners understand concepts, practice skills, prepare
                for exams, and stay on track—without replacing human teachers.
              </motion.p>

              {/* Feature Cards Grid */}
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                {features.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <motion.div
                      key={feature.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={
                        isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                      }
                      transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                      whileHover={{
                        scale: 1.05,
                        boxShadow: '0 10px 30px rgba(0, 201, 80, 0.15)',
                        borderColor: '#ccfbf1',
                      }}
                      className='bg-white rounded-xl p-6 border shadow-md hover:shadow-lg transition-all cursor-pointer border-primary-light'
                    >
                      <div className='flex flex-col items-start gap-3'>
                        <div className='bg-primary-light p-2 rounded-lg'>
                          <Icon className='w-5 h-5 text-primary' />
                        </div>
                        <div>
                          <h3 className='font-bold text-gray-900 mb-1'>
                            {feature.title}
                          </h3>
                          <p className='text-sm text-gray-600'>
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
