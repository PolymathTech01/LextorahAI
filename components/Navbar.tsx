'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Image from 'next/image';
import { Button } from './ui/button';
import CustomButton from './CustomButton';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinks = [
    { href: '/', label: 'Meet Ms. Lexi®' },
    { href: '/students', label: 'Learners' },
    { href: '/teachers', label: 'Teachers' },
    { href: '/parents', label: 'Parents' },
    { href: '/lextorah-institution', label: 'Institutions' },
  ];

  return (
    <nav className='bg-white shadow-md'>
      <div className=' px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between items-center h-20'>
          {/* Logo */}
          <Link
            href='/'
            className='shrink-0 hover:opacity-80 transition-opacity duration-200'
          >
            <Image
              src='/icons/lextorah-icons.svg'
              alt='Lextorah'
              width={32}
              height={32}
              className='h-8 w-auto cursor-pointer'
            />
          </Link>

          {/* Desktop Navigation */}

          {/* Desktop Get Started Button */}
          <div className='hidden md:flex gap-4 items-center'>
            <div className='hidden md:flex items-center gap-8'>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className='text-gray-700 hover:text-gray-900 transition-colors text-sm font-medium'
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <CustomButton className=' text-white px-6 py-2 rounded-md transition-colors relative overflow-hidden bg-primary hover:bg-primary/90 '>
              Get Started
            </CustomButton>
          </div>

          {/* Mobile Menu Button */}
          <Button
            onClick={toggleMenu}
            className='md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-700 bg-white focus:outline-none hover:bg-white'
          >
            {isOpen ? <X className='size-6' /> : <Menu className='size-6' />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className='md:hidden bg-white border-t border-gray-200 overflow-hidden'
          >
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className='px-2 pt-2 pb-3 space-y-1'
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className='block px-3 py-2 rounded-md text-gray-700 hover:bg-gray-100 transition-colors'
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className='px-3 py-2'>
                <CustomButton className='block w-full text-center bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-xl transition-colors relative overflow-hidden'>
                  Get Started
                </CustomButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
