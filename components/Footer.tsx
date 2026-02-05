'use client';

import Link from 'next/link';
import Image from 'next/image';
import { FaXTwitter } from 'react-icons/fa6';
import { FaFacebookF } from 'react-icons/fa';
import { FaLinkedinIn } from 'react-icons/fa6';
import { FaInstagram } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className='text-white py-16 px-4 sm:px-6 lg:px-8 mt-0'
      style={{
        background: 'linear-gradient(180deg, #0D9488 0%, #0F766E 100%)',
      }}
    >
      <div className='max-w-7xl mx-auto'>
        {/* Main Footer Content */}
        <div className='grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12'>
          {/* Logo and Tagline */}
          <div className='lg:col-span-1'>
            <div className='flex items-center gap-2 mb-4'>
              <Image
                src='/images/lextorah-logo.svg'
                alt='Lextorah Logo'
                width={124}
                height={32}
                className='w-31 h-8'
              />
            </div>
            <p className='text-teal-100 text-sm leading-relaxed mb-6'>
              Empowering Learning. Guiding Progress.
              <br />
              Globally.
            </p>

            {/* Social Media Icons */}
            <div className='flex gap-4'>
              <Link
                href='#'
                className='w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center hover:bg-teal-400 transition-colors'
              >
                <FaFacebookF className='w-5 h-5' />
              </Link>
              <Link
                href='#'
                className='w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center hover:bg-teal-400 transition-colors'
              >
                <FaXTwitter className='w-5 h-5' />
              </Link>
              <Link
                href='#'
                className='w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center hover:bg-teal-400 transition-colors'
              >
                <FaLinkedinIn className='w-5 h-5' />
              </Link>
              <Link
                href='#'
                className='w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center hover:bg-teal-400 transition-colors'
              >
                <FaInstagram className='w-5 h-5' />
              </Link>
            </div>
          </div>

          {/* Navigation Links */}
          <div className='lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-8'>
            {/* Explore Programs */}
            <div>
              <h4 className='font-semibold text-white mb-4'>
                Explore Lextorah Programs
              </h4>
              <ul className='space-y-2 text-teal-100 text-sm'>
                <li>
                  <Link
                    href='/students'
                    className='hover:text-white transition-colors'
                  >
                    For Students
                  </Link>
                </li>
                <li>
                  <Link
                    href='/teachers'
                    className='hover:text-white transition-colors'
                  >
                    For Teachers
                  </Link>
                </li>
                <li>
                  <Link
                    href='/lextorah-institution'
                    className='hover:text-white transition-colors'
                  >
                    For Institutions
                  </Link>
                </li>
              </ul>
            </div>

            {/* About & Contact */}
            <div>
              <h4 className='font-semibold text-white mb-4'>About Us</h4>
              <ul className='space-y-2 text-teal-100 text-sm'>
                <li>
                  <Link
                    href='/about'
                    className='hover:text-white transition-colors'
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    href='/contact'
                    className='hover:text-white transition-colors'
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className='font-semibold text-white mb-4'>Legal</h4>
              <ul className='space-y-2 text-teal-100 text-sm'>
                <li>
                  <Link
                    href='/privacy-policy'
                    className='hover:text-white transition-colors'
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href='/terms-of-use'
                    className='hover:text-white transition-colors'
                  >
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className='border-t border-teal-500 pt-8 text-center'>
          <p className='text-teal-100 text-sm'>
            © {currentYear} Lextorah AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
