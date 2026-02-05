'use client';

import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import Image from 'next/image';
import { GraduationCap, Users, Building2, Check } from 'lucide-react';
import Link from 'next/link';

const ComprehensiveLearning = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const learningCards = [
    {
      id: 1,
      icon: GraduationCap,
      iconBgColor: 'bg-cyan-500',
      borderColor: 'border-cyan-200',
      hoverBorderColor: 'rgb(6, 182, 212)', // cyan-500
      checkColor: '#0D9488',
      title: 'For Students & Learners',
      image: '/images/students.png',
      features: [
        'Step-by-step explanations in simple language',
        'Language practice including speaking prompts, grammar help, and vocabulary',
        'Exam preparation and revision support',
        'Study planning and learning reminders',
        'Homework and assignment guidance with ethical, non-cheating support',
      ],
      link: '/students',
    },
    {
      id: 2,
      icon: Users,
      iconBgColor: 'bg-orange-500',
      borderColor: 'border-orange-200',
      hoverBorderColor: '#D97706', // orange-500
      checkColor: '#D97706',
      title: 'For Teachers & Tutors',
      image: '/images/teachers.png',
      features: [
        'Lesson reinforcement outside class time',
        'Student practice and revision support',
        'Reduced repetitive explanations',
        'Learning continuity between live sessions',
      ],
      link: '/teachers',
    },
    {
      id: 3,
      icon: Building2,
      iconBgColor: 'bg-teal-600',
      borderColor: 'border-teal-200',
      hoverBorderColor: 'rgb(13, 148, 136)', // teal-600
      checkColor: '#0D9488',
      title: 'For Institutions',
      image: '/images/institutions.png',
      features: [
        'Scalable learner support',
        'Consistent academic guidance',
        'Improved learner engagement and retention',
        'AI-assisted learning analytics and insights',
      ],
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
          className='text-center mb-12'
        >
          <div className='inline-block bg-primary-light rounded-full px-8 py-3 mb-4'>
            <h2 className='text-xl sm:text-4xl font-bold text-primary'>
              Comprehensive Learning Support
            </h2>
          </div>
          <h3 className='text-3xl sm:text-[39px] font-bold text-gray-900'>
            On-Demand AI Powered Personalized Support
          </h3>
        </motion.div>

        {/* Cards Grid */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {learningCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 30 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
                }
                transition={{ duration: 0.6, delay: 0.2 + index * 0.15 }}
                whileHover={{
                  scale: 1.03,
                  boxShadow: `0 15px 40px rgba(0, 0, 0, 0.1)`,
                  borderColor: card.hoverBorderColor,
                }}
                className={`rounded-2xl overflow-hidden border-1 ${card.borderColor} shadow-lg hover:shadow-2xl transition-all cursor-pointer flex flex-col`}
                style={{
                  backgroundColor:
                    card.id === 1
                      ? 'rgba(6, 182, 212, 0.02)'
                      : card.id === 2
                        ? 'rgba(217, 119, 6, 0.02)'
                        : 'rgba(13, 148, 136, 0.02)',
                }}
              >
                {/* Image */}
                <div className='relative h-52 w-full overflow-hidden p-6'>
                  <div className='relative h-full w-full rounded-lg overflow-hidden'>
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      className='object-cover'
                    />
                  </div>
                </div>

                {/* Content */}
                <div className='p-6 flex-1 flex flex-col'>
                  {/* Icon */}
                  <div
                    className={`${card.iconBgColor} w-12 h-12 shadow-md rounded-lg flex items-center justify-center mb-4`}
                  >
                    <Icon className='w-6 h-6 text-white' />
                  </div>

                  {/* Title */}
                  <h4 className='text-xl font-bold text-gray-900 mb-4'>
                    {card.title}
                  </h4>

                  {/* Features List */}
                  <ul className='space-y-3 mb-6 flex-1'>
                    {card.features.map((feature, idx) => (
                      <li key={idx} className='flex items-start gap-2'>
                        <Check
                          className='w-5 h-5 flex-shrink-0 mt-0.5'
                          style={{
                            color: card.checkColor.startsWith('#')
                              ? card.checkColor
                              : undefined,
                          }}
                        />
                        <span className='text-sm text-gray-700'>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Button */}
                  <Link href={card.link}>
                    <button className='w-auto px-8 py-3 mx-auto block bg-primary hover:bg-primary-dark text-white font-semibold rounded-lg transition-colors'>
                      Learn More
                    </button>
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ComprehensiveLearning;
